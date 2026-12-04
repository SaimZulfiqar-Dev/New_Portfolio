import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/archivo";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

const title = "Muhammad Saim — Software Developer | Web & AI Solutions";
const description =
  "Portfolio of Muhammad Saim, a software developer building modern web applications and AI-powered solutions.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Muhammad Saim" }],
  keywords: [
    "Muhammad Saim",
    "Software Developer",
    "Web Development",
    "AI Development",
    "React",
    "Next.js",
    "RAG",
  ],
  openGraph: {
    title,
    description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf8f4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}