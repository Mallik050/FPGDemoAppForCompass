import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon } from '@hugeicons/core-free-icons'

const PRIMARY = '#004181'

type EscTab = 'active' | 'reesc' | 'closed'

interface Escalation {
  id: string
  title: string
  description: string
  time: string
  status: EscTab
  tag?: string
}

const ESCALATIONS: Escalation[] = [
  // ACTIVE
  {
    id: 'e1',
    title: 'Transaction mismatch – Apr 2025',
    description: 'Incentive transaction amount does not match expected calculation for the April 2025 cycle.',
    time: '2 days ago',
    status: 'active',
    tag: 'Calculation Error',
  },
  {
    id: 'e2',
    title: 'Incorrect KPI target assigned',
    description: 'Store GP budget target appears incorrect, affecting incentive eligibility for Q1 2025-26.',
    time: '5 days ago',
    status: 'active',
    tag: 'Target Error',
  },
  // RE-ESC
  {
    id: 'e3',
    title: 'Payout delay – Q4 2024-25',
    description: 'Re-escalating the unresolved payout delay from the Q4 2024-25 incentive cycle. Original ticket raised 3 weeks ago with no resolution.',
    time: '1 day ago',
    status: 'reesc',
    tag: 'Payout',
  },
  // CLOSED
  {
    id: 'e4',
    title: 'Missing transaction record',
    description: 'Transaction records for March 2025 were missing from the incentive report. Resolved after sync with finance team.',
    time: 'Closed Apr 20',
    status: 'closed',
    tag: 'Data Issue',
  },
  {
    id: 'e5',
    title: 'NPS score discrepancy',
    description: 'NPS score used for incentive calculation did not match the official survey data. Corrected and reprocessed.',
    time: 'Closed Apr 18',
    status: 'closed',
    tag: 'Data Issue',
  },
  {
    id: 'e6',
    title: 'Duplicate payment flag',
    description: 'Payment was flagged as a duplicate due to a system error. Resolved after manual review by the payroll team.',
    time: 'Closed Apr 15',
    status: 'closed',
    tag: 'System Error',
  },
]

const TABS: { key: EscTab; label: string }[] = [
  { key: 'active', label: 'ACTIVE' },
  { key: 'reesc',  label: 'RE-ESC' },
  { key: 'closed', label: 'CLOSED' },
]

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-[72px] px-space-5 text-center">
      {/* Approximate the escalation icon with emoji + stars */}
      <div className="relative mb-space-5">
        <span className="text-[16px] absolute -top-2 left-[-4px]">⭐</span>
        <div className="w-[80px] h-[80px] rounded-full bg-base-200 flex items-center justify-center">
          <span className="text-[40px]">⚠️</span>
        </div>
        <span className="text-[16px] absolute -top-2 right-[-4px]">⭐</span>
        <span className="text-[12px] absolute -bottom-1 right-[-8px]">⭐</span>
      </div>
      <p className="text-[16px] font-bold text-base-900">No Escalations found</p>
      <p className="text-[13px] text-base-600 mt-space-2">Looks like there were no escalations found</p>
    </div>
  )
}

const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  'Calculation Error': { bg: '#FEF3F2', text: '#D92D20' },
  'Target Error':      { bg: '#FEF3F2', text: '#D92D20' },
  'Payout':            { bg: '#FFF7ED', text: '#B45309' },
  'Data Issue':        { bg: '#E6FAF2', text: '#047857' },
  'System Error':      { bg: '#EFF2F5', text: '#57534E' },
}

export function EscalationsScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<EscTab>('active')

  const visible = ESCALATIONS.filter(e => e.status === tab)

  return (
    <div className="flex flex-col h-full bg-[#EFF2F5]">
      {/* Header */}
      <div className="flex items-center gap-space-4 px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300">
        <button type="button" onClick={() => navigate(-1)} className="text-base-800" aria-label="Back">
          <HugeiconsIcon icon={ArrowLeft02Icon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
        <span className="text-[18px] font-bold text-base-900">Escalations</span>
      </div>

      {/* Tabs */}
      <div className="flex bg-base-000 border-b border-base-300 shrink-0">
        {TABS.map(t => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className="flex-1 py-space-3 text-[12px] font-bold tracking-wide relative transition-colors"
            style={{ color: tab === t.key ? PRIMARY : '#8A8FA0' }}
          >
            {t.label}
            {tab === t.key && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full" style={{ backgroundColor: PRIMARY }} />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {visible.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-space-3 px-space-5 py-space-4 pb-space-8">
            {visible.map(esc => {
              const tagStyle = esc.tag ? TAG_COLORS[esc.tag] ?? TAG_COLORS['System Error'] : null
              return (
                <div key={esc.id} className="bg-base-000 rounded-md p-space-5 shadow-elevation-1">
                  <div className="flex items-start justify-between gap-space-3 mb-space-2">
                    <p className="text-[14px] font-semibold text-base-900 leading-snug flex-1">{esc.title}</p>
                    {tagStyle && esc.tag && (
                      <span
                        className="text-[10px] font-semibold px-space-2 py-[2px] rounded-full shrink-0"
                        style={{ backgroundColor: tagStyle.bg, color: tagStyle.text }}
                      >
                        {esc.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-base-600 leading-relaxed">{esc.description}</p>
                  <p className="text-[10px] text-base-400 mt-space-3">{esc.time}</p>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
