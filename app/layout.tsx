import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import Cursor from '@/components/ui/Cursor';
import { organizationSchema, websiteSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    default: 'Logitrix Solutions — We Build. We Automate. We Scale.',
    template: '%s | Logitrix Solutions',
  },
  description:
    'Premium digital agency in Pakistan specializing in web development, app development, AI automation, SAAS development, and digital strategy.',
  keywords:
    'digital agency Pakistan, web development agency, app development Lahore, AI automation agency, SAAS development Pakistan, Logitrix Solutions',
  authors: [{ name: 'Logitrix Solutions', url: 'https://logitrixsolutions.com' }],
  creator: 'Logitrix Solutions',
  publisher: 'Logitrix Solutions',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://logitrixsolutions.com'),
  openGraph: {
    type: 'website',
    siteName: 'Logitrix Solutions',
    title: 'Logitrix Solutions — We Build. We Automate. We Scale.',
    description: 'Premium digital agency in Pakistan — Web, App, AI & SAAS Development.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@logitrixsolutions',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  verification: {
    google: 'your-google-site-verification-token',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema()),
          }}
        />
      </head>
      <body className="bg-background antialiased">
        <Cursor />
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#232322',
              color: '#d4af37',
              border: '1px solid rgba(212,175,55,0.3)',
              fontFamily: 'Inter, sans-serif',
            },
            success: {
              iconTheme: { primary: '#ffd700', secondary: '#000' },
            },
          }}
        />
      </body>
    </html>
  );
}
