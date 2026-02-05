import { Inter } from "next/font/google";
import "./globals.css";

// 1. Configure the font
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter", // Useful if you want to use it in Tailwind
});

export const metadata = {
  title: "Moussa Balla Togola",
  description:
    "Engineering student specializing in Applied AI, Machine Learning, and Intelligent Systems. Building production-ready AI applications and scalable backend systems.",
  keywords: [
    "AI Engineering",
    "Machine Learning",
    "Full Stack Development",
    "Computer Vision",
    "NLP",
    "Portfolio",
  ],
  authors: [{ name: "Moussa Balla Togola" }], // Updated to your name
  openGraph: {
    type: "website",
    title: "Moussa Balla Togola",
    description: "Applied AI & Machine Learning Engineer",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
