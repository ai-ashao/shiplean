import { Check, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { type Locale, localeConfig } from '@/i18n/config'
import { shellMessages } from '@/i18n/messages'
import { localeAlternatesForPath } from '@/i18n/routes'

const languagePanelId = 'site-languages'

export function SiteLanguageSwitcher({
  locale,
  pathname,
}: Readonly<{ locale: Locale; pathname: string }>) {
  const alternates = localeAlternatesForPath(pathname)
  if (alternates.length === 0) return null

  const current = localeConfig[locale]
  const label = shellMessages[locale].languageSwitcher

  return (
    <>
      <Button
        aria-label={label}
        className="ship-language-trigger size-11 bg-muted/70 [&_svg]:size-[18px]"
        popoverTarget={languagePanelId}
        size="icon"
        title={label}
        type="button"
        variant="ghost"
      >
        <Globe aria-hidden="true" />
      </Button>
      <nav aria-label={label} className="ship-language-panel" id={languagePanelId} popover="auto">
        <ul>
          <li
            aria-current="true"
            className="ship-language-current flex min-h-11 items-center justify-between gap-3 rounded-md bg-muted px-3 py-2 font-medium"
            lang={current.htmlLang}
          >
            {current.label}
            <Check aria-hidden="true" className="size-4 shrink-0" />
          </li>
          {alternates.map((alternate) => (
            <li key={alternate.locale}>
              <a
                className="flex min-h-11 items-center rounded-md px-3 py-2 hover:bg-secondary focus-visible:bg-secondary"
                data-locale-switch
                href={alternate.path}
                hrefLang={alternate.locale}
                lang={localeConfig[alternate.locale].htmlLang}
              >
                {alternate.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
