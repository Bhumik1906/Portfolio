import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/data/personal";
import { ThemeProvider } from "@/components/effects/ThemeContext";
import { PerformanceProvider } from "@/components/performance/PerformanceContext";
import { RouteTransitionProvider } from "@/components/transitions/RouteTransition";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-hand",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.portfolioUrl),
  title: "Bhumik Shah — Software, Automation & Editing",
  description:
    "Work index of Bhumik Shah (PDEU ’28) — software projects, technical experiments, RPA automation, and video editing.",
  authors: [{ name: personalInfo.fullName, url: personalInfo.portfolioUrl }],
  alternates: {
    canonical: personalInfo.portfolioUrl,
  },
  openGraph: {
    type: "website",
    url: personalInfo.portfolioUrl,
    title: "Bhumik Shah — Work Index",
    description:
      "I build software, automate repetitive work and edit videos.",
    siteName: personalInfo.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhumik Shah — Work Index",
    description:
      "I build software, automate repetitive work and edit videos.",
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
    jobTitle: "Computer Science and Business Systems Undergraduate",
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="bg-[var(--bg)] text-[var(--ink)] min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider>
          <PerformanceProvider>
            <RouteTransitionProvider>{children}</RouteTransitionProvider>
          </PerformanceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
