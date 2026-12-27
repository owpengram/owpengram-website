<script setup>
import { LINKS, SITE } from '../data.js'
import IconSvg from './IconSvg.vue'
import { useConsent } from '../composables/useConsent.js'

const { reopen } = useConsent()

const year = new Date().getFullYear()
</script>

<template>
  <footer class="foot panel">
    <div class="container foot-inner">
      <div class="brand-col">
        <span class="f-logo">
          <img src="/logo.png" alt="" width="28" height="28" />
          <strong>{{ SITE.name }}</strong>
        </span>
        <p class="pitch">{{ SITE.tagline }}</p>
        <p class="pitch small">
          Free and open source, on our server or yours. Built and maintained in
          the open.
        </p>
        <!-- The same accounts as round icon buttons, where people look for them. -->
        <div class="socials">
          <a :href="LINKS.telegramChannel" target="_blank" rel="noopener" aria-label="Telegram" title="Telegram"><IconSvg name="telegram-fill" /></a>
          <a :href="LINKS.x" target="_blank" rel="noopener" aria-label="X" title="X"><IconSvg name="x" /></a>
          <a :href="LINKS.tiktok" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><IconSvg name="tiktok" /></a>
          <a :href="LINKS.youtube" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"><IconSvg name="youtube" /></a>
          <a :href="LINKS.org" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><IconSvg name="github" /></a>
        </div>
      </div>

      <div class="foot-cols">
        <div class="fcol">
          <h4>Download</h4>
          <RouterLink to="/download"><IconSvg name="download" /> All downloads</RouterLink>
          <RouterLink :aria-current="null" to="/download#windows">
            <IconSvg name="desktop" /> Windows, macOS &amp; Linux
          </RouterLink>
          <RouterLink :aria-current="null" to="/download#android">
            <IconSvg name="phone" /> Android &amp; iOS
          </RouterLink>
          <a :href="LINKS.webApp" target="_blank" rel="noopener">
            <IconSvg name="globe" /> Web
          </a>
          <RouterLink :aria-current="null" to="/download#server">
            <IconSvg name="server" /> Server
          </RouterLink>
        </div>

        <!-- Router links, so they work from /news as well as from the home page. -->
        <div class="fcol">
          <h4>Learn</h4>
          <RouterLink :aria-current="null" to="/#features"><IconSvg name="check" /> Features</RouterLink>
          <RouterLink to="/get-started"><IconSvg name="phone" /> How to sign in</RouterLink>
          <RouterLink to="/premium"><IconSvg name="spark" /> Premium</RouterLink>
          <RouterLink to="/news"><IconSvg name="channel" /> News</RouterLink>
          <RouterLink to="/server"><IconSvg name="server" /> Self-host</RouterLink>
          <RouterLink :aria-current="null" to="/server#public-servers"><IconSvg name="network" /> Public servers</RouterLink>
          <RouterLink :aria-current="null" to="/#security"><IconSvg name="shield" /> Security &amp; privacy</RouterLink>
          <RouterLink :aria-current="null" to="/#compare"><IconSvg name="compare" /> How it compares</RouterLink>
          <RouterLink :aria-current="null" to="/#faq"><IconSvg name="help" /> FAQ</RouterLink>
        </div>

        <div class="fcol">
          <h4>Community</h4>
          <a :href="LINKS.telegramChannel" target="_blank" rel="noopener">
            <IconSvg name="telegram-fill" /> Telegram
          </a>
          <a :href="LINKS.x" target="_blank" rel="noopener">
            <IconSvg name="x" /> X
          </a>
          <a :href="LINKS.tiktok" target="_blank" rel="noopener">
            <IconSvg name="tiktok" /> TikTok
          </a>
          <a :href="LINKS.youtube" target="_blank" rel="noopener">
            <IconSvg name="youtube" /> YouTube
          </a>
          <a :href="LINKS.org" target="_blank" rel="noopener">
            <IconSvg name="github" /> GitHub
          </a>
          <!-- The server repo, not the site repo: the site is not published,
               and issues are currently disabled on both client repos. -->
          <a :href="`${LINKS.server}/issues`" target="_blank" rel="noopener">
            <IconSvg name="bug" /> Report a bug
          </a>
        </div>

        <div class="fcol">
          <h4>Work with us</h4>
          <RouterLink :aria-current="null" to="/#cloud"><IconSvg name="server" /> OwpenGram Cloud</RouterLink>
          <a :href="`mailto:${LINKS.contactEmail}`" :title="LINKS.contactEmail">
            <IconSvg name="mail" /> Email
          </a>
        </div>
      </div>
    </div>

    <div class="container bottom">
      <span>© {{ year }} {{ SITE.name }} · {{ SITE.domain }}</span>
      <nav class="legal" aria-label="Legal">
        <a :href="LINKS.tos" target="_blank" rel="noopener">Terms of Service</a>
        <a :href="LINKS.tosStars" target="_blank" rel="noopener">Stars Terms</a>
        <a :href="LINKS.tosPremium" target="_blank" rel="noopener">Premium Terms</a>
        <RouterLink to="/privacy">Privacy</RouterLink>
        <button type="button" class="cookie-link" @click="reopen">Cookie settings</button>
      </nav>
      <span class="licences">Server Apache-2.0 · Clients GPL</span>
    </div>

    <!-- Says the quiet part out loud. The clients are forks of Telegram's open
         source apps, which makes this the honest and the safe thing to print. -->
    <div class="container disclaimer">
      <p>
        OwpenGram is an independent project and is not affiliated with,
        endorsed by, or connected to Telegram Messenger Inc. The clients are
        forks of Telegram's open-source apps; “Telegram” is a trademark of its
        respective owner.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.foot {
  padding: 64px 0 24px;
  border-top: 1px solid var(--panel-line);
}

.foot-inner {
  display: grid;
  grid-template-columns: minmax(200px, 0.85fr) 2.6fr;
  gap: 48px;
  align-items: start;
}

.f-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.f-logo img { width: 28px; height: 28px; }

.f-logo strong {
  color: var(--panel-ink);
  font-size: 1.05rem;
}

.pitch {
  margin: 14px 0 0;
  color: var(--panel-body);
  font-size: 0.92rem;
  line-height: 1.6;
  max-width: 34ch;
}

.socials {
  display: flex;
  gap: 10px;
  margin-top: 18px;
}

.socials a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--panel-line);
  background: var(--panel-field);
  color: var(--panel-body);
  transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
}

@media (hover: hover) {
  .socials a:hover {
    color: var(--panel-accent);
    border-color: var(--panel-accent);
    background: var(--panel-field-hover);
  }
}

.socials :deep(svg) {
  width: 17px;
  height: 17px;
}

.pitch.small {
  margin-top: 8px;
  font-size: 0.84rem;
  color: var(--panel-muted);
}

.foot-cols {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
}

.fcol h4 {
  color: var(--panel-ink);
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin: 0 0 12px;
  opacity: 0.55;
}

.fcol a {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--panel-body);
  padding: 6px 0;
  font-size: 0.88rem;
  font-weight: 500;
  line-height: 1.4;
  transition: color 0.15s ease;
}

/* Safety net. Every entry carries an icon today; without one, its label would
   start 24px left of its neighbours and the column would read as crooked. */
.fcol a:not(:has(svg)) {
  padding-left: 24px;
}

@media (hover: hover) {
  .fcol a:hover {
    color: var(--panel-accent);
  }
}

.fcol :deep(svg) {
  width: 16px;
  height: 16px;
  flex: none;
}

.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 44px;
  padding-top: 20px;
  border-top: 1px solid var(--panel-line);
  font-size: 0.82rem;
  color: var(--panel-body);
}

.licences { opacity: 0.8; }

.legal {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
}

.legal a {
  color: var(--panel-body);
  transition: color 0.15s ease;
}

.cookie-link {
  padding: 0;
  border: 0;
  background: none;
  color: var(--panel-body);
  font: inherit;
  cursor: pointer;
  transition: color 0.15s ease;
}

@media (hover: hover) {
  .cookie-link:hover { color: var(--panel-accent); }
}

@media (hover: hover) {
  .legal a:hover {
    color: var(--panel-accent);
  }
}

.disclaimer p {
  margin: 14px 0 0;
  font-size: 0.76rem;
  line-height: 1.65;
  color: var(--panel-muted);
  max-width: 90ch;
}

@media (max-width: 1000px) {
  .foot-inner { grid-template-columns: 1fr; gap: 36px; }
}

@media (max-width: 760px) {
  .foot-cols { grid-template-columns: 1fr 1fr; gap: 24px 20px; }
}

@media (max-width: 420px) {
  .foot-cols { grid-template-columns: 1fr; }
  .foot { padding: 44px 0 20px; }
}
</style>
