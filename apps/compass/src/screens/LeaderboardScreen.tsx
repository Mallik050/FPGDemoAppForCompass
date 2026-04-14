import { useState } from 'react'
import { LeaderboardRow, Avatar } from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import { FilterHorizontalIcon, ArrowLeft02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'

const ALL_ENTRIES = [
  { rank: 1,  name: 'Ethana Smith',    department: 'Sales',              score: 1200 },
  { rank: 2,  name: 'Ann Bergson',     department: 'Marketing',          score: 890  },
  { rank: 3,  name: 'Jocelyn Geidt',   department: 'Product Management', score: 760  },
  { rank: 4,  name: 'Marcus Chen',     department: 'Engineering',        score: 710  },
  { rank: 5,  name: 'Priya Patel',     department: 'Design',             score: 680, isSelf: true },
  { rank: 6,  name: 'Rohan Mehta',     department: 'Sales',              score: 650  },
  { rank: 7,  name: 'Divya Sharma',    department: 'Operations',         score: 620  },
  { rank: 8,  name: 'Arun Kumar',      department: 'Engineering',        score: 590  },
  { rank: 9,  name: 'Sneha Iyer',      department: 'Finance',            score: 570  },
  { rank: 10, name: 'Vikram Nair',     department: 'Sales',              score: 540  },
]

const FILTER_PILLS = ['All', 'Sales', 'Marketing', 'Engineering', 'Design']

function TopPodium() {
  const [first, second, third] = ALL_ENTRIES
  return (
    <div className="flex items-end justify-center gap-space-5 px-space-6 pt-space-8 pb-space-6">
      {/* 2nd */}
      <div className="flex flex-col items-center gap-space-2">
        <div className="relative">
          <Avatar size={48} name={second.name} />
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#6B7280] border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">2</span>
        </div>
        <span className="text-[11px] font-semibold text-base-800 text-center max-w-[64px] leading-tight mt-space-1">{second.name.split(' ')[0]}</span>
        <span className="text-[10px] text-base-500 tabular-nums">{second.score.toLocaleString()}</span>
        <div className="w-[76px] h-[56px] rounded-t-md bg-[#E5E7EB] flex items-end justify-center pb-2">
          <span className="text-heading-h4 font-bold text-[#6B7280]">2</span>
        </div>
      </div>

      {/* 1st */}
      <div className="flex flex-col items-center gap-space-2">
        <div className="relative">
          <Avatar size={60} name={first.name} />
          <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#FFB200] border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">1</span>
        </div>
        <span className="text-[12px] font-bold text-base-900 text-center max-w-[76px] leading-tight mt-space-1">{first.name.split(' ')[0]}</span>
        <span className="text-[10px] text-base-500 tabular-nums">{first.score.toLocaleString()}</span>
        <div className="w-[76px] h-[84px] rounded-t-md bg-[#035BFF] flex items-end justify-center pb-2">
          <span className="text-heading-h4 font-bold text-white">1</span>
        </div>
      </div>

      {/* 3rd */}
      <div className="flex flex-col items-center gap-space-2">
        <div className="relative">
          <Avatar size={48} name={third.name} />
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#C87B3E] border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">3</span>
        </div>
        <span className="text-[11px] font-semibold text-base-800 text-center max-w-[64px] leading-tight mt-space-1">{third.name.split(' ')[0]}</span>
        <span className="text-[10px] text-base-500 tabular-nums">{third.score.toLocaleString()}</span>
        <div className="w-[76px] h-[44px] rounded-t-md bg-[#C87B3E]/40 flex items-end justify-center pb-2">
          <span className="text-heading-h4 font-bold text-[#C87B3E]">3</span>
        </div>
      </div>
    </div>
  )
}

export function LeaderboardScreen() {
  const [tab, setTab] = useState<'current' | 'history'>('current')
  const [filter, setFilter] = useState('All')

  const entries = filter === 'All'
    ? ALL_ENTRIES
    : ALL_ENTRIES.filter(e => e.department === filter)

  return (
    <div className="flex flex-col gap-space-5 pb-space-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-space-5 h-[56px]" style={{ background: '#EFF2F5' }}>
        <h1 className="text-heading-h3 text-base-900 font-bold">Leaderboard</h1>
        <button type="button" className="w-8 h-8 rounded-full bg-base-000 flex items-center justify-center shadow-elevation-1 text-base-800">
          <HugeiconsIcon icon={FilterHorizontalIcon} size={16} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex px-space-5 gap-space-3">
        {(['current', 'history'] as const).map(t => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 h-10 rounded-full text-label-md font-semibold transition-colors
              ${tab === t ? 'bg-[#035BFF] text-white' : 'bg-base-200 text-base-600'}`}
          >
            {t === 'current' ? 'Current Month' : 'History'}
          </button>
        ))}
      </div>

      {/* Period label */}
      <div className="flex items-center justify-between px-space-5">
        <span className="text-body-sm text-base-600">April 2025</span>
        {tab === 'history' && (
          <div className="flex items-center gap-space-3">
            <button type="button" className="text-[#035BFF]">
              <HugeiconsIcon icon={ArrowLeft02Icon} size={14} color="currentColor" strokeWidth={1.5} />
            </button>
            <span className="text-body-sm font-medium text-base-900">March 2025</span>
            <button type="button" className="text-[#035BFF]">
              <HugeiconsIcon icon={ArrowRight02Icon} size={14} color="currentColor" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>

      {/* Podium */}
      <div className="mx-space-5 bg-base-000 rounded-md overflow-hidden shadow-elevation-1">
        <TopPodium />
      </div>

      {/* Filter pills */}
      <div className="flex gap-space-2 px-space-5 overflow-x-auto no-scrollbar">
        {FILTER_PILLS.map(f => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`shrink-0 px-space-4 h-9 rounded-full text-label-md font-medium transition-colors
              ${filter === f ? 'bg-[#035BFF] text-white' : 'bg-base-200 text-base-600'}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="mx-space-5 bg-base-000 rounded-md overflow-hidden shadow-elevation-1 divide-y divide-base-200">
        {entries.map(e => (
          <LeaderboardRow
            key={e.rank}
            rank={e.rank}
            name={e.name}
            department={e.department}
            score={e.score}
            isSelf={'isSelf' in e && e.isSelf}
          />
        ))}
      </div>
    </div>
  )
}
