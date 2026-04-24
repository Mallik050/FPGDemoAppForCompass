import type { ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Home01Icon,
  BarChartIcon,
  RankingIcon,
  UserGroup02Icon,
} from '@hugeicons/core-free-icons'

// ── Status Bar ────────────────────────────────────────────────────────────────

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 h-[44px] bg-[#EFF2F5] shrink-0">
      <span className="text-[13px] font-semibold text-[#0C0A09]">9:41</span>
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <rect x="0" y="7" width="3" height="5" rx="0.5" fill="#0C0A09" />
          <rect x="4.5" y="4.5" width="3" height="7.5" rx="0.5" fill="#0C0A09" />
          <rect x="9" y="2" width="3" height="10" rx="0.5" fill="#0C0A09" />
          <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" fill="#0C0A09" opacity="0.3" />
        </svg>
        {/* Wifi */}
        <svg width="15" height="12" viewBox="0 0 15 12" fill="none">
          <path d="M7.5 10a1 1 0 100-2 1 1 0 000 2z" fill="#0C0A09" />
          <path d="M4.5 7.5a4.2 4.2 0 016 0" stroke="#0C0A09" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path d="M2 5a7.5 7.5 0 0111 0" stroke="#0C0A09" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path d="M0 2.5A11 11 0 0115 2.5" stroke="#0C0A09" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.4" />
        </svg>
        {/* Battery */}
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
          <rect x="0.5" y="0.5" width="20" height="11" rx="2.5" stroke="#0C0A09" strokeWidth="1" />
          <rect x="2" y="2" width="16" height="8" rx="1.5" fill="#0C0A09" />
          <path d="M22 4v4" stroke="#0C0A09" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  )
}

// ── Bottom Nav ────────────────────────────────────────────────────────────────

const NAV_TABS = [
  { path: '/',            label: 'Home',        icon: Home01Icon },
  { path: '/plans',       label: 'Plans',       icon: BarChartIcon },
  { path: '/leaderboard', label: 'Leaderboard', icon: RankingIcon },
  { path: '/groups',      label: 'Groups',      icon: UserGroup02Icon },
] as const

function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <div
      className="flex items-center justify-around shrink-0 h-[76px] pb-[env(safe-area-inset-bottom)]"
      style={{ background: '#004181' }}
    >
      {NAV_TABS.map(({ path, label, icon }) => {
        const active = location.pathname === path
        const color = active ? '#FFFFFF' : 'rgba(255,255,255,0.5)'
        return (
          <button
            key={path}
            type="button"
            onClick={() => navigate(path)}
            className="flex flex-col items-center gap-[4px] flex-1 pt-2"
          >
            <HugeiconsIcon icon={icon} size={22} color={color} strokeWidth={1.6} />
            <span
              className="text-[10px] font-semibold leading-none"
              style={{ color }}
            >
              {label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

// ── App Shell ─────────────────────────────────────────────────────────────────

interface AppShellProps {
  children: ReactNode
  showNav?: boolean
  showStatusBar?: boolean
}

export function AppShell({ children, showNav = true, showStatusBar = true }: AppShellProps) {
  return (
    <div className="flex flex-col h-svh" style={{ background: '#EFF2F5' }}>
      {showStatusBar && <StatusBar />}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </div>
      {showNav && <BottomNav />}
    </div>
  )
}
