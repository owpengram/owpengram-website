export default {
  slug: 'o10',
  title: 'OwpenGram O10',
  date: '2026-12-01',
  tag: 'Release',
  summary:
    'Our public server moved to new, much faster hardware, and every app was updated on top of it: Linux packages, small O10.x updates and the latest Telegram apps underneath.',
  cover: {
    image: '/news/o10-cover.jpg',
    alt: 'OwpenGram O10 is out',
  },
  body: [
    {
      type: 'lead',
      text: 'We moved OwpenGram to a new, much more powerful server and updated every app on top of it.',
    },
    {
      type: 'features',
      items: [
        {
          title: 'A new home for the public server',
          text: 'Our public server moved to new, faster hardware. O10 apps connect to it directly.',
        },
        {
          title: 'Desktop on Linux',
          text: 'Built on Telegram Desktop 7.4.1, with a .deb package for Ubuntu and Debian and a .tar.gz for other Linux systems.',
        },
        {
          title: 'Smaller updates',
          text: 'Fixes can now ship as O10.1, O10.2 and so on, without waiting for the next big version.',
        },
        {
          title: 'Android',
          text: 'Built on Telegram for Android 13.2.1. Links to Telegram and to other servers open on the right account.',
        },
        {
          title: 'Edit photos in sent messages',
          text: 'Replace the photo or file of a message or a channel post while you edit it.',
        },
        {
          title: 'The right time on every server',
          text: 'Each server keeps its own clock, so message times and “last seen” stay right when you use several servers.',
        },
        {
          title: 'Web',
          text: 'Rebuilt on the latest Telegram Web K, with chat themes, the new spoilers and bot widgets.',
        },
      ],
    },
    {
      type: 'small',
      text: 'OwpenGram is an independent open-source project and is not affiliated with Telegram.',
    },
  ],
}
