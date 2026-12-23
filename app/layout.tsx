import { metadataFor } from "@/config/meta";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  style: "italic",
});

export const metadata = metadataFor(
  "Aman Kumar | Full-Stack Developer",
  "Aman Kumar builds SaaS MVPs, dashboards and API integrations and fixes existing web apps. See engineering examples and discuss a remote project.",
  "/",
);
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={plusJakarta.variable + " " + instrumentSerif.variable}
    >
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
