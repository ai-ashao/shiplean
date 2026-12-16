import { useRouter } from '@tanstack/react-router'

export function ToolStructuredData({
  items,
}: Readonly<{
  items: ReadonlyArray<Record<string, unknown>>
}>) {
  const nonce = useRouter().options.ssr?.nonce
  return (
    <>
      {items.map((item, index) => (
        <script
          nonce={nonce}
          suppressHydrationWarning={!!nonce}
          key={`${String(item['@type'] ?? 'schema')}-${index}`}
          type="application/ld+json"
        >
          {JSON.stringify(item).replace(/</g, '\\u003c')}
        </script>
      ))}
    </>
  )
}
