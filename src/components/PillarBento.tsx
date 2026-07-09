import Image from "next/image";
import { SITE } from "@/lib/site";

const pillarDetails = [
  {
    name: "Courage",
    blurb: "Stand firm in truth when the world pressures compromise.",
  },
  {
    name: "Discipline",
    blurb: "Build habits of obedience that shape a lifetime of faithfulness.",
  },
  {
    name: "Faith",
    blurb: "Anchor every decision in Christ and the authority of Scripture.",
  },
  {
    name: "Integrity",
    blurb: "Live with honesty in private so your public witness endures.",
  },
] as const;

export function PillarBento() {
  return (
    <div className="space-y-10">
      <div className="bento-grid">
        {pillarDetails.map((pillar, index) => (
          <article
            key={pillar.name}
            className="card card-interactive animate-fade-up rounded-2xl p-6 sm:p-7"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <span className="pillar-chip">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-4 text-lg font-bold text-foreground">{pillar.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.blurb}</p>
          </article>
        ))}
      </div>

      <div className="card overflow-hidden rounded-2xl p-4 sm:p-6">
        <Image
          src="/images/four-pillars.png"
          alt={`The four pillars: ${SITE.pillars.join(", ")}`}
          width={1000}
          height={1000}
          className="mx-auto w-full max-w-lg"
        />
      </div>
    </div>
  );
}
