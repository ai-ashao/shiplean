import { useHydrated } from '@tanstack/react-router'
import { FileText, RotateCcw, ShieldCheck, Trash2, Type } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import {
  type ToolLandingConfig,
  ToolLandingPage,
  ToolStructuredData,
} from '@/components/tool-landing'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import type { Locale } from '@/i18n/config'
import { productHomeMessages } from '@/i18n/product-home-messages'
import { localizedPathOrDefault } from '@/i18n/routes'
import { site } from '@/lib/site'
import { countText } from '@/lib/text-count'
import { primaryKeywordForLocale } from '@/lib/tool-seo-brief'
import { buildToolStructuredData } from '@/lib/tool-structured-data'
import { textCounterConfig } from '@/modules/text-counter-config'
import { toolSeoBrief } from '@/modules/tool-seo-brief'

export function toolStarterConfig(locale: Locale): ToolLandingConfig {
  const base = textCounterConfig(locale)
  return {
    ...base,
    seo: {
      ...base.seo,
      primaryKeyword: primaryKeywordForLocale(toolSeoBrief, locale) ?? base.seo.primaryKeyword,
      path: localizedPathOrDefault('home', locale),
      indexable: true,
    },
  }
}

export function ToolStarterHome({
  locale,
  config = toolStarterConfig(locale),
}: Readonly<{ locale: Locale; config?: ToolLandingConfig }>) {
  return (
    <div data-product-mode-home="tool">
      <ToolStructuredData items={buildToolStructuredData(config, site)} />
      <ToolLandingPage
        config={config}
        summaryPlacement="in-tool"
        tool={<TextLengthChecker locale={locale} />}
      />
    </div>
  )
}

const toolSectionId = 'tool'

function TextLengthChecker({ locale }: Readonly<{ locale: Locale }>) {
  const hydrated = useHydrated()
  const copy = productHomeMessages[locale].tool
  const textId = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState('')
  const [cleared, setCleared] = useState('')
  const totals = countText(text)
  const Icon = text ? Trash2 : cleared ? RotateCcw : FileText

  function toggleText() {
    setCleared(text)
    setText(text ? '' : cleared || copy.sample)
    editor.current?.focus()
  }

  return (
    <section
      id={toolSectionId}
      aria-label={copy.inputLabel}
      className="mx-auto max-w-[52rem] scroll-mt-20"
      data-reference-tool
    >
      <div className="overflow-hidden rounded-2xl border border-input bg-card shadow-[0_6px_26px_rgba(15,23,42,0.06)] focus-within:border-emerald-700">
        <Field className="gap-0">
          <div className="flex items-center justify-between border-b px-4 py-1.5 sm:px-6">
            <FieldLabel
              className="flex items-center gap-2 font-semibold"
              htmlFor={textId}
              data-tool-constraints
            >
              <Type aria-hidden="true" className="size-4 text-emerald-700" />
              {copy.inputLabel}
            </FieldLabel>
            <Button
              type="button"
              variant="ghost"
              className="-mr-2 h-10 cursor-pointer gap-1.5 px-2 text-sm! font-medium! text-slate-600"
              data-tool-primary-action
              disabled={!hydrated}
              onClick={toggleText}
            >
              <Icon aria-hidden="true" />
              {text ? copy.clear : cleared ? copy.undo : copy.trySample}
            </Button>
          </div>
          <textarea
            ref={editor}
            disabled={!hydrated}
            id={textId}
            className="block min-h-40 w-full resize-y bg-background px-4 py-4 text-base leading-7 placeholder:text-slate-500 focus-visible:outline-2! focus-visible:-outline-offset-2! focus-visible:outline-emerald-700! sm:min-h-52 sm:px-6"
            placeholder={copy.placeholder}
            value={text}
            onChange={(event) => {
              setText(event.target.value)
              setCleared('')
            }}
          />
        </Field>
        <output
          htmlFor={textId}
          aria-atomic="true"
          className="grid grid-cols-3 divide-x border-t bg-muted py-4 sm:py-5"
          data-tool-completion
        >
          {copy.metrics.map((name, i) => (
            <span className="flex min-w-0 flex-col items-center gap-1 text-center" key={name}>
              <strong
                className={`text-[clamp(1rem,5.7vw,1.5rem)] leading-tight font-semibold tracking-tight tabular-nums sm:text-3xl ${i === 0 ? 'text-emerald-700' : ''}`}
              >
                {totals[i]}
              </strong>
              <span className="px-1 text-xs font-medium text-slate-600 sm:text-sm">{name}</span>
            </span>
          ))}
        </output>
      </div>
      <p
        className="mt-3 flex items-center justify-center gap-1.5 text-[13px] text-slate-600"
        data-tool-value-signals
      >
        <ShieldCheck aria-hidden="true" className="size-4 text-emerald-700" />
        {copy.privacy}
      </p>
    </section>
  )
}
