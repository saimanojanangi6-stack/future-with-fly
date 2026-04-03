import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Future with Fly - Your Gateway to Global Education',
  description: 'Expert guidance for international education. Study abroad at top universities worldwide with comprehensive visa and admission support.',
  keywords: 'study abroad, international education, student visa, university admissions, overseas education consultancy',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}