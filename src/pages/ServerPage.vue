<script setup>
import { LINKS, SERVER_STEPS, SERVER_CONFIG, SERVER_REQUIREMENTS, SERVER_DOCS, SERVER_POINTS, SERVER_INSTALL } from '../data.js'
import IconSvg from '../components/IconSvg.vue'
import SetupDemo from '../components/SetupDemo.vue'
import MultiserverSection from '../components/MultiserverSection.vue'
import ServerCatalog from '../components/ServerCatalog.vue'
</script>

<template>
  <div class="server-page">
    <section class="hero container">
      <div class="hero-copy">
        <h1 class="h1-hero">Run your own server</h1>
        <p class="lead">
          A private messenger for your family, team or community, on hardware you own. One
          download runs everything: chats, media, groups, channels, bots and calls. Every OwpenGram
          app connects to it, and to ours and Telegram too.
        </p>
        <div class="cta">
          <RouterLink :aria-current="null" to="/download#server" class="btn btn-primary btn-lg"><IconSvg name="download" /> Download the server</RouterLink>
          <a :href="LINKS.server" target="_blank" rel="noopener" class="btn btn-ghost btn-lg"><IconSvg name="github" /> Source on GitHub</a>
        </div>
      </div>
      <div class="hero-term"><SetupDemo /></div>
    </section>

    <section class="section section--rule" id="steps">
      <div class="container">
        <div class="section-head section-head--start">
          <h2>Up and running in minutes</h2>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in SERVER_STEPS" :key="s.title" class="card">
            <span class="num">{{ i + 1 }}</span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </li>
        </ol>
        <details class="source">
          <summary>Or build it from source</summary>
          <div class="blocks">
            <div v-for="block in SERVER_INSTALL.blocks" :key="block.label" class="block">
              <span class="block-head"><IconSvg v-for="icon in block.icons" :key="icon" :name="icon" /> {{ block.label }}</span>
              <pre class="cmd"><code v-for="line in block.commands" :key="line">{{ line }}</code></pre>
            </div>
          </div>
        </details>
      </div>
    </section>

    <!-- Moved here from /get-started: this is for the person running the
         server, not for the people signing in to it. -->
    <section class="section section--rule" id="sign-in">
      <div class="container">
        <div class="section-head section-head--start">
          <h2>Before you invite people</h2>
          <p>
            A brand-new server is in test mode. It sends no sign-in code: every number works, and the
            code is always <code>12345</code> unless you set another one.
          </p>
        </div>
        <div class="card warn">
          <p>
            In test mode <strong>anyone</strong> can sign in to <strong>any</strong> number with the
            test code, and that includes your account and everyone else’s. Open the admin panel, go
            to <strong>Settings</strong> → <strong>Sign-in method</strong>, and choose
            <strong>Email</strong> (it needs a mail server) or <strong>Phone number</strong> with
            <strong>SMS gateway</strong>. The first-run setup asks the same at its
            <strong>Sign-in</strong> step. If you keep test mode for now, at least change the
            <strong>Test code</strong> and share it only with your people.
          </p>
        </div>
      </div>
    </section>

    <section class="section section--rule">
      <div class="container">
        <div class="section-head section-head--start">
          <h2>Everything in one program</h2>
        </div>
        <ul class="points">
          <li v-for="p in SERVER_POINTS" :key="p.title">
            <strong>{{ p.title }}</strong>
            <small>{{ p.text }}</small>
          </li>
        </ul>
      </div>
    </section>

    <section class="section section--rule" id="configure">
      <div class="container">
        <div class="section-head section-head--start">
          <h2>What you can set up</h2>
          <p>All from the admin panel in your browser, or the server’s settings file.</p>
        </div>
        <ul class="config">
          <li v-for="c in SERVER_CONFIG" :key="c.title">
            <h3>{{ c.title }}</h3>
            <p>{{ c.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <MultiserverSection />

    <section class="section section--rule" id="requirements">
      <div class="container req-layout">
        <div class="req-copy">
          <h2>Modest hardware</h2>
          <p>A server for a family or a small team does not need a data centre.</p>
        </div>
        <dl class="req">
          <div v-for="r in SERVER_REQUIREMENTS" :key="r.title">
            <dt>{{ r.title }}</dt>
            <dd>{{ r.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section section--rule" id="public-servers">
      <div class="container">
        <div class="section-head section-head--start">
          <h2>Or join a server that is already running</h2>
          <p>Servers anyone may join. Ours is built into every app.</p>
        </div>
        <ServerCatalog />
      </div>
    </section>

    <section class="section section--rule" id="docs">
      <div class="container docs">
        <div>
          <h2>Guides for operators</h2>
          <p>
            Every setting and every admin feature is written up in the server repository. Release
            archives for every version are on GitHub.
          </p>
          <div class="cta">
            <a :href="`${LINKS.server}/releases`" target="_blank" rel="noopener" class="btn btn-ghost"><IconSvg name="download" /> All releases</a>
            <RouterLink :aria-current="null" to="/download#server" class="link-arrow">Latest archives with checksums</RouterLink>
          </div>
        </div>
        <ul class="doc-list">
          <li v-for="d in SERVER_DOCS" :key="d.href">
            <a :href="d.href" target="_blank" rel="noopener"><IconSvg name="code" /> {{ d.label }}</a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: center;
  padding-top: 150px;
  padding-bottom: 100px;
}

.lead { font-size: 1.15rem; line-height: 1.7; }

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  margin-top: 28px;
}

.hero-term { min-width: 0; }

.steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.warn {
  max-width: 820px;
  height: auto;
  border-color: color-mix(in srgb, #ffb547 45%, var(--line));
}

.warn p { margin: 0; max-width: 36em; }
.warn strong, #sign-in strong { color: var(--ink); }

#sign-in code {
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: #07080b;
  color: var(--ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.86em;
}

.num {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  margin-bottom: 16px;
  border-radius: 50%;
  background: var(--grad);
  color: #fff;
  font-weight: 800;
}

.steps h3, .config h3 { font-size: 1.15rem; margin-bottom: 8px; }
.steps p, .config p { margin: 0; font-size: 0.96rem; }

.source {
  max-width: 900px;
  margin: 28px 0 0;
}

.source summary {
  cursor: pointer;
  color: var(--accent-bright);
  font-weight: 700;
}

.blocks {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin-top: 18px;
}

.block { min-width: 0; }

.block-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.block-head :deep(svg) { width: 15px; height: 15px; color: var(--accent-icon); }

.cmd {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 15px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line);
  background: #07080b;
  overflow-x: auto;
}

.cmd code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.8rem;
  color: var(--ink);
  white-space: pre;
}

.points {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--line);
}

.points li { padding: 26px; background: var(--surface); }

.points strong { display: block; margin-bottom: 4px; color: var(--ink); font-size: 1.02rem; }
.points small { display: block; font-size: 0.92rem; line-height: 1.55; color: var(--body); }

/* A plain two-column list under hairlines, not a wall of cards. */
.config {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0 48px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.config li {
  padding: 22px 0;
  border-top: 1px solid var(--line);
}

.req-layout {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 56px;
}

.req-copy h2 { font-size: clamp(2rem, 4vw, 3rem); }

.req {
  display: grid;
  gap: 0;
  margin: 0;
}

.req > div {
  padding: 18px 0;
  border-top: 1px solid var(--line);
}

.req > div:first-child { border-top: 0; padding-top: 0; }

.req dt { color: var(--ink); font-weight: 700; margin-bottom: 4px; }
.req dd { margin: 0; }

.docs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}

.docs h2 { font-size: clamp(2rem, 4vw, 3rem); }

.doc-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.doc-list a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--ink);
  font-weight: 600;
  font-size: 0.92rem;
  transition: border-color 0.15s ease;
}

@media (hover: hover) {
  .doc-list a:hover { border-color: var(--line-strong); }
}
.doc-list :deep(svg) { width: 16px; height: 16px; flex: none; color: var(--accent-icon); }

@media (max-width: 980px) {
  .hero, .req-layout, .docs { grid-template-columns: 1fr; gap: 40px; }
  .points { grid-template-columns: 1fr 1fr; }
}

/* Three steps stay in one row down to here, then stack: never two and an
   orphan. */
@media (max-width: 760px) {
  .steps { grid-template-columns: 1fr; }
}

@media (max-width: 640px) {
  .hero { padding-top: 112px; padding-bottom: 64px; }
  .config, .points, .blocks, .doc-list { grid-template-columns: 1fr; }
  .cta .btn { width: 100%; }
}
</style>
