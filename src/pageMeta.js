// Title and description of every top-level page. Plain data on purpose: the
// router reads it for client-side navigation, and vite.config.js reads it in
// Node at build time to write each page's own HTML head (link previews and
// crawlers that do not run scripts). News stories have their own files.

export const PAGE_META = {
  '/': {
    title: 'OwpenGram: your messenger, your server, your rules',
    description:
      'OwpenGram is a free, open-source messenger for Windows, macOS, Linux, Android, iOS and the web. Use our public server or run your own. Not affiliated with Telegram.',
  },
  '/download': {
    title: 'Download OwpenGram for Windows, macOS, Linux, Android and iOS',
    description:
      'Every OwpenGram app and the server, with file sizes, SHA-256 checksums, system requirements and short install notes. Free and open source.',
  },
  '/get-started': {
    title: 'How to sign in on your phone | OwpenGram',
    description:
      'Install OwpenGram on Android or iOS, choose a server and sign up with just your email, step by step. Plus what to do if the code does not arrive or the app keeps connecting.',
  },
  '/premium': {
    title: 'OwpenGram Premium, paid in Stars | OwpenGram',
    description:
      'What OwpenGram Premium gives you, what stays free for everyone, and how to top up Stars with crypto right in the app. No bank card needed.',
  },
  '/server': {
    title: 'Run your own OwpenGram server | OwpenGram',
    description:
      'Run a private messenger server for your family, team or community in three steps: one download, PostgreSQL built in, no Docker. Plus the list of public servers.',
  },
  '/privacy': {
    title: 'Privacy | OwpenGram',
    description:
      'What owpengram.org collects (only with your consent: privacy-friendly analytics), what it asks other services for, how to change your choice, and when a message on our public server is ever reviewed.',
  },
  '/news': {
    title: 'News | OwpenGram',
    description: 'Releases and news from the OwpenGram project.',
  },
}
