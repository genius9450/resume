<template>
  <div class="resume-shell">
    <a
      class="skip-link"
      href="#resume-main"
      @click.prevent="focusSection('resume-main')"
    >{{ isZh ? '跳至履歷內容' : 'Skip to resume' }}</a>
    <div
      class="toolbar"
      aria-label="履歷操作"
    >
      <button
        type="button"
        class="toolbar-button"
        @click="switchLang"
      >
        <Switch aria-hidden="true" />{{ isZh ? 'English' : '中文' }}
      </button>
      <button
        type="button"
        class="toolbar-button primary"
        @click="printResume"
      >
        <Printer aria-hidden="true" />{{ isZh ? '列印 / 儲存 PDF' : 'Print / Save PDF' }}
      </button>
    </div>

    <article
      id="resume-main"
      class="resume-page"
      tabindex="-1"
    >
      <header
        id="profile"
        class="hero"
      >
        <div class="identity">
          <img
            class="portrait"
            :src="isAnonymous ? anonymousImg : photoImg"
            :alt="isAnonymous ? '' : profile.name"
            width="112"
            height="112"
          >
          <div>
            <p class="eyebrow">
              FULL STACK ENGINEER
            </p><h1>{{ profile.name }}</h1><p class="role">
              {{ profile.title }}
            </p>
          </div>
        </div>
        <p class="summary">
          {{ profile.summary }}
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

      <main class="resume-content">
        <div class="content-grid">
          <section aria-labelledby="work-experience">
            <SectionHeading
              id="work-experience"
              overline="EXPERIENCE"
              :title="isZh ? '工作經歷' : 'Work experience'"
            />
            <div class="timeline">
              <article
                v-for="(job, index) in experiences"
                :key="job.period"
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
                        :aria-label="job.title + ' · ' + job.company"
                        @click="toggleJob(index)"
                      >
                        {{ job.title }}
                        <span
                          class="job-chevron"
                          aria-hidden="true"
                        >{{ expandedJobs.has(index) ? '▾' : '▸' }}</span>
                      </button>
                    </h3><p class="company">
                      {{ job.company }}
                    </p>
                  </div><time>{{ job.period }}</time>
                </header>
                <ul
                  :id="'job-details-' + index"
                  :class="{ 'job-collapsed': !expandedJobs.has(index) }"
                >
                  <li
                    v-for="text in job.achievements"
                    :key="text"
                  >
                    {{ text }}
                  </li>
                </ul>
              </article>
            </div>
          </section>

          <aside class="sidebar">
            <section aria-labelledby="expertise">
              <SectionHeading
                id="expertise"
                overline="EXPERTISE"
                :title="isZh ? '技術能力' : 'Expertise'"
              />
              <div class="skill-groups">
                <div
                  v-for="group in skillGroups"
                  :key="group.name"
                  class="skill-group"
                >
                  <h3>{{ group.name }}</h3><div class="skill-list">
                    <span
                      v-for="skill in group.items"
                      :key="skill"
                    >{{ skill }}</span>
                  </div>
                </div>
              </div>
            </section>
            <section aria-labelledby="education">
              <SectionHeading
                id="education"
                overline="EDUCATION"
                :title="isZh ? '學歷' : 'Education'"
              />
              <div class="info-card">
                <h3>{{ isZh ? '高雄醫學大學' : 'Kaohsiung Medical University' }}</h3><p>{{ isZh ? '醫務管理暨醫療資訊學系' : 'Healthcare Administration and Medical Informatics' }}</p><time>2012/09 — 2016/06</time>
              </div>
            </section>
            <section aria-labelledby="languages">
              <SectionHeading
                id="languages"
                overline="LANGUAGES"
                :title="isZh ? '語言' : 'Languages'"
              />
              <dl class="language-list">
                <template
                  v-for="language in languages"
                  :key="language.name"
                >
                  <dt>{{ language.name }}</dt><dd>{{ language.level }}</dd>
                </template>
              </dl>
            </section>
          </aside>
        </div>

        <section
          class="case-section"
          aria-labelledby="actual-cases"
        >
          <SectionHeading
            id="actual-cases"
            overline="CASE STUDIES"
            :title="isZh ? '實際案例' : 'Case studies'"
          />
          <div class="case-grid">
            <article
              v-for="study in localizedCases"
              :key="study.id"
              class="case-item"
            >
              <details
                class="study-card screen-only"
              >
                <summary>{{ study.title }}</summary>
                <dl class="case-steps">
                  <template
                    v-for="(step, index) in study.steps"
                    :key="step"
                  >
                    <dt>{{ (study.labels || stepLabels)[index] }}</dt>
                    <dd>{{ step }}</dd>
                  </template>
                </dl>
                <div
                  v-if="study.id === 'batch-update'"
                  class="estimate"
                >
                  <div class="estimate-heading">
                    <label for="repo-count">{{ isZh ? '要更新的專案數' : 'Projects to update' }}</label>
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
                    {{ isZh ? `${repoCount} 個專案，人工 ${manualMinutes} 分鐘，批次 ${batchMinutes} 分鐘` : `${repoCount} projects, ${manualMinutes} min manually or ${batchMinutes} min in batch` }}
                  </output>
                  <p>{{ isZh ? '起點為修改前，終點為建立合併請求。人工每案約 10 分鐘。批次首次寫腳本約 15 分鐘，執行與建立合併請求每案約 1 分鐘。' : 'Estimates cover changes through merge request creation. Manual work takes about 10 minutes per project. Batch work assumes 15 minutes to write the script and 1 minute per project to run it and open an MR.' }}</p>
                </div>
              </details>
              <div class="case-print">
                <h3>{{ study.title }}</h3>
                <p>{{ study.printDetail || study.steps[study.steps.length - 1] }}</p>
              </div>
            </article>
          </div>
        </section>
      </main>
    </article>
  </div>
</template>

<script setup>
import { computed, defineComponent, h, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Link, Message, Phone, Printer, Switch } from '@element-plus/icons-vue'
import photoImg from '../assets/photo.png'
import anonymousImg from '../assets/anonymous.png'
import { caseStudies } from './resumeCases'

const SectionHeading = defineComponent({
  props: {
    overline: { type: String, default: '' },
    title: { type: String, default: '' },
    id: { type: String, default: '' }
  },
  setup(props) {
    const route = useRoute()
    return () => h('div', { class: 'section-heading' }, [
      h('span', props.overline),
      h('h2', { id: props.id }, [
        h(RouterLink, { to: { path: route.path, query: route.query, hash: '#' + props.id } }, () => props.title)
      ])
    ])
  }
})

const route = useRoute()
const router = useRouter()
const { locale } = useI18n()
const isAnonymous = computed(() => route.name === 'Anonymous')
const isZh = computed(() => locale.value === 'zh')
const repoCount = ref(20)
const manualMinutes = computed(() => repoCount.value * 10)
const batchMinutes = computed(() => 15 + repoCount.value)
const savingsText = computed(() => {
  const savings = (manualMinutes.value - batchMinutes.value) / manualMinutes.value
  const percent = new Intl.NumberFormat(isZh.value ? 'zh-TW' : 'en', {
    style: 'percent',
    maximumFractionDigits: 1
  }).format(Math.abs(savings))

  if (savings < 0) return isZh.value ? `多耗時 ${percent}` : `${percent} more time`
  return isZh.value ? `節省 ${percent} 工時` : `${percent} time saved`
})
const stepLabels = computed(() => isZh.value ? ['情境', '我的做法', '結果'] : ['Context', 'My contribution', 'Outcome'])
const expandedJobs = ref(new Set([0]))

function toggleJob(index) {
  if (expandedJobs.value.has(index)) expandedJobs.value.delete(index)
  else expandedJobs.value.add(index)
}
const localizedCases = computed(() => caseStudies.map(study => ({
  id: study.id,
  ...(isZh.value ? study.zh : study.en)
})))

function focusSection(id) {
  const section = document.getElementById(id)
  if (!section) return
  section.tabIndex = -1
  section.focus({ preventScroll: true })
  section.scrollIntoView({ block: 'start' })
}

const profile = computed(() => isZh.value ? {
  name: isAnonymous.value ? 'Sandy Chiang' : '江佩珊', title: '全端工程師',
  summary: '具 10 年以上軟體開發經驗，專長 .NET、Web 應用、系統整合與資料庫效能優化。從核心功能開發延伸至需求分析、系統設計、測試與監控，重視產品可靠性、可維護性與團隊交付品質。'
} : {
  name: isAnonymous.value ? 'Sandy Chiang' : 'PEI-SHAN Chiang', title: 'Full Stack Engineer',
  summary: 'Full stack engineer with 10+ years of experience in .NET, web applications, system integration, and database performance, spanning product development, system design, testing, observability, and mentorship.'
})

const currentZh = [
  '負責核心功能開發、需求分析與系統設計，參與 RabbitMQ、Quartz 與 Seq 選型及開發，並建立共用範本與技術文件。',
  '建立結構化日誌與主動通知，用於追蹤服務呼叫量、耗時及物流、電子發票等異常。',
  '與 QA 合作主導 E2E 測試機制設計，覆蓋電商下單、Chatbot 回覆及登入等核心流程，供定期檢查與上版驗證。',
  '透過索引調整、查詢重構與執行計畫分析，將背景排程的一項資料庫查詢由約 60 秒縮短至 10 秒。',
  '建立 GitLab 跨儲存庫搜尋與批次更新工具，支援 100 多個儲存庫的變更盤點。',
  '接手既有系統，使用 AI agent 輔助梳理程式碼、文件與業務流程，並與客戶確認及開發新功能。',
  '擔任 4–5 位新進工程師 Mentor，協助理解團隊 Guideline、熟悉系統架構，並負責 Code Review 與品質把關。'
]
const currentEn = [
  'Own core feature development and contribute to requirements, system design, and the evaluation and implementation of RabbitMQ, Quartz and Seq. Created shared templates and technical documentation.',
  'Built structured logging and proactive alerts to track call volume, latency and failures in integrations such as logistics and e-invoicing.',
  'Led E2E testing design with QA for scheduled and post-release checks covering checkout, chatbot replies and sign-in.',
  'Reduced a background job query from about 60 seconds to 10 seconds through index changes, query redesign and execution-plan analysis.',
  'Built GitLab cross-repository search and batch update tools to scope changes across 100+ repositories.',
  'Took over an existing system, used an AI agent to map code and documentation to business workflows, and worked with the client to define and build new features.',
  'Mentored 4–5 new engineers on team guidelines and system architecture, while owning code review and quality assurance.'
]

const experiences = computed(() => {
  const zh = isZh.value
  return [
    { title: zh ? '產品開發師' : 'Product Developer', company: isAnonymous.value ? (zh ? '企業電商與 SaaS 團隊' : 'E-commerce & SaaS team') : (zh ? '網訊電通' : 'Telexpress'), period: zh ? '2023/02 — 至今' : 'Feb 2023 — Present', achievements: zh ? currentZh : currentEn },
    { title: zh ? '研發工程師' : 'R&D Engineer', company: zh ? '歐特儀股份有限公司' : 'ALTOB Inc.', period: '2020/06 — 2023/01', achievements: [
      zh ? '與 PM 釐清案場需求，從零交付停車場 Kiosk 網頁，包含折扣 QR Code、查詢與線上繳費。' : 'Worked with the PM to define site requirements and delivered a parking kiosk web app with discount QR codes, lookup and online payment.',
      ...(zh ? ['開發金流、電子發票服務與管理平台，整合公司線上交易及發票服務。', '建置內部營運管理平台與 OAuth 登入驗證，並整合 Seq 日誌及 Telegram 即時異常通知。', '協助新人熟悉系統、建立專案範本並擔任 Mentor。'] : ['Developed payment and e-invoice services and their management platforms.', 'Built an internal operations platform with OAuth, Seq logging, and Telegram incident notifications.', 'Mentored new engineers and established reusable project templates.']).map(text => text)
    ] },
    { title: zh ? '程式設計師' : 'Software Engineer', company: zh ? '信業國際' : 'SIN YE International', period: '2019/05 — 2020/05', achievements: (zh ? ['開發遊戲產品前後台網站，實作 SignalR 即時資料、Hangfire 排程與 Docker 虛擬化部署。', '負責 API 開發、系統介接與規格文件撰寫。'] : ['Developed game product sites using SignalR, Hangfire, and Docker.', 'Delivered API integrations and technical specifications.']) },
    { title: zh ? '程式分析師' : 'Program Analyst', company: zh ? '達璟資訊' : 'Dajin Software', period: '2018/01 — 2019/02', achievements: (zh ? ['開發 RWD CRM、Xamarin 跨平台 App 與 POS 系統，涵蓋推播及營業報表。', '協助同仁排除開發問題，並導入 Solr 全文檢索。'] : ['Developed a responsive CRM plus Xamarin mobile and POS applications.', 'Supported engineers and implemented Solr full-text search.']) },
    { title: zh ? '程式設計師／助理工程師' : 'Software Engineer', company: zh ? '叡揚資訊' : 'Galaxy Software Services', period: '2015/07 — 2017/12', achievements: (zh ? ['開發與維護政府機關民意信箱前後台系統、API、表單、報表及資料匯出。', '使用 Checkmarx 修補原始碼安全漏洞，並應用 Lucene 全文檢索。'] : ['Developed and maintained government CRM systems, APIs, reports, and data exports.', 'Remediated source-code security issues with Checkmarx and implemented Lucene search.']) }
  ]
})

const skillGroups = computed(() => [
  { name: 'Backend', items: ['C#', '.NET Core', 'ASP.NET MVC', 'REST API', 'SignalR'] },
  { name: 'Frontend', items: ['Vue', 'Angular', 'JavaScript', 'RWD', 'Bootstrap'] },
  { name: 'Data & Messaging', items: ['SQL Server', 'MySQL', 'MongoDB', 'Redis', 'RabbitMQ'] },
  { name: isZh.value ? '工程實務' : 'Engineering', items: [isZh.value ? '系統設計' : 'System Design', isZh.value ? '自動化測試' : 'Automated Testing', 'Logging', 'Monitoring', 'Code Review', 'Docker'] }
])
const languages = computed(() => isZh.value ? [{ name: '中文', level: '母語' }, { name: '台語', level: '流利' }, { name: '英文', level: '技術文件閱讀' }] : [{ name: 'Mandarin', level: 'Native' }, { name: 'Taiwanese', level: 'Fluent' }, { name: 'English', level: 'Technical reading' }])

function switchLang() { router.push({ name: route.name, params: { lang: isZh.value ? 'en' : 'zh' }, query: route.query, hash: route.hash }) }
function printResume() { window.print() }
</script>

<style>
:root{--ink:#17211d;--muted:#5d6a64;--paper:#fff;--canvas:#edf1ee;--accent:#1f6756;--accent-dark:#15483c;--accent-soft:#e5f0eb;--line:#d9e1dd;--warm:#d7a971;--shadow:0 24px 70px rgba(28,46,38,.14)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;min-width:320px;background:var(--canvas);color:var(--ink);font-family:Inter,"Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;font-size:16px;line-height:1.65}a{color:inherit}button:focus-visible,a:focus-visible{outline:3px solid #79b9a8;outline-offset:3px}
.resume-shell{width:min(1180px,calc(100% - 32px));margin:auto;padding:24px 0 64px}.skip-link{position:fixed;left:16px;top:12px;z-index:10;padding:10px 14px;border-radius:8px;background:var(--ink);color:#fff;transform:translateY(-150%)}.skip-link:focus{transform:none}.toolbar{display:flex;justify-content:flex-end;gap:10px;margin-bottom:16px}.toolbar-button{min-height:44px;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}.toolbar-button svg{width:18px;height:18px}.toolbar-button:hover{border-color:var(--accent);color:var(--accent)}.toolbar-button.primary{border-color:var(--accent);background:var(--accent);color:#fff}.toolbar-button.primary:hover{background:var(--accent-dark);color:#fff}
.resume-page{overflow:hidden;border-radius:18px;background:var(--paper);box-shadow:var(--shadow)}.hero{position:relative;padding:48px 56px 42px;background:var(--accent-dark);color:#fff}.hero:after{content:"";position:absolute;right:-80px;top:-100px;width:320px;height:320px;border:1px solid rgba(255,255,255,.13);border-radius:50%}.identity{position:relative;z-index:1;display:flex;align-items:center;gap:24px}.portrait{width:112px;height:112px;flex:0 0 auto;border:4px solid rgba(255,255,255,.78);border-radius:50%;object-fit:cover}.eyebrow,.section-heading>span{margin:0 0 3px;color:var(--warm);font-size:.72rem;font-weight:800;letter-spacing:.16em}.hero h1{margin:0;color:#fff;font-size:clamp(2rem,5vw,3.4rem);line-height:1.14;letter-spacing:-.03em}.role{margin:6px 0 0;color:#c7ddd5;font-size:1.15rem;font-weight:700}.summary{position:relative;z-index:1;max-width:850px;margin:28px 0 24px;color:#e0ebe7;font-size:1.04rem}.contacts{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:10px 24px;font-style:normal}.contacts a{min-height:32px;display:inline-flex;align-items:center;gap:8px;color:#fff;text-decoration:none;overflow-wrap:anywhere}.contacts a:hover{text-decoration:underline;text-underline-offset:4px}.contacts svg{width:18px;height:18px;color:#92c5b6}
.resume-content{padding:42px 56px 56px}.section-heading{margin-bottom:20px}.section-heading h2{margin:0;font-size:1.55rem;line-height:1.25;letter-spacing:-.02em}.content-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(280px,.75fr);gap:52px;padding-top:24px}
.timeline{margin-left:7px}.timeline-item{position:relative;padding:0 0 34px 28px;border-left:2px solid var(--line);break-inside:avoid}.timeline-item:last-child{padding-bottom:0}.timeline-marker{position:absolute;left:-7px;top:7px;width:12px;height:12px;border:3px solid var(--paper);border-radius:50%;background:var(--accent);box-shadow:0 0 0 1px var(--accent)}.job-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}.job-header h3,.sidebar h3{margin:0;font-size:1.08rem;line-height:1.4}.company{margin:2px 0 0;color:var(--accent);font-weight:700}.job-header time,.info-card time{flex:0 0 auto;color:var(--muted);font-size:.86rem;font-weight:700;font-variant-numeric:tabular-nums}.timeline-item ul{margin:13px 0 0;padding-left:20px}.timeline-item li{margin:7px 0;padding-left:3px;color:#35423c}.timeline-item li::marker{color:var(--accent)}
.sidebar{display:grid;align-content:start;gap:36px}.sidebar section{break-inside:avoid}.skill-groups{display:grid;gap:18px}.skill-group h3{margin-bottom:8px}.skill-list{display:flex;flex-wrap:wrap;gap:7px}.skill-list span{padding:5px 10px;border:1px solid #cbd9d3;border-radius:999px;background:#f8faf9;color:#33463e;font-size:.82rem;font-weight:700}.info-card{padding:18px;border:1px solid var(--line);border-radius:10px;background:#fafbf9}.info-card p{margin:8px 0 0;color:var(--muted)}.info-card time{display:block;margin-top:8px}.language-list{display:grid;grid-template-columns:1fr auto;gap:7px 16px;margin:0}.language-list dt{font-weight:700}.language-list dd{margin:0;color:var(--muted);text-align:right}
@media(max-width:800px){.resume-shell{width:100%;padding:0}.toolbar{padding:12px 16px;margin:0;background:var(--paper)}.resume-page{border-radius:0;box-shadow:none}.hero,.resume-content{padding-left:24px;padding-right:24px}.hero{padding-top:36px;padding-bottom:32px}.content-grid{grid-template-columns:1fr}.content-grid{gap:40px}.sidebar{gap:32px}}
@media(max-width:520px){.toolbar{display:grid;grid-template-columns:1fr 1fr}.toolbar-button{justify-content:center;padding:9px 10px;font-size:.86rem}.identity{align-items:flex-start;gap:16px}.portrait{width:80px;height:80px}.hero h1{font-size:2rem}.role{font-size:1rem}.summary{margin-top:22px;font-size:1rem}.contacts{display:grid;gap:6px}.resume-content{padding-top:32px;padding-bottom:40px}.job-header{display:block}.job-header time{display:block;margin-top:5px}.timeline-item{padding-left:22px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{transition-duration:.01ms!important}}
@page{size:A4;margin:11mm 12mm}
@media print{body{background:#fff;font-size:9.2pt;line-height:1.38;print-color-adjust:exact;-webkit-print-color-adjust:exact}.resume-shell{width:100%;padding:0}.toolbar,.skip-link{display:none!important}.resume-page{overflow:visible;border-radius:0;box-shadow:none}.hero{padding:0 0 7mm;background:#fff;color:var(--ink);border-bottom:2px solid var(--accent-dark)}.hero:after,.portrait{display:none}.hero h1{color:var(--ink);font-size:25pt}.role{color:var(--accent-dark)}.summary{max-width:none;margin:4mm 0 3mm;color:var(--ink);font-size:9.5pt}.contacts{gap:2mm 6mm}.contacts a{min-height:0;color:var(--ink)}.contacts svg{display:none}.resume-content{padding:6mm 0 0}.section-heading{margin-bottom:3mm}.section-heading h2{font-size:14pt}.content-grid{grid-template-columns:minmax(0,1.7fr) minmax(52mm,.75fr);gap:8mm}.timeline-item{padding:0 0 4mm 5mm}.timeline-marker{left:-5px;top:5px;width:8px;height:8px;border-width:2px}.timeline-item ul{margin-top:2mm;padding-left:4mm}.timeline-item li{margin:1mm 0}.job-header h3,.sidebar h3{font-size:10pt}.sidebar{gap:5mm}.skill-groups{gap:3mm}.skill-list{gap:1mm}.skill-list span{padding:.5mm 1.7mm;background:#fff;font-size:7.8pt}.info-card{padding:3mm;background:#fff}a{text-decoration:none}}
.section-heading h2 a { text-decoration: none; }
.section-heading h2 a:hover { text-decoration: underline; text-underline-offset: 4px; }
.job-toggle { padding: 0; border: 0; background: transparent; color: inherit; text-align: start; font: inherit; cursor: pointer; }
.job-chevron { margin-inline-start: 4px; color: var(--accent); }
@media screen {
  .job-toggle { min-height: 44px; }
  .job-collapsed { display: none; }
}
.estimate input { accent-color: var(--accent); }
.case-section { margin-top: 40px; padding-top: 24px; border-top: 1px solid var(--line); }
.case-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: 12px; }
.study-card { padding-inline: 12px; border: 1px solid var(--line); border-radius: 8px; overflow-wrap: anywhere; }
.study-card[open] { padding-bottom: 8px; }
.case-print { display: none; }
.study-card summary { color: var(--accent-dark); cursor: pointer; font-weight: 700; }
.study-card summary { min-height: 44px; padding-block: 10px; }
.study-card summary:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.study-card, .section-heading h2 { scroll-margin-top: 18px; }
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
  .screen-only { display: none !important; }
  .case-section { margin-top: 5mm; padding-top: 4mm; }
  .case-grid { display: block; }
  .case-item { break-inside: avoid; }
  .case-print { display: block; margin-bottom: 2mm; }
  .case-print h3 { margin: 0; font-size: 10pt; break-after: avoid; }
  .case-print p { margin: 0; }
  .timeline-item { break-inside: auto; }
  .job-header { break-after: avoid; }
  .job-chevron { display: none; }
  .timeline-item li { break-inside: avoid; }
}
</style>
