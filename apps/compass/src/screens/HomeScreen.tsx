import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  SectionHeader,
  PromoCard,
  SalesIncentivesCard,
  LeaderboardWinnersCard,
  CelebrationRow,
  Avatar,
  Button,
} from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Menu01Icon,
  Notification01Icon,
  Dollar01Icon,
  Target01Icon,
  ArrowRight01Icon,
  ArrowDown01Icon,
  MagicWand01Icon,
  Idea01Icon,
  HelpCircleIcon,
  Logout01Icon,
} from '@hugeicons/core-free-icons'

// ── Top Bar ───────────────────────────────────────────────────────────────────

function TopBar({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <div className="flex items-center justify-between px-space-5 h-[56px] shrink-0" style={{ background: '#EFF2F5' }}>
      <button type="button" onClick={onMenuOpen} className="w-9 h-9 flex items-center justify-center text-base-800" aria-label="Open profile">
        <HugeiconsIcon icon={Menu01Icon} size={22} color="currentColor" strokeWidth={1.5} />
      </button>

      <div className="flex items-center gap-space-2">
        <div className="w-7 h-7 rounded-lg bg-[#035BFF] flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="5" stroke="white" strokeWidth="1.5" fill="none" />
            <circle cx="8" cy="8" r="2" fill="white" />
          </svg>
        </div>
        <span className="text-heading-h4 text-base-900 font-bold">Compass</span>
      </div>

      <button type="button" className="w-9 h-9 flex items-center justify-center relative text-base-800">
        <HugeiconsIcon icon={Notification01Icon} size={22} color="currentColor" strokeWidth={1.5} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error-400 border border-[#EFF2F5]" />
      </button>
    </div>
  )
}

// ── Greeting Banner ───────────────────────────────────────────────────────────

function GreetingBanner() {
  return (
    <div className="flex items-center justify-between px-space-5 pt-space-5 pb-space-2">
      <div>
        <p className="text-body-sm text-base-600">Good morning,</p>
        <h2 className="text-heading-h3 text-base-900 font-bold">Jithu Varghese 👋</h2>
      </div>
      <Avatar size={48} name="Jithu Varghese" />
    </div>
  )
}

// ── Points Card (dark gradient) ───────────────────────────────────────────────

function PointsCard() {
  return (
    <div
      className="mx-space-5 rounded-md p-space-5 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #035BFF 0%, #172654 100%)' }}
    >
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white opacity-[0.06]" />
      <div className="absolute -right-12 bottom-0 w-24 h-24 rounded-full bg-white opacity-[0.04]" />

      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-[11px] text-white opacity-70 font-medium mb-space-1">My Points Balance</p>
          <p className="text-[28px] font-bold text-white leading-none tabular-nums">2,34,122</p>
          <p className="text-[11px] text-white opacity-60 mt-space-1">≈ INR 2,980</p>
        </div>
        <Button size="sm" variant="white" onClick={() => {}}>
          Shop Now
        </Button>
      </div>

      <div className="relative z-10 flex gap-space-6 mt-space-5 pt-space-5 border-t border-white/20">
        <div>
          <p className="text-[10px] text-white opacity-60 mb-space-1">Earned this month</p>
          <p className="text-label-lg font-bold text-white">+1,200</p>
        </div>
        <div>
          <p className="text-[10px] text-white opacity-60 mb-space-1">Redeemed</p>
          <p className="text-label-lg font-bold text-white">800</p>
        </div>
        <div>
          <p className="text-[10px] text-white opacity-60 mb-space-1">Expiring soon</p>
          <p className="text-label-lg font-bold text-[#FFB200]">500</p>
        </div>
      </div>
    </div>
  )
}

// ── Quick Benefits ────────────────────────────────────────────────────────────

function QuickBenefits() {
  const items = [
    { emoji: '🛍', label: 'Perks Store' },
    { emoji: '💰', label: 'Early Salary' },
    { emoji: '💻', label: 'Lease Device' },
    { emoji: '🏥', label: 'Insurance' },
  ]
  return (
    <div className="grid grid-cols-4 gap-space-3">
      {items.map(({ emoji, label }) => (
        <button
          key={label}
          type="button"
          className="flex flex-col items-center gap-space-2 px-space-2 py-space-4 bg-base-000 rounded-md shadow-elevation-1"
        >
          <span className="text-[22px] leading-none">{emoji}</span>
          <span className="text-[10px] font-semibold text-base-700 text-center leading-tight">{label}</span>
        </button>
      ))}
    </div>
  )
}

// ── Earnings Summary ──────────────────────────────────────────────────────────

function EarningsSummary() {
  return (
    <div className="grid grid-cols-2 gap-space-4">
      <div className="bg-base-000 rounded-md p-space-5 shadow-elevation-1">
        <div className="flex items-center gap-space-2 mb-space-3">
          <span className="w-7 h-7 rounded-lg bg-success-000 flex items-center justify-center shrink-0 text-success-400">
            <HugeiconsIcon icon={Dollar01Icon} size={14} color="currentColor" strokeWidth={1.5} />
          </span>
          <span className="text-[11px] text-base-600 font-medium leading-tight">Total Earnings</span>
        </div>
        <p className="text-heading-h3 font-bold text-base-900">₹43,000</p>
        <p className="text-[10px] text-success-400 font-medium mt-space-1">+12% vs last month</p>
      </div>

      <div className="bg-base-000 rounded-md p-space-5 shadow-elevation-1">
        <div className="flex items-center gap-space-2 mb-space-3">
          <span className="w-7 h-7 rounded-lg bg-[#EEF3FF] flex items-center justify-center shrink-0 text-primary-400">
            <HugeiconsIcon icon={Target01Icon} size={14} color="currentColor" strokeWidth={1.5} />
          </span>
          <span className="text-[11px] text-base-600 font-medium leading-tight">Achievement</span>
        </div>
        <p className="text-heading-h3 font-bold text-base-900">95%</p>
        <p className="text-[10px] text-[#035BFF] font-medium mt-space-1">Target: ₹2,34,000</p>
      </div>
    </div>
  )
}

// ── Trend Chart ───────────────────────────────────────────────────────────────

function TrendChart() {
  const points = [40, 55, 45, 70, 65, 80, 75, 90, 85, 95]
  const w = 260, h = 60
  const maxV = Math.max(...points), minV = Math.min(...points)
  const pts = points.map((v, i) => {
    const x = (i / (points.length - 1)) * w
    const y = h - ((v - minV) / (maxV - minV)) * (h - 8) - 4
    return `${x},${y}`
  }).join(' ')

  return (
    <div className="bg-base-000 rounded-md p-space-5 shadow-elevation-1">
      <div className="flex items-center justify-between mb-space-4">
        <span className="text-label-md font-semibold text-base-900">Performance Trend</span>
        <span className="text-[10px] text-base-500 bg-base-200 px-space-3 py-space-1 rounded-full">Last 10 months</span>
      </div>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-[60px]">
        <defs>
          <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#035BFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#035BFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline points={pts} fill="none" stroke="#035BFF" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <polygon points={`0,${h} ${pts} ${w},${h}`} fill="url(#trendGrad)" />
      </svg>
    </div>
  )
}

// ── Profile ring avatar (60px + arc + % badge) ───────────────────────────────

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
      {/* % badge */}
      <div className="absolute bottom-0 left-[10px] bg-base-000 border border-[#F5F5F4] h-5 px-space-2 rounded-full flex items-center justify-center">
        <span className="text-[12px] font-medium text-base-800 leading-none">{completion}%</span>
      </div>
    </div>
  )
}

// ── Menu row (h-32, label + optional chevron) ────────────────────────────────

const MENU_ROWS = [
  { label: 'Socials',         expandable: true },
  { label: 'Recognitions',    expandable: true },
  { label: 'Surveys',         expandable: true },
  { label: 'Benefits',        expandable: true },
  { label: 'Gift',            expandable: false },
  { label: 'Reports & Admin', expandable: false },
]

const ACCOUNT_ROWS = ['Account Statement', 'Settings', 'Support']

// ── Profile Bottom Sheet ──────────────────────────────────────────────────────

function ProfileSheet({ onClose, onNavigate }: { onClose: () => void; onNavigate: (path: string) => void }) {
  return (
    <div
      className="bg-[#F5F5F4] rounded-t-[16px] overflow-hidden"
      style={{ maxHeight: '88vh', overflowY: 'auto' }}
      onClick={e => e.stopPropagation()}
    >
      {/* Drag handle */}
      <div className="flex justify-center pt-space-3 pb-[2px] sticky top-0 bg-[#F5F5F4]">
        <div className="w-10 h-1 rounded-full bg-base-300" />
      </div>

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
            {[
              { icon: Idea01Icon, label: 'Tips to boost responses' },
              { icon: HelpCircleIcon, label: 'My recognition history?' },
              { icon: Idea01Icon, label: 'See past recognitions' },
            ].map(({ icon, label }) => (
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
              className="flex items-center justify-between h-[32px] w-full hover:bg-base-100 transition-colors rounded-md px-space-1"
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
            <span className="bg-[#E0EDFE] text-[#1D4ED8] text-[12px] font-medium px-space-2 h-6 rounded-full flex items-center">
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
            onClick={() => { onClose(); onNavigate('/login') }}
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

// ── Main Screen ───────────────────────────────────────────────────────────────

export function HomeScreen() {
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState(true)
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <>
      {sheetOpen && (
        <div
          className="absolute inset-0 z-50 flex flex-col justify-end bg-black/40"
          onClick={() => setSheetOpen(false)}
        >
          <ProfileSheet onClose={() => setSheetOpen(false)} onNavigate={navigate} />
        </div>
      )}

      <TopBar onMenuOpen={() => setSheetOpen(true)} />

      {/* Page scroll area — uniform px-space-5 gutter, gap-space-7 (24px) between sections */}
      <div className="flex flex-col gap-space-7 px-space-5 pb-space-8">
        <GreetingBanner />

        {/* Promo */}
        <PromoCard
          variant="purple"
          title="Unlock More with Your Perks"
          subtitle="Explore exclusive benefits designed to support you."
          action={<Button size="sm" variant="white">Explore</Button>}
        />

        {/* Points — full bleed of gutter */}
        <div className="-mx-space-5">
          <PointsCard />
        </div>

        {/* Benefits */}
        <section>
          <SectionHeader title="Benefits" onSeeAll={() => {}} className="mb-space-4" />
          <QuickBenefits />
        </section>

        {/* This Month */}
        <section>
          <SectionHeader title="This Month" className="mb-space-4" />
          <EarningsSummary />
        </section>

        {/* Trend */}
        <TrendChart />

        {/* My Plans */}
        <section>
          <SectionHeader title="My Plans" onSeeAll={() => navigate('/plans')} className="mb-space-4" />
          <SalesIncentivesCard
            title="Sales Q1 2025-26 Incentives"
            pills={['0 Days left', 'Achievement % < 125']}
            achieved={222000}
            target={234000}
            stats={[
              [
                { label: 'Total earnings', value: '₹43,000' },
                { label: 'Achievement%', value: '95%' },
              ],
              [
                { label: 'Base Incentives', value: '₹35,000' },
                { label: 'Bonus', value: '₹8,000' },
              ],
            ]}
            expanded={expanded}
            onToggle={() => setExpanded(v => !v)}
          />
        </section>

        {/* Leaderboard */}
        <section>
          <SectionHeader title="Top Performers" onSeeAll={() => navigate('/leaderboard')} className="mb-space-4" />
          <LeaderboardWinnersCard
            month="March 2025"
            winners={[
              { name: 'Jithu Varghese', role: 'Product Designer',  points: 760 },
              { name: 'Pranav Varma',   role: 'UX Architect',       points: 720 },
              { name: 'Siddharth Jha',  role: 'Software Engineer',  points: 690 },
            ]}
          />
        </section>

        {/* Celebrations */}
        <section>
          <SectionHeader title="Celebrations" count={2} onSeeAll={() => {}} className="mb-space-4" />
          <div className="bg-base-000 rounded-md overflow-hidden shadow-elevation-1 divide-y divide-base-200">
            <CelebrationRow name="Joan Westenberg" eventLabel="🎉 5 Years Work Anniversary" onWish={() => {}} />
            <CelebrationRow name="Sarah Johnson"   eventLabel="🎂 Birthday Today!" onWish={() => {}} />
          </div>
        </section>

        {/* Games promo */}
        <PromoCard
          variant="darkSlate"
          title="Play and Enjoy Office Games!"
          subtitle="Boost your mood, connect with teammates and have fun!"
          action={<Button size="sm" variant="white">Play Now</Button>}
        />
      </div>
    </>
  )
}

