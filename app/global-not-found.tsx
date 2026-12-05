import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 - Page Not Found | Portfolio Nexus",
  description: "The page or signal you are looking for has been moved, renamed, or does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#030303] text-white">
        <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#030303] px-6 text-white">
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-160 w-160 -translate-x-1/2 -translate-y-1/2 bg-blue-500/10 blur-[180px]" />
          <div className="pointer-events-none absolute left-1/3 top-1/3 -z-10 h-96 w-96 bg-purple-500/10 blur-[150px]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px]" />

          <div className="relative z-10 max-w-lg text-center">
            <div className="mb-8 inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/3 p-4 shadow-2xl backdrop-blur-md">
              <Compass className="h-10 w-10 animate-pulse text-blue-400" aria-hidden="true" />
            </div>

            <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-blue-400">
              404 - PAGE NOT FOUND
            </p>

            <h1 className="mb-4 text-4xl font-bold tracking-tighter text-white sm:text-6xl">
              Lost in orbit.
            </h1>

            <p className="mx-auto mb-10 max-w-md text-base font-light leading-relaxed text-zinc-400">
              The page or signal you are looking for has been moved, renamed, or does not exist in this universe.
            </p>

            <Link href="/" className="premium-button premium-button--primary px-8 py-4 font-semibold">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Nexus Home</span>
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
