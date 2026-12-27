export default {
  slug: 'o11',
  title: 'OwpenGram O11',
  date: '2026-12-24',
  tag: 'Release',
  summary:
    'A free update for every app and the server: Stars for crypto, Premium paid in Stars, rare @names, a news feed, your own AI, no phone number needed, and more. On every screen.',
  cover: {
    image: '/news/o11-poster.jpg',
    video: '/news/o11.mp4',
    alt: 'OwpenGram O11: big update, free for everyone',
  },
  body: [
    {
      type: 'lead',
      text: 'Your messenger. Your server. Your rules. OwpenGram O11 is out: a free update for every app and for the server.',
    },
    { type: 'h2', text: 'What’s new' },
    {
      type: 'features',
      items: [
        {
          title: 'Buy Stars with crypto',
          paid: 'Paid',
          text: 'Top up Stars with crypto in a minute, right in the app, on our public server. Stars pay for Premium, gifts, rare @names and more.',
        },
        {
          title: 'Premium, paid in Stars',
          paid: 'Paid',
          text: 'Premium is paid with Stars, so no bank card is needed. You get bigger uploads, more folders and pins, Premium emoji and the rest of the Premium list.',
        },
        {
          title: 'Grab a rare @name',
          paid: 'Stars',
          text: 'Short, memorable usernames are collectibles now. Find a free one with Premium Bot and make it yours for Stars.',
        },
        {
          title: 'News picked for you',
          text: 'A For You feed of posts from public channels, picked by what you read. Like a post or say you’re not interested, and the feed learns.',
        },
        {
          title: 'Your own AI, and voice messages turn into text',
          paid: 'Premium',
          text: 'Rewrite a message in another tone, fix it or translate it, and read voice messages instead of playing them. The AI runs on the server’s own hardware. Premium on our public server.',
        },
        {
          title: 'No phone number needed',
          text: 'Sign up with just an email. You get an anonymous +0 number that can never be a real phone, so nobody finds you by yours.',
        },
        {
          title: 'New stickers, emoji and GIFs',
          text: 'Fresh sticker sets, custom emoji and GIFs, and a sticker panel you can search by mood.',
        },
        {
          title: 'Send a gift',
          paid: 'Stars',
          text: 'Make someone’s day with a gift for Stars. They can keep it on their profile or turn it into Stars.',
        },
        {
          title: 'Maps that just work',
          text: 'Share a place and find what’s nearby, on OpenStreetMap maps in every app.',
        },
        {
          title: 'Bots and mini apps',
          text: 'Bots work like they do on Telegram, with mini apps, games and payments in Stars. Make your own with BotFather.',
        },
        {
          title: 'New wallpapers and themes',
          text: 'OwpenGram’s own wallpapers and chat themes, and a theme or a wallpaper of your own for any chat.',
        },
        {
          title: 'All the new Telegram features',
          text: 'Every app is built on the latest Telegram apps: Telegram Desktop 7.5, Telegram for Android 13.4 and Telegram for iOS 13.5, with their new features and fixes.',
        },
      ],
    },
    { type: 'h2', text: 'On every screen' },
    {
      type: 'platforms',
      items: [
        { icon: 'windows', label: 'Windows', text: 'A new one-click installer. No admin rights needed.' },
        { icon: 'apple', label: 'macOS', text: 'One app for Apple Silicon and Intel. It now updates itself.' },
        { icon: 'linux', label: 'Linux', text: '.deb for Ubuntu and Debian, and new: .rpm for Fedora and RHEL.' },
        { icon: 'android', label: 'Android', text: 'Android 6.0 or newer.' },
        { icon: 'phone', label: 'iOS', text: 'iOS 15 or newer. Install the IPA with Sideloadly or AltStore.' },
        { icon: 'globe', label: 'Web', text: 'Nothing to install: web.owpengram.org.' },
        { icon: 'server', label: 'Your own server', text: 'One download, runs at home. Updates from the admin panel.' },
      ],
    },
    { type: 'downloads' },
    {
      type: 'note',
      text: 'Already using OwpenGram? Your O10 apps keep working. Update whenever you like.',
    },
    {
      type: 'p',
      text: 'Running your own server? Crypto top-ups need a payment provider that you set up in the admin panel, and the AI tools need a model on your own hardware. You decide what is on.',
    },
    {
      type: 'links',
      items: [
        { label: 'Server release notes', href: 'https://github.com/owpengram/owpengram-server/releases/tag/O11' },
        { label: 'Desktop release notes', href: 'https://github.com/owpengram/owpengram-desktop-client/releases/tag/O11' },
        { label: 'Android release notes', href: 'https://github.com/owpengram/owpengram-android-client/releases/tag/O11' },
        { label: 'iOS release notes', href: 'https://github.com/owpengram/owpengram-ios/releases/tag/O11' },
      ],
    },
    {
      type: 'small',
      text: 'OwpenGram is an independent open-source project and is not affiliated with Telegram. The characters in the video come from our own sticker packs, and all names in it are made up.',
    },
  ],
}
