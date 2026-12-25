export interface SplitAllocation {
  person: number;
  paise: number;
  hasRemainder: boolean;
  formatted: string;
}

export interface SplitResult {
  totalPaise: number;
  baseSharePaise: number;
  remainderPaise: number;
  allocations: SplitAllocation[];
}

export function formatINRFromPaise(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}

/**
 * Splits a rupee amount across `participants` using integer minor units (paise).
 * Any indivisible remainder paise are distributed 1 paisa each to the first
 * `remainderPaise` participants so the individual shares always sum exactly
 * to `totalPaise`.
 */
export function splitBillInPaise(
  amountRupees: number,
  participants: number
): SplitResult {
  if (!Number.isFinite(amountRupees) || amountRupees < 0) {
    throw new Error("Amount must be a non-negative finite number.");
  }
  if (!Number.isInteger(participants) || participants < 2 || participants > 12) {
    throw new Error("Participants must be an integer between 2 and 12.");
  }

  const totalPaise = Math.round(amountRupees * 100);
  const baseSharePaise = Math.floor(totalPaise / participants);
  const remainderPaise = totalPaise % participants;

  const allocations: SplitAllocation[] = Array.from(
    { length: participants },
    (_, i) => {
      const hasRemainder = i < remainderPaise;
      const paise = baseSharePaise + (hasRemainder ? 1 : 0);
      return {
        person: i + 1,
        paise,
        hasRemainder,
        formatted: formatINRFromPaise(paise),
      };
    }
  );

  return {
    totalPaise,
    baseSharePaise,
    remainderPaise,
    allocations,
  };
}

/**
 * Parses a raw user-typed bill string strictly (rejects malformed strings,
 * negatives, more than 2 decimal places, or values above ₹10,00,000).
 */
export function parseBillInput(raw: string):
  | { ok: true; value: number }
  | { ok: false; error: string } {
  const cleaned = raw.trim().replace(/[₹,\s]/g, "");
  if (cleaned === "") {
    return { ok: false, error: "Enter a bill amount to calculate shares." };
  }
  if (cleaned.startsWith("-")) {
    return { ok: false, error: "Bill amount cannot be negative." };
  }
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) {
    return {
      ok: false,
      error: "Enter a valid amount with up to two decimal places (e.g. 100 or 10.01).",
    };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value > 1000000) {
    return { ok: false, error: "Enter an amount up to ₹10,00,000." };
  }
  return { ok: true, value };
}
