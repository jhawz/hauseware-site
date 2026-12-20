/**
 * Screenshots shown on the site. Every image must use demo data or have hostnames, IPs and
 * usernames blurred before it is added. Sources:
 *  - Mobile: Play Store screenshots (Dec 2026, blurred), OmniShell/.verification/store-screenshots-phone-2026-12
 *  - Watch: Wear OS emulator, OmniShellWatch/.verification
 *  - Desktop: supplied by the Desktop project (demo hosts only)
 */
export interface Shot { src: string; alt: string; caption: string; width: number; height: number }

export const mobileShots: Shot[] = [
  { src: '/images/android/overview.webp', width: 540, height: 960, caption: 'Server overview', alt: 'OmniShell Mobile overview screen showing CPU load, uptime, RAM and disk usage cards for a connected server.' },
  { src: '/images/android/gpu.webp', width: 540, height: 960, caption: 'GPU stats as readable cards', alt: 'OmniShell Mobile showing NVIDIA A40 GPU cards with utilization, VRAM, temperature and power.' },
  { src: '/images/android/terminal.webp', width: 540, height: 960, caption: 'A real terminal', alt: 'OmniShell Mobile terminal running uptime, free and ls commands, with Ctrl, Esc and Tab keys below.' },
  { src: '/images/android/files.webp', width: 540, height: 960, caption: 'SFTP file browser', alt: 'OmniShell Mobile file browser listing folders in /usr on a remote server.' },
  { src: '/images/android/runbook.webp', width: 540, height: 960, caption: 'Reviewable runbooks', alt: 'OmniShell Mobile runbook editor for a "Recover nginx" runbook with typed parameters.' },
  { src: '/images/android/hosts.webp', width: 540, height: 960, caption: 'Hosts, jump hosts and groups', alt: 'OmniShell Mobile host list with hosts reached via a bastion jump host.' },
];

export const watchShots: Shot[] = [
  { src: '/images/watch/home.webp', width: 360, height: 360, caption: 'Home', alt: 'OmniShell Watch home screen with Actions and Refresh buttons.' },
  { src: '/images/watch/actions.webp', width: 360, height: 360, caption: 'Quick actions', alt: 'OmniShell Watch actions screen explaining quick actions and runbooks from the watch.' },
  { src: '/images/watch/add-host.webp', width: 360, height: 360, caption: 'Add a host', alt: 'OmniShell Watch add host form with name, address and port fields.' },
];

/** Demo hosts only (demo@127.0.0.1). An empty list shows a "screenshots soon" note. */
export const desktopShots: Shot[] = [
  { src: '/images/desktop/terminal.webp', width: 1600, height: 920, caption: 'Terminal with live stats', alt: 'OmniShell Desktop terminal session with hosts and local shells on the left, and live latency, load and RAM along the bottom.' },
  { src: '/images/desktop/sftp.webp', width: 1600, height: 920, caption: 'Files beside the shell', alt: 'OmniShell Desktop with an SFTP file browser beside the terminal, following the terminal\'s working folder.' },
  { src: '/images/desktop/monitor.webp', width: 1600, height: 920, caption: 'Fleet Monitor', alt: 'OmniShell Desktop Fleet Monitor showing health, CPU, memory, disk, network and latency for two machines.' },
];
