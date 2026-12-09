export type RoomBlockedFlag = "yes" | "no";

export type ReasonCode =
  | "invalid_time"
  | "past_time"
  | "too_long"
  | "room_blocked"
  | "overlap"
  | "available";

export interface BookingSlot {
  id: string;
  start: number; // minutes from 00:00
  end: number;   // minutes from 00:00
  label: string;
}

export interface AvailabilityInput {
  start: string;            // HH:MM
  durationMinutes: number;  // whole minutes
  roomBlocked: RoomBlockedFlag;
  now: string;              // HH:MM
  bookings: readonly BookingSlot[];
}

export interface AvailabilityOutput {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}

export const MINUTES_PER_DAY = 24 * 60; // 1440 (24:00)
export const MAX_DURATION_MINUTES = 120;

const HH_MM_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

export function parseHhMmToMinutes(value: string): number | null {
  const trimmed = value.trim();
  const match = HH_MM_PATTERN.exec(trimmed);
  if (!match) {
    return null;
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  return hours * 60 + minutes;
}

export function formatMinutesToHhMm(totalMinutes: number): string {
  const clamped = Math.max(0, Math.min(MINUTES_PER_DAY, Math.floor(totalMinutes)));
  const hours = Math.floor(clamped / 60)
    .toString()
    .padStart(2, "0");
  const mins = (clamped % 60).toString().padStart(2, "0");
  return `${hours}:${mins}`;
}

export interface ValidatedTimeWindow {
  ok: boolean;
  startMinutes?: number;
  nowMinutes?: number;
  endMinutes?: number;
}

export function validateTimeWindow(
  startStr: string,
  durationMinutes: number,
  nowStr: string
): ValidatedTimeWindow {
  const startMinutes = parseHhMmToMinutes(startStr);
  const nowMinutes = parseHhMmToMinutes(nowStr);

  if (startMinutes === null || nowMinutes === null) {
    return { ok: false };
  }

  if (
    typeof durationMinutes !== "number" ||
    !Number.isFinite(durationMinutes) ||
    !Number.isInteger(durationMinutes) ||
    durationMinutes <= 0
  ) {
    return { ok: false };
  }

  const endMinutes = startMinutes + durationMinutes;
  if (endMinutes > MINUTES_PER_DAY) {
    return { ok: false };
  }

  return {
    ok: true,
    startMinutes,
    nowMinutes,
    endMinutes,
  };
}