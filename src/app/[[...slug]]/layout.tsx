import { getPage } from "@/lib/pages";
import "../globals.css";

const CSS = ["aos", "lenis", "swiper-bundle.min", "stylesheet", "frontend", "flatsome"];
const JS = ["jquery.min", "aos", "lenis.min", "swiper-bundle.min", "gsap.min", "ScrollTrigger.min", "frontend"];

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug?: string[] }> }) {
  const page = getPage((await params).slug);
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {CSS.map((c) => <link key={c} rel="stylesheet" href={`/site/${c}.css`} />)}
      </head>
      <body className={page?.bodyClass} suppressHydrationWarning>
        <script src="/demo-form.js" async />
        {children}
        <script dangerouslySetInnerHTML={{ __html: `var nk={"ajax_url":"","lang":"vi","barba_exclude":[],"lang_homes":{"vi":"/","en":"/en/"}};window.addEventListener("load",function(){document.querySelectorAll(".load_home_page").forEach(function(e){e.classList.add("complete")})});` }} />
        {JS.map((s) => <script key={s} src={`/site/${s}.js`} defer />)}
      </body>
    </html>
  );
}
