import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowLeft02Icon,
  MoreHorizontalIcon,
  ArrowRight01Icon,
  File01Icon,
  Award01Icon,
  RankingIcon,
  Alert01Icon,
  Mail01Icon,
  Download01Icon,
} from '@hugeicons/core-free-icons'

const PLAN_META: Record<string, { title: string; updated: string; daysLeft: number }> = {
  'store-gp':  { title: 'Incentive - Store GP with HSE',     updated: 'Apr 23, 10:14 PM', daysLeft: 1 },
  'sales-nps': { title: 'Incentive - Sales|NPS|COL Q1 26',   updated: 'Apr 23, 9:00 AM',  daysLeft: 0 },
  'store-gp-q4': { title: 'Incentive - Store GP Q4 2024-25', updated: 'Mar 31, 11:59 PM', daysLeft: 0 },
}

interface BottomSheetProps {
  onClose: () => void
}

function BottomSheet({ onClose }: BottomSheetProps) {
  const navigate = useNavigate()
  const options = [
    { icon: File01Icon,     label: 'View details',          action: () => {} },
    { icon: Award01Icon,    label: 'Achievements',          action: () => {} },
    { icon: RankingIcon,    label: 'Leaderboard',           action: () => navigate('/leaderboard') },
    { icon: Alert01Icon,    label: 'Raise Escalation',      action: () => {} },
    { icon: Mail01Icon,     label: 'Email Transactions',    action: () => {} },
    { icon: Download01Icon, label: 'Download Transactions', action: () => {} },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center items-end"
      style={{ background: 'rgba(0,0,0,0.4)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[360px]"
        onClick={e => e.stopPropagation()}
      >
      <div
        className="bg-base-000 rounded-t-2xl px-space-5 pt-space-3 pb-space-8"
      >
        {/* Handle */}
        <div className="w-10 h-1 rounded-full bg-base-300 mx-auto mb-space-5" />

        {options.map(opt => (
          <button
            key={opt.label}
            type="button"
            onClick={() => { opt.action(); onClose() }}
            className="flex items-center gap-space-4 w-full py-space-4 border-b border-base-200 last:border-0"
          >
            <span className="w-6 h-6 flex items-center justify-center text-base-700">
              <HugeiconsIcon icon={opt.icon} size={20} color="currentColor" strokeWidth={1.5} />
            </span>
            <span className="text-[15px] text-base-900">{opt.label}</span>
          </button>
        ))}
      </div>
      </div>
    </div>
  )
}

// ── Road Milestone Visualization ──────────────────────────────────────────────

function MilestoneRoad() {
  return (
    <div
      className="relative overflow-hidden flex-1"
      style={{ background: 'linear-gradient(180deg, #6B7B4A 0%, #8E9F60 40%, #B5C77A 100%)', minHeight: 480 }}
    >
      {/* SVG Road */}
      <svg
        viewBox="0 0 360 520"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Road path (winding) */}
        <path
          d="M 180 500 C 180 480, 140 440, 150 380 C 160 320, 230 300, 220 240 C 210 180, 150 160, 160 100 C 165 70, 190 50, 200 20"
          stroke="#2C2C2C"
          strokeWidth="36"
          fill="none"
          strokeLinecap="round"
        />
        {/* Road edge lines */}
        <path
          d="M 180 500 C 180 480, 140 440, 150 380 C 160 320, 230 300, 220 240 C 210 180, 150 160, 160 100 C 165 70, 190 50, 200 20"
          stroke="#444"
          strokeWidth="40"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 180 500 C 180 480, 140 440, 150 380 C 160 320, 230 300, 220 240 C 210 180, 150 160, 160 100 C 165 70, 190 50, 200 20"
          stroke="#1A1A1A"
          strokeWidth="36"
          fill="none"
          strokeLinecap="round"
        />
        {/* Dashed center line */}
        <path
          d="M 180 500 C 180 480, 140 440, 150 380 C 160 320, 230 300, 220 240 C 210 180, 150 160, 160 100 C 165 70, 190 50, 200 20"
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeDasharray="14 12"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* Red pin at bottom */}
        <circle cx="180" cy="490" r="14" fill="#CC2200" />
        <circle cx="180" cy="490" r="8" fill="#FF4422" />
        <circle cx="180" cy="490" r="4" fill="white" />
      </svg>

      {/* Milestone card — Eligible (bottom left) */}
      <div className="absolute left-4 bottom-[200px]">
        <div
          className="w-[110px] rounded-md p-space-3 shadow-elevation-2"
          style={{ backgroundColor: 'rgba(180,200,130,0.9)' }}
        >
          <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center mb-space-2">
            <span className="text-[16px]">🏆</span>
          </div>
          <p className="text-[12px] font-semibold text-base-800 mb-space-2">Eligible</p>
          <div className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center">
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} color="#333" strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* Milestone card — Not Eligible (upper right) */}
      <div className="absolute right-4 top-[120px]">
        <div
          className="w-[110px] rounded-md p-space-3 shadow-elevation-2"
          style={{ backgroundColor: 'rgba(160,175,110,0.9)' }}
        >
          <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center mb-space-2">
            <span className="text-[16px]">🏆</span>
          </div>
          <p className="text-[12px] font-semibold text-base-800 mb-space-2">Not Eligible</p>
          <div className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center">
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} color="#333" strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* Scene decor — bottom */}
      <div className="absolute bottom-[260px] left-[20px] text-[48px] opacity-80">🏢</div>

      {/* Scene decor — middle right */}
      <div className="absolute top-[260px] right-[20px] text-[40px] opacity-80">☕</div>
    </div>
  )
}

// ── Main Screen ───────────────────────────────────────────────────────────────

export function PlanDetailScreen() {
  const navigate = useNavigate()
  const { planId = 'store-gp' } = useParams<{ planId: string }>()
  const [showSheet, setShowSheet] = useState(false)

  const meta = PLAN_META[planId] ?? PLAN_META['store-gp']

  return (
    <div className="flex flex-col h-full bg-base-000">
      {/* Header */}
      <div className="flex items-center justify-between px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300">
        <button type="button" onClick={() => navigate(-1)} className="text-base-800" aria-label="Back">
          <HugeiconsIcon icon={ArrowLeft02Icon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
        <span className="flex-1 mx-space-3 text-[15px] font-bold text-base-900 truncate text-center">
          {meta.title}
        </span>
        <button
          type="button"
          onClick={() => setShowSheet(true)}
          className="text-base-800"
          aria-label="More options"
        >
          <HugeiconsIcon icon={MoreHorizontalIcon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>

      {/* Subtitle */}
      <div className="px-space-5 py-space-2 bg-base-000 border-b border-base-200">
        <p className="text-[12px] text-base-500 text-center">
          Updated On {meta.updated}
          {meta.daysLeft > 0 && (
            <span className="text-base-700 font-medium"> • {meta.daysLeft} day{meta.daysLeft !== 1 ? 's' : ''} left</span>
          )}
          {meta.daysLeft === 0 && (
            <span className="font-medium" style={{ color: '#047857' }}> • Completed</span>
          )}
        </p>
      </div>

      {/* Road visualization */}
      <div className="flex-1 overflow-hidden">
        <MilestoneRoad />
      </div>

      {/* Bottom sheet */}
      {showSheet && (
        <BottomSheet onClose={() => setShowSheet(false)} />
      )}
    </div>
  )
}
