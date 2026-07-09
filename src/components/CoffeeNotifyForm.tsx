"use client";

import { useState } from "react";
import { Button } from "./Button";
import { VisuallyHidden } from "./VisuallyHidden";

/** Isolated client island — static page content stays server-rendered (Lifting Content Up) */
export function CoffeeNotifyForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div
        className="rounded-xl border border-accent/30 bg-accent/10 p-6 text-center"
        role="status"
      >
        <p className="font-semibold text-accent">You are on the list!</p>
        <p className="mt-2 text-sm text-muted">
          We will notify you when Courage, Discipline, Faith, and Integrity
          roasts are available.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
      <VisuallyHidden as="label" htmlFor="coffee-email">
        Email address
      </VisuallyHidden>
      <input
        id="coffee-email"
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 rounded-lg border border-border-subtle bg-input-bg px-4 py-3 text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
      />
      <Button type="submit">Notify Me</Button>
    </form>
  );
}
