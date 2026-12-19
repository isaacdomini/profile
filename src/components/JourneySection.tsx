import { Award, Briefcase, Globe2, GraduationCap, HeartHandshake } from "lucide-react";
import { CERTIFICATIONS, JOURNEY, PROFILE } from "../data/profile";

export function JourneySection() {
  return (
    <section id="journey" className="relative z-10 py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <div
            className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider mb-3 px-3 py-1 rounded-full border"
            style={{ borderColor: "var(--border)", color: "var(--accent)" }}
          >
            <Briefcase className="w-3.5 h-3.5" />
            Background &amp; Community
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight">
            Engineering, Faith &amp; Community
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
            {PROFILE.extendedBio}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Timeline */}
          <div className="lg:col-span-7 space-y-4">
            {JOURNEY.map((item, idx) => (
              <div
                key={item.org}
                className="surface-card rounded-2xl p-6 relative overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span
                    className="font-mono-code text-xs px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: "var(--glow)", color: "var(--accent)" }}
                  >
                    {item.period}
                  </span>
                  <span className="text-xs font-mono-code" style={{ color: "var(--text-muted)" }}>
                    {item.location}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="mt-1 p-2 rounded-xl border shrink-0"
                    style={{ borderColor: "var(--border)", color: "var(--accent)" }}
                  >
                    {idx === 0 ? (
                      <Briefcase className="w-4 h-4" />
                    ) : idx === 1 ? (
                      <HeartHandshake className="w-4 h-4" />
                    ) : idx === 2 ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : (
                      <Globe2 className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg leading-snug">{item.title}</h3>
                    <p className="text-sm font-medium mb-2" style={{ color: "var(--accent-2)" }}>
                      {item.org}
                    </p>
                    <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-muted)" }}>
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-md border"
                          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Credentials + Languages + Fun Facts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5" style={{ color: "var(--accent)" }} />
                <h3 className="font-semibold text-lg">Certifications &amp; Honors</h3>
              </div>
              <ul className="space-y-3.5">
                {CERTIFICATIONS.map((c) => (
                  <li
                    key={c.title}
                    className="pb-3.5 last:pb-0 border-b last:border-b-0 flex items-start justify-between gap-3"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div>
                      <p className="text-sm font-medium">{c.title}</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                        {c.issuer}
                      </p>
                    </div>
                    <span
                      className="font-mono-code text-xs shrink-0 px-2 py-0.5 rounded-md border"
                      style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                    >
                      {c.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Globe2 className="w-5 h-5" style={{ color: "var(--accent-2)" }} />
                <h3 className="font-semibold text-lg">Languages &amp; Roots</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {PROFILE.languagesSpoken.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-full text-xs font-semibold border"
                    style={{ borderColor: "var(--border-strong)", color: "var(--text)" }}
                  >
                    {lang}
                  </span>
                ))}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Proud Ohio State Buckeye (tOSU &apos;17), active in the Columbus Syro-Malabar
                community, and a member of the{" "}
                <a
                  href={PROFILE.links.family}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  Thundathil Family
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
