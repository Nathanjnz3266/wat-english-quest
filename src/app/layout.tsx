import type { Metadata } from "next";
import "./globals.css";
import "./auth.css";

export const metadata: Metadata = {
  title: "WAT English Quest | English for Work & Travel USA",
  description: "Build practical English for your Work & Travel USA journey, from English foundations to J-1 interview and workplace communication.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
