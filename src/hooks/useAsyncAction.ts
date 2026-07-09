"use client";

import { useCallback, useState } from "react";

type AsyncStatus = "idle" | "loading" | "error";

interface UseAsyncActionOptions<TBody> {
  endpoint: string;
  buildBody: () => TBody;
}

/**
 * Encapsulates the fetch-submit-redirect pattern used by Shop interactions.
 * Keeps components thin (Principle of Least Privilege).
 */
export function useAsyncAction<TBody>({
  endpoint,
  buildBody,
}: UseAsyncActionOptions<TBody>) {
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildBody()),
      });

      const contentType = response.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        throw new Error("Unexpected server response. Please try again.");
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Request failed. Please try again.");
      }

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }, [endpoint, buildBody]);

  const reset = useCallback(() => {
    setStatus("idle");
    setError(null);
  }, []);

  return {
    execute,
    reset,
    loading: status === "loading",
    error,
  };
}
