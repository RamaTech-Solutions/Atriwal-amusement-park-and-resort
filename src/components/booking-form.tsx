"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { rooms, tickets } from "@/lib/content";

const visitTypes = [
  { id: "day", label: "Register interest" },
  { id: "stay", label: "Stay enquiry" },
  { id: "combo", label: "Stay + park" },
  { id: "group", label: "Group booking" },
] as const;

type VisitType = (typeof visitTypes)[number]["id"];

export function BookingForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initialType = (params.get("type") as VisitType) || "day";
  const initialRoom = params.get("room") || rooms[0].slug;
  const [type, setType] = useState<VisitType>(
    visitTypes.some((item) => item.id === initialType) ? initialType : "day",
  );

  const showPark = type === "day" || type === "combo" || type === "group";
  const showStay = type === "stay" || type === "combo";
  const roomOptions = useMemo(() => rooms, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const query = new URLSearchParams({
      type,
      name: String(data.get("name") || ""),
    });
    router.push(`/book/thank-you?${query.toString()}`);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">Enquiry type</legend>
        <div className="flex flex-wrap gap-2">
          {visitTypes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setType(item.id)}
              className={`rounded-full px-4 py-2 text-sm ${
                type === item.id ? "bg-coral text-white" : "bg-sand text-ocean"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      {showPark ? (
        <label className="grid gap-1 text-sm">
          Preferred park date
          <input required type="date" name="parkDate" className="rounded-xl border border-sand px-3 py-2" />
        </label>
      ) : null}

      {showStay ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            Check-in
            <input required type="date" name="checkIn" className="rounded-xl border border-sand px-3 py-2" />
          </label>
          <label className="grid gap-1 text-sm">
            Check-out
            <input required type="date" name="checkOut" className="rounded-xl border border-sand px-3 py-2" />
          </label>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          Adults
          <input required type="number" min={1} defaultValue={2} name="adults" className="rounded-xl border border-sand px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          Children
          <input required type="number" min={0} defaultValue={0} name="children" className="rounded-xl border border-sand px-3 py-2" />
        </label>
      </div>

      {type === "group" ? (
        <label className="grid gap-1 text-sm">
          Group size
          <input required type="number" min={8} defaultValue={20} name="groupSize" className="rounded-xl border border-sand px-3 py-2" />
        </label>
      ) : null}

      {showPark && type !== "group" ? (
        <label className="grid gap-1 text-sm">
          Visit type
          <select name="ticket" className="rounded-xl border border-sand px-3 py-2">
            {tickets.map((ticket) => (
              <option key={ticket.name}>{ticket.name}</option>
            ))}
          </select>
        </label>
      ) : null}

      {showStay ? (
        <label className="grid gap-1 text-sm">
          Room type
          <select name="room" defaultValue={initialRoom} className="rounded-xl border border-sand px-3 py-2">
            {roomOptions.map((room) => (
              <option key={room.slug} value={room.slug}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      <label className="grid gap-1 text-sm">
        Name
        <input required name="name" autoComplete="name" className="rounded-xl border border-sand px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Phone
        <input required name="phone" autoComplete="tel" className="rounded-xl border border-sand px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Notes
        <textarea name="notes" rows={3} className="rounded-xl border border-sand px-3 py-2" />
      </label>

      <p className="text-xs text-turquoise">
        Sample registration only. Rates stay on request. No payment is taken. Opening date is still to be confirmed.
      </p>
      <button type="submit" className="rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
        Send sample registration
      </button>
    </form>
  );
}
