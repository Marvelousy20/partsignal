import type { AlternativePart, CandidatePart, SupplierQuote } from "@/lib/domain/types";

export type IdentificationResult = {
  candidates: CandidatePart[];
  alternatives: AlternativePart[];
  quotes: SupplierQuote[];
};

export async function getIdentificationResult(): Promise<IdentificationResult> {
  return {
    candidates: [],
    alternatives: [],
    quotes: [],
  };
}
