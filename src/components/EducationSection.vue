<template>
  <section aria-labelledby="education">
    <ResumeSectionHeading
      id="education"
      :overline="t('headings.education.overline')"
      :title="t('headings.education.title')"
    />
    <div class="info-card">
      <h3>{{ t('education.school') }}</h3><p>{{ t('education.department') }}</p><time>{{ t('education.period') }}</time>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import ResumeSectionHeading from './ResumeSectionHeading.vue'

const { t } = useI18n()
</script>

<style scoped>
.info-card h3{margin:0;font-size:1.08rem;line-height:1.4}
.info-card time{flex:0 0 auto;color:var(--muted);font-size:.86rem;font-weight:700;font-variant-numeric:tabular-nums}.info-card{padding:18px;border:1px solid var(--line);border-radius:10px;background:#fafbf9}.info-card p{margin:8px 0 0;color:var(--muted)}.info-card time{display:block;margin-top:8px}@media print{.info-card{padding:3mm;background:#fff}}
@media print { .info-card h3{font-size:10pt} }
</style>
