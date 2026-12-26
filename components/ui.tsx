import Image from "next/image";
import type { ReactNode } from "react";
import { Rise } from "./rise";

const RAYS = Array.from({ length: 20 }, (_, i) => i * 18);

export function Burst({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {RAYS.map((angle) => (
        <path
          key={angle}
          d="M20 15.5 L19 2 h2 Z"
          fill="currentColor"
          transform={`rotate(${angle} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="5" fill="currentColor" />
    </svg>
  );
}

export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4 1.5 8.5 6 4 10.5" />
    </svg>
  );
}

const buttonStyles = {
  dark: {
    root: "bg-ink text-cream pl-[30px] pr-2",
    dot: "bg-mint text-ink",
  },
  light: {
    root: "bg-mint text-ink pl-[30px] pr-2",
    dot: "bg-ink text-mint",
  },
  ghost: {
    root: "text-ink",
    dot: "bg-ink text-mint",
  },
};

type ButtonProps = {
  children: ReactNode;
  variant?: keyof typeof buttonStyles;
  className?: string;
} & ({ href: string } | { type: "submit" });

export function Button({
  children,
  variant = "dark",
  className = "",
  ...action
}: ButtonProps) {
  const style = buttonStyles[variant];
  const classes = `group/btn inline-flex h-[51px] cursor-pointer items-center gap-5 rounded-full text-sm font-bold whitespace-nowrap ${style.root} ${className}`;
  const content = (
    <>
      {children}
      <span
        className={`grid size-[34px] place-items-center rounded-full transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:scale-105 ${style.dot}`}
      >
        <Chevron className="size-3" />
      </span>
    </>
  );

  return "href" in action ? (
    <a href={action.href} className={classes}>
      {content}
    </a>
  ) : (
    <button type={action.type} className={classes}>
      {content}
    </button>
  );
}

export function SectionTitle({
  children,
  eyebrow,
  align = "center",
}: {
  children: ReactNode;
  eyebrow: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <Rise className="heading-lg">{children}</Rise>
      <p className="reveal eyebrow mt-2.5 [--delay:200ms]">{eyebrow}</p>
    </div>
  );
}

/** Photo whose lower edge blurs and dissolves into the surface behind it. */
export function FadePhoto({
  src,
  alt,
  sizes,
  className = "",
  position = "object-center",
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover [mask-image:linear-gradient(black_66%,transparent_97%)] ${position}`}
      />
      <div className="absolute inset-x-0 bottom-0 h-2/5 backdrop-blur-md [mask-image:linear-gradient(transparent,black_55%)]" />
      {children}
    </div>
  );
}

export function Accordion({
  items,
  name,
  numbered = false,
}: {
  items: { title: string; text: string }[];
  name: string;
  numbered?: boolean;
}) {
  return (
    <div className="border-t border-ink/60">
      {items.map((item, i) => (
        <details
          key={item.title}
          name={name}
          className="group border-b border-ink/60"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-base">
            {numbered ? `Q${i + 1}: ${item.title}` : item.title}
            <Chevron className="size-4 shrink-0 rotate-90 text-ink transition-transform duration-300 group-open:-rotate-90" />
          </summary>
          <p className="max-w-[56ch] pb-7">{item.text}</p>
        </details>
      ))}
    </div>
  );
}
