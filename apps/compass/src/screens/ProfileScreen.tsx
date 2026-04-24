import { useNavigate } from 'react-router-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowLeft02Icon,
  ArrowRight01Icon,
  ArrowDown01Icon,
  MagicWand01Icon,
  Idea01Icon,
  HelpCircleIcon,
  Logout01Icon,
} from '@hugeicons/core-free-icons'
import { Avatar } from '@compass/design-system'

// ── Avatar with completion ring + % badge ─────────────────────────────────────

function ProfileRingAvatar({ name, completion = 60 }: { name: string; completion?: number }) {
  const size = 76, cx = 38, cy = 38, r = 34
  const circ = 2 * Math.PI * r
  const dash = (completion / 100) * circ

  return (
    <div className="relative shrink-0" style={{ width: 76, height: 76 }}>
      <svg width={size} height={size} className="absolute inset-0" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E7E5E4" strokeWidth={3} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#0EB072" strokeWidth={3}
          strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Avatar size={60} name={name} />
      </div>
      <div className="absolute bottom-0 left-[10px] bg-base-000 border border-[#F5F5F4] h-5 px-space-2 rounded-full flex items-center justify-center">
        <span className="text-[12px] font-medium text-base-800 leading-none">{completion}%</span>
      </div>
    </div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────

const MENU_ROWS = [
  { label: 'Socials',         expandable: true },
  { label: 'Recognitions',    expandable: true },
  { label: 'Surveys',         expandable: true },
  { label: 'Benefits',        expandable: true },
  { label: 'Gift',            expandable: false },
  { label: 'Reports & Admin', expandable: false },
]

const ACCOUNT_ROWS = ['Account Statement', 'Settings', 'Support']

const COPILOT_CHIPS = [
  { icon: Idea01Icon,        label: 'Tips to boost responses' },
  { icon: HelpCircleIcon,    label: 'My recognition history?' },
  { icon: Idea01Icon,        label: 'See past recognitions' },
]

// ── Screen ────────────────────────────────────────────────────────────────────

export function ProfileScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-full" style={{ background: '#F5F5F4' }}>

      {/* Header */}
      <div className="flex items-center h-[56px] px-space-5 shrink-0" style={{ background: '#EFF2F5' }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center text-base-800"
          aria-label="Go back"
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} size={22} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex flex-col gap-[10px] px-space-5 pt-[10px] pb-space-8">

        {/* ── Profile card ── */}
        <button
          type="button"
          className="bg-base-000 rounded-[8px] p-space-5 flex items-center gap-space-4 w-full text-left hover:bg-base-100 transition-colors"
        >
          <ProfileRingAvatar name="Jithu Varghese" completion={60} />
          <div className="flex-1 min-w-0">
            <p className="text-[16px] font-bold text-base-900 leading-snug">Jithu Varghese</p>
            <p className="text-[14px] text-base-700 mt-[2px]">jithu@greythr.com</p>
            <div className="flex items-center gap-[6px] mt-[2px]">
              <span className="text-[14px] text-base-700">Product Designer</span>
              <span className="w-1 h-1 rounded-full bg-base-400 shrink-0" />
              <span className="text-[14px] text-base-700">Design</span>
            </div>
          </div>
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} color="#A8A29E" strokeWidth={1.5} />
        </button>

        {/* ── Copilot card ── */}
        <div className="bg-base-000 rounded-[8px] p-space-5 border border-[#F5F5F4] flex flex-col gap-[10px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-space-2">
              <HugeiconsIcon icon={MagicWand01Icon} size={14} color="#8B5CF6" strokeWidth={1.5} />
              <span className="text-[14px] font-semibold text-base-900">Copilot</span>
            </div>
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} color="#A8A29E" strokeWidth={1.5} />
          </div>
          <p className="text-[12px] text-base-700 leading-[18px]">
            Instant answers, ideas and solutions through natural AI conversation
          </p>
          <div className="flex gap-[10px] overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            {COPILOT_CHIPS.map(({ icon, label }) => (
              <button
                key={label}
                type="button"
                className="flex items-center gap-[4px] px-[10px] py-[8px] bg-base-000 border border-base-300/60 rounded-[8px] text-[12px] text-base-900 whitespace-nowrap shrink-0 hover:bg-base-100 transition-colors"
                style={{ letterSpacing: '0.15px' }}
              >
                <HugeiconsIcon icon={icon} size={14} color="currentColor" strokeWidth={1.5} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Menu card ── */}
        <div className="bg-base-000 rounded-[8px] px-space-5 py-[14px] flex flex-col gap-[12px]">
          {MENU_ROWS.map(({ label, expandable }) => (
            <button
              key={label}
              type="button"
              className="flex items-center justify-between h-[32px] w-full hover:bg-base-100 rounded-md px-space-1 transition-colors"
            >
              <span className="text-[14px] text-base-900">{label}</span>
              {expandable && (
                <HugeiconsIcon icon={ArrowDown01Icon} size={16} color="#A8A29E" strokeWidth={1.5} />
              )}
            </button>
          ))}
        </div>

        {/* ── Account card ── */}
        <div className="bg-base-000 rounded-[8px] px-space-5 py-[14px] border border-[#F5F5F4] flex flex-col gap-[12px]">
          <button type="button" className="flex items-center justify-between h-[32px] w-full hover:bg-base-100 rounded-md px-space-1 transition-colors">
            <span className="text-[14px] text-base-900">Order History</span>
            <span className="bg-[#E8F0F8] text-[#004181] text-[12px] font-medium px-space-2 h-6 rounded-full flex items-center">
              2 Orders
            </span>
          </button>
          {ACCOUNT_ROWS.map(item => (
            <button key={item} type="button" className="flex items-center h-[32px] w-full text-left hover:bg-base-100 rounded-md px-space-1 transition-colors">
              <span className="text-[14px] text-base-900">{item}</span>
            </button>
          ))}
        </div>

        {/* ── Logout card ── */}
        <div className="bg-base-000 rounded-[8px] p-space-5 border border-[#F5F5F4]">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="flex items-center gap-space-4 w-full hover:opacity-80 transition-opacity"
          >
            <HugeiconsIcon icon={Logout01Icon} size={18} color="#F04438" strokeWidth={1.5} />
            <span className="text-[14px] font-medium text-error-400">Logout</span>
          </button>
        </div>

      </div>
    </div>
  )
}
