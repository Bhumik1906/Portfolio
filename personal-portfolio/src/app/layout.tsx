import type { Metadata } from "next";
import { DM_Sans, DM_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/data/personal";
import { ThemeProvider } from "@/components/effects/ThemeContext";
import { PerformanceProvider } from "@/components/performance/PerformanceContext";
import { RouteTransitionProvider } from "@/components/transitions/RouteTransition";
import InkCursor from "@/components/sketchbook/InkCursor";
import SplashLoader3D from "@/components/splash/SplashLoader3D";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-hand",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.portfolioUrl),
  title: "Bhumik - Personal Portfolio",
  description:
    "Interactive work index of Bhumik Shah (PDEU ’28) — software engineering, automation, interactive experiments, and video editing.",
  authors: [{ name: personalInfo.fullName, url: personalInfo.portfolioUrl }],
  alternates: {
    canonical: personalInfo.portfolioUrl,
  },
  openGraph: {
    type: "website",
    url: personalInfo.portfolioUrl,
    title: "Bhumik - Personal Portfolio",
    description:
      "I build software, automate repetitive work and edit videos.",
    siteName: "Bhumik - Personal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhumik - Personal Portfolio",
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
      className={`${dmSans.variable} ${dmMono.variable} ${caveat.variable}`}
    >
      <body className="bg-[var(--bg)] text-[var(--ink)] min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider>
          <PerformanceProvider>
            <RouteTransitionProvider>
              <SplashLoader3D />
              {children}
              <InkCursor />
            </RouteTransitionProvider>
          </PerformanceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
