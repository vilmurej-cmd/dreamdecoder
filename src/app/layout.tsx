import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "DREAM DECODER — AI Dream Interpreter", description: "Your subconscious is speaking. Let's listen. AI-powered dream interpretation." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col bg-[#0B1121] text-[#F8FAFC] font-sans">{children}</body></html>;
}
