import { Plus } from 'lucide-react'

export function LandingFaq({
  title,
  items,
}: Readonly<{
  title: string
  items: ReadonlyArray<{ question: string; answer: string }>
}>) {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 sm:px-6">
      <h2 className="mb-3 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
      <div className="divide-y border-y">
        {items.map(({ question, answer }) => (
          <details className="group" key={question}>
            <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium hover:text-emerald-800 sm:text-base [&::-webkit-details-marker]:hidden">
              {question}
              <Plus
                aria-hidden="true"
                className="size-4 shrink-0 text-slate-600 group-open:rotate-45 motion-safe:transition-transform"
              />
            </summary>
            <p className="max-w-2xl pb-5 text-sm leading-6 text-slate-600">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
