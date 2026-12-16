import './globals.css';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import { TripProvider } from '@/lib/TripContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { BUSINESS } from '@/lib/data';
import { SITE_URL, absolute, DEFAULT_TITLE, DEFAULT_DESC, KEYWORDS } from '@/lib/seo';

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display', display: 'swap' });
const body = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' });

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#fbfaf6' };

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${BUSINESS.name}` },
  description: DEFAULT_DESC,
  keywords: KEYWORDS,
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.name }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  category: 'travel',
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: { type: 'website', locale: 'en_IN', siteName: BUSINESS.name, title: DEFAULT_TITLE, description: DEFAULT_DESC },
  twitter: { card: 'summary_large_image', title: DEFAULT_TITLE, description: DEFAULT_DESC },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  // add your Google Search Console token in .env.local: NEXT_PUBLIC_GOOGLE_VERIFICATION=xxxx
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } } : {}),
};

const business = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': absolute('/#business'),
  name: BUSINESS.name,
  url: SITE_URL,
  description: DEFAULT_DESC,
  image: absolute('/opengraph-image'),
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  priceRange: '₹₹',
  address: { '@type': 'PostalAddress', streetAddress: 'Near Mahabodhi Temple', addressLocality: 'Bodh Gaya', addressRegion: 'Bihar', postalCode: '824231', addressCountry: 'IN' },
  areaServed: ['Bodh Gaya', 'Gaya', 'Rajgir', 'Nalanda', 'Pawapuri', 'Patna'],
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <JsonLd data={business} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-midnight">Skip to content</a>
        <TripProvider>
          <Navbar />
          <main id="main" className="pt-20">{children}</main>
          <Footer />
        </TripProvider>
      </body>
    </html>
  );
}
