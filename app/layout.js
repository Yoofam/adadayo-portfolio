import './globals.css';
import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { site } from '@/data/site';

// Display: warm, slightly quirky serif for the name + section headings.
const display = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

// Body: neutral, highly legible sans.
const sans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

// Labels: small monospace for dates, tags and status text.
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
});

const pageTitle = `${site.name} — Frontend developer`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pageTitle,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    siteName: site.name,
    title: pageTitle,
    description: site.description,
    // PLACEHOLDER: drop a 1200x630 image at this path when artwork is ready.
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: `${site.name} portfolio`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: site.description,
    images: ['/images/og-default.png'],
  },
};

// Next.js 14 recommends exporting viewport separately from metadata.
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E4E4E1',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} bg-paper font-sans text-ink antialiased`}
      >
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {/* Without JS, reveal wrappers are forced visible. */}
        <noscript>
          <style>{`.reveal-hidden{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
