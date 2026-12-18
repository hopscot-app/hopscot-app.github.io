---
title: "Configuration and networking"
description: "Find configuration paths, network ports and daemon commands."
order: 11
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/SETUP.md"
---

## Preferences and certificates
Linux uses `~/.config/hopscot/config.toml` or the corresponding `$XDG_CONFIG_HOME` location. Desktop portal tokens are under `~/.cache/hopscot/` or `$XDG_CACHE_HOME`. Windows configuration and certificates are under `%LOCALAPPDATA%\hopscot\`.

Keep certificates and config when upgrading; replacing a device certificate requires pairing again. Avoid sharing private certificate keys or real fingerprints in public reports.

## Network ports
| Purpose | Default |
| --- | --- |
| Input and control, clipboard | UDP 4242 |
| Temporary pairing | UDP 4243 |
| File transfer receiving | TCP 4242 |
| Multicast DNS discovery | UDP 5353 |

Allow the configured application ports on the trusted local network where needed. Manual address pairing remains available if multicast discovery is unavailable.

## Direct Ethernet

See the [direct Ethernet guide](/docs/direct-ethernet/) for step-by-step cable setup.
Connect the computers with a cable and make sure they have compatible IPv4 addresses. Windows may assign an automatic link-local address; KDE NetworkManager can use **IPv4 → Link-Local Only**. Pair by code using the nearby-computers list or manual address. Existing paired certificates survive address changes. New connections prefer IPv4 link-local paths where available.

## CLI
```sh
hopscot daemon
hopscot cli help
hopscot cli list
```

The GUI normally starts its daemon automatically. Run the daemon within the graphical desktop session when testing manually.
