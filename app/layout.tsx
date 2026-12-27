import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: SITE_TITLE, template: `%s — ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ['computer science','technology','artificial intelligence','programming','cybersecurity','databases','web development','systems'],
  authors: [{ name: 'MetroDevice Editorial', url: `${SITE_URL}/authors/metrodevice-editorial/` }],
  creator: 'MetroDevice Editorial', publisher: SITE_NAME,
  category: 'technology', referrer: 'origin-when-cross-origin',
  formatDetection: { email: false, address: false, telephone: false },
  icons: { icon: [{url:'/icon.svg',type:'image/svg+xml'}], apple: [{url:'/apple-icon.png',sizes:'180x180',type:'image/png'}], shortcut: ['/icon.svg'] },
  manifest: '/manifest.webmanifest',
  alternates: { canonical: `${SITE_URL}/`, languages: { en: `${SITE_URL}/`, 'x-default': `${SITE_URL}/` } },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : {},
  },
};

export const viewport: Viewport = { themeColor: '#c8f169' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="dns-prefetch" href="https://www.googletagmanager.com"/><link rel="dns-prefetch" href="https://meridianparagon.com"/>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&amp;family=DM+Sans:wght@400;500;600;700;800&amp;family=Manrope:wght@400;500;600;700;800&amp;display=swap"/>
  </head><body><Script src="https://www.googletagmanager.com/gtag/js?id=G-KH8VDJWDBY" strategy="afterInteractive"/><Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-KH8VDJWDBY');`}</Script><Header/>{children}<Footer/></body></html>;
}
