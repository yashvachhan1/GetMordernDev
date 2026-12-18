// The 404 page, converted from the "404 page" design export. The header and footer are the
// site's own; the links point at the real pages. Styles: src/styles/pages/not-found.css.
import type React from "react";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PageStyles from "@/components/site/PageStyles";
import NotFoundEffects from "@/effects/NotFoundEffects";

export default function NotFoundContent() {
  return (
    <>
      <PageStyles name="not-found" />
      <div style={{ width: "100%", background: "#f3f9f7", overflow: "clip" }}>
        <SiteHeader />
        <section className="svh" style={{ maxWidth: "1920px", margin: "0 auto", padding: "18px var(--px) 70px" }}>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <i />
            <span>
              Page not found
            </span>
          </nav>
          <div className="svh-g">
            <div className="svh-t">
              {" "}
              <span className="hq">
                <b />
                Error 404
              </span>
              {" "}
              <h1 className="svh-h">
                {"We couldn't find that page, "}
                <span>
                  but we can help you find the right one
                </span>
              </h1>
              <p className="svh-p">
                The link may be old, or the address may have a typo. Head back home, or jump straight to one of the pages people visit most.
              </p>
              <div className="svh-b">
                <Link className="pb pb-g" href="/" data-pw="1">
                  <span className="pbt">
                    Back to home
                  </span>
                </Link>
                <Link className="btn2 pb pb-w" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Contact us
                  </span>
                </Link>
              </div>
              <div className="svh-c">
                <Link href="/services/">
                  Services
                </Link>
                <Link href="/ai-solutions/">
                  AI Solutions
                </Link>
                <Link href="/work/">
                  Our work
                </Link>
                <Link href="/insights/">
                  Insights
                </Link>
                <Link href="/faq/">
                  FAQ
                </Link>
              </div>
            </div>
            <div className="svh-v">
              <div className="svh-glow" />
              <div className="orbwrap rv rvz">
                <svg className="sv" viewBox="0 0 560 500" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 11s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_pop_0p1_0p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="440" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_fade_0p3_0p8 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="56" rx="30" fill="#eef6f3" />
                      <rect x="24" y="60" width="512" height="26" rx="0" fill="#eef6f3" />
                      <circle cx="58" cy="58" r="6" fill="#e9a8a0" />
                      <circle cx="78" cy="58" r="6" fill="#f0cf94" />
                      <circle cx="98" cy="58" r="6" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_left_0p7_1p3 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="124" y="44" width="376" height="28" rx="14" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                      <g transform="translate(134 48.5) scale(0.7)" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z" />
                      </g>
                      <text x="160" y="63" fontSize="13" fontWeight="600" fill="#4a5862" textAnchor="start">
                        getmoderndev.com/oops
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_pop_1p5_2p1 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="150" y="322" fontSize="178" fontWeight="800" fill="#057c67" textAnchor="middle">
                        4
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_pop_2p0_2p7 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="280" cy="270" r="64" fill="none" stroke="#22bd9a" strokeWidth="24" strokeLinecap="round" pathLength="1" strokeDasharray="1" style={{ strokeDashoffset: "0" }} />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_pop_2p5_3p1 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="410" y="322" fontSize="178" fontWeight="800" fill="#057c67" textAnchor="middle">
                        4
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_move_3p2_6p6_5984 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="0" cy="0" r="17" fill="rgba(255,255,255,.65)" stroke="#01423b" strokeWidth="5" />
                      <path d="M12 12l16 16" stroke="#01423b" strokeWidth="7" strokeLinecap="round" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_ping_3p9_4p8 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="214" y="196" fontSize="26" fontWeight="800" fill="#d9893a" textAnchor="middle">
                        ?
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_ping_4p6_5p5 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="352" y="222" fontSize="26" fontWeight="800" fill="#d9893a" textAnchor="middle">
                        ?
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_ping_5p2_6p1000000000000005 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="258" y="338" fontSize="26" fontWeight="800" fill="#d9893a" textAnchor="middle">
                        ?
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_up_3p1_3p7 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="172" y="352" width="216" height="34" rx="17" fill="#fdf1e3" stroke="#d9893a" strokeWidth="2" />
                      <text x="280" y="375" fontSize="15" fontWeight="800" fill="#b86a1c" textAnchor="middle">
                        Page not found
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_fade_3p5_4p0 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="280" y="408" fontSize="13.5" fontWeight="600" fill="#4a5862" textAnchor="middle">
                        This page moved or never existed.
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_pop_7p0_7p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="150" y="420" width="260" height="36" rx="18" fill="#01423b" />
                      <g transform="translate(166 426) scale(0.95)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" />
                      </g>
                      <text x="296" y="443" fontSize="14.5" fontWeight="700" fill="#fff" textAnchor="middle">
                        Back to home
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_glow_8p0_8p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="150" y="420" width="260" height="36" rx="18" fill="none" stroke="#22bd9a" strokeWidth="3" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "nf_move_7p4_9p2_5132 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <g transform="translate(0 0)">
                        <path d="M0 0v22l6-5 5 11 5-2-5-11h8z" fill="#fff" stroke="#19232c" strokeWidth="2" strokeLinejoin="round" />
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#e3f3ee", padding: "80px 0 100px" }}>
          <div className="nf-w">
            <div className="nf-hd rv">
              <span className="hq">
                <b />
                Popular pages
              </span>
              <h2>
                Where would you like to go?
              </h2>
            </div>
            <div className="nf-g">
              <Link className="nf-c rv" href="/services/" style={{ "--i": "0" } as React.CSSProperties}>
                <span className="nf-i">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 7h16M4 12h16M4 17h10" />
                  </svg>
                </span>
                <b>
                  Services
                </b>
                <p>
                  Websites, apps, AI and marketing, all in one place.
                </p>
                <span className="nf-go">
                  Visit page
                </span>
              </Link>
              <Link className="nf-c rv" href="/ai-solutions/" style={{ "--i": "1" } as React.CSSProperties}>
                <span className="nf-i">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 5h16v11H9l-5 4z" />
                  </svg>
                </span>
                <b>
                  AI Solutions
                </b>
                <p>
                  AI receptionist, chatbots and automations that answer for you.
                </p>
                <span className="nf-go">
                  Visit page
                </span>
              </Link>
              <Link className="nf-c rv" href="/work/" style={{ "--i": "2" } as React.CSSProperties}>
                <span className="nf-i">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19V9l8-5 8 5v10zM9 19v-6h6v6" />
                  </svg>
                </span>
                <b>
                  Our work
                </b>
                <p>
                  Real projects, with the problem and what changed.
                </p>
                <span className="nf-go">
                  Visit page
                </span>
              </Link>
              <Link className="nf-c rv" href="/insights/" style={{ "--i": "3" } as React.CSSProperties}>
                <span className="nf-i">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 4h14v16H5zM8 9h8M8 13h8M8 17h5" />
                  </svg>
                </span>
                <b>
                  Insights
                </b>
                <p>
                  Plain-English guides on costs, SEO and going digital.
                </p>
                <span className="nf-go">
                  Visit page
                </span>
              </Link>
              <Link className="nf-c rv" href="/faq/" style={{ "--i": "4" } as React.CSSProperties}>
                <span className="nf-i">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.01" />
                  </svg>
                </span>
                <b>
                  FAQ
                </b>
                <p>
                  Quick answers before you get in touch.
                </p>
                <span className="nf-go">
                  Visit page
                </span>
              </Link>
              <Link className="nf-c rv" href="/contact/" style={{ "--i": "5" } as React.CSSProperties}>
                <span className="nf-i">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                  </svg>
                </span>
                <b>
                  Contact
                </b>
                <p>
                  Book a free 30-minute call or send us a note.
                </p>
                <span className="nf-go">
                  Visit page
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section id="contact" style={{ background: "#057c67", padding: "90px 0", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: "-60px", top: "-80px", width: "340px", height: "340px", borderRadius: "999px", background: "#22bd9a", opacity: ".3" }} />
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: "2" }}>
            <div style={{ maxWidth: "820px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center", textAlign: "center" }}>
              <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em", lineHeight: "1.08", color: "#fff", maxWidth: "800px" }}>
                {"Still can't find what you need?"}
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#e3f6f1", maxWidth: "600px" }}>
                {"Tell us what you were looking for and we'll point you to the right place, usually within one business day."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
                <Link className="pb pb-w" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Book a free call
                  </span>
                </Link>
                <Link className="pb pb-o" href="/ai-demos/" data-pw="1">
                  <span className="pbt">
                    Call our AI demo
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
      <NotFoundEffects />
    </>
  );
}
