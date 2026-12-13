import type { ToolLandingConfig } from '@/components/tool-landing'
import type { Locale } from '@/i18n/config'
import { productHomeMessages } from '@/i18n/product-home-messages'

export function textCounterConfig(locale: Locale) {
  const { tool, meta } = productHomeMessages[locale]
  return {
    version: '0.2',
    preset: 'tool-default',
    toolId: 'starter-home-tool',
    locale,
    seo: {
      primaryKeyword: locale === 'zh-CN' ? '文本长度统计' : 'text length checker',
      title: meta.toolTitle,
      description: meta.toolDescription,
      path: '/',
      applicationCategory: 'UtilitiesApplication',
    },
    hero: { title: tool.title, description: tool.description },
    experience: {
      free: true,
      online: true,
      installationRequired: false,
      signupRequired: false,
      processing: 'local',
    },
    constraints: { other: [tool.inputLabel] },
    completion: { highlights: tool.metrics },
    valueLabels: { localProcessing: tool.privacy },
    faq: { title: tool.faqTitle, items: tool.faqs },
    structuredData: { enableFaq: true },
  } satisfies ToolLandingConfig
}
