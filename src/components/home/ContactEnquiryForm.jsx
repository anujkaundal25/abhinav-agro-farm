"use client";

import { FaEnvelope } from "react-icons/fa6";
import { LuArrowRight, LuChevronDown } from "react-icons/lu";

const fieldClass =
  "mt-2 w-full rounded-xl border border-[#1c3a1a]/12 bg-[#f3f0e2] px-4 py-3 font-normal text-[#1c3a1a] outline-none transition placeholder:text-[#1c3a1a]/45 focus:border-[#2f6b1f] focus:bg-white focus:ring-2 focus:ring-[#8cc152]/50";
const labelClass = "text-sm font-semibold text-[#1c3a1a]";

function Required() {
  return (
    <span aria-hidden="true" className="text-[#d0473f]">
      {" "}*
    </span>
  );
}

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
      className="self-start rounded-[28px] bg-[#fdfbf3] p-6 shadow-[0_30px_60px_-34px_rgba(60,50,20,0.45)] ring-1 ring-[#1c3a1a]/5 sm:p-9"
    >
      <div className="flex items-center gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#dfeccb] text-[#1f4a1c]">
          <FaEnvelope aria-hidden="true" className="h-6 w-6" />
        </span>
        <div>
          <h3 className="heading-serif text-[clamp(1.7rem,2.6vw,2.2rem)] !font-bold !leading-tight text-[#173c25]">
            Send an Enquiry
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#1c3a1a]/70">
            Share a few details and your email app will open with a prepared message.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          Your name
          <Required />
          <input required name="name" autoComplete="name" placeholder="Enter your name" className={fieldClass} />
        </label>
        <label className={labelClass}>
          Email address
          <Required />
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email address"
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          Phone number <span className="font-normal text-[#1c3a1a]/60">(optional)</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="Enter your phone number"
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          What are you interested in?
          <Required />
          <span className="relative block">
            <select name="enquiryType" defaultValue="Farm Day Visit" className={`${fieldClass} appearance-none pr-10`}>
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
            <LuChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-[#1c3a1a]/70"
            />
          </span>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Your message
          <textarea
            required
            name="message"
            rows={4}
            placeholder="Tell us more about your visit (dates, number of people, special requirements, etc.)"
            className={`${fieldClass} resize-y`}
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#1f4a1c] to-[#2f6b1f] px-8 py-4 font-semibold text-white shadow-[0_12px_24px_-12px_rgba(31,74,28,0.7)] transition-[filter] hover:brightness-110"
      >
        Prepare Email Enquiry
        <LuArrowRight aria-hidden="true" className="h-5 w-5" />
      </button>
      <p className="mt-3 text-xs text-[#1c3a1a]/60">
        This opens your default email app. Your message is not sent automatically.
      </p>
    </form>
  );
}
