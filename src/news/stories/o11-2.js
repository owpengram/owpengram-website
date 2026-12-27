export default {
  slug: 'o11-2',
  title: 'O11.2: desktop fixes for calls and links',
  date: '2026-12-26',
  tag: 'Release',
  summary:
    'Shared sound comes through clean, no more yellow frame around a shared screen, faster account switching and links that always open.',
  cover: {
    image: '/news/o11-2-cover.jpg',
    alt: 'O11.2: desktop fixes for clean shared sound, no yellow frame, faster account switching and links that always open',
  },
  body: [
    {
      type: 'lead',
      text: 'OwpenGram Desktop O11.2 is out. It polishes the screen sharing from O11.1 and fixes a few everyday annoyances.',
    },
    {
      type: 'features',
      items: [
        {
          title: 'No echo in shared sound',
          text: 'With Share System Audio on Windows 10 (version 2004 and newer), the call’s own sound is no longer sent back. The other person stops hearing their own voice in pieces, and your game or video sound comes through clean.',
        },
        {
          title: 'No yellow frame',
          text: 'Sharing your screen no longer puts the yellow Windows border around it on Windows 11, and on Windows 10 too when the graphics driver allows it.',
        },
        {
          title: 'Faster account switching',
          text: 'Switching between a Telegram and an OwpenGram account no longer waits for the chat background to load.',
        },
        {
          title: 'Links that always open',
          text: 'tg:// and owpg:// links work again on Windows after the app was moved or reinstalled somewhere else. An “Add server” link now opens Add Server even when the app starts with no accounts yet.',
        },
      ],
    },
    {
      type: 'note',
      text: 'O11.2 is a desktop update for Windows, macOS and Linux. The Android and iPhone apps stay on O11, and the server on O11.1.',
    },
    { type: 'downloads' },
    {
      type: 'links',
      items: [
        { label: 'Desktop release notes', href: 'https://github.com/owpengram/owpengram-desktop-client/releases/tag/O11.2' },
      ],
    },
    {
      type: 'small',
      text: 'OwpenGram is an independent open-source project and is not affiliated with Telegram.',
    },
  ],
}
