import type { Metadata } from "next";
import { Barlow_Condensed, Montserrat } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "SLAM Fitness Madambakkam | Premium Unisex Gym & Fitness Centre",
  description: "Experience world-class training, expert coaching, 45-day body transformation challenges, HIIT, and strength conditioning at SLAM Fitness Madambakkam, Chennai. Start your transformation today.",
  openGraph: {
    title: "SLAM Fitness Madambakkam | Premium Unisex Gym",
    description: " Chennai's premier unisex gym featuring certified coaching and elite transformation challenges.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${barlowCondensed.variable} ${montserrat.variable} font-sans bg-zinc-950 text-zinc-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

