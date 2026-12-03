/** Genesis paper and ink. */
export const siteTheme = {
  badge: "bg-[#1c1916] text-[#fffcf8] shadow-sm",
  panel:
    "rounded-2xl sm:rounded-xl border border-[#e4ddd2] bg-[#fffcf8] dark:border-stone-800 dark:bg-stone-950",
  primaryBtn:
    "inline-flex items-center justify-center gap-2 rounded-xl bg-[#1c1916] hover:bg-[#1c1916]/90 active:scale-[0.98] text-[#fffcf8] font-medium transition-all min-h-11 px-5",
  contrastBtn:
    "inline-flex items-center justify-center gap-2 rounded-xl bg-foreground text-background hover:bg-foreground/90 active:scale-[0.98] font-medium transition-all min-h-11 px-5",
  outlineBtn:
    "inline-flex items-center justify-center gap-2 rounded-xl border border-[#e4ddd2] dark:border-stone-700 bg-[#fffcf8]/80 dark:bg-stone-950/80 hover:bg-[#f7f3ec] dark:hover:bg-stone-900 active:scale-[0.98] text-[#1c1916] dark:text-[#f7f3ec] font-medium transition-all min-h-11 px-5",
  pill: "bg-[#f7f3ec] text-[#1c1916] dark:bg-stone-800 dark:text-[#f7f3ec]",
  pillAlt: "bg-[#fffcf8] text-[#6e655c] border border-[#e4ddd2] dark:bg-stone-900 dark:text-stone-300 dark:border-stone-700",
  timelineSpine: "bg-[#e4ddd2] dark:bg-stone-700",
  dot: "bg-[#1c1916] dark:bg-[#f7f3ec]",
  dotAlt: "bg-[#6e655c]",
  cardBorder: "border-[#e4ddd2] dark:border-stone-800",
  cardBg: "bg-[#fffcf8] dark:bg-stone-950",
  cardBgAlt: "bg-[#f7f3ec] dark:bg-stone-900",
  accent: "from-[#1c1916] to-[#6e655c]",
  accentAlt: "from-[#6e655c] to-[#1c1916]",
} as const;
