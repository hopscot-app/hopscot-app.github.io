---
title: "Direct Ethernet and LAN"
description: "Connect two computers using an Ethernet cable or a reachable local network."
order: 4.5
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/SETUP.md#direct-ethernet"
---

Hopscot can use Wi-Fi, a wired LAN or a direct Ethernet link. Both endpoints need compatible IPv4 addresses and network access to the configured Hopscot ports.

## Direct cable setup

1. Connect the computers by Ethernet.
2. Check that both have IPv4 addresses on the cable connection. Windows may assign a link-local address automatically; in KDE NetworkManager select IPv4 → Link-Local Only if needed.
3. Open Hopscot, generate a pairing code on one device and choose its advertised address on the other. Enter the displayed code. If nearby discovery is unavailable, enter the host address manually.
4. Arrange screens and apply the layout. Cross a configured edge only after pairing and input sharing are ready.

Static compatible IPv4 addresses are also possible. For an isolated example, use `10.77.0.1/24` and `10.77.0.2/24` with no gateway, provided those addresses do not conflict with your existing networks.

## Firewall and discovery

| Traffic | Default port |
| --- | --- |
| Input and control | UDP 4242 |
| Pairing | UDP 4243 |
| File receiving | TCP 4242 |
| multicast DNS | UDP 5353 |

Scope any firewall allowances to the connected trusted network. See [Configuration](/docs/configuration/) for other settings.

## Reconnection

Hopscot retains the paired certificate identity and tries known addresses after a connection fails. It prefers available IPv4 link-local paths while local control is idle. Removing a cable can release the captured cursor; when another usable route becomes available, intentional crossing can resume. An interrupted file upload must be retried. Final physical reconnection verification for v0.11.2 is pending.

See [Troubleshooting](/docs/troubleshooting/) if the peer is unreachable.
