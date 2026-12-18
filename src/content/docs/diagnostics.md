---
title: "Diagnostics"
description: "Recover local input and inspect daemon or backend problems."
order: 10
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/SETUP.md"
---

## Recover control
If the pointer or keyboard is captured unexpectedly, press **Left Ctrl + Left Shift + Left Alt + Left Super**. The configured recovery chord can also release input. Use Diagnostics to review capture and receiving backend state and retry or restart the relevant backend when available.

## Find daemon logs
GUI-launched daemons keep `daemon.log` and `daemon.previous.log` in the preferences directory:

- Linux: `~/.config/hopscot/` (subject to XDG configuration).
- Windows: `%LOCALAPPDATA%\hopscot\`.

To inspect the CLI, run `hopscot cli help`. Debug logging is available through the `HOPSCOT_LOG_LEVEL=debug` environment variable.

## Check connection recovery
After recovering local control, confirm both devices are reachable and reconnect before intentionally crossing again. If you report a bug, include versions and relevant sanitized log excerpts. Remove private hostnames, addresses and certificate fingerprints, clipboard content and file names.
