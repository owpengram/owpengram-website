export default {
  slug: 'o11-1',
  title: 'O11.1: smooth screen sharing, with sound',
  date: '2026-12-25',
  tag: 'Release',
  summary:
    'Screen sharing in calls is smooth now, and you can share your game or video sound, even with your mic off.',
  // Its own cover: a real screen-sharing call in the desktop app, so it never
  // repeats the O11 poster next to the O11 card or on this story's page.
  cover: {
    image: '/news/o11-1-cover.jpg',
    alt: 'A one-to-one call in OwpenGram for desktop, showing a racing game shared from the other person’s screen',
  },
  body: [
    {
      type: 'lead',
      text: 'OwpenGram Desktop O11.1 is out, with an update for the server. Show your screen in a call and it finally looks and sounds right.',
    },
    {
      type: 'features',
      items: [
        {
          title: 'Smooth screen sharing',
          text: 'About 20–25 frames per second on ordinary laptops instead of a few, also on laptops with two graphics cards.',
        },
        {
          title: 'A steady picture',
          text: 'Your screen goes at up to 1280×720 and keeps moving. On a slower computer it gets a bit smaller instead of freezing.',
        },
        {
          title: 'Share your sound',
          text: 'Turn on Share System Audio and the other person hears your game, video or music. On Windows it used to do nothing.',
        },
        {
          title: 'Sound with your mic off',
          text: 'Mute your mic and the shared sound keeps going, so you can stream a game without your room noise. It works even on a computer with no microphone.',
        },
      ],
    },
    {
      type: 'note',
      text: 'Smooth sharing works when both people use OwpenGram Desktop or OwpenGram for Android O11. Calls with older apps work as before.',
    },
    { type: 'downloads' },
    {
      type: 'links',
      items: [
        { label: 'Desktop release notes', href: 'https://github.com/owpengram/owpengram-desktop-client/releases/tag/O11.1' },
        { label: 'Server release notes', href: 'https://github.com/owpengram/owpengram-server/releases/tag/O11.1' },
      ],
    },
    {
      type: 'small',
      text: 'OwpenGram is an independent open-source project and is not affiliated with Telegram.',
    },
  ],
}
