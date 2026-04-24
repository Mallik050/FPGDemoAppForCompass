import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Search01Icon } from '@hugeicons/core-free-icons'

const PRIMARY = '#004181'

const ACTIVE_PLANS = [
  {
    id: 'store-gp',
    title: 'Incentive - Store GP with HSE',
    daysLeft: 0,
    nextMilestone: 'All milestones Done!',
    achievements: [
      { value: '1,200',   label: 'Incentive Earned' },
      { value: '638,000', label: 'Store GP Actual' },
      { value: '580,000', label: 'Store GP Budget' },
    ],
  },
  {
    id: 'sales-nps',
    title: 'Incentive - Sales|NPS|COL Q1 26',
    daysLeft: 0,
    nextMilestone: 'All milestones Done!',
    achievements: [
      { value: '700',  label: 'Incentive Earned' },
      { value: '91',   label: 'Store Sales Ach%' },
      { value: '300',  label: 'Store Sales Inc' },
    ],
  },
]

const UPCOMING_PLANS: typeof ACTIVE_PLANS = []

const HISTORY_PLANS = [
  {
    id: 'store-gp-q4',
    title: 'Incentive - Store GP Q4 2024-25',
    daysLeft: 0,
    nextMilestone: 'Completed',
    achievements: [
      { value: '1,100', label: 'Incentive Earned' },
      { value: '610,000', label: 'Store GP Actual' },
    ],
  },
]

type Tab = 'active' | 'upcoming' | 'history'

interface PlanCardProps {
  plan: typeof ACTIVE_PLANS[0]
  onPress: () => void
  showTitle?: boolean
}

function PlanCard({ plan, onPress, showTitle = true }: PlanCardProps) {
  const [showAll, setShowAll] = useState(false)
  const visibleAchievements = showAll ? plan.achievements : plan.achievements.slice(0, 3)

  return (
    <div className="bg-base-000 rounded-md shadow-elevation-1 overflow-hidden">
      {showTitle && (
        <button
          type="button"
          onClick={onPress}
          className="flex items-center justify-between w-full px-space-5 pt-space-5 pb-space-3"
        >
          <span className="text-[14px] font-semibold text-left leading-snug" style={{ color: PRIMARY }}>
            {plan.title}
          </span>
        </button>
      )}

      <div className="px-space-5 pb-space-5">
        {!showTitle && (
          <div className="h-px bg-base-300 mb-space-4" />
        )}
        {/* Days Left + Next Milestone */}
        <div className="flex gap-space-6 mb-space-4">
          <div>
            <p className="text-[9px] font-bold text-base-500 uppercase tracking-wider mb-space-1">Days Left</p>
            <span
              className="px-space-3 py-space-1 rounded-full text-[12px] font-semibold"
              style={{ backgroundColor: '#FEF3E2', color: '#E8820C' }}
            >
              {plan.daysLeft} Days
            </span>
          </div>
          <div>
            <p className="text-[9px] font-bold text-base-500 uppercase tracking-wider mb-space-1">Next Milestone</p>
            <span
              className="px-space-3 py-space-1 rounded-full text-[12px] font-semibold"
              style={{ backgroundColor: '#E6FAF2', color: '#047857' }}
            >
              {plan.nextMilestone}
            </span>
          </div>
        </div>

        {/* Achievements */}
        <p className="text-[9px] font-bold text-base-500 uppercase tracking-wider mb-space-2">Achievements</p>
        <div className="flex flex-col gap-space-1">
          {visibleAchievements.map((a, i) => (
            <div key={i} className="flex items-baseline gap-space-2">
              <span className={`text-[18px] font-bold tabular-nums ${i === 0 ? 'text-base-900' : i === 1 ? 'text-base-800' : 'text-base-500'}`}>
                {a.value}
              </span>
              <span className="text-[12px] text-base-600">{a.label}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => { setShowAll(v => !v); onPress() }}
          className="mt-space-3 text-[13px] font-semibold"
          style={{ color: PRIMARY }}
        >
          Show All
        </button>
      </div>
    </div>
  )
}

export function PlansScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('active')

  const plans = tab === 'active' ? ACTIVE_PLANS : tab === 'upcoming' ? UPCOMING_PLANS : HISTORY_PLANS

  const TABS: { key: Tab; label: string; count?: number }[] = [
    { key: 'active',   label: 'ACTIVE',   count: ACTIVE_PLANS.length },
    { key: 'upcoming', label: 'UPCOMING' },
    { key: 'history',  label: 'HISTORY',  count: HISTORY_PLANS.length },
  ]

  return (
    <div className="flex flex-col h-full bg-[#EFF2F5]">
      {/* Header */}
      <div className="flex items-center justify-between px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300">
        <span className="text-[18px] font-bold text-base-900">Plans</span>
        <button type="button" className="w-8 h-8 flex items-center justify-center text-base-600" aria-label="Search">
          <HugeiconsIcon icon={Search01Icon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>

      {/* Tabs — underline style */}
      <div className="flex bg-base-000 border-b border-base-300 shrink-0">
        {TABS.map(t => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className="flex-1 py-space-3 text-[12px] font-bold tracking-wide relative transition-colors"
            style={{ color: tab === t.key ? PRIMARY : '#8A8FA0' }}
          >
            {t.label}{t.count !== undefined ? ` (${t.count})` : ''}
            {tab === t.key && (
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                style={{ backgroundColor: PRIMARY }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Plan cards */}
      <div className="flex-1 overflow-y-auto px-space-5 py-space-4 flex flex-col gap-space-4 pb-space-8">
        {plans.map(plan => (
          <PlanCard
            key={plan.id}
            plan={plan}
            onPress={() => navigate(`/plans/${plan.id}`)}
          />
        ))}

        {plans.length === 0 && (
          <div className="flex flex-col items-center py-[60px] text-center">
            <span className="text-[48px] mb-space-4">📋</span>
            <p className="text-label-lg font-semibold text-base-900">No {tab} plans</p>
            <p className="text-body-sm text-base-600 mt-space-2 max-w-[200px]">
              {tab === 'upcoming'
                ? 'New incentive plans will appear here when they go live.'
                : 'No plans for this period.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
