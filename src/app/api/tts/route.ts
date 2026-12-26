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

// ── Azure Speech (preferred) ────────────────────────────────────────────────
//
// Azure's neural voices are recorded from native speakers of each language,
// which matters more for a language course than a clever multilingual voice
// with an accent. Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION to use them.

function azureConfig(): { key: string; region: string } | null {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  return key && region ? { key, region: region.trim().toLowerCase() } : null;
}

interface AzureVoice {
  name: string;
  /** SSML prosody pitch, used to tell two characters apart when a language has one voice of that gender. */
  pitch?: string;
}

/** Per language: the voice for each character — amara, leo, zuri, theo. */
const AZURE_VOICES: Record<string, Record<string, AzureVoice>> = {
  nl: {
    amara: { name: "nl-NL-ColetteNeural" },
    leo: { name: "nl-NL-MaartenNeural" },
    zuri: { name: "nl-NL-FennaNeural" },
    theo: { name: "nl-NL-MaartenNeural", pitch: "-8%" },
  },
  fr: {
    amara: { name: "fr-FR-DeniseNeural" },
    leo: { name: "fr-FR-HenriNeural" },
    zuri: { name: "fr-FR-BrigitteNeural" },
    theo: { name: "fr-FR-AlainNeural" },
  },
  es: {
    amara: { name: "es-ES-ElviraNeural" },
    leo: { name: "es-ES-AlvaroNeural" },
    zuri: { name: "es-ES-AbrilNeural" },
    theo: { name: "es-ES-ArnauNeural" },
  },
  de: {
    amara: { name: "de-DE-KatjaNeural" },
    leo: { name: "de-DE-ConradNeural" },
    zuri: { name: "de-DE-AmalaNeural" },
    theo: { name: "de-DE-KillianNeural" },
  },
  it: {
    amara: { name: "it-IT-ElsaNeural" },
    leo: { name: "it-IT-DiegoNeural" },
    zuri: { name: "it-IT-IsabellaNeural" },
    theo: { name: "it-IT-GiuseppeNeural" },
  },
  sw: {
    amara: { name: "sw-KE-ZuriNeural" },
    leo: { name: "sw-KE-RafikiNeural" },
    zuri: { name: "sw-TZ-RehemaNeural" },
    theo: { name: "sw-TZ-DaudiNeural" },
  },
};

function escapeXml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

/** Returns MP3 bytes, or throws with a readable reason. */
async function azureSpeech(text: string, locale: string, character: string, signal?: AbortSignal): Promise<Uint8Array<ArrayBuffer>> {
  const config = azureConfig();
  if (!config) throw new Error("Azure Speech is not configured.");
  const voice = AZURE_VOICES[locale.split("-")[0].toLowerCase()]?.[character];
  if (!voice) throw new Error(`No Azure voice is mapped for ${locale}.`);

  const voiceLang = voice.name.split("-").slice(0, 2).join("-");
  const spoken = voice.pitch ? `<prosody pitch="${voice.pitch}">${escapeXml(text)}</prosody>` : escapeXml(text);
  const ssml = `<speak version="1.0" xml:lang="${voiceLang}"><voice name="${voice.name}">${spoken}</voice></speak>`;

  const res = await fetch(`https://${config.region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": config.key,
      "Content-Type": "application/ssml+xml",
      "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3",
      "User-Agent": "lingo",
    },
    body: ssml,
    signal,
  });
  if (!res.ok) {
    const detail = (await res.text().catch(() => "")).slice(0, 200);
    throw new Error(`Azure Speech answered ${res.status} ${res.statusText}${detail ? `: ${detail}` : ""}`);
  }
  const bytes = new Uint8Array(await res.arrayBuffer());
  if (!bytes.length) throw new Error("Azure Speech returned no audio.");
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
  const azure = azureConfig();
  const headers = { "Cache-Control": "no-store" };
  if (!new URL(req.url).searchParams.has("check")) {
    return Response.json({ available: !!azure || !!apiKey }, { headers });
  }

  const report: Record<string, unknown> = { available: !!azure || !!apiKey };
  if (azure) {
    try {
      await azureSpeech("Hello", "nl-NL", "amara");
      report.azure = { working: true, region: azure.region };
    } catch (error) {
      report.azure = { working: false, region: azure.region, error: describe(error) };
    }
  } else {
    report.azure = { working: false, error: "AZURE_SPEECH_KEY and AZURE_SPEECH_REGION are not both set." };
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
  if (!apiKey && !azureConfig()) {
    return Response.json(
      { error: "No voice service is set up. Add AZURE_SPEECH_KEY and AZURE_SPEECH_REGION — the device voice is used meanwhile." },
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
  let azureError: string | undefined;
  if (azureConfig()) {
    try {
      const mp3 = await azureSpeech(text, locale, character.id, req.signal);
      return new Response(new Blob([mp3], { type: "audio/mpeg" }), { headers: cached });
    } catch (error) {
      azureError = describe(error);
      console.error("[tts] azure", azureError);
    }
  }
  if (!apiKey) return Response.json({ error: "The voice service didn’t answer.", azure: azureError }, { status: 502 });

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
