# Apple's Cut: What We Actually Owe

**Prepared for:** Finance / CFO review
**Re:** "Apple will take 30% if we process through them, correct?"
**Date:** August 2026

---

## Short answer

**No — not for what we sell.** A home inspection is a service performed in
person at a property. Apple's own rules say we **may not** run that through
In-App Purchase, and Apple takes **0%** of it.

The 30% only applies to *digital* goods and services consumed inside the app.
That's a different product line than the one we have today.

So the workaround in the question — "make the app access-only and charge on our
webstore" — **isn't necessary for inspections.** We can take payment directly in
the app, with Apple Pay or a card, and keep the full amount minus normal
processing fees.

There is one place the 30% question becomes real, and it's worth getting ahead
of. See [Where this does bite us](#where-this-does-bite-us).

---

## The rule, in Apple's words

Apple's App Review Guideline **3.1.3(e), "Goods and Services Outside of the
App"**:

> If your app enables people to purchase physical goods or services that will be
> consumed outside of the app, you must use purchase methods other than in-app
> purchase to collect those payments, such as Apple Pay or traditional credit
> card entry.

Read that carefully: it isn't permission, it's a requirement. Apple does not
*let* us skip IAP for inspections — Apple **forbids** us from using IAP for
them. This is the same rule Uber, DoorDash, Instacart, and every
home-services booking app operates under. None of them pay Apple a commission
on the ride, the delivery, or the job.

An inspection is performed by a licensed human being standing inside a house.
It is not consumable in the app under any reading. We are squarely in 3.1.3(e).

**Commission on inspection revenue: 0%.** Our only cost is the payment
processor (Stripe/Adyen territory, roughly 2.9% + $0.30), which we would pay on
the web anyway.

---

## What the 30% actually is

For completeness, since the number is in the air:

| Situation | Apple's cut |
|---|---|
| In-person services (our inspections) | **0%** |
| Digital goods/subscriptions, standard rate | 30% |
| Digital goods/subscriptions, Small Business Program | 15% |
| Digital subscriptions after 12 months of continuous service | 15% |

The **Small Business Program** caps us at 15% as long as we take under **$1M USD
in annual proceeds across all our apps** — proceeds meaning after Apple's cut,
not gross. Any digital business we start would qualify on day one and would stay
there for a long time. Enrollment is not automatic; we'd have to opt in.

So even in the worst case the realistic number for us is **15%, not 30%**.

---

## Where this does bite us

The CFO asked about "subscription-type models." That's the right instinct,
because the answer flips depending on *what the subscription buys.*

**The test is simple: what does the customer's money actually get them?**

| If the subscription delivers… | Guideline | Apple's cut |
|---|---|---|
| Recurring in-person visits — annual re-inspections, maintenance walkthroughs, warranty inspections | 3.1.3(e) | **0%** |
| Digital features inside the app — report vault, home-management dashboard, AI assistant, premium content | 3.1.1 | **15–30%, IAP required** |

Now look at what we already advertise. Our Green/Greener/Greenest packages
include **"Online Home Management Platform"** and **"GreenWorks HomeHub."**
Today those are bundled with a physical inspection, so they ride along as part
of a real-world service and raise no issue.

But if we ever sell a standalone **"GreenWorks Home Care"**-type subscription
whose value is the app dashboard rather than a scheduled visit, that lands in
3.1.1 and Apple will require IAP and take its cut. This is the scenario to
design around now, before it exists.

### Does an annual membership change the answer?

**No.** This came up as a live product idea — a $99/year membership, in the
shape of [Lowe's HomeCare+](https://corporate.lowes.com/newsroom/press-releases/lowes-launches-associate-powered-home-maintenance-subscription-called-homecare-nationwide-03-17-26)
(launched March 2026: $99/yr, two in-home visits, up to seven maintenance
services each, plus 5% off parts and loyalty status). Worth being precise,
because recurring billing is where people assume Apple's cut kicks in.

Recurring billing is not what Apple looks at. 3.1.3(e) turns on **where the
value is consumed**, not how often we bill. Nothing in it distinguishes
one-time from recurring.

The rule that gets mistaken for the opposite is **3.1.2(a)**, which governs
auto-renewable subscriptions sold *through* In-App Purchase. Every example
Apple gives is digital:

> new game levels; episodic content; multiplayer support; apps that offer
> consistent, substantive updates; access to large collections of, or
> continually updated, media content; software as a service ("SAAS"); and
> cloud support.

That's a scoping rule for digital subscriptions, not a mandate that every
subscription use IAP. A membership that buys two in-home visits is a service
subscription — the same shape as AAA, Costco, a pest control plan, or a lawn
care plan. None of them pay Apple a commission.

**Where it would break.** Not the visits — the *other* parts of the bundle. If
the headline benefit drifts to something app-based (a premium HomeHub
dashboard, a report vault, unlimited digital reports), that portion is a
digital feature unlocked by a purchase and 3.1.1 pulls it into IAP. Note that
Lowe's bundles 5% off parts and loyalty status: real-world benefits, not in-app
content. Ours needs to stay on that side of the line.

**The test to apply before we price it:** if we deleted the app entirely, would
the member still get most of what they paid for? If yes, it's a service
subscription at 0%. If no, it's a digital subscription at 15–30%.

One footnote: the preamble to 3.1.3 says apps using other purchase methods
"cannot, within the app, encourage users to use a purchasing method other than
in-app purchase, **except for apps on the United States storefront**." We're
US-only across six states, so this doesn't constrain us — but it would matter
if we ever launched outside the US.

### The one thing we cannot do

This part matters, because it's the natural next idea and it's specifically
prohibited. Guideline **3.1.1**:

> Apps may not use their own mechanisms to unlock content or functionality, such
> as license keys, augmented reality markers, QR codes, cryptocurrencies and
> cryptocurrency wallets, etc.

Meaning: **we cannot sell a digital subscription on our webstore and have it
unlock digital features inside the iOS app.** That's the exact "charge outside,
access inside" structure in the question, and for digital features it is a
rejection.

For *physical* services it's a non-issue — there's nothing being "unlocked."

### How to structure it if we go there

If we want a recurring revenue product that stays at 0%, anchor it to real-world
delivery:

- Sell **scheduled service**, not app access. "Two inspections a year plus
  priority scheduling" is a service subscription. "Premium dashboard access" is
  a digital subscription.
- Keep digital tooling as an **included convenience** of that service, never as
  the headline the customer is paying for.
- Don't gate app functionality behind the web purchase. Let the dashboard be
  free to anyone with an account; charge for the visits.

Be aware Apple reviews substance over labeling. If the app is plainly the
product and the visits are decoration, they can and do push back. The structure
above is defensible because the visits are genuinely the product — which, for
us, they are.

---

## The external-link situation (context, not a plan)

There's been a lot of press about developers linking out to their own websites
for payment. Current state, as of this writing:

- After *Epic v. Apple*, US storefront apps **can** link out to external
  purchase pages, and Apple has been charging **0% commission** on those
  link-outs. No entitlement needed on the US storefront.
- **This is not settled.** The Supreme Court agreed in June 2026 to hear the
  underlying appeal. And on **13 August 2026** Apple formally asked the court to
  approve link-out fees of **15% standard / 5% for Small Business Program**
  apps, with subscription renewals at 10%.

**Recommendation: do not build a business model on the 0% link-out window.** It
is under active litigation and Apple has already filed to close it. We don't
need it anyway — 3.1.3(e) gives us 0% on inspections permanently, and that
doesn't depend on any court.

---

## What I'd tell the board

1. **Inspection revenue is unaffected.** Apple takes nothing. Bill in the app
   with Apple Pay if we want — it's a better checkout than our web form and
   costs us the same processor fee.
2. **The v1 app we're submitting takes no payment at all.** It books into ISN;
   the customer pays at or after the inspection, exactly as today. Apple
   exposure at launch is **zero**.
3. **The "app for access only" workaround is unnecessary** and would cost us
   conversion — we'd be sending customers out of a booking flow that currently
   converts.
4. **Guard the subscription roadmap.** Anchor any recurring product to in-person
   service delivery. Loop this doc in before we price a "HomeHub premium" tier.
5. **The real risk to this submission is not money, it's Guideline 4.2** —
   Apple rejects apps that are just a repackaged website. That's an engineering
   and product problem, and it's addressed in the submission runbook.

---

## Sources

- [App Review Guidelines — 3.1.1, 3.1.3(e), 4.2](https://developer.apple.com/app-store/review/guidelines/) (Apple, primary source)
- [App Store Small Business Program](https://developer.apple.com/app-store/small-business-program/) (Apple)
- [Apple proposes to take a 15% cut of purchases made outside the App Store](https://techcrunch.com/2026/08/14/apple-proposes-to-take-a-15-cut-of-purchases-made-outside-the-app-store/) (TechCrunch, 14 Aug 2026)
- [Apple's latest commission rates for external App Store purchases haven't satisfied Epic](https://appleinsider.com/articles/26/08/13/apples-latest-commission-rates-for-external-app-store-purchases-havent-satisfied-epic) (AppleInsider, 13 Aug 2026)
- [Supreme Court clears path for App Store commission showdown](https://macdailynews.com/2026/08/14/u-s-supreme-court-clears-path-for-app-store-commission-showdown-as-apple-must-defend-its-rates-in-lower-court/) (MacDailyNews, 14 Aug 2026)

*This is an operational summary of Apple's published rules, not legal advice.
Apple's guidelines change frequently — re-check 3.1.3(e) before any pricing
decision that depends on it.*
