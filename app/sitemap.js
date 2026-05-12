import { siteConfig } from "@/lib/site";

const routes = ["", "/services", "/about", "/contact"];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
