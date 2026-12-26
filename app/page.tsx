import Image from "next/image";
import { BookingForm } from "@/components/booking-form";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { BenefitArt, ServiceArt } from "@/components/illustrations";
import { Interests } from "@/components/interests";
import { Intro } from "@/components/intro";
import { Rise } from "@/components/rise";
import {
  Accordion,
  Burst,
  Button,
  FadePhoto,
  SectionTitle,
} from "@/components/ui";
import {
  about,
  benefits,
  faqs,
  roles,
  services,
  site,
  skills,
  steps,
} from "@/lib/site";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Intro />
        <Benefits />
        <Services />
        <Roles />
        <Specialties />
        <About />
        <Interests />
        <Booking />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[max(100svh,700px)] items-end overflow-hidden lg:items-center">
      <Image
        src="/images/hero-woman.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-[68%_center] lg:object-[85%_center]"
      />
      <div className="absolute inset-0 hidden bg-linear-to-r from-cream from-15% to-transparent to-55% lg:block" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent from-15% to-cream to-55% lg:from-65% lg:to-98%" />
      <div className="absolute -bottom-40 -left-40 size-[480px] rounded-full bg-mint blur-3xl" />

      <div className="shell relative pt-[46svh] pb-12 lg:pt-28 lg:pb-10">
        <div className="mx-auto max-w-[500px] text-center lg:mx-0 lg:ml-3">
          <Rise as="h1" className="heading-lg">
            {site.name}
          </Rise>
          <p className="reveal my-7 flex items-center gap-5 text-xs before:h-px before:flex-1 before:bg-ink after:h-px after:flex-1 after:bg-ink">
            <span>
              <strong>Clinical Psychologist</strong> and{" "}
              <strong>CBT Therapist</strong>
            </span>
          </p>
          <Rise as="p" className="heading-xl font-serif text-ink">
            Stop carrying this alone.
          </Rise>
          <p className="reveal mt-4 mb-8 [--delay:350ms]">
            Psychological support, career counselling and personal development.
          </p>
          <div className="reveal [--delay:450ms]">
            <Button href="#book">Book a Session</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="shell py-16 lg:py-[126px]">
      <SectionTitle eyebrow="What our work together can support.">
        Room to <em>grow</em>
      </SectionTitle>
      <ul className="mt-16 grid gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((item) => (
          <li key={item.art} className="reveal text-center">
            <BenefitArt name={item.art} />
            <div className="mt-9 border-line px-[30px] sm:border-l sm:[li:first-child_&]:border-0">
              <h3 className="heading-sm">
                {item.title[0]} <em>{item.title[1]}</em>
              </h3>
              <p className="mt-2.5">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="shell pt-4 lg:pt-0">
      <SectionTitle eyebrow="Three ways to work with me.">
        How I can <em>support</em> you
      </SectionTitle>
      <ul className="mt-14 grid gap-5 lg:grid-cols-3">
        {services.map((item) => (
          <li
            key={item.art}
            className="reveal flex flex-col items-center rounded-card bg-white px-6 pt-[45px] pb-10 text-center sm:px-10"
          >
            <h3 className="heading-md">
              {item.title[0]} <em className="block">{item.title[1]}</em>
            </h3>
            <div className="my-7 w-full max-w-[300px]">
              <ServiceArt name={item.art} />
            </div>
            <p>{item.text}</p>
            <ul className="mt-4 mb-7">
              {item.points.map((point) => (
                <li key={point}>
                  <span className="mr-2 text-ink">•</span>
                  {point}
                </li>
              ))}
            </ul>
            <Button href="#book" className="mt-auto">
              {item.action}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Roles() {
  return (
    <section
      aria-label="Professional roles"
      className="bg-linear-to-b from-transparent to-white pt-16 pb-14"
    >
      <ul className="reveal shell flex max-w-[1080px] flex-wrap items-center justify-center gap-x-[50px] gap-y-5 text-center text-lg font-bold text-ink/70">
        {roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
    </section>
  );
}

function Specialties() {
  return (
    <section
      id="specialties"
      className="bg-linear-to-b from-white from-20% to-[#f2fff8] py-[63px]"
    >
      <div className="shell">
        <SectionTitle eyebrow="Clinical, coaching and research skills.">
          Areas of <em>specialty</em>
        </SectionTitle>
        <div className="mx-auto mt-14 grid max-w-[1000px] gap-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
          {skills.map((group) => (
            <div key={group.title} className="reveal">
              <h3 className="heading-sm italic">{group.title}</h3>
              <ul className="mt-5 grid gap-[18px]">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm font-bold text-ink before:size-1.5 before:shrink-0 before:rounded-full before:bg-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Shows an AI-generated stand-in until `site.portrait` is set to a real photo. */
function Portrait() {
  return (
    <FadePhoto
      src={site.portrait ?? "/images/woman-psychologist.jpg"}
      alt={
        site.portrait
          ? `Portrait of ${site.name}`
          : "Young woman in a beige blazer sitting in a counselling room"
      }
      sizes="(min-width: 1024px) 488px, 90vw"
      position="object-top"
      className="aspect-square rounded-card"
    >
      <Burst className="absolute top-5 left-5 size-12 text-white" />
    </FadePhoto>
  );
}

function About() {
  return (
    <section
      id="about"
      className="bg-linear-to-b from-[#f2fff8] to-transparent to-40% py-[63px]"
    >
      <div className="shell">
        <Rise className="mx-auto max-w-[1000px] text-center text-[clamp(34px,4.2vw,60px)] leading-[1.1] tracking-[-0.017em]">
          Understanding <em>yourself</em> is the first step towards a healthier,
          more <em>fulfilling</em> life.
        </Rise>

        <div className="mt-16 grid items-start gap-12 lg:mt-[90px] lg:grid-cols-[minmax(0,528px)_1fr] lg:gap-[90px] xl:gap-[123px]">
          <figure className="reveal rounded-[45px] bg-white p-5">
            <Portrait />
            <figcaption className="px-4 pt-9 pb-5 text-center">
              <h3 className="heading-sm">
                Meet <em>{site.name}</em>
              </h3>
              <p className="mt-3 text-base leading-[1.7] font-medium">
                {site.title}
              </p>
            </figcaption>
          </figure>

          <div className="reveal lg:pt-16">
            <div className="mb-8 grid gap-4 text-base leading-[1.7] font-medium">
              <p>
                As a Clinical Psychologist and CBT-focused Therapist, I aim to
                help individuals understand their thoughts, emotions and
                behavioural patterns, while developing practical strategies to
                overcome psychological and personal challenges.
              </p>
              <p>
                Let’s connect and work towards better mental well-being and
                personal growth.
              </p>
            </div>
            <Accordion items={about} name="about" />
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="#expect">See what to expect</Button>
              <Button href="#services" variant="ghost">
                Explore services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const contacts = [
    site.phone && {
      label: site.phone,
      href: `tel:${site.phone.replace(/[^\d+]/g, "")}`,
    },
    { label: site.email, href: `mailto:${site.email}` },
  ].filter((contact) => contact !== null && contact !== "");

  return (
    <section id="book" className="px-4 sm:px-[30px]">
      <div className="mx-auto max-w-[1340px] rounded-card bg-white px-5 py-12 sm:px-[30px] lg:py-[60px]">
        <div className="grid gap-12 lg:grid-cols-[743fr_487fr] lg:gap-[50px]">
          <div className="flex flex-col">
            <Rise className="heading-lg">
              Ready to take the <em>first</em> step?
            </Rise>
            <p className="reveal mt-2.5 mb-6">
              It starts with one conversation. You don’t need to have the right
              words yet.
            </p>
            <FadePhoto
              src="/images/woman-writing.jpg"
              alt="Young woman smiling at a desk while writing in a notebook"
              sizes="(min-width: 1024px) 743px, 95vw"
              position="object-[55%_top]"
              className="min-h-[420px] flex-1 rounded-card"
            >
              <div className="absolute inset-x-4 bottom-8 flex flex-wrap justify-center gap-3 sm:bottom-11 sm:gap-5">
                {contacts.map((contact) => (
                  <a
                    key={contact.href}
                    href={contact.href}
                    className="rounded-full bg-white/70 px-7 py-4 text-base font-medium text-ink backdrop-blur-md transition-colors hover:bg-mint"
                  >
                    {contact.label}
                  </a>
                ))}
              </div>
            </FadePhoto>
          </div>

          <div className="lg:pt-4">
            <Burst className="mx-auto size-9 text-ink" />
            <h3 className="heading-sm mt-4 text-center">Book a session</h3>
            <BookingForm />
          </div>
        </div>

        <div
          id="expect"
          className="mt-14 flex flex-col gap-8 lg:mt-[60px] lg:flex-row lg:items-center"
        >
          <h3 className="heading-sm text-center whitespace-nowrap lg:rotate-180 lg:px-5 lg:[writing-mode:vertical-rl]">
            What to <em>expect?</em>
          </h3>
          <ol className="grid flex-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="reveal relative px-4 text-center before:absolute before:top-[25px] before:left-1/2 before:hidden before:h-px before:w-full before:bg-line lg:before:block lg:last:before:hidden"
              >
                <span className="relative mx-auto grid size-[50px] place-items-center rounded-full border border-line bg-white text-base font-medium">
                  {i + 1}
                </span>
                <h4 className="mt-2.5 !font-sans text-base leading-[1.7] font-medium">
                  {step.title}
                </h4>
                <p className="mt-2.5">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section
      id="faq"
      className="shell grid items-start gap-10 pt-16 lg:grid-cols-2 lg:gap-5 lg:pt-[126px]"
    >
      <div className="flex flex-col items-start gap-8">
        <SectionTitle eyebrow="Good things to know first." align="left">
          Frequently <em>Asked</em> <br /> Questions
        </SectionTitle>
        <div className="reveal w-full max-w-[540px]">
          <FadePhoto
            src="/images/woman-listening.jpg"
            alt="Young woman on a sofa holding a mug and listening"
            sizes="(min-width: 640px) 540px, 90vw"
            className="aspect-[4/3] rounded-card"
          />
        </div>
        <Button href="#book">Ask a question</Button>
      </div>
      <Accordion items={faqs} name="faq" numbered />
    </section>
  );
}
