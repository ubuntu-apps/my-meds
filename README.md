# My Meds

A simple, installable Progressive Web App (PWA) for tracking the medications you
take daily (or several times a day). Describe each medication, set the times you
take it, confirm each dose, skip when needed, and get a reminder 15 minutes
before every scheduled dose.

Works offline and installs to the home screen on both **iPhone (iOS/Safari)** and
**Android (Chrome)**.

## Features

- **Describe medications** — name, dose (e.g. "1 tablet, 500 mg"), and free-text notes.
- **Flexible schedules** — choose how each medication repeats:
  - **Set times** — one or more fixed times of day.
  - **Every X hours** — an interval from a chosen start time (e.g. every 8 hours).
  - **As needed** — no schedule or reminders; log doses ad hoc.
- **Day-of-week** — limit a medication to specific weekdays, or keep it daily.
- **Confirm a dose** — tap *Take* to record it; the time you took it is saved.
- **Skip a dose** — tap *Skip*; the skip is remembered too.
- **Mark all taken** — record every pending dose for today in one tap.
- **Undo** — a recorded dose can be reverted.
- **Reminders** — a notification fires **15 minutes before** each scheduled dose.
- **Snooze** — postpone a due reminder by 15 minutes.
- **History** — every taken/skipped dose is logged by day, with adherence stats
  and a per-medication filter.
- **About** — what the app does and doesn't do, and how to install it.
- **Share** — the last toolbar button: a QR code to scan, a short text message, or an email with install steps.
- **Local & private** — all data is stored on your device (localStorage); nothing
  is sent to a server.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/) with [`vite-plugin-pwa`](https://vite-pwa-org.netlify.app/)
- [`lucide-react`](https://lucide.dev/) icons

## Getting started

```bash
npm install
npm run generate-icons   # renders the PWA icons from the SVG sources
npm run dev              # start the dev server
```

Then open the printed local URL. To test installability and notifications, build
and preview a production bundle:

```bash
npm run build
npm run preview
```

## Notifications

Tap **Enable** on the reminder banner to grant notification permission. Reminders
are scheduled while the app is open or running in the background. A due dose can be
**snoozed** for 15 minutes from the Today screen, which re-fires the reminder later
(unless you take or skip it first).

> **iOS note:** Safari only delivers web notifications when the app has been
> **added to the Home Screen** (Share → *Add to Home Screen*) and opened from
> there. On Android/Chrome, notifications work in the browser and when installed.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (PWA enabled in dev). |
| `npm run build` | Type-check and build for production. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |
| `npm run generate-icons` | Regenerate PNG icons from the SVG sources. |

## Hosting

The app is on AWS at `my-meds.appfront.cc`: `infra/` is a CDK stack (`MyMeds`), a private S3 bucket
behind CloudFront, using the `*.appfront.cc` certificate.

```bash
cd infra && npm install && npx cdk deploy MyMeds   # first time only
npm run deploy                                      # build, upload, refresh CloudFront
```

After the first deploy, add a CNAME at the DNS provider: `my-meds` → the stack's `DnsTarget` output.

Pushing to `main` also publishes a copy to GitHub Pages, under `/my-meds/`. Medications are saved in the
browser for one address, so the two copies don't share data.

## License

Part of the [ubuntu-apps](https://github.com/ubuntu-apps) collection.
