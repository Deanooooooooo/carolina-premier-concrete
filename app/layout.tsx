import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://deanooooooooo.github.io/carolina-premier-concrete"),
  title: "Carolina Premier Concrete | Concrete Contractor in Wendell NC",
  description:
    "Concrete estimates around Wendell and Raleigh for driveways, patios, sidewalks, foundations, repairs and stamped concrete.",
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "Carolina Premier Concrete | Concrete Contractor in Wendell NC",
    description:
      "Driveway, patio, sidewalk, foundation, repair and stamped concrete enquiries around Raleigh and Wendell.",
    url: "https://deanooooooooo.github.io/carolina-premier-concrete/",
    images: ["/assets/carolina-hero-driveway.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carolina Premier Concrete | Concrete Contractor in Wendell NC",
    description:
      "Concrete estimates around Wendell and Raleigh for driveways, patios, sidewalks, foundations, repairs and stamped concrete.",
    images: ["/assets/carolina-hero-driveway.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
