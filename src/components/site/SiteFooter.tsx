// Footer: the fixed company sentence from the content plan, links to every main page,
// and name, address and phone (keep them identical to Google Business Profile, LinkedIn, Clutch and Yelp).
import Link from "next/link";
import { SITE, CONTACT, PLACEHOLDER, addressLine, telHref } from "@/lib/site";

const COLUMNS: { title: string; links: [href: string, label: string][] }[] = [
  {
    title: "AI Solutions",
    links: [
      ["/ai-solutions/", "AI Solutions"],
      ["/ai-solutions/ai-phone-receptionist/", "AI Phone Receptionist"],
      ["/ai-solutions/ai-chatbot/", "AI Chatbot"],
      ["/ai-demos/", "Live Demos"],
    ],
  },
  {
    title: "Services",
    links: [
      ["/services/", "All services"],
      ["/services/web-development/", "Web Development"],
      ["/services/mobile-app-development/", "App Development"],
      ["/services/ui-ux-design/", "UI/UX Design"],
      ["/services/digital-marketing/", "Digital Marketing"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/how-it-works/", "How it works"],
      ["/work/", "Our work"],
      ["/success-stories/", "Success stories"],
      ["/insights/", "Insights"],
      ["/about/", "About"],
      ["/faq/", "FAQ"],
      ["/contact/", "Contact"],
    ],
  },
];

const colTitle = { fontFamily: "'Outfit',sans-serif", fontSize: "15px", fontWeight: "600", color: "#19232c" } as const;
const col = { display: "flex", flexDirection: "column", gap: "12px" } as const;

export default function SiteFooter() {
  const address = addressLine() || PLACEHOLDER.address;
  return (
    <footer style={{ background: "#f3f9f7", padding: "0 0 0", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "70px var(--px) 0", position: "relative", boxSizing: "border-box" }}>
        <div className="caps" style={{ position: "relative", zIndex: "1", height: "150px", marginBottom: "-44px", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "24px" }}>
          <div style={{ width: "130px", height: "90px", borderRadius: "999px 999px 0 0", background: "#22bd9a" }} />
          <div style={{ width: "150px", height: "120px", borderRadius: "999px 999px 0 0", background: "#dff2ec" }} />
          <div style={{ width: "180px", height: "150px", borderRadius: "999px 999px 0 0", background: "#057c67", overflow: "hidden", position: "relative" }}>
            <img src="/assets/79c71f8973651034a6e3b8f607939703.svg" alt="" style={{ position: "absolute", left: "12px", top: "22px", width: "156px" }} />
          </div>
          <div style={{ width: "150px", height: "110px", borderRadius: "999px 999px 0 0", background: "#bfe6da" }} />
          <div style={{ width: "130px", height: "80px", borderRadius: "999px 999px 0 0", background: "#22bd9a" }} />
        </div>
        <div className="fcard" style={{ position: "relative", zIndex: "2", background: "linear-gradient(135deg,#ffffff 0%,#e8f5f0 100%)", borderRadius: "48px", padding: "52px 64px 30px", boxShadow: "0 30px 70px rgba(1,66,59,.12)", border: "1px solid #d8ece5", display: "flex", flexDirection: "column", gap: "30px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 50px", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 280px", maxWidth: "320px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <Link href="/" aria-label="GetModernDev home" style={{ alignSelf: "flex-start", display: "flex" }}>
                <img src="/assets/2092d903fa07069f5d5e154fec902044.png" alt="GetModernDev" style={{ height: "36px", width: "auto", mixBlendMode: "multiply" }} />
              </Link>
              <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.6", color: "#4a5862" }}>{SITE.description}</p>
              <span style={{ fontSize: "13.5px", lineHeight: "1.5", color: "#19232c", fontWeight: "600" }}>Get new demos and practical tips by email.</span>
              <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
                <input className="subf" type="email" placeholder="Email address" aria-label="Email address" autoComplete="email" />
                <button type="button" className="pb pb-g subb" data-pw="1">
                  <span className="pbt">Subscribe</span>
                </button>
              </div>
              <span style={{ fontSize: "11.5px", color: "#7a8a86", lineHeight: "1.5" }}>
                I agree to receive communications from GetModernDev and accept the Privacy Notice.
              </span>
            </div>
            <div className="fcols" style={{ flex: "1 1 720px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "36px 40px" }}>
              {COLUMNS.map((c) => (
                <nav key={c.title} aria-label={c.title} style={col}>
                  <strong style={colTitle}>{c.title}</strong>
                  {c.links.map(([href, label]) => (
                    <Link key={href} className="fl" href={href}>
                      {label}
                    </Link>
                  ))}
                </nav>
              ))}
              <address style={{ ...col, fontStyle: "normal", maxWidth: "210px" }}>
                <strong style={colTitle}>Get in touch</strong>
                {CONTACT.phone ? (
                  <a className="fl" href={telHref(CONTACT.phone)}>{CONTACT.phone}</a>
                ) : (
                  <span className="fl">{PLACEHOLDER.phone}</span>
                )}
                {CONTACT.email ? (
                  <a className="fl" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                ) : (
                  <span className="fl">{PLACEHOLDER.email}</span>
                )}
                <span className="fl">{address}</span>
                <span className="fl">{CONTACT.hours}</span>
                <Link className="fl" href="/contact/" style={{ color: "#057c67", fontWeight: "600" }}>
                  Book a free call →
                </Link>
              </address>
            </div>
          </div>
          <div style={{ borderTop: "1px solid #cfe3dc", paddingTop: "18px", display: "flex", flexWrap: "wrap", gap: "12px 24px", justifyContent: "space-between", alignItems: "center", fontSize: "12.5px", color: "#4a5862" }}>
            <span>© {new Date().getFullYear()} GetModernDev. Registered in Delaware, US.</span>
            <span style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px" }}>
              <a className="fl" href="#" style={{ fontSize: "12.5px" }}>Terms</a>
              <a className="fl" href="#" style={{ fontSize: "12.5px" }}>Privacy Statement</a>
              <a className="fl" href="#" style={{ fontSize: "12.5px" }}>Cookies Notice</a>
              <a className="fl" href="#" style={{ fontSize: "12.5px" }}>Manage Cookies</a>
            </span>
            <span>
              {"Crafted by "}
              <strong style={{ color: "#057c67", fontFamily: "'Outfit',sans-serif" }}>GetModernDev</strong>
            </span>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "6px var(--px) 0", position: "relative", zIndex: "0", boxSizing: "border-box", overflow: "hidden" }}>
        <svg viewBox="0 0 1680 150" width="100%" style={{ display: "block" }} aria-hidden="true">
          <defs>
            <linearGradient id="wmv" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="150">
              <stop offset="0" stopColor="#057c67" stopOpacity=".55" />
              <stop offset=".5" stopColor="#22bd9a" stopOpacity=".28" />
              <stop offset="1" stopColor="#bfe6da" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text x="0" y="185" textLength="1680" lengthAdjust="spacing" fontFamily="Outfit, Inter, sans-serif" fontWeight="800" fontSize="200" fill="url(#wmv)">
            GETMODERNDEV
          </text>
        </svg>
      </div>
    </footer>
  );
}
