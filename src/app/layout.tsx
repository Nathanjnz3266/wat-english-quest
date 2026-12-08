import type { Metadata } from "next";
import "./globals.css";
import "./auth.css";
import "./theme.css";
import "./responsive.css";
import "./microphone-practice.css";
import "./employer-speaking-test.css";
import ThemeInitializer from "@/components/theme-initializer";

export const metadata: Metadata = {
  title: "WAT English Quest | English for Work & Travel USA",
  description: "Build practical English for your Work & Travel USA journey, from English foundations to J-1 interview and workplace communication.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><ThemeInitializer />{children}</body></html>;
}
