/** Normalization for Persian/Arabic text and Persian/Arabic numerals. */
export function normalizeSearch(value: string): string {
  return value
    .normalize("NFKC")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإٱ]/g, "ا")
    .replace(/[ة]/g, "ه")
    .replace(/[\u064b-\u065f\u0670]/g, "")
    .replace(/[\u200c\u200d\u200e\u200f]/g, " ")
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .toLocaleLowerCase("fa-IR");
}

/** All user-entered words must match, in any order. */
export function matchesSearch(text: string, query: string): boolean {
  const normalizedText = normalizeSearch(text);
  return normalizeSearch(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => normalizedText.includes(token));
}
