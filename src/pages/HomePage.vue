<script setup>
import HeroSection from '../components/HeroSection.vue'
import ReleaseStrip from '../components/ReleaseStrip.vue'
import BenefitsSection from '../components/BenefitsSection.vue'
import MoreGallery from '../components/MoreGallery.vue'
import NewsStrip from '../components/NewsStrip.vue'
import DownloadSection from '../components/DownloadSection.vue'
import FaqSection from '../components/FaqSection.vue'
import ServerSection from '../components/ServerSection.vue'
import SecuritySection from '../components/SecuritySection.vue'
import CompareSection from '../components/CompareSection.vue'
import CloudSection from '../components/CloudSection.vue'
import ContactSection from '../components/ContactSection.vue'
</script>

<template>
  <!-- For people first: the product, what they get, news, download. Self-
       hosting is a teaser here; the whole story is on /server, the files on
       /download and Premium on /premium. -->
  <HeroSection />
  <ReleaseStrip />
  <BenefitsSection />
  <MoreGallery />
  <NewsStrip />
  <DownloadSection />
  <FaqSection />
  <ServerSection />
  <SecuritySection />
  <CompareSection />
  <CloudSection />
  <ContactSection />
</template>
