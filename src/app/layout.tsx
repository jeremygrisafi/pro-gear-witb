import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Pro Golfer Gear - Professional Golf Equipment Database',
    template: '%s | Pro Golfer Gear',
  },
  description:
    "Discover what's in the bag of professional golfers worldwide. Browse equipment, compare setups, and find the gear used by your favorite players.",
  keywords: [
    'golf',
    'professional golf',
    'golf equipment',
    "what's in the bag",
    'golf clubs',
    'golf gear',
  ],
  authors: [{ name: 'Pro Golfer Gear' }],
  creator: 'Pro Golfer Gear',
  publisher: 'Pro Golfer Gear',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://progeargolf.com',
    siteName: 'Pro Golfer Gear',
    title: 'Pro Golfer Gear - Professional Golf Equipment Database',
    description:
      "Discover what's in the bag of professional golfers worldwide. Browse equipment, compare setups, and find the gear used by your favorite players.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pro Golfer Gear - Professional Golf Equipment Database',
    description:
      "Discover what's in the bag of professional golfers worldwide. Browse equipment, compare setups, and find the gear used by your favorite players.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 dark:bg-gray-900 transition-colors duration-200`}
      >
        <Navbar />
        <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
