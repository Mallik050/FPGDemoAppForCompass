import { useNavigate, useParams } from 'react-router-dom'
import { Avatar } from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowDown01Icon } from '@hugeicons/core-free-icons'

const PRIMARY = '#004181'

const BOARD_DATA: Record<string, {
  incentive: string
  name: string
  participants: { name: string; rank: number; amount: number; isSelf?: boolean }[]
}> = {
  'store-gp/pool-amount': {
    incentive: 'Incentive - Store GP with HSE',
    name: 'Pool Amount Leader',
    participants: [
      { name: 'Daniel Koh',        rank: 1, amount: 1200, isSelf: true },
      { name: 'Marcus Teo',        rank: 2, amount: 980 },
      { name: 'Siti Nur Aisya',    rank: 3, amount: 860 },
      { name: 'Ahmad Bin Rahman',  rank: 4, amount: 750 },
      { name: 'Cheryl Lee',        rank: 5, amount: 640 },
      { name: 'Jia Hui Lim',       rank: 6, amount: 580 },
      { name: 'Wei Ming Tan',      rank: 7, amount: 510 },
      { name: 'Priya Sharma',      rank: 8, amount: 470 },
    ],
  },
  'store-gp/pool-amount-store': {
    incentive: 'Incentive - Store GP with HSE',
    name: 'Pool Amount Leader | Store Wise',
    participants: [
      { name: 'Daniel Koh',        rank: 1, amount: 1200, isSelf: true },
      { name: 'Marcus Teo',        rank: 2, amount: 860 },
      { name: 'Siti Nur Aisya',    rank: 3, amount: 740 },
    ],
  },
  'sales-nps/sales-leader': {
    incentive: 'Incentive - Sales|NPS|COL Q1 26',
    name: 'Sales Leader',
    participants: [
      { name: 'Alex Buckmaster',   rank: 1, amount: 1500 },
      { name: 'Daniel Koh',        rank: 2, amount: 700, isSelf: true },
      { name: 'Chris Glasser',     rank: 3, amount: 600 },
    ],
  },
  'sales-nps/nps-champion': {
    incentive: 'Incentive - Sales|NPS|COL Q1 26',
    name: 'NPS Champion',
    participants: [
      { name: 'Daniel Koh',        rank: 1, amount: 900, isSelf: true },
      { name: 'Katie Sims',        rank: 2, amount: 780 },
    ],
  },
}

export function LeaderboardDetailScreen() {
  const navigate = useNavigate()
  const { incentiveId = 'store-gp', boardId = 'pool-amount' } = useParams<{
    incentiveId: string
    boardId: string
  }>()
  const key = `${incentiveId}/${boardId}`
  const data = BOARD_DATA[key] ?? BOARD_DATA['store-gp/pool-amount']

  const sorted = [...data.participants].sort((a, b) => a.rank - b.rank)
  const top3 = sorted.slice(0, 3)
  const selfEntry = sorted.find(p => p.isSelf)

  // Reorder podium: 2nd | 1st | 3rd
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean) as typeof top3

  return (
    <div className="flex flex-col h-full bg-[#EFF2F5]">
      {/* Header */}
      <div className="flex items-center gap-space-3 px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300">
        <button type="button" onClick={() => navigate(-1)} className="text-base-800" aria-label="Back">
          <HugeiconsIcon icon={ArrowLeft02Icon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
        <span className="text-[18px] font-bold text-base-900">Leaderboard</span>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col pb-[60px]">
        {/* Incentive + board name header */}
        <div className="bg-base-000 border-b border-base-200 px-space-5 py-space-3">
          <p className="text-[12px] text-base-600">{data.incentive}</p>
          <button type="button" className="flex items-center gap-space-2 mt-space-1">
            <span className="text-[14px] font-semibold" style={{ color: PRIMARY }}>{data.name}</span>
            <HugeiconsIcon icon={ArrowDown01Icon} size={14} color={PRIMARY} strokeWidth={1.5} />
          </button>
        </div>

        {/* Top 3 podium section */}
        <div
          className="px-space-5 pt-space-6 pb-space-4"
          style={{ background: 'linear-gradient(180deg, #FFF8E7 0%, #F5EDD5 100%)' }}
        >
          {/* Avatar row: 2nd | 1st | 3rd */}
          <div className="flex items-end justify-center gap-space-6 mb-space-4">
            {podiumOrder.map((p) => {
              if (!p) return null
              const isFirst = p.rank === 1
              const label = p.rank === 1 ? '🥇' : p.rank === 2 ? '🥈' : '🥉'
              return (
                <div key={p.name} className="flex flex-col items-center gap-space-1">
                  <Avatar size={isFirst ? 60 : 48} name={p.name} />
                  <p className="text-[11px] font-semibold text-base-800 text-center max-w-[72px] truncate">
                    {p.name.split(' ')[0]} {p.name.split(' ')[1]?.substring(0, 1)}.
                  </p>
                  <span className="text-[18px]">{label}</span>
                </div>
              )
            })}
          </div>

          {/* Podium bars */}
          <div className="flex items-end justify-center gap-space-6">
            {podiumOrder.map((p) => {
              if (!p) return null
              const heights: Record<number, string> = { 1: 'h-[60px]', 2: 'h-[44px]', 3: 'h-[32px]' }
              const colors: Record<number, string> = { 1: '#E8A020', 2: '#60B8D0', 3: '#004181' }
              return (
                <div
                  key={p.name}
                  className={`w-[72px] ${heights[p.rank] ?? 'h-[32px]'} rounded-t-md flex items-center justify-center`}
                  style={{ backgroundColor: colors[p.rank] ?? '#8A8FA0' }}
                >
                  <span className="text-[12px] font-bold text-white">0{p.rank}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Participant list */}
        <div className="bg-base-000">
          {/* Column header */}
          <div className="px-space-5 py-space-2 border-b border-base-200">
            <span className="text-[11px] font-semibold text-base-500 uppercase tracking-wide">Name</span>
          </div>

          {sorted.map((p) => (
            <div
              key={p.name}
              className="flex items-center gap-space-3 px-space-5 h-[56px] border-b border-base-200 last:border-0"
              style={p.isSelf ? { backgroundColor: PRIMARY } : {}}
            >
              <Avatar size={32} name={p.name} />
              <span
                className={`text-[14px] font-medium truncate flex-1 ${p.isSelf ? 'text-white' : 'text-base-900'}`}
              >
                {p.name.length > 18 ? p.name.substring(0, 16) + '...' : p.name}
              </span>
              {p.isSelf && (
                <span className="text-[11px] text-white opacity-80 font-medium">You</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky current user at bottom if not in visible list */}
      {selfEntry && (
        <div
          className="absolute bottom-0 left-0 right-0 flex items-center gap-space-3 px-space-5 h-[56px] z-10"
          style={{ backgroundColor: PRIMARY, maxWidth: 360, margin: '0 auto' }}
        >
          <Avatar size={32} name={selfEntry.name} />
          <span className="text-[14px] font-semibold text-white flex-1">{selfEntry.name}</span>
          <span className="text-[12px] text-white opacity-80 font-medium">Rank #{selfEntry.rank}</span>
        </div>
      )}
    </div>
  )
}
