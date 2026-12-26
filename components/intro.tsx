"use client";

import { useEffect, useRef, useState } from "react";
import { Rise } from "./rise";
import { FadePhoto } from "./ui";

const WORDS = ["see", "hear"];

/** Types and deletes each word in turn. */
function TypedWord() {
  const [text, setText] = useState(WORDS[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let word = 0;
    let length = WORDS[0].length;
    let deleting = true;
    let timer = setTimeout(tick, 2000);

    function tick() {
      length += deleting ? -1 : 1;
      setText(WORDS[word].slice(0, length));

      let delay = 130;
      if (deleting && length === 0) {
        deleting = false;
        word = (word + 1) % WORDS.length;
      } else if (!deleting && length === WORDS[word].length) {
        deleting = true;
        delay = 2000;
      }
      timer = setTimeout(tick, delay);
    }

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <span className="sr-only">see and hear</span>
      <em aria-hidden="true">{text}</em>
    </>
  );
}

const pill = "mx-auto h-[clamp(170px,30vh,263px)] w-[166px] rounded-[100px]";

/** Pinned section: the second message slides over the first as you scroll. */
export function Intro() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      const swap = Math.min(1, Math.max(0, (progress - 0.2) / 0.6));
      section.style.setProperty("--swap", swap.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="relative h-[300vh] [--swap:0]">
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden">
        <div
          className="scrub-out shell absolute inset-0 flex flex-col justify-center pt-20 text-center"
        >
          <FadePhoto
            src="/images/intro-lake.jpg"
            alt="People sitting side by side, looking out over a lake"
            sizes="166px"
            className={pill}
          />
          <h3 className="reveal heading-md mt-8">
            I <TypedWord /> you.
          </h3>
          <Rise className="heading-xl mt-3">You’re not alone in this.</Rise>
          <Rise as="h3" className="heading-md mt-8">
            Does this <em>sound</em> familiar?
          </Rise>
          <p className="reveal mx-auto mt-5 max-w-[900px] text-base sm:text-xl sm:leading-8">
            The worry that never switches off. The conversations you replay at
            2 a.m. The feeling that you have drifted away from the people you
            love, and from yourself.
          </p>
        </div>

        <div
          className="scrub-in shell absolute inset-0 flex flex-col justify-center pt-20 text-center"
        >
          <FadePhoto
            src="/images/woman-calm.jpg"
            alt="Young woman with her eyes closed, facing warm window light"
            sizes="200px"
            position="object-[45%_20%]"
            className={pill}
          />
          <h3 className="heading-md mt-8">
            The <em>good</em> news?
          </h3>
          <h2 className="heading-xl mt-3">Patterns can change.</h2>
          <h3 className="heading-md mt-8">
            Not overnight, but <em>step by step</em>
          </h3>
          <p className="mx-auto mt-5 max-w-[900px] text-base sm:text-xl sm:leading-8">
            Once you can see how your thoughts, emotions and habits connect, you
            can start to change them. We work on that together, with practical
            strategies you can keep using.
          </p>
        </div>
      </div>
    </section>
  );
}
