import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@compass/design-system'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'

export function OTPScreen() {
  const navigate = useNavigate()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const refs = useRef<(HTMLInputElement | null)[]>([])

  function handleChange(i: number, val: string) {
    const digit = val.replace(/\D/g, '').slice(-1)
    const next = [...otp]
    next[i] = digit
    setOtp(next)
    if (digit && i < 5) refs.current[i + 1]?.focus()
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !otp[i] && i > 0) {
      refs.current[i - 1]?.focus()
    }
  }

  const filled = otp.every(d => d !== '')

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

      {/* Illustration */}
      <div className="flex flex-col items-center mb-[48px]">
        <div className="w-[80px] h-[80px] rounded-full bg-[#EEF3FF] flex items-center justify-center mb-space-5">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect x="8" y="6" width="24" height="28" rx="4" stroke="#035BFF" strokeWidth="2" fill="none" />
            <rect x="14" y="2" width="12" height="6" rx="3" fill="#035BFF" opacity="0.3" />
            <circle cx="20" cy="22" r="4" stroke="#035BFF" strokeWidth="2" fill="none" />
            <path d="M20 26v3" stroke="#035BFF" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <h2 className="text-heading-h3 text-base-900 text-center mb-space-1">Verify your identity</h2>
        <p className="text-body-sm text-base-600 text-center max-w-[240px]">
          Enter the 6-digit OTP sent to{' '}
          <span className="text-base-900 font-medium">jithu@company.com</span>
        </p>
      </div>

      {/* Card */}
      <div className="bg-base-000 rounded-md p-space-5 shadow-elevation-1">
        {/* OTP inputs */}
        <div className="flex items-center justify-between gap-space-2 mb-space-6">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => { refs.current[i] = el }}
              type="tel"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              className={`w-[44px] h-[52px] text-center text-heading-h3 font-bold rounded-md border-2 outline-none transition-colors
                ${digit ? 'border-[#035BFF] bg-[#EEF3FF] text-[#035BFF]' : 'border-base-300 bg-base-100 text-base-900'}
                focus:border-[#035BFF]`}
            />
          ))}
        </div>

        <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/')} disabled={!filled}>
          Verify & Sign In
        </Button>

        <div className="mt-space-5 text-center">
          <p className="text-body-sm text-base-600">
            Didn't receive it?{' '}
            <button type="button" className="text-[#035BFF] font-medium hover:underline">
              Resend OTP
            </button>
          </p>
          <p className="text-[11px] text-base-500 mt-space-1">Resend available in 0:45</p>
        </div>
      </div>
    </div>
  )
}
