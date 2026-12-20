import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import "./globals.css";
import Providers from '@/components/Providers';
import TopNav from '@/components/navbar/TopNav';
import { auth } from '@/auth';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const body = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'OreOfeSa',
    template: '%s · OreOfeSa',
  },
  description: 'Meet people, see who is online right now, and start a real conversation.',
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3F5F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0A1210' },
  ],
};

// Runs before first paint so the saved (or system) theme is applied with no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('nm-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}var r=document.documentElement;r.classList.remove('light','dark');r.classList.add(t);r.style.colorScheme=t}catch(e){}})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  const userId = session?.user?.id || null;
  const profileComplete = session?.user.profileComplete as boolean;

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers userId={userId} profileComplete={profileComplete}>
          <a href='#main' className='nm-skip'>Skip to content</a>
          <TopNav />
          <main id='main' className='nm-main'>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
