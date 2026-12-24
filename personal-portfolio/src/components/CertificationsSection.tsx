"use client";

import { certifications } from "@/data/certifications";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="section-padding relative border-t border-white/[0.06]"
    >
      <Container>
        <SectionHeader
          eyebrow="07 / CERTIFICATIONS"
          title="COURSES & SEMINARS"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              id={cert.id}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[0.68rem] font-mono text-[#818cf8] uppercase tracking-wider mb-2">
                  <span>{cert.type}</span>
                  <span className="text-[#71717a]">{cert.date}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94a3b8] mt-1.5">
                  {cert.issuer}
                </p>
              </div>

              {(cert.credentialId || cert.verifyUrl) && (
                <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  {cert.credentialId && (
                    <span className="text-[#71717a]">
                      ID: {cert.credentialId}
                    </span>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#a5b4fc] hover:text-white transition-colors"
                    >
                      Verify Credential ↗
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
