<template>
  <section aria-labelledby="languages">
    <ResumeSectionHeading
      id="languages"
      :overline="t('headings.languages.overline')"
      :title="t('headings.languages.title')"
    />
    <dl class="language-list">
      <template
        v-for="language in languages"
        :key="rt(language.name)"
      >
        <dt>{{ rt(language.name) }}</dt><dd>{{ rt(language.level) }}</dd>
      </template>
    </dl>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import ResumeSectionHeading from './ResumeSectionHeading.vue'

import { computed } from 'vue'

const { t, tm, rt } = useI18n()
const languages = computed(() => tm('languages'))
</script>

<style scoped>
.language-list{display:grid;grid-template-columns:1fr auto;gap:7px 16px;margin:0}.language-list dt{font-weight:700}.language-list dd{margin:0;color:var(--muted);text-align:right}
</style>
