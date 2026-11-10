/* The public address of the site; set NEXT_PUBLIC_SITE_URL when a custom
 * domain is connected. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://brains-balance.vercel.app").replace(/\/$/, "");
