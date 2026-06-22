import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "./components";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--display", weight: ["500", "600", "700"] });
const sans = Manrope({ subsets: ["latin"], variable: "--sans" });

export const metadata: Metadata = { title: { default: "Vanshera | Elevated Everyday Essentials", template: "%s | Vanshera" }, description: "Discover thoughtful skincare and home essentials from Vanshera, available securely through Amazon UK." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0b0e0b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${display.variable} ${sans.variable}`}><Header/><main>{children}</main><Footer/></body></html>;
}
