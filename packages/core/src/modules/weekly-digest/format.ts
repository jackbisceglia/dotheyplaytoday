import type { User } from "../users/schema.js";

type ScheduleFormats = {
  readonly date: Intl.DateTimeFormat;
  readonly time: Intl.DateTimeFormat;
};

// Building a formatter costs far more than using one, and a batch repeats zones.
const formatsByTimezone = new Map<string, ScheduleFormats>();

export const scheduleFormats = (timezone: User["timezone"]) => {
  const cached = formatsByTimezone.get(timezone.id);
  if (cached) return cached;

  const formats: ScheduleFormats = {
    date: new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: timezone.id,
    }),
    time: new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: timezone.id,
    }),
  };

  formatsByTimezone.set(timezone.id, formats);

  return formats;
};
