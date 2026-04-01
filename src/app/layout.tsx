import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "NutriByte | Intelligent AI Nutrition Assistant",
  description: "Decode your food in seconds. AI-powered insights with local-first scanning, built for your health roadmap.",
  openGraph: {
    title: "NutriByte | Join the AI Nutrition Revolution",
    description: "Personalized dietary insights with Privacy-First AI.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased selection:bg-brand-100 selection:text-brand-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
