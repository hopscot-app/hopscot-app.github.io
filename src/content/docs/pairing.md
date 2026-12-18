---
title: "Pairing and trust"
description: "Connect devices with a temporary six-digit LAN code."
order: 5
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/testing/code-pairing.md"
---

## Pair with a code
1. Start matching Hopscot builds on the two computers. Both must be reachable on the local network.
2. On the host, open **Pair a device**, then **Generate code**.
3. On the joining computer, use the Connect form. Choose the advertised computer or enter the host LAN IPv4 address and pairing port. Enter the displayed six digits before the two-minute expiry.
4. Wait for successful pairing, then arrange the screens on the Devices or Workspace page.

## What pairing does

See [Security and local trust](/docs/security/) for certificate identity and workspace consent.
Hopscot records the peer certificate identity and uses authenticated connections after pairing. An existing workspace member can invite a computer, granting mutual workspace trust. Only invite devices you intend to share the workspace with. Removing a member revokes its trust across the workspace as other members reconnect.

## Pair from the CLI
On the host:

```sh
hopscot cli accept-pair
```

On the joining computer, substitute the actual host address:

```sh
hopscot cli pair <host-LAN-IP>
```

Enter the code when prompted; it stays out of shell history. Both commands accept `--port`. Default pairing uses UDP 4243. Input and control use UDP 4242. See [Configuration](/docs/configuration/) for the ports and [Troubleshooting](/docs/troubleshooting/) for discovery failures.
