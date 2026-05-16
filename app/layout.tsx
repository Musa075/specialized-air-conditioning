import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { MobileContactBar } from "@/components/layout/MobileContactBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Specialized Air Conditioning | Fresno HVAC Experts",
  description: "Family-owned & operated HVAC company in Fresno, CA. 35+ years of experience in AC repair, installation, and heating services. Fast same-day service available.",
  keywords: ["HVAC Fresno CA", "AC Repair Fresno", "Air Conditioning Repair Fresno", "Heating Repair Fresno", "HVAC Contractor Fresno"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} font-sans min-h-full flex flex-col overflow-x-hidden`}>
        <AnnouncementBar />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <MobileContactBar />
      </body>
    </html>
  );
}
