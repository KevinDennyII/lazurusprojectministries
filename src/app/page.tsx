import Image from "next/image";
import { CTABand } from "@/components/CTABand";
import { CommitmentCards } from "@/components/CommitmentCards";
import { Hero } from "@/components/Hero";
import { PillarBento } from "@/components/PillarBento";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section
        id="story"
        eyebrow="Our Story"
        title="The Lazarus Project"
        subtitle="Young men need guidance rooted in Scripture to become the men God has called them to be."
        align="left"
        className="!pb-0"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5 text-muted">
            <p>
              The Lazarus Project began with a simple but powerful conviction:
              young men need guidance rooted in Scripture to become the men God
              has called them to be.
            </p>
            <p>
              What started as a journey between a father and his son soon revealed
              a much larger need. In a culture that often confuses or ignores
              biblical manhood, many young men are searching for purpose,
              direction, and truth.
            </p>
            <p className="text-lg font-semibold text-foreground">
              The Lazarus Project exists to answer that need.
            </p>
            <p>
              Through biblical teaching, mentorship, and intentional training, we
              challenge young men to pursue strength of character, devotion to
              Christ, and a life that honors God in every area.
            </p>
            <p>
              Just as Lazarus was called to rise and walk into new life, we believe
              a generation of young men can rise again — restored, strengthened,
              and ready to lead with conviction and faith.
            </p>
            <Button href="/get-involved" variant="secondary" className="mt-2">
              Join the Journey
            </Button>
          </div>

          <div className="card overflow-hidden rounded-2xl">
            <Image
              src="/images/your-journey.png"
              alt="Cross on a mountain at sunrise"
              width={1000}
              height={667}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      <Section
        id="pillars"
        eyebrow="Foundation"
        title="Four Pillars of Biblical Manhood"
        subtitle="Every resource, conversation, and commitment is built upon Courage, Discipline, Faith, and Integrity."
        dark
      >
        <PillarBento />
      </Section>

      <CTABand
        title="Growing Library of Resources"
        description="Study guides, discipleship tools, and companion resources are on the way. Explore what is already available and grow with us."
        primaryHref="/resources"
        primaryLabel="View Resources"
        secondaryHref="/shop"
        secondaryLabel="Visit the Shop"
      />

      <Section
        id="commitment"
        eyebrow="The Journey"
        title="The Lazarus Commitment"
        subtitle="More than a study — a lifelong pursuit of biblical manhood."
      >
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted">
          Every young man who begins the journey is invited to embrace three
          symbols that represent the path of biblical manhood.
        </p>
        <CommitmentCards />
      </Section>
    </>
  );
}
