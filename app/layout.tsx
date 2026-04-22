import { Inknut_Antiqua } from 'next/font/google';
import './globals.css';

const inknut = Inknut_Antiqua({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '700', '800', '900'],
  variable: '--font-heading' 
});

export const metadata = {
  title: 'Hempress Place | The Home of Quality Essentials',
  description: 'Lagos premier destination for vibrant luxury in household essentials, wholesale, and dropshipping academy.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inknut.variable} ${inknut.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}