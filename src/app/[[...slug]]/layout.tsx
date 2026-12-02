import { getPage } from "@/lib/pages";
import "../globals.css";

const CSS = ["https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400..700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap", "https://unpkg.com/aos@2.3.1/dist/aos.css", "https://cdn.jsdelivr.net/npm/lenis@1.3.26/dist/lenis.css", "https://cdn.jsdelivr.net/npm/swiper@12.2.0/swiper-bundle.min.css", "stylesheet", "frontend", "flatsome"];
const JS = ["https://code.jquery.com/jquery-3.7.1.min.js", "https://unpkg.com/aos@2.3.1/dist/aos.js", "https://cdn.jsdelivr.net/npm/lenis@1.3.26/dist/lenis.min.js", "https://cdn.jsdelivr.net/npm/swiper@12.2.0/swiper-bundle.min.js", "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.3/gsap.min.js", "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.3/ScrollTrigger.min.js", "frontend"];

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug?: string[] }> }) {
  const page = getPage((await params).slug);
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        {CSS.map((c) => <link key={c} rel="stylesheet" href={c.startsWith("http") ? c : `/site/${c}.css`} />)}
      </head>
      <body className={page?.bodyClass} suppressHydrationWarning>
        <script src="/demo-form.js" async />
        {children}
        <script dangerouslySetInnerHTML={{ __html: `var nk={"ajax_url":"","lang":"vi","barba_exclude":[],"lang_homes":{"vi":"/"}};window.addEventListener("load",function(){document.querySelectorAll(".load_home_page").forEach(function(e){e.classList.add("complete")})});` }} />
        {JS.map((s) => <script key={s} src={s.startsWith("http") ? s : `/site/${s}.js`} defer />)}
      </body>
    </html>
  );
}
