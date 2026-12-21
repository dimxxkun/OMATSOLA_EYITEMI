export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://omatsola-eyitemi.vercel.app"
).origin;

export const cvPath = "/Omatsola-Eyitemi-CV.pdf";
