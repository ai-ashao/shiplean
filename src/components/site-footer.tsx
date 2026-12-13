import type { Locale } from '@/i18n/config'
import { shellMessages } from '@/i18n/messages'
import { localizedPathOrDefault } from '@/i18n/routes'
import { site } from '@/lib/site'
import {
  localizedNavigationValue,
  resolveFooterToolGroups,
  type SiteNavigationConfig,
  siteNavigation,
} from '@/lib/site-navigation'
import { toolRegistry } from '@/modules/tool-registry'

export function SiteFooter({
  locale,
  navigation = siteNavigation,
}: Readonly<{
  locale: Locale
  navigation?: SiteNavigationConfig
}>) {
  const copy = shellMessages[locale]
  const toolGroups = resolveFooterToolGroups({
    config: navigation,
    registry: toolRegistry,
    locale,
  })

  const standardSecondaryLinks = [
    ...(navigation.guidesPlacement === 'footer'
      ? [
          {
            id: 'guides',
            label: copy.footer.guides,
            href: localizedPathOrDefault('guides', locale),
          },
        ]
      : []),
    ...navigation.footer.secondaryPages.map((pageId) => ({
      id: pageId,
      label: copy.footer[pageId],
      href: localizedPathOrDefault(pageId, locale),
    })),
  ]

  const customLinks = (navigation.footer.customLinks ?? []).flatMap((link) => {
    const label = localizedNavigationValue(link.label, locale)
    const href = localizedNavigationValue(link.href, locale)
    return label && href ? [{ id: link.id, label, href }] : []
  })

  return (
    <footer className="bg-muted text-muted-foreground" data-site-footer>
      <div className="mx-auto w-full max-w-[1180px] px-5 py-6 sm:px-6 sm:py-7">
        {toolGroups.length > 0 ? (
          <div
            className="grid gap-x-10 gap-y-9 pb-12 sm:grid-cols-2 lg:grid-cols-4"
            data-footer-tool-directory
          >
            {toolGroups.map((group) => (
              <section key={group.id}>
                <h2 className="text-sm font-semibold text-foreground">{group.title}</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {group.tools.map((tool) => (
                    <li key={tool.id}>
                      <a
                        className="transition-colors hover:text-foreground focus-visible:text-foreground"
                        href={tool.href}
                      >
                        {tool.label}
                      </a>
                    </li>
                  ))}
                </ul>

                {group.viewMore ? (
                  <a
                    className="mt-4 inline-flex text-sm font-semibold text-primary transition-colors hover:text-muted-foreground"
                    href={group.viewMore.href}
                  >
                    {group.viewMore.label}
                  </a>
                ) : null}
              </section>
            ))}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 text-[13px] md:flex-row md:items-center md:justify-between">
          <p className="m-0">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          <div
            className="grid grid-cols-2 items-center gap-x-5 gap-y-1 sm:flex sm:flex-wrap"
            data-footer-secondary-links
          >
            {[...standardSecondaryLinks, ...customLinks].map((link) => (
              <a
                className="inline-flex min-h-8 items-center transition-colors hover:text-foreground focus-visible:text-foreground"
                href={link.href}
                key={link.id}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
