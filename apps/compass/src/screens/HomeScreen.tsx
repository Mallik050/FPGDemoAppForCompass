import { useNavigate } from 'react-router-dom'
import { Avatar, AvatarGroup } from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Notification01Icon,
  ArrowRight01Icon,
  ArrowDown01Icon,
} from '@hugeicons/core-free-icons'
import { FairPriceLogo } from '../components/FairPriceLogo'

const PRIMARY = '#004181'

// ── Top Bar ───────────────────────────────────────────────────────────────────

function TopBar({ onAvatarPress, onBellPress }: { onAvatarPress: () => void; onBellPress: () => void }) {
  return (
    <div className="flex items-center justify-between px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300">
      <button type="button" onClick={onAvatarPress} className="w-9 h-9 rounded-full overflow-hidden shrink-0" aria-label="Open profile">
        <Avatar size={32} name="Jithu Varghese" />
      </button>
      <FairPriceLogo />
      <button type="button" onClick={onBellPress} className="w-9 h-9 flex items-center justify-center relative text-base-800" aria-label="Notifications">
        <HugeiconsIcon icon={Notification01Icon} size={22} color="currentColor" strokeWidth={1.5} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error-400 border border-base-000" />
      </button>
    </div>
  )
}

// ── Balance Card ──────────────────────────────────────────────────────────────

function BalanceCard() {
  return (
    <div className="mx-space-5 bg-base-000 rounded-md px-space-5 py-space-4 shadow-elevation-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-2">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="7" fill="#FFB200" />
            <circle cx="7" cy="7" r="4" fill="#FFA100" />
            <circle cx="7" cy="7" r="2" fill="#FFD166" />
          </svg>
          <span className="text-[10px] font-semibold text-base-500 tracking-[0.12em] uppercase">Balance</span>
        </div>
        <span className="text-[22px] font-bold text-base-900 tracking-tight leading-none tabular-nums">34,26,700</span>
      </div>
      <p className="text-[10px] text-base-500 mt-[6px]">Balance is paid out with payroll</p>
    </div>
  )
}

// ── Team Performance ──────────────────────────────────────────────────────────

function TeamPerformanceRow({ onPress }: { onPress: () => void }) {
  return (
    <div className="mx-space-5 bg-base-000 rounded-md shadow-elevation-1 overflow-hidden">
      <div className="px-space-5 py-space-3 flex items-center gap-space-3">
        <div className="flex-1">
          <p className="text-[14px] font-semibold text-base-900">My Team Performance</p>
        </div>
        <AvatarGroup
          users={[
            { name: 'Chris Glasser' },
            { name: 'Alex Buckmaster' },
            { name: 'Daniel Hamilton' },
            { name: 'Katie Sims' },
            { name: 'Eddie Lake' },
          ]}
          size={24}
          max={2}
        />
        <button type="button" onClick={onPress} className="w-7 h-7 flex items-center justify-center" aria-label="View team">
          <HugeiconsIcon icon={ArrowRight01Icon} size={18} color="var(--color-base-500)" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}

// ── KPI Progress Card ─────────────────────────────────────────────────────────

interface KpiProgressCardProps {
  title: string
  actuals: number
  budget: number
}

function KpiProgressCard({ title, actuals, budget }: KpiProgressCardProps) {
  const pct = Math.min(100, (budget / actuals) * 100)
  const achievementLabel = `${Math.round((budget / actuals) * 100)}%`
  const remaining = actuals - budget

  return (
    <div className="bg-base-000 rounded-md px-space-5 py-space-4 shadow-elevation-1">
      <span className="text-[9px] font-semibold text-base-500 uppercase tracking-widest">{title}</span>
      <div className="flex items-baseline justify-between mt-space-2">
        <div className="flex items-baseline gap-space-2">
          <span className="text-[24px] font-bold text-base-900 leading-none tabular-nums">{budget.toLocaleString()}</span>
          <span className="text-body-sm text-base-500">/ {actuals.toLocaleString()}</span>
        </div>
        <span className="text-body-sm text-base-600">{achievementLabel} achievement</span>
      </div>
      <div className="mt-space-3 h-[5px] rounded-full bg-base-300 overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: PRIMARY }} />
      </div>
      <div className="flex items-center justify-between mt-space-1">
        <span className="text-[9px] text-base-500">0</span>
        {remaining <= 0 ? (
          <span className="text-[9px] font-medium" style={{ color: '#047857' }}>✓ Target met</span>
        ) : (
          <span className="text-[9px] text-base-500">{remaining.toLocaleString()} to go</span>
        )}
      </div>
    </div>
  )
}

// ── KPI Metric Card (two key-value pairs side by side) ────────────────────────

interface KpiMetricCardProps {
  title: string
  metrics: { label: string; value: string | number }[]
}

function KpiMetricCard({ title, metrics }: KpiMetricCardProps) {
  return (
    <div className="bg-base-000 rounded-md px-space-5 py-space-4 shadow-elevation-1">
      <span className="text-[9px] font-semibold text-base-500 uppercase tracking-widest">{title}</span>
      <div className="flex gap-space-4 mt-space-3">
        {metrics.map(m => (
          <div key={m.label} className="flex-1">
            <p className="text-[9px] text-base-500 uppercase tracking-wide">{m.label}</p>
            <p className="text-[22px] font-bold text-base-900 tabular-nums leading-tight mt-[2px]">{m.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Earned Incentives ─────────────────────────────────────────────────────────

function EarnedIncentives() {
  const data = [
    { month: 'Apr', value: 8000 },
    { month: 'May', value: 12000 },
    { month: 'Jun', value: 6500 },
    { month: 'Jul', value: 15000 },
    { month: 'Aug', value: 9500 },
    { month: 'Sep', value: 17000 },
  ]
  const max = 20000
  const ticks = [0, 5000, 10000, 15000, 20000]

  return (
    <div className="bg-base-000 rounded-md px-space-5 py-space-4 shadow-elevation-1">
      <div className="flex items-center justify-between mb-space-4">
        <span className="text-heading-h4 text-base-900 font-semibold">Earned Incentives</span>
        <button type="button" className="flex items-center gap-space-1 text-body-sm text-base-600 font-medium">
          2025-26
          <HugeiconsIcon icon={ArrowDown01Icon} size={14} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>
      <div className="flex items-end gap-space-2 h-[72px]">
        {data.map(d => (
          <div key={d.month} className="flex-1">
            <div className="w-full rounded-sm" style={{ height: `${(d.value / max) * 64}px`, backgroundColor: PRIMARY, opacity: 0.85 }} />
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-space-2">
        {ticks.map(t => (
          <span key={t} className="text-[9px] text-base-500 tabular-nums">{t === 0 ? '0' : `${t / 1000}k`}</span>
        ))}
      </div>
    </div>
  )
}

// ── Your Performance ──────────────────────────────────────────────────────────

function YourPerformance({ onPlanPress }: { onPlanPress: (id: string) => void }) {
  const cards = [
    {
      id: 'store-gp',
      title: 'Incentive - Store GP with HSE',
      rows: [
        { label: 'Store GP Actual', value: '638,000' },
        { label: 'Store GP Budget', value: '580,000' },
        { label: 'Store GP Above Budget', value: '58,000' },
        { label: 'Store GP Above Budget 10%', value: '5,800' },
      ],
    },
    {
      id: 'sales-nps',
      title: 'Incentive - Sales|NPS|COL Q1 26',
      rows: [
        { label: 'Store Sales Ach %', value: '91' },
        { label: 'Store NPS Score', value: '75' },
        { label: 'COL Actual %', value: '10' },
        { label: 'COL Target %', value: '13' },
      ],
    },
  ]

  return (
    <div className="px-space-5 flex flex-col gap-space-3">
      <h2 className="text-heading-h4 text-base-900 font-semibold">Your Performance</h2>
      <div className="flex gap-space-3 overflow-x-auto no-scrollbar pb-space-1">
        {cards.map(card => (
          <div key={card.id} className="flex-shrink-0 w-[200px] bg-base-000 rounded-md p-space-4 shadow-elevation-1">
            <button
              type="button"
              onClick={() => onPlanPress(card.id)}
              className="flex items-center gap-space-1 text-body-sm font-semibold mb-space-3 text-left"
              style={{ color: PRIMARY }}
            >
              <span className="leading-tight">{card.title}</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} color={PRIMARY} strokeWidth={2} />
            </button>
            {card.rows.map(row => (
              <p key={row.label} className="text-[11px] text-base-700 mb-space-1">
                {row.label} = <span className="font-bold text-base-900">{row.value}</span>
              </p>
            ))}
            <button type="button" className="text-[11px] font-semibold mt-space-2" style={{ color: PRIMARY }}>
              View Transactions
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Your Escalations ──────────────────────────────────────────────────────────

function YourEscalations({ onPress }: { onPress: () => void }) {
  const items = [
    { label: 'ACTIVE',         value: 2 },
    { label: 'RE-ESCALATIONS', value: 1 },
    { label: 'CLOSED',         value: 3 },
  ]
  return (
    <div className="px-space-5 flex flex-col gap-space-3">
      <h2 className="text-heading-h4 text-base-900 font-semibold">Your Escalations</h2>
      <div className="flex gap-space-3">
        {items.map(item => (
          <button
            key={item.label}
            type="button"
            onClick={onPress}
            className="flex-1 bg-base-000 rounded-md px-space-3 py-space-4 shadow-elevation-1 text-left"
          >
            <p className="text-[9px] font-semibold text-base-500 uppercase tracking-wide">{item.label}</p>
            <p className="text-[22px] font-bold text-base-900 mt-space-1 tabular-nums">{item.value}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Your Recent Badges ────────────────────────────────────────────────────────

function YourRecentBadges() {
  return (
    <div className="px-space-5 flex flex-col gap-space-3">
      <h2 className="text-heading-h4 text-base-900 font-semibold">Your Recent Badges</h2>
      <div className="rounded-md p-space-5 flex items-center justify-between" style={{ backgroundColor: '#E8EDF2' }}>
        <p className="text-body-sm text-base-600">Complete your task to earn badges</p>
        <span className="text-[36px] opacity-60">🏆</span>
      </div>
    </div>
  )
}

// ── Main Screen ───────────────────────────────────────────────────────────────

export function HomeScreen() {
  const navigate = useNavigate()

  return (
    <>
      <TopBar
        onAvatarPress={() => navigate('/profile')}
        onBellPress={() => navigate('/notifications')}
      />
      <div className="flex flex-col gap-space-4 pt-space-4 pb-space-8">
        <BalanceCard />
        <TeamPerformanceRow onPress={() => navigate('/team-performance')} />

        {/* KPIs In Focus */}
        <div className="flex flex-col gap-space-3 px-space-5">
          <h2 className="text-[14px] font-medium text-base-900">KPIs In Focus</h2>
          <KpiProgressCard
            title="Store GP - Actuals vs Budget"
            actuals={638000}
            budget={580000}
          />
          <KpiProgressCard
            title="Store GP above Budget - Actuals vs Budget"
            actuals={58000}
            budget={5800}
          />
          <KpiMetricCard
            title="Sales & NPS"
            metrics={[
              { label: 'Store Sales Ach %', value: 91 },
              { label: 'Store NPS Score', value: 75 },
            ]}
          />
          <KpiMetricCard
            title="COL"
            metrics={[
              { label: 'COL Actual %', value: 10 },
              { label: 'COL Target %', value: 13 },
            ]}
          />
        </div>

        {/* Earned Incentives */}
        <div className="px-space-5"><EarnedIncentives /></div>

        {/* Your Performance */}
        <YourPerformance onPlanPress={id => navigate(`/plans/${id}`)} />

        {/* Your Escalations */}
        <YourEscalations onPress={() => navigate('/escalations')} />

        {/* Your Recent Badges */}
        <YourRecentBadges />
      </div>
    </>
  )
}
