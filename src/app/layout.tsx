import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LeadSpot AI - AI Assistant for Home Service Businesses',
  description: 'Meet Jack, your AI assistant that handles calls, books appointments, answers texts & emails, and generates leads 24/7 for HVAC, plumbing, roofing, and home service businesses.',
  keywords: 'AI assistant, HVAC, plumbing, home services, lead generation, appointment booking, voice AI',
  openGraph: {
    title: 'LeadSpot AI - Never Miss Another Lead',
    description: 'AI-powered assistant that answers calls, books appointments, and generates leads 24/7',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
