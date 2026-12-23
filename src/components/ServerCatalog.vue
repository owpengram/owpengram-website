<script setup>
import { ref, onMounted } from 'vue'
import catalog from '../servers.json'
import { SERVER_STATUS_TIMEOUT_MS } from '../config.js'
import { fetchJson } from '../composables/fetchJson.js'
import { LINKS } from '../data.js'
import IconSvg from './IconSvg.vue'

const servers = catalog.servers

// id -> 'online'. A server that does not answer gets no dot at all rather
// than a red one: from a browser we cannot tell "down" from "blocked".
const status = ref({})

onMounted(() => {
  for (const s of servers) {
    if (!s.statusUrl || !s.statusUrl.startsWith('https://')) continue
    fetchJson(s.statusUrl, SERVER_STATUS_TIMEOUT_MS).then((data) => {
      if (data && typeof data === 'object') status.value = { ...status.value, [s.id]: 'online' }
    })
  }
})

const addUrl =
  `${LINKS.server}/issues/new?` +
  new URLSearchParams({
    title: 'Add my server to owpengram.org',
    body: [
      'Name:',
      'Address (host:port):',
      'Web client URL (optional):',
      'Region:',
      'Who can sign up (email / phone / invite only):',
      'One or two sentences about it:',
      'Contact:',
    ].join('\n'),
  }).toString()
</script>

<template>
  <div class="catalog">
    <ul class="list">
      <li v-for="s in servers" :key="s.id" class="card srv">
        <div class="srv-head">
          <img v-if="s.official" src="/logo.png" alt="" width="40" height="40" class="srv-icon" />
          <span v-else class="srv-icon srv-icon--letter" aria-hidden="true">{{ s.name.slice(0, 1) }}</span>
          <div class="srv-title">
            <h3>
              {{ s.name }}
              <span v-if="s.official" class="tag">Ours</span>
            </h3>
            <p class="addr"><code>{{ s.address }}</code></p>
          </div>
          <span v-if="status[s.id] === 'online'" class="online"><i aria-hidden="true"></i> Online</span>
        </div>
        <p class="desc">{{ s.description }}</p>
        <dl class="facts">
          <div><dt>Region</dt><dd>{{ s.region }}</dd></div>
          <div v-if="s.signup"><dt>Sign up with</dt><dd>{{ s.signup }}</dd></div>
        </dl>
        <div class="srv-actions">
          <a v-if="s.web" :href="s.web" target="_blank" rel="noopener" class="btn btn-ghost"><IconSvg name="globe" /> Open in the browser</a>
        </div>
      </li>

      <li class="card srv add">
        <span class="add-icon" aria-hidden="true">+</span>
        <h3>Add your server</h3>
        <p class="desc">Run a server that anyone may join? Tell us about it and we will list it here.</p>
        <a :href="addUrl" target="_blank" rel="noopener" class="link-arrow">Suggest it on GitHub</a>
      </li>
    </ul>
    <p class="hint">
      In the apps, a server that is not built in is added by its address: on the server screen
      choose Add a server and type it in.
    </p>
  </div>
</template>

<style scoped>
.list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.srv {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.srv-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.srv-icon {
  width: 40px;
  height: 40px;
  flex: none;
  border-radius: 50%;
}

.srv-icon--letter {
  display: grid;
  place-items: center;
  background: var(--accent-soft);
  color: var(--accent-icon);
  font-weight: 800;
}

.srv-title { min-width: 0; flex: 1; }

.srv-title h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 1.15rem;
}

.tag {
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-icon);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.addr { margin: 2px 0 0; font-size: 0.82rem; color: var(--muted); }
.addr code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }

.online {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #3ecf8e;
  white-space: nowrap;
}

.online i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3ecf8e;
  box-shadow: 0 0 0 4px rgba(62, 207, 142, 0.15);
}

.desc { font-size: 0.95rem; }

.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  margin: 0 0 18px;
  font-size: 0.88rem;
}

.facts dt { color: var(--muted); font-size: 0.74rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
.facts dd { margin: 2px 0 0; color: var(--ink); }

.srv-actions { margin-top: auto; }

.add {
  align-items: flex-start;
  border-style: dashed;
  background: transparent;
}

.add-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-bottom: 14px;
  border-radius: 50%;
  border: 1px dashed var(--line-strong);
  color: var(--accent-icon);
  font-size: 1.4rem;
  font-weight: 600;
}

.add h3 { font-size: 1.15rem; }

.hint {
  margin: 22px 0 0;
  font-size: 0.9rem;
  color: var(--muted);
  text-align: center;
}

@media (max-width: 760px) {
  .list { grid-template-columns: 1fr; }
}
</style>
