// Main menu from the content plan:
// AI Solutions (Phone Receptionist, Chatbot, Live Demos) · Services (All services, Web, Apps, UI/UX, Marketing)
// · How It Works · Work (Projects, Success Stories) · Insights · About · Contact,
// plus a highlighted "Call our AI" button (pinned to the bottom of the screen on phones, see MobileCallBar).
import Link from "next/link";
import CallAiLink from "./CallAiLink";

// `short` is the label in the phone menu, where the group name is already shown above it.
type Item = { href: string; label: string; short?: string; note: string; icon: string };

const AI_ITEMS: Item[] = [
  { href: "/ai-solutions/", label: "AI Solutions", short: "All AI solutions", note: "Every AI service, where to start and what it costs", icon: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" },
  { href: "/ai-solutions/ai-phone-receptionist/", label: "AI Phone Receptionist", short: "Phone Receptionist", note: "Answers every call, takes orders, books appointments", icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" },
  { href: "/ai-solutions/ai-chatbot/", label: "AI Chatbot", short: "Chatbot", note: "Chat on your website, Instagram and WhatsApp", icon: "M4 5h16v11H9l-5 4z" },
  { href: "/ai-demos/", label: "Live Demos", note: "Call or chat with four demo businesses", icon: "M7 4l12 8-12 8z" },
];

const SERVICE_ITEMS: Item[] = [
  { href: "/services/", label: "All services", note: "Find the service that fits your problem", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { href: "/services/web-development/", label: "Web Development", note: "Fast websites that bring in calls and sales", icon: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01" },
  { href: "/services/mobile-app-development/", label: "App Development", note: "iOS and Android apps, launched fast", icon: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2" },
  { href: "/services/ui-ux-design/", label: "UI/UX Design", note: "Screens people understand the first time", icon: "M5 3l14 7-6 2-2 6z" },
  { href: "/services/digital-marketing/", label: "Digital Marketing", note: "SEO and ads reported in real customers", icon: "M4 20V10M10 20V4M16 20v-8M22 20H2" },
];

const WORK_ITEMS: Item[] = [
  { href: "/work/", label: "Projects", note: "Demo projects and client work you can open", icon: "M3 7h18v13H3zM8 7V4h8v3" },
  { href: "/success-stories/", label: "Success Stories", note: "What changed for the businesses we work with", icon: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z" },
];

const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: "6px" }}>
    <path d="M2.5 4.5L6 8l3.5-3.5" />
  </svg>
);

function Row({ item }: { item: Item }) {
  return (
    <Link className="ddrow" href={item.href}>
      <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#e3f3ee", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={item.icon} />
        </svg>
      </span>
      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        <strong style={{ fontFamily: "'Outfit',sans-serif", fontSize: "16px", fontWeight: "600", color: "#19232c" }}>{item.label}</strong>
        <span style={{ fontSize: "13px", lineHeight: "1.4", color: "#4a5862", fontWeight: "400" }}>{item.note}</span>
      </span>
    </Link>
  );
}

function Dropdown({ href, label, width, items, children }: { href: string; label: string; width: number; items: Item[]; children?: React.ReactNode }) {
  return (
    <div className="dd">
      <Link className="dl" href={href}>
        {label}
        <Chevron />
      </Link>
      <div className="menu" style={{ left: "-30px" }}>
        <div className="panel" style={{ width: `${width}px`, position: "relative" }}>
          <div style={{ flex: "1.25", display: "flex", flexDirection: "column", gap: "2px", padding: "4px" }}>
            {items.map((item) => (
              <Row key={item.href} item={item} />
            ))}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/** A phone-menu group that opens and closes on tap. Only one group is open at a time (same `name`). */
function MobileGroup({ label, items }: { label: string; items: Item[] }) {
  return (
    <details className="mgrp" name="mgrp">
      <summary>
        {label}
        <Chevron />
      </summary>
      <div className="msub">
        {items.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.short ?? item.label}
          </Link>
        ))}
      </div>
    </details>
  );
}

export default function SiteHeader() {
  return (
    <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "22px var(--px) 0", position: "relative", zIndex: "50" }}>
      <header className="hdr" style={{ background: "#fff", borderRadius: "999px", padding: "12px 14px 12px 28px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px", boxShadow: "0 14px 34px rgba(1,66,59,.10)" }}>
        <Link href="/" aria-label="GetModernDev home" style={{ display: "flex" }}>
          <img src="/assets/2092d903fa07069f5d5e154fec902044.png" alt="GetModernDev" style={{ height: "34px", width: "auto", mixBlendMode: "multiply" }} />
        </Link>
        <nav className="nav" aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
          <Dropdown href="/ai-solutions/" label="AI Solutions" width={760} items={AI_ITEMS}>
            <Link href="/ai-demos/" style={{ flex: "1", borderRadius: "20px", background: "#057c67", position: "relative", overflow: "hidden", minHeight: "300px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px", textDecoration: "none" }}>
              <div style={{ position: "absolute", right: "-50px", bottom: "-50px", width: "220px", height: "220px", borderRadius: "999px", background: "#22bd9a", opacity: ".4" }} />
              <span style={{ alignSelf: "flex-start", background: "#fff", color: "#01423b", fontSize: "11.5px", fontWeight: "700", padding: "5px 10px", borderRadius: "999px" }}>Our specialty</span>
              <strong style={{ fontFamily: "'Outfit',sans-serif", fontSize: "21px", lineHeight: "1.2", color: "#fff", fontWeight: "600", position: "relative" }}>Never miss a customer call again</strong>
              <span style={{ fontSize: "13px", lineHeight: "1.5", color: "#d6f2ea", position: "relative", fontWeight: "400" }}>Hear our AI receptionist live before you decide.</span>
              <img src="/assets/79c71f8973651034a6e3b8f607939703.svg" alt="" style={{ position: "absolute", left: "50%", marginLeft: "-62px", bottom: "-110px", width: "124px", filter: "drop-shadow(0 18px 24px rgba(1,66,59,.4))" }} />
            </Link>
          </Dropdown>
          <Dropdown href="/services/" label="Services" width={440} items={SERVICE_ITEMS} />
          <Link href="/how-it-works/">How it works</Link>
          <Dropdown href="/work/" label="Work" width={420} items={WORK_ITEMS} />
          <Link href="/insights/">Insights</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
        <details className="mnav">
          <summary aria-label="Menu">
            <span />
            <span />
            <span />
          </summary>
          {/* data-lenis-prevent: the menu scrolls on its own when it is taller than the screen */}
          <nav className="mpanel" aria-label="Main" data-lenis-prevent="">
            <MobileGroup label="AI Solutions" items={AI_ITEMS} />
            <MobileGroup label="Services" items={SERVICE_ITEMS} />
            <Link href="/how-it-works/">How it works</Link>
            <MobileGroup label="Work" items={WORK_ITEMS} />
            <Link href="/insights/">Insights</Link>
            <Link href="/about/">About</Link>
            <Link href="/contact/">Contact</Link>
            <Link className="btn pb pb-g mbtn" href="/contact/" data-pw="1">
              <span className="pbt">Book a free call</span>
            </Link>
          </nav>
        </details>
        <div className="hdr-cta">
          <CallAiLink className="btn pb hcall">
            <span className="hdot" aria-hidden="true" />
            <span className="pbt">Call our AI</span>
          </CallAiLink>
          <Link className="btn pb pb-g hbtn" href="/contact/" data-pw="1">
            <span className="pbt">Book a free call</span>
          </Link>
        </div>
      </header>
    </div>
  );
}
