---
title: "Security and local trust"
description: "Understand peer identity, sharing consent and local-network boundaries."
order: 5.5
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/README.md#features--architecture"
---

## Device identity

The temporary six-digit code is used to establish a paired relationship. Hopscot retains certificate identities; changed addresses can be rediscovered without replacing the saved identity. Input connections use WebRTC.rs DTLS and pinned SHA-256 certificate fingerprints. File transfers use a separate mutually authenticated TLS connection.

Pair only devices you intend to trust in the workspace. Workspace invitations grant mutual trust between members. Removing a member revokes its workspace trust as the remaining computers reconnect.

## Clipboard and files

Clipboard sharing requires consent from both selected peers and supports plain text. Disable sharing when you no longer want clipboard content exchanged. File receiving requires enabling the listener and accepting offers. Review incoming requests and select appropriate destination directories.

## Local network

Allow application traffic only on the local networks where you intend to share input. Discovery provides address information and does not replace certificate authentication. Protect saved configuration and certificates, and avoid posting real fingerprints or private logs in public issues.

## Report a concern

If you discover unexpected trust or sharing behavior, stop the relevant sharing action and gather sanitized reproduction details. Visit the [community page](/community/) for project contact and issue links. Review the source for technical details rather than relying on general security promises.
