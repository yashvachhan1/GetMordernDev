import fs from "node:fs";
import path from "node:path";

/**
 * Inlines a page's own stylesheet from src/styles/pages/<name>.css.
 * The styles are rendered with the page so they are removed again when you
 * navigate away: pages reuse some class names with different rules.
 */
export default function PageStyles({ name }: { name: string }) {
  const css = fs.readFileSync(path.join(process.cwd(), "src/styles/pages", `${name}.css`), "utf8");
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
