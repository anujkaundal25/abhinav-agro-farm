import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingContactActions() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href="tel:+919259270520"
        aria-label="Call Abhinav Agro Farm"
        title="Call Abhinav Agro Farm"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1c6937] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c6937]"
      >
        <FiPhone aria-hidden="true" className="h-6 w-6" />
      </a>
      <a
        href="https://wa.me/919259270520"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Abhinav Agro Farm on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        <FaWhatsapp aria-hidden="true" className="h-7 w-7" />
      </a>
    </div>
  );
}
