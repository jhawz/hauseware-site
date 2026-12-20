/**
 * Screenshots shown on the site. Every image must use demo data or have hostnames, IPs and
 * usernames blurred before it is added. Sources:
 *  - Mobile: Play Store screenshots (Dec 2026, blurred), OmniShell/.verification/store-screenshots-phone-2026-12
 *  - Watch: standalone end-to-end run on the Wear OS emulator against a throwaway test server
 *  - Desktop: supplied by the Desktop project (demo hosts only)
 */
export interface Shot { src: string; alt: string; caption: string; width: number; height: number }

const m = (name: string, caption: string, alt: string): Shot => ({ src: `/images/android/${name}.webp`, width: 540, height: 960, caption, alt });
const w = (name: string, caption: string, alt: string): Shot => ({ src: `/images/watch/${name}.webp`, width: 360, height: 360, caption, alt });
const d = (name: string, caption: string, alt: string): Shot => ({ src: `/images/desktop/${name}.webp`, width: 1600, height: 920, caption, alt });

/** Named shots, so pages can place one next to the text it illustrates. */
export const shots = {
  mobile: {
    overview: m('overview', 'Server overview', 'OmniShell Mobile overview screen showing CPU load, uptime, RAM and disk usage cards for a connected server.'),
    gpu: m('gpu', 'GPU stats as readable cards', 'OmniShell Mobile showing NVIDIA A40 GPU cards with utilization, VRAM, temperature and power.'),
    terminal: m('terminal', 'A real terminal', 'OmniShell Mobile terminal running uptime, free and ls commands, with Ctrl, Esc and Tab keys below.'),
    files: m('files', 'SFTP file browser', 'OmniShell Mobile file browser listing folders in /usr on a remote server.'),
    runbook: m('runbook', 'Reviewable runbooks', 'OmniShell Mobile runbook editor for a "Recover nginx" runbook with typed parameters.'),
    hosts: m('hosts', 'Hosts, jump hosts and groups', 'OmniShell Mobile host list with hosts reached via a bastion jump host.'),
    tunnels: m('tunnels', 'Port forwarding tunnels', 'OmniShell Mobile Add Tunnel dialog forwarding local port 8080 to port 80 on the server.'),
    keySetup: m('key-setup', 'Key login set up for you', 'OmniShell Mobile Add host form offering to create and install an SSH key for a server you can sign in to with a password.'),
  },
  watch: {
    stats: w('stats', 'Host stats', 'OmniShell Watch showing CPU, RAM and disk use, CPU cores and uptime for a server, with a Refresh button.'),
    trustKey: w('trust-key', 'Check a new host key', 'OmniShell Watch asking to confirm a new server\'s ssh-ed25519 SHA256 fingerprint before trusting it.'),
    hosts: w('hosts', 'Your hosts', 'OmniShell Watch host list with the latest CPU, RAM and disk reading for each host and an Add host button.'),
    import: w('import', 'Import from phone or PC', 'OmniShell Watch import preview listing the hosts and keys in an OmniShell pack before importing.'),
  },
  desktop: {
    terminal: d('terminal', 'Terminal with live stats', 'OmniShell Desktop terminal session with hosts and local shells on the left, and live latency, load and RAM along the bottom.'),
    sftp: d('sftp', 'Files beside the shell', 'OmniShell Desktop with an SFTP file browser beside the terminal, following the terminal\'s working folder.'),
    monitor: d('monitor', 'Fleet Monitor', 'OmniShell Desktop Fleet Monitor showing health, CPU, memory, disk, network and latency for two machines.'),
  },
};

export const mobileShots: Shot[] = [shots.mobile.overview, shots.mobile.gpu, shots.mobile.terminal, shots.mobile.files, shots.mobile.hosts, shots.mobile.tunnels, shots.mobile.runbook, shots.mobile.keySetup];
export const watchShots: Shot[] = [shots.watch.stats, shots.watch.hosts, shots.watch.trustKey, shots.watch.import];
/** An empty list shows a "screenshots soon" note. */
export const desktopShots: Shot[] = [shots.desktop.terminal, shots.desktop.sftp, shots.desktop.monitor];
