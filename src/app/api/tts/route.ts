import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateSpeech } from "ai";
import { getVoice, VOICES } from "@/lib/voices";

export const maxDuration = 30;

/** Phrases and short tutor replies only; anything longer is read by the device voice. */
const MAX_CHARS = 300;

/** Gemini text-to-speech model. Override with GEMINI_TTS_MODEL when Google renames the preview. */
const DEFAULT_MODEL = "gemini-2.5-flash-preview-tts";

function geminiKey(): string | undefined {
  return process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY;
}

/** "nl-NL" → "Dutch", so the model reads short words in the right language. */
function languageName(locale: string): string | undefined {
  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(locale.split("-")[0]) ?? undefined;
  } catch {
    return undefined;
  }
}

// ── ElevenLabs (preferred) ──────────────────────────────────────────────────
//
// One key, no cloud console: sign up at elevenlabs.io, copy the API key, set
// ELEVENLABS_API_KEY. The voices are multilingual and read every course
// language naturally.

function elevenKey(): string | undefined {
  return process.env.ELEVENLABS_API_KEY?.trim() || undefined;
}

/** Fast, cheap and multilingual; takes a language hint, which short phrases need. */
const ELEVEN_MODEL = "eleven_flash_v2_5";

/** ElevenLabs' stock voices, available to every account. Override with ELEVENLABS_VOICE_<NAME>. */
const ELEVEN_VOICES: Record<string, { id: string; gender: "female" | "male" }> = {
  amara: { id: "EXAVITQu4vr4xnSDxMaL", gender: "female" }, // Sarah
  leo: { id: "JBFqnCBsd6RMkjVDRZzb", gender: "male" }, // George
  zuri: { id: "Xb7hH8MSUJpSbSDYk0k2", gender: "female" }, // Alice
  theo: { id: "nPczCjzI2devNBz1zQrb", gender: "male" }, // Brian
};

/** Voice ids that turned out to exist on this account, per character. */
const elevenResolved = new Map<string, string>();

/** If a stock voice id is not on the account, pick one of the account's own voices of that gender. */
async function elevenFallbackVoice(key: string, character: string): Promise<string | null> {
  const res = await fetch("https://api.elevenlabs.io/v1/voices", { headers: { "xi-api-key": key } });
  if (!res.ok) return null;
  const body = (await res.json()) as { voices?: { voice_id: string; labels?: { gender?: string } }[] };
  const voices = body.voices ?? [];
  const wanted = ELEVEN_VOICES[character]?.gender;
  const pool = voices.filter((voice) => voice.labels?.gender === wanted);
  const list = pool.length ? pool : voices;
  if (!list.length) return null;
  // amara/leo take the first of their gender, zuri/theo the second, so they stay distinct.
  const slot = character === "zuri" || character === "theo" ? 1 : 0;
  return list[slot % list.length].voice_id;
}

async function elevenRequest(key: string, voiceId: string, text: string, locale: string, signal?: AbortSignal) {
  const model = process.env.ELEVENLABS_MODEL?.trim() || ELEVEN_MODEL;
  return fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({
      text,
      model_id: model,
      // Only the v2.5 models accept a language hint; the others detect it from the text.
      ...(model.includes("v2_5") ? { language_code: locale.split("-")[0].toLowerCase() } : {}),
    }),
    signal,
  });
}

/** Returns MP3 bytes, or throws with a readable reason. */
async function elevenSpeech(text: string, locale: string, character: string, signal?: AbortSignal): Promise<Uint8Array<ArrayBuffer>> {
  const key = elevenKey();
  if (!key) throw new Error("ELEVENLABS_API_KEY is not set.");
  const override = process.env[`ELEVENLABS_VOICE_${character.toUpperCase()}`]?.trim();
  let voiceId = override || elevenResolved.get(character) || ELEVEN_VOICES[character]?.id || ELEVEN_VOICES.amara.id;

  let res = await elevenRequest(key, voiceId, text, locale, signal);
  if (!res.ok && (res.status === 400 || res.status === 404) && !override) {
    // Most likely the stock voice is not on this account: use one that is.
    const other = await elevenFallbackVoice(key, character);
    if (other && other !== voiceId) {
      voiceId = other;
      res = await elevenRequest(key, voiceId, text, locale, signal);
    }
  }
  if (!res.ok) {
    const detail = (await res.text().catch(() => "")).slice(0, 240);
    throw new Error(`ElevenLabs answered ${res.status}${detail ? `: ${detail}` : ""}`);
  }
  const bytes = new Uint8Array(await res.arrayBuffer());
  if (!bytes.length) throw new Error("ElevenLabs returned no audio.");
  elevenResolved.set(character, voiceId);
  return bytes;
}

// ── Gemini (fallback) ───────────────────────────────────────────────────────

/**
 * Models to try, in order. Google renames its speech previews often, so a
 * request falls through to the next one when a model is missing or refuses.
 */
function models(): string[] {
  const list = [process.env.GEMINI_TTS_MODEL, "gemini-3.1-flash-tts-preview", DEFAULT_MODEL, "gemini-2.5-pro-preview-tts"];
  return [...new Set(list.filter((id): id is string => !!id))];
}

/** The model that last worked, tried first so later requests don't pay for the search. */
let workingModel: string | null = null;

function describe(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message.replace(/key=[^&\s"]+/gi, "key=…").slice(0, 300);
}

async function synthesise(apiKey: string, text: string, voice: string, language: string | undefined, signal?: AbortSignal) {
  const google = createGoogleGenerativeAI({ apiKey });
  const order = workingModel ? [workingModel, ...models().filter((id) => id !== workingModel)] : models();
  const failures: { model: string; error: string }[] = [];
  for (const model of order) {
    try {
      const { audio } = await generateSpeech({
        model: google.speech(model),
        text,
        voice,
        // Gemini detects the language from the text; a one-word phrase needs telling.
        instructions: language ? `Say in ${language}, clearly and naturally` : undefined,
        // The provider wraps Gemini's raw 24 kHz PCM in a WAV header for this format.
        outputFormat: "wav",
        maxRetries: 0,
        abortSignal: signal,
      });
      workingModel = model;
      return { audio, model, failures };
    } catch (error) {
      if (signal?.aborted) throw error;
      failures.push({ model, error: describe(error) });
    }
  }
  workingModel = null;
  return { audio: null, model: null, failures };
}

/**
 * Lets the client ask once whether neural voices are switched on.
 * `GET /api/tts?check=1` goes further and makes one real request, reporting
 * which model answered or why each one failed — for diagnosing a deployment.
 */
export async function GET(req: Request) {
  const apiKey = geminiKey();
  const eleven = !!elevenKey();
  const headers = { "Cache-Control": "no-store" };
  if (!new URL(req.url).searchParams.has("check")) {
    return Response.json({ available: eleven || !!apiKey }, { headers });
  }

  const report: Record<string, unknown> = { available: eleven || !!apiKey };
  if (eleven) {
    try {
      await elevenSpeech("Hallo", "nl-NL", "amara");
      report.elevenlabs = { working: true };
    } catch (error) {
      report.elevenlabs = { working: false, error: describe(error) };
    }
  } else {
    report.elevenlabs = { working: false, error: "ELEVENLABS_API_KEY is not set." };
  }
  if (apiKey) {
    const result = await synthesise(apiKey, "Hello", VOICES[0].neural, "English");
    report.gemini = { working: !!result.audio, model: result.model, failures: result.failures };
  } else {
    report.gemini = { working: false, error: "GEMINI_API_KEY is not set." };
  }
  return Response.json(report, { headers });
}

/**
 * Neural text-to-speech: `{ text, locale, voice }` → a WAV file.
 *
 * `voice` is one of the app's characters (amara, leo, zuri, theo); each maps
 * to a prebuilt Gemini voice. The client caches every answer on the device, so
 * a phrase is generated at most once per learner and voice.
 */
export async function POST(req: Request) {
  const apiKey = geminiKey();
  if (!apiKey && !elevenKey()) {
    return Response.json(
      { error: "No voice service is set up. Add ELEVENLABS_API_KEY — the device voice is used meanwhile." },
      { status: 501 }
    );
  }

  let body: { text?: unknown; locale?: unknown; voice?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Expected a JSON body." }, { status: 400 });
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  const locale = typeof body.locale === "string" && /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(body.locale) ? body.locale : "";
  if (!text || !locale) return Response.json({ error: "text and locale are required." }, { status: 400 });
  if (text.length > MAX_CHARS) {
    return Response.json({ error: `Text is limited to ${MAX_CHARS} characters.` }, { status: 413 });
  }
  if (typeof body.voice === "string" && !VOICES.some((voice) => voice.id === body.voice)) {
    return Response.json({ error: "Unknown voice." }, { status: 400 });
  }
  const character = getVoice(typeof body.voice === "string" ? body.voice : undefined);
  const language = languageName(locale);

  const cached = { "Cache-Control": "private, max-age=31536000, immutable" };
  let elevenError: string | undefined;
  if (elevenKey()) {
    try {
      const mp3 = await elevenSpeech(text, locale, character.id, req.signal);
      return new Response(new Blob([mp3], { type: "audio/mpeg" }), { headers: cached });
    } catch (error) {
      elevenError = describe(error);
      console.error("[tts] elevenlabs", elevenError);
    }
  }
  if (!apiKey) return Response.json({ error: "The voice service didn’t answer.", elevenlabs: elevenError }, { status: 502 });

  try {
    const { audio, failures } = await synthesise(apiKey, text, character.neural, language, req.signal);
    if (!audio) {
      console.error("[tts] every model failed", failures);
      return Response.json({ error: "The voice service didn’t answer.", failures }, { status: 502 });
    }
    return new Response(new Blob([audio.uint8Array as Uint8Array<ArrayBuffer>], { type: audio.mediaType || "audio/wav" }), {
      headers: { "Cache-Control": "private, max-age=31536000, immutable" },
    });
  } catch (error) {
    console.error("[tts]", error);
    return Response.json({ error: "The voice service didn’t answer." }, { status: 502 });
  }
}
