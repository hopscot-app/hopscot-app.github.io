---
title: "Devices and arrangement"
description: "Manage paired devices and arrange the shared workspace."
order: 6
source: "https://github.com/hopscot-app/hopscot/blob/v0.11.2/docs/SETUP.md"
---

## Arrange screens
Open the workspace or device arrangement view. Drag paired screens to adjacent positions that match your physical desk, then select **Apply**. Hopscot saves the layout locally and sends it to other workspace members. Offline members receive pending updates when they reconnect.

Enable the relevant peer on each computer that should send input, and move across the configured screen edge. The default emergency release chord returns control to the local computer.

## Manage trust
Device identity is tied to the paired certificate even if the IP address changes. Any member can invite another computer to join the shared workspace. Removing a member also revokes its workspace trust. Be deliberate about the devices you invite and remove.

If the screen layout fails to synchronize, verify that both computers use matching builds and can communicate on the configured input-control port. Check [Diagnostics](/docs/diagnostics/) for backend or connection failures.
