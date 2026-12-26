import { getSettings, type VoiceId } from "./settings";
import { describeDeviceVoice, getVoice, pickDeviceVoice, usableVoices } from "./voices";

/**
 * Speech in both directions, each with a hosted path and a built-in one.
 *
 * Hearing it — `speak()`: when the server has an AI key, phrases are read by a
 * neural voice from `/api/tts` (the character chosen in Settings), cached on
 * the device so repeats and offline replays cost nothing. Without a key, or on
 * any failure, it falls back at once to the device's own speech synthesis.
 *
 * Being heard — `listen()`: the browser's speech recogniser where it works
 * (Chrome, Edge, Safari tabs). Where it is missing or refuses (Firefox, the
 * installed app on iPhone, some Android browsers) the same call records the
 * microphone and has `/api/transcribe` write down what was said.
 *
 * Every `listen()` ends in exactly one `onFinal` or `onError`, whatever the
 * browser does: watchdogs cover a recogniser that never starts, never hears
 * anything or never finishes, so no caller can be left "listening" forever.
 */

// ── Text to speech ──────────────────────────────────────────────────────────

let voicesCache: SpeechSynthesisVoice[] = [];

function synthesisSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function deviceVoices(): SpeechSynthesisVoice[] {
  if (!synthesisSupported()) return [];
  const now = window.speechSynthesis.getVoices();
  if (now.length) voicesCache = now;
  return voicesCache;
}

/**
 * Resolve once the device's voices exist and we know whether neural voices
 * are switched on, so `speechSupported()` is accurate afterwards.
 */
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined") return Promise.resolve([]);

  const device = new Promise<SpeechSynthesisVoice[]>((resolve) => {
    if (!synthesisSupported()) return resolve([]);
    if (deviceVoices().length) return resolve(voicesCache);
    const done = () => resolve(deviceVoices());
    window.speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    // Some browsers never fire the event if the list was already warm.
    setTimeout(done, 1000);
  });
  // Bounded: a slow network must not hold the listen buttons disabled.
  const neural = Promise.race([neuralVoicesAvailable(), new Promise((resolve) => setTimeout(resolve, 1500))]);

  return Promise.all([device, neural]).then(([voices]) => voices);
}

/** Device voices matching a BCP-47 tag, e.g. "nl-NL" matches any nl-* voice. */
export function voicesFor(locale: string): SpeechSynthesisVoice[] {
  return usableVoices(deviceVoices(), locale);
}

/** Which device voice a character falls back to in this language. For Settings. */
export function deviceVoiceFor(locale: string, id: VoiceId) {
  return describeDeviceVoice(deviceVoices(), locale, id);
}

/** True when something can read text aloud: neural voices or the device's synthesis. */
export function speechSupported(): boolean {
  return neuralState === true || synthesisSupported();
}

export interface SpeakOptions {
  /** BCP-47 tag of the language being learned. */
  locale: string;
  /**
   * 1 is the voice's natural pace; ~0.4 is the "slow it down" button. Leave
   * it out to follow Settings → Audio speed.
   */
  rate?: number;
  /** Force one specific device voice (skips neural voices). */
  voiceURI?: string;
  /**
   * Wait for the neural voice instead of starting with the device voice. For
   * speech that is not answering a tap (the tutor's replies), where a short
   * wait is better than a different voice.
   */
  wait?: boolean;
  /** Read with this character instead of the one chosen in Settings. */
  voice?: VoiceId;
  /** Fires once when playback ends — finished, failed or replaced by another `speak()`. */
  onEnd?: () => void;
}

/** Speaking rate for Settings → Audio speed, device voices (1 = the voice's natural pace). */
const DEVICE_SPEED = { slower: 0.75, normal: 0.92, faster: 1.12 } as const;
/** The same setting as a playback rate for neural audio, which is already well paced. */
const NEURAL_SPEED = { slower: 0.8, normal: 1, faster: 1.15 } as const;

/** Longer texts go to the device voice: neural audio is for phrases and short replies. */
const NEURAL_MAX_CHARS = 300;
const TTS_CACHE = "lingo-tts-v2";
const TTS_CACHE_MAX = 400;
const TTS_TIMEOUT_MS = 8000;
/** How long a tap waits for a neural clip before the device voice takes over. */
const NEURAL_PATIENCE_MS = 3500;
let synthPrimed = false;

/** null = not known yet, true/false = the server said so this session. */
let neuralState: boolean | null = null;
let neuralProbe: Promise<boolean> | null = null;
let neuralProbedAt = 0;
let probeSettled = false;
/** After a failed request, phrases go straight to the device voice until this time. */
let neuralPausedUntil = 0;
const NEURAL_PAUSE_MS = 60_000;

/** Whether `/api/tts` can produce neural voices. Asked once per session. */
export function neuralVoicesAvailable(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (neuralState !== null) return Promise.resolve(neuralState);
  // A failed probe (offline) is retried, but not on every single phrase.
  if (!neuralProbe || (probeSettled && Date.now() - neuralProbedAt > 30_000)) {
    probeSettled = false;
    neuralProbedAt = Date.now();
    neuralProbe = fetch("/api/tts", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<{ available?: boolean }>) : null))
      .then((body) => {
        if (body) neuralState = body.available === true;
        return neuralState === true;
      })
      .catch(() => false)
      .finally(() => {
        probeSettled = true;
      });
  }
  return neuralProbe;
}

/** Bumped by every `speak()` / `stopSpeaking()`, so late audio never plays over newer audio. */
let speakToken = 0;
let endCurrent: (() => void) | null = null;
let player: HTMLAudioElement | null = null;
let playerUrl: string | null = null;

/** Ten milliseconds of silence — played inside a tap to unlock the audio element on iOS. */
const SILENCE =
  "data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

function audioPlayer(): HTMLAudioElement {
  if (!player) {
    player = new Audio();
    player.preload = "auto";
  }
  return player;
}

function releasePlayer() {
  if (player) {
    player.onended = null;
    player.onerror = null;
    player.pause();
  }
  if (playerUrl) {
    URL.revokeObjectURL(playerUrl);
    playerUrl = null;
  }
}

function ttsCacheKey(voice: string, locale: string, text: string): string {
  return `/tts-cache/${voice}/${locale}/${encodeURIComponent(text)}`;
}

async function openTtsCache(): Promise<Cache | null> {
  try {
    return typeof caches === "undefined" ? null : await caches.open(TTS_CACHE);
  } catch {
    return null;
  }
}

/**
 * Clips that are ready to play *right now*. A tap can only start audio
 * reliably if playback begins inside the tap itself, so `speak()` plays a
 * neural clip only when it is already here; anything else is read by the
 * device voice at once while the clip is fetched for next time.
 */
const ready = new Map<string, Blob>();
const READY_MAX = 80;

function keep(key: string, blob: Blob) {
  ready.delete(key);
  ready.set(key, blob);
  if (ready.size > READY_MAX) ready.delete(ready.keys().next().value as string);
}

const inFlight = new Map<string, Promise<Blob | null>>();

/** Neural audio for a phrase — from memory or the device cache if it was ever played, else from the server. */
function neuralAudio(text: string, locale: string, voice: VoiceId): Promise<Blob | null> {
  const key = ttsCacheKey(voice, locale, text);
  const have = ready.get(key);
  if (have) return Promise.resolve(have);
  const running = inFlight.get(key);
  if (running) return running;
  const job = fetchNeuralAudio(text, locale, voice, key)
    .then((blob) => {
      if (blob) keep(key, blob);
      return blob;
    })
    .finally(() => inFlight.delete(key));
  inFlight.set(key, job);
  return job;
}

// Warm-up queue: one request at a time, newest wins, so a page full of listen
// buttons cannot flood the speech service.
const warmQueue: (() => Promise<unknown>)[] = [];
let warming = false;
const WARM_MAX = 3;

function pumpWarmQueue() {
  if (warming) return;
  const next = warmQueue.pop();
  if (!next) return;
  warming = true;
  void next().finally(() => {
    warming = false;
    pumpWarmQueue();
  });
}

/**
 * Get a phrase's neural clip ready before anyone taps play. Safe to call from
 * effects; does nothing when neural voices are off.
 */
export function prefetchSpeech(text: string, locale: string, voice?: VoiceId): void {
  if (typeof window === "undefined" || neuralState === false) return;
  const clean = text.trim();
  if (!clean || clean.length > NEURAL_MAX_CHARS) return;
  const id = getVoice(voice ?? getSettings().voice).id;
  if (ready.has(ttsCacheKey(id, locale, text))) return;
  warmQueue.push(() => neuralAudio(text, locale, id));
  if (warmQueue.length > WARM_MAX) warmQueue.shift();
  pumpWarmQueue();
}

async function fetchNeuralAudio(text: string, locale: string, voice: VoiceId, key: string): Promise<Blob | null> {
  const cache = await openTtsCache();
  const hit = await cache?.match(key).catch(() => undefined);
  if (hit) return hit.blob();

  if (Date.now() < neuralPausedUntil || !(await neuralVoicesAvailable())) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TTS_TIMEOUT_MS);
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, locale, voice }),
      signal: controller.signal,
    });
    if (res.status === 501) neuralState = false;
    if (!res.ok) {
      // Don't make every phrase wait on a service that is down or out of quota.
      if (res.status !== 413) neuralPausedUntil = Date.now() + NEURAL_PAUSE_MS;
      return null;
    }
    const blob = await res.blob();
    if (!blob.size) return null;

    if (cache) {
      void cache
        .put(key, new Response(blob, { headers: { "Content-Type": blob.type || "audio/wav" } }))
        .then(async () => {
          // Oldest first; keep the cache from growing without bound.
          const keys = await cache.keys();
          if (keys.length > TTS_CACHE_MAX) await Promise.all(keys.slice(0, 50).map((old) => cache.delete(old)));
        })
        .catch(() => {});
    }
    return blob;
  } catch {
    neuralPausedUntil = Date.now() + NEURAL_PAUSE_MS;
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** When the synthesiser was last cancelled — some browsers swallow a speak() that follows at once. */
let cancelledAt = 0;

function cancelSynthesis() {
  if (!synthesisSupported()) return;
  const synth = window.speechSynthesis;
  if (synth.speaking || synth.pending) {
    synth.cancel();
    cancelledAt = performance.now();
  }
}

function speakWithDevice(text: string, opts: SpeakOptions, character: ReturnType<typeof getVoice>, end: () => void) {
  if (!synthesisSupported()) return end();
  const synth = window.speechSynthesis;
  // Chrome queues utterances and gets stuck; always clear first.
  cancelSynthesis();
  const token = speakToken;

  const all = deviceVoices();
  const chosen =
    (opts.voiceURI && all.find((voice) => voice.voiceURI === opts.voiceURI)) ||
    pickDeviceVoice(all, opts.locale, character);
  const rate = (opts.rate ?? DEVICE_SPEED[getSettings().audioSpeed] ?? DEVICE_SPEED.normal) * character.pace;

  let attempts = 0;
  const say = () => {
    if (token !== speakToken) return;
    attempts += 1;
    const utterance = new SpeechSynthesisUtterance(text);
    if (chosen) utterance.voice = chosen;
    utterance.lang = chosen?.lang.replace("_", "-") ?? opts.locale;
    utterance.rate = rate;
    utterance.pitch = character.pitch;

    let started = false;
    // A browser that silently drops the utterance gets one more try, then the
    // button is released rather than left "playing".
    const stuck = setTimeout(() => {
      if (started || token !== speakToken) return;
      synth.cancel();
      if (attempts < 2) say();
      else end();
    }, 2500);
    utterance.addEventListener("start", () => {
      started = true;
      clearTimeout(stuck);
    });
    const finished = () => {
      clearTimeout(stuck);
      // An "interrupted" error from our own retry must not end the retry.
      if (token === speakToken && (started || attempts >= 2)) end();
    };
    utterance.addEventListener("end", finished);
    utterance.addEventListener("error", finished);
    // A paused synthesiser (Chrome after a tab switch) never speaks again until resumed.
    synth.resume();
    synth.speak(utterance);
  };

  // Right after a cancel(), Chrome and Safari can drop the next utterance.
  if (performance.now() - cancelledAt < 120) setTimeout(say, 80);
  else say();
}

/**
 * Read `text` aloud in the learner's chosen voice. Returns immediately;
 * `opts.onEnd` fires when playback is over.
 */
export function speak(text: string, opts: SpeakOptions): void {
  if (typeof window === "undefined") return;
  stopSpeaking();
  const token = speakToken;

  let ended = false;
  const end = () => {
    if (ended) return;
    ended = true;
    if (endCurrent === end) endCurrent = null;
    opts.onEnd?.();
  };
  endCurrent = end;

  const settings = getSettings();
  const character = getVoice(opts.voice ?? settings.voice);
  const device = () => {
    if (token === speakToken) speakWithDevice(text, opts, character, end);
  };

  if (!text.trim()) return end();
  if (neuralState === false || opts.voiceURI || text.length > NEURAL_MAX_CHARS) return device();

  const playClip = (blob: Blob) => {
    const audio = audioPlayer();
    releasePlayer();
    playerUrl = URL.createObjectURL(blob);
    // Device-voice rates go far lower than an audio file can be slowed and still sound human.
    const rate = opts.rate === undefined ? NEURAL_SPEED[settings.audioSpeed] ?? 1 : Math.min(Math.max(opts.rate, 0.6), 1.5);
    audio.onended = () => {
      releasePlayer();
      end();
    };
    audio.onerror = () => {
      releasePlayer();
      device();
    };
    audio.src = playerUrl;
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    audio.play().catch(() => {
      if (token !== speakToken) return;
      releasePlayer();
      device();
    });
  };

  // 1. The clip is already here: play it inside this tap.
  const clip = ready.get(ttsCacheKey(character.id, opts.locale, text));
  if (clip) return playClip(clip);

  // 2. Not here yet, and the service failed a moment ago: the device voice, at once.
  if (Date.now() < neuralPausedUntil) return device();

  // 3. Fetch the clip, giving it a few seconds. Both players are unlocked
  //    inside this tap — the audio element with a silent clip, the device
  //    synthesiser with a silent utterance — so whichever ends up speaking is
  //    still allowed to when the answer arrives.
  const audio = audioPlayer();
  audio.src = SILENCE;
  void audio.play().catch(() => {});
  if (synthesisSupported() && !synthPrimed) {
    synthPrimed = true;
    const hush = new SpeechSynthesisUtterance(" ");
    hush.volume = 0;
    window.speechSynthesis.speak(hush);
  }

  let settled = false;
  const patience = setTimeout(() => {
    if (settled || token !== speakToken) return;
    settled = true;
    device();
  }, opts.wait ? TTS_TIMEOUT_MS : NEURAL_PATIENCE_MS);

  neuralAudio(text, opts.locale, character.id)
    .then((blob) => {
      clearTimeout(patience);
      // Too late for this tap — the clip is kept and plays next time.
      if (settled || token !== speakToken) return;
      settled = true;
      if (blob) playClip(blob);
      else device();
    })
    .catch(() => {
      clearTimeout(patience);
      if (!settled) device();
      settled = true;
    });
}

/** Stop whatever is being read aloud, neural or device voice. */
export function stopSpeaking(): void {
  speakToken += 1;
  releasePlayer();
  cancelSynthesis();
  const end = endCurrent;
  endCurrent = null;
  end?.();
}

// ── Speech to text ──────────────────────────────────────────────────────────

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: (() => void) | null;
  onaudiostart: (() => void) | null;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionResultEventLike {
  resultIndex: number;
  results: ArrayLike<
    ArrayLike<{ transcript: string; confidence: number }> & { isFinal: boolean }
  >;
}

function recognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** Can this browser record the microphone for the server to transcribe? */
function recorderSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.MediaRecorder !== "undefined" &&
    typeof navigator !== "undefined" &&
    !!navigator.mediaDevices?.getUserMedia
  );
}

/** True when either path can work: the browser's recogniser, or record-and-transcribe. */
export function recognitionSupported(): boolean {
  return recognitionCtor() !== null || recorderSupported();
}

export interface ListenHandlers {
  /** BCP-47 tag of the language being learned. */
  locale: string;
  /** Fires repeatedly as the browser refines its guess (browser recogniser only). */
  onPartial?: (text: string) => void;
  /**
   * Fires once with the best transcript — "" when nothing was heard. Never
   * fires together with `onError`.
   */
  onFinal: (text: string) => void;
  /** Fires once with a sentence fit to show the learner. */
  onError?: (error: string) => void;
  /** Recording is over and the audio is being transcribed (record-and-transcribe path only). */
  onProcessing?: () => void;
  /** Fires last, after `onFinal` or `onError`. */
  onEnd?: () => void;
}

export interface Listener {
  /** Finish now and deliver whatever was heard through `onFinal`. */
  stop: () => void;
  /** Drop the session without calling any handler — for unmounts and leaving a screen. */
  cancel: () => void;
}

const MESSAGES = {
  unsupported: "This browser can’t use the microphone for speech. Try Chrome, Edge or Safari.",
  blocked:
    "Microphone access is blocked. Allow the microphone for this site in your browser’s settings, then tap the mic again.",
  noMic: "No microphone was found. Plug one in or check your device’s sound settings.",
  busy: "The microphone is in use by another app. Close it, then tap the mic again.",
  noSpeech: "Didn’t hear anything — tap the mic and try again a little louder.",
  hung: "The microphone didn’t start. Tap the mic to try again.",
  interrupted: "Listening was interrupted. Tap the mic to try again.",
  network: "Speech recognition needs an internet connection. Check yours and try again.",
  service: "Speech recognition is switched off in this browser. Try Chrome or Safari, or type instead.",
  language: "This browser can’t recognise this language. Try Chrome, or type instead.",
  noKey:
    "This browser needs the app’s AI key to understand speech, and it isn’t set up yet. Chrome can listen without it.",
  transcribe: "Couldn’t make out the recording — check your connection and try again.",
  tooLong: "That recording was too long. Try a shorter sentence.",
} as const;

function recogniserMessage(code: string): string {
  switch (code) {
    case "not-allowed":
      return MESSAGES.blocked;
    case "service-not-allowed":
      return MESSAGES.service;
    case "audio-capture":
      return MESSAGES.noMic;
    case "no-speech":
      return MESSAGES.noSpeech;
    case "network":
      return MESSAGES.network;
    case "language-not-supported":
      return MESSAGES.language;
    case "aborted":
      return MESSAGES.interrupted;
    default:
      return `The microphone stopped unexpectedly (${code || "unknown"}). Tap the mic to try again.`;
  }
}

function mediaErrorMessage(error: unknown): string {
  const name = error instanceof DOMException || error instanceof Error ? error.name : "";
  if (name === "NotAllowedError" || name === "SecurityError") return MESSAGES.blocked;
  if (name === "NotFoundError" || name === "OverconstrainedError") return MESSAGES.noMic;
  if (name === "NotReadableError" || name === "AbortError") return MESSAGES.busy;
  return MESSAGES.hung;
}

/** Recogniser failures that record-and-transcribe can still rescue. */
const RESCUABLE = new Set(["service-not-allowed", "not-allowed", "network", "language-not-supported"]);

// Recogniser watchdogs.
const START_GRACE_MS = 8000; // no sign of life after start()
const PERMISSION_GRACE_MS = 45_000; // …unless the permission prompt is up
const NO_RESULT_MS = 12_000; // listening, but not a word
const QUIET_AFTER_WORDS_MS = 2000; // words arrived, then nothing (iOS never marks them final)
const RECOGNISER_CAP_MS = 30_000;
const STOP_SETTLE_MS = 1000; // how long stop() waits for a last, better result

// Recorder limits.
const RECORD_CAP_MS = 12_000;
const RECORD_NO_SPEECH_MS = 7000;
const RECORD_QUIET_MS = 1200;
const TRANSCRIBE_TIMEOUT_MS = 20_000;

const PATH_KEY = "lingo.stt.path";

/** Once the recogniser has failed on this device, later attempts record straight away. */
let preferRecorder: boolean | null = null;

function recorderPreferred(): boolean {
  if (preferRecorder === null) {
    try {
      preferRecorder = window.sessionStorage.getItem(PATH_KEY) === "recorder";
    } catch {
      preferRecorder = false;
    }
  }
  return preferRecorder;
}

function rememberRecorder() {
  preferRecorder = true;
  try {
    window.sessionStorage.setItem(PATH_KEY, "recorder");
  } catch {
    // Private mode — remembered for this page only.
  }
}

/** Only one microphone session at a time, app-wide. */
let activeSession: { interrupt: () => void } | null = null;

/**
 * Listen for a single utterance in the target language. Returns a handle so
 * the caller can stop early; listening also ends by itself when the speaker
 * pauses. Call it directly from a tap handler — browsers refuse the microphone
 * otherwise.
 */
export function listen(handlers: ListenHandlers): Listener | null {
  if (typeof window === "undefined") return null;

  // The mic won't open on iOS while speech is playing, and elsewhere it would hear the tutor.
  stopSpeaking();
  activeSession?.interrupt();

  const Ctor = recognitionCtor();
  const canRecord = recorderSupported();
  if (!Ctor && !canRecord) {
    (handlers.onError ?? (() => handlers.onFinal("")))(MESSAGES.unsupported);
    handlers.onEnd?.();
    return null;
  }

  let done = false;
  let userStopped = false;
  /** Best transcript so far, final or not. */
  let best = "";
  let teardown = () => {};
  /** Path-specific "wrap up now" used by stop(). */
  let wrapUp = () => {};
  const timers = new Set<ReturnType<typeof setTimeout>>();

  const after = (ms: number, fn: () => void) => {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!done) fn();
    }, ms);
    timers.add(id);
    return id;
  };
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers.clear();
  };

  /** The single exit: after this, nothing from this session reaches the caller again. */
  const finish = (result: { text: string } | { error: string } | null) => {
    if (done) return;
    done = true;
    clearTimers();
    teardown();
    if (activeSession === session) activeSession = null;
    if (!result) return;
    if ("text" in result) handlers.onFinal(result.text);
    else if (handlers.onError) handlers.onError(result.error);
    else handlers.onFinal("");
    handlers.onEnd?.();
  };

  /** Set when the browser recogniser was tried and refused, so the recorder is remembered. */
  let recogniserFailed = false;

  // ── Path 2: record the microphone, let the server transcribe ──────────────

  const startRecorder = () => {
    clearTimers();
    let stream: MediaStream | null = null;
    let recorder: MediaRecorder | null = null;
    let context: AudioContext | null = null;
    let meter: ReturnType<typeof setInterval> | null = null;
    let heardSpeech = false;
    let metered = false;
    let peak = 0;
    let giveUp: string | null = null;

    const release = () => {
      if (meter) clearInterval(meter);
      meter = null;
      stream?.getTracks().forEach((track) => track.stop());
      stream = null;
    };
    const closeContext = () => {
      void context?.close().catch(() => {});
      context = null;
    };
    teardown = () => {
      if (recorder && recorder.state !== "inactive") {
        recorder.onstop = null;
        try {
          recorder.stop();
        } catch {
          // Already stopping.
        }
      }
      release();
      closeContext();
    };

    const stopRecording = () => {
      if (recorder && recorder.state !== "inactive") recorder.stop();
      else if (!recorder) finish({ text: "" });
    };
    wrapUp = stopRecording;

    navigator.mediaDevices
      .getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
      .then((media) => {
        if (done || userStopped) {
          media.getTracks().forEach((track) => track.stop());
          finish({ text: "" });
          return;
        }
        stream = media;
        // The mic opened here, so this is the path that works on this device.
        if (!Ctor || recogniserFailed) rememberRecorder();

        const mimeType = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"].find(
          (type) => MediaRecorder.isTypeSupported?.(type)
        );
        const chunks: Blob[] = [];
        recorder = new MediaRecorder(media, mimeType ? { mimeType } : undefined);
        recorder.ondataavailable = (event) => {
          if (event.data.size) chunks.push(event.data);
        };
        recorder.onerror = () => finish({ error: MESSAGES.hung });
        recorder.onstop = () => {
          const type = recorder?.mimeType || mimeType || "audio/webm";
          release();
          if (done) return;
          clearTimers();
          if (giveUp) {
            closeContext();
            return finish({ error: giveUp });
          }
          const blob = new Blob(chunks, { type });
          if (!blob.size) {
            closeContext();
            return finish({ text: "" });
          }
          handlers.onProcessing?.();
          const decodeWith = context;
          context = null;
          void transcribe(blob, handlers.locale, decodeWith).then((result) => finish(result));
        };
        recorder.start();

        // Loudness meter: stop by itself once the speaker goes quiet.
        try {
          const AudioCtor =
            window.AudioContext ??
            (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (AudioCtor) {
            context = new AudioCtor();
            void context.resume().catch(() => {});
            const analyser = context.createAnalyser();
            analyser.fftSize = 1024;
            context.createMediaStreamSource(media).connect(analyser);
            const samples = new Float32Array(analyser.fftSize);
            let quietSince = 0;
            let floor = 0.006;
            const startedAt = performance.now();

            meter = setInterval(() => {
              if (!context || context.state !== "running") return;
              analyser.getFloatTimeDomainData(samples);
              let sum = 0;
              for (const sample of samples) sum += sample * sample;
              const rms = Math.sqrt(sum / samples.length);
              const now = performance.now();
              metered = true;
              peak = Math.max(peak, rms);
              // Learn the room's noise for the first moments, then listen above it.
              if (now - startedAt < 300) floor = Math.max(floor, rms * 1.5);
              const loud = rms > Math.max(0.012, floor * 2);

              if (loud) {
                heardSpeech = true;
                quietSince = 0;
              } else if (heardSpeech) {
                quietSince ||= now;
                if (now - quietSince > RECORD_QUIET_MS) stopRecording();
              }
            }, 80);
          }
        } catch {
          // No meter — the cap and the stop button still end the recording.
        }

        after(RECORD_NO_SPEECH_MS, () => {
          // Certain silence isn't worth a round trip; a very quiet mic still gets a chance.
          if (metered && !heardSpeech) {
            if (peak < 0.004) giveUp = MESSAGES.noSpeech;
            stopRecording();
          }
        });
        after(RECORD_CAP_MS, stopRecording);
      })
      .catch((error) => finish({ error: mediaErrorMessage(error) }));
  };

  // ── Path 1: the browser's own recogniser ──────────────────────────────────

  const startRecogniser = (RecognitionCtor: SpeechRecognitionCtor) => {
    const recognition = new RecognitionCtor();
    recognition.lang = handlers.locale;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    let alive = false;
    const startedAt = performance.now();

    const detach = () => {
      recognition.onstart = null;
      recognition.onaudiostart = null;
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      try {
        recognition.abort();
      } catch {
        // Never started.
      }
    };
    teardown = detach;

    /** Hand over to record-and-transcribe. False when that isn't possible. */
    const rescue = (): boolean => {
      if (!canRecord || userStopped || best) return false;
      recogniserFailed = true;
      detach();
      startRecorder();
      return true;
    };

    /** Ask for a last result, then deliver whatever we have. */
    const settle = (wait: number) => {
      try {
        recognition.stop();
      } catch {
        // Not running.
      }
      after(wait, () => finish(best || userStopped ? { text: best } : { error: MESSAGES.noSpeech }));
    };
    wrapUp = () => settle(STOP_SETTLE_MS);

    let quiet: ReturnType<typeof setTimeout> | null = null;

    const cameAlive = () => {
      if (alive) return;
      alive = true;
      after(NO_RESULT_MS, () => {
        if (!best) finish({ error: MESSAGES.noSpeech });
      });
      after(RECOGNISER_CAP_MS, () => settle(600));
    };

    recognition.onstart = cameAlive;
    recognition.onaudiostart = cameAlive;

    recognition.onresult = (event) => {
      cameAlive();
      let text = "";
      let final = false;
      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        text += result[0]?.transcript ?? "";
        final = result.isFinal;
      }
      text = text.trim();
      if (text) best = text;
      if (final && best) return finish({ text: best });

      if (text) handlers.onPartial?.(text);
      // Some browsers (iOS) never mark a result final or end by themselves.
      if (quiet) {
        clearTimeout(quiet);
        timers.delete(quiet);
      }
      quiet = after(QUIET_AFTER_WORDS_MS, () => settle(600));
    };

    recognition.onerror = (event) => {
      const code = event.error;
      if (best) return finish({ text: best });
      if (userStopped) return finish({ text: "" });
      if (RESCUABLE.has(code) && rescue()) return;
      finish({ error: recogniserMessage(code) });
    };

    recognition.onend = () => {
      if (best || userStopped) return finish({ text: best });
      // Ended at once without ever opening the mic: the recogniser isn't really there.
      if (!alive && performance.now() - startedAt < 1000 && rescue()) return;
      finish({ text: "" });
    };

    // A recogniser that never reports anything is hung (seen on phones when
    // speech is playing or another page holds the mic). Give the permission
    // prompt time to be answered, though.
    const hung = () => {
      if (alive) return;
      if (!rescue()) finish({ error: MESSAGES.hung });
    };
    let startWatch = after(START_GRACE_MS, hung);
    navigator.permissions
      ?.query({ name: "microphone" as PermissionName })
      .then((status) => {
        if (done || alive || status.state !== "prompt") return;
        clearTimeout(startWatch);
        timers.delete(startWatch);
        startWatch = after(PERMISSION_GRACE_MS, hung);
      })
      .catch(() => {});

    try {
      recognition.start();
    } catch {
      if (!rescue()) finish({ error: MESSAGES.hung });
    }
  };

  const session = {
    interrupt: () => finish({ error: MESSAGES.interrupted }),
  };
  activeSession = session;

  if (Ctor && !(canRecord && recorderPreferred())) startRecogniser(Ctor);
  else startRecorder();

  return {
    stop: () => {
      if (done || userStopped) return;
      userStopped = true;
      wrapUp();
    },
    cancel: () => finish(null),
  };
}

/** Send a recording to the server and turn the answer into a listen() result. */
async function transcribe(
  recording: Blob,
  locale: string,
  context: AudioContext | null
): Promise<{ text: string } | { error: string }> {
  // WAV is the one format every transcriber accepts; browsers record webm or mp4.
  let audio = recording;
  try {
    if (context) audio = await toWav(recording, context);
  } catch {
    // Couldn't decode it here — send the recording as it is.
  } finally {
    void context?.close().catch(() => {});
  }

  const form = new FormData();
  form.append("audio", audio, audio.type === "audio/wav" ? "speech.wav" : "speech");
  form.append("locale", locale);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TRANSCRIBE_TIMEOUT_MS);
  try {
    const res = await fetch("/api/transcribe", { method: "POST", body: form, signal: controller.signal });
    if (res.status === 501) return { error: MESSAGES.noKey };
    if (res.status === 413) return { error: MESSAGES.tooLong };
    if (!res.ok) return { error: MESSAGES.transcribe };
    const body = (await res.json()) as { text?: string };
    return { text: (body.text ?? "").trim() };
  } catch {
    return { error: MESSAGES.transcribe };
  } finally {
    clearTimeout(timer);
  }
}

/** Decode a recording and re-encode it as 16 kHz mono 16-bit WAV. */
async function toWav(recording: Blob, context: AudioContext): Promise<Blob> {
  const decoded = await context.decodeAudioData(await recording.arrayBuffer());
  const rate = 16_000;
  const offline = new OfflineAudioContext(1, Math.max(1, Math.ceil(decoded.duration * rate)), rate);
  const source = offline.createBufferSource();
  source.buffer = decoded;
  source.connect(offline.destination);
  source.start();
  const samples = (await offline.startRendering()).getChannelData(0);

  const bytes = new DataView(new ArrayBuffer(44 + samples.length * 2));
  const ascii = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i++) bytes.setUint8(offset + i, value.charCodeAt(i));
  };
  ascii(0, "RIFF");
  bytes.setUint32(4, 36 + samples.length * 2, true);
  ascii(8, "WAVE");
  ascii(12, "fmt ");
  bytes.setUint32(16, 16, true);
  bytes.setUint16(20, 1, true); // PCM
  bytes.setUint16(22, 1, true); // mono
  bytes.setUint32(24, rate, true);
  bytes.setUint32(28, rate * 2, true);
  bytes.setUint16(32, 2, true);
  bytes.setUint16(34, 16, true);
  ascii(36, "data");
  bytes.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    bytes.setInt16(44 + i * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  }
  return new Blob([bytes.buffer], { type: "audio/wav" });
}
