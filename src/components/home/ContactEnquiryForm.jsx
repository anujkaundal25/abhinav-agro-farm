"use client";

import { FiArrowUpRight } from "react-icons/fi";

export default function ContactEnquiryForm() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = `Abhinav Agro Farm Enquiry: ${formData.get("enquiryType")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Enquiry Type: ${formData.get("enquiryType")}`,
      "",
      "Message:",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:abhinavagrofarm@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="self-start rounded-[28px] bg-paper p-6 shadow-[0_30px_60px_-40px_rgba(29,53,39,0.5)] sm:p-9"
    >
      <h3 className="display text-3xl text-ink">Send an Enquiry</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/65">
        Share a few details and your email app will open with a prepared message.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-ink/80">
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            className="mt-1.5 w-full rounded-xl border border-ink/20 bg-limewash/50 px-3 py-2.5 font-normal outline-none transition focus:border-ink focus:ring-2 focus:ring-mustard/60"
          />
        </label>
        <label className="text-sm font-semibold text-ink/80">
          Email address
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="mt-1.5 w-full rounded-xl border border-ink/20 bg-limewash/50 px-3 py-2.5 font-normal outline-none transition focus:border-ink focus:ring-2 focus:ring-mustard/60"
          />
        </label>
        <label className="text-sm font-semibold text-ink/80">
          Phone number <span className="font-normal text-ink/55">(optional)</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-xl border border-ink/20 bg-limewash/50 px-3 py-2.5 font-normal outline-none transition focus:border-ink focus:ring-2 focus:ring-mustard/60"
          />
        </label>
        <label className="text-sm font-semibold text-ink/80">
          What are you interested in?
          <select
            name="enquiryType"
            defaultValue="Farm Day Visit"
            className="mt-1.5 w-full rounded-xl border border-ink/20 bg-limewash/50 px-3 py-2.5 font-normal outline-none transition focus:border-ink focus:ring-2 focus:ring-mustard/60"
          >
              <option>Farm Day Visit</option>
              <option>Agricultural Learning Visit</option>
              <option>Yoga or Wellness Retreat</option>
              <option>Party or Private Event</option>
              <option>Wedding or Ceremony</option>
              <option>Corporate Group</option>
              <option>Accommodation or Farm Stay</option>
              <option>Farm Products</option>
            <option>Other</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-ink/80 sm:col-span-2">
          Your message
          <textarea
            required
            name="message"
            rows={4}
            className="mt-1.5 w-full resize-y rounded-xl border border-ink/20 bg-limewash/50 px-3 py-2.5 font-normal outline-none transition focus:border-ink focus:ring-2 focus:ring-mustard/60"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
      >
        Prepare Email Enquiry
        <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </button>
      <p className="mt-3 text-xs text-ink/55">
        This opens your default email app. Your message is not sent automatically.
      </p>
    </form>
  );
}
