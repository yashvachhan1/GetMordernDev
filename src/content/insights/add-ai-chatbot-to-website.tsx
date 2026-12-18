// Converted from the design export "Blog Add an AI chatbot" (same structure as the other Insights articles).
import type React from "react";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PageStyles from "@/components/site/PageStyles";
import PostUpdated from "@/components/site/PostUpdated";
import AiReceptionistCostEffects from "@/effects/AiReceptionistCostEffects";

export default function AddAiChatbotToWebsiteContent() {
  return (
    <>
      <PageStyles name="add-ai-chatbot-to-website" />
      <div style={{ width: "100%", background: "#f3f9f7", overflow: "clip" }}>
        <SiteHeader />
        <section className="bl-hero">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <i />
            <Link href="/insights/">
              Insights
            </Link>
            <i />
            <span>
              AI chatbots
            </span>
          </nav>
          <div className="bl-hg">
            <div className="bl-ht">
              {" "}
              <span className="hq">
                <b />
                AI chatbots
              </span>
              {" "}
              <h1 className="bl-h1">
                How to Add an AI Chatbot to a WordPress, Shopify or Wix Site
              </h1>
              <div className="bl-mt">
                <span className="bl-av">
                  <i>
                    A
                  </i>
                  [Author name, role]
                </span>
                <span className="bl-p">
                  {"Last updated "}
                  <PostUpdated slug="add-ai-chatbot-to-website" />
                </span>
                <span className="bl-p">
                  5 min read
                </span>
              </div>
            </div>
            <div className="bl-hv">
              <div className="svh-glow" />
              <div className="orbwrap rv rvz">
                <svg className="sv" viewBox="0 0 560 480" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="420" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_fade_0p4_1p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="44" y="54" width="472" height="290" rx="20" fill="#eef6f3" stroke="#d5e3df" strokeWidth="2" />
                      <rect x="44" y="54" width="472" height="30" rx="20" fill="#c9d8d4" />
                      <circle cx="64" cy="69" r="5" fill="#fff" />
                      <circle cx="80" cy="69" r="5" fill="#fff" />
                      <rect x="100" y="62" width="300" height="14" rx="7" fill="#fff" />
                      <rect x="64" y="104" width="200" height="14" rx="7" fill="#c9d8d4" />
                      <rect x="64" y="128" width="330" height="9" rx="4" fill="#bfe6da" />
                      <rect x="64" y="146" width="300" height="9" rx="4" fill="#bfe6da" />
                      <rect x="64" y="164" width="180" height="9" rx="4" fill="#bfe6da" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_pop_1p8_2p3 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="470" cy="310" r="30" fill="#057c67" />
                      <g transform="translate(455 295) scale(1.25)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 5h16v11H9l-5 4z" />
                      </g>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_ping_2p4_3p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="470" cy="310" r="30" fill="none" stroke="#22bd9a" strokeWidth="3" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_up_3p2_3p8 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="270" y="170" width="212" height="64" rx="18" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      <text x="286" y="196" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                        {"Hi, I'm the shop's"}
                      </text>
                      <text x="286" y="216" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                        AI assistant.
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_right_4p6_5p1 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="330" y="248" width="152" height="34" rx="17" fill="#057c67" />
                      <text x="406" y="270" fontSize="11.5" fontWeight="700" fill="#fff" textAnchor="middle">
                        Price for a deep clean?
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_up_6p0_6p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="44" y="366" width="150" height="66" rx="22" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      <circle cx="78" cy="399" r="20" fill="#eef6f3" />
                      <g transform="translate(66 387) scale(1.0)">
                        <path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0" fill="#21759B" />
                      </g>
                      <text x="106" y="405" fontSize="13.5" fontWeight="700" fill="#01423b" textAnchor="start">
                        WordPress
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_up_6p7_7p3 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="206" y="366" width="150" height="66" rx="22" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      <circle cx="240" cy="399" r="20" fill="#eef6f3" />
                      <g transform="translate(228 387) scale(1.0)">
                        <path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z" fill="#5E8E3E" />
                      </g>
                      <text x="268" y="405" fontSize="13.5" fontWeight="700" fill="#01423b" textAnchor="start">
                        Shopify
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b5_up_7p4_8p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="368" y="366" width="150" height="66" rx="22" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                      <circle cx="402" cy="399" r="20" fill="#eef6f3" />
                      <g transform="translate(390 387) scale(1.0)">
                        <path d="m0 7.354 2.113 9.292h.801a1.54 1.54 0 0 0 1.506-1.218l1.351-6.34a.171.171 0 0 1 .167-.137c.08 0 .15.058.167.137l1.352 6.34a1.54 1.54 0 0 0 1.506 1.218h.805l2.113-9.292h-.565c-.62 0-1.159.43-1.296 1.035l-1.26 5.545-1.106-5.176a1.76 1.76 0 0 0-2.19-1.324c-.639.176-1.113.716-1.251 1.365l-1.094 5.127-1.26-5.537A1.33 1.33 0 0 0 .563 7.354H0zm13.992 0a.951.951 0 0 0-.951.95v8.342h.635a.952.952 0 0 0 .951-.95V7.353h-.635zm1.778 0 3.158 4.66-3.14 4.632h1.325c.368 0 .712-.181.918-.486l1.756-2.59a.12.12 0 0 1 .197 0l1.754 2.59c.206.305.55.486.918.486h1.326l-3.14-4.632L24 7.354h-1.326c-.368 0-.712.181-.918.486l-1.772 2.617a.12.12 0 0 1-.197 0L18.014 7.84a1.108 1.108 0 0 0-.918-.486H15.77z" fill="#111111" />
                      </g>
                      <text x="430" y="405" fontSize="13.5" fontWeight="700" fill="#01423b" textAnchor="start">
                        Wix
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section className="bl-main">
          <nav className="bl-toc" aria-label="On this page">
            <b>
              On this page
            </b>
            <a href="#what-do-i-need-before-i-start">
              What do I need before I start?
            </a>
            <a href="#how-do-i-add-a-chatbot-to-wordpress">
              How do I add a chatbot to WordPress?
            </a>
            <a href="#how-do-i-add-a-chatbot-to-shopify">
              How do I add a chatbot to Shopify?
            </a>
            <a href="#how-do-i-add-a-chatbot-to-wix">
              How do I add a chatbot to Wix?
            </a>
            <a href="#what-mistake-makes-most-chatbots-useless">
              What mistake makes most chatbots useless?
            </a>
            <a href="#how-do-i-test-it-before-customers-see-it">
              How do I test it before customers see it?
            </a>
            <a href="#should-it-say-it-s-a-bot">
              {"Should it say it's a bot?"}
            </a>
            <a href="#what-we-d-do">
              {"What we'd do"}
            </a>
            <a href="#quick-answers">
              Quick answers
            </a>
            <a href="#sources">
              Sources
            </a>
          </nav>
          <article className="bl-art">
            <div className="bl-sa rv">
              <b>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#01423b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
                {" Short answer"}
              </b>
              <p>
                {"On WordPress you install a plugin. On Shopify you add an app and switch on its app embed. On Wix you paste a code snippet under Settings, Custom Code. The install takes minutes. Writing down the answers it will give takes an afternoon, and that's the part that decides whether it's any use."}
              </p>
            </div>
            <section className="bl-s rv" id="what-do-i-need-before-i-start">
              <h2>
                What do I need before I start?
              </h2>
              <p>
                Gather this first, in one document:
              </p>
              <ul className="bl-ul">
                <li>
                  <span>
                    {"Your 20 most common questions, with the answers you'd give at the counter"}
                  </span>
                </li>
                <li>
                  <span>
                    Prices, or price ranges, for what you sell
                  </span>
                </li>
                <li>
                  <span>
                    Hours, address, parking, delivery area
                  </span>
                </li>
                <li>
                  <span>
                    Your return, cancellation and deposit rules
                  </span>
                </li>
                <li>
                  <span>
                    {"What the bot should do when it doesn't know: whose email or phone gets the message"}
                  </span>
                </li>
              </ul>
              <p>
                Your inbox is the best source. Search it for question marks.
              </p>
            </section>
            <section className="bl-s rv" id="how-do-i-add-a-chatbot-to-wordpress">
              <h2>
                <span className="bl-hb">
                  <svg className="bl-lg" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0" fill="#21759B" />
                  </svg>
                </span>
                How do I add a chatbot to WordPress?
              </h2>
              <p>
                Use the plugin from your chatbot provider.
              </p>
              <ol className="bl-ol">
                <li>
                  <span>
                    In your dashboard, go to Plugins, then Add New.
                  </span>
                </li>
                <li>
                  <span>
                    {"Search for the chatbot's name and open the details. Check when it was last updated."}
                  </span>
                </li>
                <li>
                  <span>
                    Click Install Now, then Activate.
                  </span>
                </li>
                <li>
                  <span>
                    {"Open the plugin's settings and connect your chatbot account."}
                  </span>
                </li>
                <li>
                  <span>
                    Visit your site in a private window and ask it something.
                  </span>
                </li>
              </ol>
              <p>
                If your site is hosted on WordPress.com, you need a paid plan to install plugins. Some menu names are slightly different there.
              </p>
            </section>
            <section className="bl-s rv" id="how-do-i-add-a-chatbot-to-shopify">
              <h2>
                <span className="bl-hb">
                  <svg className="bl-lg" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z" fill="#5E8E3E" />
                  </svg>
                </span>
                How do I add a chatbot to Shopify?
              </h2>
              <p>
                Install the app from the Shopify App Store, then switch on its app embed. People often forget the second part and wonder why nothing shows up.
              </p>
              <ol className="bl-ol">
                <li>
                  <span>
                    Install the app and follow its setup.
                  </span>
                </li>
                <li>
                  <span>
                    In your Shopify admin, go to Online Store, find your theme and click Edit theme.
                  </span>
                </li>
                <li>
                  <span>
                    Click the App embeds icon in the sidebar.
                  </span>
                </li>
                <li>
                  <span>
                    Find the chatbot and turn on the switch next to it.
                  </span>
                </li>
                <li>
                  <span>
                    Click Save, then preview the store.
                  </span>
                </li>
              </ol>
              <p>
                {"Ask it about a real product, a size you're out of, and where an order is."}
              </p>
            </section>
            <section className="bl-s rv" id="how-do-i-add-a-chatbot-to-wix">
              <h2>
                <span className="bl-hb">
                  <svg className="bl-lg" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m0 7.354 2.113 9.292h.801a1.54 1.54 0 0 0 1.506-1.218l1.351-6.34a.171.171 0 0 1 .167-.137c.08 0 .15.058.167.137l1.352 6.34a1.54 1.54 0 0 0 1.506 1.218h.805l2.113-9.292h-.565c-.62 0-1.159.43-1.296 1.035l-1.26 5.545-1.106-5.176a1.76 1.76 0 0 0-2.19-1.324c-.639.176-1.113.716-1.251 1.365l-1.094 5.127-1.26-5.537A1.33 1.33 0 0 0 .563 7.354H0zm13.992 0a.951.951 0 0 0-.951.95v8.342h.635a.952.952 0 0 0 .951-.95V7.353h-.635zm1.778 0 3.158 4.66-3.14 4.632h1.325c.368 0 .712-.181.918-.486l1.756-2.59a.12.12 0 0 1 .197 0l1.754 2.59c.206.305.55.486.918.486h1.326l-3.14-4.632L24 7.354h-1.326c-.368 0-.712.181-.918.486l-1.772 2.617a.12.12 0 0 1-.197 0L18.014 7.84a1.108 1.108 0 0 0-.918-.486H15.77z" fill="#111111" />
                  </svg>
                </span>
                How do I add a chatbot to Wix?
              </h2>
              <p>
                Paste the code snippet your provider gives you. Wix needs the site to be published with its own domain connected first.
              </p>
              <ol className="bl-ol">
                <li>
                  <span>
                    {"In your site's dashboard, go to Settings."}
                  </span>
                </li>
                <li>
                  <span>
                    {"Under Development & integrations, click Custom Code."}
                  </span>
                </li>
                <li>
                  <span>
                    Click + Add Custom Code and paste the snippet.
                  </span>
                </li>
                <li>
                  <span>
                    Name it, choose All pages, and place it in Body, end, unless your provider says otherwise.
                  </span>
                </li>
                <li>
                  <span>
                    Click Apply and check the live site.
                  </span>
                </li>
              </ol>
              <p>
                {"If you change your domain later, Wix deletes the snippet and you'll have to add it again."}
              </p>
            </section>
            <section className="bl-s rv" id="what-mistake-makes-most-chatbots-useless">
              <h2>
                What mistake makes most chatbots useless?
              </h2>
              <p>
                {"Launching it with nothing to say. The bot reads your home page, the home page says \"quality service since 2009\", and that's all it knows. A customer asks what a deep clean costs and gets \"please contact us for more information\"."}
              </p>
              <p>
                The fix is the document you made at the start. Put real prices and real rules in it. Then give the bot one thing it can finish by itself, such as booking a slot or checking an order.
              </p>
            </section>
            <section className="bl-s rv" id="how-do-i-test-it-before-customers-see-it">
              <h2>
                How do I test it before customers see it?
              </h2>
              <p>
                Ask it these, on your phone, with typos:
              </p>
              <ul className="bl-ul">
                <li>
                  <span>
                    A question from your list of 20
                  </span>
                </li>
                <li>
                  <span>
                    The same question, worded badly
                  </span>
                </li>
                <li>
                  <span>
                    {"Something it shouldn't answer, like medical or legal advice"}
                  </span>
                </li>
                <li>
                  <span>
                    {"A price you don't list. It should say it doesn't know, and never make one up"}
                  </span>
                </li>
                <li>
                  <span>
                    {"\"Can I talk to a person?\""}
                  </span>
                </li>
                <li>
                  <span>
                    A complaint
                  </span>
                </li>
              </ul>
              <p>
                If it makes up an answer, fix the document and the rules before you go live.
              </p>
            </section>
            <section className="bl-s rv" id="should-it-say-it-s-a-bot">
              <h2>
                {"Should it say it's a bot?"}
              </h2>
              <p>
                {"Yes. Put it in the first message: \"Hi, I'm the shop's AI assistant.\" Maine and a few other states have disclosure rules for bots that talk to customers, and people are kinder to a bot that admits it. Mention in your privacy policy that chats are saved, if they are."}
              </p>
            </section>
            <section className="bl-s bl-wd rv" id="what-we-d-do">
              <span className="bl-wi">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </span>
              <div>
                <h2>
                  {"What we'd do"}
                </h2>
                <p>
                  {"If all you need is answers to common questions, use your platform's own chat tool or a low- cost app and spend your time on the document. Pay for a custom build when the bot has to do things in your other software: check stock, book into your calendar, look up an order, or answer on Instagram and WhatsApp with the same knowledge."}
                </p>
              </div>
            </section>
            <section className="bl-s" id="quick-answers">
              <h2>
                Quick answers
              </h2>
              <div className="bl-qs">
                <div className="bl-q">
                  <div className="bl-qh" role="button" tabIndex={0} aria-expanded="false">
                    <h3>
                      Will a chatbot slow down my site?
                    </h3>
                    <span className="bl-qi" aria-hidden="true" />
                  </div>
                  <div className="bl-qa">
                    <div>
                      <p>
                        {"It can. Run a page speed test before and after you add it. If there's a big drop, ask the provider how to load it after the page."}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bl-q">
                  <div className="bl-qh" role="button" tabIndex={0} aria-expanded="false">
                    <h3>
                      Do I need a developer?
                    </h3>
                    <span className="bl-qi" aria-hidden="true" />
                  </div>
                  <div className="bl-qa">
                    <div>
                      <p>
                        {"Not for a ready-made chatbot. You'll want one if it has to connect to your booking, inventory or order system."}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bl-q">
                  <div className="bl-qh" role="button" tabIndex={0} aria-expanded="false">
                    <h3>
                      Can one chatbot work on my website and Instagram?
                    </h3>
                    <span className="bl-qi" aria-hidden="true" />
                  </div>
                  <div className="bl-qa">
                    <div>
                      <p>
                        Yes, some can. Check that both use the same answers, so a price change only has to be made once.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bl-q">
                  <div className="bl-qh" role="button" tabIndex={0} aria-expanded="false">
                    <h3>
                      How often should I update it?
                    </h3>
                    <span className="bl-qi" aria-hidden="true" />
                  </div>
                  <div className="bl-qa">
                    <div>
                      <p>
                        Read the chats once a week for the first month, then monthly. Update it the same day your prices or hours change.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="bl-s bl-src" id="sources">
              <h2>
                Sources
              </h2>
              <ul>
                <li>
                  <a href="#" rel="noopener">
                    WordPress: manage plugins
                  </a>
                </li>
                <li>
                  <a href="#" rel="noopener">
                    WordPress.com: install a plugin
                  </a>
                </li>
                <li>
                  <a href="#" rel="noopener">
                    Shopify: app embeds
                  </a>
                </li>
                <li>
                  <a href="#" rel="noopener">
                    Wix: embedding custom code
                  </a>
                </li>
                <li>
                  <a href="#" rel="noopener">
                    DLA Piper: AI disclosure laws on chatbots, January 2026
                  </a>
                </li>
              </ul>
            </section>
          </article>
          <aside className="bl-asd">
            <div className="bl-rc">
              <span className="bl-ri">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#057c67" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
              </span>
              <small>
                Related service
              </small>
              <b>
                AI Chatbot
              </b>
              <Link className="pb pb-g" href="/ai-solutions/ai-chatbot/" data-pw="1">
                <span className="pbt">
                  Learn more
                </span>
              </Link>
            </div>
            <div className="bl-rc">
              <small>
                Not sure where to start?
              </small>
              <b>
                Book a free 30-minute call
              </b>
              <Link className="pb pb-w" href="/contact/" data-pw="1">
                <span className="pbt">
                  Book a free call
                </span>
              </Link>
            </div>
          </aside>
        </section>
        <section className="bl-end">
          <div className="bl-eb rv">
            <h2>
              Want it set up for you, with your prices and your rules in it? Show us your site on a free 30-minute call.
            </h2>
            <Link className="pb pb-w" href="/contact/" data-pw="1">
              <span className="pbt">
                Book a free call
              </span>
            </Link>
          </div>
        </section>
        <section className="bl-kr">
          <h2>
            Keep reading
          </h2>
          <div className="bl-kg">
            <Link className="bl-kc rv" href="/insights/will-customers-hang-up-on-ai/">
              <div className="bl-kt">
                <svg className="sv" viewBox="0 0 560 480" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="420" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_pop_0p4_1p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="280" cy="140" r="70" fill="#dff2ec" />
                      <circle cx="280" cy="140" r="50" fill="#057c67" />
                      <g transform="translate(254 114) scale(2.2)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                      </g>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_ping_1p0_2p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="280" cy="140" r="70" fill="none" stroke="#22bd9a" strokeWidth="3" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_ping_2p2_3p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="280" cy="140" r="70" fill="none" stroke="#22bd9a" strokeWidth="3" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_up_1p6_2p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="180" y="236" width="200" height="36" rx="18" fill="#01423b" />
                      <circle cx="204" cy="254" r="6" fill="#22bd9a" />
                      <text x="222" y="259" fontSize="14" fontWeight="700" fill="#fff" textAnchor="start">
                        Call 0:08
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_up_2p6_3p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="60" y="288" width="440" height="50" rx="22" fill="#057c67" />
                      <text x="80" y="319" fontSize="14" fontWeight="700" fill="#fff" textAnchor="start">
                        {"Hi, I'm the AI assistant. How can I help?"}
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b7_y_3p8_4p3 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="120" y="330.0" width="14" height="12.0" rx="7" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b7_y_3p92_4p42 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="172" y="321.6" width="14" height="20.4" rx="7" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b7_y_4p04_4p54 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="224" y="312.0" width="14" height="30.0" rx="7" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b7_y_4p16_4p66 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="276" y="325.2" width="14" height="16.8" rx="7" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b7_y_4p279999999999999_4p779999999999999 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="328" y="315.6" width="14" height="26.4" rx="7" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b7_y_4p3999999999999995_4p8999999999999995 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="380" y="328.8" width="14" height="13.2" rx="7" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b7_y_4p52_5p02 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="432" y="320.4" width="14" height="21.599999999999998" rx="7" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_up_5p2_5p8 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="52" y="350" width="144" height="80" rx="20" fill="#eef6f3" />
                      <text x="124" y="386" fontSize="19" fontWeight="800" fill="#01423b" textAnchor="middle">
                        79%
                      </text>
                      <text x="124" y="410" fontSize="11.5" fontWeight="700" fill="#4a5862" textAnchor="middle">
                        prefer a person
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_up_5p9_6p5 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="204" y="350" width="144" height="80" rx="20" fill="#dff2ec" />
                      <text x="276" y="386" fontSize="19" fontWeight="800" fill="#057c67" textAnchor="middle">
                        Under 10 s
                      </text>
                      <text x="276" y="410" fontSize="11.5" fontWeight="700" fill="#4a5862" textAnchor="middle">
                        greeting
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b7_up_6p6_7p199999999999999 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="356" y="350" width="144" height="80" rx="20" fill="#fdf1e3" />
                      <text x="428" y="386" fontSize="19" fontWeight="800" fill="#d9893a" textAnchor="middle">
                        2 misses
                      </text>
                      <text x="428" y="410" fontSize="11.5" fontWeight="700" fill="#4a5862" textAnchor="middle">
                        then a person
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
              <div className="bl-kb">
                <small>
                  AI phone
                </small>
                <b>
                  Will customers hang up on an AI phone assistant?
                </b>
                <span>
                  Read the guide
                </span>
              </div>
            </Link>
            <Link className="bl-kc rv" href="/insights/ai-receptionist-vs-answering-service/">
              <div className="bl-kt">
                <svg className="sv" viewBox="0 0 560 480" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="420" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_left_0p4_1p1 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="56" y="60" width="210" height="250" rx="28" fill="#dff2ec" stroke="#22bd9a" strokeWidth="2" />
                      <circle cx="161" cy="128" r="40" fill="#057c67" />
                      <g transform="translate(139 106) scale(1.85)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 5h16v11H9l-5 4z" />
                      </g>
                      <text x="161" y="206" fontSize="15" fontWeight="700" fill="#01423b" textAnchor="middle">
                        AI receptionist
                      </text>
                      <rect x="86" y="222" width="150" height="26" rx="13" fill="#fff" />
                      <text x="161" y="240" fontSize="12" fontWeight="700" fill="#057c67" textAnchor="middle">
                        $29 to $79 / mo
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_right_1p0_1p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="294" y="60" width="210" height="250" rx="28" fill="#eef6f3" stroke="#d5e3df" strokeWidth="2" />
                      <circle cx="399" cy="128" r="40" fill="#01423b" />
                      <g transform="translate(377 106) scale(1.85)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
                      </g>
                      <text x="399" y="206" fontSize="15" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Answering service
                      </text>
                      <rect x="324" y="222" width="150" height="26" rx="13" fill="#fff" />
                      <text x="399" y="240" fontSize="12" fontWeight="700" fill="#4a5862" textAnchor="middle">
                        Live people
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_pop_2p0_2p4 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <circle cx="280" cy="185" r="24" fill="#d9893a" />
                      <text x="280" y="192" fontSize="14" fontWeight="800" fill="#fff" textAnchor="middle">
                        VS
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_up_3p2_3p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="56" y="332" width="448" height="30" rx="15" fill="#eef6f3" />
                      <text x="76" y="352" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                        Answers at 2 am
                      </text>
                      <circle cx="398" cy="347" r="10" fill="#057c67" />
                      <circle cx="462" cy="347" r="10" fill="#057c67" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_pop_3p6_3p9000000000000004 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <g transform="translate(392 341) scale(0.5)" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </g>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_pop_3p7_4p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <g transform="translate(456 341) scale(0.5)" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </g>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_up_4p2_4p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="56" y="370" width="448" height="30" rx="15" fill="#eef6f3" />
                      <text x="76" y="390" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                        Several calls at once
                      </text>
                      <circle cx="398" cy="385" r="10" fill="#057c67" />
                      <circle cx="462" cy="385" r="10" fill="#c9d8d4" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_pop_4p6000000000000005_4p9 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <g transform="translate(392 379) scale(0.5)" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </g>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_up_5p2_5p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="56" y="408" width="448" height="30" rx="15" fill="#eef6f3" />
                      <text x="76" y="428" fontSize="13" fontWeight="700" fill="#01423b" textAnchor="start">
                        Calms a worried caller
                      </text>
                      <circle cx="398" cy="423" r="10" fill="#c9d8d4" />
                      <circle cx="462" cy="423" r="10" fill="#057c67" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b9_pop_5p7_6p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <g transform="translate(456 417) scale(0.5)" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
              <div className="bl-kb">
                <small>
                  AI phone
                </small>
                <b>
                  AI receptionist vs. answering service: which one makes sense?
                </b>
                <span>
                  Read the guide
                </span>
              </div>
            </Link>
            <Link className="bl-kc rv" href="/insights/mobile-app-cost/">
              <div className="bl-kt">
                <svg className="sv" viewBox="0 0 560 480" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter,Arial,sans-serif" style={{ display: "block", width: "100%", height: "auto" }}>
                  <g className="scn" style={{ animation: "scn 12s linear infinite both" }}>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_pop_0p1_0p6 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="24" y="30" width="512" height="420" rx="30" fill="#fff" stroke="#d5e3df" strokeWidth="2" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_left_0p4_1p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="60" y="56" width="150" height="330" rx="28" fill="#fff" stroke="#057c67" strokeWidth="5" />
                      <rect x="76" y="84" width="118" height="200" rx="12" fill="#eef6f3" />
                      <circle cx="135" cy="346" r="12" fill="#c9d8d4" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_up_1p2_1p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="86" y="96" width="98" height="36" rx="10" fill="#dff2ec" />
                      <text x="135" y="119" fontSize="10.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Menu and hours
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_up_1p7_2p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="86" y="142" width="98" height="36" rx="10" fill="#eef6f3" />
                      <text x="135" y="165" fontSize="10.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Login
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_up_2p2_2p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="86" y="188" width="98" height="36" rx="10" fill="#dff2ec" />
                      <text x="135" y="211" fontSize="10.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Booking
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_up_2p7_3p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="86" y="234" width="98" height="36" rx="10" fill="#eef6f3" />
                      <text x="135" y="257" fontSize="10.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Payments
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_right_3p4_4p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="236" y="60" width="274" height="70" rx="22" fill="#eef6f3" />
                      <text x="256" y="88" fontSize="14" fontWeight="700" fill="#01423b" textAnchor="start">
                        Price = hours x rate
                      </text>
                      <text x="256" y="112" fontSize="12.5" fontWeight="600" fill="#4a5862" textAnchor="start">
                        Screens decide the hours
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b2_y_4p4_5p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="250" y="290" width="66" height="50" rx="12" fill="#bfe6da" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_fade_5p0_5p5 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="283" y="362" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Small
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b2_y_4p9_5p7 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="336" y="240" width="66" height="100" rx="12" fill="#22bd9a" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_fade_5p5_6p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="369" y="362" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Medium
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "b2_y_5p4_6p2 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="422" y="180" width="66" height="160" rx="12" fill="#057c67" />
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_fade_6p0_6p5 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <text x="455" y="362" fontSize="12.5" fontWeight="700" fill="#01423b" textAnchor="middle">
                        Large
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_pop_7p0_7p5 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="236" y="150" width="150" height="40" rx="20" fill="#d9893a" />
                      <text x="311" y="176" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">
                        Version one first
                      </text>
                    </g>
                    <g className="a" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "b2_up_8p4_9p0 12s cubic-bezier(.2,.8,.2,1) infinite both" }}>
                      <rect x="60" y="404" width="450" height="34" rx="17" fill="#01423b" />
                      <text x="285" y="427" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">
                        Plan for the years after launch too
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
              <div className="bl-kb">
                <small>
                  Mobile apps
                </small>
                <b>
                  How much does it cost to build a mobile app in 2027?
                </b>
                <span>
                  Read the guide
                </span>
              </div>
            </Link>
          </div>
        </section>
        <SiteFooter />
      </div>
      <AiReceptionistCostEffects />
    </>
  );
}
