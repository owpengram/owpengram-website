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
  giftPacks: 'https://github.com/owpengram/owpengram-giftpacks',
  giftPacksRelease: 'https://github.com/owpengram/owpengram-giftpacks/releases/latest',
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

export const SCREENSHOTS = {
  desktopChat: {
    src: `${S}/desktop_chat.webp`,
    alt: 'OwpenGram Windows client — chat list and a conversation',
    caption: 'Windows',
    aspect: '1169 / 756',
    variant: 'desktop',
  },
  androidChats: {
    src: `${S}/android_chats.webp`,
    alt: 'OwpenGram Android — chat list',
    caption: 'Android',
    aspect: '591 / 1280',
    variant: 'phone',
  },
  webChat: {
    src: `${S}/web_chat.webp`,
    alt: 'OwpenGram web client in the browser — chat list and a group',
    caption: 'Web',
    aspect: '1279 / 756',
    variant: 'desktop',
  },
  desktopCall: {
    src: `${S}/desktop_call.webp`,
    alt: 'OwpenGram Windows — voice call with screencast, video and add-people controls',
    caption: 'Voice and video calls',
    aspect: '1019 / 784',
    variant: 'desktop',
  },
  desktopServers: {
    src: `${S}/desktop_servers.webp`,
    alt: 'OwpenGram Windows — server selection with Telegram, OwpenGram and a home server',
    caption: 'Windows',
    aspect: '1051 / 756',
    variant: 'desktop',
  },
  androidServers: {
    src: `${S}/android_servers.webp`,
    alt: 'OwpenGram Android — choose a server',
    caption: 'Android',
    aspect: '591 / 1280',
    variant: 'phone',
  },
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export const FAQ = [
  {
    q: 'What is OwpenGram?',
    a: 'OwpenGram is an open-source, self-hosted alternative to Telegram: a Telegram-compatible (MTProto) messenger server you run on your own hardware, plus Windows, macOS, Linux, Android, iPhone and web clients. The name is Own + Open + Gram.',
  },
  {
    q: 'Can I try it without setting up a server?',
    a: 'Yes — that is the fastest way in. We run a public OwpenGram server, and it is already built into every client: install the app, pick OwpenGram on the server-selection screen, and sign in. No address to type, no key to paste, no Docker. When you want your own server later, you add it in the same app and keep both accounts side by side.',
  },
  {
    q: 'What platforms are supported?',
    a: 'Native clients for Windows, macOS (Apple Silicon and Intel), Linux, Android 6.0+ and iPhone (iOS 15+), and a web client that runs in any browser (ours is at web.owpengram.org). The iPhone app is an IPA file for now: install it with Sideloadly or AltStore using your own Apple ID; App Store and TestFlight builds are planned. The macOS build is not notarized yet, so the first time you open it, right-click the app and choose Open. On Windows the download is an installer that needs no administrator rights. On Linux there is a .deb package for Ubuntu and Debian, an .rpm for Fedora and RHEL (Rocky, AlmaLinux), and a .tar.gz with a per-user installer for any other recent distribution. The server ships as ready-to-run archives for Linux, Windows and macOS, on x64 and ARM, with PostgreSQL built in. It does not use Docker.',
  },
  {
    q: 'Do I need a phone number to sign up?',
    a: 'No. On our public server you sign up with just an email address and get an anonymous +0 number that can never be a real phone, so nobody can find you by yours. A self-hosted server picks its own way in: email, phone number, or both.',
  },
  {
    q: 'Is it really free and open source?',
    a: 'Yes. The apps and the server are free, and all OwpenGram code is published on GitHub — the server under Apache-2.0, the clients under the GPL they inherit from the apps they are forked from. You can audit, modify and redistribute it. Our public server also offers Premium, paid in Stars, for extras such as the AI tools and bigger uploads; nothing in the code is held back for a paid build.',
  },
  {
    q: 'Is there a web version?',
    a: 'Yes. The OwpenGram web client runs in any modern browser with nothing to install. Our public server’s copy is at web.owpengram.org, and every OwpenGram server carries its own copy and serves it at its own address. Unlike the desktop and mobile apps it talks to one server: the one it was opened from. The source is in the owpengram-web-client repository.',
  },
  {
    q: 'Is it compatible with Telegram?',
    a: 'Yes. OwpenGram uses the MTProto protocol, so you can connect to the official Telegram network, your own OwpenGram server, or any compatible third-party node — all from the same app. The server speaks API layers 225 through 237 and admits each client on the exact layer it announces, so an older build keeps working after the server moves forward.',
  },
  {
    q: 'Can I run my own server?',
    a: 'Yes. Download the server archive for your system from the latest GitHub release, unpack it and run start.sh, or start.bat on Windows. No Docker, no separate database and no compilers: PostgreSQL is built in. The script prints an address, and a setup wizard in your browser asks where to keep data (built-in PostgreSQL or your own, local disk or S3 storage), then sets up the server name, public address and your admin account. To build from source instead, clone the repository and run owpengram-server.sh or owpengram-server.bat (needs Go 1.25+).',
  },
  {
    q: 'Is OwpenGram the same as OpenGram?',
    a: 'No. OwpenGram, spelled with "Owp" (Own + Open + Gram), is its own independent project and is not related to similarly named projects. Its code lives at github.com/owpengram and its site is owpengram.org.',
  },
  {
    q: 'How do I connect the app to my server?',
    a: 'Type its address. On the server-selection screen choose Add server and enter host:port — the client asks the server for its public key, data-centre id, name and icon, and fills in the rest by itself. No key files to copy around. Operators can also hand out a link that pre-fills the address.',
  },
  {
    q: 'How is this different from Telegram?',
    a: 'Telegram is a centralized service. OwpenGram gives you the same protocol and a compatible client, but you control the server. You can run it privately, modify it, and stay independent of any third party.',
  },
  {
    q: 'Can I use multiple servers at once?',
    a: 'Yes. The OwpenGram clients let you add multiple accounts, each connected to a different server — official Telegram, your own instance, or a friend\'s node — all in one app, up to 50 accounts in total. Data for each account is scoped to the server it came from, so two servers never bleed into each other.',
  },
  {
    q: 'How do I get help or report a bug?',
    a: 'Join our Telegram chat or channel. For bug reports, open an issue on the relevant GitHub repository. You can also email us directly.',
  },
]

export const SHOWCASE = [
  {
    id: 'messaging',
    eyebrow: 'Product',
    title: 'Everything a modern messenger does',
    text: 'Private chats, groups, supergroups, channels and forum topics — with media, replies, reactions, folders, bots and translation. Voice and video calls too, one-to-one or group, with screen sharing and live streams. The same app on Windows, macOS, Linux, Android, iPhone and the web.',
    pairs: [
      { desktop: 'webChat' },
      { desktop: 'desktopCall' },
    ],
  },
  {
    id: 'economy',
    eyebrow: 'Economy',
    title: 'Stars, gifts and collectibles on your own server',
    text: 'Users send gifts, upgrade them with Stars into unique collectibles and show them on their profile. Each server runs its own small economy, and its admin decides which gifts exist: import a ready pack or build your own. The gifts here are from the Grind Pack, playing exactly as they do in the apps.',
    gifts: true,
  },
]

// Grind Pack gifts shown live in the economy row. Plain entries are the gift
// as bought, with its price in Stars; entries with a backdrop are upgraded
// collectibles, drawn on that backdrop with their model. The colours and
// models are the pack's own; the numbers are only examples.
export const GIFT_SHOWCASE = [
  { anim: 'coffee', title: 'Morning Coffee', stars: 15 },
  { anim: 'cake', title: 'Birthday Cake', stars: 30 },
  { anim: 'giftbox', title: 'Gift Box', stars: 20 },
  {
    anim: 'm-bear-panda',
    title: 'Teddy Bear',
    model: 'Panda',
    number: 4211,
    backdrop: { center: '#C9A8FF', edge: '#5E2FB8', text: '#FFFFFF' },
  },
  { anim: 'phone', title: 'Smartphone', stars: 25 },
  {
    anim: 'm-desktop-rgb',
    title: 'Desktop PC',
    model: 'RGB',
    number: 777,
    backdrop: { center: '#8A5CFF', edge: '#2A1566', text: '#FFFFFF' },
  },
  { anim: 'server', title: 'Data Server', stars: 55 },
  {
    anim: 'm-coin-gold',
    title: 'Lucky Coin',
    model: 'Gold',
    number: 1024,
    backdrop: { center: '#FFD24A', edge: '#B8801A', text: '#3A2A00' },
  },
  { anim: 'safe', title: 'Money Safe', stars: 250 },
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

// ─── Capabilities, grouped ───────────────────────────────────────────────────
// The single source of truth for "does the product do X". Deliberately one
// list and not two: a flat duplicate of this used to live above it, and two
// feature lists always drift apart.

export const CAPABILITY_GROUPS = [
  {
    icon: 'chat',
    title: 'Messaging',
    text: 'Everything you expect from a modern messenger, on every client.',
    items: [
      'Private chats, groups, supergroups, channels and forum topics',
      'Photos, video, documents, stickers, reactions and replies',
      'Edit sent messages and posts, including their photo or file',
      'Chat folders, contact sync, public links',
      'Message translation and AI-assisted compose',
      'Collectible usernames and account verification',
    ],
  },
  {
    icon: 'call',
    title: 'Voice, video and live',
    text: 'Calls and broadcasts run on the server you choose, not a third party.',
    items: [
      'One-to-one voice and video calls',
      'Group calls with screen sharing',
      'Live streaming into channels, over RTMP from OBS',
      'Bots, mini apps and a Bot API gateway',
    ],
  },
  {
    icon: 'network',
    title: 'Accounts and networks',
    text: 'One app, as many networks as you need — kept strictly apart.',
    items: [
      'A public OwpenGram server, already in every client',
      'Up to 50 accounts, each on its own server',
      'Add a server by typing its address — the client fetches the rest',
      'Per-server encryption keys and per-server data',
      'Email login, email-only sign-up, and passkeys',
      'A self-hosted "Log in with Telegram" provider',
    ],
  },
  {
    icon: 'server',
    title: 'Run it yourself',
    text: 'Unpack, run one script, then a browser panel for everything after.',
    items: [
      'A single Go binary — Linux, Windows or macOS',
      'PostgreSQL built in: no Docker, no separate database',
      'Browser setup wizard on first run',
      'The web client built in, served at the server\'s own address',
      'Admin panel with named operators and scoped permissions',
      'Media on local disk or S3/MinIO, with retention rules',
      'Broadcasts to every user or a picked list',
    ],
  },
]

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
    title: 'Your data sits on your hardware',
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

// ─── How it compares ─────────────────────────────────────────────────────────
// Written to be fair rather than flattering: Matrix and Rocket.Chat are good
// software aimed at a different problem, and the note under the table says so.
// If a cell is arguable, it is marked partial with the reason, never a bare no.

export const COMPARE = {
  columns: ['OwpenGram', 'Telegram', 'Matrix + Element', 'Rocket.Chat'],
  rows: [
    {
      label: 'Run the server yourself',
      values: ['yes', 'no', 'yes', 'yes'],
    },
    {
      label: 'Reach the official Telegram network from the same app',
      values: ['yes', 'yes', 'no', 'no'],
    },
    {
      label: 'Interface of the official Telegram apps',
      values: ['yes', 'yes', 'no', 'no'],
      note: 'The OwpenGram clients are forks of Telegram Desktop, Telegram for Android and Telegram for iOS.',
    },
    {
      label: 'Accounts on several different servers, side by side',
      values: ['yes', 'no', 'partial', 'partial'],
      note: 'Element and the Rocket.Chat desktop app can hold several workspaces; support varies by client.',
    },
    {
      label: 'Group calls with screen sharing',
      values: ['yes', 'yes', 'yes', 'yes'],
    },
    {
      label: 'Live streaming into channels over RTMP',
      values: ['yes', 'yes', 'no', 'no'],
    },
    {
      label: 'Telegram Bot API',
      values: ['yes', 'yes', 'no', 'no'],
      note: 'Matrix and Rocket.Chat have their own bot interfaces, not this one.',
    },
    {
      label: 'Sign up without a phone number',
      values: ['yes', 'no', 'yes', 'yes'],
    },
    {
      label: 'Open source, server included',
      values: ['yes', 'no', 'yes', 'partial'],
      note: 'Telegram publishes its clients but not its server. Rocket.Chat keeps part of its feature set for paid editions.',
    },
  ],
}

// ─── Release facts ───────────────────────────────────────────────────────────
// Fallback for the strip under the hero when GitHub cannot be reached. Update
// when a release goes out; the live numbers overwrite these when the API
// answers.

export const RELEASE = {
  tag: 'O11',
  date: '2026-12-23',
  repos: ['owpengram-server', 'owpengram-desktop-client', 'owpengram-android-client', 'owpengram-ios', 'owpengram-web-client'],
}

// ─── Downloads ───────────────────────────────────────────────────────────────
// Shape borrowed from ubuntu.com's download page: name the file and print its
// size next to the button. `asset` matches the file name on the GitHub release,
// which is where the live size comes from -- `size` here is only the fallback
// for when the API cannot be reached.

export const DOWNLOADS = [
  {
    id: 'desktop',
    icon: 'desktop',
    title: 'Desktop',
    repo: 'owpengram-desktop-client',
    files: [
      // The installer, not the portable OwpenGram.exe: per-user, no admin rights, a
      // Start menu entry. The portable exe stays in every release for the updater.
      // `fallback`: the asset to offer while the latest release has no `asset` yet
      // (a release from before the installer existed).
      { asset: 'OwpenGram-setup-x64.exe', label: 'Windows', icon: 'windows', size: 67_000_000, fallback: 'OwpenGram.exe' },
      { asset: 'OwpenGram-macos.dmg', label: 'macOS', icon: 'apple', size: 234_494_749 },
      { asset: 'OwpenGram.deb', label: 'Ubuntu / Debian', icon: 'linux', size: 96_828_668 },
      // No size until a release carries it: the live size from GitHub fills it in.
      { asset: 'OwpenGram.rpm', label: 'Fedora / RHEL', icon: 'redhat' },
      { asset: 'OwpenGram-linux-x64.tar.gz', label: 'Linux, .tar.gz', icon: 'linux', size: 123_722_050 },
    ],
  },
  {
    id: 'mobile',
    icon: 'phone',
    title: 'Mobile',
    repo: 'owpengram-android-client',
    files: [
      { asset: 'OwpenGram.apk', label: 'Android', icon: 'android', size: 79_716_954 },
      // A file can live in another repository than its tile's.
      { asset: 'OwpenGram.ipa', label: 'iPhone', icon: 'apple', size: 98_680_525, repo: 'owpengram-ios' },
    ],
    // Under the buttons: the IPA is not installed by tapping it.
    note: {
      text: 'iPhone, iOS 15 or newer: install the IPA with Sideloadly or AltStore using your own Apple ID.',
      link: { href: LINKS.iosInstall, label: 'How to install' },
    },
  },
]

// Gift packs an operator imports in the admin panel (StarGift Catalog -> Import
// Pack). `file` is the asset name on the gift-packs repo's latest release.
export const GIFT_PACKS = [
  {
    name: 'Grind Pack',
    file: 'grind-pack.zip',
    text: 'Desk gear and coffee: twelve gifts that between them use every Star Gift mechanic, from limited supply to upgrades into collectibles.',
  },
  {
    name: 'Energy Pack',
    file: 'energy-pack.zip',
    text: 'One strictly limited, craftable energy can with a fifty-strong pool of collectible flavours.',
  },
]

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

// ─── Home page ───────────────────────────────────────────────────────────────
// Plain words for ordinary people. Every claim must be true in the current
// release; where something only works on our public server, say so in `note`.

export const PLATFORMS = [
  { icon: 'windows', label: 'Windows' },
  { icon: 'apple', label: 'macOS' },
  { icon: 'linux', label: 'Linux' },
  { icon: 'android', label: 'Android' },
  { icon: 'phone', label: 'iPhone' },
  { icon: 'globe', label: 'Web' },
]

// The big alternating blocks under the hero. `visual` picks what is drawn on
// the other side: two phones, a window with a phone, or a phone with the
// server's first-run terminal. Shots live in public/shots/.
export const BENEFITS = [
  {
    id: 'stars',
    eyebrow: 'Stars and Premium',
    title: 'Stars for crypto. Premium for Stars.',
    text: 'Top up Stars with crypto in a minute, right in the app. Spend them on Premium, gifts and rare @names. No bank card anywhere.',
    note: 'Crypto top-ups run on our public server. Other servers turn them on themselves.',
    visual: {
      phones: [
        { src: '/shots/phone-stars.webp', alt: 'Stars screen with the balance and a Buy More Stars button' },
        { src: '/shots/phone-premium-bot.webp', alt: 'Premium Bot: buy Premium, gift Premium or a rare username, priced in Stars' },
      ],
    },
  },
  {
    id: 'no-phone',
    eyebrow: 'Privacy',
    title: 'No phone number needed.',
    text: 'Sign up with just an email. You get an anonymous +0 number that can never be a real phone, so nobody can find you by yours.',
    visual: {
      phones: [
        { src: '/shots/phone-email.webp', alt: 'Sign-up screen that asks only for an email address' },
        { src: '/shots/phone-profile.webp', alt: 'A profile with an anonymous +0 number' },
      ],
    },
  },
  {
    id: 'ai',
    eyebrow: 'AI',
    title: 'Your own AI.',
    text: 'Make a message friendlier or more formal, fix it or translate it with one tap. Read voice messages instead of listening to them. The AI runs on the server itself.',
    note: 'Premium on our public server.',
    visual: {
      phones: [
        { src: '/shots/phone-ai-draft.webp', alt: 'A quick, messy draft in a chat' },
        { src: '/shots/phone-ai-editor.webp', alt: 'AI Editor rewriting the draft in a formal style' },
      ],
    },
  },
  {
    id: 'devices',
    eyebrow: 'Every device',
    title: 'On every screen you own.',
    text: 'Windows, macOS, Linux, Android, iPhone and any browser. Start a chat on your phone and finish it on your computer. Make it yours with new themes and wallpapers.',
    platforms: true,
    visual: {
      window: { src: '/shots/desktop-themes.webp', alt: 'OwpenGram on a computer with a warm yellow chat theme and the theme picker open' },
      phone: { src: '/shots/phone-chatlist-android.webp', alt: 'OwpenGram on Android: the chat list' },
    },
  },
  {
    id: 'servers',
    eyebrow: 'Your server',
    title: 'Join ours, or run your own.',
    text: 'Our free public server is already in every app: install, pick OwpenGram, sign in. Or run a server at home for your family, team or community, and keep every message on your own hardware. One app holds accounts on several servers, Telegram too.',
    link: { href: '#server', label: 'How self-hosting works' },
    visual: {
      phone: { src: '/shots/phone-servers.webp', alt: 'Choose a server: OwpenGram, Telegram and a home server, each with its online status' },
      terminal: true,
    },
  },
]

// The gallery after the blocks: more of what is in the apps, one phone each.
export const MORE_FEATURES = [
  { src: '/shots/phone-news.webp', title: 'News picked for you', alt: 'For You feed of channel posts' },
  { src: '/shots/phone-stickers.webp', title: 'Stickers, emoji and GIFs', alt: 'Sticker panel with animal stickers' },
  { src: '/shots/phone-gift.webp', title: 'Send a gift', alt: 'Send a Gift screen with gifts priced in Stars' },
  { src: '/shots/phone-maps.webp', title: 'Maps that just work', alt: 'A location picked on an OpenStreetMap map' },
  { src: '/shots/phone-group.webp', title: 'Groups, polls and reactions', alt: 'A group chat with a poll and reactions' },
  { src: '/shots/phone-bots.webp', title: 'Bots and mini apps', alt: 'BotFather chat' },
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
