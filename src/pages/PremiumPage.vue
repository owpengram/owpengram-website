<script setup>
import { PREMIUM, LINKS } from '../data.js'
import IconSvg from '../components/IconSvg.vue'
import PhoneFrame from '../components/PhoneFrame.vue'
import SmartDownload from '../components/SmartDownload.vue'

const fmt = (n) => n.toLocaleString('en-US')

// Each plan with what it costs a month and roughly in dollars. The per-month
// line shows only where it is actually lower than the 1-month plan.
const monthly = PREMIUM.plans.find((p) => p.months === 1)?.stars
const plans = PREMIUM.plans.map((p) => {
  const perMonth = Math.round(p.stars / p.months)
  // To the nearest 5 cents: an estimate, not a quote.
  const usd = Math.round((p.stars * PREMIUM.starUsd) / 0.05) * 0.05
  return { ...p, perMonth: p.months > 1 && perMonth < monthly ? perMonth : null, usd: usd.toFixed(2) }
})
</script>

<template>
  <div class="premium-page">
    <section class="hero container">
      <div class="hero-copy">
        <h1>More of OwpenGram. Paid in Stars.</h1>
        <p class="lead">
          Premium adds your own AI, voice messages as text, bigger files and more room for
          everything. You pay with Stars, and you top up Stars right in the app. Pay with crypto
          today; card payments are planned. Everything else stays free for everyone.
        </p>
        <div class="cta">
          <a href="#plans" class="btn btn-primary btn-lg">See the plans</a>
          <a href="#free" class="link-arrow">What is free</a>
        </div>
      </div>
      <div class="hero-phones">
        <PhoneFrame src="/shots/phone-premium-bot.webp" alt="Premium Bot: buy Premium, gift Premium or a rare username, priced in Stars" eager />
        <PhoneFrame src="/shots/phone-stars.webp" video="/loops/stars.mp4" alt="Settings, then the Stars screen with the balance and a Buy More Stars button" eager />
      </div>
    </section>

    <section class="section section--rule">
      <div class="container">
        <div class="section-head">
          <h2>What Premium gives you</h2>
        </div>
        <ul class="perks">
          <li v-for="(p, i) in PREMIUM.perks" :key="p.title" class="card" v-reveal="i * 40">
            <span class="badge"><IconSvg :name="p.icon" /></span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section id="plans" class="section section--rule">
      <div class="container">
        <div class="section-head">
          <h2>Simple plans, in Stars</h2>
          <p>
            Prices on our public server. Stars there cost about a quarter of Telegram’s price,
            and the 6- and 12-month plans cost less per month.
          </p>
        </div>
        <ul class="plans">
          <li v-for="plan in plans" :key="plan.months" class="plan" :class="{ best: plan.best }">
            <span v-if="plan.best" class="best-tag">Best value</span>
            <strong class="plan-label">{{ plan.label }}</strong>
            <span class="plan-price"><span class="star" aria-hidden="true">★</span> {{ fmt(plan.stars) }}</span>
            <span class="plan-unit">Stars</span>
            <span class="plan-usd">≈ ${{ plan.usd }}</span>
            <span v-if="plan.perMonth" class="plan-month">about {{ fmt(plan.perMonth) }} Stars a month</span>
          </li>
        </ul>
        <p class="fine">
          Dollar amounts are approximate: what the Stars cost on our public server. Premium is paid
          with Stars you bought yourself. You can also give Premium to a friend from Premium Bot.
          <a :href="LINKS.tosPremium" target="_blank" rel="noopener">Premium Terms</a> ·
          <a :href="LINKS.tosStars" target="_blank" rel="noopener">Stars Terms</a>
        </p>
      </div>
    </section>

    <section class="section section--rule">
      <div class="container how">
        <div class="how-col" v-reveal>
          <span class="eyebrow">Step 1</span>
          <h2>Top up Stars with crypto</h2>
          <ol>
            <li v-for="(s, i) in PREMIUM.topUp" :key="i">{{ s }}</li>
          </ol>
          <p class="note">
            Each coin’s network has its own smallest payment, so the smallest Stars package you see
            depends on the coin. Crypto top-ups run on our public server; other servers choose their
            own way to pay.
          </p>
        </div>
        <div class="how-col" v-reveal="80">
          <span class="eyebrow">Step 2</span>
          <h2>Get Premium</h2>
          <ol>
            <li v-for="(s, i) in PREMIUM.subscribe" :key="i">{{ s }}</li>
          </ol>
          <p class="note">Stars also pay for gifts, rare @names and paid reactions.</p>
        </div>
      </div>
    </section>

    <section class="section section--rule">
      <div class="container">
        <div class="section-head">
          <h2>Free and Premium</h2>
          <p>The limits on our public server. A server you run yourself sets its own.</p>
        </div>
        <div class="table-wrap">
          <table class="limits">
            <thead>
              <tr><th scope="col"><span class="visually-hidden">Feature</span></th><th scope="col">Free</th><th scope="col">Premium</th></tr>
            </thead>
            <tbody>
              <tr v-for="row in PREMIUM.limits" :key="row.label">
                <th scope="row">{{ row.label }}</th>
                <td v-for="(v, k) in [row.free, row.premium]" :key="k">
                  <template v-if="v === true"><IconSvg name="check" class="yes" /><span class="visually-hidden">Yes</span></template>
                  <template v-else-if="v === false"><span class="no" aria-hidden="true">–</span><span class="visually-hidden">No</span></template>
                  <template v-else>{{ v }}</template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="free" class="section section--rule">
      <div class="container">
        <div class="section-head">
          <h2>Everything else is free</h2>
          <p>No ads, no trial that runs out. All of this costs nothing, on our server or yours.</p>
        </div>
        <ul class="free">
          <li v-for="f in PREMIUM.free" :key="f"><IconSvg name="check" /> {{ f }}</li>
        </ul>
      </div>
    </section>

    <section class="section section--rule closing">
      <div class="container">
        <h2>Get OwpenGram</h2>
        <SmartDownload />
        <p class="small">Already have it? Open <strong>Settings</strong> → <strong>Premium</strong>.</p>
        <p class="small self">
          Running your own server? You decide whether to sell Premium at all, and set its plans and
          prices in the admin panel. <RouterLink to="/server">Run your own server</RouterLink>
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 56px;
  align-items: center;
  padding-top: 150px;
  padding-bottom: 100px;
}

h1 {
  font-size: clamp(2.6rem, 5.6vw, 4.6rem);
  letter-spacing: -0.03em;
  line-height: 1.02;
}

h1 span { display: block; }

.lead {
  font-size: 1.15rem;
  line-height: 1.7;
  max-width: 34em;
}

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 28px;
  margin-top: 30px;
}

.hero-phones {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  max-width: 500px;
  justify-self: center;
  width: 100%;
}

.hero-phones > :nth-child(2) { transform: translateY(40px); }

.perks {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.perks h3 { font-size: 1.15rem; margin: 14px 0 8px; }
.perks p { margin: 0; font-size: 0.96rem; }

.badge {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent-icon);
}

.badge :deep(svg) { width: 21px; height: 21px; }

.plans {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  max-width: 980px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.plan {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 18px 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  text-align: center;
}

.plan.best {
  border-color: color-mix(in srgb, var(--accent) 60%, var(--line));
}

.best-tag {
  position: absolute;
  top: -12px;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--accent-strong);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.plan-label { color: var(--ink); font-size: 1rem; }

.plan-price {
  margin-top: 12px;
  color: var(--ink);
  font-size: 2.2rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1;
}

.star { color: #ffc93c; font-size: 0.8em; }

.plan-unit { color: var(--muted); font-size: 0.85rem; font-weight: 600; margin-top: 4px; }
.plan-usd { color: var(--ink); font-size: 0.95rem; font-weight: 600; margin-top: 12px; font-variant-numeric: tabular-nums; }
.plan-month { color: var(--body); font-size: 0.82rem; margin-top: 4px; }

.fine {
  max-width: 720px;
  margin: 28px auto 0;
  text-align: center;
  font-size: 0.9rem;
  color: var(--muted);
}

.how {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.how h2 { font-size: clamp(1.8rem, 3.4vw, 2.4rem); }

.how ol {
  display: grid;
  gap: 12px;
  margin: 0 0 18px;
  padding-left: 22px;
  font-size: 1.04rem;
}

.how li::marker { color: var(--accent-icon); font-weight: 800; }

.note { font-size: 0.92rem; color: var(--muted); }

.table-wrap {
  max-width: 820px;
  margin: 0 auto;
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

.limits {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.limits th,
.limits td {
  padding: 14px 20px;
  text-align: left;
  border-top: 1px solid var(--line);
}

.limits thead th {
  border-top: 0;
  background: var(--surface);
  color: var(--ink);
  font-size: 0.82rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.limits tbody th { color: var(--ink); font-weight: 600; }
.limits td { color: var(--body); white-space: nowrap; }
.limits td:last-child { color: var(--ink); font-weight: 600; }

.yes { width: 18px; height: 18px; color: #3ecf8e; }
.no { color: var(--muted); }

.free {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px 28px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.free li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  color: var(--ink);
  font-weight: 500;
}

.free :deep(svg) { width: 18px; height: 18px; flex: none; margin-top: 4px; color: #3ecf8e; }

.closing { text-align: center; }

.closing h2 {
  font-size: clamp(2rem, 4vw, 3rem);
  letter-spacing: -0.025em;
  margin-bottom: 28px;
}

.closing .small {
  max-width: 600px;
  margin: 24px auto 0;
  font-size: 0.92rem;
  color: var(--muted);
}

.closing .small strong { color: var(--body); }
.closing .self { margin-top: 10px; }

.closing .small a {
  color: var(--body);
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 3px;
}

@media (max-width: 980px) {
  .hero { grid-template-columns: 1fr; text-align: center; }
  .lead { margin-left: auto; margin-right: auto; }
  .cta { justify-content: center; }
  .perks { grid-template-columns: 1fr 1fr; }
  .plans { grid-template-columns: 1fr 1fr; }
  .free { grid-template-columns: 1fr 1fr; }
  .how { grid-template-columns: 1fr; }
}

@media (max-width: 600px) {
  .hero { padding-top: 112px; padding-bottom: 72px; }
  .hero-phones { max-width: 320px; gap: 14px; }
  .perks, .free { grid-template-columns: 1fr; }
  .plans { gap: 12px; }
  .plan { padding: 26px 10px 20px; }
  .plan-price { font-size: 1.7rem; }
  .limits th, .limits td { padding: 12px 12px; }
  .limits td { white-space: normal; }
}
</style>
