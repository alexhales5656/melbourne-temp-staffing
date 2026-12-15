import "./globals.css";
import {
  SITE_URL,
  SITE_NAME,
  LOCALE,
  TITLE,
  DESCRIPTION,
  HERO,
  DATE_PUBLISHED,
  DATE_MODIFIED,
} from "../lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  verification: { google: "<meta name="google-site-verification" content="XnCuyWNceYxVYXTHNUCW5zPKr65MoOmsQMyewxMbqWQ" />" },  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "article",
    locale: "en_AU",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: DATE_PUBLISHED,
    modifiedTime: DATE_MODIFIED,
    images: [{ url: HERO.src, alt: HERO.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO.src],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang={LOCALE}>
      <body>{children}</body>
    </html>
  );
}
