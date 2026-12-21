---
project: spot-my-kid
order: 2
title: Spot My Kid
tagline: Parents get hundreds of class photos a week on WhatsApp. Spot My Kid finds the ones with your child, automatically and privately.
points:
  - Watches your WhatsApp groups in the background and alerts you when new photos of your child arrive.
  - Face detection and recognition run entirely in the browser, with ONNX models on WebAssembly. No photo ever leaves your computer.
  - Labels each album with how many photos of your child it holds, and queues the keepers for another chat. You press Enter.
  - Published on the Chrome Web Store, in English and Hebrew.
tags: [Chrome extension (MV3), JavaScript, ONNX Runtime, WebAssembly, Face recognition, Hebrew/RTL]
status: live
links:
  store: https://chromewebstore.google.com/detail/spot-my-kid/hfgjpjadfihoccdaddiodopeepcpdjeo
  source: https://github.com/ohadgreen/WA-Face-Detector
media:
  kind: images
  images: ['../../../assets/spot-my-kid/panel-review-matches.png']
  alt: ['The Spot My Kid side panel, offering to review 8 new photos of the child']
---

## The problem

Every parent in a class WhatsApp group knows the flood: after every trip or party, dozens of photos arrive, and you scroll through all of them looking for your own child. I wanted my browser to do that scrolling for me, without sending a single photo of anyone’s child to a server.

## How it works

1. **You set up a watch.** Pick the group, where matches should go (for example “Message yourself”), your child’s name, a few reference photos and a match threshold.
2. **It watches in the background.** When new photos arrive, the extension checks them, even with its panel closed, as long as WhatsApp Web is open.
3. **It finds your child.** A face detector finds every face, and a recognition model turns each one into a 512-number “fingerprint” that it compares with your child’s.
4. **You review and send.** A badge and a desktop notification tell you there are matches. You untick anything wrong, and the extension pastes the rest into the chat you chose. Nothing is sent until you press Enter.

Inside WhatsApp, each album is labelled with how many photos of your child it contains, and clicking the label opens just that album.

## Privacy by design

- Recognition runs **entirely in the browser**: two ONNX models on WebAssembly and WebGPU. No image leaves the computer.
- Only the numeric fingerprints of the reference photos are stored, never the photos themselves.
- Sending is always a human action. The extension prepares the message; you press Enter.

## The hard parts

- **Matching a research model.** I ported the face detection and alignment from Python to plain JavaScript and verified the port against the original: boxes agree within 0.15 pixels and fingerprints reach 0.9987 similarity.
- **Chrome’s extension architecture.** Loading 190 MB of models into WhatsApp’s own tab on every reload would be slow and fragile, so recognition lives in a separate offscreen page that stays loaded. Five isolated parts talk through a narrow message bridge, and images cross it one at a time to keep memory flat.
- **Thresholds are personal.** A child usually photographed close up separates cleanly around 0.40; one usually far away may need 0.23. The panel shows each match’s score and face size so parents can tune it.
- **Two languages.** The whole interface works in English and Hebrew, right to left, following the browser’s language.
