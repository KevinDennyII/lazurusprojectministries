import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-on-dark/15 bg-footer text-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-eyebrow !text-accent">The Lazarus Project</p>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-on-dark/80">
              Equipping fathers to lead their sons toward biblical manhood and a
              life rooted in Christ.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SITE.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-on-dark/20 bg-on-dark/5 px-3 py-1 text-xs font-bold tracking-wider text-on-dark/90 uppercase"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            <div>
              <h2 className="text-xs font-bold tracking-widest text-accent uppercase">
                Explore
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                <FooterLink href="/resources">Resources</FooterLink>
                <FooterLink href="/shop">Shop</FooterLink>
                <FooterLink href="/coffee">Coffee</FooterLink>
                <FooterLink href="/get-involved">Get Involved</FooterLink>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-widest text-accent uppercase">
                Contact
              </h2>
              <address className="mt-4 space-y-2 not-italic text-sm text-on-dark/75">
                <a
                  href={`mailto:${SITE.email}`}
                  className="block text-on-dark/90 transition-colors hover:text-accent"
                >
                  {SITE.email}
                </a>
                <span>{SITE.location}</span>
              </address>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-widest text-accent uppercase">
                Follow
              </h2>
              <p className="mt-4 text-sm text-on-dark/70">
                Updates, encouragement, and resources for the journey.
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-on-dark/20 text-on-dark/60 transition-colors hover:border-accent/40 hover:text-accent"
                  aria-label="Facebook"
                >
                  <SocialIcon type="facebook" />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-on-dark/20 text-on-dark/60 transition-colors hover:border-accent/40 hover:text-accent"
                  aria-label="Instagram"
                >
                  <SocialIcon type="instagram" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-on-dark/15 pt-8 text-xs text-on-dark/50 sm:flex-row">
          <p>© {year} Lazarus Project Ministries. All rights reserved.</p>
          <p className="text-on-dark/40">Courage • Discipline • Faith • Integrity</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-on-dark/75 transition-colors hover:text-accent"
      >
        {children}
      </Link>
    </li>
  );
}

function SocialIcon({ type }: { type: "facebook" | "instagram" }) {
  if (type === "facebook") {
    return (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }

  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}
