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
  const headers = { "Cache-Control": "no-store" };
  if (!new URL(req.url).searchParams.has("check")) {
    return Response.json({ available: !!apiKey }, { headers });
  }
  if (!apiKey) return Response.json({ available: false, reason: "GEMINI_API_KEY is not set on the server." }, { headers });
  const result = await synthesise(apiKey, "Hello", VOICES[0].neural, "English");
  return Response.json(
    { available: true, working: !!result.audio, model: result.model, failures: result.failures },
    { headers }
  );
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
  if (!apiKey) {
    return Response.json(
      { error: "No AI key set. Add GEMINI_API_KEY to enable neural voices — the device voice is used meanwhile." },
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
