// ─── Site copy & links ───────────────────────────────────────────────────────

export const SITE = {
  name: 'OwpenGram',
  domain: 'owpengram.org',
  tagline: 'Your messenger. Your server. Your rules.',
}

export const LINKS = {
  org: 'https://github.com/owpengram',
  server: 'https://github.com/owpengram/owpengram-server',
  android: 'https://github.com/owpengram/owpengram-android-client',
  desktop: 'https://github.com/owpengram/owpengram-desktop-client',
  web: 'https://github.com/owpengram/owpengram-web-client',
  // Our public server's own copy of the web client: nothing to install.
  webApp: 'https://web.owpengram.org',
  androidRelease: 'https://github.com/owpengram/owpengram-android-client/releases/latest',
  ios: 'https://github.com/owpengram/owpengram-ios',
  iosInstall: 'https://github.com/owpengram/owpengram-ios#-install-the-ipa',
  desktopRelease: 'https://github.com/owpengram/owpengram-desktop-client/releases/latest',
  telegramChannel: 'https://t.me/owpengram',
  telegramChat: 'https://t.me/+nO84bf4m2-9lYzky',
  x: 'https://x.com/owpengram',
  tiktok: 'https://www.tiktok.com/@owpengram',
  youtube: 'https://www.youtube.com/@owpengram',
  contactEmail: 'hello@owpengram.org',
  // Our public server's terms, served by the server itself.
  tos: 'https://me.owpengram.org/tos',
  tosStars: 'https://me.owpengram.org/tos/stars',
  tosPremium: 'https://me.owpengram.org/tos/premium',
}

// ─── Screenshots ─────────────────────────────────────────────────────────────

const S = '/screenshots'

// Drawn by ScreenshotPair in the multi-server block on /server.
export const SCREENSHOTS = {
  desktopServers: {
    src: `${S}/desktop_servers.webp`,
    alt: 'OwpenGram Windows — server selection with OwpenGram and Telegram, both online',
    caption: 'Windows',
    aspect: '1332 / 965',
    variant: 'desktop',
  },
  androidServers: {
    src: `${S}/android_servers.webp`,
    alt: 'OwpenGram Android — choose a server: OwpenGram, Telegram and your own',
    caption: 'Android',
    aspect: '720 / 1640',
    variant: 'phone',
  },
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

// Ordered for ordinary visitors: what it is and how it differs from Telegram
// first; the first six show on the page, the protocol detail comes later.
export const FAQ = [
  {
    q: 'What is OwpenGram?',
    a: 'A free, open-source messenger that looks and works like Telegram. Sign up on our public server with just an email, keep your Telegram account in the same app, or run your own server. There are apps for Windows, macOS, Linux, Android and iOS, and a web version. The name is Own + Open + Gram.',
  },
  {
    q: 'How is this different from Telegram?',
    a: 'Telegram is one network on Telegram’s own servers, and you need a phone number to join. OwpenGram is open source down to the server: anyone can run one, our public server needs only an email, and the same app keeps your Telegram account next to your OwpenGram ones.',
  },
  {
    q: 'Do I need a phone number to sign up?',
    a: 'No. On our public server you sign up with just an email address and get an anonymous +0 number that can never be a real phone, so nobody can find you by yours. A self-hosted server picks its own way in: email, phone number, or both.',
  },
  {
    q: 'Can I try it without setting up a server?',
    a: 'Yes — that is the fastest way in. We run a public OwpenGram server, and it is already built into every client: install the app, pick OwpenGram on the server-selection screen, and sign in. No address to type, no key to paste, no Docker. When you want your own server later, you add it in the same app and keep both accounts side by side.',
  },
  {
    q: 'Is it really free and open source?',
    a: 'Yes. The apps and the server are free, and all OwpenGram code is published on GitHub — the server under Apache-2.0, the clients under the GPL they inherit from the apps they are forked from. You can audit, modify and redistribute it. Our public server also offers Premium, paid in Stars, for extras such as the AI tools and bigger uploads; nothing in the code is held back for a paid build.',
  },
  {
    q: 'What platforms are supported?',
    a: 'Windows 10 and 11, macOS (Apple Silicon and Intel), Linux, Android 6.0+ and iOS 15+, plus a web version in any browser. The iPhone app is installed from a computer for now; the App Store version is planned. Install notes for each system are on the download page.',
  },
  {
    q: 'Is there a web version?',
    a: 'Yes. The OwpenGram web client runs in any modern browser with nothing to install. Our public server’s copy is at web.owpengram.org, and every OwpenGram server carries its own copy and serves it at its own address. Unlike the desktop and mobile apps it talks to one server: the one it was opened from. The source is in the owpengram-web-client repository.',
  },
  {
    q: 'Can I use my Telegram account in it?',
    a: 'Yes. OwpenGram uses the MTProto protocol, so you can connect to the official Telegram network, your own OwpenGram server, or any compatible third-party node — all from the same app. The server speaks API layers 225 through 237 and admits each client on the exact layer it announces, so an older build keeps working after the server moves forward.',
  },
  {
    q: 'Can I use multiple servers at once?',
    a: 'Yes. The OwpenGram clients let you add multiple accounts, each connected to a different server — official Telegram, your own instance, or a friend\'s node — all in one app, up to 50 accounts in total. Data for each account is scoped to the server it came from, so two servers never bleed into each other.',
  },
  {
    q: 'Can I run my own server?',
    a: 'Yes. Download the server archive for your system from the latest GitHub release, unpack it and run start.sh, or start.bat on Windows. No Docker, no separate database and no compilers: PostgreSQL is built in. The script prints an address, and a setup wizard in your browser asks where to keep data (built-in PostgreSQL or your own, local disk or S3 storage), then sets up the server name, public address and your admin account. To build from source instead, clone the repository and run owpengram-server.sh or owpengram-server.bat (needs Go 1.25+).',
  },
  {
    q: 'How do I connect the app to my server?',
    a: 'Type its address. On the server-selection screen choose Add server and enter host:port — the client asks the server for its public key, data-centre id, name and icon, and fills in the rest by itself. No key files to copy around. Operators can also hand out a link that pre-fills the address.',
  },
  {
    q: 'Is OwpenGram the same as OpenGram?',
    a: 'No. OwpenGram, spelled with "Owp" (Own + Open + Gram), is its own independent project and is not related to similarly named projects. Its code lives at github.com/owpengram and its site is owpengram.org.',
  },
  {
    q: 'How do I get help or report a bug?',
    a: 'Join our Telegram chat or channel. For bug reports, open an issue on the relevant GitHub repository. You can also email us directly.',
  },
]

// ─── OwpenGram Cloud (announcement) ───────────────────────────────────────
// Not on sale and no date: the section says it is coming and where to hear
// about it first. Keep prices out of here until it actually exists.

export const CLOUD = {
  title: 'OwpenGram Cloud',
  text: 'Want a server of your own, without running one? OwpenGram Cloud will give you a private OwpenGram server that we host and look after, for your family, team or community. It is not ready yet; follow the channel to hear first when it is.',
  points: [
    {
      icon: 'server',
      title: 'Your own server, no setup',
      text: 'Pick a name and an address, and it is up. No archive to unpack, no machine to rent.',
    },
    {
      icon: 'sliders',
      title: 'Your rules',
      text: 'Your own members, sign-up settings, name and icon, run from the same admin panel as a self-hosted server.',
    },
    {
      icon: 'shield',
      title: 'Looked after for you',
      text: 'Updates, backups and monitoring are on us, so it simply keeps working.',
    },
    {
      icon: 'unlock',
      title: 'Leave any time',
      text: 'It is the same open-source server, so you can move to your own hardware later and take everything with you.',
    },
  ],
}

// ─── Security ────────────────────────────────────────────────────────────────
// Every claim here is checkable in the repositories. Keep it that way: if a
// line cannot be pointed at a file, it does not belong on this list.

export const SECURITY = [
  {
    icon: 'lock',
    title: 'MTProto 2.0 on the wire',
    text: 'Every client-to-server connection is encrypted with MTProto 2.0 — the same transport the official apps use, because the clients are forks of them.',
  },
  {
    icon: 'shield',
    title: 'Secret chats stay end-to-end',
    text: 'Secret chats are encrypted between the two devices. The server passes the ciphertext along and cannot read it, whether that server is ours or yours.',
  },
  {
    icon: 'call',
    title: 'Calls key themselves',
    text: 'One-to-one voice and video agree their key with a Diffie-Hellman exchange between the two devices, and verify it with the usual emoji fingerprint.',
  },
  {
    icon: 'server',
    title: 'On your own server: your database',
    text: 'Messages, media and accounts live in your PostgreSQL and your storage — local disk or an S3 bucket you own. No copy goes anywhere else.',
  },
  {
    icon: 'key',
    title: 'A key per server',
    text: 'Each server has its own RSA identity, which the client fetches when you add it. Accounts are scoped to the server they came from, so two servers never share state.',
  },
  {
    icon: 'code',
    title: 'Auditable, all of it',
    text: 'Apache-2.0 for the server, GPL for the clients, every line on GitHub. Nothing is withheld for a paid build, so there is no closed part left to trust.',
  },
]

// What happens to messages on our public server, word for word the same on
// the home page and /privacy, and in the server's own Terms
// (owpengram-server internal/terms/assets/tos.html). Split around "Terms" so
// the pages can make that word a link.
export const MODERATION = {
  before:
    'We do not read your private conversations. A message is reviewed only when it is reported to us, or when we have specific evidence that an account breaks our ',
  terms: 'Terms',
  after:
    '. Secret chats (in the Android and iOS apps) and one-to-one calls are end-to-end encrypted: we cannot read or hear them.',
}

// ─── How it compares ─────────────────────────────────────────────────────────
// Written to be fair rather than flattering: Matrix and Rocket.Chat are good
// software aimed at a different problem, and the note under the table says so.
// If a cell is arguable, it is marked partial with the reason, never a bare no.

export const COMPARE = {
  columns: [
    { name: 'OwpenGram', logo: '/logo.png' },
    { name: 'Telegram', logo: '/brands/telegram.svg' },
    { name: 'Element', logo: '/brands/element.svg' },
    { name: 'Rocket.Chat', logo: '/brands/rocketdotchat.svg' },
  ],
  rows: [
    { label: 'Your own server', values: ['yes', 'no', 'yes', 'yes'] },
    { label: 'Telegram in the same app', values: ['yes', 'yes', 'no', 'no'] },
    { label: 'Several servers in one app', values: ['yes', 'no', 'partial', 'partial'] },
    { label: 'Group calls and screen sharing', values: ['yes', 'yes', 'yes', 'yes'] },
    { label: 'Live streams in channels', values: ['yes', 'yes', 'no', 'no'] },
    { label: 'Telegram bots work', values: ['yes', 'yes', 'no', 'no'] },
    { label: 'No phone number needed', values: ['yes', 'no', 'yes', 'yes'] },
    { label: 'Fully open source', values: ['yes', 'no', 'yes', 'partial'] },
  ],
}

// ─── Release facts ───────────────────────────────────────────────────────────
// The latest GitHub release of each repository that ships a file, with the
// day GitHub published it. Each file on the site shows the version of its own
// repository's release (the desktop app, the APK, the IPA and the server are
// released separately and often differ). This is only the fallback for when
// GitHub cannot be reached: update it when a release goes out; the live
// answer overwrites it.

export const RELEASE = {
  'owpengram-server': { tag: 'O11.1', date: '2026-12-24' },
  'owpengram-desktop-client': { tag: 'O11.2', date: '2026-12-26' },
  'owpengram-android-client': { tag: 'O11', date: '2026-12-23' },
  'owpengram-ios': { tag: 'O11', date: '2026-12-23' },
}

// What each repository's releases are called on the site.
export const RELEASE_NAMES = {
  'owpengram-server': 'Server',
  'owpengram-desktop-client': 'Desktop',
  'owpengram-android-client': 'Android',
  'owpengram-ios': 'iOS',
}

// ─── Downloads ───────────────────────────────────────────────────────────────
// Every file per platform, for /download. `asset` is the file name on the
// repository's latest GitHub release: the live size and SHA-256 come from
// there (useGithubRelease); `size` here is only the fallback for when the API
// cannot be reached. `fallback` names an older asset to offer while the latest
// release does not carry `asset` yet. A file can live in another repository
// than its platform (`repo` on the file wins).
//
// `steps` are the short install notes under the files: a plain string, or
// { text, code } when there is a command to copy.

export const DOWNLOAD_PLATFORMS = [
  {
    id: 'windows',
    icon: 'windows',
    title: 'Windows',
    requirements: 'Windows 10 or 11, 64-bit.',
    repo: 'owpengram-desktop-client',
    files: [
      {
        asset: 'OwpenGram-setup-x64.exe',
        label: 'Installer',
        text: 'Pick this one. Installs for your user only, with no admin rights, and adds Start menu and desktop shortcuts.',
        size: 67_639_757,
        fallback: 'OwpenGram.exe',
      },
      {
        asset: 'OwpenGram.exe',
        label: 'Portable app',
        text: 'The same app without an installer. Put it in a folder of its own: it keeps its data next to itself.',
        size: 280_217_088,
      },
    ],
    steps: [
      'Run OwpenGram-setup-x64.exe and click through the setup.',
      'The app is not code-signed yet, so Windows SmartScreen may say “Windows protected your PC”. Click More info, then Run anyway.',
      'Pick a server, sign in, and you are done. The app updates itself.',
    ],
  },
  {
    id: 'macos',
    icon: 'apple',
    title: 'macOS',
    requirements: 'macOS 10.13 or newer, on Apple Silicon or Intel.',
    repo: 'owpengram-desktop-client',
    files: [
      {
        asset: 'OwpenGram-macos.dmg',
        label: 'Disk image',
        text: 'One app for Apple Silicon and Intel Macs.',
        size: 257_656_284,
      },
    ],
    steps: [
      'Open OwpenGram-macos.dmg and drag OwpenGram to Applications.',
      'The app is not notarized by Apple yet, so the first time macOS may refuse to open it. On macOS 15 and newer: try to open it once, then go to System Settings → Privacy & Security and click Open Anyway. On older versions: right-click the app, choose Open, then Open again.',
      'After that it opens like any other app and updates itself.',
    ],
  },
  {
    id: 'linux',
    icon: 'linux',
    title: 'Linux',
    requirements: '64-bit (x86-64) with glibc 2.28 or newer: Ubuntu 18.04+, Debian 10+, Fedora, RHEL 9+ and most other recent distributions.',
    repo: 'owpengram-desktop-client',
    files: [
      {
        asset: 'OwpenGram.deb',
        label: 'Ubuntu / Debian',
        icon: 'ubuntu',
        text: 'A real package: an app-menu entry, icons and link handling. Updates itself.',
        size: 93_765_796,
        linux: 'deb',
      },
      {
        asset: 'OwpenGram.rpm',
        label: 'Fedora / RHEL',
        icon: 'redhat',
        text: 'The same package for Fedora, Red Hat, Rocky and Alma Linux 9+. Updates itself.',
        size: 99_668_769,
        linux: 'rpm',
      },
      {
        asset: 'OwpenGram-linux-x64.tar.gz',
        label: 'Any distribution',
        text: 'The app with a small installer that adds it to your menu under your home folder, no root needed.',
        size: 127_087_294,
      },
    ],
    steps: [
      { text: 'Ubuntu or Debian:', code: 'sudo apt install ./OwpenGram.deb' },
      { text: 'Fedora, RHEL, Rocky or Alma:', code: 'sudo dnf install ./OwpenGram.rpm' },
      { text: 'Anything else: unpack the archive, then in the unpacked folder run', code: './install-linux.sh ./OwpenGram' },
    ],
  },
  {
    id: 'android',
    icon: 'android',
    title: 'Android',
    requirements: 'Android 6.0 or newer. One APK for every phone and tablet.',
    repo: 'owpengram-android-client',
    files: [
      {
        asset: 'OwpenGram.apk',
        label: 'APK',
        text: 'Download it on your phone and open it.',
        size: 98_086_474,
      },
    ],
    steps: [
      'Open the downloaded OwpenGram.apk.',
      'Android asks whether your browser may install apps: tap Settings, turn on “Allow from this source”, go back and tap Install.',
      'Open OwpenGram, pick a server and sign in.',
    ],
    // Adds a link to /get-started under the install steps.
    guide: true,
  },
  {
    id: 'ios',
    icon: 'apple',
    title: 'iOS',
    requirements: 'iOS 15 or newer, and a Windows PC or a Mac for the first install.',
    repo: 'owpengram-ios',
    files: [
      {
        asset: 'OwpenGram.ipa',
        label: 'IPA',
        text: 'Installed with your own Apple ID, not from the App Store (yet).',
        size: 108_141_999,
      },
    ],
    steps: [
      'Install Sideloadly (Windows or Mac) or AltStore on your computer, connect your phone and sign in with your Apple ID there.',
      'Open OwpenGram.ipa in it and install.',
      'On the phone, turn on Developer Mode (Settings → Privacy & Security) and trust your Apple ID under Settings → General → VPN & Device Management.',
      'With a free Apple ID the app has to be signed again every 7 days. AltStore can do that for you in the background.',
    ],
    link: { href: LINKS.iosInstall, label: 'Full guide on GitHub' },
    guide: true,
  },
]

/**
 * What the big Download button offers on each system. `platform` + `asset`
 * point into DOWNLOAD_PLATFORMS; `page` sends the visitor to /download
 * instead, where there is no single right file (a Linux we cannot name).
 * On iPhone and iPad the button opens the web version: the app itself
 * installs from a computer for now.
 */
export const SMART_DOWNLOAD = {
  windows: {
    label: 'Windows',
    platform: 'windows',
    asset: 'OwpenGram-setup-x64.exe',
  },
  macos: {
    label: 'macOS',
    platform: 'macos',
    asset: 'OwpenGram-macos.dmg',
  },
  'linux-deb': { label: 'Linux', detail: '.deb for Ubuntu and Debian', platform: 'linux', asset: 'OwpenGram.deb' },
  'linux-rpm': { label: 'Linux', detail: '.rpm for Fedora and RHEL', platform: 'linux', asset: 'OwpenGram.rpm' },
  linux: { label: 'Linux', page: '/download#linux' },
  android: {
    label: 'Android',
    platform: 'android',
    asset: 'OwpenGram.apk',
  },
  ios: { label: 'iOS', web: true },
}

// Ready-to-run server archives on the server repo's latest release. The file
// name carries the release ("owpengram-server-O8-linux-amd64.tar.gz"), so the
// link is built from the live tag.
export const SERVER_ARCHIVES = [
  { label: 'Linux x64', icon: 'linux', file: 'linux-amd64.tar.gz' },
  { label: 'Linux ARM64', icon: 'linux', file: 'linux-arm64.tar.gz' },
  { label: 'Windows x64', icon: 'windows', file: 'windows-amd64.zip' },
  { label: 'Windows ARM64', icon: 'windows', file: 'windows-arm64.zip' },
  { label: 'macOS Intel', icon: 'apple', file: 'darwin-amd64.tar.gz' },
  { label: 'macOS Apple Silicon', icon: 'apple', file: 'darwin-arm64.tar.gz' },
]

// The other way in: clone the repository and let the launcher build it.
export const SERVER_INSTALL = {
  title: 'Server',
  blocks: [
    {
      // One script for both: it only needs Go and bash.
      label: 'Linux & macOS',
      icons: ['linux', 'apple'],
      commands: [
        'git clone https://github.com/owpengram/owpengram-server',
        'cd owpengram-server',
        './owpengram-server.sh',
      ],
    },
    {
      label: 'Windows',
      icons: ['windows'],
      commands: [
        'git clone https://github.com/owpengram/owpengram-server',
        'cd owpengram-server',
        'owpengram-server.bat',
      ],
    },
  ],
}

// ─── Premium (/premium) ──────────────────────────────────────────────────────
// Facts only, from the server's defaults (owpengram-server: migration
// 20261217100000_premium_plans_quarter_price, internal/app/help appConfig
// limits, internal/config AI/translation switches). Our public server runs on
// these defaults; another server may set its own plans, prices and limits.

export const PREMIUM = {
  // What one Star costs on our public server, in US dollars, for the "≈ $"
  // under each plan. From the server's default Stars packages
  // (owpengram-server internal/app/cryptopay/settings.go DefaultPackages:
  // 1000 Stars for $4.70, 2500 for $11.75 -- the same rate), which our public
  // server sells at. If the packages are ever changed in its admin panel
  // (table cryptopay_settings, column packages; NULL = the defaults), change
  // this too.
  starUsd: 4.7 / 1000,
  // Premium Bot's plans on our public server, in Stars.
  plans: [
    { months: 1, label: '1 month', stars: 265 },
    { months: 3, label: '3 months', stars: 795 },
    { months: 6, label: '6 months', stars: 1065 },
    { months: 12, label: '12 months', stars: 1915, best: true },
  ],
  // What Premium adds, in plain words.
  perks: [
    { icon: 'spark', title: 'Your own AI', text: 'Rewrite a message friendlier or more formal, fix it, or have it written for you, right in the chat. The AI runs on the server, not at a big tech company.' },
    { icon: 'chat', title: 'Voice messages as text', text: 'Read a voice message instead of playing it, as often as you like. Without Premium you get two a week.' },
    { icon: 'globe', title: 'Translate whole chats', text: 'Turn a whole conversation into your language at once. Translating single messages stays free.' },
    { icon: 'download', title: 'Bigger files', text: 'Send files up to 1 GB instead of 256 MB.' },
    { icon: 'sliders', title: 'Room for more', text: 'More chat folders, pinned chats, channels and public links, longer captions and a longer bio.' },
    { icon: 'check', title: 'The Premium extras', text: 'Premium emoji and reactions, name colours, message effects, more stories and the Premium badge next to your name.' },
  ],
  // Free vs Premium, the defaults the apps show and the server enforces.
  limits: [
    { label: 'File size', free: '256 MB', premium: '1 GB' },
    { label: 'Chat folders', free: '10', premium: '30' },
    { label: 'Pinned chats', free: '5', premium: '10' },
    { label: 'Channels and groups you are in', free: '500', premium: '1,000' },
    { label: 'Public groups and channels you own', free: '5', premium: '20' },
    { label: 'Caption length', free: '1,024 characters', premium: '4,096 characters' },
    { label: 'Bio length', free: '70 characters', premium: '140 characters' },
    { label: 'Saved GIFs', free: '200', premium: '400' },
    { label: 'Voice messages as text', free: '2 a week', premium: 'Unlimited' },
    { label: 'AI writing tools', free: false, premium: true },
    { label: 'Translate a whole chat', free: false, premium: true },
  ],
  // Free for everyone, on every server.
  free: [
    'Private chats, groups, channels and forum topics',
    'Voice and video calls, group calls and screen sharing',
    'Secret chats, encrypted end to end',
    'Stickers, emoji and GIFs',
    'The For You news feed',
    'Maps and places nearby',
    'Bots and mini apps',
    'Themes and wallpapers',
    'Translating single messages',
    'Every app: Windows, macOS, Linux, Android, iOS and the web',
    'Up to 50 accounts, Telegram too',
    'Running your own server, with everything in it',
  ],
  // Topping up Stars in the app, step by step.
  topUp: [
    'Open Settings and tap Stars.',
    'Tap Buy More Stars and choose a package.',
    'A payment page opens. Pick a coin, for example USDT or Bitcoin, and send the amount shown from your wallet or exchange.',
    'Once the network confirms the payment, usually within minutes, the Stars are on your balance.',
  ],
  subscribe: [
    'Open Settings and tap Premium.',
    'Choose a plan and tap Subscribe. Premium Bot opens with the invoice.',
    'Pay with Stars you bought. Premium is on as soon as the payment goes through.',
  ],
}

// ─── Home page ───────────────────────────────────────────────────────────────
// Plain words for ordinary people. Every claim must be true in the current
// release; where something only works on our public server, say so in `note`.

export const PLATFORMS = [
  { icon: 'windows', label: 'Windows' },
  { icon: 'apple', label: 'macOS' },
  { icon: 'linux', label: 'Linux' },
  { icon: 'android', label: 'Android' },
  { icon: 'phone', label: 'iOS' },
  { icon: 'globe', label: 'Web' },
]

// The big alternating blocks under the hero. `visual` picks what is drawn on
// the other side: two phones, a window with a phone, or a phone with the
// server's first-run terminal. Shots live in public/shots/; `video` is an
// optional short silent loop from public/loops/ that plays over its still
// (cut from the O11 screen recordings, H.264, no audio, well under 2 MB).
export const BENEFITS = [
  {
    id: 'no-phone',
    title: 'No phone number needed.',
    text: 'Sign up with just an email. You get an anonymous +0 number that can never be a real phone, so nobody can find you by yours.',
    visual: {
      phones: [
        { src: '/shots/phone-email.webp', video: '/loops/email-signup.mp4', alt: 'Signing up with only an email address, then the new profile with an anonymous +0 number' },
      ],
    },
  },
  {
    id: 'servers',
    title: 'Join ours, or run your own.',
    text: 'One app holds your accounts side by side: our free public server, your Telegram account, and any other OwpenGram server. Our server is already in every app: install, pick OwpenGram, sign in. Or run a server at home for your family, team or community.',
    link: { to: '/server', label: 'How self-hosting works' },
    visual: {
      phone: { src: '/shots/phone-servers.webp', video: '/loops/server-picker.mp4', alt: 'Choose a server: OwpenGram, Telegram and a home server, each with its online status' },
      terminal: true,
    },
  },
  {
    id: 'devices',
    title: 'On every screen you own.',
    text: 'Windows, macOS, Linux, Android, iOS and any browser. Start a chat on your phone and finish it on your computer. Make it yours with new themes and wallpapers.',
    visual: {
      window: { src: '/shots/desktop-themes.webp', video: '/loops/themes.mp4', alt: 'OwpenGram on a computer: switching chat themes from yellow to blue and purple' },
      phone: { src: '/shots/phone-chatlist-android.webp', alt: 'OwpenGram on Android: the chat list' },
    },
  },
  {
    id: 'ai',
    title: 'Your own AI.',
    text: 'Make a message friendlier or more formal, fix it or translate it with one tap. Read voice messages instead of listening to them. The AI runs on the server itself.',
    // Premium in one line instead of a block of its own; /premium has the rest.
    note: 'Extras like the AI tools and bigger uploads come with Premium on our public server, paid in Stars.',
    link: { to: '/premium', label: 'What Premium gives you' },
    visual: {
      phones: [
        { src: '/shots/phone-ai-editor.webp', video: '/loops/ai-editor.mp4', alt: 'AI Editor rewriting the messy draft in a formal style, then the result in the message box' },
      ],
    },
  },
]

// The gallery after the blocks: more of what is in the apps, one phone each.
export const MORE_FEATURES = [
  { src: '/shots/phone-news.webp', video: '/loops/news-feed.mp4', title: 'News picked for you', alt: 'Scrolling the For You feed of channel posts' },
  { src: '/shots/phone-stickers.webp', title: 'Stickers, emoji and GIFs', alt: 'Sticker panel with animal stickers' },
  { src: '/shots/phone-gift.webp', title: 'Send a gift', alt: 'Send a Gift screen with gifts priced in Stars' },
  { src: '/shots/phone-maps.webp', title: 'Maps that just work', alt: 'A location picked on an OpenStreetMap map' },
  { src: '/shots/phone-group.webp', title: 'Groups, polls and reactions', alt: 'A group chat with a poll and reactions' },
  { src: '/shots/phone-bots.webp', title: 'Bots and mini apps', alt: 'BotFather chat' },
]

// ─── Self-hosting (/server) ──────────────────────────────────────────────────

export const SERVER_STEPS = [
  { title: 'Download', text: 'Get the archive for your system: Linux, Windows or macOS, on x86-64 or ARM.' },
  { title: 'Run one script', text: 'Unpack it and run start.sh, or start.bat on Windows. PostgreSQL starts with it.' },
  { title: 'Finish in the browser', text: 'Open the address it prints. A setup page asks where to keep data, names your server and creates your admin account.' },
]

// What an operator sets up, in the admin panel or the server's settings file.
// Every item exists in the O11 server.
export const SERVER_CONFIG = [
  { icon: 'sliders', title: 'Name, icon and look', text: 'Your server’s name, description and icon show up in everyone’s apps when they pick a server. Add your own chat wallpapers.' },
  { icon: 'mail', title: 'Who can join', text: 'Sign-up by email, by phone number or both, a list of allowed email providers, and named operators with their own permissions.' },
  { icon: 'spark', title: 'Payments', text: 'Sell Stars for crypto through NOWPayments, set the Stars packages and Premium plans and their prices, or leave payments off.' },
  { icon: 'chat', title: 'AI on your own hardware', text: 'Message rewriting and translation run on a local AI model (Gemma by default), voice-to-text on a local whisper model. Ready-made setup scripts included.' },
  { icon: 'check', title: 'Stickers, emoji, GIFs and gifts', text: 'Install sticker, emoji and GIF packs from the Packs tab and gift packs from the gift catalog in a few clicks, or build your own.' },
  { icon: 'download', title: 'Storage and backups', text: 'Media on local disk or in S3 / MinIO, retention rules, one-command backup and restore, and updates from the admin panel.' },
]

// Facts only. Ports from the server's defaults (internal/config).
export const SERVER_REQUIREMENTS = [
  { title: 'A 64-bit computer that stays on', text: 'Linux, Windows or macOS, on x86-64 or ARM: a spare PC, a mini PC or a rented server. Our own test server runs on an old four-core laptop.' },
  { title: 'Nothing else to install', text: 'No Docker, no separate database: PostgreSQL is inside the archive. Building from source needs Go 1.25 or newer.' },
  { title: 'Disk for the media', text: 'Photos, videos and files take most of the space, and it grows with use. Keep them on S3 storage if you expect a lot.' },
  { title: 'Open ports', text: 'TCP 2398 for the apps. For calls through firewalls: UDP 12399 (group calls), 12400 and 12500–12999. A domain with HTTPS is optional and makes shared links work.' },
  { title: 'Optional: AI', text: 'The AI tools and voice-to-text run local models, which want a stronger machine or a second one next to the server.' },
]

export const SERVER_DOCS = [
  { label: 'Setup and first start', href: `${LINKS.server}#readme` },
  { label: 'All settings', href: `${LINKS.server}/blob/main/docs/configuration.en.md` },
  { label: 'Crypto payments', href: `${LINKS.server}/blob/main/docs/crypto-payments.md` },
  { label: 'Sticker packs', href: `${LINKS.server}/blob/main/docs/sticker-packs.md` },
  { label: 'GIF packs', href: `${LINKS.server}/blob/main/docs/gif-packs.md` },
  { label: 'Gift packs', href: `${LINKS.server}/blob/main/docs/gift-packs.md` },
  { label: 'Backup and restore', href: `${LINKS.server}/blob/main/docs/backup-restore.md` },
  { label: 'Updates', href: `${LINKS.server}/blob/main/docs/update-service.md` },
  { label: 'Admin panel API', href: `${LINKS.server}/blob/main/docs/admin-panel-api.en.md` },
  { label: 'Telegram API coverage', href: `${LINKS.server}/blob/main/docs/COMPATIBILITY.md` },
]

// What a server operator gets, shown in the Self-host section.
export const SERVER_POINTS = [
  { icon: 'server', title: 'One program', text: 'The whole server is a single binary for Linux, Windows or macOS.' },
  { icon: 'code', title: 'PostgreSQL built in', text: 'No Docker, no separate database to install.' },
  { icon: 'sliders', title: 'Setup in the browser', text: 'A wizard on first run asks where to keep data and creates your admin account.' },
  { icon: 'shield', title: 'Admin panel', text: 'Accounts, content, storage, payments and health on one screen, with named operators.' },
  { icon: 'download', title: 'Media on disk or S3', text: 'Keep files on local disk or in S3 / MinIO storage, with retention rules.' },
  { icon: 'globe', title: 'Web client built in', text: 'Every server serves the web app at its own address. Nothing else to host.' },
]
