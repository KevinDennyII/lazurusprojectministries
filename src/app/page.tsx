import Image from "next/image";
import { CommitmentCards } from "@/components/CommitmentCards";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section
        id="story"
        title="The Lazarus Project Story"
        subtitle="Young men need guidance rooted in Scripture to become the men God has called them to be."
      >
        <div className="mx-auto max-w-3xl space-y-6 text-center text-muted">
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
            Our mission is to help young men rise into biblical manhood by
            building their lives upon four foundational pillars:{" "}
            <span className="text-accent font-semibold">
              Courage, Discipline, Faith, and Integrity.
            </span>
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
          <p className="text-accent font-bold tracking-wide">
            That journey begins with a single step.
          </p>
        </div>
      </Section>

      <Section dark className="relative overflow-hidden">
        <div className="relative mx-auto max-w-4xl">
          <Image
            src="/images/four-pillars.png"
            alt="The four pillars: Courage, Discipline, Faith, Integrity"
            width={1000}
            height={1000}
            className="mx-auto w-full max-w-2xl"
          />
        </div>
      </Section>

      <Section
        id="resources-preview"
        title="Growing Library of Resources"
        subtitle="We are preparing biblical discipleship resources to equip fathers to lead their sons toward manhood rooted in Christ."
      >
        <div className="mx-auto max-w-2xl rounded-xl border border-accent/20 bg-accent/5 p-8 text-center">
          <p className="text-muted">
            Study guides, discipleship tools, and companion resources are on the
            way. Check back soon — or explore what is already available.
          </p>
          <a
            href="/resources"
            className="mt-6 inline-block font-bold text-accent hover:underline"
          >
            View Resources →
          </a>
        </div>
      </Section>

      <Section
        id="commitment"
        title="The Lazarus Commitment"
        subtitle="More than a study — a lifelong pursuit of biblical manhood."
        dark
      >
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted">
          Every young man who begins the journey is invited to embrace three
          symbols that represent the path of biblical manhood. Together they
          mark the beginning of a lifelong pursuit.
        </p>
        <CommitmentCards />
      </Section>
    </>
  );
}
