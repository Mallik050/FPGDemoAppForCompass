import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { LoginScreen } from './screens/LoginScreen'
import { LoginPasswordScreen } from './screens/LoginPasswordScreen'
import { OTPScreen } from './screens/OTPScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LeaderboardScreen } from './screens/LeaderboardScreen'
import { PlansScreen } from './screens/PlansScreen'
import { GroupsScreen } from './screens/GroupsScreen'
import { ProfileScreen } from './screens/ProfileScreen'

// Screens that show the bottom nav
function AppLayout({ screen }: { screen: React.ReactNode }) {
  return (
    <AppShell showNav showStatusBar>
      {screen}
    </AppShell>
  )
}

// Auth screens — no nav, no status bar in shell (they handle their own layout)
function AuthLayout({ screen }: { screen: React.ReactNode }) {
  return (
    <AppShell showNav={false} showStatusBar={false}>
      {screen}
    </AppShell>
  )
}

// Screens with status bar but no bottom nav (e.g. profile, settings)
function SubpageLayout({ screen }: { screen: React.ReactNode }) {
  return (
    <AppShell showNav={false} showStatusBar>
      {screen}
    </AppShell>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/login"          element={<AuthLayout screen={<LoginScreen />} />} />
        <Route path="/login/password" element={<AuthLayout screen={<LoginPasswordScreen />} />} />
        <Route path="/login/otp"      element={<AuthLayout screen={<OTPScreen />} />} />

        {/* App */}
        <Route path="/"            element={<AppLayout screen={<HomeScreen />} />} />
        <Route path="/plans"       element={<AppLayout screen={<PlansScreen />} />} />
        <Route path="/leaderboard" element={<AppLayout screen={<LeaderboardScreen />} />} />
        <Route path="/groups"      element={<AppLayout screen={<GroupsScreen />} />} />
        <Route path="/profile"     element={<SubpageLayout screen={<ProfileScreen />} />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
