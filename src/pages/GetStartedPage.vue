<script setup>
import { LINKS } from '../data.js'
import IconSvg from '../components/IconSvg.vue'
import PhoneFrame from '../components/PhoneFrame.vue'

// Button and screen names below are the ones the apps show (Android:
// IntroActivity, ServerSelectFragment, AddServerFragment, LoginActivity;
// iOS: OwpengramServerSelectController). Keep them in step with the apps.
//
// A shot without `src` is drawn as a placeholder that says which screen
// belongs there; swap in a real capture (public/shots/, 720 px wide) when one
// exists.
const SHOTS = {
  intro: { src: '/shots/login-android-intro.webp', alt: 'The first screen of the app, with the Start Messaging button' },
  picker: { src: '/shots/login-android-picker.webp', alt: 'Choose a server: OwpenGram and Telegram, both Online, each with a Join button, and Add a server below' },
  addServer: { src: '', alt: 'The New Server form with the address filled in', needs: 'The “New Server” form with an address filled in' },
  email: { src: '/shots/login-android-email.webp', alt: 'Choose a login email: the email field and the arrow button' },
  code: { src: '', alt: 'Check Your Email: the field for the code', needs: 'The “Check Your Email” screen, waiting for the code' },
}

const jumps = [
  { href: '#install', icon: 'download', label: 'Install' },
  { href: '#server', icon: 'server', label: 'Choose a server' },
  { href: '#sign-up', icon: 'mail', label: 'Sign up' },
  { href: '#accounts', icon: 'network', label: 'More accounts' },
  { href: '#problems', icon: 'help', label: 'Problems' },
]
</script>

<template>
  <div class="guide-page">
    <header class="head container">
      <div class="head-copy">
        <span class="eyebrow">Get started</span>
        <h1>Sign in on your phone, <span class="grad-text">step by step</span></h1>
        <p class="lead">
          Install the app, pick a server, type your email. That’s it: no phone number, no SIM card,
          nothing to set up. It takes about two minutes.
        </p>
        <nav class="jumps" aria-label="On this page">
          <a v-for="j in jumps" :key="j.href" :href="j.href"><IconSvg :name="j.icon" /> {{ j.label }}</a>
        </nav>
      </div>
      <div class="head-phone">
        <PhoneFrame v-bind="SHOTS.intro" eager />
      </div>
    </header>

    <!-- 1. Install -->
    <section id="install" class="section section--rule step">
      <div class="container">
        <div class="step-head">
          <span class="num">1</span>
          <div>
            <h2>Install the app</h2>
            <p>The app is free. Pick your phone below.</p>
          </div>
        </div>

        <div class="install">
          <article class="card os">
            <header class="os-head">
              <span class="badge"><IconSvg name="android" /></span>
              <div>
                <h3>Android</h3>
                <p class="req">Android 6.0 or newer.</p>
              </div>
            </header>
            <ol>
              <li>On your phone, open <RouterLink to="/download#android">owpengram.org/download</RouterLink> and download <strong>OwpenGram.apk</strong>.</li>
              <li>Open the downloaded file. If Android asks whether your browser may install apps, tap <strong>Settings</strong>, turn on <strong>Allow from this source</strong>, go back and tap <strong>Install</strong>.</li>
              <li>
                Have an older OwpenGram already? Install the new one right over it.
                <strong>Don’t uninstall the old app first</strong>: this way you stay signed in.
              </li>
            </ol>
            <RouterLink to="/download#android" class="btn btn-primary"><IconSvg name="download" /> Download for Android</RouterLink>
          </article>

          <article class="card os">
            <header class="os-head">
              <span class="badge"><IconSvg name="apple" /></span>
              <div>
                <h3>iOS</h3>
                <p class="req">iOS 15 or newer, and a Windows PC or a Mac for the first install.</p>
              </div>
            </header>
            <ol>
              <li>OwpenGram is not in the App Store yet. You install it from your computer, with your own Apple ID.</li>
              <li>On the computer, install <strong>Sideloadly</strong> or <strong>AltStore</strong>, connect your phone, and open <strong>OwpenGram.ipa</strong> in it.</li>
              <li>On the phone, turn on <strong>Developer Mode</strong> and trust your Apple ID. The download page lists where to find both.</li>
              <li>With a free Apple ID the app needs a fresh signature every 7 days. AltStore can do it for you.</li>
            </ol>
            <div class="os-actions">
              <RouterLink to="/download#ios" class="btn btn-ghost"><IconSvg name="download" /> Download for iOS</RouterLink>
              <a :href="LINKS.iosInstall" target="_blank" rel="noopener" class="link-arrow">Full iOS guide</a>
            </div>
          </article>
        </div>

        <p class="aside">
          <IconSvg name="globe" />
          <span>
            No computer for the iOS install? Open
            <a :href="LINKS.webApp" target="_blank" rel="noopener">web.owpengram.org</a>
            in your phone’s browser and sign in there in the meantime. Nothing to install.
          </span>
        </p>
      </div>
    </section>

    <!-- 2. Server -->
    <section id="server" class="section section--rule step">
      <div class="container step-grid">
        <div class="step-copy">
          <div class="step-head">
            <span class="num">2</span>
            <div>
              <h2>Choose a server</h2>
              <p>A server is where your account lives. Ours is free and open to everyone.</p>
            </div>
          </div>
          <ol class="big">
            <li>Open OwpenGram and tap <strong>Start Messaging</strong>.</li>
            <li>You see <strong>Choose a server</strong>. Tap <strong>Join</strong> next to <strong>OwpenGram</strong>: that is our public server.</li>
            <li>A green <strong>Online</strong> under a server means it is up and your phone can reach it.</li>
          </ol>

          <div class="card own">
            <h3><IconSvg name="server" /> Joining someone else’s server?</h3>
            <p>
              A family, a team or a community may run their own OwpenGram server. Ask its owner for the
              link or the address, then use one of these:
            </p>
            <ul>
              <li>
                <strong>With a link or QR code.</strong> Open the link the owner sent you, or scan their
                QR code, and tap <strong>Add to OwpenGram</strong>. The app opens with the server
                already filled in. Tap <strong>Save</strong>, then <strong>Join</strong> next to it.
              </li>
              <li>
                <strong>By address.</strong> On <strong>Choose a server</strong>, tap
                <strong>Add a server</strong> and type the address the owner gave you, for example
                <code>chat.example.com:2398</code>. The server’s name and picture fill in by themselves.
                Tap <strong>Save Server</strong> (on iOS, <strong>Done</strong>), then <strong>Join</strong>.
              </li>
            </ul>
            <p class="small">
              Running a server yourself? In your admin panel, <strong>Share</strong> gives you that link
              and QR code for your people. <strong>Connect</strong> opens the same
              <code>owpg://</code> link straight away, on the computer where the panel is open.
            </p>
          </div>
        </div>
        <div class="step-shots">
          <PhoneFrame v-bind="SHOTS.picker" />
          <figure v-if="!SHOTS.addServer.src" class="shot-todo" role="img" :aria-label="SHOTS.addServer.alt">
            <IconSvg name="phone" />
            <figcaption>Screenshot to come:<br />{{ SHOTS.addServer.needs }}</figcaption>
          </figure>
          <PhoneFrame v-else v-bind="SHOTS.addServer" />
        </div>
      </div>
    </section>

    <!-- 3. Sign up -->
    <section id="sign-up" class="section section--rule step">
      <div class="container step-grid">
        <div class="step-copy">
          <div class="step-head">
            <span class="num">3</span>
            <div>
              <h2>Sign up with your email</h2>
              <p>No phone number needed. Nobody can find you by your number, because you never give one.</p>
            </div>
          </div>
          <ol class="big">
            <li>On <strong>Choose a login email</strong>, type your email address and tap the <strong>arrow</strong>.</li>
            <li>Open your email. You get a short code. Type it on the <strong>Check Your Email</strong> screen.</li>
            <li>New here? Type your first name (the last name is optional) and tap the arrow. Done: your chats open.</li>
          </ol>
          <p class="note">
            Already have an account? The same steps sign you back in: same email, new code.
            Skip <strong>Log in with phone number instead</strong>: it is only for old accounts made
            before email sign-up existed.
          </p>
          <p class="note">
            Other servers choose their own way to sign in. If a server asks for something else, its
            owner can tell you what to use.
          </p>
        </div>
        <div class="step-shots">
          <PhoneFrame v-bind="SHOTS.email" />
          <figure v-if="!SHOTS.code.src" class="shot-todo" role="img" :aria-label="SHOTS.code.alt">
            <IconSvg name="mail" />
            <figcaption>Screenshot to come:<br />{{ SHOTS.code.needs }}</figcaption>
          </figure>
          <PhoneFrame v-else v-bind="SHOTS.code" />
        </div>
      </div>
    </section>

    <!-- More accounts -->
    <section id="accounts" class="section section--rule step">
      <div class="container narrow">
        <div class="section-head">
          <span class="eyebrow">One app, many accounts</span>
          <h2>Add more accounts and servers</h2>
          <p>
            Keep a personal account, a work account and your family’s server in the same app, and
            your Telegram account too. Switch between them in one tap.
          </p>
        </div>
        <div class="two">
          <div class="card mini">
            <h3><IconSvg name="android" /> Android</h3>
            <p>
              Go to <strong>Settings</strong> → <strong>Account</strong> → <strong>Add Account</strong>.
              Or press and hold your picture at the bottom right, then tap <strong>Add Account</strong>.
            </p>
          </div>
          <div class="card mini">
            <h3><IconSvg name="apple" /> iOS</h3>
            <p>Go to <strong>Settings</strong> and tap <strong>Add Account</strong>.</p>
          </div>
        </div>
        <p class="after">
          You land on <strong>Choose a server</strong> again. Pick a server and sign in, exactly as in steps 2 and 3.
        </p>
      </div>
    </section>

    <!-- Problems -->
    <section id="problems" class="section section--rule step">
      <div class="container narrow">
        <div class="section-head">
          <span class="eyebrow">Something wrong?</span>
          <h2>If it doesn’t work</h2>
        </div>
        <div class="problems">
          <article class="card prob">
            <h3><IconSvg name="mail" /> The code didn’t arrive</h3>
            <ul>
              <li>Give it a minute, then look in <strong>Spam</strong> or <strong>Junk</strong>, and in Promotions if you use Gmail.</li>
              <li>On our server the code comes from <strong>noreply@owpengram.org</strong>. Mark it as “not spam” so the next one lands in your inbox.</li>
              <li>Check the address for a typo. Go back, fix it and tap the arrow again.</li>
            </ul>
          </article>

          <article class="card prob">
            <h3><IconSvg name="network" /> It says “Connecting…” forever</h3>
            <ul>
              <li>Check that the internet works on your phone. Try switching between Wi-Fi and mobile data.</li>
              <li>Work, school and hotel Wi-Fi sometimes blocks messengers. Mobile data or another network usually helps.</li>
              <li>If you use a VPN, try with it off, or on if it was off.</li>
              <li>On <strong>Choose a server</strong>, the server should say <strong>Online</strong>. If it says <strong>Offline</strong>, it is down or the address is wrong: check it with the server’s owner.</li>
              <li>Make sure you have the newest app (see below).</li>
            </ul>
          </article>

          <article class="card prob warn">
            <h3><IconSvg name="download" /> Old app version: update before December 31</h3>
            <p>
              Is your app from before December 2026? Then it is too old: after
              <strong>December 31</strong>, old versions can no longer reach our server.
            </p>
            <ul>
              <li>To check: open <strong>Settings</strong> and scroll to the very bottom. On Android, a version of <strong>13.1</strong> or lower is too old.</li>
              <li>Download the new app from <RouterLink to="/download#android">owpengram.org/download</RouterLink> and install it over the old one. Don’t uninstall: you stay signed in, and your chats are all there.</li>
            </ul>
          </article>
        </div>

        <p class="help">
          Still stuck? Ask in our
          <a :href="LINKS.telegramChat" target="_blank" rel="noopener">community chat</a>
          or write to <a :href="`mailto:${LINKS.contactEmail}`">{{ LINKS.contactEmail }}</a>.
          See also the <RouterLink to="/#faq">FAQ</RouterLink>.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.guide-page {
  background: radial-gradient(60% 420px at 50% 0%, rgba(47, 116, 240, 0.14), transparent 70%);
}

/* ── head ─────────────────────────────────────────────────────────────── */
.head {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 56px;
  align-items: center;
  padding-top: 150px;
  padding-bottom: 96px;
}

h1 {
  font-size: clamp(2.5rem, 5.4vw, 4.4rem);
  letter-spacing: -0.055em;
  line-height: 1.04;
}

h1 span { display: block; }

.lead {
  font-size: 1.15rem;
  line-height: 1.7;
  max-width: 34em;
}

.head-phone {
  width: 100%;
  max-width: 270px;
  justify-self: center;
}

.jumps {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 30px;
}

.jumps a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--ink);
  font-size: 0.88rem;
  font-weight: 600;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.jumps a:hover { border-color: var(--line-strong); background: rgba(255, 255, 255, 0.04); }
.jumps :deep(svg) { width: 15px; height: 15px; color: var(--accent-icon); }

/* ── steps ────────────────────────────────────────────────────────────── */
.step { padding: 96px 0; }

.step-head {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  margin-bottom: 28px;
}

.step-head h2 {
  font-size: clamp(1.9rem, 3.6vw, 2.6rem);
  letter-spacing: -0.045em;
  margin: 0 0 8px;
}

.step-head p { margin: 0; font-size: 1.05rem; }

.num {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--grad);
  color: #fff;
  font-size: 1.3rem;
  font-weight: 800;
  box-shadow: 0 12px 30px -12px rgba(47, 116, 240, 0.8);
}

.step-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 56px;
  align-items: start;
}

.step-copy { min-width: 0; }

.step-shots {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  align-items: start;
  position: sticky;
  top: 100px;
}

.step-shots > :nth-child(2) { transform: translateY(36px); }

ol.big {
  display: grid;
  gap: 14px;
  margin: 0 0 28px;
  padding-left: 24px;
  font-size: 1.06rem;
  line-height: 1.6;
}

ol.big li::marker,
.os ol li::marker { color: var(--accent-icon); font-weight: 800; }

strong { color: var(--ink); }

code {
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: #07080b;
  color: var(--ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.86em;
  white-space: nowrap;
}

.note {
  font-size: 0.95rem;
  color: var(--muted);
}

.note strong { color: var(--body); }

/* ── install ──────────────────────────────────────────────────────────── */
.install {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.os {
  display: flex;
  flex-direction: column;
  padding: 28px;
  min-width: 0;
}

.os-head {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  margin-bottom: 16px;
}

.os-head h3 { margin: 0 0 4px; font-size: 1.4rem; }

.req { margin: 0; font-size: 0.9rem; color: var(--muted); }

.badge {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent-icon);
}

.badge :deep(svg) { width: 22px; height: 22px; }

.os ol {
  display: grid;
  gap: 10px;
  margin: 0 0 24px;
  padding-left: 22px;
  font-size: 0.98rem;
  line-height: 1.6;
}

.os > .btn,
.os-actions { margin-top: auto; }

.os > .btn { align-self: flex-start; }

.os-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 24px;
}

.aside {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  max-width: 760px;
  margin: 28px auto 0;
  font-size: 0.95rem;
}

.aside :deep(svg) { width: 18px; height: 18px; flex: none; margin-top: 3px; color: var(--accent-icon); }

/* ── own server ───────────────────────────────────────────────────────── */
.own { padding: 24px 26px; }

.own h3,
.mini h3,
.prob h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.15rem;
  margin: 0 0 12px;
}

.own h3 :deep(svg),
.mini h3 :deep(svg),
.prob h3 :deep(svg) { width: 20px; height: 20px; flex: none; color: var(--accent-icon); }

.own ul,
.prob ul {
  display: grid;
  gap: 10px;
  margin: 0 0 14px;
  padding-left: 20px;
  font-size: 0.97rem;
  line-height: 1.6;
}

.own .small { margin: 0; font-size: 0.9rem; color: var(--muted); }
.own .small strong { color: var(--body); }

/* A screen we have no capture of yet: same shape as a phone, says what goes there. */
.shot-todo {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin: 0;
  aspect-ratio: 720 / 1600;
  padding: 18px;
  border: 2px dashed var(--line-strong);
  border-radius: 15% / 6.8%;
  background: var(--surface);
  color: var(--muted);
  text-align: center;
  font-size: 0.82rem;
  line-height: 1.5;
}

.shot-todo :deep(svg) { width: 28px; height: 28px; color: var(--accent-icon); }

/* ── accounts & problems ──────────────────────────────────────────────── */
.narrow { max-width: 980px; }

.step .section-head { margin-bottom: 40px; }

.two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.mini { padding: 24px 26px; }
.mini p { margin: 0; }

.after {
  margin: 24px auto 0;
  text-align: center;
}

.problems {
  display: grid;
  gap: 18px;
}

.prob { padding: 26px 28px; }
.prob ul { margin: 0; }
.prob p { margin: 0 0 12px; }

.prob.warn {
  border-color: color-mix(in srgb, #ffb547 45%, var(--line));
  box-shadow: 0 30px 80px -60px rgba(255, 181, 71, 0.6);
}

.prob.warn h3 :deep(svg) { color: #ffb547; }

.help {
  margin: 36px auto 0;
  text-align: center;
}

/* ── responsive ───────────────────────────────────────────────────────── */
@media (max-width: 980px) {
  .head { grid-template-columns: 1fr; text-align: center; gap: 44px; }
  .lead { margin-left: auto; margin-right: auto; }
  .jumps { justify-content: center; }
  .head-phone { max-width: 230px; }
  .step-grid { grid-template-columns: 1fr; gap: 40px; }
  .step-shots { position: static; max-width: 460px; width: 100%; justify-self: center; }
  .install { grid-template-columns: 1fr; }
}

@media (max-width: 600px) {
  .head { padding-top: 112px; padding-bottom: 64px; }
  .step { padding: 64px 0; }
  .num { width: 40px; height: 40px; font-size: 1.1rem; }
  .step-head { gap: 14px; }
  .os, .own, .mini, .prob { padding: 22px 20px; }
  .two { grid-template-columns: 1fr; }
  .step-shots { gap: 12px; }
  .step-shots > :nth-child(2) { transform: translateY(24px); }
}
</style>
