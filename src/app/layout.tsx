import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "../styles/globals.css";
import { SmoothCursor } from "@/components/basic/smooth-cursor";
import { ProjectDrawer } from "@/components/basic/project-drawer";
import Analytics from "@/utils/analytics";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const description =
  "Apoorva Kumari is a multidisciplinary designer specializing in UI/UX, branding, 2D/3D design, and research. She works at the intersection of people, tech, and business — turning ideas into experiences.";

export const metadata: Metadata = {
  metadataBase: new URL("https://apoorva.studio"),
  title: {
    default: "Apoorva Kumari | Multidisciplinary Designer",
    template: "%s | Apoorva Kumari",
  },
  description,
  keywords: [
    "Apoorva Kumari",
    "multidisciplinary designer",
    "UI UX designer",
    "branding",
    "3D visualization",
    "graphic design",
    "portfolio",
    "NIFT Kolkata",
    "fashion communication",
    "visual design",
  ],
  authors: [{ name: "Apoorva Kumari", url: "https://apoorva.studio" }],
  creator: "Apoorva Kumari",
  openGraph: {
    type: "website",
    url: "https://apoorva.studio",
    title: "Apoorva Kumari | Multidisciplinary Designer",
    description:
      "Multidisciplinary designer working at the intersection of people, tech, and business. Specializing in UI/UX, branding, 2D/3D design.",
    siteName: "Apoorva Kumari",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Apoorva Kumari — Multidisciplinary Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apoorva Kumari | Multidisciplinary Designer",
    description:
      "Multidisciplinary designer working at the intersection of people, tech, and business.",
    images: ["/twitter-image"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "design",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Apoorva Kumari",
  url: "https://apoorva.studio",
  email: "hey@apoorva.studio",
  jobTitle: "Multidisciplinary Designer",
  sameAs: ["https://www.linkedin.com/in/extrovert-designer/"],
  description,
  knowsAbout: [
    "UI/UX Design",
    "Branding",
    "3D Visualization",
    "Graphic Design",
    "Fashion Communication",
    "2D Illustration",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "National Institute of Fashion Technology, Kolkata",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={nunito.variable}>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothCursor />
        <main data-vaul-drawer-wrapper className="bg-background">
          {children}
          <ProjectDrawer />
        </main>
      </body>
    </html>
  );
}
