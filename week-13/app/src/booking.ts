import {
  type AvailabilityInput,
  type AvailabilityOutput,
  type BookingSlot,
  formatMinutesToHhMm,
  MAX_DURATION_MINUTES,
  validateTimeWindow,
} from "./validation";

export const ROOM_NAME = "Room A-101";
export const DEFAULT_NOW = "09:00";
export const DEFAULT_ROOM_BLOCKED = "no" as const;

export const FIXED_BOOKINGS: readonly BookingSlot[] = Object.freeze([
  Object.freeze({
    id: "B1",
    start: 10 * 60, // 600 (10:00)
    end: 11 * 60,   // 660 (11:00)
    label: "B1 10:00-11:00",
  }),
  Object.freeze({
    id: "B2",
    start: 14 * 60, // 840 (14:00)
    end: 15 * 60,   // 900 (15:00)
    label: "B2 14:00-15:00",
  }),
]);

export function checkAvailability(input: AvailabilityInput): AvailabilityOutput {
  const { start, durationMinutes, roomBlocked, now, bookings } = input;

  // Rule 1: invalid_time (duration not whole, <= 0, or end past 24:00; also invalid HH:MM)
  const window = validateTimeWindow(start, durationMinutes, now);
  if (
    !window.ok ||
    window.startMinutes === undefined ||
    window.nowMinutes === undefined ||
    window.endMinutes === undefined
  ) {
    return {
      isAvailable: false,
      reasonCode: "invalid_time",
      message:
        "Invalid time or duration: use HH:MM times, a whole positive duration, and finish at or before 24:00.",
    };
  }

  const { startMinutes, nowMinutes, endMinutes } = window;

  // Rule 2: past_time (start <= now)
  if (startMinutes <= nowMinutes) {
    return {
      isAvailable: false,
      reasonCode: "past_time",
      message: `Start time (${formatMinutesToHhMm(startMinutes)}) must be after current time (${formatMinutesToHhMm(nowMinutes)}).`,
    };
  }

  // Rule 3: too_long (durationMinutes > 120)
  if (durationMinutes > MAX_DURATION_MINUTES) {
    return {
      isAvailable: false,
      reasonCode: "too_long",
      message: `Entered duration (${durationMinutes} min) exceeds the ${MAX_DURATION_MINUTES}-minute limit; reduce the booking to ${MAX_DURATION_MINUTES} minutes or less, or split it into shorter slots.`,
    };
  }

  // Rule 4: room_blocked (roomBlocked === "yes")
  if (roomBlocked === "yes") {
    return {
      isAvailable: false,
      reasonCode: "room_blocked",
      message: `${ROOM_NAME} is currently blocked.`,
    };
  }

  // Rule 5: overlap (start < b.end && end > b.start; touching boundaries allowed)
  const conflicting = bookings.find(
    (b) => startMinutes < b.end && endMinutes > b.start
  );
  if (conflicting) {
    return {
      isAvailable: false,
      reasonCode: "overlap",
      message: `Requested slot (${formatMinutesToHhMm(startMinutes)}-${formatMinutesToHhMm(endMinutes)}) overlaps ${conflicting.label}.`,
    };
  }

  // Rule 6: available
  return {
    isAvailable: true,
    reasonCode: "available",
    message: `${ROOM_NAME} is available from ${formatMinutesToHhMm(startMinutes)} to ${formatMinutesToHhMm(endMinutes)}.`,
  };
}