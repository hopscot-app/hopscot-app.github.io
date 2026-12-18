---
title: "Troubleshooting"
description: "Resolve common pairing, input and sharing problems."
order: 12
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/SETUP.md"
---

## Devices cannot pair
Check matching Hopscot versions, usable IPv4 addresses, and LAN reachability. A guest or campus Wi-Fi network may isolate clients; try a trusted private network or direct Ethernet. Generate a new code if the previous one expired. Check UDP 4243 on the pairing host, and try manual address entry if discovery fails.

## Cursor will not cross or return
Check that the peer is enabled and the screen layout has been applied. On KDE Wayland, accept the desktop input permissions. On Windows, test on the normal desktop first; elevation and secure desktop input have restrictions. The emergency chord is Left Ctrl + Left Shift + Left Alt + Left Super. Inspect [Diagnostics](/docs/diagnostics/) for backend errors.

## Clipboard is waiting
Enable clipboard sharing on both selected, active, code-paired peers. Test only supported plain text up to 64 KiB. If a peer was re-paired or revoked, consent must be re-established.

## File transfer times out
Enable receiving on the target and select a valid directory. Make sure both devices can reach the TCP listener (4242 by default) and the recipient still trusts the sender. Retry an interrupted transfer from the beginning.

## Report a persistent issue
Export relevant sanitized log excerpts, include the Hopscot release, desktop/session, steps and actual behavior. See [Community](/community/).
