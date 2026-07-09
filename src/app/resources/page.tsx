import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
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
      <PageHero
        eyebrow="Equip & Disciple"
        title="Discipleship Resources"
        description="Practical, Christ-centered resources designed to equip believers, strengthen families, and support the ministry of the local church."
      />

      {STATUS_ORDER.map((status) => {
        const items = RESOURCES.filter((r) => r.status === status);
        if (items.length === 0) return null;

        return (
          <Section
            key={status}
            eyebrow={status === "available" ? "Ready Now" : undefined}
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
