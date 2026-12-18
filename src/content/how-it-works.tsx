// Generated from the design export by _build/convert.mjs
import type React from "react";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PageStyles from "@/components/site/PageStyles";
import SuccessStoriesEffects from "@/effects/SuccessStoriesEffects";

export default function HowItWorksContent() {
  return (
    <>
      <PageStyles name="how-it-works" />
      <div style={{ width: "100%", background: "#f3f9f7", overflow: "clip" }}>
        <SiteHeader />
        <section className="svh" style={{ maxWidth: "1920px", margin: "0 auto", padding: "18px var(--px) 70px" }}>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <i />
            <span>
              How It Works
            </span>
          </nav>
          <div className="svh-g">
            <div className="svh-t">
              {" "}
              <span className="hq">
                <b />
                Ever paid a deposit and then heard nothing for a month?
              </span>
              {" "}
              <h1 className="svh-h">
                {"How a project works, "}
                <span>
                  from first call to launch
                </span>
              </h1>
              <p className="svh-p">
                GetModernDev is a US-based software company that builds websites, mobile apps, and AI phone and chat assistants. Every project follows the same three steps: we talk, we build, we launch and improve. You know the price before we start, and you can open and test the work along the way.
              </p>
              <div className="svh-b">
                <Link className="btn pb pb-g" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Book a free 30-min call
                  </span>
                </Link>
                <Link className="btn2 pb pb-w" href="/services/" data-pw="1">
                  <span className="pbt">
                    See our services
                  </span>
                </Link>
              </div>
            </div>
            <div className="svh-v">
              <div className="svh-glow" />
              <div className="orbwrap rv rvz">
                <svg className="sv" viewBox="0 0 560 500" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 14s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_pop_0p1_0p7 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="440" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_draw_0p4_1p4 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <path d="M90 420 C 90 360 250 380 250 320 C 250 250 90 260 90 200 C 90 140 280 150 330 90" fill="none" stroke="#eef6f3" strokeWidth="14" strokeLinecap="round" pathLength="1" strokeDasharray="1" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_draw_1p2_6p0 14s linear infinite both" }}>
                      <path d="M90 420 C 90 360 250 380 250 320 C 250 250 90 260 90 200 C 90 140 280 150 330 90" fill="none" stroke="#22bd9a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_pop_1p2_1p7999999999999998 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="90" cy="420" r="30" fill="#057c67" />
                      <g transform="translate(78 408) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                      </g>
                      <rect x="130" y="404" width="92" height="32" rx="16" fill="#dff2ec" />
                      <text x="176" y="425" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="middle">
                        1. Talk
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_pop_3p2_3p8000000000000003 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="250" cy="320" r="30" fill="#057c67" />
                      <g transform="translate(238 308) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 5h16v11H9l-5 4z" />
                      </g>
                      <rect x="290" y="304" width="92" height="32" rx="16" fill="#dff2ec" />
                      <text x="336" y="325" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="middle">
                        2. Build
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_pop_5p0_5p6 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="90" cy="200" r="30" fill="#057c67" />
                      <g transform="translate(78 188) scale(1)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
                      </g>
                      <rect x="130" y="184" width="92" height="32" rx="16" fill="#dff2ec" />
                      <text x="176" y="205" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="middle">
                        3. Launch
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_pop_2p4_3p0 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="300" y="150" width="190" height="40" rx="20" fill="#01423b" />
                      <text x="395" y="175" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle">
                        Fixed price in writing
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_pop_4p2_4p8 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="300" y="200" width="150" height="40" rx="20" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      <circle cx="324" cy="220" r="8" fill="#22bd9a" />
                      <text x="380" y="225" fontSize="12.5" fontWeight="700" fill="#19232c" textAnchor="middle">
                        Private link
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_pop_6p2_6p8 14s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="320" y="70" width="170" height="44" rx="22" fill="#057c67" />
                      <g transform="translate(334 80) scale(0.9)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
                      </g>
                      <text x="420" y="98" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                        Live, then improved
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "hh_move_1p2_6p2_765 14s linear infinite both" }}>
                      <circle cx="0" cy="0" r="9" fill="#d9893a" />
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section id="problem">
          {" "}
          <svg viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" style={{ display: "block", width: "100%", height: "46px", marginBottom: "-1px" }}>
            <path d="M0 28C220 58 470 2 720 26S1190 54 1440 18V56H0Z" fill="#e3f3ee" />
          </svg>
          {" "}
          <div style={{ background: "#e3f3ee", padding: "20px 0 90px" }}>
            <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "44px", alignItems: "center" }}>
              <div className="sec-h rv">
                <h2>
                  What usually goes wrong with projects like this
                </h2>
              </div>
              <div className="px2">
                <div className="px-c rv" style={{ "--i": "0" } as React.CSSProperties}>
                  <div className="pc-s">
                    <svg className="sv" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w1_pop_0p1_0p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="20" y="16" width="360" height="218" rx="24" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "w1_left_0p5_1p1 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="36" y="34" width="150" height="84" rx="16" fill="#eef6f3" stroke="#d5e3df" strokeWidth="1.5" />
                          <text x="50" y="58" fontSize="11.5" fontWeight="700" fill="#6b7b84" textAnchor="start">
                            The quote
                          </text>
                          <text x="50" y="100" fontSize="20" fontWeight="700" fill="#19232c" textAnchor="start">
                            One number
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "w1_left_1p6_2p1 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="204" y="34" width="160" height="28" rx="11" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                          <text x="220" y="53" fontSize="12" fontWeight="700" fill="#19232c" textAnchor="start">
                            Invoice 1
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "w1_left_2p2_2p7 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="204" y="68" width="160" height="28" rx="11" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                          <text x="220" y="87" fontSize="12" fontWeight="700" fill="#19232c" textAnchor="start">
                            Invoice 2
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "w1_left_2p8_3p3 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="204" y="102" width="160" height="28" rx="11" fill="#fdf1e3" stroke="#d9893a" strokeWidth="1.5" />
                          <text x="220" y="121" fontSize="12" fontWeight="700" fill="#d9893a" textAnchor="start">
                            Invoice 3
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w1_up_4p0_4p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="36" y="140" width="328" height="60" rx="18" fill="#fdf1e3" />
                          <text x="200" y="166" fontSize="13" fontWeight="700" fill="#d9893a" textAnchor="middle">
                            The invoices add up
                          </text>
                          <text x="200" y="186" fontSize="13" fontWeight="700" fill="#d9893a" textAnchor="middle">
                            to another number
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <p>
                    <b style={{ display: "block", marginBottom: "6px" }}>
                      The price keeps growing.
                    </b>
                    <span style={{ font: "400 15.5px/1.55 Inter,sans-serif", color: "#3b4852" }}>
                      The quote was for one number. The invoices add up to another.
                    </span>
                  </p>
                </div>
                <div className="px-c rv" style={{ "--i": "1" } as React.CSSProperties}>
                  <div className="pc-s">
                    <svg className="sv" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w2_pop_0p1_0p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="20" y="16" width="360" height="218" rx="24" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w2_pop_0p5_1p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="36" y="34" width="76" height="64" rx="14" fill="#eef6f3" />
                          <text x="74" y="62" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                            Week
                          </text>
                          <text x="74" y="84" fontSize="18" fontWeight="700" fill="#19232c" textAnchor="middle">
                            1
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w2_pop_1p1_1p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="120" y="34" width="76" height="64" rx="14" fill="#eef6f3" />
                          <text x="158" y="62" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                            Week
                          </text>
                          <text x="158" y="84" fontSize="18" fontWeight="700" fill="#19232c" textAnchor="middle">
                            2
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w2_pop_1p7_2p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="204" y="34" width="76" height="64" rx="14" fill="#eef6f3" />
                          <text x="242" y="62" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                            Week
                          </text>
                          <text x="242" y="84" fontSize="18" fontWeight="700" fill="#19232c" textAnchor="middle">
                            3
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w2_pop_2p3_2p8 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="288" y="34" width="76" height="64" rx="14" fill="#eef6f3" />
                          <text x="326" y="62" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                            Week
                          </text>
                          <text x="326" y="84" fontSize="18" fontWeight="700" fill="#19232c" textAnchor="middle">
                            4
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "w2_left_3p2_3p8 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="36" y="118" width="200" height="36" rx="16" fill="#eef1f0" />
                          <text x="48" y="141" fontSize="12" fontWeight="500" fill="#19232c" textAnchor="start">
                            How is it going?
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "w2_right_4p6_5p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="150" y="164" width="214" height="40" rx="16" fill="#fdf1e3" />
                          <text x="164" y="189" fontSize="13" fontWeight="700" fill="#d9893a" textAnchor="start">
                            {"\"Almost there\""}
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <p>
                    <b style={{ display: "block", marginBottom: "6px" }}>
                      Weeks pass with no news.
                    </b>
                    <span style={{ font: "400 15.5px/1.55 Inter,sans-serif", color: "#3b4852" }}>
                      {"You email to ask how it's going and get \"almost there\"."}
                    </span>
                  </p>
                </div>
                <div className="px-c rv" style={{ "--i": "2" } as React.CSSProperties}>
                  <div className="pc-s">
                    <svg className="sv" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w3_pop_0p1_0p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="20" y="16" width="360" height="218" rx="24" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "w3_left_0p4_1p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="36" y="34" width="150" height="100" rx="14" fill="#f6faf9" stroke="#d5e3df" strokeWidth="1.5" />
                          <rect x="48" y="48" width="70" height="10" rx="5" fill="#c9d8d4" />
                          <rect x="48" y="68" width="120" height="44" rx="8" fill="#c9d8d4" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w3_fade_1p0_1p4 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="111" y="152" fontSize="11" fontWeight="700" fill="#6b7b84" textAnchor="middle">
                            What you meant
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "w3_right_1p6_2p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="214" y="34" width="150" height="100" rx="14" fill="#fdf1e3" stroke="#d9893a" strokeWidth="2" />
                          <rect x="226" y="48" width="60" height="10" rx="5" fill="#f0c99b" />
                          <rect x="226" y="68" width="120" height="44" rx="18" fill="#f0c99b" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w3_fade_2p2_2p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="289" y="152" fontSize="11" fontWeight="700" fill="#d9893a" textAnchor="middle">
                            What you get
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w3_up_3p6_4p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="36" y="170" width="328" height="44" rx="22" fill="#01423b" />
                          <text x="200" y="198" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle">
                            First look: the day it is finished
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <p>
                    <b style={{ display: "block", marginBottom: "6px" }}>
                      You see it too late.
                    </b>
                    <span style={{ font: "400 15.5px/1.55 Inter,sans-serif", color: "#3b4852" }}>
                      {"The first time you open the site is the day it's finished, and it isn't what you meant."}
                    </span>
                  </p>
                </div>
                <div className="px-c rv" style={{ "--i": "0" } as React.CSSProperties}>
                  <div className="pc-s">
                    <svg className="sv" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 9s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w4_pop_0p1_0p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="20" y="16" width="360" height="218" rx="24" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w4_pop_0p4_1p0 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="36" y="34" width="150" height="100" rx="14" fill="#dff2ec" />
                          <g transform="translate(92 56) scale(1.6)" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
                          </g>
                          <text x="111" y="118" fontSize="12" fontWeight="700" fill="#01423b" textAnchor="middle">
                            Launch day
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w4_pop_2p0_2p6 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="214" y="34" width="150" height="100" rx="14" fill="#fdf1e3" />
                          <circle cx="289" cy="72" r="20" fill="#d9893a" />
                          <text x="289" y="80" fontSize="22" fontWeight="700" fill="#fff" textAnchor="middle">
                            !
                          </text>
                          <text x="289" y="118" fontSize="11" fontWeight="700" fill="#d9893a" textAnchor="middle">
                            Breaks a week later
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w4_pop_3p6_4p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <circle cx="70" cy="186" r="22" fill="#eef1f0" />
                          <g transform="translate(58 174) scale(1)" fill="none" stroke="#8a9aa2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                          </g>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w4_ping_4p0_5p8 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <circle cx="70" cy="186" r="22" fill="none" stroke="#22bd9a" strokeWidth="2.5" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "w4_up_4p6_5p2 9s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="110" y="168" width="254" height="36" rx="18" fill="#f1f4f3" />
                          <text x="237" y="191" fontSize="13" fontWeight="700" fill="#6b7b84" textAnchor="middle">
                            Nobody picks up
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <p>
                    <b style={{ display: "block", marginBottom: "6px" }}>
                      Launch day is goodbye.
                    </b>
                    <span style={{ font: "400 15.5px/1.55 Inter,sans-serif", color: "#3b4852" }}>
                      Something breaks a week later and nobody picks up.
                    </span>
                  </p>
                </div>
              </div>
              <div className="co-n rv">
                Our process is built around these four. Each step below ends with something you can read, open or test.
              </div>
            </div>
          </div>
        </section>
        <section id="steps" style={{ padding: "90px 0 90px" }}>
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "64px", alignItems: "center" }}>
            <div className="sec-h rv">
              <h2>
                Talk, build, launch and improve
              </h2>
            </div>
            <div className="hw-st">
              <div className="pb2" style={{ padding: "0", width: "100%" }}>
                <div className="pb2-t">
                  <span className="lv-tag" style={{ background: "#e3f3ee" }}>
                    Step 1
                  </span>
                  <h2 className="rv">
                    Step 1: Talk (30 minutes)
                  </h2>
                  <p className="rv">
                    {"A free video call with no slide deck. We ask how customers find you, what a normal day looks like, and where time or sales slip away. If we're a good fit, we write up what we'd build. If we're not, we'll say so and tell you what we'd do in your place."}
                  </p>
                  <div className="hw-bg rv">
                    <div className="hw-b hw-br">
                      <small>
                        You bring
                      </small>
                      Your questions, and a link to your current website or app if you have one
                    </div>
                    <div className="hw-b hw-gt">
                      <small>
                        You get
                      </small>
                      A written proposal with scope, timeline and a fixed price, within [3 business days]
                    </div>
                  </div>
                </div>
                <div className="pb2-v rv rvz">
                  <div className="svp-card">
                    <svg className="sv" viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 13s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s1_pop_0p1_0p7 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="24" y="20" width="512" height="380" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "s1_left_0p6_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="48" y="44" width="300" height="190" rx="20" fill="#0f1a20" />
                          <circle cx="140" cy="120" r="28" fill="#2b3b44" />
                          <g transform="translate(128 108) scale(1.2)" fill="none" stroke="#8fb8ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
                          </g>
                          <circle cx="260" cy="120" r="28" fill="#2b3b44" />
                          <g transform="translate(248 108) scale(1.2)" fill="none" stroke="#8fb8ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
                          </g>
                          <rect x="52" y="204" width="100" height="20" rx="10" fill="#22313a" />
                          <text x="102" y="218" fontSize="10.5" fontWeight="600" fill="#bfe6da" textAnchor="middle">
                            Free video call
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s1_right_2p0_2p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="364" y="52" width="160" height="40" rx="14" fill="#dff2ec" />
                          <text x="444" y="76" fontSize="11.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                            How customers find you
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s1_right_3p2_3p8000000000000003 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="364" y="102" width="160" height="40" rx="14" fill="#dff2ec" />
                          <text x="444" y="126" fontSize="11.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                            A normal day
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s1_right_4p4_5p0 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="364" y="152" width="160" height="40" rx="14" fill="#dff2ec" />
                          <text x="444" y="176" fontSize="11.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                            Where sales slip away
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s1_up_6p0_6p7 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="48" y="256" width="300" height="120" rx="20" fill="#f6faf9" stroke="#d5e3df" strokeWidth="2" />
                          <g transform="translate(64 270) scale(1.1)" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6" />
                          </g>
                          <text x="100" y="290" fontSize="14" fontWeight="700" fill="#19232c" textAnchor="start">
                            Written proposal
                          </text>
                          <rect x="64" y="308" width="80" height="30" rx="15" fill="#dff2ec" />
                          <text x="104.0" y="328" fontSize="11" fontWeight="700" fill="#01423b" textAnchor="middle">
                            Scope
                          </text>
                          <rect x="152" y="308" width="100" height="30" rx="15" fill="#dff2ec" />
                          <text x="202.0" y="328" fontSize="11" fontWeight="700" fill="#01423b" textAnchor="middle">
                            Timeline
                          </text>
                          <rect x="64" y="346" width="268" height="22" rx="11" fill="#01423b" />
                          <text x="198" y="362" fontSize="11.5" fontWeight="700" fill="#fff" textAnchor="middle">
                            Fixed price
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s1_pop_8p0_8p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="364" y="222" width="160" height="60" rx="18" fill="#01423b" />
                          <text x="444" y="248" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle">
                            No slide deck
                          </text>
                          <text x="444" y="268" fontSize="11" fontWeight="500" fill="#bfe6da" textAnchor="middle">
                            Just a conversation
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s1_pop_9p2_9p8 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="364" y="300" width="160" height="48" rx="18" fill="#fdf1e3" />
                          <text x="444" y="330" fontSize="10.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                            Good fit? Or an honest no
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="pb2 pb2-r" style={{ padding: "0", width: "100%" }}>
                <div className="pb2-t">
                  <span className="lv-tag" style={{ background: "#e3f3ee" }}>
                    Step 2
                  </span>
                  <h2 className="rv">
                    Step 2: Build
                  </h2>
                  <p className="rv">
                    First we plan and design, so you see how it will look and work before we build it. Then we build in the open, on a private link you can check anytime. Before launch, you test everything yourself: click every button, place an order, call the assistant and try to trip it up.
                  </p>
                  <div className="hw-bg rv">
                    <div className="hw-b hw-br">
                      <small>
                        You bring
                      </small>
                      Your content, such as price lists, photos and logins, and honest feedback
                    </div>
                    <div className="hw-b hw-gt">
                      <small>
                        You get
                      </small>
                      Designs to approve, a working version to try, and regular check-in calls
                    </div>
                  </div>
                </div>
                <div className="pb2-v rv rvz">
                  <div className="svp-card">
                    <svg className="sv" viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 13s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s2_pop_0p1_0p7 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="24" y="20" width="512" height="380" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                          <rect x="24" y="20" width="512" height="40" rx="30" fill="#eef6f3" />
                          <rect x="24" y="42" width="512" height="18" rx="0" fill="#eef6f3" />
                          <circle cx="48" cy="40" r="5" fill="#cfe0db" />
                          <circle cx="66" cy="40" r="5" fill="#cfe0db" />
                          <circle cx="84" cy="40" r="5" fill="#cfe0db" />
                          <rect x="110" y="30" width="250" height="22" rx="11" fill="#fff" stroke="#d5e3df" strokeWidth="1.5" />
                          <text x="122" y="46" fontSize="11.5" fontWeight="500" fill="#6b7b84" textAnchor="start">
                            preview.yourproject.com
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s2_fade_0p8_1p4 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="48" y="80" width="240" height="22" rx="6" fill="#057c67" />
                          <rect x="48" y="114" width="200" height="12" rx="6" fill="#19232c" />
                          <rect x="48" y="134" width="150" height="12" rx="6" fill="#c9d8d4" />
                          <rect x="48" y="164" width="110" height="34" rx="17" fill="#22bd9a" />
                          <text x="103" y="186" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                            Place order
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s2_up_1p6_2p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="48" y="220" width="100" height="100" rx="14" fill="#eef6f3" />
                          <rect x="160" y="220" width="100" height="100" rx="14" fill="#eef6f3" />
                          <rect x="272" y="220" width="100" height="100" rx="14" fill="#eef6f3" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s2_right_2p6_3p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="392" y="80" width="120" height="52" rx="16" fill="#01423b" />
                          <text x="452" y="102" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                            Private link
                          </text>
                          <text x="452" y="120" fontSize="10.5" fontWeight="500" fill="#bfe6da" textAnchor="middle">
                            open anytime
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s2_right_3p8_4p4 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="392" y="144" width="120" height="44" rx="16" fill="#dff2ec" />
                          <circle cx="414" cy="166" r="10" fill="#057c67" />
                          <path d="M409 166 l4 4 l7 -8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
                          <text x="468" y="171" fontSize="11.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                            Designs OK
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s2_right_5p0_5p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="392" y="200" width="120" height="44" rx="16" fill="#fdf1e3" />
                          <text x="452" y="227" fontSize="11.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                            Check-in call
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s2_up_7p0_7p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="48" y="336" width="324" height="44" rx="22" fill="#dff2ec" />
                          <text x="210" y="364" fontSize="11.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                            You test: click every button, place an order
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s2_fade_0_0 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <g transform="translate(0 0)" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s2_move_5p4_12_4171 13s linear infinite both" }}>
                          <g>
                            <path d="M0 0 L0 17 L4.5 13 L8 21 L11 19.5 L7.5 12 L13 12Z" fill="#19232c" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                          </g>
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="pb2" style={{ padding: "0", width: "100%" }}>
                <div className="pb2-t">
                  <span className="lv-tag" style={{ background: "#e3f3ee" }}>
                    Step 3
                  </span>
                  <h2 className="rv">
                    Step 3: Launch and improve
                  </h2>
                  <p className="rv">
                    We go live, then watch the first few weeks closely: errors, slow pages, calls the AI could have handled better. We fix what we find. After that you can manage it yourself or keep us on a monthly plan.
                  </p>
                  <div className="hw-bg rv">
                    <div className="hw-b hw-br">
                      <small>
                        You bring
                      </small>
                      What you hear from customers
                    </div>
                    <div className="hw-b hw-gt">
                      <small>
                        You get
                      </small>
                      All your logins and files, a short walkthrough, and a direct line to the people who built it
                    </div>
                  </div>
                </div>
                <div className="pb2-v rv rvz">
                  <div className="svp-card">
                    <svg className="sv" viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 13s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s3_pop_0p1_0p7 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="24" y="20" width="512" height="380" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "s3_left_0p6_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="48" y="44" width="220" height="70" rx="18" fill="#dff2ec" />
                          <g transform="translate(64 60) scale(1.2)" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
                          </g>
                          <text x="104" y="74" fontSize="16" fontWeight="700" fill="#01423b" textAnchor="start">
                            Live
                          </text>
                          <text x="104" y="96" fontSize="12" fontWeight="500" fill="#2b6b5e" textAnchor="start">
                            You are on air
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s3_up_1p6_2p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="48" y="130" width="220" height="130" rx="18" fill="#f6faf9" stroke="#d5e3df" strokeWidth="1.5" />
                          <text x="62" y="154" fontSize="12" fontWeight="700" fill="#4a5862" textAnchor="start">
                            First few weeks
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "s3_left_2p4_2p9 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="62" y="180" fontSize="11" fontWeight="600" fill="#19232c" textAnchor="start">
                            Errors
                          </text>
                          <rect x="150" y="169" width="106" height="12" rx="6" fill="#eef6f3" />
                          <rect x="150" y="169" width="90" height="12" rx="6" fill="#22bd9a" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "s3_left_3p0_3p5 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="62" y="210" fontSize="11" fontWeight="600" fill="#19232c" textAnchor="start">
                            Slow pages
                          </text>
                          <rect x="150" y="199" width="106" height="12" rx="6" fill="#eef6f3" />
                          <rect x="150" y="199" width="60" height="12" rx="6" fill="#22bd9a" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "s3_left_3p6_4p1 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="62" y="240" fontSize="11" fontWeight="600" fill="#19232c" textAnchor="start">
                            Calls to improve
                          </text>
                          <rect x="150" y="229" width="106" height="12" rx="6" fill="#eef6f3" />
                          <rect x="150" y="229" width="40" height="12" rx="6" fill="#22bd9a" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s3_pop_4p8_5p4 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="48" y="276" width="220" height="36" rx="18" fill="#01423b" />
                          <text x="158" y="299" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                            We fix what we find
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s3_right_6p0_6p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="288" y="44" width="224" height="92" rx="20" fill="#dff2ec" />
                          <g transform="translate(304 62) scale(1.3)" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 10a4 4 0 1 0-3.5 4L14 17.5V20h3v-3h3v-3z" />
                          </g>
                          <text x="344" y="80" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                            All your logins
                          </text>
                          <text x="344" y="100" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                            and files
                          </text>
                          <text x="304" y="124" fontSize="11" fontWeight="600" fill="#2b6b5e" textAnchor="start">
                            Short walkthrough
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s3_right_7p4_8p0 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="288" y="150" width="224" height="50" rx="18" fill="#eef1f0" />
                          <text x="300" y="172" fontSize="11.5" fontWeight="500" fill="#19232c" textAnchor="start">
                            Hi, quick question about
                          </text>
                          <text x="300" y="188" fontSize="11.5" fontWeight="500" fill="#19232c" textAnchor="start">
                            the checkout page
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "100% 50%", animation: "s3_right_8p6_9p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="288" y="210" width="224" height="50" rx="18" fill="#057c67" />
                          <text x="300" y="232" fontSize="11.5" fontWeight="700" fill="#fff" textAnchor="start">
                            Direct line to the people
                          </text>
                          <text x="300" y="248" fontSize="11.5" fontWeight="500" fill="#d9f3ec" textAnchor="start">
                            who built it
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "s3_pop_10p0_10p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="288" y="276" width="224" height="64" rx="18" fill="#fdf1e3" />
                          <text x="400" y="300" fontSize="12" fontWeight="700" fill="#d9893a" textAnchor="middle">
                            Then you choose
                          </text>
                          <text x="400" y="320" fontSize="11" fontWeight="600" fill="#d9893a" textAnchor="middle">
                            Manage it · or monthly plan
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="timelines">
          {" "}
          <svg viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" style={{ display: "block", width: "100%", height: "46px", marginBottom: "-1px" }}>
            <path d="M0 28C220 58 470 2 720 26S1190 54 1440 18V56H0Z" fill="#e3f3ee" />
          </svg>
          {" "}
          <div style={{ background: "#e3f3ee", padding: "20px 0 90px" }}>
            <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "56px", alignItems: "center" }}>
              <div className="pb2" style={{ padding: "0", width: "100%" }}>
                <div className="pb2-t">
                  <h2 className="rv">
                    How long does each project take?
                  </h2>
                  <p className="rv">
                    Most AI assistants go live in [2 to 3 weeks], websites in [4 to 6 weeks], and app MVPs in [8 to 12 weeks]. The order of work is a little different for each.
                  </p>
                </div>
                <div className="pb2-v rv rvz">
                  <div className="svp-card">
                    <svg className="sv" viewBox="0 0 640 370" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 13s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "tm_pop_0p1_0p7 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="24" y="20" width="592" height="330" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                          <text x="48" y="58" fontSize="15" fontWeight="700" fill="#19232c" textAnchor="start">
                            Typical time
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "tm_fade_0p6_1p0 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="48" y="106" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                            AI assistant
                          </text>
                          <rect x="168" y="86" width="410" height="30" rx="15" fill="#eef6f3" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "tm_x_1p2_2p0 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="168" y="86" width="130" height="30" rx="15" fill="#22bd9a" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "tm_fade_0p8999999999999999_1p3 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="48" y="156" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                            Website
                          </text>
                          <rect x="168" y="136" width="410" height="30" rx="15" fill="#eef6f3" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "tm_x_1p7999999999999998_2p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="168" y="136" width="230" height="30" rx="15" fill="#057c67" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "tm_fade_1p2_1p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="48" y="206" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                            App MVP
                          </text>
                          <rect x="168" y="186" width="410" height="30" rx="15" fill="#eef6f3" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "tm_x_2p4_3p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="168" y="186" width="380" height="30" rx="15" fill="#01423b" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "tm_fade_1p5_1p9 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="48" y="256" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                            UI/UX design
                          </text>
                          <rect x="168" y="236" width="410" height="30" rx="15" fill="#eef6f3" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "tm_x_3p0_3p8 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="168" y="236" width="170" height="30" rx="15" fill="#5ab9a4" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "tm_up_4p6_5p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="48" y="306" fontSize="13" fontWeight="700" fill="#19232c" textAnchor="start">
                            Digital marketing
                          </text>
                          <rect x="168" y="282" width="410" height="30" rx="15" fill="#eef6f3" />
                          <rect x="168" y="282" width="410" height="30" rx="15" fill="none" stroke="#d9893a" strokeWidth="2.5" />
                          <text x="373" y="303" fontSize="12" fontWeight="700" fill="#d9893a" textAnchor="middle">
                            Ongoing · reported monthly
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="cp">
                <div className="cp-h">
                  <span>
                    Service
                  </span>
                  <span>
                    Typical time
                  </span>
                  <span>
                    What happens, in order
                  </span>
                  <span>
                    First thing you can try
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    AI assistant
                  </b>
                  <span data-l="Typical time">
                    [2 to 3 weeks]
                  </span>
                  <span data-l="What happens, in order">
                    Learn your calls and prices, build, you test, go live on your number
                  </span>
                  <span data-l="First thing you can try">
                    A test number or chat link
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    Website
                  </b>
                  <span data-l="Typical time">
                    [4 to 6 weeks]
                  </span>
                  <span data-l="What happens, in order">
                    Discovery, design, build, launch
                  </span>
                  <span data-l="First thing you can try">
                    Designs of the key pages
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    App MVP
                  </b>
                  <span data-l="Typical time">
                    [8 to 12 weeks]
                  </span>
                  <span data-l="What happens, in order">
                    Scope, prototype, two-week sprints, testing, app store launch
                  </span>
                  <span data-l="First thing you can try">
                    A clickable prototype on your phone
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    UI/UX design
                  </b>
                  <span data-l="Typical time">
                    [2 to 4 weeks]
                  </span>
                  <span data-l="What happens, in order">
                    Understand, sketch, design, test, hand off
                  </span>
                  <span data-l="First thing you can try">
                    Wireframes of the main screens
                  </span>
                </div>
                <div className="cp-r rv">
                  <b>
                    Digital marketing
                  </b>
                  <span data-l="Typical time">
                    Ongoing
                  </span>
                  <span data-l="What happens, in order">
                    Review, set up tracking, run campaigns, report monthly
                  </span>
                  <span data-l="First thing you can try">
                    A review of where you stand today
                  </span>
                </div>
              </div>
              <div className="co-n rv">
                The most common reason projects run late is waiting for content. If your photos and text are ready, we move faster.
              </div>
            </div>
          </div>
        </section>
        <section id="you" style={{ padding: "70px 0 100px" }}>
          <div className="fe-g rev">
            <div className="fe-t">
              <h2 className="rv">
                What we need from you
              </h2>
              <p className="rv" style={{ margin: "-8px 0 0", fontSize: "18px", lineHeight: "1.65", color: "#3b4852" }}>
                About [one to two hours a week], mostly at the start and just before launch.
              </p>
              <ul className="sg-l">
                <li className="sg-i rv">
                  <span className="sg-n">
                    1
                  </span>
                  <div>
                    <b>
                      One person who can decide.
                    </b>
                    <span>
                      Feedback from five people at once slows everything down.
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    2
                  </span>
                  <div>
                    <b>
                      Your real information.
                    </b>
                    <span>
                      Price list, hours, services, photos, and the questions customers ask most.
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    3
                  </span>
                  <div>
                    <b>
                      Answers within two or three days.
                    </b>
                    <span>
                      That keeps your launch date where it is.
                    </span>
                  </div>
                </li>
                <li className="sg-i rv">
                  <span className="sg-n">
                    4
                  </span>
                  <div>
                    <b>
                      Honest reactions.
                    </b>
                    <span>
                      {"\"I don't like it\" is useful. Tell us early."}
                    </span>
                  </div>
                </li>
              </ul>
              <div className="co-n rv" style={{ alignSelf: "flex-start", textAlign: "left", fontSize: "15.5px", padding: "16px 22px", borderRadius: "26px" }}>
                {"You don't need to write a brief or know any technical terms."}
              </div>
            </div>
            <div className="fe-v rv rvz">
              <div className="fe-vb">
                <svg className="sv" viewBox="0 0 560 460" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 13s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_pop_0p1_0p7 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="20" width="512" height="420" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      <text x="48" y="58" fontSize="15" fontWeight="700" fill="#19232c" textAnchor="start">
                        Your time, week by week
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_0p8_1p5 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="52" y="113.0" width="38" height="117.0" rx="10" fill="#057c67" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="71" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W1
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_1p1_1p8 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="104" y="120.8" width="38" height="109.2" rx="10" fill="#057c67" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="123" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W2
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_1p4_2p1 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="156" y="165.0" width="38" height="65.0" rx="10" fill="#bfe6da" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="175" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W3
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_1p7_2p4 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="208" y="183.2" width="38" height="46.800000000000004" rx="10" fill="#bfe6da" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="227" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W4
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_2p0_2p7 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="260" y="191.0" width="38" height="39.0" rx="10" fill="#bfe6da" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="279" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W5
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_2p3_3p0 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="312" y="196.2" width="38" height="33.800000000000004" rx="10" fill="#bfe6da" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="331" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W6
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_2p5999999999999996_3p3 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="364" y="185.8" width="38" height="44.2" rx="10" fill="#bfe6da" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="383" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W7
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_2p9000000000000004_3p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="416" y="152.0" width="38" height="78.0" rx="10" fill="#057c67" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="435" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W8
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "yo_y_3p2_3p9 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="468" y="115.6" width="38" height="114.4" rx="10" fill="#057c67" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_fade_0p8_1p2 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="487" y="252" fontSize="10.5" fontWeight="600" fill="#6b7b84" textAnchor="middle">
                        W9
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_pop_4p0_4p6 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="268" width="220" height="30" rx="15" fill="#dff2ec" />
                      <text x="158" y="288" fontSize="11.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Mostly at the start
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_pop_4p8_5p4 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="284" y="268" width="224" height="30" rx="15" fill="#fdf1e3" />
                      <text x="396" y="288" fontSize="11.5" fontWeight="700" fill="#d9893a" textAnchor="middle">
                        And just before launch
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_pop_6p0_6p5 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="318" width="220" height="44" rx="22" fill="#f6faf9" stroke="#d5e3df" strokeWidth="1.5" />
                      <circle cx="72" cy="340" r="14" fill="#dff2ec" />
                      <g transform="translate(62 330) scale(0.85)" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
                      </g>
                      <text x="96" y="345" fontSize="12" fontWeight="700" fill="#19232c" textAnchor="start">
                        One decider
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_pop_6p6_7p1 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="280" y="318" width="220" height="44" rx="22" fill="#f6faf9" stroke="#d5e3df" strokeWidth="1.5" />
                      <circle cx="304" cy="340" r="14" fill="#dff2ec" />
                      <g transform="translate(294 330) scale(0.85)" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6" />
                      </g>
                      <text x="328" y="345" fontSize="12" fontWeight="700" fill="#19232c" textAnchor="start">
                        Real info
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_pop_7p2_7p7 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="48" y="372" width="220" height="44" rx="22" fill="#f6faf9" stroke="#d5e3df" strokeWidth="1.5" />
                      <circle cx="72" cy="394" r="14" fill="#dff2ec" />
                      <g transform="translate(62 384) scale(0.85)" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                      </g>
                      <text x="96" y="399" fontSize="12" fontWeight="700" fill="#19232c" textAnchor="start">
                        Replies in 2-3 days
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "yo_pop_7p8_8p3 13s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="280" y="372" width="220" height="44" rx="22" fill="#f6faf9" stroke="#d5e3df" strokeWidth="1.5" />
                      <circle cx="304" cy="394" r="14" fill="#dff2ec" />
                      <g transform="translate(294 384) scale(0.85)" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 5h16v11H9l-5 4z" />
                      </g>
                      <text x="328" y="399" fontSize="12" fontWeight="700" fill="#19232c" textAnchor="start">
                        Honest reactions
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section id="ours" className="lv" style={{ paddingTop: "20px", paddingBottom: "70px" }}>
          <div className="lv-b rv">
            <div className="lv-t">
              <span className="lv-tag">
                Our part
              </span>
              <h2>
                What you can hold us to
              </h2>
            </div>
            <div className="lv-g">
              <div className="lv-c">
                <div className="lv-top">
                  <span className="lv-ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  <h3>
                    The price in the proposal is the price.
                  </h3>
                </div>
                <p>
                  If you ask for something new, we price it first and you decide.
                </p>
              </div>
              <div className="lv-c">
                <div className="lv-top">
                  <span className="lv-ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  <h3>
                    One project lead from the first call to launch.
                  </h3>
                </div>
              </div>
              <div className="lv-c">
                <div className="lv-top">
                  <span className="lv-ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  <h3>
                    No disappearing.
                  </h3>
                </div>
                <p>
                  You can see progress on a shared board and a private link at any time.
                </p>
              </div>
              <div className="lv-c">
                <div className="lv-top">
                  <span className="lv-ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  <h3>
                    You own it.
                  </h3>
                </div>
                <p>
                  Code, designs, domain and accounts are yours once the project is paid for.
                </p>
              </div>
              <div className="lv-c">
                <div className="lv-top">
                  <span className="lv-ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  <h3>
                    {"We'll tell you not to build something when it isn't worth the money."}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="faq" style={{ maxWidth: "1920px", margin: "0 auto", padding: "40px var(--px) 100px", display: "flex", flexDirection: "column", gap: "40px" }}>
          <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em" }}>
            Questions about working with us
          </h2>
          <div className="fqg" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(480px,100%),1fr))", gap: "20px", alignItems: "start" }}>
            <div className="fq">
              <span className="fqn">
                01
              </span>
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    How long does it take to build a small business website?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Most small business websites take [4 to 6 weeks] from the first call to launch. Online stores and web apps take longer, and having your text and photos ready shortens it.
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
                    How long does it take to set up an AI receptionist?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Most AI phone receptionists go live in [2 to 3 weeks], including time for you to test the calls. Your phone number stays the same.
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
                    When do I pay?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      [For example: 50% to start and 50% at launch for smaller projects; milestone payments for larger ones.] The schedule is in your proposal before you sign.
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
                    What if I change my mind halfway?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Tell us. Small changes inside the agreed scope are part of the job. Bigger ones get a price and a new date, and nothing changes until you approve it.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              <span className="fqn">
                05
              </span>
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    What if I already have a half-finished website or app?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      {"We review it first and tell you honestly whether it's worth finishing or cheaper to rebuild."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              <span className="fqn">
                06
              </span>
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    What happens after launch?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Every project includes a support period. After that you can take over, or choose a monthly care plan for hosting, updates, security and small changes.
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
                Step one is a 30-minute call
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#e3f6f1", maxWidth: "600px" }}>
                {"Tell us what you're trying to fix. You'll leave the call knowing what we'd build, roughly what it takes, and whether it makes sense to do it now."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
                <Link className="pb pb-w" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Book a free 30-min call
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
      <SuccessStoriesEffects />
    </>
  );
}
