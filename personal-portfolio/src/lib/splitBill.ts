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
  const rupees = (paise / 100).toFixed(2);
  return `₹${rupees}`;
}

/**
 * Splits a rupee amount across `participants` using integer minor units (paise)
 * so the sum of individual shares always equals the original total.
 * Remainder paise are distributed 1 paisa each to the first `remainderPaise` participants.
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
