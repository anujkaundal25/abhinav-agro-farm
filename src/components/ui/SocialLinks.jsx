import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa6";

// Social profiles. Set `href` once a profile is live; without one the icon
// shows as disabled ("coming soon").
export const socials = [
  { name: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/abhinavagrofarm2026/" },
  { name: "Facebook", Icon: FaFacebookF, href: "https://www.facebook.com/people/Abhinav-Agro-Farm/61597254826382/" },
  { name: "WhatsApp", Icon: FaWhatsapp, href: "https://wa.me/919259270520" },
  { name: "YouTube", Icon: FaYoutube, href: "#" },
];

const sizes = {
  sm: "h-7 w-7 [&>svg]:h-3.5 [&>svg]:w-3.5",
  md: "h-10 w-10 [&>svg]:h-[18px] [&>svg]:w-[18px]",
};

/**
 * tone "light": for dark backgrounds (footer). tone "dark": for light backgrounds.
 */
export default function SocialLinks({ size = "sm", tone = "light", className = "" }) {
  const base = `grid place-items-center rounded-full transition-colors ${sizes[size]}`;
  const live =
    tone === "light"
      ? "bg-white/10 text-limewash hover:bg-mustard hover:text-ink"
      : "bg-ink/[0.07] text-ink hover:bg-ink hover:text-limewash";
  const off = tone === "light" ? "bg-white/5 text-limewash/35" : "bg-ink/[0.04] text-ink/30";

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map(({ name, Icon, href }) => (
        <li key={name}>
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" aria-label={`${name} (opens in a new tab)`} title={name} className={`${base} ${live}`}>
              <Icon aria-hidden="true" />
            </a>
          ) : (
            <span
              role="link"
              aria-disabled="true"
              aria-label={`${name}, coming soon`}
              title={`${name}: coming soon`}
              className={`${base} ${off} cursor-not-allowed`}
            >
              <Icon aria-hidden="true" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
