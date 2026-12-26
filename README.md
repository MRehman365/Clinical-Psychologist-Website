# Clinical Psychologist Website

A single-page website for Mahroz Dawood, Clinical Psychologist and CBT Therapist. It presents her services, specialties and approach, and lets visitors request a session.

## Features

- Responsive layout with a slide-in mobile menu
- Smooth scrolling, with text that rises into place as you scroll
- Reduced-motion support
- Booking form that opens the visitor's email app with the details filled in
- All copy and contact details in one file, `lib/site.ts`

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Lenis.

## Run it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Before going live

In `lib/site.ts`:

- Set `email` to the real address. The booking form sends to it.
- Set `portrait` to a real photo.
- Fill in `phone`, `location` and `linkedin` if you want them shown.

## Images

The photos of the woman are AI-generated placeholders and do not show Mahroz Dawood. The remaining photos are CC0 stock images.
