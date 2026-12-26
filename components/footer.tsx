import { site } from "@/lib/site";
import { Rise } from "./rise";
import { Burst, Button } from "./ui";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Specialties", href: "#specialties" },
  { label: "Research", href: "#research" },
  { label: "What to expect", href: "#expect" },
  { label: "Contact", href: "#book" },
];

export function Footer() {
  return (
    <footer className="px-4 pt-14 pb-[30px] sm:px-[30px] lg:pt-[126px]">
      <div className="mx-auto max-w-[1365px] overflow-hidden rounded-card bg-ink px-6 text-cream sm:px-[72px]">
        <div className="relative pt-[200px] text-center sm:pt-[225px]">
          <svg
            viewBox="0 0 560 280"
            className="absolute top-14 left-1/2 w-[min(560px,100%)] -translate-x-1/2 [mask-image:linear-gradient(black_45%,transparent_92%)]"
            fill="none"
            stroke="#e9fff4"
            strokeWidth="28"
            opacity=".35"
            aria-hidden="true"
          >
            {[262, 206, 154, 102].map((r) => (
              <circle key={r} cx="280" cy="280" r={r} />
            ))}
          </svg>
          <div className="relative">
            <Burst className="mx-auto size-[42px] text-mint" />
            <Rise as="p" className="heading-md mt-3 font-serif text-mint">
              {`${site.name}, `}
              <em>Clinical</em> Psychologist
            </Rise>
            <p className="eyebrow mx-auto mt-5 max-w-[646px] border-t border-white/15 pt-9 pb-8 font-bold !text-mint">
              Better mental well-being and personal growth.
            </p>
            <div className="mx-auto h-px max-w-[420px] bg-white/15" />
          </div>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-3 md:py-[84px]">
          <div>
            <h2 className="text-xl !text-mint">Get in touch</h2>
            <address className="mt-4 grid justify-items-start gap-3 not-italic">
              <a href={`mailto:${site.email}`} className="hover:underline">
                {site.email}
              </a>
              {site.phone && (
                <a
                  href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                  className="hover:underline"
                >
                  {site.phone}
                </a>
              )}
              {site.linkedin && (
                <a href={site.linkedin} className="hover:underline">
                  LinkedIn
                </a>
              )}
              {site.location && <span>{site.location}</span>}
            </address>
          </div>

          <div className="md:text-center">
            <Button href="#book" variant="light">
              Book a session
            </Button>
          </div>

          <nav aria-label="Footer" className="md:justify-self-end">
            <h2 className="text-xl !text-mint">Quick links</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-14 gap-y-1.5">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="border-t border-white/15 py-6 text-xs">
          © {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
