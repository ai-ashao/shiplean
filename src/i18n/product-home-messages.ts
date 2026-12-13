import type { Locale } from './config'

type Questions = ReadonlyArray<{ question: string; answer: string }>

type ProductHomeMessages = {
  meta: {
    saasTitle: string
    saasDescription: string
    toolTitle: string
    toolDescription: string
  }
  saas: {
    title: string
    description: string
    progress: string
    checklist: string
    complete: string
    reset: string
    tasks: ReadonlyArray<readonly [string, string]>
    primary: string
    pricingAction: string
    faqTitle: string
    faqs: Questions
  }
  tool: {
    title: string
    description: string
    inputLabel: string
    placeholder: string
    sample: string
    trySample: string
    clear: string
    undo: string
    privacy: string
    metrics: [string, string, string]
    faqTitle: string
    faqs: Questions
  }
}

export const productHomeMessages = {
  en: {
    meta: {
      saasTitle: 'SaaS Starter – Product Launch Checklist',
      saasDescription:
        'Try an interactive SaaS launch checklist. Track the steps from defining a user task to testing the complete workflow.',
      toolTitle: 'Text Length Checker - Free Online Tool',
      toolDescription:
        'Free online text length checker for counting characters and words. No installation or signup required.',
    },
    saas: {
      title: 'Plan your SaaS launch',
      description: 'Check off each task to see what’s ready and what still needs work.',
      progress: 'Launch progress',
      checklist: 'Sample checklist',
      complete: 'tasks complete',
      reset: 'Reset demo',
      tasks: [
        ['Define the first task', 'Choose one user and the result they need.'],
        ['Build the workflow', 'Connect the starting point to a usable result.'],
        ['Test on mobile', 'Try the full task on a small screen, including error recovery.'],
        ['Check the release', 'Verify links, settings and the production build.'],
      ],
      primary: 'Open dashboard',
      pricingAction: 'Sample plans',
      faqTitle: 'About the demo',
      faqs: [
        {
          question: 'Will my progress be saved?',
          answer:
            'Changes stay on this page. Reload it or select Reset demo to restore the sample checklist.',
        },
        {
          question: 'Does checking a task run a test?',
          answer:
            'You mark each task yourself. The progress indicator reflects your selections and does not check or publish a project.',
        },
      ],
    },
    tool: {
      title: 'Text Length Checker',
      description:
        'Count words and characters online for free. No installation or signup required.',
      inputLabel: 'Plain text',
      placeholder: 'Type or paste your text here…',
      sample: 'A short sentence can say a lot.\nTry editing this one.',
      trySample: 'Try sample',
      clear: 'Clear',
      undo: 'Undo clear',
      privacy: 'Your text stays in this browser.',
      metrics: ['Characters', 'Without spaces', 'Words'],
      faqTitle: 'How the count works',
      faqs: [
        {
          question: 'What counts as a character?',
          answer:
            'The first total includes spaces, line breaks and punctuation. The second excludes all whitespace. For example, “Hi there!” has 9 characters, or 8 without spaces.',
        },
        {
          question: 'How are words counted?',
          answer:
            'Spaces, tabs and line breaks separate words. Extra spaces do not add words. A hyphenated term or a string of Chinese characters with no spaces counts as one word.',
        },
        {
          question: 'Why might another app show a different total?',
          answer:
            'This counter counts Unicode code points. An emoji with a skin tone or a letter with a separate accent can contain more than one code point, even if it looks like one symbol.',
        },
      ],
    },
  },
  'zh-CN': {
    meta: {
      saasTitle: 'SaaS 模板 · 产品上线清单',
      saasDescription: '试用交互式 SaaS 上线清单，从明确用户任务到验证完整流程，逐项查看准备进度。',
      toolTitle: '文本长度统计 - 免费在线工具',
      toolDescription: '免费在线统计文本字符数和单词数，无需安装，也无需注册。',
    },
    saas: {
      title: 'SaaS 产品上线清单',
      description: '逐项勾选已完成的任务，看看上线前还需要准备什么。',
      progress: '准备进度',
      checklist: '示例清单',
      complete: '项已完成',
      reset: '重置示例',
      tasks: [
        ['明确首个任务', '选定一类用户，明确他们需要的结果。'],
        ['打通操作流程', '确保用户从入口开始就能完成任务并拿到结果。'],
        ['测试手机体验', '在小屏幕上走完流程，检查出错后能否继续。'],
        ['检查发布版本', '核对链接、配置和正式构建产物。'],
      ],
      primary: '体验演示工作台',
      pricingAction: '查看示例套餐',
      faqTitle: '关于这个示例',
      faqs: [
        {
          question: '会保存我的进度吗？',
          answer: '进度只在当前页面有效。刷新页面或点击「重置示例」即可恢复初始清单。',
        },
        {
          question: '勾选任务会自动执行测试吗？',
          answer: '各项任务由你手动确认。进度只反映勾选情况，系统不会检查或发布项目。',
        },
      ],
    },
    tool: {
      title: '文本长度统计',
      description: '免费在线统计字符数和单词数，无需安装或注册。',
      inputLabel: '纯文本',
      placeholder: '在此输入或粘贴文本…',
      sample: '从一句话开始。\n试试编辑这段文字。',
      trySample: '试用示例',
      clear: '清空',
      undo: '撤销清空',
      privacy: '文本仅在当前浏览器内处理。',
      metrics: ['字符数', '不含空白', '单词数'],
      faqTitle: '统计规则',
      faqs: [
        {
          question: '哪些内容计入字符数？',
          answer:
            '字符总数包含空格、换行和标点。第二项会排除所有空白字符。例如「你好 世界！」共 6 个字符，去掉空格后为 5 个。',
        },
        {
          question: '中文如何统计单词数？',
          answer:
            '单词按空格、制表符和换行分隔，连续多个空格不会增加单词数。一段没有空格的中文会计为一个单词。查看中文篇幅时，建议参考字符数。',
        },
        {
          question: '为什么和其他软件的统计结果不同？',
          answer:
            '这里按 Unicode 码点统计。带肤色的表情或带组合重音的字母，虽然看起来只有一个符号，却可能包含多个码点。',
        },
      ],
    },
  },
} satisfies Record<Locale, ProductHomeMessages>
