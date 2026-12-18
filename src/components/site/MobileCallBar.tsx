import CallAiLink from "./CallAiLink";

/** The header's "Call our AI" button, pinned to the bottom of the screen on phones (CSS shows it at 640px and below). */
export default function MobileCallBar() {
  return (
    <CallAiLink className="callbar">
      <span className="hdot" aria-hidden="true" />
      <span>Call our AI</span>
      <small>Hear it answer a real call</small>
    </CallAiLink>
  );
}
