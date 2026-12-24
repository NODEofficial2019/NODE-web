'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export type LabPanel = { id: string; label: string; ja: string; content: React.ReactNode }

export function LabTabs({ panels }: { panels: LabPanel[] }) {
  const [active, setActive] = useState(panels[0]?.id)

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + panels.length) % panels.length
    setActive(panels[next].id)
    document.getElementById(`lab-tab-${panels[next].id}`)?.focus()
  }

  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Labのコンテンツ" className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {panels.map((panel, index) => {
          const selected = panel.id === active
          return (
            <button
              key={panel.id}
              id={`lab-tab-${panel.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`lab-panel-${panel.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(panel.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                'flex flex-col items-start gap-0.5 border-t-4 px-1 pt-3 pb-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                selected ? 'border-primary' : 'border-border hover:border-primary/50',
              )}
            >
              <span className={cn('text-lg font-bold md:text-xl', selected && 'text-primary')}>{panel.label}</span>
              <span className="text-xs text-muted-foreground">{panel.ja}</span>
            </button>
          )
        })}
      </div>
      {panels.map((panel) => (
        <div
          key={panel.id}
          id={`lab-panel-${panel.id}`}
          role="tabpanel"
          aria-labelledby={`lab-tab-${panel.id}`}
          hidden={panel.id !== active}
          className="flex flex-col gap-10"
        >
          {panel.content}
        </div>
      ))}
    </div>
  )
}
