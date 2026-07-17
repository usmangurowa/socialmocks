import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "@/app/styles.css";

import { Providers } from "@/components/providers";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { ThemeProvider } from "@turbo/ui/theme";
import { Toaster } from "@turbo/ui/toast";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://turbo.app"),
  title: "SocialMocks - Create Realistic Chat Mockups",
  description:
    "Design realistic WhatsApp, iMessage, and Instagram DM mockups in your browser. Customize messages, participants, and device chrome, then export as PNG.",
  openGraph: {
    title: "SocialMocks - Create Realistic Chat Mockups",
    description:
      "Design realistic WhatsApp, iMessage, and Instagram DM mockups in your browser. Customize messages, participants, and device chrome, then export as PNG.",
    url: "https://turbo.app",
    siteName: "SocialMocks",
  },
  twitter: {
    card: "summary_large_image",
    site: "@turbo",
    creator: "@turbo",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakartaSans.className} ${jakartaSans.variable} antialiased`}
      >
        <ThemeProvider>
          <NuqsAdapter>
            <Providers>
              {children}
              <SpeedInsights />
              <Analytics />
            </Providers>
          </NuqsAdapter>

          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
