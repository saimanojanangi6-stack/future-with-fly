import { Inter } from 'next/font/google';
import './globals.css';
import SplashScreen from '@/components/SplashScreen';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Future with Fly - Your Gateway to Global Education',
  description: 'Expert guidance for international education',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}