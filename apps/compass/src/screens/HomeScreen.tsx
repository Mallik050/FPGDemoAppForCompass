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
  Cancel01Icon,
  Logout01Icon,
} from '@hugeicons/core-free-icons'

// ── Top Bar ───────────────────────────────────────────────────────────────────

function TopBar({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <div className="flex items-center justify-between px-space-5 h-[56px] shrink-0" style={{ background: '#EFF2F5' }}>
      <button type="button" onClick={onMenuOpen} className="w-9 h-9 flex items-center justify-center text-base-800">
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

// ── Main Screen ───────────────────────────────────────────────────────────────

export function HomeScreen() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [expanded, setExpanded] = useState(true)

  return (
    <>
      {menuOpen && (
        <div className="absolute inset-0 z-50 bg-black/40" onClick={() => setMenuOpen(false)}>
          <div
            className="absolute left-0 top-0 bottom-0 w-[280px] bg-base-000 shadow-elevation-3"
            onClick={e => e.stopPropagation()}
          >
            <LeftMenu onClose={() => setMenuOpen(false)} onNavigate={navigate} />
          </div>
        </div>
      )}

      <TopBar onMenuOpen={() => setMenuOpen(true)} />

      {/* Page scroll area — uniform px-space-5 gutter, gap-space-7 (24px) between sections */}
      <div className="flex flex-col gap-space-7 px-space-5 pb-space-8">
        <GreetingBanner />

        {/* Promo */}
        <PromoCard
          variant="purple"
          title="Unlock More with Your Perks"
          subtitle="Explore exclusive benefits designed to support you."
          action={<Button size="xs" variant="white">Explore</Button>}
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
          action={<Button size="xs" variant="white">Play Now</Button>}
        />
      </div>
    </>
  )
}

// ── Left Menu ─────────────────────────────────────────────────────────────────

function LeftMenu({ onClose, onNavigate }: { onClose: () => void; onNavigate: (path: string) => void }) {
  const menuItems = [
    { icon: '🏠', label: 'Home',        path: '/' },
    { icon: '📋', label: 'Plans',       path: '/plans' },
    { icon: '🏆', label: 'Leaderboard', path: '/leaderboard' },
    { icon: '👥', label: 'Groups',      path: '/groups' },
    { icon: '🎁', label: 'Perks Store', path: '/perks' },
    { icon: '💰', label: 'Nominations', path: '/nominations' },
    { icon: '📊', label: 'Reports',     path: '/reports' },
    { icon: '⚙️', label: 'Settings',    path: '/settings' },
  ]

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-space-4 px-space-6 pt-[56px] pb-space-6 border-b border-base-200">
        <Avatar size={48} name="Jithu Varghese" />
        <div className="flex-1 min-w-0">
          <p className="text-label-lg font-semibold text-base-900 truncate">Jithu Varghese</p>
          <p className="text-body-sm text-base-600 truncate">Product Designer · Design</p>
        </div>
        <button type="button" onClick={onClose} className="shrink-0 text-base-500 p-space-1">
          <HugeiconsIcon icon={Cancel01Icon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-space-3">
        {menuItems.map(({ icon, label, path }) => (
          <button
            key={path}
            type="button"
            onClick={() => { onClose(); onNavigate(path) }}
            className="flex items-center gap-space-4 w-full px-space-6 h-[52px] hover:bg-base-100 transition-colors text-left"
          >
            <span className="text-[18px] leading-none w-6 text-center">{icon}</span>
            <span className="text-label-lg text-base-800 font-medium">{label}</span>
          </button>
        ))}
      </nav>

      <div className="px-space-6 py-space-6 border-t border-base-200">
        <button
          type="button"
          onClick={() => onNavigate('/login')}
          className="flex items-center gap-space-3 text-error-400"
        >
          <HugeiconsIcon icon={Logout01Icon} size={18} color="currentColor" strokeWidth={1.5} />
          <span className="text-label-md font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  )
}
