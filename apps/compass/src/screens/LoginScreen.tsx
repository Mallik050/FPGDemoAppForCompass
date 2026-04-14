import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'

export function LoginScreen() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  return (
    <div className="flex flex-col min-h-svh px-space-6 pt-[72px] pb-space-8" style={{ background: '#EFF2F5' }}>
      {/* Logo */}
      <div className="flex flex-col items-center mb-[56px]">
        <div className="w-[72px] h-[72px] rounded-2xl bg-[#035BFF] flex items-center justify-center shadow-elevation-2 mb-space-5">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="12" stroke="white" strokeWidth="2.5" fill="none" />
            <circle cx="18" cy="18" r="4" fill="white" />
            <path d="M18 6V4M18 32v-2M6 18H4M32 18h-2" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className="text-heading-h2 text-base-900 font-bold">Compass</h1>
        <p className="text-body-md text-base-600 mt-space-1">Your sales performance hub</p>
      </div>

      {/* Card */}
      <div className="bg-base-000 rounded-md p-space-5 shadow-elevation-1">
        <h2 className="text-heading-h3 text-base-900 mb-space-1">Welcome back</h2>
        <p className="text-body-sm text-base-600 mb-space-6">Enter your work email to continue</p>

        <Input
          label="Work Email"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          leadingIcon={
            <HugeiconsIcon icon={Mail01Icon} size={16} color="#AAA29E" strokeWidth={1.5} />
          }
        />

        <div className="mt-space-5">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => navigate('/login/password')}
            disabled={!email.includes('@')}
          >
            Continue
          </Button>
        </div>

        <div className="flex items-center gap-space-3 my-space-5">
          <div className="flex-1 h-px bg-base-300" />
          <span className="text-body-sm text-base-500">or</span>
          <div className="flex-1 h-px bg-base-300" />
        </div>

        <Button variant="secondary" size="lg" fullWidth onClick={() => {}}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mr-space-2">
            <path d="M15.5 8.18c0-.57-.05-1.12-.14-1.64H8v3.1h4.2a3.59 3.59 0 01-1.56 2.36v1.95h2.52C14.6 12.6 15.5 10.56 15.5 8.18z" fill="#4285F4" />
            <path d="M8 16c2.1 0 3.87-.7 5.16-1.88l-2.52-1.96C9.85 12.72 8.98 13 8 13c-2.01 0-3.72-1.36-4.33-3.18H1.07v2.02A8 8 0 008 16z" fill="#34A853" />
            <path d="M3.67 9.82A4.82 4.82 0 013.42 8c0-.64.11-1.26.25-1.82V4.16H1.07A8 8 0 000 8c0 1.3.31 2.52.86 3.6l2.8-1.78z" fill="#FBBC04" />
            <path d="M8 3.18c1.13 0 2.14.39 2.94 1.15l2.2-2.2C11.86.79 10.1 0 8 0 4.9 0 2.24 1.69.86 4.16l2.8 2.02C4.28 4.54 5.99 3.18 8 3.18z" fill="#EA4335" />
          </svg>
          Sign in with Google
        </Button>
      </div>

      <p className="text-center text-body-sm text-base-500 mt-space-6">
        New to Compass?{' '}
        <span className="text-[#035BFF] font-medium">Contact your admin</span>
      </p>
    </div>
  )
}
