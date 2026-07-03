import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, DM_Sans, UnifrakturMaguntia } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const logo = Cinzel({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const blackletter = UnifrakturMaguntia({
  variable: "--font-blackletter",
  subsets: ["latin"],
  weight: "400",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Blackletter Print Co. — Wide Format Printing",
  description:
    "Premium wide format printing. Banners, vehicle wraps, trade show graphics, and fine art reproduction.",
  openGraph: {
    title: "Blackletter Print Co. — Wide Format Printing",
    description:
      "Premium wide format printing. Banners, vehicle wraps, trade show graphics, and fine art reproduction.",
    images: ["/logos/blackletter_banner_invert.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${logo.variable} ${blackletter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden">{children}</body>
    </html>
  );
}