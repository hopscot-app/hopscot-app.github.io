---
title: "Clipboard synchronization"
description: "Share supported plain-text clipboard content between paired peers."
order: 7
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/testing/clipboard-sync.md"
---

## Enable clipboard sharing
Pair the devices first. Enable clipboard sharing for the selected peer on each computer, and keep that peer enabled for input sharing. Both computers must consent. Wait for the clipboard status to become active.

Copy a short, non-sensitive piece of text on one machine and paste it on the other. Repeat in the opposite direction. The documented payload is plain UTF-8 text up to 64 KiB. Images and file selections are outside the documented scope.

## Pause or disable
Turn clipboard sharing off when you no longer need it. Copies observed while the desktop adapter is disabled are not sent later. Revoking or re-pairing a peer resets consent.

## Troubleshoot
If the status is Waiting, Paused, PeerOffline or Unsupported, confirm matching versions, peer activation and bilateral consent. Check whether the desktop clipboard adapter is available. Review the [troubleshooting guide](/docs/troubleshooting/) before resetting configuration.
