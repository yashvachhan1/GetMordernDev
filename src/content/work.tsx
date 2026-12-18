// Generated from the design export by _build/convert.mjs
import type React from "react";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PageStyles from "@/components/site/PageStyles";
import WorkEffects from "@/effects/WorkEffects";

export default function WorkContent() {
  return (
    <>
      <PageStyles name="work" />
      <div style={{ width: "100%", background: "#f3f9f7", overflow: "clip" }}>
        <SiteHeader />
        <section className="svh" style={{ maxWidth: "1920px", margin: "0 auto", padding: "18px var(--px) 70px" }}>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <i />
            <span>
              Work
            </span>
          </nav>
          <div className="svh-g">
            <div className="svh-t">
              {" "}
              <span className="hq">
                <b />
                Want to see it before you believe it?
              </span>
              {" "}
              <h1 className="svh-h">
                {"Our work: "}
                <span>
                  open it, call it, click around
                </span>
              </h1>
              <p className="svh-p">
                {"GetModernDev designs and builds websites, mobile apps, and AI phone and chat assistants for small and mid-sized businesses across the US. Start with the four demo projects below. They're live, so you can test them right now."}
              </p>
              <div className="svh-b">
                <a className="btn pb pb-g" href="#demos" data-pw="1">
                  <span className="pbt">
                    Call our AI demo: [Demo Phone Number]
                  </span>
                </a>
                <Link className="btn2 pb pb-w" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Book a free 30-min call
                  </span>
                </Link>
              </div>
              <div className="wk-fs" role="group" aria-label="Filter projects">
                <button className="wk-f on" data-f="all" type="button">
                  All
                </button>
                <button className="wk-f" data-f="ai" type="button">
                  AI
                </button>
                <button className="wk-f" data-f="web" type="button">
                  Websites
                </button>
                <button className="wk-f" data-f="app" type="button">
                  Apps
                </button>
                <button className="wk-f" data-f="ux" type="button">
                  UI/UX
                </button>
                <button className="wk-f" data-f="mk" type="button">
                  Marketing
                </button>
              </div>
            </div>
            <div className="svh-v">
              <div className="svh-glow" />
              <div className="orbwrap rv rvz">
                <svg className="sv" viewBox="0 0 560 500" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_pop_0p1_0p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="440" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_fade_0p4_0p9 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="44" rx="30" fill="#eef6f3" />
                      <rect x="24" y="56" width="512" height="18" rx="0" fill="#eef6f3" />
                      <circle cx="50" cy="52" r="5" fill="#cfe0db" />
                      <circle cx="68" cy="52" r="5" fill="#cfe0db" />
                      <circle cx="86" cy="52" r="5" fill="#cfe0db" />
                      <rect x="112" y="41" width="250" height="22" rx="11" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                      <text x="126" y="57" fontSize="11.5" fontWeight="600" fill="#6b7b84" textAnchor="start">
                        getmoderndev.com/work
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_pop_0p9_1p4500000000000002 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="92" width="224" height="140" rx="22" fill="#eef6f3" />
                      <circle cx="84" cy="130" r="20" fill="#057c67" />
                      <g transform="translate(72 118) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                      </g>
                      <text x="114" y="126" fontSize="14" fontWeight="700" fill="#19232c" textAnchor="start">
                        {"Stitch & Seam"}
                      </text>
                      <text x="114" y="144" fontSize="11.5" fontWeight="500" fill="#6b7b84" textAnchor="start">
                        Tailors
                      </text>
                      <rect x="64" y="168" width="150" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="64" y="184" width="108" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="64" y="202" width="98" height="22" rx="11" fill="#fdf1e3" />
                      <text x="113" y="217" fontSize="10.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                        Demo project
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_pop_1p5_2p05 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="288" y="92" width="224" height="140" rx="22" fill="#eef6f3" />
                      <circle cx="324" cy="130" r="20" fill="#057c67" />
                      <g transform="translate(312 118) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 4h3l2.2 11h10.3l2-8H7M10 20a1 1 0 1 0 0 .01M17 20a1 1 0 1 0 0 .01" />
                      </g>
                      <text x="354" y="126" fontSize="14" fontWeight="700" fill="#19232c" textAnchor="start">
                        {"Fire & Fork"}
                      </text>
                      <text x="354" y="144" fontSize="11.5" fontWeight="500" fill="#6b7b84" textAnchor="start">
                        Kitchen
                      </text>
                      <rect x="304" y="168" width="150" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="304" y="184" width="108" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="304" y="202" width="98" height="22" rx="11" fill="#fdf1e3" />
                      <text x="353" y="217" fontSize="10.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                        Demo project
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_pop_2p1_2p6500000000000004 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="248" width="224" height="140" rx="22" fill="#eef6f3" />
                      <circle cx="84" cy="286" r="20" fill="#057c67" />
                      <g transform="translate(72 274) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 5h16v11H9l-5 4z" />
                      </g>
                      <text x="114" y="282" fontSize="14" fontWeight="700" fill="#19232c" textAnchor="start">
                        Luxe Lane
                      </text>
                      <text x="114" y="300" fontSize="11.5" fontWeight="500" fill="#6b7b84" textAnchor="start">
                        Salon
                      </text>
                      <rect x="64" y="324" width="150" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="64" y="340" width="108" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="64" y="358" width="98" height="22" rx="11" fill="#fdf1e3" />
                      <text x="113" y="373" fontSize="10.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                        Demo project
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_pop_2p7_3p25 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="288" y="248" width="224" height="140" rx="22" fill="#eef6f3" />
                      <circle cx="324" cy="286" r="20" fill="#057c67" />
                      <g transform="translate(312 274) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" />
                      </g>
                      <text x="354" y="282" fontSize="14" fontWeight="700" fill="#19232c" textAnchor="start">
                        Summit Plumbing
                      </text>
                      <text x="354" y="300" fontSize="11.5" fontWeight="500" fill="#6b7b84" textAnchor="start">
                        {"Plumbing & Air"}
                      </text>
                      <rect x="304" y="324" width="150" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="304" y="340" width="108" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="304" y="358" width="98" height="22" rx="11" fill="#fdf1e3" />
                      <text x="353" y="373" fontSize="10.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                        Demo project
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_ping_3p6_4p8 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="84" cy="130" r="26" fill="none" stroke="#22bd9a" strokeWidth="2.5" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_ping_4p2_5p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="84" cy="130" r="26" fill="none" stroke="#22bd9a" strokeWidth="2.5" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_up_4p0_4p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="414" width="168" height="36" rx="18" fill="#01423b" />
                      <g transform="translate(60 423) scale(0.75)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                      </g>
                      <text x="142" y="437" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">
                        Call it
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_up_4p6_5p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="228" y="414" width="168" height="36" rx="18" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                      <text x="312" y="437" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="middle">
                        Click around
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_up_5p2_5p8 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="408" y="414" width="104" height="36" rx="18" fill="#dff2ec" />
                      <text x="460" y="437" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Live
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_glow_6p4_8p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="288" y="248" width="224" height="140" rx="22" fill="none" stroke="#22bd9a" strokeWidth="3" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "wh_move_5p6_10p5_7044 12s linear infinite both" }}>
                      <g>
                        <path d="M0 0 L0 17 L4.5 13 L8 21 L11 19.5 L7.5 12 L13 12Z" fill="#19232c" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section id="demos" style={{ padding: "70px 0 100px" }}>
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "48px", alignItems: "center" }}>
            <div className="sec-h rv">
              <h2>
                Four demo projects you can try today
              </h2>
              <p>
                {"These four businesses are made up. We built a website and an AI assistant for each one to show how the AI handles real situations. Every card is tagged \"Demo project\"."}
              </p>
            </div>
            <div className="wk-g">
              <article className="wk-c rv" data-cat="ai web">
                <div className="wk-v">
                  <svg className="sv" viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 10s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_pop_0p1_0p6 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="24" y="20" width="512" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_fade_0p5_1p0 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="40" width="170" height="30" rx="15" fill="#dff2ec" />
                        <circle cx="66" cy="55" r="9" fill="#057c67" />
                        <g transform="translate(60 49) scale(0.5)" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </g>
                        <text x="82" y="60" fontSize="12" fontWeight="700" fill="#01423b" textAnchor="start">
                          Incoming call
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_ping_1p0_2p4 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="66" cy="55" r="12" fill="none" stroke="#22bd9a" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "d1_left_1p6_2p2 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="86" width="252" height="56" rx="16" fill="#eef1f0" />
                        <text x="62" y="108" fontSize="11.5" fontWeight="500" fill="#19232c" textAnchor="start">
                          Hem for a wedding
                        </text>
                        <text x="62" y="124" fontSize="11.5" fontWeight="500" fill="#19232c" textAnchor="start">
                          this Saturday, please
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d1_right_3p2_3p8 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="80" y="152" width="220" height="56" rx="16" fill="#057c67" />
                        <text x="94" y="174" fontSize="11.5" fontWeight="600" fill="#fff" textAnchor="start">
                          Rush job. Drop-off
                        </text>
                        <text x="94" y="190" fontSize="11.5" fontWeight="600" fill="#fff" textAnchor="start">
                          Thursday at 10?
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d1_left_4p2_4p8 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="320" y="40" width="192" height="184" rx="22" fill="#eef6f3" />
                        <text x="336" y="66" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                          Drop-off
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_pop_4p4_4p9 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="334" y="80" width="24" height="34" rx="9" fill="#fff" stroke="#d5e3df" strokeWidth="1.2" />
                        <text x="346" y="102" fontSize="12" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                          M
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_pop_4p5_5p0 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="363" y="80" width="24" height="34" rx="9" fill="#fff" stroke="#d5e3df" strokeWidth="1.2" />
                        <text x="375" y="102" fontSize="12" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                          T
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_pop_4p6000000000000005_5p1000000000000005 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="392" y="80" width="24" height="34" rx="9" fill="#fff" stroke="#d5e3df" strokeWidth="1.2" />
                        <text x="404" y="102" fontSize="12" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                          W
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_pop_4p7_5p2 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="421" y="80" width="24" height="34" rx="9" fill="#fff" stroke="#d5e3df" strokeWidth="1.2" />
                        <text x="433" y="102" fontSize="12" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                          T
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_pop_4p800000000000001_5p300000000000001 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="450" y="80" width="24" height="34" rx="9" fill="#fff" stroke="#d5e3df" strokeWidth="1.2" />
                        <text x="462" y="102" fontSize="12" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                          F
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_pop_4p9_5p4 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="479" y="80" width="24" height="34" rx="9" fill="#fff" stroke="#d5e3df" strokeWidth="1.2" />
                        <text x="491" y="102" fontSize="12" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                          S
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_pop_5p6_6p1 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="421" y="80" width="24" height="34" rx="9" fill="#22bd9a" />
                        <text x="433" y="102" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                          T
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_up_6p2_6p8 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="334" y="130" width="164" height="26" rx="13" fill="#fdf1e3" />
                        <text x="416" y="148" fontSize="11" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          Rush · Saturday wedding
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_fade_4p8_5p4 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="334" y="172" width="120" height="8" rx="4" fill="#c9d8d4" />
                        <rect x="334" y="188" width="92" height="8" rx="4" fill="#c9d8d4" />
                        <rect x="334" y="204" width="106" height="8" rx="4" fill="#c9d8d4" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d1_up_7p2_7p8 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="238" width="464" height="56" rx="28" fill="#01423b" />
                        <circle cx="80" cy="266" r="14" fill="#22bd9a" />
                        <path d="M74 266 l4 4 l8 -9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
                        <text x="104" y="271" fontSize="14" fontWeight="700" fill="#fff" textAnchor="start">
                          Booked: drop-off slot confirmed
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="wk-b">
                  <div className="wk-tg">
                    <span className="wk-t1">
                      Demo project
                    </span>
                    <span className="wk-t2">
                      AI phone receptionist
                    </span>
                    <span className="wk-t2">
                      Website
                    </span>
                  </div>
                  <h3>
                    {"Stitch & Seam Tailors"}
                  </h3>
                  <p className="wk-s">
                    phone orders for a tailor shop
                  </p>
                  <div className="wk-r">
                    <b>
                      The problem
                    </b>
                    <span>
                      The owner is mid-fitting with a mouth full of pins when the phone rings.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What we built
                    </b>
                    <span>
                      A one-page site and an AI phone receptionist that quotes from the price list, asks when the customer needs it, and books a drop-off slot.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What to notice
                    </b>
                    <span>
                      {"A wedding this Saturday gets handled differently from \"whenever you have time\"."}
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      Try it
                    </b>
                    <span className="wk-try">
                      <span className="wk-p">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </svg>
                        [Demo Line 1]
                      </span>
                      <span className="wk-p">
                        [Demo URL 1]
                      </span>
                    </span>
                  </div>
                </div>
              </article>
              <article className="wk-c rv" data-cat="ai web">
                <div className="wk-v">
                  <svg className="sv" viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 11s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_pop_0p1_0p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="24" y="20" width="512" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_pop_0p5_0p9 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="66" cy="56" r="18" fill="#dff2ec" />
                        <g transform="translate(57 47) scale(0.75)" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </g>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_ping_0p9_2p3 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="66" cy="56" r="20" fill="none" stroke="#22bd9a" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_pop_0p9_1p3 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="118" cy="56" r="18" fill="#dff2ec" />
                        <g transform="translate(109 47) scale(0.75)" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </g>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_ping_1p3_2p7 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="118" cy="56" r="20" fill="none" stroke="#22bd9a" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_pop_1p3_1p7000000000000002 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="170" cy="56" r="18" fill="#dff2ec" />
                        <g transform="translate(161 47) scale(0.75)" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </g>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_ping_1p7000000000000002_3p1 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="170" cy="56" r="20" fill="none" stroke="#22bd9a" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_fade_1p6_2p0 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <text x="222" y="61" fontSize="12.5" fontWeight="700" fill="#d9893a" textAnchor="start">
                          3 lines ringing
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "d2_left_2p0_2p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="92" width="250" height="150" rx="20" fill="#eef6f3" />
                        <text x="64" y="118" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                          Order
                        </text>
                        <rect x="64" y="128" width="218" height="1.5" rx="0" fill="#d5e3df" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_fade_2p8_3p2 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <text x="64" y="152" fontSize="12.5" fontWeight="600" fill="#19232c" textAnchor="start">
                          Burger ×2
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_on_3p4_5p4 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <text x="64" y="176" fontSize="12.5" fontWeight="600" fill="#19232c" textAnchor="start">
                          Fries ×1
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_on_5p6_11 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <text x="64" y="176" fontSize="12.5" fontWeight="700" fill="#d9893a" textAnchor="start">
                          Salad ×1
                        </text>
                        <rect x="180" y="162" width="86" height="20" rx="10" fill="#fdf1e3" />
                        <text x="223" y="176" fontSize="10.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          changed
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_pop_6p6_7p2 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="64" y="198" width="218" height="30" rx="15" fill="#057c67" />
                        <text x="173" y="218" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                          Total read back
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d2_right_4p6_5p2 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="318" y="92" width="194" height="70" rx="20" fill="#fdf1e3" />
                        <text x="334" y="120" fontSize="12" fontWeight="600" fill="#d9893a" textAnchor="start">
                          {"\"Wait, make that"}
                        </text>
                        <text x="334" y="138" fontSize="12" fontWeight="600" fill="#d9893a" textAnchor="start">
                          {"a salad instead\""}
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d2_right_7p0_7p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="318" y="172" width="194" height="70" rx="20" fill="#dff2ec" />
                        <text x="334" y="198" fontSize="12" fontWeight="600" fill="#01423b" textAnchor="start">
                          Got it. Total is
                        </text>
                        <text x="334" y="216" fontSize="12" fontWeight="700" fill="#01423b" textAnchor="start">
                          ready at 7:15 pm
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d2_up_8p2_8p8 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="258" width="464" height="40" rx="20" fill="#01423b" />
                        <text x="280" y="284" fontSize="13.5" fontWeight="700" fill="#fff" textAnchor="middle">
                          Keeps up when you change your mind
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="wk-b">
                  <div className="wk-tg">
                    <span className="wk-t1">
                      Demo project
                    </span>
                    <span className="wk-t2">
                      AI phone orders
                    </span>
                    <span className="wk-t2">
                      Website
                    </span>
                  </div>
                  <h3>
                    {"Fire & Fork Kitchen"}
                  </h3>
                  <p className="wk-s">
                    takeout orders during the dinner rush
                  </p>
                  <div className="wk-r">
                    <b>
                      The problem
                    </b>
                    <span>
                      Friday, 6:30 pm, one person on the counter and three lines ringing.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What we built
                    </b>
                    <span>
                      A restaurant site and an AI that takes the whole order by phone, reads it back, and gives the total and pickup time.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What to notice
                    </b>
                    <span>
                      Change your mind halfway through the order. It keeps up.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      Try it
                    </b>
                    <span className="wk-try">
                      <span className="wk-p">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </svg>
                        [Demo Line 2]
                      </span>
                      <span className="wk-p">
                        [Demo URL 2]
                      </span>
                    </span>
                  </div>
                </div>
              </article>
              <article className="wk-c rv" data-cat="ai web">
                <div className="wk-v">
                  <svg className="sv" viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 11s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d3_pop_0p1_0p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="24" y="20" width="512" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "d3_left_0p6_1p2 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="40" width="230" height="34" rx="16" fill="#eef1f0" />
                        <text x="62" y="62" fontSize="11.5" fontWeight="500" fill="#19232c" textAnchor="start">
                          How long is a balayage?
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d3_right_1p8_2p4 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="84" width="230" height="34" rx="16" fill="#057c67" />
                        <text x="62" y="106" fontSize="11.5" fontWeight="600" fill="#fff" textAnchor="start">
                          Around 3 hours. Want a time?
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "d3_left_3p4_4p0 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="128" width="120" height="34" rx="16" fill="#eef1f0" />
                        <text x="62" y="150" fontSize="11.5" fontWeight="500" fill="#19232c" textAnchor="start">
                          Saturday?
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d3_right_4p6_5p2 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="172" width="230" height="34" rx="16" fill="#057c67" />
                        <text x="62" y="194" fontSize="11.5" fontWeight="600" fill="#fff" textAnchor="start">
                          Here are the open times
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d3_right_5p0_5p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="300" y="40" width="212" height="170" rx="22" fill="#eef6f3" />
                        <text x="316" y="66" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                          Saturday · with Mia
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d3_pop_5p8_6p2 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="316" y="80" width="180" height="32" rx="16" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                        <text x="406" y="101" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="middle">
                          10:00
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d3_pop_6p2_6p6000000000000005 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="316" y="120" width="180" height="32" rx="16" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                        <text x="406" y="141" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="middle">
                          1:30
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d3_pop_6p6_7p0 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="316" y="160" width="180" height="32" rx="16" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                        <text x="406" y="181" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="middle">
                          4:00
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d3_on_7p4_11 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="316" y="120" width="180" height="32" rx="16" fill="#22bd9a" />
                        <text x="406" y="141" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">
                          1:30
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d3_up_8p0_8p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="226" width="464" height="56" rx="28" fill="#01423b" />
                        <circle cx="80" cy="254" r="14" fill="#22bd9a" />
                        <path d="M74 254 l4 4 l8 -9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
                        <text x="104" y="259" fontSize="14" fontWeight="700" fill="#fff" textAnchor="start">
                          Booked: Saturday 1:30 pm
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="wk-b">
                  <div className="wk-tg">
                    <span className="wk-t1">
                      Demo project
                    </span>
                    <span className="wk-t2">
                      AI chatbot
                    </span>
                    <span className="wk-t2">
                      Website
                    </span>
                  </div>
                  <h3>
                    Luxe Lane Salon
                  </h3>
                  <p className="wk-s">
                    late-night bookings by chat
                  </p>
                  <div className="wk-r">
                    <b>
                      The problem
                    </b>
                    <span>
                      Booking requests arrive by chat and Instagram DM after closing time.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What we built
                    </b>
                    <span>
                      A salon site with an AI chatbot that answers price questions, shows open times with the right stylist, and books the appointment.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What to notice
                    </b>
                    <span>
                      Ask how long a balayage takes, then ask for Saturday.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      Try it
                    </b>
                    <span className="wk-try">
                      <span className="wk-p">
                        [Demo URL 3]
                      </span>
                      <span className="wk-p">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </svg>
                        [Demo Line 3]
                      </span>
                    </span>
                  </div>
                </div>
              </article>
              <article className="wk-c rv" data-cat="ai web">
                <div className="wk-v">
                  <svg className="sv" viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 11s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d4_pop_0p1_0p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="24" y="20" width="512" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d4_fade_0p4_1p0 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="40" width="130" height="30" rx="15" fill="#01423b" />
                        <g transform="translate(58 46) scale(0.7)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
                        </g>
                        <text x="112" y="60" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="start">
                          2:00 am
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "d4_left_1p2_1p8 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="86" width="200" height="34" rx="16" fill="#eef1f0" />
                        <text x="62" y="108" fontSize="11.5" fontWeight="700" fill="#19232c" textAnchor="start">
                          {"\"I smell gas\""}
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d4_right_2p6_3p2 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="130" width="262" height="70" rx="16" fill="#fdf1e3" stroke="#d9893a" strokeWidth="2" />
                        <text x="62" y="154" fontSize="12" fontWeight="700" fill="#d9893a" textAnchor="start">
                          Safety first:
                        </text>
                        <text x="62" y="172" fontSize="11.5" fontWeight="600" fill="#d9893a" textAnchor="start">
                          leave the house, no switches,
                        </text>
                        <text x="62" y="188" fontSize="11.5" fontWeight="600" fill="#d9893a" textAnchor="start">
                          call the gas company.
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d4_pop_4p2_4p8 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="330" y="40" width="182" height="34" rx="17" fill="#fde4de" />
                        <text x="421" y="62" fontSize="12.5" fontWeight="700" fill="#c0502f" textAnchor="middle">
                          Emergency
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d4_pop_4p8_5p4 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="330" y="82" width="182" height="34" rx="17" fill="#eef1f0" />
                        <text x="421" y="104" fontSize="12.5" fontWeight="700" fill="#6b7b84" textAnchor="middle">
                          Can wait
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "d4_right_6p0_6p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="330" y="130" width="182" height="70" rx="20" fill="#dff2ec" />
                        <circle cx="358" cy="165" r="18" fill="#057c67" />
                        <g transform="translate(347 154) scale(0.9)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" />
                        </g>
                        <text x="384" y="160" fontSize="12" fontWeight="700" fill="#01423b" textAnchor="start">
                          On-call tech
                        </text>
                        <text x="384" y="178" fontSize="11.5" fontWeight="600" fill="#2b6b5e" textAnchor="start">
                          text sent
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d4_ping_6p6_8p0 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="358" cy="165" r="22" fill="none" stroke="#22bd9a" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "d4_up_7p8_8p4 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="224" width="464" height="56" rx="28" fill="#01423b" />
                        <text x="280" y="258" fontSize="14" fontWeight="700" fill="#fff" textAnchor="middle">
                          Emergencies first. Jobs that can wait, later.
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="wk-b">
                  <div className="wk-tg">
                    <span className="wk-t1">
                      Demo project
                    </span>
                    <span className="wk-t2">
                      AI dispatcher
                    </span>
                    <span className="wk-t2">
                      Website
                    </span>
                  </div>
                  <h3>
                    {"Summit Plumbing & Air"}
                  </h3>
                  <p className="wk-s">
                    after-hours emergency calls
                  </p>
                  <div className="wk-r">
                    <b>
                      The problem
                    </b>
                    <span>
                      A pipe bursts at 2 am, and whoever answers first gets the job.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What we built
                    </b>
                    <span>
                      A home services site and an AI dispatcher that separates emergencies from jobs that can wait, and texts the on-call technician.
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What to notice
                    </b>
                    <span>
                      {"Say \"I smell gas\". It gives safety instructions before anything else."}
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      Try it
                    </b>
                    <span className="wk-try">
                      <span className="wk-p">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </svg>
                        [Demo Line 4]
                      </span>
                      <span className="wk-p">
                        [Demo URL 4]
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            </div>
            <div className="wk-empty" role="status">
              {"Nothing in this category yet. We only list real, finished projects, and only with the client's written OK."}
            </div>
            {" "}
            <a className="btn pb pb-g rv" href="#demos" data-pw="1">
              <span className="pbt">
                See all four demos in detail
              </span>
            </a>
            {" "}
          </div>
        </section>
        <section id="clients">
          {" "}
          <svg viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" style={{ display: "block", width: "100%", height: "46px", marginBottom: "-1px" }}>
            <path d="M0 28C220 58 470 2 720 26S1190 54 1440 18V56H0Z" fill="#e3f3ee" />
          </svg>
          {" "}
          <div style={{ background: "#e3f3ee", padding: "20px 0 90px" }}>
            <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "48px", alignItems: "center" }}>
              <div className="sec-h rv">
                <h2>
                  Client projects
                </h2>
              </div>
              <div className="wk-note rv">
                {"[Add a card only for a real, finished project, with the client's written OK. Keep this section off the page until there's at least one.]"}
              </div>
              <div className="wk-cl rv">
                <div className="wk-cv">
                  <svg className="sv" viewBox="0 0 560 380" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 11s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "cl_pop_0p1_0p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="24" y="20" width="512" height="340" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "cl_left_0p5_1p1 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="44" width="110" height="230" rx="22" fill="#eef6f3" stroke="#d5e3df" strokeWidth="1.5" />
                        <rect x="60" y="64" width="86" height="10" rx="5" fill="#c9d8d4" />
                        <rect x="60" y="84" width="86" height="70" rx="10" fill="#c9d8d4" />
                        <rect x="60" y="164" width="60" height="8" rx="4" fill="#c9d8d4" />
                        <rect x="60" y="180" width="70" height="8" rx="4" fill="#c9d8d4" />
                        <text x="103" y="296" fontSize="12" fontWeight="700" fill="#6b7b84" textAnchor="middle">
                          Before
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "cl_fade_1p4_1p8 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <path d="M168 150 H196" fill="none" stroke="#8a9aa2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
                        <path d="M190 142 l8 8 -8 8" fill="none" stroke="#8a9aa2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "cl_pop_1p8_2p4 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="206" y="44" width="110" height="230" rx="22" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                        <rect x="218" y="64" width="86" height="10" rx="5" fill="#22bd9a" />
                        <rect x="218" y="84" width="86" height="70" rx="10" fill="#fff" />
                        <rect x="218" y="164" width="60" height="8" rx="4" fill="#bfe6da" />
                        <rect x="218" y="180" width="70" height="8" rx="4" fill="#bfe6da" />
                        <text x="261" y="296" fontSize="12" fontWeight="700" fill="#01423b" textAnchor="middle">
                          After
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "cl_right_3p0_3p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="338" y="44" width="174" height="120" rx="22" fill="#fdf1e3" stroke="#d9893a" strokeWidth="2" strokeDasharray="7 6" />
                        <text x="425" y="76" fontSize="12" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          Result
                        </text>
                        <text x="425" y="114" fontSize="19" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          [one number]
                        </text>
                        <text x="425" y="140" fontSize="12" fontWeight="600" fill="#d9893a" textAnchor="middle">
                          [time period]
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "cl_right_4p0_4p6 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="338" y="178" width="174" height="96" rx="22" fill="#eef6f3" />
                        <text x="425" y="206" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="middle">
                          [Client name]
                        </text>
                        <text x="425" y="226" fontSize="11.5" fontWeight="500" fill="#6b7b84" textAnchor="middle">
                          [type of business]
                        </text>
                        <text x="425" y="246" fontSize="11.5" fontWeight="500" fill="#6b7b84" textAnchor="middle">
                          [city, state]
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "cl_up_5p4_6p0 11s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="48" y="312" width="464" height="34" rx="17" fill="#01423b" />
                        <circle cx="70" cy="329" r="10" fill="#22bd9a" />
                        <path d="M65 329 l3 3 l6 -7" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
                        <text x="90" y="334" fontSize="13" fontWeight="700" fill="#fff" textAnchor="start">
                          {"Only with the client's written OK"}
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="wk-tp">
                  <h3>
                    [Client name]: [what we built, in five words or less]
                  </h3>
                  <div className="wk-r">
                    <b>
                      Business
                    </b>
                    <span>
                      [type of business], [city, state]
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      Service
                    </b>
                    <span>
                      [AI / Website / App / UI/UX / Marketing]
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      The problem
                    </b>
                    <span>
                      {"[what wasn't working, in the client's own words]"}
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      What we built
                    </b>
                    <span>
                      [the two or three parts that mattered most]
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      Result
                    </b>
                    <span>
                      [one number the client confirmed, with the time period]
                    </span>
                  </div>
                  <div className="wk-r">
                    <b>
                      Link
                    </b>
                    <span>
                      Read the project: [project page URL]
                    </span>
                  </div>
                </div>
              </div>
              <h3 className="wk-h3 rv">
                What to show for each service
              </h3>
              <div className="cp cp3">
                <div className="cp-h">
                  <span>
                    Service
                  </span>
                  <span>
                    Screenshot or clip
                  </span>
                  <span>
                    Result to ask the client for
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    AI assistant
                  </b>
                  <span data-l="Screenshot or clip">
                    Short recording of a real call, with permission
                  </span>
                  <span data-l="Result to ask the client for">
                    Calls answered and bookings made per month
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    Website
                  </b>
                  <span data-l="Screenshot or clip">
                    Home page on a phone, before and after
                  </span>
                  <span data-l="Result to ask the client for">
                    Calls, form fills or orders per month, before and after
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    App
                  </b>
                  <span data-l="Screenshot or clip">
                    Two or three key screens
                  </span>
                  <span data-l="Result to ask the client for">
                    Orders, bookings or active users per month
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    UI/UX design
                  </b>
                  <span data-l="Screenshot or clip">
                    The same screen, before and after
                  </span>
                  <span data-l="Result to ask the client for">
                    Share of people who finish checkout or sign-up
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    Digital marketing
                  </b>
                  <span data-l="Screenshot or clip">
                    One page of the monthly report
                  </span>
                  <span data-l="Result to ask the client for">
                    Cost per lead, or calls from Google per month
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="single" style={{ padding: "80px 0 100px" }}>
          <div className="fe-g">
            <div className="fe-t">
              <h2 className="rv">
                Single project page
              </h2>
              <div className="wk-u rv">
                <span>
                  /work/[project-name]/
                </span>
                <span className="wk-m">
                  Title tag: [Client Name]: [Website / App / AI Assistant] for a [Business Type] | GetModernDev
                </span>
              </div>
              <p className="rv" style={{ margin: "-8px 0 0", fontSize: "18px", lineHeight: "1.65", color: "#3b4852" }}>
                Copy to fill for each project:
              </p>
              <ul className="sg-l">
                <li className="sg-i rv">
                  <span className="sg-n">
                    1
                  </span>
                  <div>
                    <b>
                      H1
                    </b>
                    <span>
                      {"How [client name] [what changed, e.g. \"stopped missing calls on Saturdays\"]"}
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    2
                  </span>
                  <div>
                    <b>
                      At a glance
                    </b>
                    <span>
                      business, location, service, timeline, live link
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    3
                  </span>
                  <div>
                    <b>
                      H2: The problem.
                    </b>
                    <span>
                      Two or three sentences. What was happening, and what it was costing them.
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    4
                  </span>
                  <div>
                    <b>
                      H2: What we built.
                    </b>
                    <span>
                      {"The main parts, each with one line on why it's there."}
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    5
                  </span>
                  <div>
                    <b>
                      H2: What was hard.
                    </b>
                    <span>
                      {"One thing that didn't work the first time and how we fixed it. Readers trust this part most."}
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    6
                  </span>
                  <div>
                    <b>
                      H2: What changed.
                    </b>
                    <span>
                      Before and after, with the dates and where the number comes from.
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    7
                  </span>
                  <div>
                    <b>
                      Client quote
                    </b>
                    <span>
                      {"\"[Quote]\" [Name, role, business]"}
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    8
                  </span>
                  <div>
                    <b>
                      Button
                    </b>
                    <span>
                      Want something like this? Book a free call
                    </span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="fe-v rv rvz">
              <div className="fe-vb">
                <svg className="sv" viewBox="0 0 560 520" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 14s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_0p1_0p7 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="20" width="512" height="480" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      <rect x="24" y="20" width="512" height="40" rx="30" fill="#eef6f3" />
                      <rect x="24" y="42" width="512" height="18" rx="0" fill="#eef6f3" />
                      <circle cx="48" cy="40" r="5" fill="#cfe0db" />
                      <circle cx="66" cy="40" r="5" fill="#cfe0db" />
                      <circle cx="84" cy="40" r="5" fill="#cfe0db" />
                      <rect x="110" y="30" width="260" height="22" rx="11" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                      <text x="122" y="46" fontSize="11.5" fontWeight="600" fill="#6b7b84" textAnchor="start">
                        /work/[project-name]/
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "pg_left_0p8_1p4 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="76" width="300" height="14" rx="7" fill="#19232c" />
                      <rect x="48" y="98" width="200" height="14" rx="7" fill="#19232c" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_1p6_2p1 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="126" width="100" height="26" rx="13" fill="#dff2ec" />
                      <text x="98" y="144" fontSize="11" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Business
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_1p8_2p3000000000000003 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="156" y="126" width="100" height="26" rx="13" fill="#dff2ec" />
                      <text x="206" y="144" fontSize="11" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Location
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_2p0_2p5 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="264" y="126" width="100" height="26" rx="13" fill="#dff2ec" />
                      <text x="314" y="144" fontSize="11" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Service
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_2p2_2p7 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="372" y="126" width="100" height="26" rx="13" fill="#dff2ec" />
                      <text x="422" y="144" fontSize="11" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Live link
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_up_3p0_3p6 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="48" y="184" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                        The problem
                      </text>
                      <rect x="48" y="194" width="420" height="8" rx="4" fill="#c9d8d4" />
                      <rect x="48" y="210" width="360" height="8" rx="4" fill="#c9d8d4" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_up_4p0_4p5 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="48" y="244" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                        What we built
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_4p4_4p9 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="252" width="136" height="34" rx="12" fill="#eef6f3" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_4p65_5p15 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="196" y="252" width="136" height="34" rx="12" fill="#eef6f3" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_4p9_5p4 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="344" y="252" width="136" height="34" rx="12" fill="#eef6f3" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_5p6_6p2 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="300" width="464" height="64" rx="18" fill="#fdf1e3" />
                      <text x="64" y="324" fontSize="13" fontWeight="700" fill="#d9893a" textAnchor="start">
                        What was hard
                      </text>
                      <text x="64" y="346" fontSize="11.5" fontWeight="500" fill="#d9893a" textAnchor="start">
                        What failed first, and how we fixed it
                      </text>
                      <rect x="344" y="308" width="152" height="22" rx="11" fill="#fff" />
                      <text x="420" y="323" fontSize="10" fontWeight="700" fill="#d9893a" textAnchor="middle">
                        Readers trust this most
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_up_7p0_7p6 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="48" y="388" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                        What changed
                      </text>
                      <rect x="48" y="398" width="200" height="12" rx="6" fill="#c9d8d4" />
                      <rect x="48" y="418" width="330" height="12" rx="6" fill="#22bd9a" />
                      <text x="392" y="408" fontSize="11" fontWeight="600" fill="#6b7b84" textAnchor="start">
                        Before
                      </text>
                      <text x="392" y="428" fontSize="11" fontWeight="700" fill="#01423b" textAnchor="start">
                        After
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "pg_left_8p4_9p0 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="448" width="236" height="38" rx="16" fill="#eef6f3" />
                      <text x="62" y="472" fontSize="11.5" fontWeight="500" fill="#19232c" textAnchor="start">
                        {"\"[Quote]\" [Name, role]"}
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pg_pop_9p2_9p8 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="300" y="448" width="212" height="38" rx="19" fill="#057c67" />
                      <text x="406" y="472" fontSize="11.5" fontWeight="700" fill="#fff" textAnchor="middle">
                        Book a free call
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section id="faq" style={{ maxWidth: "1920px", margin: "0 auto", padding: "40px var(--px) 100px", display: "flex", flexDirection: "column", gap: "40px" }}>
          <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em" }}>
            Questions about our work
          </h2>
          <div className="fqg" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(480px,100%),1fr))", gap: "20px", alignItems: "start" }}>
            <div className="fq">
              <span className="fqn">
                01
              </span>
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Why are some of these demo projects?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      So you can test our AI yourself without calling a real shop and tying up its phone line. The businesses are made up; the websites and the AI are real and working.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              <span className="fqn">
                02
              </span>
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Can I see work from my industry?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      {"Ask us on the first call and we'll show you the closest thing we have. If we haven't worked in your industry yet, we'll tell you that too."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              <span className="fqn">
                03
              </span>
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Will you show my project on this page?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Only with your written OK. You approve the text, the screenshots and any numbers first.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              <span className="fqn">
                04
              </span>
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Can you build something like the site I saw elsewhere?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      {"Yes. Send us the link and tell us what you like about it. We'll build something that does the same job for your business, with its own design."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="contact" style={{ background: "#057c67", padding: "90px 0", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: "-60px", top: "-80px", width: "340px", height: "340px", borderRadius: "999px", background: "#22bd9a", opacity: ".3" }} />
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: "2" }}>
            <div style={{ maxWidth: "820px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center", textAlign: "center" }}>
              <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em", lineHeight: "1.08", color: "#fff", maxWidth: "800px" }}>
                Your business could be the next one here
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#e3f6f1", maxWidth: "600px" }}>
                {"Tell us what you'd like to build or fix. We'll show you the closest thing we've done and what yours would take."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
                <Link className="pb pb-w" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Book a free 30-min call
                  </span>
                </Link>
                <a className="pb pb-o" href="#demos" data-pw="1">
                  <span className="pbt">
                    Try the live demos
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
      <WorkEffects />
    </>
  );
}
