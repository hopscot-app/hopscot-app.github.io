---
title: "Frequently asked questions"
description: "Answers about platform support, pairing, privacy and sharing."
order: 13
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/README.md"
---

## Is Hopscot free?
Yes. The application is free and open-source under GPL-3.0-or-later.

## Do I need a hardware KVM?
Hopscot shares input through the local network. Each computer keeps its own display connection. A physical KVM may better suit different hardware or pre-boot workflows.

## Which operating systems can I use?
The documented Hopscot targets are KDE Plasma Wayland and Windows. The current release provides Linux x64 and ARM64 archives and a Windows x64 installer. Other desktop targets are not verified for this release.

## Can I connect with Ethernet instead of Wi-Fi?
Yes, compatible IPv4 connectivity over a direct cable is documented. See [Configuration](/docs/configuration/).

## Can I paste images or files through clipboard sync?
The documented clipboard feature supports UTF-8 plain text up to 64 KiB. Use [File transfers](/docs/file-transfers/) to send files and folders.

## Does pairing expire after two minutes?
The temporary code expires after two minutes. Successfully paired computers save certificate trust for future connections. Replacing or revoking that trust may require pairing again.

## How can I help?
Report reproducible issues, contribute patches and help validate hardware scenarios through the [community page](/community/).
