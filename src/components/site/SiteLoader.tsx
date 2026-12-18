// Page loader, from the "Logo loader 4" design export. Styles: src/styles/loader.css.
// It is in the server HTML, so it is on screen from the first paint. The inline script below
// hides it once the page has loaded and the logo has had time to draw itself (MIN_MS): the logo
// lifts and fades, then the background fades (EXIT_MS). Moving between pages afterwards is
// client-side, so it only shows on a full load.
// Visitors who ask for reduced motion see the finished logo and no minimum time.
import "@/styles/loader.css";

/** How long the loader stays up at least: the logo has swept in, then the name and the "</>" (in by 3.65 s). */
const MIN_MS = 3700;
/** Hide it after this long even if the page is still loading something. */
const MAX_MS = 7000;
/** Length of the exit in loader.css (logo lifts and fades, then the background fades: .3 s + .8 s). */
const EXIT_MS = 1200;

const HIDE_SCRIPT = `(function(){
var d=document.documentElement,el=document.getElementById("gmd-loader");if(!el)return;
var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,min=rm?0:${MIN_MS},done=false;
d.classList.add("ld-on");
function hide(){if(done)return;done=true;
setTimeout(function(){el.classList.add("ld-done");d.classList.remove("ld-on");setTimeout(function(){el.classList.add("ld-gone")},rm?0:${EXIT_MS})},Math.max(0,min-performance.now()));}
if(document.readyState==="complete")hide();else window.addEventListener("load",hide);
setTimeout(hide,${MAX_MS});
})();`;

export default function SiteLoader() {
  return (
    <>
      {/* data-lenis-prevent: the wheel must not scroll the page behind the loader */}
      <div id="gmd-loader" aria-hidden="true" data-lenis-prevent="" suppressHydrationWarning>
        {/* .l4 draws the background of the first "Logo loader" design (see loader.css) */}
        <div className="l4">
          <div className="l4-in">
            <div className="l4-st">
              <div className="l4-pr" />
              <div className="l4-pr p2" />
              <div className="l4-pr p3" />
              <div className="l4-fl">
                {/* the same logo twice: a faint grey copy, and the one the sweep reveals */}
                <img className="l4-gh" src="/assets/loader/logo.webp" alt="" width={417} height={346} fetchPriority="high" />
                <img className="l4-sw" src="/assets/loader/logo.webp" alt="" width={417} height={346} />
                <div className="l4-dot" />
                <img className="l4-s1" src="/assets/loader/lt.webp" alt="" width={417} height={346} />
                <img className="l4-s2" src="/assets/loader/slash.webp" alt="" width={417} height={346} />
                <img className="l4-s3" src="/assets/loader/gt.webp" alt="" width={417} height={346} />
              </div>
            </div>
            <div className="l4-nm">
              Get<b>Modern</b>Dev
            </div>
            <div className="l4-d">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: HIDE_SCRIPT }} />
      <noscript dangerouslySetInnerHTML={{ __html: "<style>#gmd-loader{display:none}</style>" }} />
    </>
  );
}
