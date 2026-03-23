import './globals.css';
import Navbar from '@/app/component/navbar';
import Footer from '@/app/component/footer';
export const metadata = {
  title: 'Graphyte Consulting | Software, Finance & Construction',
  description: 'Integrated Excellence in Software, Finance, and Construction.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased text-gray-800">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}