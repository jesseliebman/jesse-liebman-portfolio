/** Where the site is published. Every absolute address on it starts with this. */
export const SITE_URL = "https://jesseliebman.github.io/jesse-liebman-portfolio/";

/** The public address of a built page: "stories/x/index.html" is served at ".../stories/x/". */
export const address = (page: string): string => SITE_URL + page.replace(/(^|\/)index\.html$/, "$1");

export function sitemap(pages: Iterable<string>): string {
  const urls = [...pages].map(address).sort().map((a) => `  <url><loc>${a}</loc></url>\n`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("")}</urlset>\n`;
}
