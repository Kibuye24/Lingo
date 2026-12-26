/**
 * How much chrome a route gets.
 *
 *  - "immersive": a full-screen flow that draws its own close button and
 *    progress (lessons, module tests, review, sign-in, onboarding). No header,
 *    no floating nav.
 *  - "top": a tab's landing page — logo on the left, search and menu on the right.
 *  - "sub": a page inside a tab — back button, a quiet label, menu.
 */
export type Chrome = { kind: "immersive" } | { kind: "top" } | { kind: "sub"; label: string };

const SUB_LABELS: Record<string, string> = {
  woorden: "Vocabulary",
  grammatica: "Grammar",
  werkwoorden: "Verbs",
  bouwen: "Build sentences",
  klanken: "Pronunciation",
  profiel: "Profile",
  settings: "Settings",
  help: "Help & support",
};

export function chromeFor(pathname: string): Chrome {
  const parts = pathname.split("/").filter(Boolean);
  const [first, second, third] = parts;

  if (!first || first === "login" || first === "welcome" || first === "start") return { kind: "immersive" };
  if (second === "les" || second === "review" || third === "toets") return { kind: "immersive" };
  if (parts.length === 1 || second === "gesprek" || (third === "pad" && parts.length === 3)) {
    return { kind: "top" };
  }
  const label = SUB_LABELS[third ?? ""] ?? SUB_LABELS[second ?? ""] ?? "";
  return { kind: "sub", label };
}

export function isImmersive(pathname: string): boolean {
  return chromeFor(pathname).kind === "immersive";
}
