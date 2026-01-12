import type { Metadata } from "next";
import { Raleway, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Diafanís Navigation Bar",
  description: "A sleek and modern navigation bar component built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${poppins.variable} antialiased`}>

                {/* Background Video */}
        <video className="bg-video" autoPlay loop muted playsInline>
          <source src="/wall.mp4" type="video/mp4" />
        </video>

        <Navbar />

        {/* Offset for fixed navbar */}
        <main className="pt-42 relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
