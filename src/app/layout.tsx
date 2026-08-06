import type { Metadata } from 'next';
import { Inter, League_Spartan } from 'next/font/google';
import './globals.css';
import './vanilla-menu.css';
import Header from '@/components/ui/header';
import SmoothScroll from '@/components/smooth-scroll';
import PremiumMenu from '@/components/ui/premium-menu';
import PageTransition from '@/components/page-transition';
import StartupRedirect from '@/components/startup-redirect';
import ScrollLogic from '@/components/ui/scroll-logic';
import { LanguageProvider } from '@/context/LanguageContext';
import { cookies } from 'next/headers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const brand = League_Spartan({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-brand',
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const lang = cookieStore.get('siteLanguage')?.value === 'am' ? 'am' : 'en';
  if (lang === 'am') {
    return {
      title: 'IPCOM ቴክኖሎጂዎች | ጎ ሞዱላር',
      description: 'ለወደፊቱ የተዘጋጀ የንግድ አስፈላጊ አካባቢዎች።',
    };
  }
  return {
    title: 'IPCOM Technologies | Go Modular',
    description: 'Business critical environments designed for the future.',
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${brand.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // 1. Suppress console.error
                const originalConsoleError = console.error;
                console.error = function(...args) {
                  const msg = args.map(String).join(' ');
                  if (msg.includes('Talisman') || msg.includes('chrome-extension')) return;
                  originalConsoleError.apply(console, args);
                };

                // 2. Global Error Handler (Capture Phase)
                window.addEventListener('error', function(e) {
                  if (e.message?.includes('Talisman') || e.filename?.includes('chrome-extension')) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                  }
                }, true);

                // 3. Promise Rejection Handler (Capture Phase)
                window.addEventListener('unhandledrejection', function(e) {
                  if (e.reason?.message?.includes('Talisman') || e.reason?.stack?.includes('chrome-extension')) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                  }
                }, true);
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased bg-white text-black" suppressHydrationWarning>

        <LanguageProvider>
          <div
            className="scroll-container"
            style={{
              height: '100vh',
              overflowY: 'auto',
              pointerEvents: 'auto',
              /* scrollSnapType: 'y mandatory', REMOVED to allow smooth free scrolling */
              scrollBehavior: 'smooth',
              scrollPaddingTop: '80px'
            }}
          >
            <SmoothScroll>
              <StartupRedirect />
              <Header />
              {/* <PremiumMenu /> */}
              <div className="vm-content">
                <PageTransition>
                  {children}
                </PageTransition>
              </div>
              <footer className="w-full bg-white pt-4 pb-10 flex items-center justify-center">
                <p className="text-[13px] md:text-sm font-semibold text-neutral-600 tracking-wide">
                  © 2026 IPCOM Technologies. All rights reserved.
                </p>
              </footer>
            </SmoothScroll>
          </div>
          <ScrollLogic />
        </LanguageProvider>

      </body>
    </html>
  );
}
