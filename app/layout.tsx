import { Inknut_Antiqua, Inter } from 'next/font/google';
import './globals.css';

const heading = Inknut_Antiqua({ 
  subsets: ['latin'], 
  weight: ['300', '400', '700', '900'],
  variable: '--font-heading' 
});
const body = Inter({ 
  subsets: ['latin'], 
  variable: '--font-body' 
});

export const metadata = {
  title: 'Hempress Place | Quality Kitchen & Home Essentials',
  description: 'Lagos premier destination for high-end kitchen utensils and bespoke souvenir collections.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}