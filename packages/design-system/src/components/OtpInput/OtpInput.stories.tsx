import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { fn, within, expect } from '@storybook/test'
import { OtpInput } from './OtpInput'
import { Button } from '../Button/Button'

// ─────────────────────────────────────────────────────────────────────────────
// Metadata
// ─────────────────────────────────────────────────────────────────────────────

const meta: Meta<typeof OtpInput> = {
  title: 'Components/OTP Input',
  component: OtpInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A controlled OTP input that splits a numeric code across individual digit boxes.\n\n' +
          '- Supports **4-digit** and **6-digit** codes\n' +
          '- Auto-advances focus on digit entry; backtracks on `Backspace`\n' +
          '- **Paste**-aware — distributes pasted digits across all boxes\n' +
          '- Three visual states: `default` · `error` · `success`\n' +
          '- Fires `onComplete(code)` when the last box is filled',
      },
    },
  },
}
export default meta

// ─────────────────────────────────────────────────────────────────────────────
// Helper — wrapper with managed state (Storybook needs controlled demos)
// ─────────────────────────────────────────────────────────────────────────────

function Controlled({
  length = 6,
  initialValue,
  status,
  disabled,
  autoFocus,
  onComplete,
}: {
  length?: 4 | 6
  initialValue?: string[]
  status?: 'default' | 'error' | 'success'
  disabled?: boolean
  autoFocus?: boolean
  onComplete?: (code: string) => void
}) {
  const [value, setValue] = useState<string[]>(
    initialValue ?? Array(length).fill(''),
  )
  return (
    <OtpInput
      length={length}
      value={value}
      onChange={setValue}
      onComplete={onComplete}
      status={status}
      disabled={disabled}
      autoFocus={autoFocus}
    />
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. Playground
// ─────────────────────────────────────────────────────────────────────────────

export const Playground: StoryObj = {
  name: '⚙️ Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Fully interactive — type digits, use `Backspace` to clear, or paste a code. `onComplete` fires when all boxes are filled.',
      },
    },
  },
  render: () => {
    const [value, setValue] = useState<string[]>(Array(6).fill(''))
    const [completed, setCompleted] = useState<string | null>(null)

    function handleComplete(code: string) {
      setCompleted(code)
    }

    function reset() {
      setValue(Array(6).fill(''))
      setCompleted(null)
    }

    return (
      <div className="flex flex-col items-center gap-space-5 w-[343px] font-sans">
        <OtpInput
          length={6}
          value={value}
          onChange={v => { setValue(v); setCompleted(null) }}
          onComplete={handleComplete}
          autoFocus
        />
        {completed && (
          <p className="text-body-sm text-success-400 font-medium">
            Code received: <strong>{completed}</strong>
          </p>
        )}
        <Button size="sm" variant="secondary" onClick={reset}>
          Reset
        </Button>
      </div>
    )
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. States
// ─────────────────────────────────────────────────────────────────────────────

export const Empty: StoryObj = {
  name: 'State — Empty',
  parameters: {
    docs: { description: { story: 'All boxes unfilled. The default resting state before the user starts typing.' } },
  },
  render: () => <Controlled length={6} />,
}

export const PartiallyFilled: StoryObj = {
  name: 'State — Partially filled',
  parameters: {
    docs: { description: { story: 'Three of six digits entered. Filled boxes show the primary blue treatment.' } },
  },
  render: () => <Controlled length={6} initialValue={['4', '8', '2', '', '', '']} />,
}

export const Completed: StoryObj = {
  name: 'State — Completed',
  parameters: {
    docs: { description: { story: 'All six boxes filled — the typical state just before the user taps "Verify".' } },
  },
  render: () => <Controlled length={6} initialValue={['4', '8', '2', '9', '1', '7']} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const inputs = canvas.getAllByRole('spinbutton')
    await expect(inputs).toHaveLength(6)
  },
}

export const ErrorState: StoryObj = {
  name: 'State — Error',
  parameters: {
    docs: {
      description: {
        story:
          'Set `status="error"` after a failed validation. All boxes switch to red. Pair with an error message below the input.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col items-center gap-space-3 font-sans">
      <Controlled length={6} initialValue={['1', '2', '3', '4', '5', '6']} status="error" />
      <p className="text-body-sm text-error-400">Incorrect code. Please try again.</p>
    </div>
  ),
}

export const SuccessState: StoryObj = {
  name: 'State — Success',
  parameters: {
    docs: {
      description: {
        story:
          'Set `status="success"` after the code is validated. All boxes switch to green.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col items-center gap-space-3 font-sans">
      <Controlled length={6} initialValue={['4', '8', '2', '9', '1', '7']} status="success" />
      <p className="text-body-sm text-success-400 font-medium">Identity verified!</p>
    </div>
  ),
}

export const DisabledState: StoryObj = {
  name: 'State — Disabled',
  parameters: {
    docs: {
      description: {
        story: 'Set `disabled` during API calls or cooldown periods to prevent re-entry.',
      },
    },
  },
  render: () => <Controlled length={6} initialValue={['4', '8', '2', '', '', '']} disabled />,
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Lengths
// ─────────────────────────────────────────────────────────────────────────────

export const FourDigit: StoryObj = {
  name: 'Length — 4-digit',
  parameters: {
    docs: { description: { story: 'Use `length={4}` for shorter PIN-style codes.' } },
  },
  render: () => <Controlled length={4} />,
}

export const SixDigit: StoryObj = {
  name: 'Length — 6-digit',
  parameters: {
    docs: { description: { story: 'Default `length={6}` for TOTP and SMS codes.' } },
  },
  render: () => <Controlled length={6} />,
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Full validation flow
// ─────────────────────────────────────────────────────────────────────────────

const CORRECT_CODE = '482917'

export const ValidationFlow: StoryObj = {
  name: 'Validation flow',
  parameters: {
    docs: {
      description: {
        story:
          `Interactive end-to-end flow. Enter **${CORRECT_CODE}** for success, any other code for error. ` +
          'Demonstrates how to wire `status` and the error/success messages.',
      },
    },
  },
  render: () => {
    const [value, setValue] = useState<string[]>(Array(6).fill(''))
    const [status, setStatus] = useState<'default' | 'error' | 'success'>('default')
    const [message, setMessage] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const filled = value.every(d => d !== '')

    async function verify() {
      setLoading(true)
      // Simulate network delay
      await new Promise(r => setTimeout(r, 800))
      const code = value.join('')
      if (code === CORRECT_CODE) {
        setStatus('success')
        setMessage('Identity verified! Redirecting…')
      } else {
        setStatus('error')
        setMessage('Incorrect code. Check your email and try again.')
      }
      setLoading(false)
    }

    function reset() {
      setValue(Array(6).fill(''))
      setStatus('default')
      setMessage(null)
    }

    return (
      <div className="flex flex-col items-center gap-space-5 w-[343px] font-sans">
        {/* Header */}
        <div className="text-center">
          <p className="text-body-sm text-base-700">
            Enter the 6-digit OTP sent to{' '}
            <span className="text-base-900 font-semibold">jithu@company.com</span>
          </p>
          <p className="text-[11px] text-base-500 mt-space-1">
            Hint: try <strong>{CORRECT_CODE}</strong> for success
          </p>
        </div>

        {/* OTP boxes */}
        <OtpInput
          length={6}
          value={value}
          onChange={v => { setValue(v); if (status !== 'default') { setStatus('default'); setMessage(null) } }}
          status={status}
          autoFocus
        />

        {/* Feedback message */}
        {message && (
          <p className={`text-body-sm text-center font-medium ${status === 'error' ? 'text-error-400' : 'text-success-400'}`}>
            {message}
          </p>
        )}

        {/* CTA */}
        <Button
          size="md"
          fullWidth
          onClick={verify}
          disabled={!filled || loading || status === 'success'}
        >
          {loading ? 'Verifying…' : 'Verify & Sign In'}
        </Button>

        {/* Resend */}
        <div className="text-center">
          <p className="text-body-sm text-base-700">
            Didn't receive it?{' '}
            <button
              type="button"
              onClick={reset}
              className="text-primary-400 font-medium hover:underline"
            >
              Resend OTP
            </button>
          </p>
        </div>
      </div>
    )
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. All variants at a glance
// ─────────────────────────────────────────────────────────────────────────────

export const AllVariants: StoryObj = {
  name: 'All variants',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'All visual states side by side for design reference.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-space-6 font-sans">
      {(
        [
          { label: 'Empty',            value: ['', '', '', '', '', ''],         status: 'default' as const, disabled: false },
          { label: 'Partially filled', value: ['4', '8', '2', '', '', ''],      status: 'default' as const, disabled: false },
          { label: 'Completed',        value: ['4', '8', '2', '9', '1', '7'],   status: 'default' as const, disabled: false },
          { label: 'Error',            value: ['1', '2', '3', '4', '5', '6'],   status: 'error'   as const, disabled: false },
          { label: 'Success',          value: ['4', '8', '2', '9', '1', '7'],   status: 'success' as const, disabled: false },
          { label: 'Disabled',         value: ['4', '8', '2', '', '', ''],      status: 'default' as const, disabled: true  },
        ]
      ).map(({ label, value, status, disabled }) => (
        <div key={label} className="flex flex-col gap-space-2">
          <p className="text-label-sm text-base-500 uppercase tracking-wider">{label}</p>
          <OtpInput
            length={6}
            value={[...value]}
            onChange={fn()}
            status={status}
            disabled={disabled}
          />
        </div>
      ))}

      <div className="h-px bg-base-200 my-space-2" />

      {/* 4-digit */}
      <div className="flex flex-col gap-space-2">
        <p className="text-label-sm text-base-500 uppercase tracking-wider">4-digit</p>
        <OtpInput length={4} value={['7', '3', '', '']} onChange={fn()} />
      </div>
    </div>
  ),
}
