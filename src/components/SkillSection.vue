<template>
  <section aria-labelledby="expertise">
    <ResumeSectionHeading
      id="expertise"
      :overline="t('headings.expertise.overline')"
      :title="t('headings.expertise.title')"
    />
    <div class="skill-groups">
      <div
        v-for="group in skillGroups"
        :key="rt(group.name)"
        class="skill-group"
      >
        <h3>{{ rt(group.name) }}</h3><div class="skill-list">
          <span
            v-for="skill in group.items"
            :key="rt(skill)"
          >{{ rt(skill) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import ResumeSectionHeading from './ResumeSectionHeading.vue'

import { computed } from 'vue'

const { t, tm, rt } = useI18n()
const skillGroups = computed(() => tm('skillGroups'))
</script>

<style scoped>
.skill-group h3{margin:0;font-size:1.08rem;line-height:1.4}
.skill-groups{display:grid;gap:18px}.skill-group h3{margin-bottom:8px}.skill-list{display:flex;flex-wrap:wrap;gap:7px}.skill-list span{padding:5px 10px;border:1px solid #cbd9d3;border-radius:999px;background:#f8faf9;color:#33463e;font-size:.82rem;font-weight:700}@media print{.skill-groups{gap:3mm}.skill-list{gap:1mm}.skill-list span{padding:.5mm 1.7mm;background:#fff;font-size:7.8pt}}
@media print { .skill-group h3{font-size:10pt} }
</style>
