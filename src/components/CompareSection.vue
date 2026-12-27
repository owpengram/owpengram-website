<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { COMPARE } from '../data.js'
import IconSvg from './IconSvg.vue'

// The swipe hint only when the table really is wider than its box.
const scroller = ref(null)
const scrolls = ref(false)
let ro = null
onMounted(() => {
  const check = () => (scrolls.value = scroller.value && scroller.value.scrollWidth > scroller.value.clientWidth + 1)
  check()
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(check)
    ro.observe(scroller.value)
  }
})
onUnmounted(() => ro?.disconnect())

const LABEL = { yes: 'Yes', no: 'No', partial: 'Partly' }
</script>

<template>
  <section class="section section--rule compare" id="compare">
    <div class="container">
      <div class="section-head section-head--quiet" v-reveal>
        <h2>Where OwpenGram actually fits</h2>
        <p>
          Four messengers side by side. Half a circle means it depends on the
          app or the paid edition.
        </p>
      </div>

      <!-- The table scrolls inside its own box on narrow screens with the
           first column pinned, rather than being restacked into cards: the
           whole point of a comparison is reading across a row. -->
      <div ref="scroller" class="scroller" v-reveal="60" tabindex="0" role="region" aria-label="Feature comparison">
        <table>
          <caption class="visually-hidden">
            OwpenGram compared with Telegram, Matrix with Element, and Rocket.Chat
          </caption>
          <thead>
            <tr>
              <th scope="col" class="rowhead"><span class="visually-hidden">Capability</span></th>
              <th
                v-for="(col, i) in COMPARE.columns"
                :key="col.name"
                scope="col"
                :class="{ own: i === 0 }"
              >
                <span class="brand">
                  <img :src="col.logo" alt="" width="28" height="28" />
                  {{ col.name }}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in COMPARE.rows" :key="row.label">
              <th scope="row" class="rowhead">
                {{ row.label }}
              </th>
              <td
                v-for="(value, i) in row.values"
                :key="i"
                :class="[value, { own: i === 0 }]"
              >
                <IconSvg v-if="value === 'yes'" name="check" />
                <span v-else-if="value === 'partial'" class="dot" aria-hidden="true"></span>
                <span v-else class="dash" aria-hidden="true">—</span>
                <span class="visually-hidden">{{ LABEL[value] }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-if="scrolls" class="hint" aria-hidden="true">Swipe the table to see every column →</p>

    </div>
  </section>
</template>

<style scoped>
.brand {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.brand img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.compare { scroll-margin-top: 80px; }

/* position: relative makes the scroller the containing block of the
   visually-hidden Yes/No/Partly spans in the cells. Without it they are
   positioned against the section instead, escape the scroller's clipping
   once the reveal transform is gone, and widen the whole page on phones. */
.scroller {
  position: relative;
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
}

th,
td {
  padding: 15px 16px;
  text-align: center;
  border-bottom: 1px solid var(--line);
}

tbody tr:last-child th,
tbody tr:last-child td {
  border-bottom: 0;
}

thead th {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--muted);
  letter-spacing: 0.02em;
  white-space: nowrap;
  background: #0c0e13;
}

thead th.own {
  color: var(--accent-icon);
}

/* Pinned so the row stays readable once the table scrolls sideways. */
.rowhead {
  position: sticky;
  left: 0;
  z-index: 1;
  min-width: 300px;
  max-width: 360px;
  text-align: left;
  font-weight: 600;
  color: var(--ink);
  background: var(--surface);
  line-height: 1.45;
}

thead .rowhead { background: #0c0e13; }

.rowhead small {
  display: block;
  margin-top: 5px;
  font-weight: 500;
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--muted);
}

/* The product's own column gets a tint for the length of the table, so the
   eye can follow it without re-reading the header. */
td.own,
thead th.own {
  background: color-mix(in srgb, var(--accent) 7%, transparent);
}

td :deep(svg) {
  width: 20px;
  height: 20px;
  margin: 0 auto;
  color: var(--accent-icon);
}

td.no { color: var(--muted); }

.dash { color: var(--muted); }

.dot {
  display: inline-block;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 2px solid var(--muted);
  background: linear-gradient(90deg, var(--muted) 50%, transparent 50%);
}

/* Only when the table actually has to be scrolled (see `scrolls`). */
.hint {
  margin: 10px 0 0;
  font-size: 0.8rem;
  color: var(--muted);
  text-align: center;
}

@media (max-width: 720px) {
  .rowhead { min-width: 220px; font-size: 0.88rem; }
  th, td { padding: 13px 12px; }
}

/* Phones: a narrow pinned column and compact cells, so OwpenGram and at
   least two others fit side by side and a row can be read across. */
@media (max-width: 600px) {
  table { font-size: 0.82rem; }
  .rowhead { min-width: 0; width: 128px; max-width: 128px; font-size: 0.8rem; line-height: 1.35; }
  th, td { padding: 11px 6px; }
  .rowhead { padding-left: 12px; }
  thead th { font-size: 0.72rem; white-space: normal; letter-spacing: 0; }
  .brand { gap: 6px; }
  .brand img { width: 22px; height: 22px; }
  td :deep(svg) { width: 18px; height: 18px; }
}
</style>
