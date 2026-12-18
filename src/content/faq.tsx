// Generated from the design export by _build/convert.mjs
import type React from "react";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PageStyles from "@/components/site/PageStyles";
import FaqEffects from "@/effects/FaqEffects";

export default function FaqContent() {
  return (
    <>
      <PageStyles name="faq" />
      <div style={{ width: "100%", background: "#f3f9f7", overflow: "clip" }}>
        <SiteHeader />
        <section className="svh" style={{ maxWidth: "1920px", margin: "0 auto", padding: "18px var(--px) 70px" }}>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <i />
            <span>
              FAQ
            </span>
          </nav>
          <div className="svh-g">
            <div className="svh-t">
              {" "}
              <span className="hq">
                <b />
                FAQ
              </span>
              {" "}
              <h1 className="svh-h">
                {"Questions people ask "}
                <span>
                  before working with us
                </span>
              </h1>
              {" "}
              <label className="in-sb">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" />
                </svg>
                <input className="in-si fq-si" type="search" placeholder="Search the questions" aria-label="Search the questions" autoComplete="off" />
              </label>
              {" "}
            </div>
            <div className="svh-v">
              <div className="svh-glow" />
              <div className="orbwrap rv rvz">
                <svg className="sv" viewBox="0 0 560 500" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fh_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="440" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fh_left_0p7_1p2999999999999998 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="80" cy="78" r="18" fill="#057c67" />
                      <text x="80" y="85" fontSize="20" fontWeight="800" fill="#fff" textAnchor="middle">
                        ?
                      </text>
                      <rect x="108" y="58" width="350" height="40" rx="20" fill="#eef6f3" />
                      <text x="128" y="84" fontSize="14" fontWeight="700" fill="#01423b" textAnchor="start">
                        Where are you based?
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fh_right_1p8_2p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="108" y="108" width="396" height="52" rx="20" fill="#dff2ec" />
                      <circle cx="138" cy="134" r="13" fill="#22bd9a" />
                      <g transform="translate(131 127) scale(0.58)" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </g>
                      <text x="162" y="140" fontSize="13.5" fontWeight="600" fill="#01423b" textAnchor="start">
                        US-based, registered in Delaware.
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fh_left_3p3_3p9 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="80" cy="200" r="18" fill="#057c67" />
                      <text x="80" y="207" fontSize="20" fontWeight="800" fill="#fff" textAnchor="middle">
                        ?
                      </text>
                      <rect x="108" y="180" width="350" height="40" rx="20" fill="#eef6f3" />
                      <text x="128" y="206" fontSize="14" fontWeight="700" fill="#01423b" textAnchor="start">
                        Any hidden costs?
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fh_right_4p4_5p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="108" y="230" width="396" height="52" rx="20" fill="#eef6f3" />
                      <circle cx="138" cy="256" r="13" fill="#057c67" />
                      <g transform="translate(131 249) scale(0.58)" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </g>
                      <text x="162" y="262" fontSize="13.5" fontWeight="600" fill="#01423b" textAnchor="start">
                        No. You approve every extra first.
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fh_left_5p9_6p5 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="80" cy="322" r="18" fill="#057c67" />
                      <text x="80" y="329" fontSize="20" fontWeight="800" fill="#fff" textAnchor="middle">
                        ?
                      </text>
                      <rect x="108" y="302" width="350" height="40" rx="20" fill="#eef6f3" />
                      <text x="128" y="328" fontSize="14" fontWeight="700" fill="#01423b" textAnchor="start">
                        Who owns the work?
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fh_right_7p0_7p6000000000000005 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="108" y="352" width="396" height="52" rx="20" fill="#fdf1e3" />
                      <circle cx="138" cy="378" r="13" fill="#d9893a" />
                      <g transform="translate(131 371) scale(0.58)" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </g>
                      <text x="162" y="384" fontSize="13.5" fontWeight="600" fill="#01423b" textAnchor="start">
                        You do. Code, designs, accounts.
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fh_up_8p8_9p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="60" y="418" width="440" height="36" rx="18" fill="#01423b" />
                      <text x="280" y="441" fontSize="13.5" fontWeight="700" fill="#fff" textAnchor="middle">
                        Answers in plain English
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section id="faqs" style={{ background: "#e3f3ee", padding: "80px 0 100px" }}>
          <div className="fq-w">
            <nav className="fq-nav rv" aria-label="Question topics">
              <button type="button" className="fq-tab on" data-g="about">
                <span className="fq-ti">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                  </svg>
                </span>
                <span>
                  About us
                </span>
              </button>
              <button type="button" className="fq-tab" data-g="pricing">
                <span className="fq-ti">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v18M16 7.5c0-1.7-1.8-3-4-3s-4 1.3-4 3 1.8 2.6 4 3 4 1.3 4 3-1.8 3-4 3-4-1.3-4-3" />
                  </svg>
                </span>
                <span>
                  Pricing and payments
                </span>
              </button>
              <button type="button" className="fq-tab" data-g="working">
                <span className="fq-ti">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 13l4 4 10-10M5 20h14" />
                  </svg>
                </span>
                <span>
                  Working together
                </span>
              </button>
              <button type="button" className="fq-tab" data-g="ai">
                <span className="fq-ti">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 5h16v11H9l-5 4z" />
                  </svg>
                </span>
                <span>
                  AI assistants
                </span>
              </button>
            </nav>
            <div className="fq-main">
              <div className="fq-grp on" data-g="about">
                <h2 className="fq-gh">
                  About us
                </h2>
                <div className="fqg">
                  <div className="fq">
                    <span className="fqn">
                      01
                    </span>
                    <div className="fqb">
                      <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                        <h3>
                          Where is GetModernDev based?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            GetModernDev is a US-based company, registered in Delaware, and works with businesses across the US.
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
                          Do you work with businesses in every US state?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            Yes. We work with businesses in any US state over video calls, email and shared project boards, during US business hours.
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
                          What kind of businesses do you work with?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            Small and mid-sized businesses and startups: shops, restaurants, salons, clinics, home service companies, real estate teams and professional services.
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
                          {"What's the first step?"}
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            {"A free 30-minute call. You tell us what you need, we ask questions, and if it's a good fit we send a written proposal with scope, timeline and price."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="fq-grp" data-g="pricing">
                <h2 className="fq-gh">
                  Pricing and payments
                </h2>
                <div className="fqg">
                  <div className="fq">
                    <span className="fqn">
                      01
                    </span>
                    <div className="fqb">
                      <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                        <h3>
                          How do you price projects?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            Websites, apps and design projects have a fixed price agreed before we start. AI assistants, marketing and maintenance are monthly plans.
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
                          {"What's the payment schedule?"}
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            [For example: 50% to start and 50% at launch for smaller projects; milestone payments for larger ones.]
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
                          Are there hidden costs?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            No. Anything outside the agreed scope is priced and approved by you before we do it. Third-party costs such as hosting, domains, app store fees and AI usage are listed in your proposal.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="fq-grp" data-g="working">
                <h2 className="fq-gh">
                  Working together
                </h2>
                <div className="fqg">
                  <div className="fq">
                    <span className="fqn">
                      01
                    </span>
                    <div className="fqb">
                      <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                        <h3>
                          Will you sign an NDA?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            Yes, before you share any details.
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
                          Who owns the work?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            You do. Code, designs, content, domains and accounts belong to you once the project is paid for.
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
                          How do we stay in touch during a project?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            You get one project lead as your main contact, a shared board showing progress, and regular check-in calls.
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
                          Can you fix a website or app someone else built?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            Yes. We review it first and tell you honestly whether to fix it or rebuild.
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
                          Do you offer support after launch?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            Yes. Every project includes a support period, followed by optional monthly care plans for hosting, updates, security and small changes.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="fq-grp" data-g="ai">
                <h2 className="fq-gh">
                  AI assistants
                </h2>
                <div className="fqg">
                  <div className="fq">
                    <span className="fqn">
                      01
                    </span>
                    <div className="fqb">
                      <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                        <h3>
                          Do I need to be technical to use an AI assistant?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            No. We set everything up; you get a simple dashboard and can send us changes in plain English.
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
                          Can the AI assistant use my current phone number?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            Yes. Your number forwards to the assistant, all the time or only after hours, and stays the same.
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
                          {"What if I don't like how it handles calls?"}
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            We adjust it. You can also switch it off anytime by turning off call forwarding, and your phone works exactly as before.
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
                          Can I try it before I buy?
                        </h3>
                        <span className="fqi" aria-hidden="true" />
                      </div>
                      <div className="fqa">
                        <div>
                          <p>
                            {"Yes. Call or chat with our live demos anytime; they run on the same technology we'd set up for you."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="fq-co rv">
                  <div className="fq-cv">
                    <svg className="sv" viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                      <g className="scn" style={{ animation: "scn 10s linear infinite both" }}>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fs_pop_0p1_0p6 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="20" y="20" width="440" height="300" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fs_fade_0p5_1p0 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <text x="240" y="70" fontSize="15" fontWeight="700" fill="#01423b" textAnchor="middle">
                            Call forwarding
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fs_pop_0p9_1p4 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="150" y="92" width="180" height="70" rx="35" fill="#057c67" />
                          <circle cx="295" cy="127" r="27" fill="#fff" />
                          <text x="190" y="135" fontSize="17" fontWeight="800" fill="#fff" textAnchor="middle">
                            ON
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fs_off_4p0_4p5 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="150" y="92" width="180" height="70" rx="35" fill="#057c67" />
                          <circle cx="295" cy="127" r="27" fill="#fff" />
                          <text x="190" y="135" fontSize="17" fontWeight="800" fill="#fff" textAnchor="middle">
                            ON
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fs_fade_4p0_4p5 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="150" y="92" width="180" height="70" rx="35" fill="#c9d8d4" />
                          <circle cx="185" cy="127" r="27" fill="#fff" />
                          <text x="275" y="135" fontSize="17" fontWeight="800" fill="#6b7b84" textAnchor="middle">
                            OFF
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fs_up_5p3_5p9 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="110" y="196" width="260" height="62" rx="20" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                          <circle cx="148" cy="227" r="20" fill="#057c67" />
                          <g transform="translate(136 215) scale(1)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                          </g>
                          <text x="182" y="222" fontSize="14" fontWeight="700" fill="#01423b" textAnchor="start">
                            Your phone
                          </text>
                          <text x="182" y="242" fontSize="12.5" fontWeight="600" fill="#4a5862" textAnchor="start">
                            works as before
                          </text>
                        </g>
                        <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "fs_up_6p8_7p4 10s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect x="130" y="272" width="220" height="30" rx="15" fill="#01423b" />
                          <text x="240" y="292" fontSize="12.5" fontWeight="700" fill="#fff" textAnchor="middle">
                            Off anytime. No fuss.
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="fq-em in-em">
                {"No question matches that yet. "}
                <a href="#cta">
                  Ask us directly
                </a>
                .
              </div>
            </div>
          </div>
        </section>
        <section id="contact" style={{ background: "#057c67", padding: "90px 0", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: "-60px", top: "-80px", width: "340px", height: "340px", borderRadius: "999px", background: "#22bd9a", opacity: ".3" }} />
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: "2" }}>
            <div style={{ maxWidth: "820px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center", textAlign: "center" }}>
              <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em", lineHeight: "1.08", color: "#fff", maxWidth: "800px" }}>
                {"Didn't find your question?"}
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#e3f6f1", maxWidth: "600px" }}>
                Ask us directly. We usually reply within one business day.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
                <Link className="pb pb-w" href="/contact/" data-pw="1">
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
      <FaqEffects />
    </>
  );
}
