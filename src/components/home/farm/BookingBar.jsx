"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuCalendarDays, LuMinus, LuPlus, LuSparkles, LuUsers } from "react-icons/lu";
import { PHONE, whatsappLink } from "@/data/experiences";

const options = [
  "Family day out",
  "Farm stay",
  "School / college trip",
  "Village experience",
  "Wedding or private event",
  "Birthday or party",
];

const MIN_GUESTS = 1;
const MAX_GUESTS = 500;

const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function BookingBar() {
  const [experience, setExperience] = useState(options[0]);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  // Set after hydration so the server and client markup match.
  const [today, setToday] = useState("");

  useEffect(() => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    setToday(local.toISOString().slice(0, 10));
  }, []);

  const clampGuests = (value) => Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, value || MIN_GUESTS));

  const onSubmit = (event) => {
    event.preventDefault();
    const message = [
      "Hi! I would like to book a visit to Abhinav Agro Farm.",
      `Experience: ${experience}`,
      `Date: ${date ? formatDate(date) : "Flexible"}`,
      `Guests: ${clampGuests(Number(guests))}`,
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const fieldShell =
    "flex min-w-0 flex-col gap-1 rounded-2xl px-4 py-3 ring-1 ring-ink/10 transition-shadow focus-within:ring-2 focus-within:ring-mustard md:rounded-none md:ring-0 md:focus-within:ring-0";
  const labelCls = "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-silt";

  return (
    <section id="book" aria-labelledby="book-title" className="scroll-mt-24 px-3 pt-8 sm:px-6 sm:pt-10 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <form
          onSubmit={onSubmit}
          data-no-reveal
          className="rounded-[28px] bg-paper p-3 shadow-[0_30px_60px_-34px_rgba(29,53,39,0.55)] ring-1 ring-ink/10 sm:p-4"
        >
          <h2 id="book-title" className="sr-only">
            Quick booking
          </h2>
          <div className="grid gap-3 md:grid-cols-[1.35fr_1fr_0.9fr_auto] md:items-center md:gap-0 md:divide-x md:divide-ink/10">
            <div className={fieldShell}>
              <label htmlFor="book-experience" className={labelCls}>
                <LuSparkles aria-hidden="true" className="h-3.5 w-3.5" />
                Experience
              </label>
              <select
                id="book-experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-base font-semibold text-ink outline-none"
              >
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>

            <div className={fieldShell}>
              <label htmlFor="book-date" className={labelCls}>
                <LuCalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
                Date
              </label>
              <input
                id="book-date"
                type="date"
                value={date}
                min={today || undefined}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent text-base font-semibold text-ink outline-none"
              />
            </div>

            <div className={fieldShell}>
              <label htmlFor="book-guests" className={labelCls}>
                <LuUsers aria-hidden="true" className="h-3.5 w-3.5" />
                Guests
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Fewer guests"
                  onClick={() => setGuests((g) => clampGuests(Number(g) - 1))}
                  disabled={guests <= MIN_GUESTS}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-limewash text-ink transition-colors hover:bg-sage/40 disabled:opacity-40"
                >
                  <LuMinus aria-hidden="true" className="h-4 w-4" />
                </button>
                <input
                  id="book-guests"
                  type="number"
                  inputMode="numeric"
                  min={MIN_GUESTS}
                  max={MAX_GUESTS}
                  value={guests}
                  onChange={(e) =>
                    setGuests(e.target.value === "" ? "" : clampGuests(parseInt(e.target.value, 10)))
                  }
                  onBlur={() => setGuests((g) => clampGuests(Number(g)))}
                  className="w-14 bg-transparent text-center text-base font-semibold text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  aria-label="More guests"
                  onClick={() => setGuests((g) => clampGuests(Number(g) + 1))}
                  disabled={guests >= MAX_GUESTS}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-limewash text-ink transition-colors hover:bg-sage/40 disabled:opacity-40"
                >
                  <LuPlus aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="md:pl-3">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-mustard px-7 py-4 font-semibold text-ink transition-colors hover:bg-[#ecc25a] md:w-auto"
              >
                <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
                Check availability
              </button>
            </div>
          </div>
        </form>
        <p className="mt-10 px-2 text-center text-sm text-ink/60">
          Sends your details to us on WhatsApp. Prefer to talk?{" "}
          <a href={PHONE.href} className="font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-4">
            Call {PHONE.display}
          </a>
        </p>
      </div>
    </section>
  );
}
