export const caseStudies = [
  {
    id: 'kiosk',
    zh: {
      printDetail: '與 PM 共同訪談客戶、規劃介面與操作流程，完成開發、測試與部署。',
      title: '從零交付',
      steps: [
        '案場需要在場內 Kiosk 提供停車查詢、繳費及可供檢核的專屬折扣 QR Code。',
        '與 PM 共同訪談客戶，參與規格、介面及操作流程規劃，並完成開發、測試與部署。',
        '將案場需求落地為 Kiosk 網頁，提供查詢、線上繳費與案場專屬折扣。'
      ]
    },
    en: {
      printDetail: 'Interviewed the client with the PM, helped design screens and user flows, and completed development, testing and deployment.',
      title: 'From-zero delivery',
      steps: [
        'The client needed an on-site kiosk for parking lookup, online payment and a verifiable site-specific discount QR code.',
        'Interviewed the client with the PM, helped define requirements, screens and user flows, and completed development, testing and deployment.',
        'Delivered a kiosk web app for lookup, payment and site-specific discounts.'
      ]
    }
  },
  {
    id: 'release-testing',
    zh: {
      printDetail: '上版檢查曾發現後台登入失敗，後續追查為資料庫 schema 未正確更新。',
      title: 'E2E 自動化測試與上版驗證',
      steps: [
        '電商下單、Chatbot 回覆與登入等核心流程需要定期與上版後驗證。',
        '與 QA 合作主導 E2E 測試機制設計，協助訂定測試架構與規範，並定期執行腳本、驗證與通知。',
        '一次上版後檢查發現後台登入失敗，後續查出資料庫 schema 未正確更新。定期測試也曾發現 Chatbot 回覆延遲，後續追查至相依服務負載過高。'
      ]
    },
    en: {
      printDetail: 'A post-release check caught a back-office login failure traced to an incorrect database schema update.',
      title: 'E2E testing and release verification',
      steps: [
        'Checkout, chatbot replies and sign-in needed scheduled and post-release verification.',
        'Led the E2E mechanism design with QA, helped define the test architecture and standards, and set up scheduled execution, validation and alerts.',
        'A release check surfaced a back-office login failure traced to an incorrect database schema update. Scheduled tests also flagged chatbot latency later traced to an overloaded dependency.'
      ]
    }
  },
  {
    id: 'query-tuning',
    zh: {
      title: '背景排程的資料庫查詢調校',
      steps: [
        '背景排程需要批次擷取大量資料，目標是減輕資料庫伺服器負擔。',
        '分析執行計畫、調整索引並重構查詢。',
        '該查詢的執行時間從約 60 秒縮短至 10 秒。'
      ]
    },
    en: {
      title: 'Database tuning for a background job',
      steps: [
        'A background job retrieved a large volume of data in batches, with a goal of reducing database load.',
        'Analyzed the execution plan, adjusted indexes and rewrote the query.',
        'The query ran in 10 seconds, down from about 60 seconds.'
      ]
    }
  },
  {
    id: 'batch-update',
    zh: {
      printDetail: '自動建立 MR 並指派審查人員。以 20 個專案估算，修改到建立 MR 約由 200 分鐘縮短至 35 分鐘。',
      title: 'GitLab 跨儲存庫搜尋與批次更新',
      steps: [
        '微服務分布於 100 多個 GitLab 儲存庫，共通寫法變更時需要先找出受影響專案。',
        '建立跨庫搜尋工具與可重用的批次更新腳本，自動建立 MR 並指派審查人員。',
        '用一致的搜尋條件和腳本降低漏查及修改不一致的機會，並保留逐案 MR 審查。'
      ]
    },
    en: {
      printDetail: 'Automated MR creation and reviewer assignment. For 20 projects, estimated time from changes through MR creation fell from 200 to 35 minutes.',
      title: 'GitLab search and batch updates',
      steps: [
        'Shared implementation changes required identifying affected microservices across 100+ GitLab repositories.',
        'Built cross-repository search and reusable batch tooling to open MRs and assign reviewers automatically.',
        'Consistent search criteria and update scripts reduced the chance of missed or inconsistent edits while preserving per-project review.'
      ]
    }
  },
  {
    id: 'logistics',
    zh: {
      title: '結構化日誌與物流告警',
      labels: ['事件', '告警機制', '應變'],
      steps: [
        '第三方物流異常導致訂單物流處理出錯。',
        '制定結構化日誌輸出，將純文字檔轉為可在日誌平台查詢的事件，並針對指定異常設定通知。',
        '團隊收到通知後，在使用者察覺前先行說明，後續處理受影響的訂單。另一次 SMTP 異常造成信件未送出，團隊釐清並處理原因後補寄受影響的信件。'
      ]
    },
    en: {
      title: 'Structured logging and logistics alerts',
      labels: ['Incident', 'Alerting', 'Response'],
      steps: [
        'A third-party logistics failure disrupted order processing.',
        'Defined structured log output, moved from plain-text files to queryable events, and configured alerts for selected failures.',
        'The team communicated the issue before users noticed and followed up on affected orders. During a separate SMTP incident, the team addressed the cause and resent the affected emails.'
      ]
    }
  }
]
