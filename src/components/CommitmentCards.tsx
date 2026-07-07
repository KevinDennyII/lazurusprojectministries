import Image from "next/image";
import { Button } from "./Button";

const commitments = [
  {
    title: "The Creed",
    description:
      "Declares the truths we believe — the foundation of biblical manhood rooted in Scripture.",
    image: "/images/creed.png",
  },
  {
    title: "The Covenant",
    description:
      "Marks the commitment between father and son — a sacred bond on this journey together.",
    image: "/images/covenant.png",
  },
  {
    title: "The Coin",
    description:
      "Serves as a daily reminder to live with courage, discipline, faith, and integrity.",
    image: "/images/coin.png",
  },
] as const;

export function CommitmentCards() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {commitments.map((item, index) => (
        <article
          key={item.title}
          className="animate-fade-up text-center"
          style={{ animationDelay: `${index * 150}ms` }}
        >
          <div className="relative mx-auto aspect-square max-w-[280px] overflow-hidden rounded-full border-2 border-accent/30 bg-surface p-4 shadow-[var(--shadow-glow)]">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-contain p-6"
              sizes="280px"
            />
          </div>
          <h3 className="mt-6 text-xl font-bold text-accent">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {item.description}
          </p>
        </article>
      ))}
      <div className="col-span-full mt-4 text-center">
        <Button href="/shop">Your Journey Starts Here</Button>
      </div>
    </div>
  );
}
