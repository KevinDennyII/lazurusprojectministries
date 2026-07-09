import type { Metadata } from "next";
import { ResourceCard } from "@/components/ResourceCard";
import { Section } from "@/components/Section";
import { RESOURCES, STATUS_LABELS, type ResourceStatus } from "@/data/resources";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Practical, Christ-centered discipleship resources for fathers, sons, and the local church.",
};

const STATUS_ORDER: ResourceStatus[] = [
  "available",
  "coming-soon",
  "in-development",
];

export default function ResourcesPage() {
  return (
    <>
      <section className="border-b border-border-subtle bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-headline text-foreground">Discipleship Resources</h1>
          <p className="mx-auto mt-4 max-w-2xl text-subhead text-muted">
            Practical, Christ-centered resources designed to equip believers,
            strengthen families, and support the ministry of the local church.
          </p>
        </div>
      </section>

      {STATUS_ORDER.map((status) => {
        const items = RESOURCES.filter((r) => r.status === status);
        if (items.length === 0) return null;

        return (
          <Section
            key={status}
            title={STATUS_LABELS[status]}
            dark={status !== "available"}
          >
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
