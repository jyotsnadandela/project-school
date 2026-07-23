import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const appName = process.env.NEXT_PUBLIC_APP_NAME || "Project School";

export const metadata: Metadata = {
  title: `${appName} | EduSearch Hyderabad`,
  description:
    "Find affordable schools with good playgrounds in Hyderabad and nearby areas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${inter.variable} min-h-screen bg-background text-on-surface antialiased`}
      >
        <ClerkProvider afterSignOutUrl="/">
          <Header />
          <div className="pb-28 md:pb-12">{children}</div>
          <BottomNav />
        </ClerkProvider>
      </body>
    </html>
  );
}
