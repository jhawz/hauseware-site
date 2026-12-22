/**
 * Screenshots shown on the site. Every image must use demo data or have hostnames, IPs and
 * usernames blurred before it is added. Sources:
 *  - Mobile: Play Store screenshots (Dec 2026, blurred), OmniShell/.verification/store-screenshots-phone-2026-12
 *  - Watch: OmniShellWatch build fb800f9 on the Wear OS emulator, demo hosts in local containers
 *    (user "demo"; GPU readings come from a stand-in nvidia-smi). Theme picker shot skipped: it shows a Pro label.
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
    stats: w('stats', 'Host stats with GPUs', 'OmniShell Watch showing gpu-box reached via a bastion: CPU load, RAM and disk use, 16 CPU cores, uptime, and two GPUs with utilization, temperature, memory and power.'),
    hosts: w('hosts', 'Your hosts', 'OmniShell Watch host list: gpu-box with 2 GPUs at 75% and 74 degrees, then web-01 and db-01 with their CPU, RAM and disk readings.'),
    tile: w('tile', 'The hosts tile', 'OmniShell hosts tile reading "4 of 4 OK", with the latest stats for db-01 and web-01, "+2 more" and a Refresh button.'),
    face: w('face', 'GPU complication', 'A Wear OS watch face showing the time with an OmniShell complication reading GPU 75%.'),
    trustKey: w('trust-key', 'Check a new host key', 'OmniShell Watch asking to confirm the ssh-ed25519 SHA256 fingerprint of gpu-box before trusting it, with a Trust and connect button.'),
  },
  desktop: {
    terminal: d('terminal', 'Terminal with live stats', 'OmniShell Desktop terminal session with hosts and local shells on the left, and live latency, load and RAM along the bottom.'),
    sftp: d('sftp', 'Files beside the shell', 'OmniShell Desktop with an SFTP file browser beside the terminal, following the terminal\'s working folder.'),
    monitor: d('monitor', 'Fleet Monitor', 'OmniShell Desktop Fleet Monitor showing health, CPU, memory, disk, network and latency for two machines.'),
  },
};

export const mobileShots: Shot[] = [shots.mobile.overview, shots.mobile.gpu, shots.mobile.terminal, shots.mobile.files, shots.mobile.hosts, shots.mobile.tunnels, shots.mobile.runbook, shots.mobile.keySetup];
export const watchShots: Shot[] = [shots.watch.stats, shots.watch.tile, shots.watch.face, shots.watch.hosts, shots.watch.trustKey];
/** An empty list shows a "screenshots soon" note. */
export const desktopShots: Shot[] = [shots.desktop.terminal, shots.desktop.sftp, shots.desktop.monitor];
