import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter as FontSans } from "next/font/google";
import { cn } from '@/lib/utils';
import { Analytics } from "@vercel/analytics/react"
import { AuthProvider } from '@/providers/auth-provider';
import { NeuralDock } from '@/components/layout/neural-dock';

export const metadata: Metadata = {
  title: 'Nexora',
  description: 'An AI-enabled personalized guidance system for vocational pathways.',
};

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased",
        fontSans.variable
      )}>
        <AuthProvider>
          {children}
          <NeuralDock />
        </AuthProvider>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
