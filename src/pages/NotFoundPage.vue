<template>
  <section class="section nf">
    <div class="container">
      <h1 class="h1-page">This page does not exist</h1>
      <p>It may have moved, or the link has a typo. Most people are looking for one of these:</p>
      <div class="cta">
        <RouterLink to="/download" class="btn btn-primary">Download</RouterLink>
        <RouterLink to="/get-started" class="btn btn-ghost">Get started</RouterLink>
        <RouterLink to="/" class="link-arrow">Home</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nf {
  min-height: 70vh;
  padding-top: 160px;
}

p { max-width: 36em; }

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  margin-top: 28px;
}
</style>
