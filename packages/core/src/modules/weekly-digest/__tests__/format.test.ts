import { describe, expect, it } from "@effect/vitest";
import { DateTime } from "effect";

import { scheduleFormats } from "../format.js";

describe("weekly digest formats", () => {
  it("keeps timezones apart and follows daylight saving changes", () => {
    const newYork = DateTime.zoneMakeNamedUnsafe("America/New_York");
    const kolkata = DateTime.zoneMakeNamedUnsafe("Asia/Kolkata");
    const format = (timezone: DateTime.TimeZone.Named, instant: string) => {
      const formats = scheduleFormats(timezone);
      const at = DateTime.makeUnsafe(instant);

      return [
        DateTime.formatIntl(at, formats.date),
        DateTime.formatIntl(at, formats.time),
      ];
    };

    expect(format(newYork, "2026-11-01T03:30:00Z")).toEqual([
      "Sat, Oct 31",
      "11:30 PM",
    ]);
    expect(format(kolkata, "2026-11-01T03:30:00Z")).toEqual([
      "Sun, Nov 1",
      "9:00 AM",
    ]);
    expect(format(newYork, "2026-11-02T03:30:00Z")).toEqual([
      "Sun, Nov 1",
      "10:30 PM",
    ]);
    expect(scheduleFormats(newYork)).toBe(scheduleFormats(newYork));
  });
});
