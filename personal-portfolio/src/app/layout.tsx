import type { Metadata } from "next";
import "./globals.css";
import { personalInfo } from "@/data/personal";
import { ThemeProvider } from "@/components/effects/ThemeContext";
import { PerformanceProvider } from "@/components/performance/PerformanceContext";
import AdaptiveCursor from "@/components/effects/AdaptiveCursor";
import PerformanceControl from "@/components/performance/PerformanceControl";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.portfolioUrl),
  title: "Bhumik Shah — Software Development, Automation & FinTech",
  description:
    "Personal portfolio of Bhumik Shah, a Computer Science and Business Systems student at PDEU building finance tools, browser applications, and workflow automations.",
  keywords: [
    "Bhumik Shah",
    "Bhumik Shah portfolio",
    "Software Development",
    "Computer Science and Business Systems",
    "PDEU",
    "Financial Technology",
    "Business Automation",
    "Personal Projects",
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
      "Building at the intersection of technology, finance and business. Projects, interactive experiments, case studies, and experience.",
    siteName: personalInfo.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhumik Shah — Software Development, Automation & FinTech",
    description:
      "Projects, interactive experiments, engineering case studies, and experience.",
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
    sameAs: [personalInfo.githubUrl, personalInfo.linkedinUrl],
    jobTitle: "Computer Science & Business Systems Student",
  };

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="bg-[var(--bg)] text-[var(--ink)] min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider>
          <PerformanceProvider>
            <AdaptiveCursor />
            {children}
            <PerformanceControl />
          </PerformanceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
