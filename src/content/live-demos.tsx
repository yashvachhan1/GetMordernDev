// Generated from the design export by _build/convert.mjs
import type React from "react";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PageStyles from "@/components/site/PageStyles";
import LiveDemosEffects from "@/effects/LiveDemosEffects";

export default function LiveDemosContent() {
  return (
    <>
      <PageStyles name="live-demos" />
      <div style={{ width: "100%", background: "#f3f9f7", overflow: "clip" }}>
        <SiteHeader />
        <section className="dh" style={{ maxWidth: "1920px", margin: "0 auto", padding: "18px var(--px) 60px" }}>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <i />
            <span>
              Live demos
            </span>
          </nav>
          <div className="dh-t">
            {" "}
            <span className="hq">
              <b />
              Four live AI demos
            </span>
            {" "}
            <h1 className="dh-h">
              {"Don't take our word for it. "}
              <span>
                Call the demo.
              </span>
            </h1>
            <p className="dh-p">
              {"We built four demo businesses so you can test GetModernDev's AI receptionist and chatbot in real situations. Call, chat, try to confuse them. The businesses are made up; the AI is exactly what we'd set up for you."}
            </p>
            <p className="dm-nt">
              {"These are demo businesses. Orders and bookings aren't real, and nobody will show up to fix your sink."}
            </p>
          </div>
          <div className="dh-cs">
            <div className="dh-pick">
              Pick a business
            </div>
            <div className="dh-cg">
              <button type="button" className="dh-c on" data-d="0">
                <span className="dh-i">
                  <i />
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 6.5a2.5 2.5 0 1 0 .01 0M6 17.5a2.5 2.5 0 1 0 .01 0M8 8l11 9M8 16l11-9" />
                  </svg>
                </span>
                <small>
                  01 · Tailor shop
                </small>
                <b>
                  {"Stitch & Seam Tailors"}
                </b>
                <span className="dh-k">
                  Phone demo
                </span>
              </button>
              <button type="button" className="dh-c" data-d="1">
                <span className="dh-i">
                  <i />
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 3v7M5 3v5a2 2 0 0 0 4 0V3M7 10v11M17 3c-2.3 2-3 5-2.5 8H17v10" />
                  </svg>
                </span>
                <small>
                  02 · Restaurant
                </small>
                <b>
                  {"Fire & Fork Kitchen"}
                </b>
                <span className="dh-k">
                  Phone demo
                </span>
              </button>
              <button type="button" className="dh-c" data-d="2">
                <span className="dh-i">
                  <i />
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
                  </svg>
                </span>
                <small>
                  03 · Salon
                </small>
                <b>
                  Luxe Lane Salon
                </b>
                <span className="dh-k">
                  Chat demo
                </span>
              </button>
              <button type="button" className="dh-c" data-d="3">
                <span className="dh-i">
                  <i />
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
                  </svg>
                </span>
                <small>
                  04 · Plumbing and HVAC
                </small>
                <b>
                  {"Summit Plumbing & Air"}
                </b>
                <span className="dh-k">
                  Phone demo
                </span>
              </button>
            </div>
          </div>
        </section>
        <section id="stage" style={{ background: "#e3f3ee", padding: "70px 0 100px" }}>
          <div className="dg-w">
            <div className="dg-tabs" role="tablist">
              <button type="button" className="dg-tab on" data-d="0">
                <span className="dg-ti">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 6.5a2.5 2.5 0 1 0 .01 0M6 17.5a2.5 2.5 0 1 0 .01 0M8 8l11 9M8 16l11-9" />
                  </svg>
                </span>
                Tailor shop
              </button>
              <button type="button" className="dg-tab" data-d="1">
                <span className="dg-ti">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 3v7M5 3v5a2 2 0 0 0 4 0V3M7 10v11M17 3c-2.3 2-3 5-2.5 8H17v10" />
                  </svg>
                </span>
                Restaurant
              </button>
              <button type="button" className="dg-tab" data-d="2">
                <span className="dg-ti">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
                  </svg>
                </span>
                Salon
              </button>
              <button type="button" className="dg-tab" data-d="3">
                <span className="dg-ti">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
                  </svg>
                </span>
                Plumbing and HVAC
              </button>
            </div>
            <div className="dg-p on" data-d="0">
              <div className="dg-hd">
                <span className="dm-tg">
                  Demo 1 · Tailor shop
                </span>
                <h2>
                  {"Stitch & Seam Tailors: AI phone receptionist"}
                </h2>
              </div>
              <div className="dg-g">
                <div className="dg-l">
                  <div className="dg-q">
                    <b>
                      The problem
                    </b>
                    <p>
                      A small alterations shop. The owner is usually mid-fitting with a mouth full of pins when the phone rings.
                    </p>
                  </div>
                  <h3 className="dm-h">
                    What the AI does
                  </h3>
                  <ol className="dg-st">
                    <li style={{ "--i": "0" } as React.CSSProperties}>
                      <span className="dg-n">
                        1
                      </span>
                      <p>
                        {"Asks what needs altering and quotes a range from the shop's price list"}
                      </p>
                    </li>
                    <li style={{ "--i": "1" } as React.CSSProperties}>
                      <span className="dg-n">
                        2
                      </span>
                      <p>
                        {"Asks when the customer needs it, so a wedding on Saturday gets priority over \"whenever\""}
                      </p>
                    </li>
                    <li style={{ "--i": "2" } as React.CSSProperties}>
                      <span className="dg-n">
                        3
                      </span>
                      <p>
                        {"Books a drop-off or fitting slot in the shop's calendar"}
                      </p>
                    </li>
                    <li style={{ "--i": "3" } as React.CSSProperties}>
                      <span className="dg-n">
                        4
                      </span>
                      <p>
                        {"Texts a confirmation with the address and what to bring: \"bring the shoes you'll wear with the dress\""}
                      </p>
                    </li>
                    <li style={{ "--i": "4" } as React.CSSProperties}>
                      <span className="dg-n">
                        5
                      </span>
                      <p>
                        Sends the owner a one-line summary of the order
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="dg-r">
                  <div className="dg-dev">
                    <div className="dg-bar">
                      <i />
                      <i />
                      <i />
                      <span>
                        Live demo 1 of 4
                      </span>
                      <em>
                        Call or chat
                      </em>
                    </div>
                    <div className="dg-sc">
                      <svg className="sv" viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                        <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l1_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="20" y="20" width="440" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l1_right_0p6_1p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="150" y="40" width="290" height="40" rx="18" fill="#eef6f3" />
                            <circle cx="172" cy="60" r="10" fill="#22bd9a" />
                            <g transform="translate(166 54) scale(0.5)" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                            </g>
                            <text x="190" y="65" fontSize="13" fontWeight="600" fill="#01423b" textAnchor="start">
                              Bridesmaid dress hemmed?
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l1_left_1p8_2p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="92" width="270" height="40" rx="18" fill="#057c67" />
                            <text x="58" y="117" fontSize="13" fontWeight="700" fill="#fff" textAnchor="start">
                              Quote from the price list
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l1_up_3p2_3p8 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="146" width="190" height="66" rx="20" fill="#fdf1e3" stroke="#d9893a" strokeWidth="2" />
                            <g transform="translate(54 162) scale(1.05)" fill="none" stroke="#d9893a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                            </g>
                            <text x="92" y="175" fontSize="12.5" fontWeight="700" fill="#d9893a" textAnchor="start">
                              Wedding in 2 wks
                            </text>
                            <text x="92" y="194" fontSize="12" fontWeight="600" fill="#4a5862" textAnchor="start">
                              Priority slot
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l1_up_4p6_5p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="250" y="146" width="190" height="66" rx="20" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                            <circle cx="278" cy="179" r="16" fill="#057c67" />
                            <g transform="translate(270 171) scale(0.7)" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5" />
                            </g>
                            <text x="304" y="175" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="start">
                              Fitting booked
                            </text>
                            <text x="304" y="194" fontSize="12" fontWeight="600" fill="#4a5862" textAnchor="start">
                              Thu 4:00 pm
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l1_up_6p4_7p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="226" width="400" height="80" rx="22" fill="#01423b" />
                            <circle cx="72" cy="266" r="18" fill="#22bd9a" />
                            <g transform="translate(63 257) scale(0.75)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 5h16v11H9l-5 4z" />
                            </g>
                            <text x="102" y="258" fontSize="13" fontWeight="700" fill="#bfe6da" textAnchor="start">
                              Text confirmation
                            </text>
                            <text x="102" y="282" fontSize="13.5" fontWeight="700" fill="#fff" textAnchor="start">
                              {"Bring the shoes you'll wear"}
                            </text>
                            <text x="102" y="298" fontSize="13.5" fontWeight="700" fill="#fff" textAnchor="start">
                              with the dress
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l1_pop_8p0_8p5 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="352" y="222" width="96" height="28" rx="14" fill="#d9893a" />
                            <text x="400" y="241" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                              Owner told
                            </text>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </div>
                  <h3 className="dm-h dg-th">
                    Try saying
                  </h3>
                  <div className="dg-bs">
                    <div className="dg-tc" style={{ "--i": "0" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “I need my bridesmaid dress hemmed, the wedding is in two weeks.”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "1" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “Do you replace zippers on leather jackets?”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "2" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “Can I come in today?”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "3" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “I want to talk to the owner.”
                      </p>
                    </div>
                  </div>
                  <div className="dg-go">
                    <span className="dg-live">
                      <i />
                      Live now
                    </span>
                    <a className="dg-gc" href="#">
                      <span className="dg-gi">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </svg>
                      </span>
                      <span className="dg-gt">
                        <small>
                          Call
                        </small>
                        <b>
                          [Demo Line 1]
                        </b>
                      </span>
                    </a>
                    <a className="dg-gc" href="#">
                      <span className="dg-gi">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                        </svg>
                      </span>
                      <span className="dg-gt">
                        <small>
                          Demo site
                        </small>
                        <b>
                          [Demo URL 1]
                        </b>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="dg-p" data-d="1">
              <div className="dg-hd">
                <span className="dm-tg">
                  Demo 2 · Restaurant
                </span>
                <h2>
                  {"Fire & Fork Kitchen: AI phone ordering for restaurants"}
                </h2>
              </div>
              <div className="dg-g">
                <div className="dg-l">
                  <div className="dg-q">
                    <b>
                      The problem
                    </b>
                    <p>
                      Friday, 6:30 pm. One person is on the counter and three lines are ringing.
                    </p>
                  </div>
                  <h3 className="dm-h">
                    What the AI does
                  </h3>
                  <ol className="dg-st">
                    <li style={{ "--i": "0" } as React.CSSProperties}>
                      <span className="dg-n">
                        1
                      </span>
                      <p>
                        {"Takes the full takeout order, with changes like \"no onions, sauce on the side\""}
                      </p>
                    </li>
                    <li style={{ "--i": "1" } as React.CSSProperties}>
                      <span className="dg-n">
                        2
                      </span>
                      <p>
                        Suggests a side or a drink once, and drops it if the caller says no
                      </p>
                    </li>
                    <li style={{ "--i": "2" } as React.CSSProperties}>
                      <span className="dg-n">
                        3
                      </span>
                      <p>
                        Reads the order back, gives the total and the pickup time
                      </p>
                    </li>
                    <li style={{ "--i": "3" } as React.CSSProperties}>
                      <span className="dg-n">
                        4
                      </span>
                      <p>
                        Sends the order to the kitchen and texts the customer a confirmation
                      </p>
                    </li>
                    <li style={{ "--i": "4" } as React.CSSProperties}>
                      <span className="dg-n">
                        5
                      </span>
                      <p>
                        Handles allergy questions carefully: it notes the allergy and flags the order for staff instead of guessing
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="dg-r">
                  <div className="dg-dev">
                    <div className="dg-bar">
                      <i />
                      <i />
                      <i />
                      <span>
                        Live demo 2 of 4
                      </span>
                      <em>
                        Call or chat
                      </em>
                    </div>
                    <div className="dg-sc">
                      <svg className="sv" viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                        <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="20" y="20" width="440" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_fade_0p4_0p9 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="40" width="236" height="196" rx="22" fill="#eef6f3" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_fade_0p6_1p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <text x="58" y="68" fontSize="13" fontWeight="700" fill="#057c67" textAnchor="start">
                              Order
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_left_0p9_1p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="54" y="74" width="208" height="30" rx="12" fill="#fff" />
                            <text x="66" y="94" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                              Chicken sandwich
                            </text>
                            <rect x="190" y="82" width="64" height="16" rx="8" fill="#dff2ec" />
                            <text x="222" y="94" fontSize="10.5" fontWeight="700" fill="#057c67" textAnchor="middle">
                              no mayo
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_left_2p2_2p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="54" y="112" width="208" height="30" rx="12" fill="#fff" />
                            <text x="66" y="132" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                              Fries
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_left_3p6_4p1 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="54" y="150" width="208" height="30" rx="12" fill="#fff" />
                            <text x="66" y="170" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                              Lemonade
                            </text>
                            <rect x="190" y="158" width="64" height="16" rx="8" fill="#dff2ec" />
                            <text x="222" y="170" fontSize="10.5" fontWeight="700" fill="#057c67" textAnchor="middle">
                              added
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "0% 50%", animation: "l2_x_4p6_5p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="54" y="206" width="208" height="2" rx="1" fill="#d5e3df" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_fade_5p0_5p5 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <text x="66" y="226" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                              Total read back
                            </text>
                            <rect x="206" y="214" width="56" height="16" rx="8" fill="#c9d8d4" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_right_5p8_6p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="296" y="40" width="144" height="86" rx="22" fill="#057c67" />
                            <circle cx="326" cy="70" r="16" fill="#fff" />
                            <g transform="translate(318 62) scale(0.7)" fill="none" stroke="#057c67" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5" />
                            </g>
                            <text x="350" y="66" fontSize="13" fontWeight="700" fill="#fff" textAnchor="start">
                              Kitchen
                            </text>
                            <text x="350" y="84" fontSize="12" fontWeight="600" fill="#bfe6da" textAnchor="start">
                              New order
                            </text>
                            <rect x="312" y="100" width="112" height="10" rx="5" fill="#22bd9a" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_up_6p8_7p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="296" y="138" width="144" height="98" rx="22" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                            <g transform="translate(312 152) scale(0.9)" fill="none" stroke="#057c67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 5h16v11H9l-5 4z" />
                            </g>
                            <text x="338" y="170" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="start">
                              Text sent
                            </text>
                            <text x="312" y="200" fontSize="12" fontWeight="700" fill="#4a5862" textAnchor="start">
                              Pickup in 15 min
                            </text>
                            <text x="312" y="218" fontSize="12" fontWeight="700" fill="#057c67" textAnchor="start">
                              Confirmed
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_up_8p4_9p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="252" width="400" height="56" rx="22" fill="#fdf1e3" stroke="#d9893a" strokeWidth="2" />
                            <circle cx="72" cy="280" r="16" fill="#d9893a" />
                            <text x="72" y="287" fontSize="20" fontWeight="800" fill="#fff" textAnchor="middle">
                              !
                            </text>
                            <text x="98" y="276" fontSize="13" fontWeight="700" fill="#d9893a" textAnchor="start">
                              Allergy noted
                            </text>
                            <text x="98" y="294" fontSize="12" fontWeight="600" fill="#4a5862" textAnchor="start">
                              Flagged for staff, no guessing
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l2_ping_9p1_10p1 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="252" width="400" height="56" rx="22" fill="none" stroke="#d9893a" strokeWidth="3" />
                          </g>
                        </g>
                      </svg>
                    </div>
                  </div>
                  <h3 className="dm-h dg-th">
                    Try saying
                  </h3>
                  <div className="dg-bs">
                    <div className="dg-tc" style={{ "--i": "0" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “Can I get the chicken sandwich with no mayo and a side of fries?”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "1" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “Actually, make that two, and add a lemonade.”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "2" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “Is the tomato soup gluten-free?”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "3" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “What time do you close tonight?”
                      </p>
                    </div>
                  </div>
                  <div className="dg-go">
                    <span className="dg-live">
                      <i />
                      Live now
                    </span>
                    <a className="dg-gc" href="#">
                      <span className="dg-gi">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </svg>
                      </span>
                      <span className="dg-gt">
                        <small>
                          Call
                        </small>
                        <b>
                          [Demo Line 2]
                        </b>
                      </span>
                    </a>
                    <a className="dg-gc" href="#">
                      <span className="dg-gi">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                        </svg>
                      </span>
                      <span className="dg-gt">
                        <small>
                          Demo site
                        </small>
                        <b>
                          [Demo URL 2]
                        </b>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="dg-p" data-d="2">
              <div className="dg-hd">
                <span className="dm-tg">
                  Demo 3 · Salon
                </span>
                <h2>
                  Luxe Lane Salon: AI chatbot for bookings
                </h2>
              </div>
              <div className="dg-g">
                <div className="dg-l">
                  <div className="dg-q">
                    <b>
                      The problem
                    </b>
                    <p>
                      {"Half of this salon's booking requests come through Instagram DMs and website chat, usually late at night."}
                    </p>
                  </div>
                  <h3 className="dm-h">
                    What the AI does
                  </h3>
                  <ol className="dg-st">
                    <li style={{ "--i": "0" } as React.CSSProperties}>
                      <span className="dg-n">
                        1
                      </span>
                      <p>
                        {"Answers price and service questions from the salon's menu, including how long each service takes"}
                      </p>
                    </li>
                    <li style={{ "--i": "1" } as React.CSSProperties}>
                      <span className="dg-n">
                        2
                      </span>
                      <p>
                        Shows open times with the right stylist for that service
                      </p>
                    </li>
                    <li style={{ "--i": "2" } as React.CSSProperties}>
                      <span className="dg-n">
                        3
                      </span>
                      <p>
                        Books the appointment and sends a deposit link for color services
                      </p>
                    </li>
                    <li style={{ "--i": "3" } as React.CSSProperties}>
                      <span className="dg-n">
                        4
                      </span>
                      <p>
                        Handles cancellations and offers the free slot to people on the waitlist
                      </p>
                    </li>
                    <li style={{ "--i": "4" } as React.CSSProperties}>
                      <span className="dg-n">
                        5
                      </span>
                      <p>
                        Sends a reminder text the day before
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="dg-r">
                  <div className="dg-dev">
                    <div className="dg-bar">
                      <i />
                      <i />
                      <i />
                      <span>
                        Live demo 3 of 4
                      </span>
                      <em>
                        Chat or text
                      </em>
                    </div>
                    <div className="dg-sc">
                      <svg className="sv" viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                        <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l3_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="20" y="20" width="440" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l3_right_0p6_1p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="200" y="38" width="240" height="38" rx="18" fill="#eef6f3" />
                            <text x="218" y="62" fontSize="13" fontWeight="600" fill="#01423b" textAnchor="start">
                              Saturday with Maria?
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l3_left_1p8_2p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="88" width="250" height="38" rx="18" fill="#057c67" />
                            <text x="58" y="112" fontSize="13" fontWeight="700" fill="#fff" textAnchor="start">
                              Open times with Maria:
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l3_up_2p8_3p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="136" width="92" height="34" rx="17" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                            <text x="86" y="158" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                              9:30 am
                            </text>
                            <rect x="144" y="136" width="92" height="34" rx="17" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                            <text x="190" y="158" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                              11:00 am
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l3_pop_4p2_4p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="144" y="136" width="92" height="34" rx="17" fill="#057c67" />
                            <text x="190" y="158" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle">
                              11:00 am
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l3_right_4p8_5p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="230" y="182" width="210" height="38" rx="18" fill="#eef6f3" />
                            <text x="248" y="206" fontSize="13" fontWeight="600" fill="#01423b" textAnchor="start">
                              11:00 please
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l3_left_6p0_6p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="232" width="300" height="40" rx="18" fill="#057c67" />
                            <circle cx="66" cy="252" r="12" fill="#fff" />
                            <g transform="translate(60 246) scale(0.5)" fill="none" stroke="#057c67" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                            </g>
                            <text x="86" y="257" fontSize="13" fontWeight="700" fill="#fff" textAnchor="start">
                              Booked. Deposit link sent
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l3_up_7p6_8p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="284" width="400" height="26" rx="13" fill="#01423b" />
                            <text x="240" y="302" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                              Reminder text goes out the day before
                            </text>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </div>
                  <h3 className="dm-h dg-th">
                    Try typing
                  </h3>
                  <div className="dg-bs">
                    <div className="dg-tc" style={{ "--i": "0" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                      </span>
                      <p>
                        “How much is balayage for shoulder length hair?”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "1" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                      </span>
                      <p>
                        “Anything Saturday morning with Maria?”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "2" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                      </span>
                      <p>
                        “I need to cancel my appointment tomorrow.”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "3" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                      </span>
                      <p>
                        “Do you do keratin treatments?”
                      </p>
                    </div>
                  </div>
                  <div className="dg-go">
                    <span className="dg-live">
                      <i />
                      Live now
                    </span>
                    <a className="dg-gc" href="#">
                      <span className="dg-gi">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                      </span>
                      <span className="dg-gt">
                        <small>
                          Chat
                        </small>
                        <b>
                          [Demo URL 3]
                        </b>
                      </span>
                    </a>
                    <a className="dg-gc" href="#">
                      <span className="dg-gi">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                      </span>
                      <span className="dg-gt">
                        <small>
                          Text
                        </small>
                        <b>
                          [Demo Line 3]
                        </b>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="dg-p" data-d="3">
              <div className="dg-hd">
                <span className="dm-tg">
                  Demo 4 · Plumbing and HVAC
                </span>
                <h2>
                  {"Summit Plumbing & Air: after-hours AI dispatcher"}
                </h2>
              </div>
              <div className="dg-g">
                <div className="dg-l">
                  <div className="dg-q">
                    <b>
                      The problem
                    </b>
                    <p>
                      A pipe bursts at 2 am. Whoever answers first gets the job.
                    </p>
                  </div>
                  <h3 className="dm-h">
                    What the AI does
                  </h3>
                  <ol className="dg-st">
                    <li style={{ "--i": "0" } as React.CSSProperties}>
                      <span className="dg-n">
                        1
                      </span>
                      <p>
                        {"Answers after-hours calls and asks what's going on"}
                      </p>
                    </li>
                    <li style={{ "--i": "1" } as React.CSSProperties}>
                      <span className="dg-n">
                        2
                      </span>
                      <p>
                        Separates real emergencies (active leak, no heat in winter, gas smell) from jobs that can wait until morning
                      </p>
                    </li>
                    <li style={{ "--i": "2" } as React.CSSProperties}>
                      <span className="dg-n">
                        3
                      </span>
                      <p>
                        For emergencies: takes the address and details, texts the on-call technician right away, and tells the caller when to expect a call back
                      </p>
                    </li>
                    <li style={{ "--i": "3" } as React.CSSProperties}>
                      <span className="dg-n">
                        4
                      </span>
                      <p>
                        For everything else: books a service window for the next business day
                      </p>
                    </li>
                    <li style={{ "--i": "4" } as React.CSSProperties}>
                      <span className="dg-n">
                        5
                      </span>
                      <p>
                        On the website chat: lets customers send a photo and gives ballpark prices for common jobs
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="dg-r">
                  <div className="dg-dev">
                    <div className="dg-bar">
                      <i />
                      <i />
                      <i />
                      <span>
                        Live demo 4 of 4
                      </span>
                      <em>
                        Call or chat
                      </em>
                    </div>
                    <div className="dg-sc">
                      <svg className="sv" viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                        <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="20" y="20" width="440" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_down_0p4_1p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="38" width="112" height="36" rx="18" fill="#01423b" />
                            <g transform="translate(52 46) scale(0.8)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
                            </g>
                            <text x="98" y="62" fontSize="13" fontWeight="700" fill="#fff" textAnchor="start">
                              2:04 am
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_right_1p2_1p8 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="166" y="38" width="274" height="38" rx="18" fill="#eef6f3" />
                            <text x="184" y="62" fontSize="13" fontWeight="600" fill="#01423b" textAnchor="start">
                              Water heater is leaking
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_up_2p6_3p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="90" width="400" height="64" rx="20" fill="#fdf1e3" stroke="#d9893a" strokeWidth="2" />
                            <circle cx="76" cy="122" r="20" fill="#d9893a" />
                            <g transform="translate(66 112) scale(0.85)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
                            </g>
                            <text x="110" y="116" fontSize="15" fontWeight="800" fill="#d9893a" textAnchor="start">
                              Emergency
                            </text>
                            <text x="110" y="138" fontSize="12.5" fontWeight="600" fill="#4a5862" textAnchor="start">
                              Takes address and details
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_ping_3p3_4p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="90" width="400" height="64" rx="20" fill="none" stroke="#d9893a" strokeWidth="3" />
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_up_4p8_5p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="166" width="400" height="52" rx="20" fill="#fff" stroke="#057c67" strokeWidth="2" />
                            <circle cx="72" cy="192" r="16" fill="#057c67" />
                            <g transform="translate(63 183) scale(0.75)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" />
                            </g>
                            <text x="100" y="197" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                              On-call technician texted now
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_pop_6p4_6p9 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="230" width="190" height="40" rx="20" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                            <text x="135" y="255" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                              Callback time given
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_pop_7p4_7p9 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="244" y="230" width="196" height="40" rx="20" fill="#eef6f3" stroke="#d5e3df" strokeWidth="1.5" />
                            <text x="342" y="255" fontSize="12.5" fontWeight="700" fill="#4a5862" textAnchor="middle">
                              Else: next-day window
                            </text>
                          </g>
                          <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "l4_up_8p8_9p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                            <rect x="40" y="284" width="400" height="28" rx="14" fill="#01423b" />
                            <text x="240" y="303" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle">
                              Gas smell: leave the house first
                            </text>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </div>
                  <h3 className="dm-h dg-th">
                    Try saying
                  </h3>
                  <div className="dg-bs">
                    <div className="dg-tc" style={{ "--i": "0" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “My water heater is leaking all over the garage.”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "1" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “My AC is rattling but still cooling.”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "2" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “How much to unclog a kitchen drain?”
                      </p>
                    </div>
                    <div className="dg-tc" style={{ "--i": "3" } as React.CSSProperties}>
                      <span className="dg-ts">
                        <em />
                        <em />
                        <em />
                      </span>
                      <p>
                        “I smell gas.”
                      </p>
                    </div>
                  </div>
                  <div className="dg-go">
                    <span className="dg-live">
                      <i />
                      Live now
                    </span>
                    <a className="dg-gc" href="#">
                      <span className="dg-gi">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                        </svg>
                      </span>
                      <span className="dg-gt">
                        <small>
                          Call
                        </small>
                        <b>
                          [Demo Line 4]
                        </b>
                      </span>
                    </a>
                    <a className="dg-gc" href="#">
                      <span className="dg-gi">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                        </svg>
                      </span>
                      <span className="dg-gt">
                        <small>
                          Demo site
                        </small>
                        <b>
                          [Demo URL 4]
                        </b>
                      </span>
                    </a>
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
                Want one of these for your business?
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#e3f6f1", maxWidth: "600px" }}>
                {"Every assistant we build starts with a 30-minute call. Tell us how your calls and bookings work today, and we'll show you what an AI assistant would look like with your own prices and services."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
                <Link className="pb pb-w" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Book a free call
                  </span>
                </Link>
                <a className="pb pb-o" href="#ai-receptionist" data-pw="1">
                  <span className="pbt">
                    How the AI receptionist works
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
      <LiveDemosEffects />
    </>
  );
}
