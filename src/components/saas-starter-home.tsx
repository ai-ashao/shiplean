import { useHydrated } from '@tanstack/react-router'
import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { LandingFaq } from '@/components/landing-faq'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/i18n/config'
import { productHomeMessages } from '@/i18n/product-home-messages'
import { localizedPathOrDefault } from '@/i18n/routes'
import { sandboxUiAvailable } from '@/lib/config/runtime'
import { productSurfaceEnabled } from '@/lib/product-config'

const workflowSectionId = 'workflow'

export function SaasStarterHome({ locale }: Readonly<{ locale: Locale }>) {
  const hydrated = useHydrated()
  const copy = productHomeMessages[locale].saas
  const appAvailable = sandboxUiAvailable && productSurfaceEnabled('app')
  const pricingAvailable = productSurfaceEnabled('pricing')
  const initial = copy.tasks.map((_, index) => index < 2)
  const [checked, setChecked] = useState(initial)
  const count = checked.filter(Boolean).length
  const percent = Math.round((count * 100) / checked.length)
  return (
    <div className="pb-12 sm:pb-16" data-product-mode-home="saas">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <header className="pt-8 text-center sm:pt-12">
          <h1 className="text-balance text-[2rem] leading-tight font-bold tracking-[-0.04em] sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-sm leading-6 text-slate-600 sm:text-base">
            {copy.description}
          </p>
        </header>
        <section
          id={workflowSectionId}
          aria-label={copy.checklist}
          className="mt-6 grid scroll-mt-20 overflow-hidden rounded-2xl bg-card shadow-[0_8px_32px_rgba(15,23,42,0.06)] ring-1 ring-border sm:mt-8 md:grid-cols-[15rem_1fr]"
        >
          <div className="flex items-center gap-5 bg-primary p-5 text-primary-foreground md:flex-col md:justify-center md:p-7 md:text-center">
            <div className="relative grid size-20 shrink-0 place-items-center md:size-36">
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="absolute size-full -rotate-90 fill-none stroke-7"
              >
                <circle cx="50" cy="50" r="44" className="stroke-white/15" />
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  pathLength="100"
                  strokeDasharray={`${percent} 100`}
                  strokeLinecap="round"
                  className={`stroke-emerald-300 motion-safe:transition-[stroke-dasharray] ${count === 0 ? 'invisible' : ''}`}
                />
              </svg>
              <strong className="text-xl font-semibold tracking-tight tabular-nums md:text-4xl">
                {percent}%
              </strong>
            </div>
            <div>
              <h2 className="text-base font-semibold">{copy.progress}</h2>
              <output className="mt-1 block text-sm text-slate-300 tabular-nums">
                {count} / {checked.length} {copy.complete}
              </output>
            </div>
          </div>
          <div className="px-5 pb-2 sm:px-7">
            <div className="flex items-center justify-between gap-2 pt-3 pb-1">
              <h2 className="font-semibold">{copy.checklist}</h2>
              <Button
                variant="ghost"
                size="sm"
                className="-mr-2 h-10 cursor-pointer text-[13px]! font-medium! text-slate-600"
                disabled={!hydrated}
                onClick={() => setChecked(initial)}
              >
                <RotateCcw aria-hidden="true" />
                {copy.reset}
              </Button>
            </div>
            <ul className="divide-y">
              {copy.tasks.map(([title, description], i) => (
                <li key={title}>
                  <label className="-mx-2 flex cursor-pointer items-start gap-3 rounded-lg px-2 py-3 hover:bg-muted sm:py-4">
                    <input
                      className="mt-0.5 size-4.5 shrink-0 cursor-pointer accent-emerald-700"
                      type="checkbox"
                      disabled={!hydrated}
                      checked={checked[i]}
                      onChange={() =>
                        setChecked((previous) =>
                          previous.map((value, index) => (index === i ? !value : value)),
                        )
                      }
                    />
                    <span>
                      <span
                        className={`block text-sm font-semibold ${checked[i] ? 'text-slate-500 line-through' : ''}`}
                      >
                        {title}
                      </span>
                      <span className="mt-1 block text-[13px] leading-5 text-slate-600">
                        {description}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {appAvailable || pricingAvailable ? (
          <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
            {appAvailable && (
              <Button asChild className="h-11 rounded-lg shadow-none">
                <a href="/login">{copy.primary}</a>
              </Button>
            )}
            {pricingAvailable && (
              <Button asChild variant="outline" className="h-11 rounded-lg shadow-none">
                <a href={localizedPathOrDefault('pricing', locale)}>{copy.pricingAction}</a>
              </Button>
            )}
          </div>
        ) : null}
      </div>
      <div className="mt-10 sm:mt-14">
        <LandingFaq title={copy.faqTitle} items={copy.faqs} />
      </div>
    </div>
  )
}
