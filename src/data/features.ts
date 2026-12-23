// The complete feature list for each app, shown behind "Show all features" on its page.
// Claim rules: a group without `tag` is in the version people can install today.
// Anything not released yet goes in a group with a tag that says so ("Coming in 1.1",
// "Being built"). Never list Pro, prices or limits here.
// Sources: Mobile = the Play 1.0 listing, the v1.0 operator guide, docs/release-1.1.md and the 1.2 Play notes (code 28);
// Desktop = CHANGELOG.md on develop; Watch = the OmniShellWatch README.

export interface FeatureGroup {
  title: string;
  items: string[];
  /** Set only for features that aren't in a released version, e.g. "Being built". */
  tag?: string;
}

export interface FeatureList {
  /** Shown above the groups, e.g. that the whole app isn't released yet. */
  intro?: string;
  /** Shown under the groups when some are labelled as not released. */
  footnote?: string;
  groups: FeatureGroup[];
}

const mobile: FeatureList = {
  intro: 'Everything here is in OmniShell Mobile 1.2 on Google Play.',
  groups: [
    {
      title: 'Terminal',
      items: [
        'Full SSH terminal with UTF-8 text, 256 colours and true colour',
        'Key bar with Ctrl, Esc, Tab, arrow keys and paste',
        'Pinch to change the text size; long-press and drag to select and copy',
        'Your own key row and macros, plus hardware keyboard shortcuts: Ctrl+Shift+C copies and Alt works as Meta',
        'Search the terminal output',
        'Paste review shows exactly what will be sent and warns about line breaks (Ctrl+Shift+V on a hardware keyboard)',
        'Attach to an existing tmux session from Terminal tools, or set a host to start in tmux and re-attach after a drop',
        'Keep-alive and automatic reconnect after a dropped connection; what you typed is never sent again',
        'Terminal colour schemes',
        'Per host: start folder, startup command (sent only after you review it), text size and 100 to 10,000 lines of scrollback',
        'Leave a session running and resume it from Active sessions',
        'Sessions and tunnels keep running in the background, with a notification that has Disconnect all',
        'Experimental X11 graphics for trusted servers that allow X11 forwarding',
        'Fill sudo password: when sudo asks, one tap types the password saved for that host and account',
      ],
    },
    {
      title: 'Hosts and connections',
      items: [
        'Sign in with a password or an SSH private key',
        'Connects to servers with Ed25519 host keys on every supported Android version',
        'Jump hosts, up to four hops, each with its own login and host-key check',
        'Import hosts and jump routes from an OpenSSH config file, with a review first',
        'Login identities: save a login once and use it on many hosts',
        'Groups, favorites, environment labels and search',
        'Test connection before you save a host',
        'Separate test and connection timeouts, from 5 to 120 seconds',
        'Route map of your jump hosts and network hops, traced from the phone or from the server; countries come from a database inside the app, with no outside lookup',
        'Home screen widget and app shortcuts for your hosts; opening one still needs the vault unlocked',
        'Works on your home or office network (Android 17 asks once for local network access)',
        'Basic mode for a focused terminal, Advanced mode for the full toolkit, sharing the same hosts and sessions',
      ],
    },
    {
      title: 'Keys and security',
      items: [
        'Vault that unlocks with your fingerprint, face, PIN, pattern or password',
        'Saved passwords and keys encrypted with an Android Keystore key',
        'The app locks when you leave it',
        'Create an Ed25519 key on the phone and copy its public key',
        '"Set up key login for me" installs the key on the server and switches the host to it',
        'Import OpenSSH Ed25519 private keys, passphrase-protected ones included, without storage permission',
        'Import PuTTY keys (.ppk versions 2 and 3) and known_hosts files, with a review first',
        'Mark a key Keep on this phone only, so it never leaves the phone',
        'Keys & credentials: named keys shared by several hosts',
        'Unknown servers show their SHA-256 fingerprint: Trust and save, Trust once or Reject',
        'A changed host key blocks the connection',
        'Remember a sudo password for a host account (off by default, never in backups)',
      ],
    },
    {
      title: 'Files and tunnels',
      items: [
        'SFTP file manager: browse, view, edit text files, upload from your phone, download, rename and create folders',
        'Select several files and delete them at once',
        'Links to folders open as folders, and folders full of links load in one round trip',
        'Edited files are checked before they replace the original, when the server supports it',
        'Local and remote port forwarding',
        'Address and port checks before a tunnel is saved',
      ],
    },
    {
      title: 'Server stats and actions',
      items: [
        'One-tap overview: CPU, memory, disk, uptime, top processes and GPUs',
        'Readable cards for top, ps, free, df, uptime, vmstat, sensors, lscpu, docker stats and nvidia-smi',
        'Readable logs, listening ports, failed services and Docker tables',
        'Filter output, or see the original output with Wrap lines',
        'Quick actions per host: disk, memory, logs, failed services, ports, containers, restart or reload Nginx, Apache, Caddy and Docker, Nginx config check and reboot',
        'Your own actions with a name, a command, an icon and optional sudo',
        'Every action shows the host, account and exact command before it runs',
        'Verify last action checks the service is running, or that the server really rebooted',
      ],
    },
    {
      title: 'Runbooks',
      items: [
        'Inspect, Act and Verify steps, with a review of the target and every command',
        'Start from Nginx recovery or Service restart, or write your own',
        'As many saved runbooks as you need',
        'Searchable history of up to 1,000 runs from the last 90 days (command output is never stored)',
        'Copy or export redacted run summaries',
        'Unsaved drafts survive a vault lock, a screen rotation or Android closing the app',
      ],
    },
    {
      title: 'Backup, look and help',
      items: [
        'Encrypted backup and restore with a password of at least 12 characters',
        'Backups include hosts, keys, tunnels, actions and runbooks',
        'Move to another device: an encrypted file with a preview before import; passwords and keys only if you choose',
        'Ready to sync hosts, logins and settings with OmniShell Desktop over Wi-Fi and with the OmniShell watch app, after you compare a pairing code (both apps are coming soon)',
        '9 accent colours, with optional Glow and Pulse glow',
        'Layouts that stay readable at large font sizes',
        'Built-in help on every main screen, readable offline',
        'No ads, no HauseWare account, and nothing sent to HauseWare',
      ],
    },
  ],
};

const desktop: FeatureList = {
  intro: "OmniShell Desktop hasn't been released yet. This is what's built for it so far, and it may change before it ships.",
  groups: [
    {
      title: 'Terminals',
      items: [
        'SSH sessions beside PowerShell, PowerShell 7, CMD and WSL',
        'Lists your WSL distros and serial COM ports',
        'Tabs, two-way split and grid layouts',
        'Broadcast a command to several panes',
        'Record a session as a .cast file',
        'Search the terminal (Ctrl+F)',
        'Live latency, load, RAM and disk for the session along the bottom',
        'Snippets, macros and a command palette (Ctrl+K)',
        'When a command prints a listening port, one click forwards it and opens it',
        'Show as cards: readable cards for nvidia-smi, top, ps, uptime, free, df, lscpu, sensors, vmstat, docker stats, ports, services and logs',
        'Fill sudo password when sudo asks, sent only when you click',
        'X11 apps through WSLg',
      ],
    },
    {
      title: 'Connections',
      items: [
        'Jump hosts up to five hops deep, with a hop-by-hop connection test and a live route preview',
        'Local, remote and SOCKS tunnels',
        'Open a browser through a SOCKS tunnel in its own profile',
        'Tunnel health checks and automatic reconnect, also after network changes and sleep',
        'Multi-factor prompts, SSH agent and certificate sign-in',
        'Login identities shared by many hosts',
        'Import hosts from an SSH config file',
        'New host keys are confirmed by fingerprint; a changed key blocks the connection',
        'Stays in the system tray, with notifications when a tunnel drops or reconnects',
        'A busy port names the program that is using it',
      ],
    },
    {
      title: 'Keys and logins',
      items: [
        'Ed25519 keys (RSA-4096 too) in an encrypted key store',
        '"Set up key login for me" installs a key and tests it before switching the host',
        'Passwords kept in Windows Credential Manager',
        'Saved sudo passwords per host and account, never in exports or backups',
      ],
    },
    {
      title: 'Files',
      items: [
        'SFTP browser beside the shell that follows your cd',
        'Upload files or whole folders, download, edit, rename, delete and create folders',
        'Works over the same connection, jump hosts included',
      ],
    },
    {
      title: 'Monitor and act',
      items: [
        'Fleet Monitor: health, CPU, memory, GPU, disk, network and latency for every host',
        'Filter the monitor, switch to cards and export it as CSV',
        'The same 16 quick actions as OmniShell Mobile, plus your own',
        'See the host and the exact command before anything runs, then Verify',
        'Runbooks with Inspect, Act and Verify steps, typed values and templates',
        'Local run history of up to 1,000 runs from the last 90 days, without commands, values or output',
        'Activity log with search, filter and export',
        'Audit log of what ran (never output or passwords)',
      ],
    },
    {
      title: 'Launchers and workspaces',
      items: [
        'Launchers for web pages, Remote Desktop, terminals and commands that start their tunnels first',
        'Ready-made launcher templates',
        'Workspaces start and stop a whole set of tunnels and launchers at once',
      ],
    },
    {
      title: 'Move and back up',
      items: [
        'One encrypted backup of hosts, keys, tunnels, identities, snippets, runbooks and settings',
        'Restore shows what it will add before anything changes',
        'Move to or from OmniShell Mobile with a file, or over Wi-Fi with a QR code and a 4-digit check',
        'Passwords and keys travel only if you tick the box',
        'Sync with OmniShell Mobile over your own network, paired once with a 6-digit code (needs OmniShell Mobile 1.2)',
      ],
    },
    {
      title: 'Look and management',
      items: [
        "Graphite, OmniShell Mobile's look, with the same 9 accent colours and soft glow",
        'A dozen more original themes',
        'The same menu names and settings as on the phone',
        'Respects high contrast and turns animations off when Windows does',
        'Asks before you lose unsaved changes',
        'Admin policies can turn off saved passwords, key import or new items',
      ],
    },
  ],
};

const watch: FeatureList = {
  intro: "OmniShell Watch hasn't been released yet. This is what's built for it so far, and it may change before it ships.",
  footnote: 'Labelled groups are further out than the first release. Plans can change.',
  groups: [
    {
      title: 'Stats',
      items: [
        'CPU, memory and disk use, CPU cores, uptime and GPU use for each host',
        'Refresh for a new reading; reading stats only runs a read-only command',
        'The "OmniShell hosts" tile with your hosts\' latest stats and Refresh',
        'Sessions and GPU complications for your watch face',
      ],
    },
    {
      title: 'Hosts',
      items: [
        'Add and edit hosts on the watch',
        'One jump host per server, for machines behind a bastion',
        'Connects straight from the watch over Wi-Fi or LTE, no phone needed',
        'Shows how each host signs in',
        'Hosts marked green, amber or red, with a count of how many are up',
        'When a host can\'t be reached, a plain reason and a Retry button',
      ],
    },
    {
      title: 'Security',
      items: [
        'New servers show their SHA256 fingerprint to confirm on the watch',
        'A changed host key blocks the connection',
        'Passwords and keys are saved only when the watch has a screen lock',
        'Encrypted with an Android Keystore key on the watch',
        'The watch makes its own Ed25519 key, with Show public key',
        '"Set up key login for me" installs the watch key on a server',
      ],
    },
    {
      title: 'Move your setup',
      items: [
        'Import an encrypted OmniShell pack from your phone or PC, with a preview first',
        'Export your watch setup to the phone with a one-time code; passwords and keys only if you choose',
        "The watch's own private key never leaves it",
        'Sync with your phone automatically, off by default, paired once with a 6-digit code (needs OmniShell Mobile 1.2)',
      ],
    },
    {
      title: 'Look',
      items: ['13 colour themes with black backgrounds, Graphite by default'],
    },
    {
      title: 'Coming later',
      tag: 'Being built',
      items: ['Changes made on the watch sync back to the phone'],
    },
    {
      title: 'Quick actions from the watch',
      tag: 'Planned',
      items: ['Run the reviewed quick actions you set up on your phone, with a confirm on the watch'],
    },
  ],
};

export const features = { mobile, desktop, watch };

