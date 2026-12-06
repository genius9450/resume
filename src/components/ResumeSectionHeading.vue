<template>
  <div class="section-heading">
    <span>{{ overline }}</span>
    <h2 :id="id">
      <RouterLink :to="{ path: route.path, query: route.query, hash: '#' + id }">
        {{ title }}
      </RouterLink>
    </h2>
  </div>
</template>

<script setup>
import { RouterLink, useRoute } from 'vue-router'

defineProps({
  id: { type: String, required: true },
  overline: { type: String, required: true },
  title: { type: String, required: true }
})

const route = useRoute()
</script>

<style scoped>
.section-heading>span{margin:0 0 3px;color:var(--warm);font-size:.72rem;font-weight:800;letter-spacing:.16em}.section-heading{margin-bottom:20px}.section-heading h2{margin:0;font-size:1.55rem;line-height:1.25;letter-spacing:-.02em}@media print{.section-heading{margin-bottom:3mm}.section-heading h2{font-size:14pt}}.section-heading h2 a { text-decoration: none; }.section-heading h2 a:hover { text-decoration: underline; text-underline-offset: 4px; }.section-heading h2 { scroll-margin-top: 18px; }
</style>
