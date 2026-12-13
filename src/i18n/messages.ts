import type { Locale } from './config'

type ShellMessages = {
  primaryNavigation: string
  nav: {
    home: string
    workflow: string
    tools: string
    guides: string
    pricing: string
  }
  previewMode: string
  previewNotice: string
  openDemo: string
  openDemoLabel: string
  languageSwitcher: string
  footer: {
    guides: string
    pricing: string
    about: string
    contact: string
    privacy: string
    terms: string
  }
  notFound: {
    kicker: string
    title: string
    returnHome: string
  }
}

export const shellMessages = {
  en: {
    primaryNavigation: 'Primary navigation',
    nav: {
      home: 'Home',
      workflow: 'Workflow',
      tools: 'Tools',
      guides: 'Guides',
      pricing: 'Pricing',
    },
    previewMode: 'Preview mode',
    previewNotice: 'Preview only · No live payments, database or sign-in',
    openDemo: 'Open demo',
    openDemoLabel: 'Open starter demo',
    languageSwitcher: 'Language switcher',
    footer: {
      guides: 'Guides',
      pricing: 'Pricing',
      about: 'About Us',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    notFound: {
      kicker: '404 / Not found',
      title: 'This route is not part of the starter.',
      returnHome: 'Return home',
    },
  },
  'zh-CN': {
    primaryNavigation: '主导航',
    nav: {
      home: '首页',
      workflow: '使用流程',
      tools: '工具',
      guides: '指南',
      pricing: '定价',
    },
    previewMode: '预览模式',
    previewNotice: '预览模式 · 未接入真实支付、数据库或正式登录服务',
    openDemo: '打开演示',
    openDemoLabel: '打开模板演示',
    languageSwitcher: '语言切换',
    footer: {
      guides: '指南',
      pricing: '定价',
      about: '关于我们',
      contact: '联系',
      privacy: '隐私政策',
      terms: '服务条款',
    },
    notFound: {
      kicker: '404 / 页面不存在',
      title: '这个页面不在当前模板中。',
      returnHome: '返回首页',
    },
  },
} satisfies Record<Locale, ShellMessages>
