
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/archivo";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

const title = "Muhammad Saim | Software Developer & AI Solutions Developer";
const description =
  "Muhammad Saim is a software developer specializing in modern web applications, MERN stack development, and AI-powered solutions.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.muhammadsaim.me"),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Muhammad Saim" }],
  creator: "Muhammad Saim",
  publisher: "Muhammad Saim",
  keywords: [
    "Muhammad Saim",
    "Muhammad Saim Developer",
    "Muhammad Saim Portfolio",
    "Software Developer",
    "Web Developer",
    "AI Solutions Developer",
    "MERN Stack Developer",
    "Web Development",
    "AI Development",
    "React",
    "Next.js",
    "RAG",
  ],
  openGraph: {
    title,
    description,
    url: "https://www.muhammadsaim.me",
    siteName: "Muhammad Saim Portfolio",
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
