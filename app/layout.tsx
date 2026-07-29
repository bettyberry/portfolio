import '@/app/globals.css';
import { ThemeProvider } from 'next-themes';
import { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/components/Navbar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Betelhem Tekle – Junior Developer',
  description: 'Premium developer portfolio showcasing high-performance architectures and editorial UI design.',
  openGraph: {
    title: 'Betelhem Tekle Portfolio',
    description: 'Premium developer portfolio built with Next.js, Tailwind CSS, Framer Motion, and shadcn/ui.',
    url: 'https://betelhem-portfolio.vercel.app',
    siteName: 'Betelhem Tekle',
    images: [{ url: '/portrait.jpg', width: 1200, height: 630, alt: 'Betelhem Tekle' }],
    locale: 'en_US',
    type: 'website',
  },
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main className="min-h-screen">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
