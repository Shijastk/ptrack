import Link from 'next/link'
import type { ComponentType } from 'react'
import type { ToolDef } from '@/data/tools'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { ChevronRightIcon } from '@/components/ui/Icons'
import { ToolWidget } from './ToolWidgets'
import { TOOL_WIDGET_SLUGS } from './toolWidgetSlugs'

interface ToolPageShellProps {
  tool: ToolDef
  Body?: ComponentType
}

export function ToolPageShell({ tool, Body }: ToolPageShellProps) {
  return (
    <main>
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1280px] items-center gap-2 px-6 py-4 text-sm text-muted"
      >
        <Link href="/tools" className="text-orange hover:underline">
          Tools
        </Link>
        <ChevronRightIcon className="h-4 w-4" strokeWidth="2.5" />
        <span className="text-slate">{tool.name}</span>
      </nav>

      <PageHero
        tag="Tool"
        tagIcon={<span className="text-orange">{tool.icon}</span>}
        title={tool.name}
        description={tool.tagline}
        className="pb-10 pt-12"
      />

      {TOOL_WIDGET_SLUGS.has(tool.slug) && (
        <Container size="lg" className="pb-8">
          <Card variant="default" padding="lg" className="shadow-sm">
            <ToolWidget slug={tool.slug} />
          </Card>
        </Container>
      )}

      {Body && <Body />}
    </main>
  )
}
