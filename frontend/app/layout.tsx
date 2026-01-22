import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

// GenZ Vibe Font
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SN Sea Foods | The Freshest Catch",
  description: "Premium seafood agency delivering ocean-fresh vibes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} antialiased bg-[#0a0a0f] text-white selection:bg-[#ccff00] selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
