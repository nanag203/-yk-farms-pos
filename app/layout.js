import { Poppins } from 'next/font/google';
import './globals.css';
import InactivityLogout from '../components/InactivityLogout';
import SmoothScroll from '../components/SmoothScroll';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata = {
  title: 'YK Farms POS',
  description: 'Growing Quality, Feeding the Future',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'YK Farms POS',
  },
  icons: {
    icon: '/IMG_2335.jpeg',
    apple: '/IMG_2335.jpeg',
  },
};

export const viewport = {
  themeColor: '#26472d',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-body bg-cream text-ink`}>
        <InactivityLogout />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
