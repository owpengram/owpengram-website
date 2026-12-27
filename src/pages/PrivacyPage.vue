<script setup>
import { LINKS } from '../data.js'
import { ANALYTICS } from '../config.js'
import { useConsent } from '../composables/useConsent.js'

const { choice, accept, decline } = useConsent()
const configured = !!ANALYTICS.token
</script>

<template>
  <article class="privacy container">
    <h1>Privacy on this website</h1>
    <p class="lead">
      This page is about owpengram.org itself. The apps and our public server have their own
      <a :href="LINKS.tos" target="_blank" rel="noopener">Terms of Service</a>.
    </p>

    <section class="choice card">
      <h2>Your choice</h2>
      <p v-if="choice === 'granted'">You allowed analytics. You can change that at any time.</p>
      <p v-else-if="choice === 'denied'">You declined analytics, so none are loaded.</p>
      <p v-else>You have not chosen yet, so no analytics are loaded.</p>
      <div class="actions">
        <button type="button" class="btn btn-ghost" :class="{ on: choice === 'denied' }" @click="decline">Decline analytics</button>
        <button type="button" class="btn btn-ghost" :class="{ on: choice === 'granted' }" @click="accept">Allow analytics</button>
      </div>
    </section>

    <h2>Analytics, only if you allow them</h2>
    <p>
      If you click Accept, the site loads Cloudflare Web Analytics. It counts page views and
      tells us which pages people come from and read, which browser and system they use, and
      which country they are in. It sets no cookies and does not follow you to other sites. We
      use it to see which pages help people and which ones need work. No ads, ever.
    </p>
    <p v-if="!configured" class="note">Right now analytics are not switched on at all, whatever you choose.</p>

    <h2>What your browser asks other services for</h2>
    <ul>
      <li>
        <strong>GitHub</strong> (api.github.com): the latest release, file sizes and checksums for the
        download buttons. Kept in your browser for an hour so it is not asked again.
      </li>
      <li>
        <strong>Our public server</strong> (me.owpengram.org, web.owpengram.org): the public numbers
        on the home page and whether the servers on <RouterLink to="/server">/server</RouterLink> are online.
        These are totals; nothing about you is sent.
      </li>
      <li>
        <strong>FormSubmit</strong> (formsubmit.co): only if you send the contact form, which passes your
        message and email address on to us.
      </li>
    </ul>
    <p>The fonts, images and videos all come from owpengram.org itself.</p>

    <h2>What is kept in your browser</h2>
    <ul>
      <li>Your analytics choice.</li>
      <li>The GitHub release details above, for an hour.</li>
      <li>The public numbers, until you close the tab.</li>
    </ul>

    <h2>Your messages on our public server</h2>
    <p>
      We do not read your private conversations. The content of a message is reviewed only when it
      is reported to us or when we investigate a breach of our
      <a :href="LINKS.tos" target="_blank" rel="noopener">Terms of Service</a>. Secret chats and
      one-to-one calls are end-to-end encrypted, and we cannot read or hear them.
    </p>

    <h2>Hosting</h2>
    <p>
      The site is static files served by Cloudflare. Like any web host, it handles your IP address
      to deliver the pages to you.
    </p>

    <h2>Questions</h2>
    <p>Write to <a :href="`mailto:${LINKS.contactEmail}`">{{ LINKS.contactEmail }}</a>.</p>
  </article>
</template>

<style scoped>
.privacy {
  max-width: 760px;
  padding-top: 150px;
  padding-bottom: 110px;
}

h1 {
  font-size: clamp(2.4rem, 6vw, 3.8rem);
  letter-spacing: -0.03em;
}

h2 {
  margin-top: 44px;
  font-size: 1.4rem;
}

.lead { font-size: 1.12rem; }

.choice {
  margin-top: 32px;
  height: auto;
}

.choice h2 { margin-top: 0; }

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn.on { border-color: var(--accent); }

ul {
  display: grid;
  gap: 10px;
  padding-left: 20px;
}

li strong { color: var(--ink); }

.note {
  padding: 12px 16px;
  border: 1px solid color-mix(in srgb, var(--accent) 35%, var(--line));
  background: var(--accent-soft);
  border-radius: 10px;
}

@media (max-width: 600px) {
  .privacy { padding-top: 112px; padding-bottom: 80px; }
}
</style>
