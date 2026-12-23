import { metadataFor } from "@/config/meta";
import "./globals.css";

export const metadata = metadataFor(
  "Aman Kumar | Independent Full-Stack Developer",
  "Aman Kumar builds SaaS products, dashboards, responsive interfaces and reliable backend systems. Explore real product work and discuss a project.",
  "/",
);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
