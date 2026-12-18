import fs from "node:fs";
import path from "node:path";

export type Faq = { q: string; a: string };

/** Turns a slice of JSX source into the plain text a visitor sees. */
function jsxText(src: string): string {
  return src
    .replace(/\{\s*("(?:[^"\\]|\\.)*")\s*\}/g, (_, lit: string) => JSON.parse(lit)) // {"text"} literals
    .replace(/<[^>]+>/g, " ") // tags
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?)])/g, "$1")
    .trim();
}

/**
 * Reads the numbered steps (ol.bl-ol) of a how-to article in src/content/<file>.tsx:
 * each section with a numbered list becomes one HowTo section named after its heading.
 */
export function extractHowTo(file: string): { name: string; steps: string[] }[] {
  const src = fs.readFileSync(path.join(process.cwd(), "src/content", `${file}.tsx`), "utf8");
  return src
    .split(/<section className="bl-s[^"]*" id="/)
    .slice(1)
    .filter((s) => s.includes('className="bl-ol"'))
    .map((s) => {
      const name = jsxText((s.match(/<h2>([\s\S]*?)<\/h2>/) || ["", ""])[1].replace(/<svg[\s\S]*?<\/svg>/g, ""));
      const list = s.slice(s.indexOf('className="bl-ol"'), s.indexOf("</ol>"));
      const steps = [...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => jsxText(m[1]));
      return { name, steps };
    });
}

/**
 * Reads the "Quick answers" accordions from a page's markup in src/content/<file>.tsx,
 * so the FAQPage structured data always matches the questions shown on the page.
 * Pages use .fqh/.fqa; Insights articles use .bl-qh/.bl-qa.
 */
export function extractFaqs(file: string): Faq[] {
  const src = fs.readFileSync(path.join(process.cwd(), "src/content", `${file}.tsx`), "utf8");
  const marker = /className="(?:fqh|bl-qh)"/g;
  const starts = [...src.matchAll(marker)].map((m) => m.index!);
  const faqs: Faq[] = [];
  starts.forEach((start, i) => {
    const block = src.slice(start, starts[i + 1] ?? src.length);
    const q = block.match(/<h3>([\s\S]*?)<\/h3>/);
    const aStart = block.search(/className="(?:fqa|bl-qa)"/);
    if (!q || aStart < 0) return;
    // The answer ends where its accordion item closes: stop at the next section or item.
    let answer = block.slice(aStart);
    const cut = answer.search(/<\/section>|className="(?:fq|bl-q)"/);
    if (cut > 0) answer = answer.slice(0, cut);
    const parts = [...answer.matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => jsxText(m[2]));
    const a = parts.filter(Boolean).join(" ");
    const question = jsxText(q[1]);
    if (question && a) faqs.push({ q: question, a });
  });
  return faqs;
}
