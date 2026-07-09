"use client";

import { useCallback, useMemo, useReducer } from "react";
import {
  DONATION_FREQUENCIES,
  DONATION_PRESETS,
  type DonationFrequency,
} from "@/data/products";
import { formatCents, parseDollarsToCents } from "@/lib/format";
import { applyFeeCoverage } from "@/lib/validation";
import { useAsyncAction } from "@/hooks/useAsyncAction";
import { Button } from "./Button";
import { VisuallyHidden } from "./VisuallyHidden";

/** Minimum state: preset OR custom input — never both (Deriving State) */
type AmountSelection =
  | { type: "preset"; cents: number }
  | { type: "custom"; input: string };

interface DonationFormState {
  selection: AmountSelection;
  frequency: DonationFrequency;
  coverFees: boolean;
}

type DonationAction =
  | { type: "select-preset"; cents: number }
  | { type: "set-custom"; input: string }
  | { type: "set-frequency"; frequency: DonationFrequency }
  | { type: "toggle-fees" };

const initialState: DonationFormState = {
  selection: { type: "preset", cents: 2000 },
  frequency: "one-time",
  coverFees: false,
};

function donationReducer(
  state: DonationFormState,
  action: DonationAction,
): DonationFormState {
  switch (action.type) {
    case "select-preset":
      return { ...state, selection: { type: "preset", cents: action.cents } };
    case "set-custom":
      return { ...state, selection: { type: "custom", input: action.input } };
    case "set-frequency":
      return { ...state, frequency: action.frequency };
    case "toggle-fees":
      return { ...state, coverFees: !state.coverFees };
    default:
      return state;
  }
}

function getEffectiveCents(selection: AmountSelection): number {
  if (selection.type === "preset") return selection.cents;
  return parseDollarsToCents(selection.input);
}

function isPresetSelected(
  selection: AmountSelection,
  cents: number,
): boolean {
  return selection.type === "preset" && selection.cents === cents;
}

export function DonationForm() {
  const [state, dispatch] = useReducer(donationReducer, initialState);

  const effectiveCents = useMemo(
    () => getEffectiveCents(state.selection),
    [state.selection],
  );

  const displayCents = state.coverFees
    ? applyFeeCoverage(effectiveCents)
    : effectiveCents;

  const buildBody = useCallback(
    () => ({
      amountInCents: effectiveCents,
      frequency: state.frequency,
      coverFees: state.coverFees,
    }),
    [effectiveCents, state.frequency, state.coverFees],
  );

  const { execute, loading, error } = useAsyncAction({
    endpoint: "/api/donate",
    buildBody,
  });

  return (
    <div className="card rounded-xl p-6 sm:p-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {DONATION_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() =>
              dispatch({ type: "select-preset", cents: preset })
            }
            className={`rounded-lg border px-4 py-3 text-center font-semibold transition-all ${
              isPresetSelected(state.selection, preset)
                ? "border-accent bg-accent/15 text-accent"
                : "border-border-subtle text-foreground/80 hover:border-accent/40"
            }`}
          >
            {formatCents(preset)}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <VisuallyHidden as="label" htmlFor="custom-amount">
          Custom donation amount
        </VisuallyHidden>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
            $
          </span>
          <input
            id="custom-amount"
            type="number"
            min="1"
            max="10000"
            step="0.01"
            placeholder="Custom amount"
            value={
              state.selection.type === "custom" ? state.selection.input : ""
            }
            onChange={(e) =>
              dispatch({ type: "set-custom", input: e.target.value })
            }
            className="w-full rounded-lg border border-border-subtle bg-input-bg py-3 pl-8 pr-4 text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-semibold tracking-wide text-foreground/80">
          Donation Frequency
        </legend>
        <div className="flex flex-wrap gap-2">
          {DONATION_FREQUENCIES.map(({ value, label }) => (
            <label
              key={value}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-all ${
                state.frequency === value
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-border-subtle text-foreground/70 hover:border-accent/30"
              }`}
            >
              <input
                type="radio"
                name="frequency"
                value={value}
                checked={state.frequency === value}
                onChange={() =>
                  dispatch({ type: "set-frequency", frequency: value })
                }
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={state.coverFees}
          onChange={() => dispatch({ type: "toggle-fees" })}
          className="h-4 w-4 rounded border-border-subtle accent-[var(--accent)]"
        />
        <span className="text-sm text-muted">
          Cover the 3% processing fee so 100% supports the mission
        </span>
      </label>

      {error && (
        <p
          className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {error}
        </p>
      )}

      <Button
        type="button"
        className="mt-6 w-full"
        disabled={loading || effectiveCents < 100}
        onClick={execute}
      >
        {loading
          ? "Processing..."
          : `Donate ${formatCents(displayCents)}`}
      </Button>
    </div>
  );
}
