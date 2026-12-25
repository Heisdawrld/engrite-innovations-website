import { SETTINGS } from "@/lib/settings";

export function StatsBar() {
  const stats = [
    { value: SETTINGS.stats.projects, label: SETTINGS.stats.projectsLabel, note: "Development, construction & property" },
    { value: SETTINGS.stats.clients, label: SETTINGS.stats.clientsLabel, note: "Homebuyers, investors & partners" },
    { value: SETTINGS.stats.annualReturn, label: SETTINGS.stats.annualReturnLabel, note: "Illustrative, not guaranteed" },
    { value: SETTINGS.stats.leaseTerm, label: SETTINGS.stats.leaseTermLabel, note: "Terms vary by development" },
  ];

  return (
    <section aria-label="Engrite at a glance" className="relative z-20 bg-[#071128] px-4 pb-12 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 border border-white/10 bg-white/[0.03] lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`relative px-5 py-7 sm:px-8 ${
              i % 2 === 0 ? "border-r border-white/10" : ""
            } ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""} ${
              i < 3 ? "lg:border-r lg:border-white/10" : ""
            }`}
          >
            <div className="font-serif text-[32px] font-normal leading-none text-[#9be15d] sm:text-[42px]">
              {s.value}
            </div>
            <div className="mt-3.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/85">
              {s.label}
            </div>
            <div className="mt-1 text-[10px] leading-relaxed text-white/45">{s.note}</div>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-3 max-w-[1440px] text-right text-[9px] text-white/35">
        *Investment figures are illustrative and not guaranteed. Review the applicable offer documents.
      </p>
    </section>
  );
}
