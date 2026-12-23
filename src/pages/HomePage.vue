<script setup>
import HeroSection from '../components/HeroSection.vue'
import ReleaseStrip from '../components/ReleaseStrip.vue'
import BenefitsSection from '../components/BenefitsSection.vue'
import MoreGallery from '../components/MoreGallery.vue'
import NewsStrip from '../components/NewsStrip.vue'
import DownloadSection from '../components/DownloadSection.vue'
import FaqSection from '../components/FaqSection.vue'
import ServerSection from '../components/ServerSection.vue'
import MultiserverSection from '../components/MultiserverSection.vue'
import SecuritySection from '../components/SecuritySection.vue'
import CompareSection from '../components/CompareSection.vue'
import CloudSection from '../components/CloudSection.vue'
import ContactSection from '../components/ContactSection.vue'
</script>

<template>
  <!-- For people first: the product, what they get, news, download. The
       operator-facing sections follow until they move to their own pages
       (/server, /faq, /compare). -->
  <HeroSection />
  <ReleaseStrip />
  <BenefitsSection />
  <MoreGallery />
  <NewsStrip />
  <DownloadSection />
  <FaqSection />
  <ServerSection />
  <MultiserverSection />
  <SecuritySection />
  <CompareSection />
  <CloudSection />
  <ContactSection />
</template>
