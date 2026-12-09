import { useMemo, useState } from "react";
import {
  checkAvailability,
  DEFAULT_NOW,
  DEFAULT_ROOM_BLOCKED,
  FIXED_BOOKINGS,
  ROOM_NAME,
} from "./booking";
import { formatMinutesToHhMm, type RoomBlockedFlag } from "./validation";

export function App() {
  const [start, setStart] = useState("11:00");
  const [durationInput, setDurationInput] = useState("60");
  const [roomBlocked, setRoomBlocked] = useState<RoomBlockedFlag>(DEFAULT_ROOM_BLOCKED);
  const [now, setNow] = useState(DEFAULT_NOW);

  const durationMinutes = Number(durationInput);

  const evaluation = useMemo(
    () =>
      checkAvailability({
        start,
        durationMinutes,
        roomBlocked,
        now,
        bookings: FIXED_BOOKINGS,
      }),
    [start, durationMinutes, roomBlocked, now]
  );

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 text-slate-900">
      <header className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="text-xl font-semibold sm:text-2xl">{ROOM_NAME} Availability</h1>
        <p className="mt-1 text-sm text-slate-600">
          Fixed bookings:{" "}
          {FIXED_BOOKINGS.map((slot) => slot.label).join(", ")}
        </p>
      </header>

      <section
        aria-label="Availability inputs"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>Start Time (HH:MM)</span>
          <input
            type="text"
            inputMode="numeric"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            placeholder="09:30"
            className="rounded border border-slate-300 px-3 py-2 text-base"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>Duration (whole minutes)</span>
          <input
            type="number"
            step={1}
            value={durationInput}
            onChange={(e) => setDurationInput(e.target.value)}
            className="rounded border border-slate-300 px-3 py-2 text-base"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>Current Time Now (HH:MM)</span>
          <input
            type="text"
            inputMode="numeric"
            value={now}
            onChange={(e) => setNow(e.target.value)}
            className="rounded border border-slate-300 px-3 py-2 text-base"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>Room Blocked</span>
          <select
            value={roomBlocked}
            onChange={(e) => setRoomBlocked(e.target.value as RoomBlockedFlag)}
            className="rounded border border-slate-300 bg-white px-3 py-2 text-base"
          >
            <option value="no">no</option>
            <option value="yes">yes</option>
          </select>
        </label>
      </section>

      <section
        aria-live="polite"
        className={`mt-6 rounded-lg border p-4 ${
          evaluation.isAvailable
            ? "border-emerald-600 bg-emerald-50 text-emerald-950"
            : "border-rose-600 bg-rose-50 text-rose-950"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide">
            isAvailable: {String(evaluation.isAvailable)}
          </span>
          <span className="rounded bg-white/80 px-2.5 py-0.5 font-mono text-xs font-medium">
            reasonCode: {evaluation.reasonCode}
          </span>
        </div>
        <p className="mt-2 text-sm sm:text-base">{evaluation.message}</p>
      </section>

      <section aria-label="Fixed bookings" className="mt-6">
        <h2 className="text-base font-semibold">Fixed Bookings (Read-Only)</h2>
        <ul className="mt-2 divide-y divide-slate-200 rounded-lg border border-slate-200">
          {FIXED_BOOKINGS.map((b) => (
            <li
              key={b.id}
              className="flex flex-col justify-between gap-1 px-4 py-2.5 text-sm sm:flex-row sm:items-center"
            >
              <span className="font-medium">{b.id}</span>
              <span className="font-mono text-slate-700">
                {formatMinutesToHhMm(b.start)}-{formatMinutesToHhMm(b.end)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;