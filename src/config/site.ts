export const siteConfig = {
  name: "DailyTools",
  tagline: "One place. Every tool you need.",
  description: "Free, practical browser-based utilities for everyday work.",
  repository: "https://github.com/T-D-Organization/Daily-Tools",
  // Set NEXT_PUBLIC_SITE_URL to the deployed origin before publishing.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;
