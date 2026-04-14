import { useState } from 'react'
import { SalesIncentivesCard } from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import { MoreHorizontalCircle01Icon } from '@hugeicons/core-free-icons'

const ACTIVE_PLANS = [
  {
    id: 'q1',
    title: 'Sales Q1 2025-26 Incentives',
    pills: ['0 Days left', 'Achievement % < 125'],
    achieved: 222000,
    target: 234000,
    stats: [
      [
        { label: 'Total earnings', value: '₹43,000' },
        { label: 'Achievement%', value: '95%' },
      ],
      [
        { label: 'Product A Sales', value: '₹35,000' },
        { label: 'Product A Ach%', value: '15%' },
      ],
      [
        { label: 'Base Incentives', value: '₹35,000' },
        { label: 'Bonus', value: '₹8,000' },
      ],
    ],
  },
  {
    id: 'booster',
    title: 'Q1 Booster — Enterprise Deals',
    pills: ['12 Days left'],
    achieved: 1800000,
    target: 3000000,
    stats: [
      [
        { label: 'Deals Closed', value: '3' },
        { label: 'Target Deals', value: '5' },
      ],
    ],
  },
]

const UPCOMING_PLANS = [
  {
    id: 'q2',
    title: 'Sales Q2 2025-26 Incentives',
    pills: ['Starts Apr 1'],
    achieved: 0,
    target: 250000,
    stats: [],
  },
]

export function PlansScreen() {
  const [tab, setTab] = useState<'active' | 'upcoming'>('active')
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ q1: true, booster: false })

  const plans = tab === 'active' ? ACTIVE_PLANS : UPCOMING_PLANS

  return (
    <>
      {/* Top Bar */}
      <div className="flex items-center justify-between px-space-5 h-[56px] shrink-0" style={{ background: '#EFF2F5' }}>
        <h1 className="text-heading-h3 text-base-900 font-bold">My Plans</h1>
        <button type="button" className="w-8 h-8 rounded-full bg-base-000 flex items-center justify-center shadow-elevation-1 text-base-800">
          <HugeiconsIcon icon={MoreHorizontalCircle01Icon} size={16} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex px-space-5 gap-space-2 mt-space-4">
        {(['active', 'upcoming'] as const).map(t => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 h-9 rounded-full text-label-md font-semibold transition-colors capitalize
              ${tab === t ? 'bg-[#035BFF] text-white' : 'bg-base-200 text-base-600'}`}
          >
            {t === 'active' ? `Active (${ACTIVE_PLANS.length})` : `Upcoming (${UPCOMING_PLANS.length})`}
          </button>
        ))}
      </div>

      {/* Summary strip */}
      {tab === 'active' && (
        <div className="flex gap-space-3 px-space-5 mt-space-4">
          <div className="flex-1 bg-base-000 rounded-md p-space-5 shadow-elevation-1">
            <p className="text-[10px] text-base-600 font-medium">Total Earnings</p>
            <p className="text-heading-h4 font-bold text-base-900 tabular-nums">₹43,000</p>
          </div>
          <div className="flex-1 bg-base-000 rounded-md p-space-5 shadow-elevation-1">
            <p className="text-[10px] text-base-600 font-medium">Avg Achievement</p>
            <p className="text-heading-h4 font-bold text-[#035BFF] tabular-nums">72%</p>
          </div>
          <div className="flex-1 bg-base-000 rounded-md p-space-5 shadow-elevation-1">
            <p className="text-[10px] text-base-600 font-medium">Active Plans</p>
            <p className="text-heading-h4 font-bold text-base-900 tabular-nums">{ACTIVE_PLANS.length}</p>
          </div>
        </div>
      )}

      {/* Plan cards */}
      <div className="flex flex-col gap-space-4 px-space-5 mt-space-4 pb-space-8">
        {plans.map(plan => (
          <SalesIncentivesCard
            key={plan.id}
            title={plan.title}
            pills={plan.pills}
            achieved={plan.achieved}
            target={plan.target}
            stats={plan.stats}
            expanded={expanded[plan.id] ?? false}
            onToggle={() => setExpanded(prev => ({ ...prev, [plan.id]: !prev[plan.id] }))}
          />
        ))}

        {plans.length === 0 && (
          <div className="flex flex-col items-center py-[60px] text-center">
            <span className="text-[48px] mb-space-4">📋</span>
            <p className="text-label-lg font-semibold text-base-900">No {tab} plans</p>
            <p className="text-body-sm text-base-600 mt-space-2 max-w-[200px]">
              {tab === 'upcoming'
                ? 'New incentive plans will appear here when they go live.'
                : 'You have no active incentive plans right now.'}
            </p>
          </div>
        )}
      </div>
    </>
  )
}
