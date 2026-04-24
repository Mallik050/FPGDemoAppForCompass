import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon, Award01Icon } from '@hugeicons/core-free-icons'

const PRIMARY = '#004181'

const LEADERBOARDS = [
  {
    id: 'store-gp',
    incentive: 'Incentive - Store GP with HSE',
    boards: [
      { id: 'pool-amount',       name: 'Pool Amount Leader',            rank: 1, poolAmount: 1200 },
      { id: 'pool-amount-store', name: 'Pool Amount Leader | Store Wise', rank: 1, poolAmount: 1200 },
    ],
  },
  {
    id: 'sales-nps',
    incentive: 'Incentive - Sales|NPS|COL Q1 26',
    boards: [
      { id: 'sales-leader',  name: 'Sales Leader',     rank: 2, poolAmount: 700 },
      { id: 'nps-champion',  name: 'NPS Champion',     rank: 1, poolAmount: 900 },
    ],
  },
]

type Tab = 'active' | 'history'

export function LeaderboardScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('active')
  const [expandedIncentive, setExpandedIncentive] = useState<string | null>('store-gp')

  return (
    <div className="flex flex-col h-full bg-[#EFF2F5]">
      {/* Header */}
      <div className="flex items-center px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300">
        <span className="text-[18px] font-bold text-base-900">Leaderboard</span>
      </div>

      {/* Tabs — underline style */}
      <div className="flex bg-base-000 border-b border-base-300 shrink-0">
        {(['active', 'history'] as Tab[]).map(t => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className="flex-1 py-space-3 text-[12px] font-bold uppercase tracking-wide relative transition-colors"
            style={{ color: tab === t ? PRIMARY : '#8A8FA0' }}
          >
            {t}
            {tab === t && (
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                style={{ backgroundColor: PRIMARY }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Leaderboard list */}
      <div className="flex-1 overflow-y-auto px-space-5 py-space-4 flex flex-col gap-space-4 pb-space-8">
        {tab === 'history' && (
          <div className="flex flex-col items-center py-[60px] text-center">
            <span className="text-[48px] mb-space-4">🏆</span>
            <p className="text-label-lg font-semibold text-base-900">No history yet</p>
            <p className="text-body-sm text-base-600 mt-space-2 max-w-[200px]">Past leaderboard results will appear here.</p>
          </div>
        )}
        {tab === 'active' && LEADERBOARDS.map(group => (
          <div key={group.id} className="bg-base-000 rounded-md shadow-elevation-1 overflow-hidden">
            {/* Incentive header row */}
            <button
              type="button"
              onClick={() =>
                setExpandedIncentive(expandedIncentive === group.id ? null : group.id)
              }
              className="flex items-center justify-between w-full px-space-5 py-space-4 border-b border-base-200"
            >
              <div className="flex items-center gap-space-3">
                <HugeiconsIcon icon={Award01Icon} size={18} color={PRIMARY} strokeWidth={1.5} />
                <span className="text-[13px] font-semibold text-left" style={{ color: PRIMARY }}>
                  {group.incentive}
                </span>
              </div>
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                size={16}
                color={PRIMARY}
                strokeWidth={1.5}
                style={{ transform: expandedIncentive === group.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
              />
            </button>

            {/* Board cards */}
            {expandedIncentive === group.id && (
              <div className="flex flex-col gap-space-3 p-space-4">
                {group.boards.map(board => (
                  <button
                    key={board.id}
                    type="button"
                    onClick={() => navigate(`/leaderboard/${group.id}/${board.id}`)}
                    className="bg-base-000 border border-base-200 rounded-md p-space-4 text-left shadow-elevation-1 hover:shadow-elevation-2 transition-shadow"
                  >
                    {/* Rank pill */}
                    <div
                      className="inline-flex items-center gap-space-1 px-space-3 py-space-1 rounded-full mb-space-2"
                      style={{ backgroundColor: '#EEF5FF' }}
                    >
                      <HugeiconsIcon icon={Award01Icon} size={12} color={PRIMARY} strokeWidth={1.5} />
                      <span className="text-[11px] font-semibold" style={{ color: PRIMARY }}>
                        Rank: {board.rank}
                      </span>
                    </div>

                    {/* Board name */}
                    <p className="text-[14px] font-semibold mb-space-3" style={{ color: PRIMARY }}>
                      {board.name}
                    </p>

                    {/* Podium icon + pool amount */}
                    <div className="flex items-center gap-space-3">
                      <span className="text-[32px]">🥇</span>
                      <span className="text-[16px] font-bold text-base-900 tabular-nums">
                        {board.poolAmount.toLocaleString()}
                        <span className="text-[13px] font-normal text-base-600"> Pool Amount</span>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

