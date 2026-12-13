import { createFileRoute } from '@tanstack/react-router'
import { ToolStarterHome } from '@/components/tool-starter-home'
import { toolPageHead } from '@/lib/tool-seo'
import { toolReferenceConfig as config } from '@/modules/tool-reference-configs'

export const Route = createFileRoute('/tool-reference')({
  head: () => toolPageHead(config),
  component: () => <ToolStarterHome locale="en" config={config} />,
})
