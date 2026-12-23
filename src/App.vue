<script setup>
import NavBar from './components/NavBar.vue'
import ScrollTopBtn from './components/ScrollTopBtn.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <NavBar />
  <!-- id is the skip link's target; it is the first thing a keyboard or
       screen-reader visitor reaches. -->
  <main id="main">
    <RouterView />
  </main>
  <ScrollTopBtn />
  <SiteFooter />
</template>
