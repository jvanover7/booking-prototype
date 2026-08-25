# GreenWorks Booking — App Store Submission Runbook

Everything needed to take this repo from web app to a live iOS app, in order.

**What's already done** (in this repo, no Mac required):

- Capacitor 8 iOS project scaffolded at `ios/`
- Mobile static-export build (`npm run build:mobile`) that ships the UI in the
  app bundle and calls our hosted API over HTTPS — ISN credentials never leave
  the server
- Native capabilities wired: location-based address prefill, haptics, iOS share
  sheet, in-app Safari, push registration
- `PrivacyInfo.xcprivacy` written and registered in the Xcode project
- `Info.plist` permission strings, portrait lock, arm64, encryption declaration
- App icon (1024pt, no alpha) and splash screens generated
- CORS on `/api/*` for the native origin

**What needs a Mac.** Everything from [Phase 3](#phase-3--build-and-sign)
onward requires macOS with Xcode. Steps are written so someone who has never
shipped an iOS app can follow them.

---

## Phase 0 — Decisions to make first

Two things block everything else. Settle them now.

### 0.1 Who owns the developer account

Enroll as an **organization**, not an individual. Individual accounts publish
under a personal name, can't add team members, and are painful to transfer
later.

Organization enrollment requires:

| Requirement | Notes |
|---|---|
| Legal entity | Corporation, LLC, or LP. **DBAs and trade names are rejected.** |
| D-U-N-S Number | Free from Dun & Bradstreet. Must be registered to the exact legal entity. |
| Legal authority | The enroller must be able to bind the company, or have documented authority. |
| $99/yr | Per organization, not per app. |

**Start the D-U-N-S lookup today.** It's free but can take up to ~5 business
days if D&B has to create a new record, and nothing else can proceed without it.
Look it up first at
[Apple's D-U-N-S tool](https://developer.apple.com/enroll/duns-lookup/) — GreenWorks
may already have one.

⚠️ The entity name, address, and phone Apple sees must match the D&B record
character-for-character. Mismatches are the single most common cause of
multi-week enrollment delays.

### 0.2 Where the API lives

The app ships its UI locally but calls our server for everything ISN-related.
That origin gets **baked into the binary at build time** and can only be
changed by shipping an update.

Use a stable, permanent hostname. `https://greenworks.genesisflowlabs.com`
works today, but if there's any chance the booking engine moves to a
GreenWorks-owned domain, **point the app at the final domain now** — or put a
permanent redirect in place before launch.

---

## Phase 1 — Accounts and identifiers

### 1.1 Enroll in the Apple Developer Program

1. Get the D-U-N-S Number (0.1 above).
2. Enroll at [developer.apple.com/programs/enroll](https://developer.apple.com/programs/enroll/)
   as an **Organization**, using an Apple ID with 2FA on a company email —
   **not** a personal Apple ID, and not an address tied to one employee.
   `appstore@greenworksinspections.com` or similar.
3. Pay the $99. Approval typically takes 1–3 days once D&B matches.

### 1.2 Create the App ID

In [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources/identifiers/list):

- **Identifier:** `com.greenworksinspections.booking` (already set in
  `capacitor.config.ts` and the Xcode project — keep them identical)
- **Description:** GreenWorks Booking
- **Capabilities:** enable **Push Notifications**

> **Push is optional but recommended.** The app already registers for it and
> degrades gracefully if declined. If you skip it, Apple emails an
> `ITMS-90078` warning on upload — a warning, not a rejection. If you keep it,
> Apple Review may ask what you use it for; answer: inspection reminders and
> report-ready alerts.

### 1.3 Create the App Store Connect record

At [appstoreconnect.apple.com](https://appstoreconnect.apple.com) → Apps → **+**:

| Field | Value |
|---|---|
| Platform | iOS |
| Name | GreenWorks Inspections |
| Primary language | English (U.S.) |
| Bundle ID | `com.greenworksinspections.booking` |
| SKU | `GW-BOOKING-IOS-001` |
| User Access | Full Access |

App names must be globally unique. If "GreenWorks Inspections" is taken, try
"GreenWorks Home Inspections". Full metadata copy is in
[`METADATA.md`](./METADATA.md).

---

## Phase 2 — Prerequisites you must have hosted

Apple checks these. Missing them is an automatic rejection.

- [ ] **Privacy policy at a public URL.** Required for every app. Must
      specifically cover: name/email/phone collection, the property address,
      one-time device location use, and push tokens. It must be reachable
      without logging in.
- [ ] **Support URL.** A real page with a way to reach a human — the existing
      contact page plus the (855) 349-6757 number is fine.
- [ ] **API origin serving HTTPS** with a valid certificate. iOS App Transport
      Security blocks cleartext; the build script refuses non-HTTPS origins.
- [ ] **CORS deployed.** The `next.config.ts` in this branch allows
      `capacitor://localhost` on `/api/*`. **This must be live on the server
      before the app can talk to it.** Deploy the web app from this branch first.
- [ ] **Google Maps key accepts the app.** The Places key is currently
      restricted by HTTP referrer, which native requests don't send. In Google
      Cloud Console either add an iOS-app restriction for
      `com.greenworksinspections.booking`, or issue a separate key for the app.
      Set `GOOGLE_MAPS_SERVER_KEY` server-side for the new `/api/geocode` route.

---

## Phase 3 — Build and sign

*Requires macOS + Xcode 16 or later, from the Mac App Store.*

### 3.1 Build the web bundle

```bash
git clone <repo> && cd booking-prototype
npm install

NEXT_PUBLIC_API_BASE_URL=https://greenworks.genesisflowlabs.com \
NEXT_PUBLIC_GOOGLE_MAPS_KEY=<the app's Maps key> \
  npm run build:mobile

npx cap sync ios
```

`build:mobile` stages an isolated copy of the tree, strips the server-only API
routes, static-exports the UI, verifies no server secret names leaked into the
bundle, and writes `out/`. It never touches the normal `npm run build`
production path.

### 3.2 Replace the app icon ⚠️

**Do this before submitting.** `public/gw-logo.png` is only 250×250, so the
generated icon is an upscale and looks soft at 1024pt. Apple rejects visibly
pixelated icons.

1. Export the GreenWorks mark at **1024×1024 or larger** from the vector
   original, save as `public/icon-master.png`.
2. `python3 scripts/generate-ios-assets.py`
3. `npx cap sync ios`

Also worth considering: the full wordmark is unreadable at home-screen size.
A cropped version of just the building/roofline mark on a green field will read
far better. Design call, but make it deliberately.

### 3.3 Open and configure Xcode

```bash
npx cap open ios
```

In the **App** target:

- **Signing & Capabilities** → check *Automatically manage signing*, pick the
  GreenWorks team. Xcode provisions the profile.
- If using push: **+ Capability** → **Push Notifications**. Xcode creates and
  wires the entitlements file automatically — don't hand-create one.
- **General** → confirm Version `1.0` and Build `1`.
- Confirm **Deployment Target** is iOS 15.0 (already set).

### 3.4 Run on a real device

The simulator can't verify location permissions or push. Plug in an iPhone,
select it, press ⌘R, and walk the whole flow:

- [ ] "Use my current location" prompts for permission and fills the address
- [ ] Denying location shows the fallback message, doesn't dead-end
- [ ] Google Places autocomplete returns suggestions (proves the Maps key works
      natively)
- [ ] Availability slots load from ISN (proves CORS is live)
- [ ] A test booking reaches ISN
- [ ] Share sheet opens on the confirmation screen
- [ ] Haptics fire on step changes
- [ ] Nothing is hidden behind the notch or home indicator

---

## Phase 4 — The rejection risk that actually matters

Payments are a non-issue for us (see
[`PAYMENTS-AND-COMMISSION.md`](./PAYMENTS-AND-COMMISSION.md)). **Guideline 4.2,
Minimum Functionality, is the real threat:**

> Your app should include features, content, and UI that elevate it beyond a
> repackaged website. If your app is not particularly useful, unique, or
> "app-like," it doesn't belong on the App Store.

A wrapped booking form is exactly the shape of app reviewers reject. What this
branch adds to clear that bar:

| Capability | Why it counts |
|---|---|
| Location-based address prefill | Uses a device sensor; genuinely faster than typing at the property |
| iOS share sheet on confirmation | Native system integration, not a web fallback |
| Haptic step feedback | Platform-native interaction |
| Push registration | Inspection reminders and report-ready alerts |
| Bundled offline UI | The app is installed, not fetched — it isn't a web view pointed at a URL |

**If it still gets rejected under 4.2**, the strongest next additions are, in
order: camera capture for property photos attached to the booking, saved
properties with inspection history, and push-delivered report notifications.
Each is a real reason to have the app rather than the website.

---

## Phase 5 — Upload

### 5.1 Archive

In Xcode: set the destination to **Any iOS Device (arm64)** — *not* a simulator,
or Archive is greyed out — then **Product → Archive**.

### 5.2 Upload

When the Organizer opens: **Distribute App → App Store Connect → Upload**.
Accept the defaults (symbols on, automatic signing). Processing takes 5–60
minutes; you'll get an email.

Expect one automated email flagging anything malformed. `ITMS-90078` (push
entitlement) is the likely one if you skipped push in 1.2.

### 5.3 TestFlight first

Do not submit straight to review. In App Store Connect → **TestFlight**, add
internal testers (anyone on the team, no review needed) and run real bookings
through it for a few days. Internal TestFlight builds are available in minutes.

---

## Phase 6 — Submit for review

Fill in everything from [`METADATA.md`](./METADATA.md), then:

### 6.1 Screenshots

Required: **6.9" iPhone** (1320×2868 or 1290×2796). Apple scales these to
smaller phones, so one set is enough. iPad screenshots are only needed if you
leave iPad support on — simplest to set **Devices: iPhone only** in Xcode and
skip them.

Capture from the simulator (⌘S saves to Desktop) on an iPhone 16 Pro Max. Five
shots, in flow order: service type → address → packages → scheduler →
confirmation.

### 6.2 App Privacy

App Store Connect → **App Privacy**. Must match `PrivacyInfo.xcprivacy`:

| Data type | Linked to user | Tracking | Purpose |
|---|---|---|---|
| Name | Yes | No | App Functionality |
| Email Address | Yes | No | App Functionality |
| Phone Number | Yes | No | App Functionality |
| Physical Address | Yes | No | App Functionality |
| Precise Location | Yes | No | App Functionality |

Answer **No** to "Do you use data to track?" — we don't, and answering yes
triggers App Tracking Transparency requirements we'd then have to implement.

### 6.3 Review notes

Reviewers need to reach the end of the flow without booking a real inspection.
Copy the notes from [`METADATA.md`](./METADATA.md) — they include a serviceable
ZIP code, which matters because our ZIP validation blocks progress outside our
six states and a reviewer entering a California address would otherwise be
stuck.

### 6.4 Submit

**Add for Review → Submit**. First reviews typically land in 24–48 hours.

If rejected, Apple replies in Resolution Center with a guideline number. Fix,
increment the **Build** number (not Version), re-archive, re-upload, reply in
the thread. Rejections are routine — most apps get at least one.

---

## After launch

- **Version vs Build:** Version is what customers see (`1.0.1`). Build must
  increase on *every* upload, even for the same version.
- **Shipping web changes:** UI changes require a new App Store build. Changes
  behind `/api/*` reach the app immediately, since those are server-side —
  which means **a breaking API change will break shipped apps**. Version the API
  or keep it backward compatible.
- **Annual renewal:** the $99 auto-renews. If it lapses, the app is **removed
  from the App Store.** Put a calendar reminder on it.
- Keep `capacitor.config.ts`'s `appId` and the Xcode bundle ID in sync forever.
