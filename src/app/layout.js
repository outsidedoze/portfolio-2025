import "./globals.css";
import Script from "next/script";
import { SITE, OG_IMAGE, PERSON_JSON_LD } from "@/lib/seo";
import ContactButton from "./ContactButton";
import ReducedMotion from "./ReducedMotion";

const SITE_TITLE = "Zach Ardente | Designer, Creative Director & Musician";
const SITE_DESCRIPTION = "One man, many hats. Zach Ardente does branding, web design, art direction and music. Drag a hat onto my head to get started. I swear it's cool.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: SITE_TITLE, template: "%s | Zach Ardente" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Zach Ardente | One Man. Many Hats",
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Zach Ardente",
    type: "website",
    images: [{ url: OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zach Ardente | One Man. Many Hats",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />
        <link rel="preload" as="style" href="https://use.typekit.net/xth4wng.css" />
        <link rel="stylesheet" href="https://use.typekit.net/xth4wng.css" />

        {/* Opt-out: browsers that have logged into /dashboard (no_track cookie) and headless/automated
            browsers (navigator.webdriver) are excluded from GA and Clarity before either loads */}
        <Script id="analytics-optout" strategy="beforeInteractive">
          {`
            (function(){
              var skip = /(^|; )no_track=1(;|$)/.test(document.cookie) || navigator.webdriver === true;
              if (skip) { window['ga-disable-G-DZ5PZTG1HK'] = true; window['ga-disable-G-4YT07H4E2F'] = true; window.__noTrack = true; }
            })();
          `}
        </Script>

        {/* Google Analytics — EXACTLY as provided */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DZ5PZTG1HK"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            if (!window.__noTrack) {
              gtag('js', new Date());
              gtag('config', 'G-DZ5PZTG1HK');
            }
          `}
        </Script>

        {/* Microsoft Clarity. The script id must NOT be "clarity": an element with that id becomes
            window.clarity, the loader below then keeps it instead of its queue function, and
            Clarity's tag throws before it starts, so nothing is ever recorded. */}
        <Script id="ms-clarity-init" strategy="afterInteractive">
          {`
            if (!window.__noTrack) (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "so4ztawika");
          `}
        </Script>

      </head>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }} />
        <ReducedMotion>
          {children}
          <ContactButton />
        </ReducedMotion>
      </body>
    </html>
  );
}