"use client";

import { FiArrowUpRight } from "react-icons/fi";

export default function ContactEnquiryForm() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = `Abhinav Agro Farm enquiry: ${formData.get("enquiryType")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Enquiry type: ${formData.get("enquiryType")}`,
      "",
      "Message:",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:abhinavagrofarm@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="text-xl font-bold text-stone-900">Send an enquiry</h3>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        Share a few details and your email app will open with a prepared message.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-stone-700">
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            className="mt-1.5 w-full rounded-xl border border-stone-300 px-3 py-2.5 font-normal outline-none transition focus:border-[#1c6937] focus:ring-2 focus:ring-[#1c6937]/15"
          />
        </label>
        <label className="text-sm font-semibold text-stone-700">
          Email address
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="mt-1.5 w-full rounded-xl border border-stone-300 px-3 py-2.5 font-normal outline-none transition focus:border-[#1c6937] focus:ring-2 focus:ring-[#1c6937]/15"
          />
        </label>
        <label className="text-sm font-semibold text-stone-700">
          Phone number <span className="font-normal text-stone-500">(optional)</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-xl border border-stone-300 px-3 py-2.5 font-normal outline-none transition focus:border-[#1c6937] focus:ring-2 focus:ring-[#1c6937]/15"
          />
        </label>
        <label className="text-sm font-semibold text-stone-700">
          What are you interested in?
          <select
            name="enquiryType"
            defaultValue="Farm day visit"
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 font-normal outline-none transition focus:border-[#1c6937] focus:ring-2 focus:ring-[#1c6937]/15"
          >
            <option>Farm day visit</option>
            <option>Agriculture learning visit</option>
            <option>Yoga or wellness retreat</option>
            <option>Party or private event</option>
            <option>Wedding or ceremony</option>
            <option>Corporate group</option>
            <option>Stay or accommodation</option>
            <option>Other</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-stone-700 sm:col-span-2">
          Your message
          <textarea
            required
            name="message"
            rows={4}
            className="mt-1.5 w-full resize-y rounded-xl border border-stone-300 px-3 py-2.5 font-normal outline-none transition focus:border-[#1c6937] focus:ring-2 focus:ring-[#1c6937]/15"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1c6937] px-6 py-3 font-bold text-white transition-colors hover:bg-[#15522b]"
      >
        Prepare email enquiry
        <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </button>
      <p className="mt-3 text-xs text-stone-500">
        This opens your default email app. Your message is not sent automatically.
      </p>
    </form>
  );
}
