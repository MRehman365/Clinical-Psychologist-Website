"use client";

import type { FormEvent } from "react";
import { bookingOptions, site } from "@/lib/site";
import { Button } from "./ui";

/**
 * There is no backend yet, so submitting opens the visitor's email app with the
 * details filled in. Swap `handleSubmit` for a server action to store requests.
 */
export function BookingForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const subject = `Session request: ${value("service")}`;
    const body = [
      `Name: ${value("firstName")} ${value("lastName")}`,
      `Email: ${value("email")}`,
      `Phone: ${value("phone") || "Not given"}`,
      `Service: ${value("service")}`,
      "",
      value("message"),
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-9 grid gap-5 sm:grid-cols-2">
      <label className="grid gap-1.5">
        Your name
        <input
          name="firstName"
          required
          autoComplete="given-name"
          placeholder="First name"
          className="field"
        />
      </label>
      <label className="grid gap-1.5">
        Last name
        <input
          name="lastName"
          required
          autoComplete="family-name"
          placeholder="Last name"
          className="field"
        />
      </label>
      <label className="grid gap-1.5 sm:col-span-2">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="your@mail.com"
          className="field"
        />
      </label>
      <label className="grid gap-1.5 sm:col-span-2">
        Phone number
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Optional"
          className="field"
        />
      </label>
      <label className="grid gap-1.5 sm:col-span-2">
        What would you like help with?
        <select name="service" required defaultValue="" className="field">
          <option value="" disabled>
            Select an option
          </option>
          {bookingOptions.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 sm:col-span-2">
        Message
        <textarea
          name="message"
          rows={4}
          placeholder="Share a little about what you’d like to discuss (optional)"
          className="field"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit">Submit</Button>
        <p className="text-xs">Opens your email app to send the request.</p>
        <p className="basis-full text-xs">
          This is not a crisis service. If you are in immediate danger, please
          contact your local emergency services.
        </p>
      </div>
    </form>
  );
}
