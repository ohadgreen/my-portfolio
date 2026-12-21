---
project: x-caps
order: 3
title: X-Caps
tagline: Book a photographer on the spot. Surfers, riders and runners find a pro nearby, book 15 minutes and get the footage on their phone.
points:
  - Geo search shows the photographers available near you right now, using Postgres and PostGIS.
  - "Booking stays correct under load: 12 people racing for 2 slots get exactly 2 bookings."
  - An upload pipeline cuts a watermarked preview clip with ffmpeg, and the full footage unlocks after purchase.
  - SMS login, push notifications and Hebrew/English are built in. The mobile app is in design.
tags: [NestJS, TypeScript, PostgreSQL, PostGIS, Redis, BullMQ, ffmpeg, S3]
status: in-progress
links:
  source: https://github.com/ohadgreen/ACS-Backend
media:
  kind: images
  images: ['../../../assets/x-caps/en/01-nearby.png', '../../../assets/x-caps/en/04-preview.png']
  alt:
    - "Design concept: a map of the Tel Aviv coast with photographers available at Gordon and Hilton beaches"
    - "Design concept: a watermarked preview clip and photos, with a button to unlock the full set for ₪89"
  concept: true
---

## The idea

Surfers, cyclists and runners rarely get good footage of themselves. Bringing a friend with a camera rarely works, and hiring a photographer for a whole day is too much. X-Caps is a marketplace for the moment: you are at the beach, you open the app, you see which photographers are working nearby, and you book fifteen minutes. Afterwards you get a watermarked preview on your phone, and you pay to unlock the full footage.

The backend was first designed around drone operators filming at scenic spots. The same model fits any on-the-spot photographer, so the app is aimed at the broader marketplace.

## How it works

- **Photographers check in** at a location and publish their availability as 15-minute slots.
- **Customers search nearby.** A geographic query finds the open slots within walking distance.
- **Booking** picks a slot and assigns a photographer in a single database statement. A few minutes before the session, a push notification asks the customer to confirm they’re ready.
- **After the shoot** the photographer uploads straight to storage. A worker cuts a short preview, stamps a watermark on it and notifies the customer. The full-resolution file is released only after purchase.

## Backend highlights

- **Correct under contention.** Capacity is the number of open slot rows, and one `FOR UPDATE SKIP LOCKED` query picks a slot and its photographer at once. A test fires 12 concurrent bookings at a capacity-2 slot and requires exactly 2 winners, with two different photographers.
- **Two processes, one rule.** The API never runs background work, and the worker never serves HTTP. The split is enforced by how the modules are wired, not by a configuration flag that could be set wrong.
- **Postgres owns time, the queue owns dispatch.** Anything due later is found by a scan on a scheduler tick, so a Redis restart can never silently forget a notification.
- **Bytes never pass through the server.** Uploads and downloads use presigned URLs directly against S3-compatible storage. The same code runs on Hetzner, Cloudflare R2, MinIO and AWS.
- **Bilingual from the database up.** Display text is stored in every supported language, and errors carry codes that the apps translate, never server-built sentences.

## Tested where it matters

The codebase was built test-first, with unit tests for pure logic and integration tests against real Postgres, Redis and MinIO. A few tests exist because getting the behaviour wrong would be subtle: the booking race above, two scheduler ticks that must notify exactly once, and a full walk of the booking state machine (7 statuses × 6 events × 4 actors, 168 cases).

## What’s next

The mobile apps are in design; the screens on this page are a concept of the customer app. Payments come after that. Stripe doesn’t support Israeli businesses, so choosing a local payment gateway is the next decision.
