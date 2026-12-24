/**
 * Screenshots shown on the site. Every image must use demo data or have hostnames, IPs and
 * usernames blurred before it is added. Sources:
 *  - Mobile: Play Store screenshots (Dec 2026, blurred), OmniShell/.verification/store-screenshots-phone-2026-12
 *  - Watch: OmniShellWatch 1.0-watch03 debug build (no Pro labels), demo hosts and demo readings,
 *    OmniShellWatch/.verification/site-shots-1224 (Dec 24, 2026).
 *  - Desktop: supplied by the Desktop project (demo hosts only)
 */
export interface Shot { src: string; alt: string; caption: string; width: number; height: number }

const m = (name: string, caption: string, alt: string): Shot => ({ src: `/images/android/${name}.webp`, width: 540, height: 960, caption, alt });
const w = (name: string, caption: string, alt: string): Shot => ({ src: `/images/watch/${name}.webp`, width: 480, height: 480, caption, alt });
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
    stats: w('stats', 'GPU load at a glance', 'OmniShell Watch showing gpu-box: a ring at 87% GPU load across 8 GPUs, with CPU 42%, RAM 61%, temperature 71 degrees and uptime of 12 days.'),
    hosts: w('hosts', 'Your hosts, colour-coded', 'OmniShell Watch host list: bastion in green at 4%, web-01 in amber with disk at 91%, and oracle in red, can\'t reach.'),
    tile: w('tile', 'The hosts tile', 'OmniShell hosts tile reading "3/4 servers up", checked just now: gpu-box 87%, oracle can\'t reach, bastion 4%, with a Refresh button.'),
    cantReach: w('cant-reach', 'Why it can\'t connect', 'OmniShell Watch saying it can\'t reach oracle: timed out after 25 seconds, check the address, port and network, with a Retry button.'),
    themes: w('themes', 'Colour themes', 'OmniShell Watch theme picker with Graphite in use, then Grid Cyan and Phosphor Rain.'),
    newKey: w('new-host-key', 'Check a new host key', 'OmniShell Watch saying lab-01 is new to this watch and showing its ssh-ed25519 SHA256 fingerprint, with a Trust and connect button.'),
  },
  desktop: {
    terminal: d('terminal', 'Terminal with live stats', 'OmniShell Desktop terminal session with hosts and local shells on the left, and live latency, load and RAM along the bottom.'),
    sftp: d('sftp', 'Files beside the shell', 'OmniShell Desktop with an SFTP file browser beside the terminal, following the terminal\'s working folder.'),
    monitor: d('monitor', 'Fleet Monitor', 'OmniShell Desktop Fleet Monitor showing health, CPU, memory, disk, network and latency for two machines.'),
  },
};

export const mobileShots: Shot[] = [shots.mobile.overview, shots.mobile.gpu, shots.mobile.terminal, shots.mobile.files, shots.mobile.hosts, shots.mobile.tunnels, shots.mobile.runbook, shots.mobile.keySetup];
export const watchShots: Shot[] = [shots.watch.stats, shots.watch.hosts, shots.watch.tile, shots.watch.cantReach, shots.watch.newKey, shots.watch.themes];
/** An empty list shows a "screenshots soon" note. */
export const desktopShots: Shot[] = [shots.desktop.terminal, shots.desktop.sftp, shots.desktop.monitor];
