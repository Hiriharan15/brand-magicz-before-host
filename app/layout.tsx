import type { Metadata } from "next";
import { Inter, Bebas_Neue, Montserrat, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import CookieConsent from "@/components/global/CookieConsent";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.brandmagicz.com"),
  title: "Brand Magicz | Logic Makes Magicz.",
  description:
    "We engineer brilliant logic and breathtaking design to naturally attract and inspire audiences. End-to-end branding, identity, digital ecosystems.",
  keywords: [
    "branding agency",
    "brand identity",
    "digital marketing",
    "logo design",
    "web design",
    "Brand Magicz",
  ],
  authors: [{ name: "Brand Magicz" }],
  creator: "Brand Magicz",
  openGraph: {
    title: "Brand Magicz | Logic Makes Magicz.",
    description:
      "We engineer brilliant logic and breathtaking design to naturally attract and inspire audiences.",
    type: "website",
    url: "https://www.brandmagicz.com",
    siteName: "Brand Magicz",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Brand Magicz — Logic Makes Magicz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Magicz | Logic Makes Magicz.",
    description:
      "We engineer brilliant logic and breathtaking design to naturally attract and inspire audiences.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://www.brandmagicz.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable} ${montserrat.variable} ${caveat.variable} font-sans antialiased`}>
      <head>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-988HSXHPZP"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-988HSXHPZP');
          `}
        </Script>

        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1489324879523950');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-white text-neutral-900 selection:bg-yellow-500/30">
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1489324879523950&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">
            {children}
          </div>
          <Footer />
          <CookieConsent />
        </div>
      </body>
    </html>
  );
}
