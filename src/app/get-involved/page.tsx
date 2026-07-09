import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { GetInvolvedHero } from "@/components/GetInvolvedHero";
import { Section } from "@/components/Section";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Partner with Lazarus Project Ministries to walk young men into biblical manhood.",
};

const waysToServe = [
  {
    title: "Pray",
    description:
      "Lift up the next generation of young men, their fathers, and this ministry in prayer.",
  },
  {
    title: "Partner",
    description:
      "Churches and organizations can partner with us to bring biblical discipleship to their communities.",
  },
  {
    title: "Give",
    description:
      "Your financial support fuels resources, mentorship programs, and outreach to young men.",
  },
  {
    title: "Mentor",
    description:
      "Experienced men of faith can walk alongside fathers and sons on the Lazarus journey.",
  },
] as const;

export default function GetInvolvedPage() {
  return (
    <>
      <GetInvolvedHero />

      <Section eyebrow="Serve" title="Ways to Serve">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {waysToServe.map((way, index) => (
            <article
              key={way.title}
              className="card card-interactive animate-fade-up rounded-2xl p-7"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="pillar-chip">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-bold text-light-accent">{way.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{way.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section dark align="left">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="card overflow-hidden rounded-2xl">
            <Image
              src="/images/get-involved-2.png"
              alt="Join a cohort, host an event at your church, or partner with Lazarus Project Ministries"
              width={1500}
              height={870}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-eyebrow">Take Action</p>
            <h2 className="mt-3 text-headline text-foreground">Start the Conversation</h2>
            <div className="gold-rule mt-5" aria-hidden />
            <p className="mt-6 text-muted">
              Whether you are a father ready to begin the journey with your son,
              a church leader looking to equip your congregation, or a
              supporter who believes in this mission — we would love to hear from
              you.
            </p>
            <p className="mt-4 text-muted">
              Reach out to learn about partnership opportunities, mentorship
              programs, and how you can make an eternal impact in the lives of
              young men.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href={`mailto:${SITE.email}`}>Contact Us</Button>
              <Button href="/shop" variant="secondary">
                Support the Mission
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
