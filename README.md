# Parceler Web

Parceler is a parcel tracking web app that lets you follow shipments from more than three thousand couriers in one place. This repository contains the marketing and tracking website built with Next.js, React and Tailwind CSS.

## What this app does

- Track a parcel by tracking number across more than three thousand carriers such as FedEx, UPS, DHL, USPS, Bluedart and Delhivery
- Browse a searchable directory of supported carriers
- Read carrier specific tracking tips and frequently asked questions
- Learn how the service works step by step
- Promote the Parceler mobile app for iOS and Android

## Pages

- Home with hero, tracking form, features overview, carriers grid and call to action
- How it works walkthrough
- Features page with detailed feature rows
- Carriers directory with per carrier detail pages
- Tracking results page

## Tech stack

- Next.js sixteen with the App Router
- React nineteen
- TypeScript
- Tailwind CSS four
- Plus Jakarta Sans from Google Fonts

## Project structure

```
app
  carriers        carrier directory and detail pages
  components      reusable layout, section and ui components
  data            static data such as carriers, features, steps and faqs
  features        features page
  how-it-works    how it works page
  lib             utility helpers
  tracking        tracking results page
  globals.css     global styles
  layout.tsx      root layout with navbar, faq and footer
  page.tsx        home page
```

## Getting started

Install dependencies

```
npm install
```

Run the development server

```
npm run dev
```

Open http://localhost:3000 in your browser.

## Build for production

```
npm run build
npm run start
```

## Lint

```
npm run lint
```

## Scripts

- dev starts the next dev server
- build creates a production build
- start runs the production build
- lint runs eslint

## License

Private project. All rights reserved.
