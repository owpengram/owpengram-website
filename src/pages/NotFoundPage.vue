<template>
  <section class="section nf">
    <div class="container">
      <span class="eyebrow">404</span>
      <h1>This page does not exist.</h1>
      <p>It may have moved, or the link has a typo.</p>
      <div class="cta">
        <RouterLink to="/" class="btn btn-primary">Home</RouterLink>
        <RouterLink to="/news" class="link-arrow">News</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nf {
  min-height: 70vh;
  padding-top: 180px;
  text-align: center;
}

h1 {
  font-size: clamp(2.2rem, 6vw, 4rem);
  letter-spacing: -0.045em;
}

.cta {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  margin-top: 28px;
}
</style>
