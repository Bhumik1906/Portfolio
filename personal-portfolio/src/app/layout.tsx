import type { Metadata } from "next";
import "./globals.css";
import { personalInfo } from "@/data/personal";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.portfolioUrl),
  title: "Bhumik Shah — Software Development, Automation & FinTech",
  description:
    "Bhumik Shah is a Computer Science and Business Systems undergraduate exploring software development, financial technology and automation. Discover his projects, experience and professional journey.",
  keywords: [
    "Bhumik Shah",
    "Computer Science and Business Systems",
    "PDEU",
    "Software Development",
    "Robotic Process Automation",
    "FinTech",
    "Web Development",
    "Vadodara",
  ],
  authors: [{ name: personalInfo.fullName, url: personalInfo.portfolioUrl }],
  alternates: {
    canonical: personalInfo.portfolioUrl,
  },
  openGraph: {
    type: "website",
    url: personalInfo.portfolioUrl,
    title: "Bhumik Shah — Software Development, Automation & FinTech",
    description:
      "Computer Science and Business Systems undergraduate exploring software development, financial technology and automation.",
    siteName: personalInfo.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhumik Shah — Software Development, Automation & FinTech",
    description:
      "Software development, business automation, and financial technology portfolio.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.fullName,
    url: personalInfo.portfolioUrl,
    email: `mailto:${personalInfo.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vadodara",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: personalInfo.university,
    },
    sameAs: [
      personalInfo.githubUrl,
      personalInfo.linkedinUrl,
      personalInfo.instagramUrl,
    ],
    jobTitle: "Computer Science & Business Systems Undergraduate",
  };

  return (
    <html lang="en" className="dark">
      <body className="bg-[#07080A] text-[#F4F1EA] min-h-screen antialiased cinema-vignette cinema-grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
