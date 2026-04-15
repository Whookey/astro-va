export const appTimeZone = process.env.APP_TIME_ZONE || "Europe/Istanbul";

const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: appTimeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function getTodayDateKey() {
  return dateKeyFormatter.format(new Date());
}

export function buildDateKey(date) {
  return dateKeyFormatter.format(date);
}

export function dateFromKey(dateKey) {
  return new Date(`${dateKey}T00:00:00.000Z`);
}

export function formatDisplayDate(date, language) {
  const locale = language === "tr" ? "tr-TR" : "en-US";

  return new Intl.DateTimeFormat(locale, {
    timeZone: appTimeZone,
    dateStyle: "long",
  }).format(date);
}
