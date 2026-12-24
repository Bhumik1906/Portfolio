import type { Metadata } from "next";
import "./globals.css";
import { personalInfo } from "@/data/personal";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.portfolioUrl),
  title: "Bhumik Shah — Software Development, Automation & Creative Work",
  description:
    "Explore Bhumik Shah's portfolio featuring software development, business automation, financial technology interests, video editing and motion graphics.",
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
    title: "Bhumik Shah — Software Development, Automation & Creative Work",
    description:
      "Computer Science and Business Systems undergraduate exploring software development, financial technology and automation, with professional experience in video editing and motion design.",
    siteName: personalInfo.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhumik Shah — Software Development, Automation & Creative Work",
    description:
      "Software development, business automation, financial technology interests, video editing and motion graphics.",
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
    <html lang="en">
      <body className="bg-[#F7F5F0] text-[#111318] min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
