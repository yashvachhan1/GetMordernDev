// Generated from the design export by _build/convert.mjs
import type React from "react";
import Link from "next/link";
import { POSTS, TOPICS, postPath, formatDate, type Topic } from "@/lib/posts";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PageStyles from "@/components/site/PageStyles";
import InsightsEffects from "@/effects/InsightsEffects";

/** Card colour and icon for each topic (from the design). */
const CARD_LOOK: Record<Topic, { bg: string; stroke: string; icon: string }> = {
  ai: { bg: "#dff2ec", stroke: "#057c67", icon: "M4 5h16v11H9l-5 4z" },
  web: { bg: "#e6f1ee", stroke: "#057c67", icon: "M3 5h18v14H3zM3 9h18" },
  app: { bg: "#fdf1e3", stroke: "#d9893a", icon: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2" },
  mk: { bg: "#d3ece3", stroke: "#01423b", icon: "M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" },
};

/** Newest "Last updated" date of any guide, shown in the hero illustration. */
const LATEST = POSTS.map((p) => p.updated).sort().at(-1)!;

export default function InsightsContent() {
  return (
    <>
      <PageStyles name="insights" />
      <div style={{ width: "100%", background: "#f3f9f7", overflow: "clip" }}>
        <SiteHeader />
        <section className="svh" style={{ maxWidth: "1920px", margin: "0 auto", padding: "18px var(--px) 70px" }}>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <i />
            <span>
              Insights
            </span>
          </nav>
          <div className="svh-g">
            <div className="svh-t">
              {" "}
              <span className="hq">
                <b />
                {"Got a question you'd rather not ask a salesperson?"}
              </span>
              {" "}
              <h1 className="svh-h">
                {"Straight answers about "}
                <span>
                  websites, apps, marketing and AI
                </span>
              </h1>
              <p className="svh-p">
                Guides for small business owners from the team at GetModernDev: what things cost, how to choose, and what you can skip. Plain English, and no email address needed to read them.
              </p>
              {" "}
              <label className="in-sb">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" />
                </svg>
                <input className="in-si" type="search" placeholder="What do you want to know?" aria-label="What do you want to know?" autoComplete="off" />
              </label>
              {" "}
            </div>
            <div className="svh-v">
              <div className="svh-glow" />
              <div className="orbwrap rv rvz">
                <svg className="sv" viewBox="0 0 560 500" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ih_pop_0p1_0p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="440" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ih_down_0p5_1p1 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="56" width="464" height="52" rx="26" fill="#eef6f3" stroke="#d5e3df" strokeWidth="1.5" />
                      <g transform="translate(66 68) scale(1)" fill="none" stroke="#6b7b84" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" />
                      </g>
                      <text x="104" y="88" fontSize="14.5" fontWeight="500" fill="#6b7b84" textAnchor="start">
                        What do you want to know?
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ih_on_1p2_3p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="300" y="70" width="2" height="24" rx="1" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ih_up_1p6_2p1500000000000004 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="130" width="464" height="76" rx="22" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                      <circle cx="86" cy="168" r="24" fill="#22bd9a" />
                      <g transform="translate(74 156) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 5h16v11H9l-5 4z" />
                      </g>
                      <rect x="124" y="146" width="200" height="10" rx="5" fill="#9fd6c6" />
                      <rect x="124" y="164" width="150" height="8" rx="4" fill="#9fd6c6" />
                      <text x="124" y="194" fontSize="11.5" fontWeight="700" fill="#01423b" textAnchor="start">
                        AI for business
                      </text>
                      <text x="500" y="194" fontSize="10.5" fontWeight="500" fill="#6b7b84" textAnchor="end">
                        {`Last updated ${formatDate(LATEST)}`}
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ih_up_2p4_2p95 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="222" width="464" height="76" rx="22" fill="#eef6f3" />
                      <circle cx="86" cy="260" r="24" fill="#057c67" />
                      <g transform="translate(74 248) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 5h18v14H3zM3 9h18" />
                      </g>
                      <rect x="124" y="238" width="200" height="10" rx="5" fill="#c9d8d4" />
                      <rect x="124" y="256" width="150" height="8" rx="4" fill="#c9d8d4" />
                      <text x="124" y="286" fontSize="11.5" fontWeight="700" fill="#6b7b84" textAnchor="start">
                        Websites and design
                      </text>
                      <text x="500" y="286" fontSize="10.5" fontWeight="500" fill="#6b7b84" textAnchor="end">
                        {`Last updated ${formatDate(LATEST)}`}
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ih_up_3p2_3p75 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="314" width="464" height="76" rx="22" fill="#eef6f3" />
                      <circle cx="86" cy="352" r="24" fill="#d9893a" />
                      <g transform="translate(74 340) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2" />
                      </g>
                      <rect x="124" y="330" width="200" height="10" rx="5" fill="#c9d8d4" />
                      <rect x="124" y="348" width="150" height="8" rx="4" fill="#c9d8d4" />
                      <text x="124" y="378" fontSize="11.5" fontWeight="700" fill="#6b7b84" textAnchor="start">
                        Apps
                      </text>
                      <text x="500" y="378" fontSize="10.5" fontWeight="500" fill="#6b7b84" textAnchor="end">
                        {`Last updated ${formatDate(LATEST)}`}
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ih_pop_4p2_4p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="300" y="138" width="150" height="26" rx="13" fill="#057c67" />
                      <text x="375" y="156" fontSize="11.5" fontWeight="700" fill="#fff" textAnchor="middle">
                        Short answer first
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ih_up_5p2_5p8 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="408" width="464" height="44" rx="22" fill="#01423b" />
                      <text x="280" y="436" fontSize="13.5" fontWeight="700" fill="#fff" textAnchor="middle">
                        Plain English. No email needed to read.
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section id="topics" style={{ padding: "50px 0 100px" }}>
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "48px", alignItems: "center" }}>
            <div className="sec-h rv">
              <h2>
                Pick a topic
              </h2>
            </div>
            <div className="in-tg">
              <a className="in-tc rv" href="#guides" data-f="ai" style={{ "--i": "0" } as React.CSSProperties}>
                <div className="in-tv">
                  <svg className="sv" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t1_pop_0p1_0p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="20" y="16" width="360" height="218" rx="24" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t1_pop_0p4_0p9 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="70" cy="70" r="26" fill="#057c67" />
                        <g transform="translate(58 58) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </g>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t1_ping_1p0_2p4 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="70" cy="70" r="30" fill="none" stroke="#22bd9a" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "t1_right_1p4_2p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="116" y="50" width="236" height="40" rx="20" fill="#dff2ec" />
                        <text x="234" y="75" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="middle">
                          What it can do
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "t1_left_2p6_3p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="50" y="106" width="302" height="40" rx="20" fill="#fdf1e3" />
                        <text x="201" y="131" fontSize="13" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          {"What it can't"}
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "t1_right_3p8_4p4 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="116" y="162" width="236" height="40" rx="20" fill="#01423b" />
                        <text x="234" y="187" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">
                          What it costs
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <h3>
                  AI for business
                </h3>
                <p>
                  {"What an AI receptionist or chatbot can do, what it can't, and what it costs"}
                </p>
              </a>
              <a className="in-tc rv" href="#guides" data-f="web" style={{ "--i": "1" } as React.CSSProperties}>
                <div className="in-tv">
                  <svg className="sv" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t2_pop_0p1_0p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="20" y="16" width="360" height="218" rx="24" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "t2_left_0p4_1p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="40" y="34" width="230" height="140" rx="16" fill="#eef6f3" stroke="#d5e3df" strokeWidth="1.5" />
                        <rect x="40" y="34" width="230" height="22" rx="16" fill="#e3ebe8" />
                        <rect x="54" y="68" width="120" height="10" rx="5" fill="#057c67" />
                        <rect x="54" y="86" width="90" height="8" rx="4" fill="#c9d8d4" />
                        <rect x="54" y="102" width="100" height="8" rx="4" fill="#c9d8d4" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t2_pop_1p6_2p1 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="54" y="130" width="96" height="30" rx="15" fill="#22bd9a" />
                        <text x="102" y="150" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                          Call us
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t2_ping_2p2_3p4 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="54" y="130" width="96" height="30" rx="15" fill="none" stroke="#22bd9a" strokeWidth="3" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t2_pop_2p6_3p1 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="284" y="50" width="84" height="34" rx="17" fill="#fdf1e3" />
                        <text x="326" y="72" fontSize="12" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          Prices
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t2_pop_3p2_3p7 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="284" y="96" width="84" height="34" rx="17" fill="#dff2ec" />
                        <text x="326" y="118" fontSize="11.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                          Platforms
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t2_pop_3p8_4p3 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="284" y="142" width="84" height="34" rx="17" fill="#eef1f0" />
                        <text x="326" y="164" fontSize="12" fontWeight="700" fill="#6b7b84" textAnchor="middle">
                          Redesign
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t2_up_4p8_5p4 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="40" y="188" width="328" height="32" rx="16" fill="#01423b" />
                        <text x="204" y="209" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle">
                          Pages that get people to call
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <h3>
                  Websites and design
                </h3>
                <p>
                  Platforms, prices, redesigns, and pages that get people to call
                </p>
              </a>
              <a className="in-tc rv" href="#guides" data-f="app" style={{ "--i": "2" } as React.CSSProperties}>
                <div className="in-tv">
                  <svg className="sv" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t3_pop_0p1_0p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="20" y="16" width="360" height="218" rx="24" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "t3_left_0p4_1p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="46" y="30" width="96" height="184" rx="20" fill="#fff" stroke="#057c67" strokeWidth="3" />
                        <rect x="58" y="50" width="72" height="10" rx="5" fill="#c9d8d4" />
                        <rect x="58" y="68" width="72" height="44" rx="10" fill="#dff2ec" />
                        <rect x="58" y="122" width="72" height="26" rx="13" fill="#22bd9a" />
                        <rect x="58" y="158" width="48" height="8" rx="4" fill="#c9d8d4" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "t3_right_1p4_2p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="158" y="36" width="196" height="40" rx="20" fill="#dff2ec" />
                        <circle cx="180" cy="56" r="9" fill="#057c67" />
                        <path d="M175 56 l3 3 l6 -7" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
                        <text x="198" y="61" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="start">
                          Build this first
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "t3_right_2p6_3p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="158" y="88" width="196" height="40" rx="20" fill="#eef1f0" />
                        <text x="256" y="113" fontSize="11.5" fontWeight="700" fill="#6b7b84" textAnchor="middle">
                          Leave out of version one
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "t3_right_3p8_4p4 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="158" y="140" width="196" height="40" rx="20" fill="#fdf1e3" />
                        <text x="256" y="165" fontSize="11.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          Which technology to pick
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t3_up_5p0_5p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="158" y="190" width="196" height="28" rx="14" fill="#01423b" />
                        <text x="256" y="209" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                          What it costs
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <h3>
                  Apps
                </h3>
                <p>
                  What to build first, what it costs, and which technology to pick
                </p>
              </a>
              <a className="in-tc rv" href="#guides" data-f="mk" style={{ "--i": "3" } as React.CSSProperties}>
                <div className="in-tv">
                  <svg className="sv" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                    <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t4_pop_0p1_0p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="20" y="16" width="360" height="218" rx="24" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t4_down_0p4_1p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="40" y="32" width="200" height="36" rx="18" fill="#eef6f3" stroke="#d5e3df" strokeWidth="1.5" />
                        <g transform="translate(50 40) scale(0.75)" fill="none" stroke="#6b7b84" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" />
                        </g>
                        <text x="78" y="55" fontSize="11.5" fontWeight="500" fill="#6b7b84" textAnchor="start">
                          plumber near me
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "t4_left_1p4_1p9 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="40" y="80" width="200" height="36" rx="18" fill="#dff2ec" stroke="#22bd9a" strokeWidth="1.5" />
                        <circle cx="62" cy="98" r="10" fill="#22bd9a" />
                        <text x="82" y="103" fontSize="12" fontWeight="700" fill="#01423b" textAnchor="start">
                          Google Maps
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "t4_left_2p0_2p5 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="40" y="124" width="200" height="36" rx="18" fill="#f6faf9" stroke="#d5e3df" strokeWidth="1.5" />
                        <circle cx="62" cy="142" r="10" fill="#c9d8d4" />
                        <text x="82" y="147" fontSize="12" fontWeight="700" fill="#6b7b84" textAnchor="start">
                          Google
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "t4_left_2p6_3p1 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="40" y="168" width="200" height="36" rx="18" fill="#f6faf9" stroke="#d5e3df" strokeWidth="1.5" />
                        <circle cx="62" cy="186" r="10" fill="#c9d8d4" />
                        <text x="82" y="191" fontSize="12" fontWeight="700" fill="#6b7b84" textAnchor="start">
                          Ads
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t4_pop_1p6_2p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="310" cy="86" r="26" fill="#057c67" />
                        <g transform="translate(298 74) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                        </g>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t4_ping_2p2_3p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <circle cx="310" cy="86" r="30" fill="none" stroke="#22bd9a" strokeWidth="2" />
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "t4_pop_3p6_4p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                        <rect x="256" y="134" width="112" height="70" rx="16" fill="#fdf1e3" />
                        <g transform="translate(266 142) scale(0.7)" fill="none" stroke="#d9893a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                        </g>
                        <text x="312" y="176" fontSize="12" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          ChatGPT
                        </text>
                        <text x="312" y="194" fontSize="12" fontWeight="700" fill="#d9893a" textAnchor="middle">
                          answers
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <h3>
                  Marketing and SEO
                </h3>
                <p>
                  {"Google, Google Maps, ads, and showing up in ChatGPT's answers"}
                </p>
              </a>
            </div>
          </div>
        </section>
        <section id="guides">
          {" "}
          <svg viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" style={{ display: "block", width: "100%", height: "46px", marginBottom: "-1px" }}>
            <path d="M0 28C220 58 470 2 720 26S1190 54 1440 18V56H0Z" fill="#e3f3ee" />
          </svg>
          {" "}
          <div style={{ background: "#e3f3ee", padding: "20px 0 90px" }}>
            <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "40px", alignItems: "center" }}>
              <div className="sec-h rv">
                <h2>
                  Latest guides
                </h2>
              </div>
              <div className="wk-fs rv" role="group" aria-label="Filter guides" style={{ justifyContent: "center" }}>
                <button className="wk-f on in-f" data-f="all" type="button">
                  All
                </button>
                <button className="wk-f in-f" data-f="ai" type="button">
                  AI for business
                </button>
                <button className="wk-f in-f" data-f="web" type="button">
                  Websites and design
                </button>
                <button className="wk-f in-f" data-f="app" type="button">
                  Apps
                </button>
                <button className="wk-f in-f" data-f="mk" type="button">
                  Marketing and SEO
                </button>
              </div>
              <div className="in-ag">
                {POSTS.map((post, i) => (
                  <article key={post.slug} className="in-ac rv" data-t={post.topic} style={{ "--i": String(i % 3) } as React.CSSProperties}>
                    <div className="in-ab" style={{ background: CARD_LOOK[post.topic].bg }}>
                      <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={CARD_LOOK[post.topic].stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={CARD_LOOK[post.topic].icon} />
                      </svg>
                    </div>
                    <div className="in-bd">
                      <span className="wk-t2">
                        {TOPICS[post.topic]}
                      </span>
                      <h3>
                        <Link className="gmd-card-link" href={postPath(post.slug)}>
                          {post.title}
                        </Link>
                      </h3>
                      <p>
                        {post.teaser}
                      </p>
                      <div className="in-mt">
                        <span>
                          {`${post.readingTime} min read`}
                        </span>
                        <span>
                          {"Last updated "}
                          <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="wk-empty in-em" role="status">
                No guide matches that yet. Try another word, or ask us on a free call.
              </div>
              {" "}
              <button className="btn pb pb-g in-more rv" type="button" data-pw="1">
                <span className="pbt">
                  Show more guides
                </span>
              </button>
              {" "}
            </div>
          </div>
        </section>
        <section id="subscribe" className="lv" style={{ paddingTop: "110px", paddingBottom: "90px" }}>
          <div className="lv-b rv">
            <div className="lv-t">
              <h2>
                Get new guides by email
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#e3f6f1" }}>
                We send one email when a new guide is out. Nothing else.
              </p>
              <form className="in-fm" noValidate>
                <input className="in-em2" type="email" placeholder="Your email" aria-label="Your email" autoComplete="email" />
                <button className="pb pb-g in-go" type="button" data-pw="1">
                  <span className="pbt">
                    Send me new guides
                  </span>
                </button>
              </form>
              <p className="in-hp">
                {"Unsubscribe anytime with one click. We don't share your email."}
              </p>
              <div className="in-ok" role="status">
                {"You're in. The next guide will land in your inbox."}
              </div>
            </div>
            <div className="in-mv">
              <svg className="sv ev" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ev_fade_0p1_0p5 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="20" y="20" width="360" height="260" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ev_pop_0p4_1p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="60" y="150" width="280" height="118" rx="18" fill="#eef6f3" stroke="#d5e3df" strokeWidth="2" />
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ev_up_1p4_2p3 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="88" y="56" width="224" height="150" rx="16" fill="#fff" stroke="#22bd9a" strokeWidth="2.5" />
                    <circle cx="120" cy="90" r="16" fill="#057c67" />
                    <g transform="translate(111 81) scale(0.75)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
                    </g>
                    <text x="146" y="96" fontSize="15" fontWeight="700" fill="#01423b" textAnchor="start">
                      New guide
                    </text>
                    <rect x="106" y="120" width="188" height="9" rx="4.5" fill="#9fd6c6" />
                    <rect x="106" y="138" width="150" height="9" rx="4.5" fill="#c9d8d4" />
                    <rect x="106" y="156" width="170" height="9" rx="4.5" fill="#c9d8d4" />
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ev_fade_0p7_1p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <path d="M60 160 L200 238 L340 160 L340 250 Q340 268 322 268 L78 268 Q60 268 60 250 Z" fill="#dff2ec" stroke="#d5e3df" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ev_pop_2p6_3p1 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <circle cx="200" cy="238" r="15" fill="#057c67" />
                    <g transform="translate(191 229) scale(0.75)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
                    </g>
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ev_ping_3p1_4p5 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <circle cx="200" cy="238" r="19" fill="none" stroke="#22bd9a" strokeWidth="2.5" />
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ev_pop_3p4_3p9 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="262" y="28" width="106" height="30" rx="15" fill="#fdf1e3" />
                    <text x="315" y="48" fontSize="13" fontWeight="700" fill="#d9893a" textAnchor="middle">
                      1 new
                    </text>
                  </g>
                </g>
              </svg>
              <svg className="sv nw" viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                <rect x="30" y="30" width="420" height="280" rx="32" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                <text x="64" y="78" fontSize="16" fontWeight="700" fill="#01423b">
                  Inbox
                </text>
                <g className="bd">
                  <rect x="376" y="56" width="44" height="28" rx="14" fill="#fdf1e3" />
                  <text x="398" y="75" fontSize="13" fontWeight="700" fill="#d9893a" textAnchor="middle">
                    1
                  </text>
                </g>
                <g className="r1">
                  <rect x="60" y="104" width="360" height="78" rx="20" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                  <circle cx="98" cy="143" r="20" fill="#057c67" />
                  <g transform="translate(86 131) scale(1)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
                  </g>
                  <text x="134" y="136" fontSize="15" fontWeight="700" fill="#01423b">
                    New guide
                  </text>
                  <rect x="134" y="150" width="220" height="9" rx="4.5" fill="#9fd6c6" />
                </g>
                <g className="r2">
                  <rect x="60" y="200" width="360" height="78" rx="20" fill="#eef6f3" />
                  <circle cx="98" cy="239" r="20" fill="#bfe6da" />
                  <rect x="134" y="228" width="150" height="10" rx="5" fill="#c9d8d4" />
                  <rect x="134" y="246" width="220" height="9" rx="4.5" fill="#d5e3df" />
                </g>
              </svg>
              <svg className="sv" viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                <g className="scn" style={{ animation: "scn 10s linear infinite both" }}>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ml_pop_0p1_0p7 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="30" y="30" width="420" height="280" rx="32" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ml_pop_0p6_1p2 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="90" y="86" width="300" height="150" rx="22" fill="#eef6f3" />
                    <path d="M90 108 L240 196 L390 108" fill="none" stroke="#22bd9a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ml_pop_1p6_2p2 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <circle cx="240" cy="160" r="34" fill="#057c67" />
                    <g transform="translate(222 142) scale(1.5)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
                    </g>
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ml_ping_2p2_3p6 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <circle cx="240" cy="160" r="38" fill="none" stroke="#22bd9a" strokeWidth="2.5" />
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ml_pop_3p2_3p7 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="300" y="50" width="130" height="34" rx="17" fill="#fdf1e3" />
                    <text x="365" y="72" fontSize="12.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                      New guide
                    </text>
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ml_up_4p4_5p0 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="60" y="256" width="170" height="36" rx="18" fill="#dff2ec" />
                    <text x="145" y="279" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                      One email
                    </text>
                  </g>
                  <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "ml_up_5p2_5p8 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                    <rect x="250" y="256" width="170" height="36" rx="18" fill="#01423b" />
                    <text x="335" y="279" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle">
                      Nothing else
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </section>
        <section id="faq" style={{ maxWidth: "1920px", margin: "0 auto", padding: "40px var(--px) 100px", display: "flex", flexDirection: "column", gap: "40px" }}>
          <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em" }}>
            About these guides
          </h2>
          <div className="fqg" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(480px,100%),1fr))", gap: "20px", alignItems: "start" }}>
            <div className="fq">
              <span className="fqn">
                01
              </span>
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Who writes these guides?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      {"The people at GetModernDev who do the work. Each article shows the author's name and role."}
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
                    How do you keep prices and facts current?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      We review each guide at least [every six months] and show the date it was last updated at the top.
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
                    Can I ask you to cover a question?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Yes. Send it through the contact page. If one business owner is wondering, others are too.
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
                Rather just ask someone?
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#e3f6f1", maxWidth: "600px" }}>
                {"That's fine too. Tell us what you're trying to figure out and we'll give you a straight answer, even if it's \"you don't need this yet\"."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
                <Link className="pb pb-w" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Book a free 30-min call
                  </span>
                </Link>
                <Link className="pb pb-o" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Contact us
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
      <InsightsEffects />
    </>
  );
}
