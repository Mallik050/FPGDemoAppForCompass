import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, EyeIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons'

export function LoginPasswordScreen() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)

  return (
    <div className="flex flex-col min-h-svh px-space-6 pt-[72px] pb-space-8" style={{ background: '#EFF2F5' }}>
      {/* Back */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="absolute top-14 left-5 w-9 h-9 rounded-full bg-base-000 flex items-center justify-center shadow-elevation-1 text-base-800"
      >
        <HugeiconsIcon icon={ArrowLeft01Icon} size={16} color="currentColor" strokeWidth={1.6} />
      </button>

      {/* Logo */}
      <div className="flex flex-col items-center mb-[56px]">
        <div className="w-[72px] h-[72px] rounded-2xl bg-[#035BFF] flex items-center justify-center shadow-elevation-2 mb-space-5">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="12" stroke="white" strokeWidth="2.5" fill="none" />
            <circle cx="18" cy="18" r="4" fill="white" />
            <path d="M18 6V4M18 32v-2M6 18H4M32 18h-2" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Card */}
      <div className="bg-base-000 rounded-md p-space-5 shadow-elevation-1">
        <h2 className="text-heading-h3 text-base-900 mb-space-1">Enter your password</h2>
        <p className="text-body-sm text-base-600 mb-space-6">
          Enter the password for{' '}
          <span className="text-base-900 font-medium">jithu@company.com</span>
        </p>

        <Input
          label="Password"
          type={showPw ? 'text' : 'password'}
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          trailingIcon={
            <button type="button" onClick={() => setShowPw(v => !v)} className="text-base-500">
              <HugeiconsIcon
                icon={showPw ? ViewOffSlashIcon : EyeIcon}
                size={16}
                color="currentColor"
                strokeWidth={1.5}
              />
            </button>
          }
        />

        <div className="flex justify-end mt-space-2 mb-space-5">
          <button
            type="button"
            onClick={() => navigate('/login/otp')}
            className="text-body-sm text-[#035BFF] font-medium hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={() => navigate('/')}
          disabled={password.length < 6}
        >
          Sign In
        </Button>

        <div className="mt-space-4 text-center">
          <button
            type="button"
            onClick={() => navigate('/login/otp')}
            className="text-body-sm text-[#035BFF] font-medium hover:underline"
          >
            Sign in with OTP instead
          </button>
        </div>
      </div>
    </div>
  )
}
