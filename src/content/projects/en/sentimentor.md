---
project: sentimentor
order: 1
title: YouTube Sentimentor
tagline: Find out how YouTube viewers really feel about a product, a brand or a topic, across hundreds of comments and as a day-by-day trend.
points:
  - Pick a video or a search topic, and an LLM scores the sentiment toward the exact subject you name, like “the iPhone camera”.
  - "Microservices: a Spring Boot orchestrator and an AI worker talk over ActiveMQ, so slow LLM calls never block the app, and scaling up is as simple as adding more AI workers."
  - Trend analysis runs in the background over a date range and survives restarts.
  - Runs in Docker Compose on a Hetzner server, auto-deployed from GitHub, with key metrics exposed in Prometheus format.
tags: [Java 21, Spring Boot, Spring AI, OpenAI, ActiveMQ, MongoDB, React, Docker]
status: live
links:
  live: https://ytsentimentor.com/
  signIn: true
  source: https://github.com/ohadgreen/sentimentor-3m
media:
  kind: video
  src: /media/sentimentor.mp4
  poster: /media/sentimentor-poster.jpg
  alt: 'A screen recording of Sentimentor analysing one video: its most frequent words, choosing a subject to score, and the positive and negative results filling in as the comments are analysed'
---

## The problem

A popular YouTube video can collect tens of thousands of comments. Reading them is impossible, and a plain positive/negative score is too blunt: people can love a phone and hate its camera in the same sentence. I wanted to ask a precise question, like “how do viewers feel about *the camera*?”, and get an answer backed by hundreds of real comments. I also wanted to see how that feeling moves from day to day.

## How it works

You can analyse one video or a whole topic.

- **One video.** The app fetches the comments once, shows the most frequent words, and lets you pick the subject to score. An AI worker sends the comments to an LLM in small batches, and the results fill in live as they arrive.
- **A trend.** You give a search query, a subject and a date range. A background job walks the range day by day, finds the videos with enough comments, runs the same analysis on each, and builds a daily positive/negative/neutral chart. Progress is saved after every day, so a long job is never lost to a restart.

## Engineering decisions

- **A queue between the app and the LLM.** Each LLM call takes seconds and is rate-limited. ActiveMQ buffers the work, and the AI worker scales on its own, so the app never waits on OpenAI.
- **At most two batches in flight per analysis.** A 500-comment request can’t take over the worker. Several people get fair throughput, and load on OpenAI stays capped.
- **Nothing is paid for twice.** Comments are fetched from YouTube once per video, which saves API quota. The same video and subject are never analysed twice, which saves LLM cost.
- **Swappable storage.** Persistence sits behind interfaces, with MongoDB in production and in-memory versions for fast tests.

## Running it in production

The whole stack runs in Docker Compose on a single Hetzner server, and GitHub Actions tests and deploys every merge to main. Both services expose key metrics in Prometheus format, such as request latency, LLM latency and token usage. Tokens are what this product costs to run. Grafana dashboards are planned next.

## What I’d do next

I keep an honest list. Today the message handling is effectively at-most-once, so a worker crash can drop a batch. The designed fix is a retry policy with a dead-letter queue, plus a small journal in MongoDB so an interrupted analysis can resume. Running more than one orchestrator needs its in-flight state moved to Redis. Each of these is designed and written down; I chose to ship first and harden next.
