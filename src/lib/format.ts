/** Calendar month in `YYYY-MM` form. Day precision does not exist. */
export type YearMonth = `${number}-${number}`;

const MONTH_YEAR = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

interface MonthParts {
  year: number;
  /** Zero-based month, same as `Date`. */
  month: number;
}

/** Split `YYYY-MM` into parts; throws on malformed input. */
const parseYearMonth = (value: YearMonth): MonthParts => {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  const month = match ? Number(match[2]) : Number.NaN;

  if (!match || month < 1 || month > 12) throw new Error(`Invalid year-month: ${value}`);

  return { year: Number(match[1]), month: month - 1 };
};

const currentMonth = (): MonthParts => {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
};

/** Render month as "Feb 2023". */
export const formatDate = (value: YearMonth): string => {
  const { year, month } = parseYearMonth(value);
  return MONTH_YEAR.format(new Date(Date.UTC(year, month, 1)));
};

/** Whole months from start to end; `null` end means ongoing. */
export const formatDuration = (start: YearMonth, end?: YearMonth | null): string => {
  const from = parseYearMonth(start);
  const until = end ? parseYearMonth(end) : currentMonth();

  const totalMonths = (until.year - from.year) * 12 + (until.month - from.month);
  if (totalMonths <= 0) return "1 mo";

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return [years > 0 ? `${years} yr` : "", months > 0 ? `${months} mo` : ""]
    .filter(Boolean)
    .join(" ");
};
