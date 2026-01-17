import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Fitness & Coaching App",
  description: "Your personal fitness and coaching companion",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} font-sans antialiased bg-background text-foreground min-h-screen flex justify-center`}
      >
        <main className="w-full max-w-md min-h-screen relative shadow-2xl overflow-x-hidden bg-background">
          <div className="pb-32 min-h-screen px-6 pt-8">
            {children}
          </div>
          <BottomNav />
        </main>
      </body>
    </html>
  );
}


