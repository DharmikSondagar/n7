import type { Metadata, Viewport } from "next";

import { env } from "@/lib/env";
import { tokens } from "@/theme/tokens";

const APP_NAME = env.app.name;
const APP_TAGLINE = "The new foundation of modern banking";

export const siteMetadata: Metadata = {
  metadataBase: new URL(env.app.url),
  applicationName: APP_NAME,
  title: {
    default: `${APP_NAME} — ${APP_TAGLINE}`,
    template: `%s · ${APP_NAME}`,
  },
  description: env.app.description,
  keywords: [
    "N7",
    "digital banking",
    "core banking",
    "fintech",
    "financial services",
    "banking innovation",
    "API banking",
    "loan management",
    "operational excellence",
    "customer experience",
  ],
  authors: [{ name: APP_NAME }],
  creator: APP_NAME,
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon.svg",
  },
  formatDetection: { telephone: false, email: false, address: false },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_NAME,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: APP_NAME,
    title: `${APP_NAME} — ${APP_TAGLINE}`,
    description: env.app.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} — ${APP_TAGLINE}`,
    description: env.app.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: tokens.color.background.light },
    { media: "(prefers-color-scheme: dark)", color: tokens.color.background.dark },
  ],
};
