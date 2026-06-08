import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import GKAssistant from '@/components/GKAssistant';
import { SITE_URL } from '@/config/api';

const siteUrl = SITE_URL;
const socialImage = process.env.NEXT_PUBLIC_SOCIAL_IMAGE_URL || 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80';
const logoUrl = process.env.NEXT_PUBLIC_LOGO_URL || 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1200&q=80';

export const metadata: Metadata = {
  title: 'Gyan Kunj Evening Classes | Daudnagar, Bihar',
  description: 'Premium coaching institute in Daudnagar, Aurangabad, Bihar for Classes 6-12 (Science & Commerce). Built on discipline, personal attention, and proven academic results.',
  keywords: 'Gyan Kunj Evening Classes, Daudnagar coaching institute, Aurangabad Bihar tuition, board exam preparation Bihar, classes 6 to 12 coaching, science stream, commerce stream',
  authors: [{ name: 'Gyan Kunj Academic Team' }],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Gyan Kunj Evening Classes | Daudnagar, Bihar',
    description: 'Quality Education. Personal Attention. Proven Results. Daudnagar\'s premium coaching institute for Classes 6-12 school curriculum and board preparation.',
    url: siteUrl,
    images: [socialImage],
    siteName: 'Gyan Kunj Evening Classes',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gyan Kunj Evening Classes | Daudnagar, Bihar',
    description: 'Providing premium educational coaching and mentorship to students from Classes 6-12 in Aurangabad, Bihar.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  // Structured Data (JSON-LD) for Local Business and Educational Organization
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${siteUrl}/#organization`,
        'name': 'Gyan Kunj Evening Classes',
        'url': siteUrl,
        'logo': logoUrl,
        'description': 'Building Strong Foundations for Academic Excellence. Premium coaching classes for school curriculums and board examinations (Classes 6-12).',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Gyan Kunj Evening Classes',
          'addressLocality': 'Daudnagar',
          'addressRegion': 'Bihar',
          'postalCode': '824113',
          'addressCountry': 'IN'
        }
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#localbusiness`,
        'name': 'Gyan Kunj Evening Classes',
        'image': socialImage,
        'telephone': '+917488787648',
        'email': 'info@gyankunjclasses.com',
        'priceRange': 'INR',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Gyan Kunj Evening Classes',
          'addressLocality': 'Daudnagar',
          'addressRegion': 'Bihar',
          'postalCode': '824113',
          'addressCountry': 'IN'
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': '25.0298',
          'longitude': '84.4005'
        },
        'openingHoursSpecification': {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday'
          ],
          'opens': '15:00',
          'closes': '20:00'
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className="h-full scroll-smooth antialiased"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-brand-text">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
        <GKAssistant />
      </body>
    </html>
  );
}
