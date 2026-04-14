import { useRef, useEffect, useCallback } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export type OtpStatus = 'default' | 'error' | 'success'

export interface OtpInputProps {
  /** Number of digit boxes. Default: 6 */
  length?: 4 | 6
  /** Controlled array of single-digit strings */
  value: string[]
  /** Called on every keystroke with the updated value array */
  onChange: (value: string[]) => void
  /** Called when all boxes are filled, with the joined code string */
  onComplete?: (code: string) => void
  /** Visual validation state applied to all boxes */
  status?: OtpStatus
  disabled?: boolean
  /** Focus the first box on mount */
  autoFocus?: boolean
  className?: string
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function boxClass(filled: boolean, status: OtpStatus, disabled: boolean) {
  const base =
    'w-[48px] h-[56px] rounded-[10px] border border-base-300 outline-none text-center text-[22px] font-bold font-sans transition-all duration-150 select-none'

  if (disabled) {
    return `${base} border-base-300 bg-base-200 text-base-400 cursor-not-allowed`
  }

  if (status === 'error') {
    return `${base} border-error-400 bg-error-000 ${filled ? 'text-error-400' : 'text-base-900'} focus:border-error-400 focus:ring-2 focus:ring-error-400/20`
  }

  if (status === 'success') {
    return `${base} border-success-300 bg-success-000 ${filled ? 'text-success-400' : 'text-base-900'} focus:border-success-300 focus:ring-2 focus:ring-success-300/20`
  }

  // default
  if (filled) {
    return `${base} border-primary-400 bg-[#EEF3FF] text-primary-400 focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20`
  }
  return `${base} border-base-300 bg-base-100 text-base-900 focus:border-primary-400 focus:bg-base-000 focus:ring-2 focus:ring-primary-400/20`
}

// ── Component ─────────────────────────────────────────────────────────────────

export function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  status = 'default',
  disabled = false,
  autoFocus = false,
  className = '',
}: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (autoFocus) refs.current[0]?.focus()
  }, [autoFocus])

  const handleChange = useCallback(
    (i: number, raw: string) => {
      const digit = raw.replace(/\D/g, '').slice(-1)
      const next = [...value]
      next[i] = digit
      onChange(next)
      if (digit && i < length - 1) refs.current[i + 1]?.focus()
      if (next.every(d => d !== '')) onComplete?.(next.join(''))
    },
    [value, onChange, onComplete, length],
  )

  const handleKeyDown = useCallback(
    (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace') {
        e.preventDefault()
        if (value[i]) {
          const next = [...value]
          next[i] = ''
          onChange(next)
        } else if (i > 0) {
          const next = [...value]
          next[i - 1] = ''
          onChange(next)
          refs.current[i - 1]?.focus()
        }
      } else if (e.key === 'ArrowLeft' && i > 0) {
        refs.current[i - 1]?.focus()
      } else if (e.key === 'ArrowRight' && i < length - 1) {
        refs.current[i + 1]?.focus()
      }
    },
    [value, onChange, length],
  )

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      e.preventDefault()
      const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
      if (!pasted) return
      const next = Array(length).fill('') as string[]
      pasted.split('').forEach((d, i) => { next[i] = d })
      onChange(next)
      const focusIdx = Math.min(pasted.length, length - 1)
      refs.current[focusIdx]?.focus()
      if (pasted.length === length) onComplete?.(pasted)
    },
    [onChange, onComplete, length],
  )

  return (
    <div className={`flex items-center justify-between gap-space-3 ${className}`}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={el => { refs.current[i] = el }}
          type="tel"
          inputMode="numeric"
          maxLength={1}
          value={value[i] ?? ''}
          disabled={disabled}
          aria-label={`OTP digit ${i + 1} of ${length}`}
          onChange={e => handleChange(i, e.target.value)}
          onKeyDown={e => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={e => e.target.select()}
          className={boxClass(!!value[i], status, disabled)}
        />
      ))}
    </div>
  )
}
