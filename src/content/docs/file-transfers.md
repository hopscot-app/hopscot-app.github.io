---
title: "File transfers"
description: "Send and receive files and folders directly between paired computers."
order: 8
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/testing/file-transfer.md"
---

## Receive files
1. Pair the devices using a code.
2. On the receiving computer, enable receiving and choose an existing destination directory.
3. Leave Hopscot running. When an offer arrives, review the sending device and file names before accepting or declining.

## Send files
On the sending computer, open the Send view or the tray send action, choose a paired recipient and select the files or folder. Submit the offer. Progress and completion are recorded in transfer history; either device can cancel an active transfer.

## Transfer behavior
Transfers use a separate mutually authenticated TLS connection. Incoming content is staged before completed files are published. Source paths and manifests are validated. The receiver must enable the TCP listener; the default TCP port is 4242.

An interrupted upload must be retried from the beginning. The documented scope is direct IPv4 peer access, one accepted incoming and one outgoing job per daemon, and no byte-level resume. If a recipient is offline or the connection times out, check its listener and local firewall. Input-sharing liveness and file-transfer availability are separate.
