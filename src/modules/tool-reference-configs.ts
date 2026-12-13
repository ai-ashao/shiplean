import type { ToolLandingConfig } from '@/components/tool-landing'

import { textCounterConfig } from './text-counter-config'

const counter = textCounterConfig('en')
export const toolReferenceConfig = {
  ...counter,
  toolId: 'tool-reference',
  seo: { ...counter.seo, path: '/tool-reference', indexable: false },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Tool Reference', href: '/tool-reference' },
  ],
  structuredData: { enableFaq: true, enableBreadcrumbs: true },
} satisfies ToolLandingConfig

export const toolReferenceUploadConfig = {
  version: '0.2',
  preset: 'tool-default',
  toolId: 'tool-reference-upload',
  locale: 'en',
  seo: {
    primaryKeyword: 'image upload reference',
    title: 'Image Upload Reference - Free Online Tool',
    description:
      'Free online image upload reference for validating a realistic Tool Landing viewport. No installation or signup required.',
    path: '/tool-reference-upload',
    indexable: false,
    applicationCategory: 'UtilitiesApplication',
  },
  hero: {
    eyebrow: 'Upload-first QA fixture',
    title: 'Image Upload Reference',
    description:
      'Free online upload fixture for validating a realistic image-tool layout. No installation or signup required.',
  },
  experience: {
    free: true,
    online: true,
    installationRequired: false,
    signupRequired: false,
    processing: 'local',
    noWatermark: true,
  },
  constraints: {
    acceptedFormats: ['JPG', 'PNG', 'WebP'],
    maxFileSize: '20 MB',
    maxFiles: 20,
  },
  completion: {
    highlights: ['Batch-ready input', 'Local processing', 'Multiple image formats'],
  },
  capabilities: {
    title: 'Capabilities',
    items: [
      {
        id: 'drag-drop',
        title: 'Drag-and-drop input',
        description:
          'A realistic upload surface sized like an image utility rather than a tiny text form.',
      },
      {
        id: 'formats',
        title: 'Multiple image formats',
        description: 'The fixture visibly communicates supported formats and file constraints.',
      },
      {
        id: 'local',
        title: 'Local-first task flow',
        description: 'The fixture represents a browser-local tool before any server integration.',
      },
    ],
  },
  valueLabels: { localProcessing: 'Files stay on your device' },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Upload Reference', href: '/tool-reference-upload' },
  ],
} satisfies ToolLandingConfig

export const toolReferenceConfigs = [
  toolReferenceConfig,
  toolReferenceUploadConfig,
] as const satisfies ReadonlyArray<ToolLandingConfig>
