import Link from "next/link";
import { callAiHref } from "@/lib/site";

/** "Call our AI": dials the demo line once CONTACT.demoPhone is set, and opens the demos page until then. */
export default function CallAiLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const href = callAiHref();
  return href.startsWith("tel:") ? (
    <a className={className} href={href} data-pw="1">
      {children}
    </a>
  ) : (
    <Link className={className} href={href} data-pw="1">
      {children}
    </Link>
  );
}
