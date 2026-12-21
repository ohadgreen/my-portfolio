---
project: sentimentor
order: 1
title: YouTube Sentimentor
tagline: Find out how YouTube viewers really feel about a product, a brand or a topic, across hundreds of comments and as a day-by-day trend.
points:
  - Pick a video or a search topic, and an LLM scores the sentiment toward the exact subject you name, like “the iPhone camera”.
  - "Microservices: a Spring Boot orchestrator and an AI worker talk over ActiveMQ, so slow LLM calls never block the app."
  - Trend analysis runs in the background over a date range and survives restarts.
  - Runs in Docker Compose on a Hetzner server, auto-deployed from GitHub and monitored with Prometheus and Grafana.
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
