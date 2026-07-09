"use client";

import { useEffect } from "react";
import { Button } from "@/components/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Error Boundary — Happy Practices: graceful failure with recovery */
export default function ErrorPage({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-headline text-foreground">Something went wrong</h1>
      <p className="mt-4 max-w-md text-muted">
        We hit an unexpected error. Please try again, or contact us if the
        problem persists.
      </p>
      <div className="mt-8 flex gap-4">
        <Button type="button" onClick={reset}>
          Try Again
        </Button>
        <Button href="/" variant="secondary">
          Go Home
        </Button>
      </div>
    </div>
  );
}
