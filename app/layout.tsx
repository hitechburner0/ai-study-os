import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AI Study OS",
  description: "Smart Learning Powered by AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen">

          {/* Top Navbar */}
          <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-white/5">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

              <div>
                <h1 className="text-2xl font-bold text-white">
                  🤖 AI Study OS
                </h1>

                <p className="text-sm text-gray-300">
                  Smart Learning Powered by AI
                </p>
              </div>

              <div className="flex items-center gap-4">

                <div className="glass px-5 py-2">
                  <span className="text-white font-medium">
                    👋 Welcome
                  </span>
                </div>

              </div>

            </div>
          </header>

          {/* Page Content */}
          <main className="max-w-7xl mx-auto px-6 py-8">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}