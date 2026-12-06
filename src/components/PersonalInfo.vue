<template>
  <header
    id="profile"
    class="hero"
  >
    <div class="identity">
      <img
        class="portrait"
        :src="isAnonymous ? anonymousImg : photoImg"
        :alt="isAnonymous ? '' : profileName"
        width="112"
        height="112"
      >
      <div>
        <p class="eyebrow">
          {{ t('profile.overline') }}
        </p><h1>{{ profileName }}</h1><p class="role">
          {{ t('profile.title') }}
        </p>
      </div>
    </div>
    <p class="summary">
      {{ t('profile.summary') }}
    </p>
    <address class="contacts">
      <a href="mailto:genius9450@gmail.com"><Message aria-hidden="true" />genius9450@gmail.com</a>
      <a
        v-if="!isAnonymous"
        href="tel:+886919689866"
      ><Phone aria-hidden="true" />+886 919 689 866</a>
      <a
        href="https://github.com/genius9450"
        target="_blank"
        rel="noopener noreferrer"
      ><Link aria-hidden="true" />github.com/genius9450</a>
    </address>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Link, Message, Phone } from '@element-plus/icons-vue'
import photoImg from '../assets/photo.png'
import anonymousImg from '../assets/anonymous.png'

const props = defineProps({ isAnonymous: Boolean })
const { t } = useI18n()
const profileName = computed(() => t(props.isAnonymous ? 'myNickName' : 'myName'))
</script>

<style scoped>
.hero{position:relative;padding:48px 56px 42px;background:var(--accent-dark);color:#fff}.hero:after{content:"";position:absolute;right:-80px;top:-100px;width:320px;height:320px;border:1px solid rgba(255,255,255,.13);border-radius:50%}.identity{position:relative;z-index:1;display:flex;align-items:center;gap:24px}.portrait{width:112px;height:112px;flex:0 0 auto;border:4px solid rgba(255,255,255,.78);border-radius:50%;object-fit:cover}.eyebrow{margin:0 0 3px;color:var(--warm);font-size:.72rem;font-weight:800;letter-spacing:.16em}.hero h1{margin:0;color:#fff;font-size:clamp(2rem,5vw,3.4rem);line-height:1.14;letter-spacing:-.03em}.role{margin:6px 0 0;color:#c7ddd5;font-size:1.15rem;font-weight:700}.summary{position:relative;z-index:1;max-width:850px;margin:28px 0 24px;color:#e0ebe7;font-size:1.04rem}.contacts{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:10px 24px;font-style:normal}.contacts a{min-height:32px;display:inline-flex;align-items:center;gap:8px;color:#fff;text-decoration:none;overflow-wrap:anywhere}.contacts a:hover{text-decoration:underline;text-underline-offset:4px}.contacts svg{width:18px;height:18px;color:#92c5b6}@media(max-width:800px){.hero{padding-left:24px;padding-right:24px}.hero{padding-top:36px;padding-bottom:32px}}@media(max-width:520px){.identity{align-items:flex-start;gap:16px}.portrait{width:80px;height:80px}.hero h1{font-size:2rem}.role{font-size:1rem}.summary{margin-top:22px;font-size:1rem}.contacts{display:grid;gap:6px}}@media print{.hero{padding:0 0 7mm;background:#fff;color:var(--ink);border-bottom:2px solid var(--accent-dark)}.hero:after, .portrait{display:none}.hero h1{color:var(--ink);font-size:25pt}.role{color:var(--accent-dark)}.summary{max-width:none;margin:4mm 0 3mm;color:var(--ink);font-size:9.5pt}.contacts{gap:2mm 6mm}.contacts a{min-height:0;color:var(--ink)}.contacts svg{display:none}}
</style>
