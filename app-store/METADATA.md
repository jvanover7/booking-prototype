# App Store Connect — Metadata

Copy-paste values for the App Store Connect listing. Character limits are
Apple's and are enforced on save.

---

## Identity

| Field | Value |
|---|---|
| App Name (30 max) | `GreenWorks Inspections` |
| Subtitle (30 max) | `Book a home inspection` |
| Bundle ID | `com.greenworksinspections.booking` |
| SKU | `GW-BOOKING-IOS-001` |
| Primary Category | Business |
| Secondary Category | Utilities |
| Content Rating | 4+ |
| Price | Free |

> `GreenWorks Inspections` is 22 characters and `Book a home inspection` is 22 —
> both fit. If the name is already taken, `GreenWorks Home Inspections` (27) is
> the fallback.

---

## Promotional Text (170 max)

Editable without submitting a new build — use it for seasonal messaging.

```
Booking a home inspection takes about two minutes. Pick your service, choose a package, grab a time that works, and you're done. Serving TX, CO, FL, GA, OH and OK.
```

---

## Description (4000 max)

```
Book a professional home inspection in about two minutes.

GreenWorks is the largest independently owned inspection company in the country, with 2,400+ inspections a month and a 4.9-star average across more than 7,000 Google reviews. This app is the fastest way to get one scheduled.

HOW IT WORKS

1. Pick your service — pre-owned home, new construction, commercial, environmental, or engineering
2. Enter the property address, or tap once to use your current location
3. Choose the package that fits
4. Pick a real available time from our inspectors' live calendars
5. Confirm — you're booked

No callbacks to schedule the callback. No waiting on a quote. You see actual open slots and take one.

WHAT YOU GET

Every pre-owned home inspection includes a licensed professional inspection, infrared thermal imaging, a foundation elevation map, sprinkler and irrigation check, full system and structural evaluation, digital photo reports, a repair estimate report, insurance claims history, and a 90-day termite guarantee.

Greener and Greenest packages add sewer line scoping, pool/spa or septic/well inspection, air quality readings, 3D floor plans, square footage verification, and an engineer-stamped foundation report.

Building new? Our NC packages cover pre-drywall, final pre-closing, 11-month warranty, repair verification, and blue tape walkthroughs.

BUILT FOR YOUR PHONE

- Tap once to fill in the property address from where you're standing
- Live inspector availability, not a request form
- Add your appointment straight to your calendar
- Share the details with your agent or client in a tap
- Your progress is saved if you need to step away

WHERE WE WORK

Texas, Colorado, Florida, Georgia, Ohio, and Oklahoma.

Licensed and insured. Inc. 5000 honoree. BBB A+ rated. Inspections performed above TREC standards.

Questions? Call (855) 349-6757.
```

---

## Keywords (100 max, comma-separated, no spaces)

```
home inspection,inspector,house,realtor,property,buyer,new construction,sewer,radon,termite,closing
```

That's 99 characters. Don't repeat words already in the app name or subtitle —
Apple indexes those separately, so "greenworks" and "book" would be wasted.

---

## URLs

| Field | Value |
|---|---|
| Support URL | `https://greenworksinspections.com/contact` |
| Marketing URL | `https://greenworksinspections.com` |
| Privacy Policy URL | **Required — must be live before submission** |

⚠️ Verify all three resolve publicly without a login. A 404 on the privacy
policy is an automatic rejection.

---

## What's New in This Version

For 1.0:

```
First release. Book a GreenWorks home inspection in about two minutes — pick your service, choose a package, and take a real open slot on our inspectors' calendars.
```

---

## App Review Information

| Field | Value |
|---|---|
| Sign-in required | **No** |
| Contact first/last name | *(the person who can answer a reviewer call)* |
| Phone | `+1 855 349 6757` |
| Email | *(monitored inbox — reviewers do email)* |

### Notes for the reviewer

```
GreenWorks Inspections is a home inspection company operating in Texas, Colorado, Florida, Georgia, Ohio and Oklahoma. This app lets a customer schedule an inspection at a property. No account or login is required.

TESTING THE FLOW

Our service-area check will block progress on an address outside the six states we serve. Please use a ZIP code inside our coverage area, for example:

  Address: 1200 Main Street
  City: Dallas
  State: TX
  ZIP: 75201

That will pass validation and let you continue through package selection, scheduling, and confirmation.

PAYMENTS

The app does not collect payment. Inspections are performed in person at the property and billed afterward, so under Guideline 3.1.3(e) no in-app purchase is used.

LOCATION

Location is requested only when the customer taps "Use my current location" on the address step, and is used once to fill in the property address. It is not collected in the background or used for tracking. Declining is fully supported — the address can be typed instead.

PUSH NOTIFICATIONS

Used to send inspection reminders and a notification when the inspection report is ready.

FINAL STEP

Submitting the confirmation screen creates a real order in our scheduling system. If you would prefer not to complete a live booking, please stop at the confirmation step, or let us know and we will provide a sandbox build.
```

---

## Screenshots

**Required:** 6.9" iPhone display — 1320×2868 or 1290×2796 portrait. Apple
scales these down for every smaller iPhone, so this single set covers all
iPhones.

iPad screenshots are only required if iPad support is left enabled. Setting
**Devices: iPhone** in the Xcode target avoids that entirely, and is the right
call for v1 — this is a phone flow.

Capture on an iPhone 16 Pro Max simulator with ⌘S. Five shots in flow order:

| # | Screen | Suggested caption |
|---|---|---|
| 1 | Hero + service type | Book in minutes, not hours |
| 2 | Address step (with location button) | One tap fills your address |
| 3 | Package cards | Three packages. No surprises. |
| 4 | Scheduler with live slots | Real openings, not a request form |
| 5 | Confirmation screen | Booked. Confirmation on its way. |

Captions are optional but lift conversion — most people never read the
description.

---

## App Privacy answers

Must match `ios/App/App/PrivacyInfo.xcprivacy` exactly. See
[`SUBMISSION-RUNBOOK.md`](./SUBMISSION-RUNBOOK.md) §6.2 for the full table.

Summary: Name, Email, Phone, Physical Address, Precise Location — all **linked
to the user**, all **App Functionality**, **none used for tracking**.

Answer **No** to "Do you use data to track you?" Answering yes would require
implementing App Tracking Transparency prompts.
