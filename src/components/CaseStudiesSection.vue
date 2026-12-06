<template>
  <section
    class="case-section"
    aria-labelledby="actual-cases"
  >
    <ResumeSectionHeading
      id="actual-cases"
      :overline="t('caseStudies.overline')"
      :title="t('caseStudies.title')"
    />
    <div class="case-grid">
      <article
        v-for="(study, id) in cases"
        :key="id"
        class="case-item"
      >
        <details
          class="study-card screen-only"
        >
          <summary>{{ rt(study.title) }}</summary>
          <dl class="case-steps">
            <template
              v-for="(step, index) in study.steps"
              :key="step"
            >
              <dt>{{ rt((study.labels || stepLabels)[index]) }}</dt>
              <dd>{{ rt(step) }}</dd>
            </template>
          </dl>
          <div
            v-if="id === 'batch-update'"
            class="estimate"
          >
            <div class="estimate-heading">
              <label for="repo-count">{{ t('caseStudies.estimate.label') }}</label>
              <span>{{ savingsText }}</span>
            </div>
            <input
              id="repo-count"
              v-model.number="repoCount"
              type="range"
              min="1"
              max="100"
            >
            <output
              for="repo-count"
              aria-live="polite"
            >
              {{ t('caseStudies.estimate.result', { count: repoCount, manual: manualMinutes, batch: batchMinutes }) }}
            </output>
            <p>{{ t('caseStudies.estimate.description') }}</p>
          </div>
        </details>
        <div class="case-print">
          <h3>{{ rt(study.title) }}</h3>
          <p>{{ rt(study.printDetail || study.steps[study.steps.length - 1]) }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ResumeSectionHeading from './ResumeSectionHeading.vue'

const { locale, t, tm, rt } = useI18n()
const cases = computed(() => tm('caseStudies.items'))
const stepLabels = computed(() => tm('caseStudies.labels'))

const repoCount = ref(20)
const manualMinutes = computed(() => repoCount.value * 10)
const batchMinutes = computed(() => 15 + repoCount.value)
const savingsText = computed(() => {
  const savings = (manualMinutes.value - batchMinutes.value) / manualMinutes.value
  const percent = new Intl.NumberFormat(locale.value, {
    style: 'percent',
    maximumFractionDigits: 1
  }).format(Math.abs(savings))

  return t(savings < 0 ? 'caseStudies.estimate.extra' : 'caseStudies.estimate.saved', { percent })
})
</script>

<style scoped>
.estimate input { accent-color: var(--accent); }
.case-section { margin-top: 40px; padding-top: 24px; border-top: 1px solid var(--line); }
.case-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: 12px; }
.study-card { padding-inline: 12px; border: 1px solid var(--line); border-radius: 8px; overflow-wrap: anywhere; }
.study-card[open] { padding-bottom: 8px; }
.case-print { display: none; }
.study-card summary { color: var(--accent-dark); cursor: pointer; font-weight: 700; }
.study-card summary { min-height: 44px; padding-block: 10px; }
.study-card summary:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.case-steps { margin: 4px 0 8px 6px; padding-left: 14px; border-left: 2px solid var(--line); }
.case-steps dt { font-weight: 700; }
.case-steps dd { margin: 2px 0 12px; }
.estimate { display: grid; gap: 6px; padding: 12px; background: var(--accent-soft); border-radius: 6px; }
.estimate input { width: 100%; min-height: 32px; margin: 0; }
.estimate output { font-weight: 700; }
.estimate-heading { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; }
.estimate-heading span { color: var(--accent-dark); font-weight: 700; }
.estimate p { margin: 0; font-size: .87rem; }
@media (max-width: 800px) {
  .case-grid { grid-template-columns: 1fr; }
}
@media print {
  .study-card { display: none; }
  .case-section { margin-top: 5mm; padding-top: 4mm; }
  .case-grid { display: block; }
  .case-item { break-inside: avoid; }
  .case-print { display: block; margin-bottom: 2mm; }
  .case-print h3 { margin: 0; font-size: 10pt; break-after: avoid; }
  .case-print p { margin: 0; }
}
</style>
