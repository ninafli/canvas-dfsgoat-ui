import Image from "next/image";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LineupGoat - DFS Lineup Optimization",
  description: "Maximum Control. Maximum Edge.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="container-narrow py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Replace the placeholder circle with your logo image */}
            <Image
              src="/logos/lineupgoat.svg"
              alt="LineupGoat logo"
              width={40}
              height={40}
              priority
            />
            <div className="text-xl font-extrabold uppercase tracking-wide">
              <span>lineup</span>
              <span className="text-[color:theme(colors.brand.accent)]">
                goat
              </span>
            </div>
          </div>
          <a href="#pricing" className="btn-outline">
            Get Started
          </a>
        </header>
        {children}
        <footer className="container-narrow py-12 text-sm text-white/70">
          © {new Date().getFullYear()} LineupGoat. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
