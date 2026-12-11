export const cn = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");
export const pad2 = (n: number) => String(n).padStart(2, "0");
