import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHAP! — Japanese Speaking & Pronunciation",
  description:
    "Learn to speak Japanese with AI-powered conversation practice and slow audio playback. Perfect for tourists and beginners.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-[var(--color-surface-alt)]">
        {children}
      </body>
    </html>
  );
}
