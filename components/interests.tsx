"use client";

import { useRef } from "react";
import { interests } from "@/lib/site";
import { Burst, Chevron, FadePhoto, SectionTitle } from "./ui";

export function Interests() {
  const track = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const list = track.current;
    const card = list?.querySelector("li");
    if (!list || !card) return;

    const step = card.offsetWidth + 20;
    const end = list.scrollWidth - list.clientWidth;
    let left = list.scrollLeft + direction * step;
    if (direction === 1 && list.scrollLeft >= end - 5) left = 0;
    if (direction === -1 && list.scrollLeft <= 5) left = end;
    list.scrollTo({ left });
  }

  const arrow =
    "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ink text-mint transition-transform hover:scale-110";

  return (
    <section id="research" className="py-16 lg:pt-[60px] lg:pb-[126px]">
      <div className="reveal mb-8">
        <FadePhoto
          src="/images/woman-reading.jpg"
          alt="Young woman reading a book in an armchair"
          sizes="240px"
          position="object-[45%_center]"
          className="mx-auto h-[300px] w-[210px] rounded-[105px]"
        />
      </div>
      <SectionTitle eyebrow="Research and professional interests">
        What keeps me <em>curious</em>
      </SectionTitle>

      <div className="relative mt-14">
        <button
          type="button"
          aria-label="Previous interests"
          onClick={() => move(-1)}
          className={`${arrow} left-2 md:left-[calc(50%-241px)]`}
        >
          <Chevron className="size-3.5 rotate-180" />
        </button>
        <button
          type="button"
          aria-label="Next interests"
          onClick={() => move(1)}
          className={`${arrow} right-2 md:right-[calc(50%-241px)]`}
        >
          <Chevron className="size-3.5" />
        </button>

        <ul
          ref={track}
          tabIndex={0}
          aria-label="Research and professional interests"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-[max(20px,calc(50%-653px))] [scrollbar-width:none]"
        >
          {interests.map((item) => (
            <li
              key={item.title}
              className="reveal flex min-h-[280px] w-[min(422px,calc(100vw-40px))] shrink-0 snap-center flex-col rounded-card bg-white px-[35px] pt-[45px] pb-5"
            >
              <Burst className="mx-auto size-8 text-ink" />
              <h3 className="mt-5 text-center text-xl leading-[1.3]">
                {item.title}
              </h3>
              <p className="mt-5 border-t border-line pt-5 text-base leading-[1.7] font-medium">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
