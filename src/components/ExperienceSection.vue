<template>
  <section aria-labelledby="work-experience">
    <ResumeSectionHeading
      id="work-experience"
      :overline="t('headings.experience.overline')"
      :title="t('headings.experience.title')"
    />
    <div class="timeline">
      <article
        v-for="(job, index) in experiences"
        :key="index"
        class="timeline-item"
      >
        <i
          class="timeline-marker"
          aria-hidden="true"
        />
        <header class="job-header">
          <div>
            <h3>
              <button
                class="job-toggle"
                type="button"
                :aria-expanded="expandedJobs.has(index)"
                :aria-controls="'job-details-' + index"
                :aria-label="rt(job.title) + ' · ' + companyName(job)"
                @click="toggleJob(index)"
              >
                {{ rt(job.title) }}
                <span
                  class="job-chevron"
                  aria-hidden="true"
                >{{ expandedJobs.has(index) ? '▾' : '▸' }}</span>
              </button>
            </h3><p class="company">
              {{ companyName(job) }}
            </p>
          </div><time>{{ rt(job.period) }}</time>
        </header>
        <ul
          :id="'job-details-' + index"
          :class="{ 'job-collapsed': !expandedJobs.has(index) }"
        >
          <li
            v-for="(text, achievementIndex) in job.achievements"
            :key="achievementIndex"
          >
            {{ rt(text) }}
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import ResumeSectionHeading from './ResumeSectionHeading.vue'

import { computed, ref } from 'vue'

const props = defineProps({ isAnonymous: Boolean })
const { t, tm, rt } = useI18n()
const experiences = computed(() => tm('experiences'))
const expandedJobs = ref(new Set([0]))

function toggleJob(index) {
  if (expandedJobs.value.has(index)) expandedJobs.value.delete(index)
  else expandedJobs.value.add(index)
}

function companyName(job) {
  return rt(props.isAnonymous && job.anonymousCompany ? job.anonymousCompany : job.company)
}
</script>

<style scoped>
.timeline{margin-left:7px}.timeline-item{position:relative;padding:0 0 34px 28px;border-left:2px solid var(--line);break-inside:avoid}.timeline-item:last-child{padding-bottom:0}.timeline-marker{position:absolute;left:-7px;top:7px;width:12px;height:12px;border:3px solid var(--paper);border-radius:50%;background:var(--accent);box-shadow:0 0 0 1px var(--accent)}.job-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}.job-header h3{margin:0;font-size:1.08rem;line-height:1.4}.company{margin:2px 0 0;color:var(--accent);font-weight:700}.job-header time{flex:0 0 auto;color:var(--muted);font-size:.86rem;font-weight:700;font-variant-numeric:tabular-nums}.timeline-item ul{margin:13px 0 0;padding-left:20px}.timeline-item li{margin:7px 0;padding-left:3px;color:#35423c}.timeline-item li::marker{color:var(--accent)}@media(max-width:520px){.job-header{display:block}.job-header time{display:block;margin-top:5px}.timeline-item{padding-left:22px}}@media print{.timeline-item{padding:0 0 4mm 5mm}.timeline-marker{left:-5px;top:5px;width:8px;height:8px;border-width:2px}.timeline-item ul{margin-top:2mm;padding-left:4mm}.timeline-item li{margin:1mm 0}.job-header h3{font-size:10pt}}.job-toggle { padding: 0; border: 0; background: transparent; color: inherit; text-align: start; font: inherit; cursor: pointer; }.job-chevron { margin-inline-start: 4px; color: var(--accent); }@media screen {
  .job-toggle { min-height: 44px; }
  .job-collapsed { display: none; }
}@media print {
  .timeline-item { break-inside: auto; }
  .job-header { break-after: avoid; }
  .job-chevron { display: none; }
  .timeline-item li { break-inside: avoid; }
}
</style>
