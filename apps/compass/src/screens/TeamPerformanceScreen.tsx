import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Avatar } from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowDown01Icon } from '@hugeicons/core-free-icons'

const PRIMARY = '#004181'

const PLANS = ['Store GP with HSE', 'Sales|NPS|COL Q1 26']

const TEAM_DATA = [
  { name: 'Chris Glasser',   earnings: 12000, storeGPActual: 638000, storeGPBudget: 580000, storeGPAboveActual: 58000, storeGPAboveBudget: 5800 },
  { name: 'Alex Buckmaster', earnings: 15000, storeGPActual: 710000, storeGPBudget: 600000, storeGPAboveActual: 110000, storeGPAboveBudget: 6000 },
  { name: 'Daniel Hamilton', earnings: 9500,  storeGPActual: 520000, storeGPBudget: 560000, storeGPAboveActual: 0,      storeGPAboveBudget: 5600 },
  { name: 'Katie Sims',      earnings: 11200, storeGPActual: 605000, storeGPBudget: 580000, storeGPAboveActual: 25000,  storeGPAboveBudget: 5800 },
  { name: 'Eddie Lake',      earnings: 8700,  storeGPActual: 490000, storeGPBudget: 520000, storeGPAboveActual: 0,      storeGPAboveBudget: 5200 },
]

const COLUMNS = [
  { key: 'earnings',           label: 'Earnings' },
  { key: 'storeGPActual',      label: 'Store GP Actuals' },
  { key: 'storeGPBudget',      label: 'Store GP Budget' },
  { key: 'storeGPAboveActual', label: 'Store GP Above Actuals' },
  { key: 'storeGPAboveBudget', label: 'Store GP Above Budget' },
]

export function TeamPerformanceScreen() {
  const navigate = useNavigate()
  const [selectedPlan, setSelectedPlan] = useState(0)
  const [showDropdown, setShowDropdown] = useState(false)
  const [showMore, setShowMore] = useState(false)

  const visibleData = showMore ? TEAM_DATA : TEAM_DATA.slice(0, 4)

  return (
    <div className="flex flex-col h-full bg-[#EFF2F5]">
      {/* Header */}
      <div className="flex items-center gap-space-4 px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300 relative">
        <button type="button" onClick={() => navigate(-1)} className="text-base-800" aria-label="Back">
          <HugeiconsIcon icon={ArrowLeft02Icon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
        <div className="flex-1">
          <p className="text-[9px] font-semibold text-base-500 uppercase tracking-widest">Performance Insight</p>
          <button
            type="button"
            onClick={() => setShowDropdown(v => !v)}
            className="flex items-center gap-space-1 text-[15px] font-bold text-base-900"
          >
            {PLANS[selectedPlan]}
            <HugeiconsIcon icon={ArrowDown01Icon} size={14} color="currentColor" strokeWidth={1.5} />
          </button>
        </div>

        {/* Plan dropdown */}
        {showDropdown && (
          <div className="absolute left-0 right-0 top-full bg-base-000 shadow-elevation-2 z-20 border-b border-base-200">
            {PLANS.map((plan, i) => (
              <button
                key={plan}
                type="button"
                onClick={() => { setSelectedPlan(i); setShowDropdown(false) }}
                className="w-full px-space-5 py-space-3 text-left text-[13px] hover:bg-base-100 transition-colors flex items-center justify-between"
                style={{ color: i === selectedPlan ? PRIMARY : 'var(--color-base-900)', fontWeight: i === selectedPlan ? 600 : 400 }}
              >
                {plan}
                {i === selectedPlan && <span style={{ color: PRIMARY }}>✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-space-5 py-space-4 flex flex-col gap-space-4">
        {/* Scrollable Table */}
        <div className="bg-base-000 rounded-md shadow-elevation-1 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: 520 }}>
              <thead>
                <tr className="bg-base-100">
                  <th className="text-left px-space-4 py-space-3 text-[10px] font-semibold text-base-500 uppercase tracking-wide sticky left-0 bg-base-100 w-[120px]">
                    NAME
                  </th>
                  {COLUMNS.map(col => (
                    <th
                      key={col.key}
                      className="text-center px-space-3 py-space-3 text-[10px] font-semibold text-base-500 uppercase tracking-wide whitespace-pre-line leading-tight"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
                <tr>
                  <td colSpan={COLUMNS.length + 1}>
                    <div className="h-px bg-base-300" />
                  </td>
                </tr>
              </thead>
              <tbody>
                {visibleData.map((row, i) => (
                  <tr key={row.name} className={i % 2 === 0 ? 'bg-base-000' : 'bg-base-100/40'}>
                    <td className="px-space-4 py-space-3 sticky left-0 bg-inherit">
                      <div className="flex items-center gap-space-2">
                        <Avatar size={24} name={row.name} />
                        <span className="text-[12px] font-medium text-base-900 truncate max-w-[80px]">
                          {row.name}
                        </span>
                      </div>
                    </td>
                    {COLUMNS.map(col => (
                      <td key={col.key} className="text-center px-space-3 py-space-3 text-[13px] font-semibold text-base-900 tabular-nums">
                        {(row as Record<string, number | string>)[col.key]?.toLocaleString()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* View More */}
          {!showMore && TEAM_DATA.length > 4 && (
            <div className="border-t border-base-200 px-space-4 py-space-3">
              <button
                type="button"
                onClick={() => setShowMore(true)}
                className="text-[13px] font-medium underline"
                style={{ color: PRIMARY }}
              >
                View More
              </button>
            </div>
          )}
        </div>

        {/* Team Incentive Earned */}
        <div className="bg-base-200 rounded-md px-space-5 py-space-5 shadow-elevation-1">
          <p className="text-[13px] font-semibold text-base-800">Team incentive earned</p>
          <p className="text-[28px] font-bold text-base-900 mt-space-2 tabular-nums">
            <span className="text-[16px] font-semibold mr-1">INR</span>
            85,000
          </p>
        </div>
      </div>
    </div>
  )
}
