import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { LoginScreen } from './screens/LoginScreen'
import { LoginPasswordScreen } from './screens/LoginPasswordScreen'
import { OTPScreen } from './screens/OTPScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LeaderboardScreen } from './screens/LeaderboardScreen'
import { LeaderboardDetailScreen } from './screens/LeaderboardDetailScreen'
import { PlansScreen } from './screens/PlansScreen'
import { PlanDetailScreen } from './screens/PlanDetailScreen'
import { GroupsScreen } from './screens/GroupsScreen'
import { ProfileScreen } from './screens/ProfileScreen'
import { TeamPerformanceScreen } from './screens/TeamPerformanceScreen'
import { NotificationsScreen } from './screens/NotificationsScreen'
import { EscalationsScreen } from './screens/EscalationsScreen'

function AppLayout({ screen }: { screen: React.ReactNode }) {
  return <AppShell showNav showStatusBar>{screen}</AppShell>
}

function AuthLayout({ screen }: { screen: React.ReactNode }) {
  return <AppShell showNav={false} showStatusBar={false}>{screen}</AppShell>
}

function SubpageLayout({ screen }: { screen: React.ReactNode }) {
  return <AppShell showNav={false} showStatusBar>{screen}</AppShell>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/login"          element={<AuthLayout screen={<LoginScreen />} />} />
        <Route path="/login/password" element={<AuthLayout screen={<LoginPasswordScreen />} />} />
        <Route path="/login/otp"      element={<AuthLayout screen={<OTPScreen />} />} />

        {/* App — with bottom nav */}
        <Route path="/"            element={<AppLayout screen={<HomeScreen />} />} />
        <Route path="/plans"       element={<AppLayout screen={<PlansScreen />} />} />
        <Route path="/leaderboard" element={<AppLayout screen={<LeaderboardScreen />} />} />
        <Route path="/groups"      element={<AppLayout screen={<GroupsScreen />} />} />

        {/* Subpages — no bottom nav */}
        <Route path="/profile"                             element={<SubpageLayout screen={<ProfileScreen />} />} />
        <Route path="/team-performance"                    element={<SubpageLayout screen={<TeamPerformanceScreen />} />} />
        <Route path="/plans/:planId"                       element={<SubpageLayout screen={<PlanDetailScreen />} />} />
        <Route path="/leaderboard/:incentiveId/:boardId"   element={<SubpageLayout screen={<LeaderboardDetailScreen />} />} />
        <Route path="/notifications"                       element={<SubpageLayout screen={<NotificationsScreen />} />} />
        <Route path="/escalations"                         element={<SubpageLayout screen={<EscalationsScreen />} />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
