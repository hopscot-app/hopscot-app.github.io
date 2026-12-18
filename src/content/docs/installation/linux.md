---
title: "Linux installation"
description: "Install or build Hopscot for KDE Plasma Wayland."
order: 3
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/releases/v0.11.2.md"
---

## Release installation
The v0.11.2 notes document x86-64 and ARM64 packages. Run the installer as your desktop user. To inspect the installer before running it, download it first:

```sh
curl -fsSLo install-hopscot.sh https://raw.githubusercontent.com/hopscot-app/hopscot/v0.11.2/scripts/install-linux.sh
less install-hopscot.sh
bash install-hopscot.sh --tag=v0.11.2
```

The installer downloads a matching prebuilt archive and checks its published SHA-256 checksum. Open Hopscot from your application menu and accept the desktop input-sharing prompts. [Pair your computers](/docs/pairing/).

## Source build
From the matching application checkout, with Rust and native Wayland dependencies installed:

```sh
cargo build --release --locked --no-default-features \
  --features libei_capture,libei_emulation,rdp_emulation
cargo build --release --locked --manifest-path hopscot-ui/Cargo.toml
```

Run inside the graphical user session. KDE Wayland is the documented release target; X11 input capture is unsupported.

## Uninstall
Run the downloaded installer with `--uninstall`. It stops Hopscot and removes the installed program while preserving pairing and preferences.
