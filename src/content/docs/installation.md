---
title: "Installation"
description: "Install the desktop app, background daemon and CLI."
order: 2
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/README.md"
---

## Choose your platform
- [Linux installation](/docs/installation/linux/): KDE Plasma Wayland, x86-64 or ARM64 release archives.
- [Windows installation](/docs/installation/windows/): x64 setup executable.

The [download page](/download/) lists verified assets and checksums. Install matching versions on all devices. Other desktop environments and architectures need separate validation.

## Update or remove
The released per-user installers preserve pairing and preferences on upgrade and uninstall. Back up configuration if you intend to reset or remove it. The Linux script accepts an uninstall option; Windows uses Installed apps.

## Build from source
The root Rust workspace builds the daemon and CLI. The native GUI is in `hopscot-ui/`. See the source setup instructions linked below for development dependencies and platform build flags.
