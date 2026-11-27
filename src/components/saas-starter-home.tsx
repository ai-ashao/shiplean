import { Layers3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/i18n/config'
import { productHomeMessages } from '@/i18n/product-home-messages'
import { localizedPathOrDefault } from '@/i18n/routes'
import { sandboxUiAvailable } from '@/lib/config/runtime'
import { productSurfaceEnabled } from '@/lib/product-config'

const workflowSectionId = 'workflow'

export function SaasStarterHome({ locale }: Readonly<{ locale: Locale }>) {
  const copy = productHomeMessages[locale].saas
  const homePath = localizedPathOrDefault('home', locale)
  const appAvailable = sandboxUiAvailable && productSurfaceEnabled('app')
  const workflowHref = `${homePath}#${workflowSectionId}`
  const primaryHref = appAvailable ? '/login' : workflowHref
  const primaryLabel = appAvailable ? copy.primary : copy.secondary

  return (
    <div
      className="mx-auto w-full max-w-5xl space-y-16 px-4 pb-16 sm:px-6 sm:pb-24 lg:space-y-24"
      data-product-mode-home="saas"
    >
      <div className="space-y-12 lg:space-y-16">
        <section className="mx-auto max-w-4xl pt-10 text-center sm:pt-16 lg:pt-20">
          <h1 className="text-balance text-[2rem] leading-[1.08] font-bold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            {copy.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:mt-6 sm:text-lg">
            {copy.description}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-8">
            <Button asChild className="shadow-none" size="lg">
              <a href={primaryHref}>{primaryLabel}</a>
            </Button>
            {appAvailable ? (
              <Button asChild className="shadow-none" size="lg" variant="secondary">
                <a href={workflowHref}>{copy.secondary}</a>
              </Button>
            ) : null}
          </div>
        </section>

        <ProductPreview locale={locale} />
      </div>

      <section>
        <h2 className="max-w-2xl text-pretty text-3xl font-semibold tracking-tight sm:text-4xl">
          {copy.benefitsTitle}
        </h2>
        <div className="mt-7 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {copy.benefits.map(([title, description]) => (
            <article key={title}>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 leading-7 text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="scroll-mt-24" id={workflowSectionId}>
        <h2 className="max-w-2xl text-pretty text-3xl font-semibold tracking-tight sm:text-4xl">
          {copy.workflowTitle}
        </h2>
        <ol className="mt-7 grid list-inside list-decimal gap-x-10 gap-y-6 marker:font-semibold marker:text-muted-foreground md:grid-cols-3">
          {copy.workflow.map(([title, description]) => (
            <li key={title}>
              <h3 className="inline font-semibold">{title}</h3>
              <p className="mt-2 leading-7 text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      {productSurfaceEnabled('pricing') ? (
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-muted p-5 sm:p-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight">{copy.pricingTitle}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{copy.pricingBody}</p>
          </div>
          <Button asChild className="shadow-none" variant="secondary">
            <a href={localizedPathOrDefault('pricing', locale)}>{copy.pricingAction}</a>
          </Button>
        </section>
      ) : null}

      <section>
        <h2 className="text-center text-3xl font-semibold tracking-tight">{copy.faqTitle}</h2>
        <div className="mt-5 space-y-2">
          {copy.faqs.map(([question, answer]) => (
            <details key={question}>
              <summary className="faq-question">{question}</summary>
              <p className="max-w-3xl px-3 pt-2 pb-3 leading-7 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {copy.finalTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-7 text-muted-foreground">
          {copy.finalBody}
        </p>
        <Button asChild className="mt-6 shadow-none" size="lg">
          <a href={primaryHref}>{primaryLabel}</a>
        </Button>
      </section>
    </div>
  )
}

function ProductPreview({ locale }: Readonly<{ locale: Locale }>) {
  const copy = productHomeMessages[locale].saas

  return (
    <section className="rounded-2xl bg-muted p-5 sm:p-8 lg:p-10">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
          <Layers3 className="size-5" aria-hidden="true" />
        </span>
        <h2 className="text-xl font-semibold tracking-tight">{copy.previewTitle}</h2>
      </div>
      <p className="mt-3 text-pretty leading-7 text-muted-foreground">{copy.previewDescription}</p>
      <ul className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-3">
        {copy.previewItems.map(([title, description]) => (
          <li key={title}>
            <h3 className="font-medium">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
