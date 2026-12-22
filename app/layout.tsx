import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./portfolio.css";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import InlineScript from "../components/InlineScript";
import { SIDEBAR_SCRIPT } from "../lib/sidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Benedict Formarejo",
  description: "Benedict Formarejo is an IT student and web developer in Davao City, Philippines, building web apps and learning generative AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={SIDEBAR_SCRIPT} />
      </head>
      <body className="min-h-full flex flex-col"><Sidebar />
<main className="main">
  {children}
  <Footer />
</main></body>
    </html>
  );
}
