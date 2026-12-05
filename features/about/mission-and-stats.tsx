const editorialPillars = [
  {
    index: "01",
    label: "Our purpose",
    heading: "Make quality education more accessible.",
    detail:
      "Clear syllabus maps, past papers, and guided explanations should be structured openly rather than buried in scattered group drives.",
  },
  {
    index: "02",
    label: "Our approach",
    heading: "Connect knowledge, practice and understanding.",
    detail:
      "Instead of separating PDFs from concepts, every subject pairs official curriculum units directly with exam questions and AI walkthroughs.",
  },
  {
    index: "03",
    label: "Our vision",
    heading: "One connected learning platform for every student.",
    detail:
      "Built first around RGPV engineering workflows with an expandable architecture designed for universities and learners across India.",
  },
];

const verifiedMetrics = [
  {
    value: "441",
    label: "Official Exam Papers",
    detail: "3,517 mapped RGPV exam questions indexed by unit",
  },
  {
    value: "549",
    label: "Syllabus Mappings",
    detail: "1,931 units and 13,478 topics structured cleanly",
  },
  {
    value: "9",
    label: "Active RGPV Tracks",
    detail: "Common first year plus 8 B.Tech engineering branches",
  },
  {
    value: "On-Demand",
    label: "AI Topic Guidance",
    detail: "Subject-scoped answers and revision notes available 24/7",
  },
];

export function MissionAndStats() {
  return (
    <section className="border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-12 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Brand Narrative & Three Editorial Blocks */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
              Why We Built HyperLearningTech
            </p>
            <h2 className="mt-2.5 text-[clamp(1.625rem,1.3rem+1.15vw,2.35rem)] font-[550] leading-[1.12] tracking-[-0.032em] text-[var(--landing-text-primary)]">
              Built to replace scattered searching with focused clarity.
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.68] text-[var(--landing-text-secondary)] sm:text-[15.5px]">
              Engineering students routinely lose hours switching between
              outdated PDFs, unindexed question banks, and generic answers that
              don&apos;t match their university syllabus. HyperLearningTech
              organizes curriculum units, real previous-year questions, and
              topic explanations into one quiet, structured space.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--landing-border)] border-y border-[var(--landing-border)]">
              {editorialPillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[150px_1fr] sm:gap-6 sm:py-6"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] text-[var(--landing-text-muted)]">
                      {pillar.index}
                    </span>
                    <span className="text-[13px] font-medium text-[var(--landing-text-secondary)]">
                      {pillar.label}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--landing-text-primary)] sm:text-[17px]">
                      {pillar.heading}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--landing-text-secondary)]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Verified Platform Statistics Strip */}
        <div className="mt-12 sm:mt-16">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] uppercase tracking-[0.06em] text-[var(--landing-text-muted)]">
              Verified Repository Snapshot · RGPV Content Index
            </p>
            <p className="text-[12px] text-[var(--landing-text-muted)]">
              Direct counts from active curriculum &amp; PYQ files
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--landing-border)] overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {verifiedMetrics.map((metric) => (
              <div key={metric.label} className="p-4 sm:p-6">
                <p className="font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif] text-[clamp(1.6rem,1.35rem+0.9vw,2.15rem)] font-semibold tracking-[-0.03em] tabular-nums text-[var(--landing-text-primary)]">
                  {metric.value}
                </p>
                <p className="mt-1 text-[13.5px] font-medium text-[var(--landing-text-primary)]">
                  {metric.label}
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.5] text-[var(--landing-text-muted)]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
