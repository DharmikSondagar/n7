const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  isDev: process.env.NODE_ENV === "development",
  isProd: process.env.NODE_ENV === "production",
  app: {
    name: process.env.NEXT_PUBLIC_APP_NAME ?? "N7",
    description:
      process.env.NEXT_PUBLIC_APP_DESCRIPTION ??
      "We drive innovation and growth, provide seamless customer experience and operational excellence.",
    url: appUrl,
  },
  server: {
    apiSecretKey: process.env.API_SECRET_KEY,
  },
} as const;
