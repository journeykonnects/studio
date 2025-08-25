import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Alegreya } from 'next/font/google';

const alegreya = Alegreya({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-alegreya',
});


export const metadata: Metadata = {
  title: 'ಶ್ರೀ ಸುಮುಖ ಗೆಳೆಯರ ಬಳಗ',
  description: 'ನೇ ಮುಖ್ಯರಸ್ತೆ, 2ನೇ ಅಡ್ಡರಸ್ತೆ, ಎಸ್.ವಿ.ಹೆಚ್ ಜಮ್ ಹತ್ತಿರ, ಕಲ್ಯಾಣನಗರ, ಟಿ.ದಾಸರಹಳ್ಳಿ, ಬೆಂಗಳೂರು 560057.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${alegreya.variable}`}>
      <head>
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
