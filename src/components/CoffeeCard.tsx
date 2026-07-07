import Image from "next/image";
import type { CoffeeRoast } from "@/data/coffee";

interface CoffeeCardProps {
  roast: CoffeeRoast;
  index: number;
}

export function CoffeeCard({ roast, index }: CoffeeCardProps) {
  return (
    <article
      className="group animate-fade-up overflow-hidden rounded-xl border border-white/10 bg-surface transition-all hover:border-accent/40 hover:shadow-[var(--shadow-glow)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-black/20 to-black/60">
        <Image
          src={roast.image}
          alt={`${roast.name} coffee bag`}
          fill
          className="object-contain p-6 transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <div className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
          {roast.pillar}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white">{roast.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {roast.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {roast.notes.map((note) => (
            <li
              key={note}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60"
            >
              {note}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm font-semibold text-accent">Coming Soon</p>
      </div>
    </article>
  );
}
