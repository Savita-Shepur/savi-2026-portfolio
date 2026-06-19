import Image from "next/image";
import { Award, ExternalLink, FileText, GraduationCap } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { yearOf } from "@/lib/utils";
import type { Certification, Education as EducationRow } from "@/lib/types";

const isImageUrl = (url: string) => /\.(png|jpe?g|webp|gif|avif)$/i.test(url);

export function Education({
  education,
  certifications,
}: {
  education: EducationRow[];
  certifications: Certification[];
}) {
  return (
    <section id="education" className="section bg-card/30">
      <div className="container">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Foundations and continued learning"
          description="A computer-science degree, plus hands-on certifications I've earned along the way."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Education */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold">
              <GraduationCap className="h-5 w-5 text-primary" />
              Education
            </h3>
            <ol className="space-y-4 border-l border-border pl-6">
              {education.map((edu, i) => (
                <li key={`${edu.institution}-${edu.degree}`} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[27px] top-2 h-2.5 w-2.5 rounded-full bg-brand-gradient ring-2 ring-background"
                  />
                  <Reveal index={i}>
                    <Card className="p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="min-w-0 break-words font-medium text-foreground">
                          {edu.degree}
                        </h4>
                        {edu.end_date ? (
                          <span className="shrink-0 font-mono text-xs text-muted-foreground">
                            {yearOf(edu.end_date)}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 break-words text-sm text-muted-foreground">
                        {edu.institution}
                        {edu.location ? ` · ${edu.location}` : ""}
                      </p>
                      {edu.grade ? (
                        <Badge variant="emerald" className="mt-3">
                          {edu.grade}
                        </Badge>
                      ) : null}
                    </Card>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold">
              <Award className="h-5 w-5 text-primary" />
              Certifications
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {certifications.map((cert, i) => (
                <Reveal key={cert.title} index={i} className="h-full">
                  <Card className="flex h-full flex-col overflow-hidden transition-colors hover:border-primary/40">
                    {cert.image_url && isImageUrl(cert.image_url) ? (
                      <a
                        href={cert.image_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative block aspect-[16/10] w-full border-b border-border"
                        aria-label={`View ${cert.title} certificate`}
                      >
                        <Image
                          src={cert.image_url}
                          alt={cert.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 300px"
                          className="object-cover"
                        />
                      </a>
                    ) : null}
                    <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-2">
                        <Award className="h-5 w-5 shrink-0 text-primary" />
                        {cert.ongoing ? (
                          <Badge variant="coral" className="shrink-0">
                            Ongoing
                          </Badge>
                        ) : null}
                      </div>
                      <h4 className="mt-1 break-words text-sm font-medium leading-snug text-foreground">
                        {cert.title}
                      </h4>
                      <p className="break-words text-xs text-muted-foreground">
                        {cert.issuer}
                      </p>
                      {(cert.image_url && !isImageUrl(cert.image_url)) ||
                      cert.credential_url ? (
                        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2">
                          {cert.image_url && !isImageUrl(cert.image_url) ? (
                            <a
                              href={cert.image_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              View certificate
                            </a>
                          ) : null}
                          {cert.credential_url ? (
                            <a
                              href={cert.credential_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Verify
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
