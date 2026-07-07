import Image from "next/image";
import type { Resource } from "@/data/resources";
import { STATUS_LABELS } from "@/data/resources";

interface ResourceCardProps {
  resource: Resource;
}

const statusColors: Record<Resource["status"], string> = {
  available: "bg-accent/20 text-accent border-accent/30",
  "coming-soon": "bg-light-accent/20 text-light-accent border-light-accent/30",
  "in-development": "bg-white/10 text-muted border-white/20",
};

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-surface transition-all hover:border-accent/30">
      <div className="relative aspect-[3/4] overflow-hidden bg-black/30">
        <Image
          src={resource.image}
          alt={resource.title}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <span
          className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusColors[resource.status]}`}
        >
          {STATUS_LABELS[resource.status]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-white sm:text-lg">
          {resource.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{resource.description}</p>
      </div>
    </article>
  );
}
