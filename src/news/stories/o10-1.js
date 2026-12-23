export default {
  slug: 'o10-1',
  title: 'O10.1: OwpenGram for Mac and iPhone',
  date: '2026-12-07',
  tag: 'Release',
  summary:
    'The first OwpenGram for Mac and the first OwpenGram for iPhone: Telegram, our public server and your own servers in one app.',
  cover: {
    image: '/news/o10-1-cover.jpg',
    alt: 'OwpenGram O10.1: now on iPhone',
  },
  body: [
    {
      type: 'lead',
      text: 'OwpenGram came to two new screens. The Mac app arrived with Desktop O10.1 on 2 December, and the iPhone app with Server O10.1 on 7 December.',
    },
    {
      type: 'features',
      items: [
        {
          title: 'OwpenGram for Mac',
          text: 'One app for both Apple Silicon and Intel Macs. It is not notarized yet, so the first time you open it, right-click the app and choose Open.',
        },
        {
          title: 'OwpenGram for iPhone',
          text: 'Telegram, our public server and your own servers in one app, each account tied to its server.',
        },
        {
          title: 'Add a server by its address',
          text: 'Type the address, and the app fetches the server’s name, icon and keys by itself.',
        },
        {
          title: 'Sign in with an email',
          text: 'On servers with email login you sign in with an email first, like on desktop and Android.',
        },
        {
          title: 'Linux fix',
          text: 'The desktop app no longer crashes or freezes at start in X11 sessions.',
        },
        {
          title: 'A better server',
          text: 'Accounts you are not looking at on Android get their calls and messages, and old sessions sign out by themselves after the time you choose.',
        },
      ],
    },
    {
      type: 'note',
      text: 'To install on iPhone, open OwpenGram.ipa in Sideloadly or AltStore and install it with your Apple ID.',
    },
    {
      type: 'small',
      text: 'OwpenGram is an independent open-source project and is not affiliated with Telegram.',
    },
  ],
}
