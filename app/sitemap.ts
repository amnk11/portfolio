import { site } from "@/config/meta";
import { projects } from "@/config/portfolio";
export default function sitemap() {
  return [
    "/",
    "/resume",
    ...Object.keys(projects).map((k) => "/projects/" + k),
  ].map((path) => ({ url: site + path }));
}
