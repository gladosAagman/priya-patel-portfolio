import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ThemeProvider, themeInitScript } from "@/components/theme";
import { ClientOnly } from "@/components/ClientOnly";
import { CursorFollower } from "@/components/ui/cursor-follower";

const DESCRIPTION =
  "Portfolio of Payal Patel — Electronics & Communication Engineer and API Process Executive building web, embedded, IoT and backend-integrated systems in Jabalpur, India.";

export const metadata: Metadata = {
  title: "Payal Patel — ECE Engineer & API Process Executive",
  description: DESCRIPTION,
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "Payal Patel — ECE Engineer & Developer Portfolio",
    description: DESCRIPTION,
    type: "profile",
  },
  twitter: { card: "summary_large_image", title: "Payal Patel — Developer Portfolio", description: DESCRIPTION },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
        <ThemeProvider>
          <ClientOnly>
            <CursorFollower />
          </ClientOnly>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
