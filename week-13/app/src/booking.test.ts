import { describe, expect, it } from "vitest";
import { checkAvailability, FIXED_BOOKINGS } from "./booking";

describe("Room A-101 availability rules and precedence", () => {
  it("returns invalid_time for non-whole, non-positive durations or end past 24:00", () => {
    expect(
      checkAvailability({
        start: "11:00",
        durationMinutes: 30.5,
        roomBlocked: "no",
        now: "09:00",
        bookings: FIXED_BOOKINGS,
      }).reasonCode
    ).toBe("invalid_time");

    expect(
      checkAvailability({
        start: "11:00",
        durationMinutes: 0,
        roomBlocked: "no",
        now: "09:00",
        bookings: FIXED_BOOKINGS,
      }).reasonCode
    ).toBe("invalid_time");

    expect(
      checkAvailability({
        start: "23:30",
        durationMinutes: 60,
        roomBlocked: "no",
        now: "09:00",
        bookings: FIXED_BOOKINGS,
      }).reasonCode
    ).toBe("invalid_time");
  });

  it("returns past_time when start <= now", () => {
    const equalNow = checkAvailability({
      start: "09:00",
      durationMinutes: 30,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(equalNow.isAvailable).toBe(false);
    expect(equalNow.reasonCode).toBe("past_time");

    const beforeNow = checkAvailability({
      start: "08:45",
      durationMinutes: 30,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(beforeNow.reasonCode).toBe("past_time");
  });

  it("returns too_long when durationMinutes > 120", () => {
    const res = checkAvailability({
      start: "11:00",
      durationMinutes: 121,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe("too_long");
  });

  it("returns room_blocked when roomBlocked === 'yes'", () => {
    const res = checkAvailability({
      start: "11:00",
      durationMinutes: 60,
      roomBlocked: "yes",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe("room_blocked");
  });

  it("enforces priority order when multiple failure conditions hold", () => {
    // invalid_time beats past_time, too_long, room_blocked, overlap
    expect(
      checkAvailability({
        start: "08:00",
        durationMinutes: 0,
        roomBlocked: "yes",
        now: "09:00",
        bookings: FIXED_BOOKINGS,
      }).reasonCode
    ).toBe("invalid_time");

    // past_time beats too_long, room_blocked, overlap
    expect(
      checkAvailability({
        start: "09:00",
        durationMinutes: 180,
        roomBlocked: "yes",
        now: "09:00",
        bookings: FIXED_BOOKINGS,
      }).reasonCode
    ).toBe("past_time");

    // too_long beats room_blocked and overlap
    expect(
      checkAvailability({
        start: "09:30",
        durationMinutes: 150,
        roomBlocked: "yes",
        now: "09:00",
        bookings: FIXED_BOOKINGS,
      }).reasonCode
    ).toBe("too_long");

    // room_blocked beats overlap
    expect(
      checkAvailability({
        start: "09:30",
        durationMinutes: 60,
        roomBlocked: "yes",
        now: "09:00",
        bookings: FIXED_BOOKINGS,
      }).reasonCode
    ).toBe("room_blocked");
  });

  it("allows touching boundaries (13:00 + 60 min before 14:00) and rejects true overlaps", () => {
    const touching = checkAvailability({
      start: "13:00",
      durationMinutes: 60,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(touching.isAvailable).toBe(true);
    expect(touching.reasonCode).toBe("available");

    const overlapping = checkAvailability({
      start: "13:30",
      durationMinutes: 60, // 13:30-14:30 overlaps B2 14:00-15:00
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(overlapping.isAvailable).toBe(false);
    expect(overlapping.reasonCode).toBe("overlap");
  });

  it("returns available when valid and clear, without mutating bookings", () => {
    const snapshot = FIXED_BOOKINGS.map((b) => ({ ...b }));
    const res = checkAvailability({
      start: "11:00",
      durationMinutes: 120, // 11:00-13:00
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(true);
    expect(res.reasonCode).toBe("available");
    expect(FIXED_BOOKINGS).toEqual(snapshot);
  });

  it("regression (C3): returns too_long with clear message naming 120, 121, and next step while keeping C1-C7 decisions", () => {
    const snapshot = FIXED_BOOKINGS.map((b) => ({ ...b }));

    const c1 = checkAvailability({ start: "11:30", durationMinutes: 0, roomBlocked: "no", now: "09:00", bookings: FIXED_BOOKINGS });
    const c2 = checkAvailability({ start: "11:30", durationMinutes: 120, roomBlocked: "no", now: "09:00", bookings: FIXED_BOOKINGS });
    const c3 = checkAvailability({ start: "11:30", durationMinutes: 121, roomBlocked: "no", now: "09:00", bookings: FIXED_BOOKINGS });
    const c4 = checkAvailability({ start: "10:30", durationMinutes: 60, roomBlocked: "no", now: "09:00", bookings: FIXED_BOOKINGS });
    const c5 = checkAvailability({ start: "11:30", durationMinutes: 60, roomBlocked: "yes", now: "09:00", bookings: FIXED_BOOKINGS });
    const c6 = checkAvailability({ start: "13:00", durationMinutes: 60, roomBlocked: "no", now: "09:00", bookings: FIXED_BOOKINGS });

    expect(c1.reasonCode).toBe("invalid_time");
    expect(c2.reasonCode).toBe("available");
    expect(c3.reasonCode).toBe("too_long");
    expect(c3.isAvailable).toBe(false);
    expect(c3.message).toContain("120");
    expect(c3.message).toContain("121");
    expect(c3.message.toLowerCase()).toMatch(/reduce|split/);
    expect(c4.reasonCode).toBe("overlap");
    expect(c5.reasonCode).toBe("room_blocked");
    expect(c6.reasonCode).toBe("available");
    expect(FIXED_BOOKINGS).toEqual(snapshot);
  });
});
