// Generated from the design export by _build/convert.mjs
import type React from "react";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import HomeEffects from "@/effects/HomeEffects";

export default function HomeContent() {
  return (
    <>
      <div style={{ width: "100%", background: "#f3f9f7", overflow: "hidden" }}>
        <SiteHeader />
        <section className="sec" style={{ fontFamily: "'Inter',system-ui,sans-serif", color: "#19232c", maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", paddingTop: "50px", paddingBottom: "70px", display: "flex", flexDirection: "column", alignItems: "center", gap: "44px", textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px", maxWidth: "940px" }}>
            <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", color: "#057c67", letterSpacing: ".05em", lineHeight: "1.8" }}>
              Web Development · App Development · UI/UX Design · Digital Marketing · AI Solutions
            </p>
            <h1 style={{ fontFamily: "'Outfit','Inter',sans-serif", margin: "0", fontSize: "clamp(34px,5vw,72px)", lineHeight: "1.03", fontWeight: "600", letterSpacing: "-.035em", textWrap: "balance" }}>
              {"Websites, apps and AI that bring in more "}
              <span style={{ color: "#057c67" }}>
                customers
              </span>
            </h1>
            <p style={{ margin: "0", fontSize: "18.5px", lineHeight: "1.65", color: "#3b4852", maxWidth: "780px", textWrap: "pretty" }}>
              GetModernDev is a US-based software company. We design and build websites and mobile apps, run SEO and digital marketing, and set up AI assistants that answer calls and book orders. One team, from the first sketch to the customer who calls at 9 pm.
            </p>
            <div className="hcta" style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
              <Link className="btn pb pb-g" href="/contact/" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 28px", borderRadius: "16px", background: "#057c67", color: "#fff", fontWeight: "600", fontSize: "15.5px", textDecoration: "none", boxShadow: "0 12px 24px rgba(5,124,103,.26)" }} data-pw="1">
                <span className="pbt">
                  Book a free 30-min call
                </span>
              </Link>
              <Link className="btn2 pb pb-w" href="/ai-demos/" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 26px", borderRadius: "16px", background: "#fff", color: "#01423b", fontWeight: "600", fontSize: "15.5px", textDecoration: "none", boxShadow: "0 8px 20px rgba(1,66,59,.10)" }} data-pw="1">
                <span className="pbt">
                  Call our AI demo: [Demo Phone Number]
                </span>
              </Link>
            </div>
            <p style={{ margin: "0", fontSize: "14px", color: "#4a5862" }}>
              {"Not sure what you need yet? That's what the first call is for."}
            </p>
          </div>
          <div className="hg" style={{ width: "100%", display: "grid", gridTemplateColumns: "minmax(0,1.25fr) minmax(0,1fr) minmax(0,1.05fr)", gridTemplateRows: "310px 310px", gap: "20px" }}>
            <div className="tile" style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 18px 40px rgba(1,66,59,.09)", background: "#dff2ec" }}>
              <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#fff", color: "#01423b", borderRadius: "999px", padding: "8px 14px", fontSize: "13px", fontWeight: "600", boxShadow: "0 6px 14px rgba(1,66,59,.12)", position: "absolute", left: "22px", top: "22px", zIndex: "2" }}>
                Web Development
              </span>
              <svg className="hs " style={{ position: "absolute", left: "34px", top: "62px", width: "104%" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 580" fontFamily="Arial, Helvetica, sans-serif">
                {" "}
                <defs>
                  {" "}
                  <linearGradient id="w_g1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#22bd9a" />
                    <stop offset="1" stopColor="#047465" />
                  </linearGradient>
                  {" "}
                  <linearGradient id="w_g2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#1aad8c" />
                    <stop offset="1" stopColor="#01423b" />
                  </linearGradient>
                  {" "}
                  <clipPath id="w_vp">
                    <rect x="10" y="74" width="880" height="496" />
                  </clipPath>
                </defs>
                <g className="a" style={{ animation: "k_frame 13s cubic-bezier(.3,.7,.2,1) infinite both" }}>
                  {" "}
                  <rect x="10" y="10" width="880" height="560" rx="26" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                  {" "}
                  <path d="M10 36a26 26 0 0 1 26-26h828a26 26 0 0 1 26 26v38H10z" fill="#eef6f3" />
                  {" "}
                  <circle cx="46" cy="42" r="8" fill="#cfe0db" />
                  <circle cx="72" cy="42" r="8" fill="#cfe0db" />
                  <circle cx="98" cy="42" r="8" fill="#cfe0db" />
                  {" "}
                  <rect x="150" y="26" width="420" height="32" rx="16" fill="#fff" stroke="#d5e3df" />
                  {" "}
                  <text x="176" y="47" fontSize="14" fill="#4a5862">
                    yourbusiness.com
                  </text>
                  {" "}
                  <g className="scn">
                    <g clipPath="url(#w_vp)">
                      <g className="a" style={{ "--sy": "-250px", animation: "k_scroll_42p31_61p54 13.0s cubic-bezier(.45,0,.2,1) infinite both" } as React.CSSProperties}>
                        <g className="a wf" style={{ animation: "k_out_32p31_47p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect className="a" x="48" y="98" width="96" height="22" rx="7" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_11p54_14p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="540" y="104" width="64" height="10" rx="5" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_12p46_15p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="624" y="104" width="64" height="10" rx="5" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_13p38_16p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="708" y="104" width="64" height="10" rx="5" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_14p31_17p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="790" y="94" width="70" height="30" rx="15" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_15p23_18p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="48" y="160" width="390" height="30" rx="9" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_16p15_19p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="48" y="204" width="330" height="30" rx="9" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_17p08_20p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="48" y="248" width="210" height="30" rx="9" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_18p0_21p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="48" y="300" width="360" height="11" rx="5.5" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_18p92_22p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="48" y="322" width="300" height="11" rx="5.5" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_19p85_22p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="48" y="360" width="170" height="48" rx="24" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_20p77_23p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="234" y="360" width="150" height="48" rx="24" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_21p69_24p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="470" y="150" width="390" height="282" rx="26" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_22p62_25p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <path className="a" d="M470 150L860 432M860 150L470 432" stroke="#c4d6d0" strokeWidth="2" fill="none" style={{ animation: "k_fade_23p85_26p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                        </g>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_29p23_31p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="48" y="98" width="96" height="22" rx="7" fill="#057c67" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_30p0_33p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="540" y="104" width="64" height="10" rx="5" fill="#c9d8d4" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_30p77_33p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="624" y="104" width="64" height="10" rx="5" fill="#c9d8d4" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_31p54_34p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="708" y="104" width="64" height="10" rx="5" fill="#c9d8d4" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_32p31_35p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="790" y="94" width="70" height="30" rx="15" fill="#19232c" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_31p54_36p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="48" y="160" width="390" height="30" rx="9" fill="#19232c" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_33p08_37p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="48" y="204" width="330" height="30" rx="9" fill="#19232c" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_34p62_39p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="48" y="248" width="210" height="30" rx="9" fill="#22bd9a" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_36p15_40p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="48" y="300" width="360" height="11" rx="5.5" fill="#c9d8d4" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_36p92_40p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="48" y="322" width="300" height="11" rx="5.5" fill="#c9d8d4" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_38p46_41p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="48" y="360" width="170" height="48" rx="24" fill="#057c67" />
                        {" "}
                        <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_40p0_42p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="133" y="390" fontSize="16" fontWeight="700" fill="#fff" textAnchor="middle">
                          Book a call
                        </text>
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_40p0_43p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="234" y="360" width="150" height="48" rx="24" fill="#fff" stroke="#057c67" strokeWidth="2" />
                        {" "}
                        <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_41p54_43p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="309" y="390" fontSize="16" fontWeight="700" fill="#057c67" textAnchor="middle">
                          Order online
                        </text>
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_35p38_43p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="470" y="150" width="390" height="282" rx="26" fill="url(#w_g1)" />
                        {" "}
                        <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", "--o": ".16", animation: "k_fade_41p54_44p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} cx="790" cy="205" r="70" fill="#fff" opacity=".16" />
                        <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", "--o": ".12", animation: "k_fade_42p31_45p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} cx="530" cy="400" r="96" fill="#fff" opacity=".12" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_44p62_47p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="500" y="318" width="210" height="78" rx="18" fill="#fff" />
                        {" "}
                        <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_45p38_47p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="538" cy="357" r="20" fill="#dff2ec" />
                        <path className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_46p92_49p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} d="M530 358l6 6 12-13" stroke="#057c67" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_47p69_50p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="570" y="342" width="110" height="11" rx="5.5" fill="#19232c" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_48p46_51p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="570" y="362" width="80" height="9" rx="4.5" fill="#c9d8d4" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_49p23_52p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="690" y="180" width="150" height="62" rx="16" fill="#fff" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_50p77_53p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="708" y="196" width="80" height="10" rx="5" fill="#19232c" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_51p54_54p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="708" y="215" width="110" height="9" rx="4.5" fill="#c9d8d4" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_49p23_53p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="48" y="452" width="250" height="96" rx="20" fill="#eef6f3" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_51p54_55p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="326" y="452" width="250" height="96" rx="20" fill="#eef6f3" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_53p85_57p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="604" y="452" width="250" height="96" rx="20" fill="#eef6f3" />
                        {" "}
                        <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_52p31_55p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="86" cy="500" r="22" fill="url(#w_g1)" />
                        <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_54p62_57p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="364" cy="500" r="22" fill="url(#w_g2)" />
                        <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_56p92_60p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="642" cy="500" r="22" fill="#19232c" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_53p08_56p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="122" y="486" width="110" height="11" rx="5.5" fill="#19232c" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_53p85_57p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="122" y="506" width="80" height="9" rx="4.5" fill="#c9d8d4" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_55p38_59p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="400" y="486" width="110" height="11" rx="5.5" fill="#19232c" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_56p15_60p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="400" y="506" width="80" height="9" rx="4.5" fill="#c9d8d4" />
                        {" "}
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_57p69_61p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="678" y="486" width="110" height="11" rx="5.5" fill="#19232c" />
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_58p46_62p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="678" y="506" width="80" height="9" rx="4.5" fill="#c9d8d4" />
                        {" "}
                        <g className="a wf" style={{ animation: "k_out_47p69_56p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          <rect className="a" x="48" y="452" width="250" height="96" rx="20" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_18p46_21p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="326" y="452" width="250" height="96" rx="20" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_19p62_22p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="604" y="452" width="250" height="96" rx="20" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_20p77_23p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                          <rect className="a" x="48" y="572" width="806" height="70" rx="22" fill="#f6faf9" stroke="#a9c2ba" strokeWidth="2" strokeDasharray="6 5" style={{ transformBox: "fill-box", animation: "k_fade_22p31_25p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                        </g>
                        <rect className="a" x="48" y="572" width="806" height="70" rx="22" fill="url(#w_g1)" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_56p92_61p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                        <text className="a" x="82" y="614" fontSize="20" fontWeight="700" fill="#fff" style={{ animation: "k_fade_59p23_62p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          Ready to get more customers?
                        </text>
                        <rect className="a" x="700" y="588" width="130" height="38" rx="19" fill="#fff" style={{ transformBox: "fill-box", animation: "k_pop_60p0_62p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                        <text className="a" x="765" y="612" fontSize="14" fontWeight="700" fill="#057c67" textAnchor="middle" style={{ animation: "k_fade_60p77_63p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                          Book a call
                        </text>
                      </g>
                    </g>
                    <rect className="a" x="876" y="90" width="6" height="90" rx="3" fill="#22bd9a" style={{ "--sy": "200px", animation: "k_sbar_42p31_61p54 13.0s cubic-bezier(.45,0,.2,1) infinite both" } as React.CSSProperties} />
                  </g>
                </g>
              </svg>
              {" "}
            </div>
            <div className="tile hg-ai" style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 18px 40px rgba(1,66,59,.09)", gridColumn: "2", gridRow: "1 / span 2", background: "#057c67" }}>
              <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#fff", color: "#01423b", borderRadius: "999px", padding: "8px 14px", fontSize: "13px", fontWeight: "600", boxShadow: "0 6px 14px rgba(1,66,59,.12)", position: "absolute", left: "22px", top: "22px", zIndex: "2" }}>
                AI Solutions
              </span>
              <p className="hg-text" style={{ position: "absolute", left: "28px", right: "28px", top: "76px", margin: "0", fontFamily: "'Outfit',sans-serif", fontSize: "27px", lineHeight: "1.2", fontWeight: "600", color: "#fff", zIndex: "2" }}>
                {"Your next customer is calling right now. Who's picking up?"}
              </p>
              <div style={{ position: "absolute", right: "-60px", bottom: "-60px", width: "300px", height: "300px", borderRadius: "999px", background: "#22bd9a", opacity: ".4" }} />
              <svg className="hs phf" style={{ position: "absolute", left: "calc(50% - min(145px,50% - 32px))", top: "190px", width: "min(290px,calc(100% - 64px))" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 760" fontFamily="Arial, Helvetica, sans-serif">
                {" "}
                <defs>
                  {" "}
                  <linearGradient id="c_g1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#22bd9a" />
                    <stop offset="1" stopColor="#047465" />
                  </linearGradient>
                  {" "}
                </defs>
                <g className="a" style={{ animation: "k_frame 13s cubic-bezier(.3,.7,.2,1) infinite both" }}>
                  {" "}
                  <rect x="10" y="10" width="360" height="740" rx="58" fill="#19232c" />
                  {" "}
                  <rect x="24" y="24" width="332" height="712" rx="46" fill="#fff" />
                  {" "}
                  <rect x="140" y="38" width="100" height="26" rx="13" fill="#19232c" />
                  {" "}
                  <g className="scn">
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_13p85_16p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="190" y="104" fontSize="13" fill="#4a5862" textAnchor="middle">
                      Incoming call · 9:02 pm
                    </text>
                    {" "}
                    <g className="a" style={{ animation: "k_fade_17p69_20p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle className="rg2" cx="190" cy="170" r="46" fill="none" stroke="#22bd9a" strokeWidth="3" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0s" }} />
                      <circle className="rg2" cx="190" cy="170" r="46" fill="none" stroke="#22bd9a" strokeWidth="3" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "1.2s" }} />
                    </g>
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_16p15_20p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="190" cy="170" r="62" fill="#dff2ec" />
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_17p69_21p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="190" cy="170" r="46" fill="url(#c_g1)" />
                    {" "}
                    <path className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_20p0_23p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} d="M163.2 145.2c-4 5 0 23 14 37s32 17 37 13l4-9-14-10-9 5c-6-3-12-9-15-15l5-9-9-14z" fill="#fff" />
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_23p08_26p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="190" y="256" fontSize="21" fontWeight="700" fill="#19232c" textAnchor="middle">
                      Tailor shop (demo)
                    </text>
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_25p38_28p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="190" y="280" fontSize="13.5" fontWeight="700" fill="#057c67" textAnchor="middle">
                      AI receptionist is answering
                    </text>
                    {" "}
                    <g fill="#22bd9a">
                      {" "}
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.55s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_27p69_31p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="96" y="304" width="7" height="18" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.00s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_28p08_31p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="112" y="298" width="7" height="30" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.44s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_28p46_32p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="128" y="292" width="7" height="42" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.33s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_28p85_32p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="144" y="300" width="7" height="26" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.33s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_29p23_33p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="160" y="290" width="7" height="46" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.22s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_29p62_33p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="176" y="297" width="7" height="32" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.55s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_30p0_33p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="192" y="288" width="7" height="50" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.44s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_30p38_34p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="208" y="296" width="7" height="34" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.11s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_30p77_34p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="224" y="292" width="7" height="42" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.00s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_31p15_35p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="240" y="301" width="7" height="24" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.55s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_31p54_35p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="256" y="305" width="7" height="16" rx="3.5" />
                      </g>
                      <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.22s" }}>
                        <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_31p92_35p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="272" y="309" width="7" height="8" rx="3.5" />
                      </g>
                      {" "}
                    </g>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_31p54_35p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="360" width="262" height="76" rx="22" fill="#eef6f3" />
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_33p08_36p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="391" fontSize="14.5" fill="#19232c">
                      I need a suit jacket taken in
                    </text>
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_33p85_36p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="413" fontSize="14.5" fill="#19232c">
                      before the 21st.
                    </text>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_43p85_47p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="74" y="452" width="262" height="76" rx="22" fill="#057c67" />
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_45p38_48p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="92" y="483" fontSize="14.5" fill="#fff">
                      Happy to help. What day works
                    </text>
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_46p15_49p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="92" y="505" fontSize="14.5" fill="#fff">
                      for a fitting this week?
                    </text>
                    <g className="a tmp" style={{ animation: "k_tmpv_36p15_38p08_43p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="240" y="452" width="96" height="44" rx="22" fill="#057c67" />
                      <circle className="dt" cx="268" cy="474" r="4.5" fill="#fff" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.0s" }} />
                      <circle className="dt" cx="286" cy="474" r="4.5" fill="#fff" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.15s" }} />
                      <circle className="dt" cx="304" cy="474" r="4.5" fill="#fff" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.3s" }} />
                    </g>
                    <g className="a tmp" style={{ animation: "k_tmpv_50p77_52p69_56p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="44" y="548" width="96" height="44" rx="22" fill="#057c67" />
                      <circle className="dt" cx="72" cy="570" r="4.5" fill="#fff" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.0s" }} />
                      <circle className="dt" cx="90" cy="570" r="4.5" fill="#fff" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.15s" }} />
                      <circle className="dt" cx="108" cy="570" r="4.5" fill="#fff" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.3s" }} />
                    </g>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_56p15_60p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="548" width="216" height="36" rx="18" fill="#dff2ec" />
                    {" "}
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_57p69_60p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="66" cy="566" r="9" fill="#057c67" />
                    <path className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_58p46_60p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} d="M61.5 566l3.2 3.2 5.5-6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_58p46_61p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="82" y="571" fontSize="13" fontWeight="700" fill="#01423b">
                      Confirmation texted
                    </text>
                    {" "}
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_13p08_16p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="110" cy="654" r="30" fill="#eef6f3" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_13p85_16p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="100" y="640" width="20" height="28" rx="10" fill="none" stroke="#19232c" strokeWidth="3" />
                    {" "}
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_13p85_16p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="190" cy="654" r="30" fill="#eef6f3" />
                    <g fill="#19232c">
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_14p62_17p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="181" cy="645" r="3.2" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_14p85_17p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="190" cy="645" r="3.2" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_15p08_18p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="199" cy="645" r="3.2" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_15p31_18p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="181" cy="654" r="3.2" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_15p54_18p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="190" cy="654" r="3.2" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_15p77_18p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="199" cy="654" r="3.2" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_16p0_19p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="181" cy="663" r="3.2" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_16p23_19p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="190" cy="663" r="3.2" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_16p46_19p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="199" cy="663" r="3.2" />
                    </g>
                    {" "}
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_14p62_17p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="270" cy="654" r="30" fill="#19232c" />
                    <path className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_15p38_18p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} d="M258 656c8-8 16-8 24 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
                    {" "}
                  </g>
                </g>
              </svg>
              {" "}
            </div>
            <div className="tile" style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 18px 40px rgba(1,66,59,.09)", background: "#fff" }}>
              <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#01423b", borderRadius: "999px", padding: "8px 14px", fontSize: "13px", fontWeight: "600", position: "absolute", left: "22px", top: "22px", zIndex: "2", background: "#eef6f3", boxShadow: "none" }}>
                Digital Marketing
              </span>
              <svg className="hs " style={{ position: "absolute", left: "22px", top: "66px", width: "112%" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 470" fontFamily="Arial, Helvetica, sans-serif">
                {" "}
                <defs>
                  {" "}
                  <linearGradient id="r_g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#22bd9a" />
                    <stop offset="1" stopColor="#047465" />
                  </linearGradient>
                  {" "}
                </defs>
                <g className="a" style={{ animation: "k_frame 13s cubic-bezier(.3,.7,.2,1) infinite both" }}>
                  {" "}
                  <rect x="10" y="10" width="700" height="450" rx="28" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                  {" "}
                  <g className="scn">
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_10p77_13p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="58" fontSize="18" fontWeight="700" fill="#19232c">
                      Monthly report
                    </text>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_11p54_14p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="540" y="36" width="140" height="32" rx="16" fill="#dff2ec" />
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_12p31_15p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="610" y="57" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="middle">
                      One page
                    </text>
                    {" "}
                    <g>
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_13p85_17p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="84" width="200" height="92" rx="18" fill="#eef6f3" />
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_15p38_18p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="112" fontSize="13.5" fill="#4a5862">
                        Calls
                      </text>
                      <polyline className="a" style={{ transformBox: "fill-box", "--len": "400", strokeDasharray: "400", animation: "k_draw_16p15_26p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} points="62,152 92,140 122,146 152,128 182,134 224,112" fill="none" stroke="#057c67" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_16p15_20p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="260" y="84" width="200" height="92" rx="18" fill="#eef6f3" />
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_17p69_20p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="278" y="112" fontSize="13.5" fill="#4a5862">
                        Bookings
                      </text>
                      <polyline className="a" style={{ transformBox: "fill-box", "--len": "400", strokeDasharray: "400", animation: "k_draw_18p46_27p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} points="278,154 308,146 338,138 368,142 398,124 440,116" fill="none" stroke="#057c67" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_18p46_22p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="476" y="84" width="200" height="92" rx="18" fill="#eef6f3" />
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_20p0_23p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="494" y="112" fontSize="13.5" fill="#4a5862">
                        Cost per lead
                      </text>
                      <polyline className="a" style={{ transformBox: "fill-box", "--len": "400", strokeDasharray: "400", animation: "k_draw_20p77_29p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} points="494,120 524,128 554,134 584,142 614,146 656,156" fill="none" stroke="#19232c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                      {" "}
                    </g>
                    {" "}
                    <g stroke="#e3ecea" strokeWidth="2">
                      <line className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_29p23_33p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x1="44" y1="236" x2="676" y2="236" />
                      <line className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_30p0_33p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x1="44" y1="290" x2="676" y2="290" />
                      <line className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_30p77_34p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x1="44" y1="344" x2="676" y2="344" />
                      <line className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_31p54_35p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x1="44" y1="398" x2="676" y2="398" />
                    </g>
                    {" "}
                    <g fill="url(#r_g1)">
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "k_y_32p31_36p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="64" y="350" width="44" height="48" rx="10" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "k_y_34p62_38p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="132" y="336" width="44" height="62" rx="10" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "k_y_36p92_40p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="200" y="322" width="44" height="76" rx="10" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "k_y_39p23_43p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="268" y="330" width="44" height="68" rx="10" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "k_y_41p54_45p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="336" y="300" width="44" height="98" rx="10" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "k_y_43p85_47p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="404" y="282" width="44" height="116" rx="10" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "k_y_46p15_50p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="472" y="262" width="44" height="136" rx="10" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "k_y_48p46_52p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="540" y="236" width="44" height="162" rx="10" />
                      {" "}
                    </g>
                    {" "}
                    <polyline className="a" style={{ transformBox: "fill-box", "--len": "800", strokeDasharray: "800", animation: "k_draw_49p23_60p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} points="86,330 154,312 222,300 290,304 358,270 426,252 494,230 562,208" fill="none" stroke="#19232c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    {" "}
                    <g fill="#fff" stroke="#19232c" strokeWidth="4">
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_50p0_53p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="86" cy="330" r="6" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_51p31_54p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="154" cy="312" r="6" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_52p62_55p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="222" cy="300" r="6" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_53p92_57p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="290" cy="304" r="6" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_55p23_58p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="358" cy="270" r="6" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_56p54_59p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="426" cy="252" r="6" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_57p85_60p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="494" cy="230" r="6" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_59p15_62p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="562" cy="208" r="6" />
                    </g>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_60p0_62p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="590" y="214" width="86" height="34" rx="17" fill="#057c67" />
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_60p77_63p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="633" y="236" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">
                      Bookings
                    </text>
                    {" "}
                    <g fontSize="12" fill="#4a5862" textAnchor="middle">
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_33p08_36p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="86" y="426">
                        W1
                      </text>
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_35p38_38p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="154" y="426">
                        W2
                      </text>
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_37p69_40p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="222" y="426">
                        W3
                      </text>
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_40p0_43p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="290" y="426">
                        W4
                      </text>
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_42p31_45p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="358" y="426">
                        W5
                      </text>
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_44p62_47p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="426" y="426">
                        W6
                      </text>
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_46p92_50p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="494" y="426">
                        W7
                      </text>
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_49p23_52p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="562" y="426">
                        W8
                      </text>
                    </g>
                    {" "}
                  </g>
                </g>
              </svg>
              {" "}
            </div>
            <div className="tile" style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 18px 40px rgba(1,66,59,.09)", gridColumn: "1", gridRow: "2", background: "#fff" }}>
              <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#01423b", borderRadius: "999px", padding: "8px 14px", fontSize: "13px", fontWeight: "600", position: "absolute", left: "22px", top: "22px", zIndex: "2", background: "#eef6f3", boxShadow: "none" }}>
                UI/UX Design
              </span>
              <svg className="hs " style={{ position: "absolute", left: "30px", top: "58px", width: "104%" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 520" fontFamily="Arial, Helvetica, sans-serif">
                {" "}
                <defs>
                  {" "}
                  <linearGradient id="u_g1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#22bd9a" />
                    <stop offset="1" stopColor="#047465" />
                  </linearGradient>
                  {" "}
                  <pattern id="u_dots" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.6" fill="#bcd9d1" />
                  </pattern>
                  {" "}
                  <marker id="u_ar" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
                    <path d="M1 1l7 4-7 4z" fill="#057c67" />
                  </marker>
                  {" "}
                </defs>
                <g className="a" style={{ animation: "k_frame 13s cubic-bezier(.3,.7,.2,1) infinite both" }}>
                  {" "}
                  <rect x="10" y="10" width="700" height="500" rx="28" fill="#eef6f3" />
                  {" "}
                  <rect x="10" y="10" width="700" height="500" rx="28" fill="url(#u_dots)" />
                  {" "}
                  <g className="scn">
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left top", animation: "k_grow_13p85_21p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="50" width="176" height="290" rx="18" fill="#fff" stroke="#bcd9d1" strokeWidth="2" strokeDasharray="7 6" />
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_20p0_23p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="70" width="60" height="12" rx="6" fill="#c9d8d4" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_20p92_24p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="104" width="140" height="64" rx="10" fill="none" stroke="#bcd9d1" strokeWidth="2" />
                    <path className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_21p85_25p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} d="M62 104l140 64M202 104L62 168" stroke="#bcd9d1" strokeWidth="2" />
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_22p77_26p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="188" width="140" height="10" rx="5" fill="#c9d8d4" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_23p69_27p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="208" width="110" height="10" rx="5" fill="#c9d8d4" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_24p62_28p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="236" width="64" height="26" rx="13" fill="none" stroke="#9fb9b2" strokeWidth="2" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_25p54_29p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="284" width="140" height="36" rx="8" fill="none" stroke="#bcd9d1" strokeWidth="2" />
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left top", animation: "k_grow_26p15_33p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="272" y="50" width="176" height="290" rx="18" fill="#fff" stroke="#9fcfc2" strokeWidth="2" />
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_32p31_36p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="290" y="70" width="60" height="12" rx="6" fill="#9fcfc2" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_33p23_37p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="290" y="104" width="140" height="64" rx="10" fill="#dff2ec" />
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_34p15_38p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="290" y="188" width="140" height="10" rx="5" fill="#9fcfc2" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_35p08_38p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="290" y="208" width="110" height="10" rx="5" fill="#9fcfc2" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_36p0_39p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="290" y="236" width="64" height="26" rx="13" fill="#057c67" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_36p92_40p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="290" y="284" width="140" height="36" rx="8" fill="#dff2ec" />
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left top", animation: "k_grow_38p46_46p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="500" y="50" width="176" height="290" rx="18" fill="#fff" stroke="#057c67" strokeWidth="2.5" />
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_44p62_48p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="518" y="70" width="60" height="12" rx="6" fill="#19232c" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_45p38_49p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="518" y="104" width="140" height="64" rx="12" fill="url(#u_g1)" />
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", "--o": ".2", animation: "k_fade_46p15_50p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} cx="624" cy="124" r="20" fill="#fff" opacity=".2" />
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_46p92_50p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="518" y="188" width="140" height="10" rx="5" fill="#19232c" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_47p69_51p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="518" y="208" width="110" height="10" rx="5" fill="#c9d8d4" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_48p46_52p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="518" y="236" width="64" height="26" rx="13" fill="#057c67" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_49p23_53p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="518" y="284" width="140" height="36" rx="10" fill="#eef6f3" />
                    {" "}
                    <path className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_35p38_39p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} d="M226 195H266" stroke="#057c67" strokeWidth="3" fill="none" markerEnd="url(#u_ar)" />
                    <path className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_50p77_53p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} d="M454 195H494" stroke="#057c67" strokeWidth="3" fill="none" markerEnd="url(#u_ar)" />
                    {" "}
                    <g fontSize="13" fontWeight="700" textAnchor="middle">
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_26p92_30p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="62" y="356" width="140" height="30" rx="15" fill="#fff" />
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_27p69_30p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="132" y="376" fill="#4a5862">
                        Wireframe
                      </text>
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_36p15_39p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="290" y="356" width="140" height="30" rx="15" fill="#fff" />
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_36p92_40p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="360" y="376" fill="#057c67">
                        Prototype
                      </text>
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_48p46_51p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="518" y="356" width="140" height="30" rx="15" fill="#057c67" />
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_49p23_52p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="588" y="376" fill="#fff">
                        UI design
                      </text>
                    </g>
                    {" "}
                    <g>
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_50p0_53p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="76" cy="446" r="22" fill="#22bd9a" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_51p92_55p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="128" cy="446" r="22" fill="#057c67" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_53p85_56p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="180" cy="446" r="22" fill="#01423b" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_55p77_58p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="232" cy="446" r="22" fill="#19232c" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_57p69_60p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="284" cy="446" r="22" fill="#dff2ec" stroke="#bcd9d1" strokeWidth="2" />
                    </g>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_58p46_61p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="520" y="414" width="140" height="64" rx="16" fill="#fff" />
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_59p23_62p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="552" y="458" fontSize="34" fontWeight="700" fill="#19232c">
                      Aa
                    </text>
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_60p0_63p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="606" y="432" width="38" height="8" rx="4" fill="#c9d8d4" />
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_60p77_63p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="606" y="448" width="28" height="8" rx="4" fill="#c9d8d4" />
                    {" "}
                    <g className="a" style={{ animation: "k_cur_76739 13.0s cubic-bezier(.45,0,.25,1) infinite both" }}>
                      <path d="M388 232l0 54 14-13 9 20 9-4-9-20 19-1z" fill="#19232c" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
                      {" "}
                      <rect x="404" y="286" width="62" height="24" rx="12" fill="#19232c" />
                      <text x="435" y="303" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">
                        You
                      </text>
                      {" "}
                    </g>
                  </g>
                </g>
              </svg>
              {" "}
            </div>
            <div className="tile" style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 18px 40px rgba(1,66,59,.09)", gridColumn: "3", gridRow: "2", background: "#bfe6da" }}>
              <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#fff", color: "#01423b", borderRadius: "999px", padding: "8px 14px", fontSize: "13px", fontWeight: "600", boxShadow: "0 6px 14px rgba(1,66,59,.12)", position: "absolute", left: "22px", top: "22px", zIndex: "2" }}>
                App Development
              </span>
              <svg className="hs phf" style={{ position: "absolute", left: "calc(50% - min(110px,50% - 24px))", top: "76px", width: "min(220px,calc(100% - 48px))" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 760" fontFamily="Arial, Helvetica, sans-serif">
                {" "}
                <defs>
                  {" "}
                  <linearGradient id="p_g1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#22bd9a" />
                    <stop offset="1" stopColor="#047465" />
                  </linearGradient>
                  {" "}
                </defs>
                <g className="a" style={{ animation: "k_frame 13s cubic-bezier(.3,.7,.2,1) infinite both" }}>
                  {" "}
                  <rect x="10" y="10" width="360" height="740" rx="58" fill="#19232c" />
                  {" "}
                  <rect x="24" y="24" width="332" height="712" rx="46" fill="#fff" />
                  {" "}
                  <rect x="140" y="38" width="100" height="26" rx="13" fill="#19232c" />
                  {" "}
                  <g className="scn">
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_13p85_16p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="46" y="112" fontSize="14" fill="#4a5862">
                      Good evening
                    </text>
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_16p15_19p23 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="46" y="142" fontSize="27" fontWeight="700" fill="#19232c">
                      Order again
                    </text>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_19p23_23p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="164" width="292" height="150" rx="26" fill="url(#p_g1)" />
                    {" "}
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", "--o": ".16", animation: "k_pop_23p08_26p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} cx="310" cy="190" r="56" fill="#fff" opacity=".16" />
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", "--o": ".85", animation: "k_up_24p62_27p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" } as React.CSSProperties} x="66" y="204" fontSize="14" fill="#fff" opacity=".85">
                      Your usual
                    </text>
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_26p92_30p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="66" y="238" fontSize="23" fontWeight="700" fill="#fff">
                      Ready in 15 min
                    </text>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_29p23_32p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="66" y="260" width="124" height="38" rx="19" fill="#fff" />
                    {" "}
                    <g className="a" style={{ animation: "k_out_52p31_54p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_30p0_33p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="128" y="285" fontSize="15" fontWeight="700" fill="#057c67" textAnchor="middle">
                        Reorder
                      </text>
                    </g>
                    <circle className="a" cx="128" cy="279" r="26" fill="#fff" fillOpacity=".45" stroke="#fff" strokeWidth="3" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_51p54_55p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                    <text className="a" x="128" y="285" fontSize="15" fontWeight="700" fill="#057c67" textAnchor="middle" style={{ animation: "k_fade_55p38_57p69 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      ✓ Ordered
                    </text>
                    <rect className="a" x="206" y="270" width="110" height="18" rx="9" fill="#fff" fillOpacity=".25" style={{ animation: "k_fade_56p15_58p46 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                    <rect className="a" x="206" y="270" width="110" height="18" rx="9" fill="#fff" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_56p92_61p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} />
                    {" "}
                    <g>
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_33p85_37p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="338" width="292" height="68" rx="20" fill="#eef6f3" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_34p46_37p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="56" y="348" width="48" height="48" rx="14" fill="#bfe6da" />
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_35p08_38p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="118" y="357" width="100" height="11" rx="5.5" fill="#19232c" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_35p69_39p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="118" y="377" width="70" height="9" rx="4.5" fill="#c9d8d4" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_36p31_39p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="272" y="359" width="52" height="28" rx="14" fill="#fff" />
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_38p46_41p92 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="418" width="292" height="68" rx="20" fill="#eef6f3" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_39p08_42p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="56" y="428" width="48" height="48" rx="14" fill="#22bd9a" />
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_39p69_43p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="118" y="437" width="110" height="11" rx="5.5" fill="#19232c" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_40p31_43p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="118" y="457" width="60" height="9" rx="4.5" fill="#c9d8d4" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_40p92_44p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="272" y="439" width="52" height="28" rx="14" fill="#fff" />
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_43p08_46p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="498" width="292" height="68" rx="20" fill="#eef6f3" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_43p69_47p15 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="56" y="508" width="48" height="48" rx="14" fill="#047465" />
                      {" "}
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_44p31_47p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="118" y="517" width="90" height="11" rx="5.5" fill="#19232c" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "k_x_44p92_48p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="118" y="537" width="76" height="9" rx="4.5" fill="#c9d8d4" />
                      <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_45p54_49p0 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="272" y="519" width="52" height="28" rx="14" fill="#fff" />
                      {" "}
                    </g>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_46p92_50p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="590" width="292" height="56" rx="28" fill="#057c67" />
                    {" "}
                    <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_fade_48p46_51p54 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="190" y="625" fontSize="18" fontWeight="700" fill="#fff" textAnchor="middle">
                      Place order
                    </text>
                    {" "}
                    <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_49p23_52p31 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} x="44" y="664" width="292" height="54" rx="27" fill="#eef6f3" />
                    {" "}
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_50p77_53p08 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="96" cy="691" r="11" fill="#057c67" />
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_51p54_53p85 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="160" cy="691" r="11" fill="#c9d8d4" />
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_52p31_54p62 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="224" cy="691" r="11" fill="#c9d8d4" />
                    <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_53p08_55p38 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }} cx="288" cy="691" r="11" fill="#c9d8d4" />
                    {" "}
                    <g className="a" style={{ animation: "k_down_57p69_60p77 13.0s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="44" y="76" width="292" height="46" rx="18" fill="#19232c" />
                      <circle cx="72" cy="99" r="11" fill="#22bd9a" />
                      <path d="M66.5 99l4 4 7-8" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <text x="92" y="104" fontSize="14" fontWeight="700" fill="#fff">
                        Order confirmed · 9:40 pm
                      </text>
                    </g>
                  </g>
                </g>
              </svg>
              {" "}
            </div>
          </div>
        </section>
        <div style={{ background: "#f3f9f7" }}>
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "84px" }}>
            <path d="M0 50C200 100 420 10 720 50S1240 90 1440 30V90H0Z" fill="#e3f3ee" />
          </svg>
        </div>
        <section style={{ background: "#e3f3ee", padding: "20px 0 70px" }}>
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "44px", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" }}>
              <h2 style={{ fontSize: "clamp(32px,3.6vw,58px)", fontWeight: "600", letterSpacing: "-.03em", lineHeight: "1.02" }}>
                Sound familiar?
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3b4852", maxWidth: "480px" }}>
                Five problems we hear from business owners all the time. Pick the one that sounds like you.
              </p>
            </div>
            <div style={{ maxWidth: "860px", width: "100%", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className="fr" style={{ display: "flex", flexDirection: "row", gap: "14px", alignItems: "flex-end", justifyContent: "flex-start" }}>
                {" "}
                <span className="fav" style={{ flex: "none", width: "50px", height: "50px", borderRadius: "999px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(5,124,103,.3)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                  </svg>
                </span>
                {" "}
                <div className="fb" style={{ maxWidth: "620px", minWidth: "0", background: "#fff", borderRadius: "26px 26px 26px 6px", padding: "22px 28px", boxShadow: "0 16px 36px rgba(1,66,59,.10)", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    AI Solutions
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600", lineHeight: "1.25", letterSpacing: "-.01em" }}>
                    Missing calls and messages while your hands are full?
                  </h3>
                  <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    Customers who reach voicemail rarely leave one. They call the next business on Google.
                  </p>
                </div>
              </div>
              <div className="fr" style={{ display: "flex", flexDirection: "row-reverse", gap: "14px", alignItems: "flex-end", justifyContent: "flex-start" }}>
                {" "}
                <span className="fav" style={{ flex: "none", width: "50px", height: "50px", borderRadius: "999px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(5,124,103,.3)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01" />
                  </svg>
                </span>
                {" "}
                <div className="fb" style={{ maxWidth: "620px", minWidth: "0", background: "#bfe6da", borderRadius: "26px 26px 6px 26px", padding: "22px 28px", boxShadow: "0 16px 36px rgba(1,66,59,.10)", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    Web Development
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600", lineHeight: "1.25", letterSpacing: "-.01em" }}>
                    A website that looks fine but brings in nothing?
                  </h3>
                  <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    Slow on phones, hard to find on Google, and no clear way to book or buy.
                  </p>
                </div>
              </div>
              <div className="fr" style={{ display: "flex", flexDirection: "row", gap: "14px", alignItems: "flex-end", justifyContent: "flex-start" }}>
                {" "}
                <span className="fav" style={{ flex: "none", width: "50px", height: "50px", borderRadius: "999px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(5,124,103,.3)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2" />
                  </svg>
                </span>
                {" "}
                <div className="fb" style={{ maxWidth: "620px", minWidth: "0", background: "#fff", borderRadius: "26px 26px 26px 6px", padding: "22px 28px", boxShadow: "0 16px 36px rgba(1,66,59,.10)", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    App Development
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600", lineHeight: "1.25", letterSpacing: "-.01em" }}>
                    {"An app idea that's been stuck for a year?"}
                  </h3>
                  <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    Confusing quotes, a developer who disappeared, or a version one that tried to do everything.
                  </p>
                </div>
              </div>
              <div className="fr" style={{ display: "flex", flexDirection: "row-reverse", gap: "14px", alignItems: "flex-end", justifyContent: "flex-start" }}>
                {" "}
                <span className="fav" style={{ flex: "none", width: "50px", height: "50px", borderRadius: "999px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(5,124,103,.3)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 3l14 7-6 2-2 6z" />
                  </svg>
                </span>
                {" "}
                <div className="fb" style={{ maxWidth: "620px", minWidth: "0", background: "#bfe6da", borderRadius: "26px 26px 6px 26px", padding: "22px 28px", boxShadow: "0 16px 36px rgba(1,66,59,.10)", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    UI/UX Design
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600", lineHeight: "1.25", letterSpacing: "-.01em" }}>
                    Customers getting lost on your site or app?
                  </h3>
                  <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    They call to ask how something works, or give up halfway through checkout.
                  </p>
                </div>
              </div>
              <div className="fr" style={{ display: "flex", flexDirection: "row", gap: "14px", alignItems: "flex-end", justifyContent: "flex-start" }}>
                {" "}
                <span className="fav" style={{ flex: "none", width: "50px", height: "50px", borderRadius: "999px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(5,124,103,.3)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
                  </svg>
                </span>
                {" "}
                <div className="fb" style={{ maxWidth: "620px", minWidth: "0", background: "#fff", borderRadius: "26px 26px 26px 6px", padding: "22px 28px", boxShadow: "0 16px 36px rgba(1,66,59,.10)", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    Digital Marketing
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600", lineHeight: "1.25", letterSpacing: "-.01em" }}>
                    Paying for marketing with no idea what you get back?
                  </h3>
                  <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    Reports full of clicks and impressions, and nothing about actual customers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div style={{ background: "#e3f3ee" }}>
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "84px" }}>
            <path d="M0 40C260 90 520 0 800 44S1240 80 1440 20V90H0Z" fill="#f3f9f7" />
          </svg>
        </div>
        <section id="services" style={{ maxWidth: "1920px", margin: "0 auto", padding: "30px var(--px) 40px" }}>
          <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em", maxWidth: "760px", lineHeight: "1.08", textWrap: "balance" }}>
            What we do, and what changes for your business
          </h2>
          <div className="aicard" style={{ position: "relative", marginTop: "150px", background: "#057c67", borderRadius: "44px", padding: "52px 56px", display: "flex", flexWrap: "wrap", gap: "30px", boxShadow: "0 44px 80px rgba(1,66,59,.28)" }}>
            <div className="aicirc" style={{ position: "absolute", inset: "0", borderRadius: "44px", overflow: "hidden", pointerEvents: "none" }}>
              <div style={{ position: "absolute", right: "30px", bottom: "-60px", width: "300px", height: "300px", borderRadius: "999px", background: "#22bd9a", opacity: ".35" }} />
            </div>
            <div className="aitx" style={{ flex: "1 1 460px", display: "flex", flexDirection: "column", gap: "16px", color: "#fff", position: "relative" }}>
              <p style={{ margin: "0", fontSize: "15px", fontStyle: "italic", color: "#bff0e2" }}>
                {"\"I'm with a customer and the phone rings. Again.\""}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
                <h3 style={{ fontSize: "clamp(27px,2.6vw,42px)", fontWeight: "600", letterSpacing: "-.02em" }}>
                  AI Solutions
                </h3>
                <span style={{ background: "#fff", color: "#01423b", fontSize: "12.5px", fontWeight: "700", padding: "6px 12px", borderRadius: "999px" }}>
                  Our specialty
                </span>
              </div>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.62", color: "#e3f6f1" }}>
                AI assistants that handle the routine work at your front desk, day and night. They answer calls and messages in a natural voice, follow the rules you set, and hand over to a person when it matters.
              </p>
              <ul className="aiul" style={{ margin: "6px 0 0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "auto", width: "fit-content", maxWidth: "100%", gap: "10px" }}>
                <li style={{ background: "rgba(255,255,255,.13)", borderRadius: "16px", padding: "12px 16px", fontSize: "14.5px", lineHeight: "1.5", color: "#e3f6f1" }}>
                  <strong style={{ color: "#fff" }}>
                    AI phone receptionist:
                  </strong>
                  {" answers every call, takes orders, books appointments, texts confirmations"}
                </li>
                <li style={{ background: "rgba(255,255,255,.13)", borderRadius: "16px", padding: "12px 16px", fontSize: "14.5px", lineHeight: "1.5", color: "#e3f6f1" }}>
                  <strong style={{ color: "#fff" }}>
                    AI chat assistant:
                  </strong>
                  {" answers on your website, Instagram, Facebook and WhatsApp from your own price list"}
                </li>
                <li style={{ background: "rgba(255,255,255,.13)", borderRadius: "16px", padding: "12px 16px", fontSize: "14.5px", lineHeight: "1.5", color: "#e3f6f1" }}>
                  <strong style={{ color: "#fff" }}>
                    Workflow automation:
                  </strong>
                  {" orders, invoices and follow-ups move between your apps on their own"}
                </li>
                <li style={{ background: "rgba(255,255,255,.13)", borderRadius: "16px", padding: "12px 16px", fontSize: "14.5px", lineHeight: "1.5", color: "#e3f6f1" }}>
                  <strong style={{ color: "#fff" }}>
                    AI inside your app:
                  </strong>
                  {" smart search, summaries and in-app assistants"}
                </li>
              </ul>
              <p style={{ margin: "6px 0 0", fontSize: "15.5px", lineHeight: "1.55", color: "#fff" }}>
                <strong>
                  What changes:
                </strong>
                {" Every call and message gets answered, and you stay with the customer in front of you."}
              </p>
              {" "}
              <Link className="pb pb-w aibtn" href="/ai-demos/" data-pw="1">
                <span className="pbt">
                  Explore AI Solutions
                </span>
              </Link>
              {" "}
            </div>
            <div className="aiimg" style={{ flex: "0 1 340px", position: "relative", minHeight: "540px" }}>
              <div className="aipos sh" style={{ position: "absolute", left: "50%", top: "-120px", transform: "translateX(-50%)", width: "330px" }}>
                <div className="aislide">
                  <div className="aip" role="img" aria-label="AI receptionist call screen">
                    <svg className="aisv" style={{ display: "block", width: "100%", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 760" fontFamily="Arial, Helvetica, sans-serif">
                      {" "}
                      <defs>
                        {" "}
                        <linearGradient id="k_g1" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0" stopColor="#22bd9a" />
                          <stop offset="1" stopColor="#047465" />
                        </linearGradient>
                        {" "}
                      </defs>
                      {" "}
                      <rect x="10" y="10" width="360" height="740" rx="58" fill="#19232c" />
                      {" "}
                      <rect x="24" y="24" width="332" height="712" rx="46" fill="#fff" />
                      {" "}
                      <rect x="140" y="38" width="100" height="26" rx="13" fill="#19232c" />
                      {" "}
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_13p85_16p92 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="190" y="104" fontSize="13" fill="#4a5862" textAnchor="middle">
                        Incoming call · 9:02 pm
                      </text>
                      {" "}
                      <g className="a" style={{ animation: "k_fade_17p69_20p77 6s cubic-bezier(.2,.8,.2,1) 1 both" }}>
                        <circle className="rg2" cx="190" cy="170" r="46" fill="none" stroke="#22bd9a" strokeWidth="3" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0s" }} />
                        <circle className="rg2" cx="190" cy="170" r="46" fill="none" stroke="#22bd9a" strokeWidth="3" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "1.2s" }} />
                      </g>
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_16p15_20p0 6s cubic-bezier(.2,.8,.2,1) 1 both" }} cx="190" cy="170" r="62" fill="#dff2ec" />
                      <circle className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_17p69_21p54 6s cubic-bezier(.2,.8,.2,1) 1 both" }} cx="190" cy="170" r="46" fill="url(#k_g1)" />
                      {" "}
                      <path className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_20p0_23p08 6s cubic-bezier(.2,.8,.2,1) 1 both" }} d="M163.2 145.2c-4 5 0 23 14 37s32 17 37 13l4-9-14-10-9 5c-6-3-12-9-15-15l5-9-9-14z" fill="#fff" />
                      {" "}
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_23p08_26p15 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="190" y="256" fontSize="21" fontWeight="700" fill="#19232c" textAnchor="middle">
                        Tailor shop (demo)
                      </text>
                      {" "}
                      <text className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_up_25p38_28p46 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="190" y="280" fontSize="13.5" fontWeight="700" fill="#057c67" textAnchor="middle">
                        AI receptionist is answering
                      </text>
                      {" "}
                      <g fill="#22bd9a">
                        {" "}
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.00s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_27p69_31p54 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="96" y="304" width="7" height="18" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.55s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_28p08_31p92 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="112" y="298" width="7" height="30" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.44s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_28p46_32p31 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="128" y="292" width="7" height="42" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.33s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_28p85_32p69 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="144" y="300" width="7" height="26" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.66s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_29p23_33p08 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="160" y="290" width="7" height="46" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.55s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_29p62_33p46 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="176" y="297" width="7" height="32" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.11s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_30p0_33p85 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="192" y="288" width="7" height="50" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.33s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_30p38_34p23 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="208" y="296" width="7" height="34" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.11s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_30p77_34p62 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="224" y="292" width="7" height="42" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.22s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_31p15_35p0 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="240" y="301" width="7" height="24" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.33s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_31p54_35p38 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="256" y="305" width="7" height="16" rx="3.5" />
                        </g>
                        <g className="wvb" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: "0.44s" }}>
                          <rect className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "k_y_31p92_35p77 6s cubic-bezier(.2,.8,.2,1) 1 both" }} x="272" y="309" width="7" height="8" rx="3.5" />
                        </g>
                        {" "}
                      </g>
                      {" "}
                      <defs>
                        <clipPath id="cc_vp">
                          <rect x="24" y="346" width="332" height="258" />
                        </clipPath>
                        <linearGradient id="cc_fd" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#fff" />
                          <stop offset=".28" stopColor="#fff" />
                          <stop offset="1" stopColor="#fff" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <g clipPath="url(#cc_vp)">
                        <g className="cs">
                          <g className="cm" data-b="438" data-t="402">
                            <g className="ty">
                              <rect x="44" y="362" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="382" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="382" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="382" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="362" width="257" height="76" rx="22" fill="#eef6f3" />
                              <text x="62" y="393" fontSize="14.5" fill="#19232c">
                                I need a suit jacket taken in before
                              </text>
                              <text x="62" y="415" fontSize="14.5" fill="#19232c">
                                the 21st.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="528" data-t="492">
                            <g className="ty">
                              <rect x="270" y="452" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="472" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="472" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="472" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="78" y="452" width="258" height="76" rx="22" fill="#057c67" />
                              <text x="96" y="483" fontSize="14.5" fill="#fff">
                                Happy to help. What day works for
                              </text>
                              <text x="96" y="505" fontSize="14.5" fill="#fff">
                                a fitting this week?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="588" data-t="582">
                            <g className="ty">
                              <rect x="44" y="542" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="562" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="562" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="562" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="542" width="170" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="571" fontSize="14.5" fill="#19232c">
                                Thursday after 4pm?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="678" data-t="642">
                            <g className="ty">
                              <rect x="270" y="602" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="622" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="622" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="622" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="108" y="602" width="228" height="76" rx="22" fill="#057c67" />
                              <text x="126" y="633" fontSize="14.5" fill="#fff">
                                Thursday 4:30 is open. Shall I
                              </text>
                              <text x="126" y="655" fontSize="14.5" fill="#fff">
                                book it?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="738" data-t="732">
                            <g className="ty">
                              <rect x="44" y="692" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="712" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="712" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="712" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="692" width="110" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="721" fontSize="14.5" fill="#19232c">
                                Yes please.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="798" data-t="792">
                            <g className="ty">
                              <rect x="270" y="752" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="772" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="772" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="772" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="94" y="752" width="242" height="46" rx="22" fill="#057c67" />
                              <text x="112" y="781" fontSize="14.5" fill="#fff">
                                Booked. What name is it under?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="858" data-t="852">
                            <g className="ty">
                              <rect x="44" y="812" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="832" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="832" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="832" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="812" width="120" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="841" fontSize="14.5" fill="#19232c">
                                Maria Lopez.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="948" data-t="912">
                            <g className="ty">
                              <rect x="270" y="872" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="892" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="892" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="892" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="102" y="872" width="234" height="76" rx="22" fill="#057c67" />
                              <text x="120" y="903" fontSize="14.5" fill="#fff">
                                Thanks Maria. Anything else to
                              </text>
                              <text x="120" y="925" fontSize="14.5" fill="#fff">
                                alter?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1008" data-t="1002">
                            <g className="ty">
                              <rect x="44" y="962" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="982" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="982" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="982" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="962" width="208" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="991" fontSize="14.5" fill="#19232c">
                                Hem a pair of trousers too.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1098" data-t="1062">
                            <g className="ty">
                              <rect x="270" y="1022" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="1042" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="1042" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="1042" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="108" y="1022" width="228" height="76" rx="22" fill="#057c67" />
                              <text x="126" y="1053" fontSize="14.5" fill="#fff">
                                Added. Both will be ready in 5
                              </text>
                              <text x="126" y="1075" fontSize="14.5" fill="#fff">
                                days.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1158" data-t="1152">
                            <g className="ty">
                              <rect x="44" y="1112" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="1132" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="1132" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="1132" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="1112" width="161" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="1141" fontSize="14.5" fill="#19232c">
                                Do you take cards?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1218" data-t="1212">
                            <g className="ty">
                              <rect x="270" y="1172" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="1192" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="1192" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="1192" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="128" y="1172" width="208" height="46" rx="22" fill="#057c67" />
                              <text x="146" y="1201" fontSize="14.5" fill="#fff">
                                Yes, cards and mobile pay.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1278" data-t="1272">
                            <g className="ty">
                              <rect x="44" y="1232" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="1252" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="1252" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="1252" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="1232" width="178" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="1261" fontSize="14.5" fill="#19232c">
                                Can I drop it off early?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1338" data-t="1332">
                            <g className="ty">
                              <rect x="270" y="1292" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="1312" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="1312" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="1312" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="132" y="1292" width="204" height="46" rx="22" fill="#057c67" />
                              <text x="150" y="1321" fontSize="14.5" fill="#fff">
                                Any time after 9am is fine.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1398" data-t="1392">
                            <g className="ty">
                              <rect x="44" y="1352" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="1372" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="1372" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="1372" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="1352" width="192" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="1381" fontSize="14.5" fill="#19232c">
                                Is there parking nearby?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1458" data-t="1452">
                            <g className="ty">
                              <rect x="270" y="1412" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="1432" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="1432" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="1432" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="115" y="1412" width="221" height="46" rx="22" fill="#057c67" />
                              <text x="133" y="1441" fontSize="14.5" fill="#fff">
                                Yes, free parking at the door.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1518" data-t="1512">
                            <g className="ty">
                              <rect x="44" y="1472" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="1492" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="1492" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="1492" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="1472" width="220" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="1501" fontSize="14.5" fill="#19232c">
                                Can you text me the details?
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1578" data-t="1572">
                            <g className="ty">
                              <rect x="270" y="1532" width="66" height="40" rx="20" fill="#057c67" />
                              <circle className="dt" cx="292" cy="1552" r="3.6" fill="#fff" />
                              <circle className="dt" cx="303" cy="1552" r="3.6" fill="#fff" />
                              <circle className="dt" cx="314" cy="1552" r="3.6" fill="#fff" />
                            </g>
                            <g className="bb">
                              <rect x="177" y="1532" width="159" height="46" rx="22" fill="#057c67" />
                              <text x="195" y="1561" fontSize="14.5" fill="#fff">
                                Sending them now.
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1638" data-t="1632">
                            <g className="ty">
                              <rect x="44" y="1592" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="1612" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="1612" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="1612" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="1592" width="157" height="46" rx="22" fill="#eef6f3" />
                              <text x="62" y="1621" fontSize="14.5" fill="#19232c">
                                Perfect, thank you!
                              </text>
                            </g>
                          </g>
                          <g className="cm" data-b="1688" data-t="1692">
                            <g className="ty">
                              <rect x="44" y="1652" width="66" height="40" rx="20" fill="#eef6f3" />
                              <circle className="dt" cx="66" cy="1672" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="77" cy="1672" r="3.6" fill="#057c67" />
                              <circle className="dt" cx="88" cy="1672" r="3.6" fill="#057c67" />
                            </g>
                            <g className="bb">
                              <rect x="44" y="1652" width="216" height="36" rx="18" fill="#dff2ec" />
                              <circle cx="66" cy="1670" r="9" fill="#057c67" />
                              <path d="M61.5 1670l3.2 3.2 5.5-6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                              <text x="82" y="1675" fontSize="13" fontWeight="700" fill="#01423b">
                                Confirmation texted
                              </text>
                            </g>
                          </g>
                        </g>
                      </g>
                      <rect x="24" y="341" width="332" height="50" fill="url(#cc_fd)" />
                      {" "}
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_13p08_16p15 6s cubic-bezier(.2,.8,.2,1) 1 both" }}>
                        <rect x="44" y="620" width="76" height="68" rx="22" fill="#eef6f3" />
                        <g transform="translate(82 646)" stroke="#19232c" strokeWidth="2.6" fill="none" strokeLinecap="round">
                          <rect x="-5" y="-12" width="10" height="17" rx="5" />
                          <path d="M-9.5 -1a9.5 9.5 0 0 0 19 0M0 8.5v4" />
                        </g>
                        <text x="82" y="676" fontSize="11.5" fontWeight="700" fill="#4a5862" textAnchor="middle">
                          Mute
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_13p85_16p92 6s cubic-bezier(.2,.8,.2,1) 1 both" }}>
                        <rect x="132" y="620" width="76" height="68" rx="22" fill="#eef6f3" />
                        <g transform="translate(170 646)" fill="#19232c">
                          <circle cx="-8" cy="-8" r="2.5" />
                          <circle cx="0" cy="-8" r="2.5" />
                          <circle cx="8" cy="-8" r="2.5" />
                          <circle cx="-8" cy="0" r="2.5" />
                          <circle cx="0" cy="0" r="2.5" />
                          <circle cx="8" cy="0" r="2.5" />
                          <circle cx="-8" cy="8" r="2.5" />
                          <circle cx="0" cy="8" r="2.5" />
                          <circle cx="8" cy="8" r="2.5" />
                        </g>
                        <text x="170" y="676" fontSize="11.5" fontWeight="700" fill="#4a5862" textAnchor="middle">
                          Keypad
                        </text>
                      </g>
                      <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "k_pop_14p62_17p69 6s cubic-bezier(.2,.8,.2,1) 1 both" }}>
                        <rect x="220" y="620" width="116" height="68" rx="34" fill="#19232c" />
                        <g transform="translate(262 654) rotate(135) scale(.4) translate(-190 -170)">
                          <path d="M163.2 145.2c-4 5 0 23 14 37s32 17 37 13l4-9-14-10-9 5c-6-3-12-9-15-15l5-9-9-14z" fill="#fff" />
                        </g>
                        <text x="295" y="659" fontSize="15" fontWeight="700" fill="#fff" textAnchor="middle">
                          End
                        </text>
                      </g>
                      {" "}
                    </svg>
                    {" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ position: "relative", marginTop: "70px" }}>
            <div className="dash" style={{ position: "absolute", left: "50%", top: "40px", bottom: "40px", borderLeft: "2px dashed #bcd9d1" }} />
            <div className="srow" style={{ position: "relative", display: "flex", flexWrap: "wrap", flexDirection: "row-reverse", gap: "90px", alignItems: "center", padding: "50px 0" }}>
              <div className="simg" style={{ flex: "1 1 440px", position: "relative", display: "flex", justifyContent: "center", alignItems: "center", minHeight: "420px" }}>
                <div className="scirc" style={{ position: "absolute", width: "400px", height: "400px", borderRadius: "999px", background: "#dff2ec" }} />
                {" "}
                <img className="sh" src="/assets/28b9e411623045fca10f17da6c98a801.svg" alt="Web Development illustration" style={{ position: "relative", width: "100%", maxHeight: "500px", objectFit: "contain" }} />
                {" "}
              </div>
              <div className="stx" style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <p style={{ margin: "0", fontSize: "15px", fontStyle: "italic", color: "#057c67" }}>
                  {"\"We have a website. It just doesn't do anything.\""}
                </p>
                <h3 style={{ fontSize: "clamp(26px,2.4vw,40px)", fontWeight: "600", letterSpacing: "-.02em" }}>
                  Web Development
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.62", color: "#4a5862" }}>
                  Fast, mobile-first websites built around one goal: calls, bookings or sales. We build on WordPress, Shopify, Webflow or custom code, depending on how much you want to edit yourself.
                </p>
                <ul style={{ margin: "4px 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Business websites
                      </strong>
                      {" with clear service pages and one-tap booking"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Online stores
                      </strong>
                      {" on Shopify or WooCommerce, with payments, shipping and inventory"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Web apps:
                      </strong>
                      {" customer portals, dashboards and booking systems"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Redesigns
                      </strong>
                      {" that keep your Google rankings, with every old URL redirected"}
                    </span>
                  </li>
                </ul>
                <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", background: "#fff", borderRadius: "18px", padding: "16px 18px", boxShadow: "0 12px 28px rgba(1,66,59,.10)" }}>
                  <strong style={{ color: "#057c67" }}>
                    What changes:
                  </strong>
                  {" Visitors understand what you do in five seconds and can call, book or buy in one tap."}
                </p>
                {" "}
                <Link className="pb pb-g sbtn" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Explore Web Development
                  </span>
                </Link>
                {" "}
              </div>
            </div>
            <div className="srow" style={{ position: "relative", display: "flex", flexWrap: "wrap", flexDirection: "row", gap: "90px", alignItems: "center", padding: "50px 0" }}>
              <div className="simg" style={{ flex: "1 1 440px", position: "relative", display: "flex", justifyContent: "center", alignItems: "center", minHeight: "420px" }}>
                <div className="scirc" style={{ position: "absolute", width: "400px", height: "400px", borderRadius: "999px", background: "#dff2ec" }} />
                {" "}
                <img className="sh" src="/assets/2be9b358e247c90a06f78d02a1714c6e.svg" alt="App Development illustration" style={{ position: "relative", width: "100%", maxHeight: "500px", objectFit: "contain" }} />
                {" "}
              </div>
              <div className="stx" style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <p style={{ margin: "0", fontSize: "15px", fontStyle: "italic", color: "#057c67" }}>
                  {"\"Customers keep asking if we have an app.\""}
                </p>
                <h3 style={{ fontSize: "clamp(26px,2.4vw,40px)", fontWeight: "600", letterSpacing: "-.02em" }}>
                  App Development
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.62", color: "#4a5862" }}>
                  iOS and Android apps for your customers or your team. We start with the one or two things users need most, launch fast, and grow the app from how people actually use it.
                </p>
                <ul style={{ margin: "4px 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Customer apps
                      </strong>
                      {" for ordering, booking, loyalty and memberships"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Startup MVPs:
                      </strong>
                      {" a working first version in weeks, not a year"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Internal apps
                      </strong>
                      {" for field teams, inventory, deliveries and scheduling"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Cross-platform or native:
                      </strong>
                      {" Flutter and React Native, or Swift and Kotlin, whichever fits the app"}
                    </span>
                  </li>
                </ul>
                <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", background: "#fff", borderRadius: "18px", padding: "16px 18px", boxShadow: "0 12px 28px rgba(1,66,59,.10)" }}>
                  <strong style={{ color: "#057c67" }}>
                    What changes:
                  </strong>
                  {" Regulars order, book and pay on their own, and your team stops running on paper."}
                </p>
                {" "}
                <Link className="pb pb-g sbtn" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Explore App Development
                  </span>
                </Link>
                {" "}
              </div>
            </div>
            <div className="srow" style={{ position: "relative", display: "flex", flexWrap: "wrap", flexDirection: "row-reverse", gap: "90px", alignItems: "center", padding: "50px 0" }}>
              <div className="simg" style={{ flex: "1 1 440px", position: "relative", display: "flex", justifyContent: "center", alignItems: "center", minHeight: "420px" }}>
                <div className="scirc" style={{ position: "absolute", width: "400px", height: "400px", borderRadius: "999px", background: "#dff2ec" }} />
                {" "}
                <img className="sh" src="/assets/b6276f0b818310e96ee98db2bf8ee370.svg" alt="UI/UX Design illustration" style={{ position: "relative", width: "100%", maxHeight: "500px", objectFit: "contain" }} />
                {" "}
              </div>
              <div className="stx" style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <p style={{ margin: "0", fontSize: "15px", fontStyle: "italic", color: "#057c67" }}>
                  {"\"People call us to ask how to use our own website.\""}
                </p>
                <h3 style={{ fontSize: "clamp(26px,2.4vw,40px)", fontWeight: "600", letterSpacing: "-.02em" }}>
                  UI/UX Design
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.62", color: "#4a5862" }}>
                  Screens people understand the first time they see them. We study how your customers behave, then design around it: websites, web apps, mobile apps, and even the conversations your AI assistant has.
                </p>
                <ul style={{ margin: "4px 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        UX audits
                      </strong>
                      {" that show where people get stuck and what to fix first"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Wireframes and clickable prototypes
                      </strong>
                      {" you can test before any code is written"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        UI design in Figma,
                      </strong>
                      {" including the loading and error states most designers skip"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Design systems
                      </strong>
                      {" that keep every new screen consistent"}
                    </span>
                  </li>
                </ul>
                <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", background: "#fff", borderRadius: "18px", padding: "16px 18px", boxShadow: "0 12px 28px rgba(1,66,59,.10)" }}>
                  <strong style={{ color: "#057c67" }}>
                    What changes:
                  </strong>
                  {" Fewer \"how do I...?\" calls, and more people finishing checkout and sign-up."}
                </p>
                {" "}
                <Link className="pb pb-g sbtn" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Explore UI/UX Design
                  </span>
                </Link>
                {" "}
              </div>
            </div>
            <div className="srow" style={{ position: "relative", display: "flex", flexWrap: "wrap", flexDirection: "row", gap: "90px", alignItems: "center", padding: "50px 0" }}>
              <div className="simg" style={{ flex: "1 1 440px", position: "relative", display: "flex", justifyContent: "center", alignItems: "center", minHeight: "420px" }}>
                <div className="scirc" style={{ position: "absolute", width: "400px", height: "400px", borderRadius: "999px", background: "#dff2ec" }} />
                {" "}
                <img className="sh" src="/assets/6d1742483657809b1400f1c740dfe463.svg" alt="Digital Marketing illustration" style={{ position: "relative", width: "100%", maxHeight: "500px", objectFit: "contain" }} />
                {" "}
              </div>
              <div className="stx" style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <p style={{ margin: "0", fontSize: "15px", fontStyle: "italic", color: "#057c67" }}>
                  {"\"We spend on marketing every month, and I couldn't tell you what we get back.\""}
                </p>
                <h3 style={{ fontSize: "clamp(26px,2.4vw,40px)", fontWeight: "600", letterSpacing: "-.02em" }}>
                  Digital Marketing
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.62", color: "#4a5862" }}>
                  {"SEO, ads and social campaigns, reported in calls, bookings and sales. We also make sure your business shows up when people ask ChatGPT, Perplexity or Google's AI for a recommendation."}
                </p>
                <ul style={{ margin: "4px 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        SEO and local SEO,
                      </strong>
                      {" including your Google Business Profile and reviews"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        AI search optimization,
                      </strong>
                      {" so AI tools can find and recommend you"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        Google Ads and social ads,
                      </strong>
                      {" each sent to a page built for that ad"}
                    </span>
                  </li>
                  <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                    <span style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#057c67" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6.5l2.5 2.5L10 3" />
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: "#19232c" }}>
                        A one-page monthly report:
                      </strong>
                      {" calls, bookings and cost per lead"}
                    </span>
                  </li>
                </ul>
                <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55", background: "#fff", borderRadius: "18px", padding: "16px 18px", boxShadow: "0 12px 28px rgba(1,66,59,.10)" }}>
                  <strong style={{ color: "#057c67" }}>
                    What changes:
                  </strong>
                  {" You know what each new customer costs, and with our AI receptionist on the line, no paid lead lands in voicemail."}
                </p>
                {" "}
                <Link className="pb pb-g sbtn" href="/contact/" data-pw="1">
                  <span className="pbt">
                    Explore Digital Marketing
                  </span>
                </Link>
                {" "}
              </div>
            </div>
          </div>
        </section>
        <div style={{ background: "#f3f9f7" }}>
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "84px" }}>
            <path d="M0 30C240 90 500 0 760 46S1220 90 1440 36V90H0Z" fill="#e3f3ee" />
          </svg>
        </div>
        <section id="live" style={{ background: "#e3f3ee", padding: "20px 0 80px" }}>
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "48px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 60px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
                <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em", lineHeight: "1.08" }}>
                  {"Don't take our word for it. Call it."}
                </h2>
                <p style={{ margin: "0", fontSize: "17.5px", lineHeight: "1.62", color: "#3b4852" }}>
                  {"We built four demo businesses so you can test our AI before you talk to us. The businesses are made up. The AI is exactly what we'd set up for you."}
                </p>
              </div>
              {" "}
              <Link className="pb pb-g" href="/ai-demos/" style={{ whiteSpace: "nowrap" }} data-pw="1">
                <span className="pbt">
                  See all four demos
                </span>
              </Link>
              {" "}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(260px,100%),1fr))", gap: "28px", alignItems: "stretch" }}>
              <div style={{ background: "#fff", borderRadius: "32px", padding: "14px", boxShadow: "0 24px 48px rgba(1,66,59,.14)", display: "flex", flexDirection: "column", gap: "14px" }}>
                {" "}
                <img src="/assets/ed4b5391ee506127e230f4bcbb6b7170.svg" alt="Tailor shop demo" style={{ width: "100%", aspectRatio: "13 / 10", objectFit: "cover", borderRadius: "22px", display: "block" }} />
                {" "}
                <div style={{ padding: "2px 12px 14px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    Line 1
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600" }}>
                    Tailor shop
                  </h3>
                  <p style={{ margin: "0 0 8px", fontSize: "14.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    {"Call and say \"I need a suit jacket taken in before the 21st.\""}
                  </p>
                  {" "}
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", alignSelf: "flex-start", marginTop: "auto", background: "#057c67", color: "#fff", borderRadius: "999px", padding: "10px 16px", fontSize: "14px", fontWeight: "600" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                    </svg>
                    [Demo Line 1]
                  </span>
                  {" "}
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: "32px", padding: "14px", boxShadow: "0 24px 48px rgba(1,66,59,.14)", display: "flex", flexDirection: "column", gap: "14px" }}>
                {" "}
                <img src="/assets/87f70816934fe5250fcd4bedcce38039.svg" alt="Restaurant demo" style={{ width: "100%", aspectRatio: "13 / 10", objectFit: "cover", borderRadius: "22px", display: "block" }} />
                {" "}
                <div style={{ padding: "2px 12px 14px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    Line 2
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600" }}>
                    Restaurant
                  </h3>
                  <p style={{ margin: "0 0 8px", fontSize: "14.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    Call in a takeout order, then change your mind halfway.
                  </p>
                  {" "}
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", alignSelf: "flex-start", marginTop: "auto", background: "#057c67", color: "#fff", borderRadius: "999px", padding: "10px 16px", fontSize: "14px", fontWeight: "600" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                    </svg>
                    [Demo Line 2]
                  </span>
                  {" "}
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: "32px", padding: "14px", boxShadow: "0 24px 48px rgba(1,66,59,.14)", display: "flex", flexDirection: "column", gap: "14px" }}>
                {" "}
                <img src="/assets/143775a9ff9550f4b8eb7de1cdc63c35.svg" alt="Salon demo" style={{ width: "100%", aspectRatio: "13 / 10", objectFit: "cover", borderRadius: "22px", display: "block" }} />
                {" "}
                <div style={{ padding: "2px 12px 14px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    Chat 3
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600" }}>
                    Salon
                  </h3>
                  <p style={{ margin: "0 0 8px", fontSize: "14.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    Open the chat and book a balayage for Saturday.
                  </p>
                  {" "}
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", alignSelf: "flex-start", marginTop: "auto", background: "#057c67", color: "#fff", borderRadius: "999px", padding: "10px 16px", fontSize: "14px", fontWeight: "600" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                    </svg>
                    [Demo URL 3]
                  </span>
                  {" "}
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: "32px", padding: "14px", boxShadow: "0 24px 48px rgba(1,66,59,.14)", display: "flex", flexDirection: "column", gap: "14px" }}>
                {" "}
                <img src="/assets/858676dcfebd38cb11f3fc1de84b4fa8.svg" alt="Plumbing and HVAC demo" style={{ width: "100%", aspectRatio: "13 / 10", objectFit: "cover", borderRadius: "22px", display: "block" }} />
                {" "}
                <div style={{ padding: "2px 12px 14px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#057c67" }}>
                    Line 4
                  </span>
                  {" "}
                  <h3 style={{ fontSize: "23px", fontWeight: "600" }}>
                    Plumbing and HVAC
                  </h3>
                  <p style={{ margin: "0 0 8px", fontSize: "14.5px", lineHeight: "1.55", color: "#4a5862" }}>
                    Call at midnight and say your water heater is leaking.
                  </p>
                  {" "}
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", alignSelf: "flex-start", marginTop: "auto", background: "#057c67", color: "#fff", borderRadius: "999px", padding: "10px 16px", fontSize: "14px", fontWeight: "600" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                    </svg>
                    [Demo Line 4]
                  </span>
                  {" "}
                </div>
              </div>
            </div>
          </div>
        </section>
        <div style={{ background: "#e3f3ee" }}>
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "84px" }}>
            <path d="M0 50C220 0 480 90 760 44S1230 10 1440 56V90H0Z" fill="#f3f9f7" />
          </svg>
        </div>
        <section id="work" style={{ position: "relative", maxWidth: "1920px", margin: "0 auto", padding: "30px var(--px) 90px", display: "flex", flexDirection: "column", gap: "50px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "16px" }}>
            <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em" }}>
              Recent work
            </h2>
            <Link className="pb pb-g" href="/work/" style={{ whiteSpace: "nowrap" }} data-pw="1">
              <span className="pbt">
                See all our work
              </span>
            </Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "30px", alignItems: "flex-start" }}>
            <div className="wk" style={{ flex: "1 1 320px", marginTop: "40px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ background: "#fff", borderRadius: "24px", overflow: "hidden", boxShadow: "0 28px 56px rgba(1,66,59,.16)" }}>
                <div style={{ height: "40px", background: "#eef6f3", display: "flex", alignItems: "center", gap: "7px", padding: "0 18px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                </div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "16 / 11", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center", color: "#057c67", fontSize: "14px", fontWeight: "600" }}>
                  [Screenshot]
                </div>
              </div>
              <p style={{ margin: "0", fontSize: "13px", color: "#057c67", fontWeight: "700" }}>
                {"[Business type, e.g. \"Restaurant in Texas\"] · [Service]"}
              </p>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                [One line on what we built] · [One real, provable result]
              </p>
            </div>
            <div className="wk" style={{ flex: "1 1 320px", marginTop: "0px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ background: "#fff", borderRadius: "24px", overflow: "hidden", boxShadow: "0 28px 56px rgba(1,66,59,.16)" }}>
                <div style={{ height: "40px", background: "#eef6f3", display: "flex", alignItems: "center", gap: "7px", padding: "0 18px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                </div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "16 / 11", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center", color: "#057c67", fontSize: "14px", fontWeight: "600" }}>
                  [Screenshot]
                </div>
              </div>
              <p style={{ margin: "0", fontSize: "13px", color: "#057c67", fontWeight: "700" }}>
                {"[Business type, e.g. \"Restaurant in Texas\"] · [Service]"}
              </p>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                [One line on what we built] · [One real, provable result]
              </p>
            </div>
            <div className="wk" style={{ flex: "1 1 320px", marginTop: "40px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ background: "#fff", borderRadius: "24px", overflow: "hidden", boxShadow: "0 28px 56px rgba(1,66,59,.16)" }}>
                <div style={{ height: "40px", background: "#eef6f3", display: "flex", alignItems: "center", gap: "7px", padding: "0 18px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: "#cfe0db" }} />
                </div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "16 / 11", background: "#dff2ec", display: "flex", alignItems: "center", justifyContent: "center", color: "#057c67", fontSize: "14px", fontWeight: "600" }}>
                  [Screenshot]
                </div>
              </div>
              <p style={{ margin: "0", fontSize: "13px", color: "#057c67", fontWeight: "700" }}>
                {"[Business type, e.g. \"Restaurant in Texas\"] · [Service]"}
              </p>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#4a5862" }}>
                [One line on what we built] · [One real, provable result]
              </p>
            </div>
          </div>
        </section>
        <section className="proof rvsec" style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px) 100px", display: "flex", flexWrap: "wrap", gap: "70px", alignItems: "center" }}>
          <div className="rvleft" style={{ flex: "1 1 500px", display: "flex", flexDirection: "column", gap: "36px" }}>
            <div className="rvcard" style={{ position: "relative", minHeight: "380px" }}>
              <div className="rvbk1" style={{ position: "absolute", inset: "20px -10px -10px 20px", background: "#bfe6da", borderRadius: "40px", transform: "rotate(-4deg)" }} />
              <div className="rvbk2" style={{ position: "absolute", inset: "10px 10px 0 -14px", background: "#dff2ec", borderRadius: "40px", transform: "rotate(3deg)" }} />
              <figure className="pfig rvfig" style={{ position: "relative", margin: "0", background: "#fff", borderRadius: "40px", padding: "56px 48px 44px", boxShadow: "0 34px 64px rgba(1,66,59,.18)" }}>
                {" "}
                <span className="rvq" style={{ position: "absolute", top: "-18px", left: "40px", fontFamily: "'Outfit',sans-serif", fontSize: "clamp(70px,7vw,120px)", lineHeight: "1", color: "#22bd9a" }}>
                  “
                </span>
                {" "}
                <div className="rvstage">
                  <div className="rvs on">
                    <span className="rvtag">
                      Web Development
                    </span>
                    <span className="rvst">
                      <i style={{ "--d": "0.0s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.09s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.18s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.27s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.36s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                    </span>
                    <blockquote>
                      Our new website went live in three weeks and the phone started ringing that same month. They explained everything in plain English, no jargon.
                    </blockquote>
                    <div className="rvwho">
                      <span className="rvav" style={{ background: "#22bd9a" }}>
                        MP
                      </span>
                      <div>
                        <b>
                          Maria Lopez
                        </b>
                        <small>
                          Lopez Family Dental · Austin, TX
                        </small>
                      </div>
                    </div>
                  </div>
                  <div className="rvs">
                    <span className="rvtag">
                      AI Solutions
                    </span>
                    <span className="rvst">
                      <i style={{ "--d": "0.0s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.09s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.18s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.27s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.36s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                    </span>
                    <blockquote>
                      The AI phone assistant picks up after hours and books the job. We got 14 extra bookings in the first month without hiring anyone.
                    </blockquote>
                    <div className="rvwho">
                      <span className="rvav" style={{ background: "#057c67" }}>
                        JC
                      </span>
                      <div>
                        <b>
                          James Carter
                        </b>
                        <small>
                          {"Carter Plumbing & Heating · Columbus, OH"}
                        </small>
                      </div>
                    </div>
                  </div>
                  <div className="rvs">
                    <span className="rvtag">
                      App Development
                    </span>
                    <span className="rvst">
                      <i style={{ "--d": "0.0s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.09s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.18s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.27s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.36s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                    </span>
                    <blockquote>
                      Members book classes from our new app now. Front-desk calls dropped by half and the team finally has time to teach.
                    </blockquote>
                    <div className="rvwho">
                      <span className="rvav" style={{ background: "#19232c" }}>
                        PS
                      </span>
                      <div>
                        <b>
                          Priya Shah
                        </b>
                        <small>
                          Bloom Yoga Studio · Raleigh, NC
                        </small>
                      </div>
                    </div>
                  </div>
                  <div className="rvs">
                    <span className="rvtag">
                      Digital Marketing
                    </span>
                    <span className="rvst">
                      <i style={{ "--d": "0.0s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.09s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.18s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.27s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.36s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                    </span>
                    <blockquote>
                      One page a month: calls, bookings, cost per lead. For the first time I know exactly what my ad money does.
                    </blockquote>
                    <div className="rvwho">
                      <span className="rvav" style={{ background: "#01423b" }}>
                        DB
                      </span>
                      <div>
                        <b>
                          Daniel Brooks
                        </b>
                        <small>
                          Brooks Law Group · Denver, CO
                        </small>
                      </div>
                    </div>
                  </div>
                  <div className="rvs">
                    <span className="rvtag">
                      UI/UX Design
                    </span>
                    <span className="rvst">
                      <i style={{ "--d": "0.0s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.09s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.18s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.27s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                      <i style={{ "--d": "0.36s" } as React.CSSProperties}>
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                        </svg>
                      </i>
                    </span>
                    <blockquote>
                      They redesigned our online ordering and checkout. Orders went up and nobody calls to ask how it works anymore.
                    </blockquote>
                    <div className="rvwho">
                      <span className="rvav" style={{ background: "#22bd9a" }}>
                        SR
                      </span>
                      <div>
                        <b>
                          Sofia Reyes
                        </b>
                        <small>
                          Reyes Taqueria · San Antonio, TX
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rvctl">
                  <button type="button" className="rvarr" data-d="-1" aria-label="Previous review">
                    ←
                  </button>
                  <span className="rvdots" />
                  <button type="button" className="rvarr" data-d="1" aria-label="Next review">
                    →
                  </button>
                </div>
              </figure>
            </div>
            <div className="rvbd" style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
              <span className="rvbadge">
                <svg viewBox="0 0 20 20" width="16" height="16">
                  <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="#f5b83d" />
                </svg>
                <b className="rvnum" data-to="4.9" data-dec="1">
                  4.9
                </b>
                {" on Google · "}
                <b className="rvnum" data-to="126">
                  126
                </b>
                {" reviews"}
              </span>
              <span className="rvbadge">
                <b className="rvnum" data-to="5.0" data-dec="1">
                  5.0
                </b>
                {" on Clutch · "}
                <b className="rvnum" data-to="38">
                  38
                </b>
                {" reviews"}
              </span>
            </div>
          </div>
          <div className="rvright" style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 className="rvh" style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em" }}>
              What clients say
            </h2>
            <div className="rvlist">
              <button type="button" className="rvr on" data-i="0">
                <span className="rvav" style={{ background: "#22bd9a" }}>
                  MP
                </span>
                <span className="rvrt">
                  <b>
                    Maria Lopez
                  </b>
                  <small>
                    Web Development · Lopez Family Dental
                  </small>
                </span>
                <span className="rvmini">
                  ★ 5.0
                </span>
                <i className="rvbar" />
              </button>
              <button type="button" className="rvr" data-i="1">
                <span className="rvav" style={{ background: "#057c67" }}>
                  JC
                </span>
                <span className="rvrt">
                  <b>
                    James Carter
                  </b>
                  <small>
                    {"AI Solutions · Carter Plumbing & Heating"}
                  </small>
                </span>
                <span className="rvmini">
                  ★ 5.0
                </span>
                <i className="rvbar" />
              </button>
              <button type="button" className="rvr" data-i="2">
                <span className="rvav" style={{ background: "#19232c" }}>
                  PS
                </span>
                <span className="rvrt">
                  <b>
                    Priya Shah
                  </b>
                  <small>
                    App Development · Bloom Yoga Studio
                  </small>
                </span>
                <span className="rvmini">
                  ★ 5.0
                </span>
                <i className="rvbar" />
              </button>
              <button type="button" className="rvr" data-i="3">
                <span className="rvav" style={{ background: "#01423b" }}>
                  DB
                </span>
                <span className="rvrt">
                  <b>
                    Daniel Brooks
                  </b>
                  <small>
                    Digital Marketing · Brooks Law Group
                  </small>
                </span>
                <span className="rvmini">
                  ★ 5.0
                </span>
                <i className="rvbar" />
              </button>
              <button type="button" className="rvr" data-i="4">
                <span className="rvav" style={{ background: "#22bd9a" }}>
                  SR
                </span>
                <span className="rvrt">
                  <b>
                    Sofia Reyes
                  </b>
                  <small>
                    UI/UX Design · Reyes Taqueria
                  </small>
                </span>
                <span className="rvmini">
                  ★ 5.0
                </span>
                <i className="rvbar" />
              </button>
            </div>
          </div>
        </section>
        <section id="how" style={{ background: "#e3f3ee", padding: "80px 0 90px" }}>
          <div style={{ maxWidth: "1920px", margin: "0 auto", padding: "0 var(--px)", display: "flex", flexDirection: "column", gap: "56px" }}>
            <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em", textAlign: "center" }}>
              From first call to live in three steps
            </h2>
            <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "30px" }}>
              {" "}
              <svg viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ position: "absolute", left: "8%", right: "8%", top: "22px", width: "84%", height: "60px" }} aria-hidden="true">
                <path d="M0 30C150 0 250 60 400 30S650 0 800 30S1050 60 1200 30" fill="none" stroke="#7fc4b3" strokeWidth="3" strokeDasharray="8 9" vectorEffect="non-scaling-stroke" />
              </svg>
              {" "}
              <div style={{ flex: "1 1 300px", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px" }}>
                {" "}
                <span style={{ position: "relative", width: "80px", height: "80px", borderRadius: "999px", background: "#057c67", color: "#fff", fontFamily: "'Outfit',sans-serif", fontSize: "34px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 30px rgba(5,124,103,.38),0 0 0 10px #e3f3ee" }}>
                  1
                </span>
                {" "}
                <div style={{ background: "#fff", borderRadius: "28px", padding: "28px", boxShadow: "0 20px 44px rgba(1,66,59,.12)", display: "flex", flexDirection: "column", gap: "10px", textAlign: "center", flex: "1" }}>
                  <h3 style={{ fontSize: "24px", fontWeight: "600" }}>
                    Talk (30 minutes)
                  </h3>
                  <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.6", color: "#4a5862" }}>
                    You tell us how your business runs and where time or customers slip away. No slide deck.
                  </p>
                </div>
              </div>
              <div style={{ flex: "1 1 300px", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px" }}>
                {" "}
                <span style={{ position: "relative", width: "80px", height: "80px", borderRadius: "999px", background: "#057c67", color: "#fff", fontFamily: "'Outfit',sans-serif", fontSize: "34px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 30px rgba(5,124,103,.38),0 0 0 10px #e3f3ee" }}>
                  2
                </span>
                {" "}
                <div style={{ background: "#fff", borderRadius: "28px", padding: "28px", boxShadow: "0 20px 44px rgba(1,66,59,.12)", display: "flex", flexDirection: "column", gap: "10px", textAlign: "center", flex: "1" }}>
                  <h3 style={{ fontSize: "24px", fontWeight: "600" }}>
                    Build
                  </h3>
                  <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.6", color: "#4a5862" }}>
                    You get a fixed price in writing, then we build and test. AI assistants take about [2 to 3 weeks], websites [4 to 6 weeks], app MVPs [8 to 12 weeks]. You try everything before it goes live.
                  </p>
                </div>
              </div>
              <div style={{ flex: "1 1 300px", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px" }}>
                {" "}
                <span style={{ position: "relative", width: "80px", height: "80px", borderRadius: "999px", background: "#057c67", color: "#fff", fontFamily: "'Outfit',sans-serif", fontSize: "34px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 30px rgba(5,124,103,.38),0 0 0 10px #e3f3ee" }}>
                  3
                </span>
                {" "}
                <div style={{ background: "#fff", borderRadius: "28px", padding: "28px", boxShadow: "0 20px 44px rgba(1,66,59,.12)", display: "flex", flexDirection: "column", gap: "10px", textAlign: "center", flex: "1" }}>
                  <h3 style={{ fontSize: "24px", fontWeight: "600" }}>
                    Launch and improve
                  </h3>
                  <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.6", color: "#4a5862" }}>
                    We go live, watch the first weeks closely and keep tuning. You get a direct line to the people who built it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ maxWidth: "1920px", margin: "0 auto", padding: "90px var(--px) 40px", display: "flex", flexDirection: "column", gap: "50px" }}>
          <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em", textAlign: "center" }}>
            {"What's different about working with us"}
          </h2>
          <div className="cmpw" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "stretch" }}>
            <div className="cmpa" style={{ flex: "0 1 460px", background: "#e6eeeb", borderRadius: "36px", padding: "44px 52px 44px 44px", marginRight: "-30px", marginTop: "30px", marginBottom: "30px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#4a5862", marginBottom: "10px" }}>
                The usual agency
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "26px 1fr", gap: "12px", padding: "14px 0", borderTop: "1px solid #cfdcd8", fontSize: "15.5px", lineHeight: "1.45", color: "#4a5862" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#8a9a96" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
                <span>
                  <strong style={{ color: "#4a5862" }}>
                    Price:
                  </strong>
                  {" An estimate that keeps growing"}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "26px 1fr", gap: "12px", padding: "14px 0", borderTop: "1px solid #cfdcd8", fontSize: "15.5px", lineHeight: "1.45", color: "#4a5862" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#8a9a96" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
                <span>
                  <strong style={{ color: "#4a5862" }}>
                    AI:
                  </strong>
                  {" \"We can look into it\""}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "26px 1fr", gap: "12px", padding: "14px 0", borderTop: "1px solid #cfdcd8", fontSize: "15.5px", lineHeight: "1.45", color: "#4a5862" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#8a9a96" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
                <span>
                  <strong style={{ color: "#4a5862" }}>
                    After launch:
                  </strong>
                  {" A ticket queue"}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "26px 1fr", gap: "12px", padding: "14px 0", borderTop: "1px solid #cfdcd8", fontSize: "15.5px", lineHeight: "1.45", color: "#4a5862" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#8a9a96" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
                <span>
                  <strong style={{ color: "#4a5862" }}>
                    Ownership:
                  </strong>
                  {" Locked into their platform"}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "26px 1fr", gap: "12px", padding: "14px 0", borderTop: "1px solid #cfdcd8", fontSize: "15.5px", lineHeight: "1.45", color: "#4a5862" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#8a9a96" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
                <span>
                  <strong style={{ color: "#4a5862" }}>
                    Reports:
                  </strong>
                  {" Clicks and impressions"}
                </span>
              </div>
            </div>
            <div className="cmpb" style={{ flex: "0 1 540px", background: "#fff", borderRadius: "36px", padding: "44px", borderTop: "8px solid #057c67", boxShadow: "0 40px 80px rgba(1,66,59,.20)", display: "flex", flexDirection: "column", gap: "6px", position: "relative" }}>
              <h3 style={{ fontSize: "24px", fontWeight: "600", color: "#057c67", marginBottom: "10px" }}>
                GetModernDev
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "30px 1fr", gap: "12px", padding: "15px 0", borderTop: "1px solid #e3ecea", fontSize: "16.5px", lineHeight: "1.45", fontWeight: "500" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 6.5l2.5 2.5L10 3" />
                  </svg>
                </span>
                <span>
                  <strong>
                    Price:
                  </strong>
                  {" Fixed price in writing before we start"}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "30px 1fr", gap: "12px", padding: "15px 0", borderTop: "1px solid #e3ecea", fontSize: "16.5px", lineHeight: "1.45", fontWeight: "500" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 6.5l2.5 2.5L10 3" />
                  </svg>
                </span>
                <span>
                  <strong>
                    AI:
                  </strong>
                  {" Live demos you can call today"}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "30px 1fr", gap: "12px", padding: "15px 0", borderTop: "1px solid #e3ecea", fontSize: "16.5px", lineHeight: "1.45", fontWeight: "500" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 6.5l2.5 2.5L10 3" />
                  </svg>
                </span>
                <span>
                  <strong>
                    After launch:
                  </strong>
                  {" A direct line to the people who built it"}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "30px 1fr", gap: "12px", padding: "15px 0", borderTop: "1px solid #e3ecea", fontSize: "16.5px", lineHeight: "1.45", fontWeight: "500" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 6.5l2.5 2.5L10 3" />
                  </svg>
                </span>
                <span>
                  <strong>
                    Ownership:
                  </strong>
                  {" You own the code, domain and accounts"}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "30px 1fr", gap: "12px", padding: "15px 0", borderTop: "1px solid #e3ecea", fontSize: "16.5px", lineHeight: "1.45", fontWeight: "500" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#057c67", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 6.5l2.5 2.5L10 3" />
                  </svg>
                </span>
                <span>
                  <strong>
                    Reports:
                  </strong>
                  {" Calls, bookings and sales"}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section id="faq" style={{ maxWidth: "1920px", margin: "0 auto", padding: "70px var(--px) 100px", display: "flex", flexDirection: "column", gap: "40px" }}>
          <h2 style={{ fontSize: "clamp(27px,3vw,46px)", fontWeight: "600", letterSpacing: "-.025em" }}>
            Quick answers
          </h2>
          <div className="fqg" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(480px,100%),1fr))", gap: "20px", alignItems: "start" }}>
            <div className="fq">
              {" "}
              <span className="fqn">
                01
              </span>
              {" "}
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    What does GetModernDev do?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      GetModernDev builds websites, mobile apps, and AI phone and chat assistants, and handles UI/UX design and digital marketing, for small and mid-sized businesses across the US.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              {" "}
              <span className="fqn">
                02
              </span>
              {" "}
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    How much does a small business website cost?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Small business websites start at [starting price], with a fixed quote before work begins. Online stores and web apps cost more.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              {" "}
              <span className="fqn">
                03
              </span>
              {" "}
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    How much does it cost to build an app?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      A focused app MVP starts at [starting price] and takes about [8 to 12 weeks]. You get an estimate broken down by feature, so you decide what goes into version one.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              {" "}
              <span className="fqn">
                04
              </span>
              {" "}
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Do you only design, or also build?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Both. We design and build, or hand our Figma designs to your own developers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              {" "}
              <span className="fqn">
                05
              </span>
              {" "}
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Can you help us get more customers from Google?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Yes. We run SEO, local SEO and Google Ads, and make sure AI tools like ChatGPT can find and recommend your business.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              {" "}
              <span className="fqn">
                06
              </span>
              {" "}
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    What is an AI receptionist?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      An AI receptionist is a voice assistant that answers your business phone in a natural voice, takes orders, books appointments and answers common questions. It hands the call to a person when needed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              {" "}
              <span className="fqn">
                07
              </span>
              {" "}
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Where are you based?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      GetModernDev is a US-based company and works with businesses in every state over video calls.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fq">
              {" "}
              <span className="fqn">
                08
              </span>
              {" "}
              <div className="fqb">
                <div className="fqh" role="button" tabIndex={0} aria-expanded="false">
                  <h3>
                    Do I own what you build?
                  </h3>
                  <span className="fqi" aria-hidden="true" />
                </div>
                <div className="fqa">
                  <div>
                    <p>
                      Yes. The code, design, domain and accounts are yours.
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
                Need a website, an app, better marketing, or someone to answer the phone?
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#e3f6f1", maxWidth: "600px" }}>
                {"Tell us what you're working on. We'll reply within one business day with honest advice, even if the answer is that you don't need us yet."}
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
      <HomeEffects />
    </>
  );
}
