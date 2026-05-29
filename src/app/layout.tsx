import "./globals.css";

import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import type { Metadata, Viewport } from "next";

import { fontVariables } from "@/lib/fonts";
import { siteMetadata, siteViewport } from "@/lib/metadata";
import { AppProviders } from "@/providers";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <InitColorSchemeScript attribute="class" defaultMode="system" />
      </head>
      <body className="min-h-full" suppressHydrationWarning>
        <AppProviders>
          <>{children}</>
        </AppProviders>
      </body>
    </html>
  );
}
