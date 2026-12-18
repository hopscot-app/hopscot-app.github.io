export const comparisons = [
  {
    slug: 'lan-mouse', name: 'Lan Mouse', version: 'v0.11.0', source: 'https://github.com/feschber/lan-mouse/tree/v0.11.0',
    summary: 'The upstream Rust input-sharing project with broad desktop support.',
    rows: [['Primary workflow','Network input sharing','Network input sharing'],['Desktop platforms','KDE Plasma Wayland, Windows','GNOME, KDE Plasma, wlroots, Windows and macOS (see documented restrictions)'],['Desktop GUI','egui/eframe','GTK'],['Input transport','DTLS','DTLS'],['Clipboard / files','Opt-in text; direct file and folder transfers','Additional sharing functions not evaluated here']],
    guidance: 'Consider Lan Mouse for its documented range of compositors and operating systems. Hopscot builds on its input foundation with a shared workspace, temporary-code pairing and local sharing tools.',
  },
  {
    slug: 'deskflow', name: 'Deskflow', version: 'v1.27.0', source: 'https://github.com/deskflow/deskflow/tree/v1.27.0',
    summary: 'An open-source keyboard and mouse sharing app with wider platform coverage.',
    rows: [['Primary workflow','Paired shared workspace','Network keyboard and mouse sharing'],['Desktop platforms','KDE Plasma Wayland, Windows','Windows, macOS, Linux and FreeBSD'],['Clipboard','Opt-in UTF-8 text up to 64 KiB','Supported; Wayland has documented caveats'],['Encryption','DTLS input, mutual TLS file transfer','TLS enabled by default'],['File transfer','Direct files and folders','Not evaluated here']],
    guidance: 'Deskflow is worth evaluating for mixed operating-system environments, especially when macOS support matters. Hopscot offers its own pairing, shared arrangement and file-transfer workflow for its targeted desktop platforms.',
  },
  {
    slug: 'input-leap', name: 'Input Leap', version: 'v3.0.3', source: 'https://github.com/input-leap/input-leap/tree/v3.0.3',
    summary: 'A server/client keyboard and mouse sharing utility descended from Barrier.',
    rows: [['Primary workflow','Paired shared workspace','Server with configured client screens'],['Desktop platforms','KDE Plasma Wayland, Windows','Windows, macOS, Linux and FreeBSD documented as project targets'],['Setup','Temporary code, shared layout','Screen names and server address or discovery'],['Clipboard','Opt-in UTF-8 text up to 64 KiB','Supported, except Linux/Wayland at the reviewed version'],['File transfer','Direct files and folders','Not evaluated here']],
    guidance: 'Input Leap provides a familiar server/client configuration. Consider Hopscot for its code-paired workspace and built-in file transfer if your operating systems match its release targets.',
  },
  {
    slug: 'synergy', name: 'Synergy', version: 'Synergy 1, 3 and 4 Dragon (vendor feature matrix)', source: 'https://symless.com/synergy/features',
    summary: 'Commercial software KVM products with several feature tiers.',
    rows: [['Primary workflow','Paired shared workspace','Network keyboard and mouse sharing'],['Desktop platforms','KDE Plasma Wayland, Windows','Windows, macOS and Linux; requirements vary by product'],['Clipboard','Opt-in plain text','Text and image copying across listed tiers'],['File transfer','Direct files and folders','Synergy 4 Dragon early-access Plus and Max tiers'],['Encryption','DTLS / mutual TLS for input and files','TLS availability varies by product and tier'],['License','GPL-3.0-or-later','Commercial product licenses']],
    guidance: 'Synergy offers commercially licensed products with differentiated features and platform support. Check the current vendor matrix for the exact version and tier. Hopscot is an open-source alternative for its documented Linux and Windows workflows.',
  },
  {
    slug: 'hardware-kvm', name: 'Hardware KVM', version: 'Typical hardware category', source: 'https://symless.com/synergy/software-kvm',
    summary: 'Physical switching of connected keyboards, displays and mice.',
    rows: [['Switching','Move pointer across an arranged screen edge','Physical button, hotkey or device-specific control'],['Display','Displays remain connected to each computer','Some switches also switch monitor input'],['Dependencies','Running desktop application and reachable LAN','Compatible ports, cables and switch hardware'],['Clipboard and files','Supported text and file workflows','Requires separate software or hardware features'],['Pre-boot use','Desktop sharing requires a running session','May work outside the desktop session, depending on device']],
    guidance: 'Choose hardware switching if you need a physical control or support for your particular display connections. Software sharing fits desks where separate displays remain attached to each computer and local-network communication is available.',
  },
];
