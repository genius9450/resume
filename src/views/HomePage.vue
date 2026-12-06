<template>
  <div class="resume-shell">
    <a
      class="skip-link"
      href="#resume-main"
      @click.prevent="focusSection('resume-main')"
    >{{ t('actions.skip') }}</a>
    <div
      class="toolbar"
      :aria-label="t('actions.toolbar')"
    >
      <button
        type="button"
        class="toolbar-button"
        @click="switchLang"
      >
        <Switch aria-hidden="true" />{{ t('actions.switchLanguage') }}
      </button>
      <button
        type="button"
        class="toolbar-button primary"
        @click="printResume"
      >
        <Printer aria-hidden="true" />{{ t('actions.print') }}
      </button>
    </div>

    <article
      id="resume-main"
      class="resume-page"
      tabindex="-1"
    >
      <PersonalInfo :is-anonymous="isAnonymous" />

      <MainContent :is-anonymous="isAnonymous" />
    </article>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Printer, Switch } from '@element-plus/icons-vue'
import PersonalInfo from '../components/PersonalInfo.vue'
import MainContent from '../components/MainContent.vue'

const route = useRoute()
const router = useRouter()
const { locale, t } = useI18n()
const isAnonymous = computed(() => route.name === 'Anonymous')

function focusSection(id) {
  const section = document.getElementById(id)
  if (!section) return
  section.tabIndex = -1
  section.focus({ preventScroll: true })
  section.scrollIntoView({ block: 'start' })
}

function switchLang() { router.push({ name: route.name, params: { lang: locale.value === 'zh' ? 'en' : 'zh' }, query: route.query, hash: route.hash }) }
function printResume() { window.print() }
</script>

<style>
:root{--ink:#17211d;--muted:#5d6a64;--paper:#fff;--canvas:#edf1ee;--accent:#1f6756;--accent-dark:#15483c;--accent-soft:#e5f0eb;--line:#d9e1dd;--warm:#d7a971;--shadow:0 24px 70px rgba(28,46,38,.14)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;min-width:320px;background:var(--canvas);color:var(--ink);font-family:Inter,"Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;font-size:16px;line-height:1.65}
a{color:inherit}
button:focus-visible, a:focus-visible{outline:3px solid #79b9a8;outline-offset:3px}
.resume-shell{width:min(1180px,calc(100% - 32px));margin:auto;padding:24px 0 64px}
.skip-link{position:fixed;left:16px;top:12px;z-index:10;padding:10px 14px;border-radius:8px;background:var(--ink);color:#fff;transform:translateY(-150%)}
.skip-link:focus{transform:none}
.toolbar{display:flex;justify-content:flex-end;gap:10px;margin-bottom:16px}
.toolbar-button{min-height:44px;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}
.toolbar-button svg{width:18px;height:18px}
.toolbar-button:hover{border-color:var(--accent);color:var(--accent)}
.toolbar-button.primary{border-color:var(--accent);background:var(--accent);color:#fff}
.toolbar-button.primary:hover{background:var(--accent-dark);color:#fff}
.resume-page{overflow:hidden;border-radius:18px;background:var(--paper);box-shadow:var(--shadow)}
@media(max-width:800px){.resume-shell{width:100%;padding:0}.toolbar{padding:12px 16px;margin:0;background:var(--paper)}.resume-page{border-radius:0;box-shadow:none}}
@media(max-width:520px){.toolbar{display:grid;grid-template-columns:1fr 1fr}.toolbar-button{justify-content:center;padding:9px 10px;font-size:.86rem}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*, *:before, *:after{transition-duration:.01ms!important}}
@page{size:A4;margin:11mm 12mm}
@media print{body{background:#fff;font-size:9.2pt;line-height:1.38;print-color-adjust:exact;-webkit-print-color-adjust:exact}.resume-shell{width:100%;padding:0}.toolbar, .skip-link{display:none!important}.resume-page{overflow:visible;border-radius:0;box-shadow:none}a{text-decoration:none}}
@media print {
  .screen-only { display: none !important; }
}
</style>
