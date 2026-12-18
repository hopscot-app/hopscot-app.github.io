---
title: "Windows installation"
description: "Install Hopscot on a Windows x64 desktop."
order: 4
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/releases/v0.11.2.md"
---

## Install
1. Open [Downloads](/download/) and download the Windows x64 setup executable.
2. Check its hash against the matching published SHA-256 file. The public installer is unsigned; trusted Windows signing is pending approval. Read the [signing policy](https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/CODE_SIGNING.md).
3. Run setup in your desktop session and open Hopscot from the Start menu. The GUI, daemon and CLI are installed together for the current user.
4. Allow the application to communicate on your trusted local network as needed, then [pair your devices](/docs/pairing/).

## Limitations
Normal Windows desktop input sharing is the intended target. Elevated windows, UAC prompts and lock screens have restrictions. The cursor can be invisible if the receiving Windows computer has no physical mouse attached.

## Uninstall
Open **Settings → Apps → Installed apps**, select Hopscot and uninstall. Pairing and preferences are preserved by the installer.
