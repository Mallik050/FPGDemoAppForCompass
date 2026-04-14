import { useNavigate } from 'react-router-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowLeft02Icon,
  ArrowRight01Icon,
  MagicWand01Icon,
  UserMultipleIcon,
  Award01Icon,
  Task01Icon,
  FavouriteIcon,
  GiftIcon,
  Analytics01Icon,
  ShoppingBag01Icon,
  Invoice01Icon,
  Settings01Icon,
  CustomerSupportIcon,
  Logout01Icon,
} from '@hugeicons/core-free-icons'
import { Avatar } from '@compass/design-system'

// ── Avatar with profile completion ring ───────────────────────────────────────

function ProfileAvatar({ name, completion = 60 }: { name: string; completion?: number }) {
  const size = 76
  const cx = size / 2
  const cy = size / 2
  const r = 34
  const circumference = 2 * Math.PI * r
  const dash = (completion / 100) * circumference
  const gap = circumference - dash

  return (
    <div className="relative shrink-0" style={{ width: size, height: size, margin: '-2px' }}>
      <svg
        width={size}
        height={size}
        className="absolute inset-0"
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E7E5E4" strokeWidth={3} />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#035BFF"
          strokeWidth={3}
          strokeDasharray={`${dash} ${gap}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Avatar size={60} name={name} />
      </div>
    </div>
  )
}

// ── Menu row ──────────────────────────────────────────────────────────────────

interface RowProps {
  icon: React.ReactNode
  label: string
  trailing?: React.ReactNode
  onClick?: () => void
}

function Row({ icon, label, trailing, onClick }: RowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-space-4 w-full h-[52px] px-space-5 hover:bg-base-100 transition-colors text-left"
    >
      <span className="w-5 h-5 flex items-center justify-center shrink-0 text-base-700">
        {icon}
      </span>
      <span className="flex-1 text-label-lg text-base-900">{label}</span>
      <span className="shrink-0 text-base-500">
        {trailing ?? (
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} color="currentColor" strokeWidth={1.5} />
        )}
      </span>
    </button>
  )
}

// ── Main screen ───────────────────────────────────────────────────────────────

export function ProfileScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-full" style={{ background: '#F5F5F4' }}>
      {/* Header */}
      <div
        className="flex items-center h-[56px] px-space-5 shrink-0"
        style={{ background: '#EFF2F5' }}
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center text-base-800"
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} size={22} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex flex-col gap-[10px] px-space-5 pt-[10px] pb-space-8">

        {/* ── Profile card ── */}
        <div className="bg-base-000 rounded-md overflow-hidden">
          <button
            type="button"
            className="flex items-center gap-space-4 w-full px-space-5 py-space-5 hover:bg-base-100 transition-colors"
          >
            <ProfileAvatar name="Jithu Varghese" completion={60} />
            <div className="flex-1 min-w-0 text-left">
              <p className="text-label-lg font-bold text-base-900 truncate">Jithu Varghese</p>
              <p className="text-body-sm text-base-700 truncate">jithu@greythr.com</p>
              <div className="flex items-center gap-space-2 mt-space-1">
                <span className="text-body-sm text-base-600">Product Designer</span>
                <span className="w-1 h-1 rounded-full bg-base-400 shrink-0" />
                <span className="text-body-sm text-base-600 truncate">Design</span>
              </div>
              <p className="text-[10px] text-primary-400 font-medium mt-space-1">
                60% profile complete
              </p>
            </div>
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} color="#A8A29E" strokeWidth={1.5} />
          </button>
        </div>

        {/* ── Copilot card ── */}
        <div className="bg-base-000 rounded-md px-space-5 py-space-5">
          <div className="flex items-center justify-between mb-space-3">
            <div className="flex items-center gap-space-3">
              <span className="w-7 h-7 rounded-lg bg-[#EEF3FF] flex items-center justify-center text-primary-400 shrink-0">
                <HugeiconsIcon
                  icon={MagicWand01Icon}
                  size={16}
                  color="currentColor"
                  strokeWidth={1.5}
                />
              </span>
              <span className="text-label-lg font-semibold text-base-900">Copilot</span>
            </div>
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} color="#A8A29E" strokeWidth={1.5} />
          </div>
          <p className="text-body-sm text-base-600 mb-space-4">
            Your AI assistant for incentives, plans, and performance insights.
          </p>
          <div className="flex flex-wrap gap-space-2">
            {['How am I performing?', 'Upcoming payouts', 'View my plan'].map((chip) => (
              <button
                key={chip}
                type="button"
                className="px-space-3 py-space-2 rounded-md border border-base-300/80 text-label-sm text-base-700 hover:bg-base-100 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* ── Menu card ── */}
        <div className="bg-base-000 rounded-md overflow-hidden divide-y divide-base-300/80">
          <Row
            icon={
              <HugeiconsIcon
                icon={UserMultipleIcon}
                size={18}
                color="currentColor"
                strokeWidth={1.5}
              />
            }
            label="Socials"
          />
          <Row
            icon={
              <HugeiconsIcon icon={Award01Icon} size={18} color="currentColor" strokeWidth={1.5} />
            }
            label="Recognitions"
          />
          <Row
            icon={
              <HugeiconsIcon icon={Task01Icon} size={18} color="currentColor" strokeWidth={1.5} />
            }
            label="Surveys"
          />
          <Row
            icon={
              <HugeiconsIcon
                icon={FavouriteIcon}
                size={18}
                color="currentColor"
                strokeWidth={1.5}
              />
            }
            label="Benefits"
          />
          <Row
            icon={
              <HugeiconsIcon icon={GiftIcon} size={18} color="currentColor" strokeWidth={1.5} />
            }
            label="Gift"
          />
          <Row
            icon={
              <HugeiconsIcon
                icon={Analytics01Icon}
                size={18}
                color="currentColor"
                strokeWidth={1.5}
              />
            }
            label="Reports & Admin"
          />
        </div>

        {/* ── Account card ── */}
        <div className="bg-base-000 rounded-md overflow-hidden divide-y divide-base-300/80">
          <Row
            icon={
              <HugeiconsIcon
                icon={ShoppingBag01Icon}
                size={18}
                color="currentColor"
                strokeWidth={1.5}
              />
            }
            label="Order History"
            trailing={
              <div className="flex items-center gap-space-2">
                <span className="px-space-2 py-[2px] rounded-full bg-[#EEF3FF] text-primary-400 text-label-sm font-medium">
                  2 Orders
                </span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  color="#A8A29E"
                  strokeWidth={1.5}
                />
              </div>
            }
          />
          <Row
            icon={
              <HugeiconsIcon
                icon={Invoice01Icon}
                size={18}
                color="currentColor"
                strokeWidth={1.5}
              />
            }
            label="Account Statement"
          />
          <Row
            icon={
              <HugeiconsIcon
                icon={Settings01Icon}
                size={18}
                color="currentColor"
                strokeWidth={1.5}
              />
            }
            label="Settings"
          />
          <Row
            icon={
              <HugeiconsIcon
                icon={CustomerSupportIcon}
                size={18}
                color="currentColor"
                strokeWidth={1.5}
              />
            }
            label="Support"
          />
        </div>

        {/* ── Logout card ── */}
        <div className="bg-base-000 rounded-md overflow-hidden">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="flex items-center gap-space-4 w-full h-[52px] px-space-5 hover:bg-base-100 transition-colors"
          >
            <HugeiconsIcon icon={Logout01Icon} size={18} color="#F04438" strokeWidth={1.5} />
            <span className="text-label-lg text-error-400 font-medium">Logout</span>
          </button>
        </div>
      </div>
    </div>
  )
}
