"use client";

import { certifications } from "@/data/certifications";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="07 / Certifications"
          title="Courses & Seminars"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              id={cert.id}
              className="p-6 sm:p-7 rounded-xl bg-white border border-[#111318]/12 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[0.68rem] font-mono uppercase tracking-[0.12em] mb-2.5">
                  <span className="text-[#0F5C4D] font-medium">{cert.type}</span>
                  <span className="text-[#6B7280]">{cert.date}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-[#111318] leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5262] mt-1.5">
                  {cert.issuer}
                </p>
              </div>

              {(cert.credentialId || cert.verifyUrl) && (
                <div className="pt-3 border-t border-[#111318]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  {cert.credentialId && (
                    <span className="text-[#6B7280]">
                      ID: {cert.credentialId}
                    </span>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0F5C4D] hover:underline underline-offset-4 font-medium"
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
