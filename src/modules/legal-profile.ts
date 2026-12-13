import { publicEnv } from '@/lib/config/env'
import { defaultSupportEmailForSite, defineLegalProfile, legalTemplateVersion } from '@/lib/legal'
import { site } from '@/lib/site'

const starterFallbackSiteUrl = 'https://starter.invalid'
const analytics = publicEnv.ga4Id
  ? {
      name: 'Google Analytics 4',
      purpose: 'measuring overall tool usage',
    }
  : false

export const legalProfile = defineLegalProfile({
  templateVersion: legalTemplateVersion,
  templateKind: 'free-local-tool',
  reviewStatus: 'starter',
  productName: site.name,
  siteUrl: site.url,
  contactEmail: defaultSupportEmailForSite(site.url, {
    fallbackSiteUrl: starterFallbackSiteUrl,
  }),
  lastUpdated: '2026-12-13',
  features: {
    analytics,
  },
  privacy: {
    localProcessing:
      'Your browser processes your files and other inputs without uploading them to our servers. We do not sell your inputs or use them to train models.',
    technicalData:
      'Our hosting provider may process your IP address, browser details, request time and URL to deliver and protect the site.',
    browserStorage: [
      'Your browser saves your analytics choice until you change it or clear site data.',
    ],
    serviceProviders: [
      {
        name: 'Cloudflare',
        purpose: 'hosting and security',
      },
    ],
  },
})
