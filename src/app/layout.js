import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "Darwin",
  description: "Website Creator",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" 
    className={`${manrope.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
