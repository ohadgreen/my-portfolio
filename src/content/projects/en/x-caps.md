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
  images: ['../../../assets/x-caps/placeholder.svg']
  alt: ['']
  concept: true
---
