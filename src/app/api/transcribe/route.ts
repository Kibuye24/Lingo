import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";

export const maxDuration = 30;

/** About a minute of 16 kHz mono WAV — far more than one spoken sentence. */
const MAX_BYTES = 2 * 1024 * 1024;

function geminiKey(): string | undefined {
  return process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY;
}

function languageName(locale: string): string {
  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(locale.split("-")[0]) ?? locale;
  } catch {
    return locale;
  }
}

/** Lets the client ask whether record-and-transcribe is switched on. */
export function GET() {
  return Response.json({ available: !!geminiKey() }, { headers: { "Cache-Control": "no-store" } });
}

/**
 * Speech to text for browsers without a working recogniser (Firefox, the
 * installed app on iPhone): multipart `audio` + `locale` → `{ text }`.
 *
 * Uses the same Gemini model as the tutor, which accepts audio directly. The
 * prompt forbids tidying up what was said — the transcript is scored against
 * the target phrase, so a "helpful" correction would hide the learner's slip.
 */
export async function POST(req: Request) {
  const apiKey = geminiKey();
  if (!apiKey) {
    return Response.json(
      { error: "No AI key set. Add GEMINI_API_KEY so browsers without built-in speech recognition can be heard." },
      { status: 501 }
    );
  }

  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES + 4096) {
    return Response.json({ error: "Recording too large." }, { status: 413 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "Expected multipart form data." }, { status: 400 });
  }

  const audio = form.get("audio");
  const localeField = form.get("locale");
  const locale = typeof localeField === "string" && /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(localeField) ? localeField : "";
  if (!(audio instanceof File) || !locale) {
    return Response.json({ error: "audio and locale are required." }, { status: 400 });
  }
  // "audio/webm;codecs=opus" → "audio/webm"
  const mediaType = audio.type.split(";")[0].trim().toLowerCase();
  if (!mediaType.startsWith("audio/")) {
    return Response.json({ error: "Only audio uploads are accepted." }, { status: 415 });
  }
  if (audio.size > MAX_BYTES) return Response.json({ error: "Recording too large." }, { status: 413 });
  if (audio.size === 0) return Response.json({ text: "" });

  const language = languageName(locale);

  try {
    const google = createGoogleGenerativeAI({ apiKey });
    const { text } = await generateText({
      model: google("gemini-3.6-flash"),
      temperature: 0,
      maxRetries: 1,
      abortSignal: req.signal,
      system: [
        `You are a speech-to-text engine. The speaker is a beginner practising ${language}.`,
        `Transcribe exactly what was said, in ${language} spelling.`,
        "Do not correct mistakes, do not translate, do not add words that were not spoken.",
        "Output only the spoken words on one line — no quotes, labels, timestamps or commentary.",
        "If there is no speech (silence, noise, music), output nothing at all.",
      ].join("\n"),
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: `Transcribe this ${language} recording.` },
            { type: "file", data: new Uint8Array(await audio.arrayBuffer()), mediaType },
          ],
        },
      ],
    });

    return Response.json({ text: clean(text) });
  } catch (error) {
    console.error("[transcribe]", error);
    return Response.json({ error: "The transcription service didn’t answer." }, { status: 502 });
  }
}

/** Models occasionally wrap the line in quotes or answer "(silence)". */
function clean(raw: string): string {
  const line = raw.trim().replace(/\s+/g, " ");
  if (/^[\[(<].*[\])>]$/.test(line)) return "";
  return line.replace(/^["'“”„«»]+|["'“”„«»]+$/g, "").trim();
}
