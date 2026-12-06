<template>
  <main class="resume-content">
    <div class="content-grid">
      <ExperienceSection :is-anonymous="isAnonymous" />
      <aside class="sidebar">
        <SkillSection />
        <EducationSection />
        <LanguageSection />
      </aside>
    </div>
    <CaseStudiesSection />
  </main>
</template>

<script setup>
import ExperienceSection from './ExperienceSection.vue'
import SkillSection from './SkillSection.vue'
import EducationSection from './EducationSection.vue'
import LanguageSection from './LanguageSection.vue'
import CaseStudiesSection from './CaseStudiesSection.vue'

defineProps({ isAnonymous: Boolean })
</script>

<style scoped>
.resume-content{padding:42px 56px 56px}.content-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(280px,.75fr);gap:52px;padding-top:24px}.sidebar{display:grid;align-content:start;gap:36px}.sidebar section{break-inside:avoid}@media(max-width:800px){.resume-content{padding-left:24px;padding-right:24px}.content-grid{grid-template-columns:1fr}.content-grid{gap:40px}.sidebar{gap:32px}}@media(max-width:520px){.resume-content{padding-top:32px;padding-bottom:40px}}@media print{.resume-content{padding:6mm 0 0}.content-grid{grid-template-columns:minmax(0,1.7fr) minmax(52mm,.75fr);gap:8mm}.sidebar{gap:5mm}}
</style>
