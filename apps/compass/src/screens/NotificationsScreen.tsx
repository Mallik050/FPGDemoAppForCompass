import { useNavigate } from 'react-router-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, MoreVerticalIcon, StarIcon } from '@hugeicons/core-free-icons'

const PRIMARY = '#004181'

const NOTIFICATIONS = [
  {
    id: '1',
    icon: StarIcon,
    title: 'Program Closed',
    description: 'Congratulations, Incentive - Sales|NPS|COL is closed now.',
    time: '3 hrs',
    read: false,
  },
]

export function NotificationsScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col h-full bg-[#EFF2F5]">
      {/* Header */}
      <div className="flex items-center justify-between px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300">
        <button type="button" onClick={() => navigate(-1)} className="text-base-800" aria-label="Back">
          <HugeiconsIcon icon={ArrowLeft02Icon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
        <span className="text-[18px] font-bold text-base-900">Notifications</span>
        <button type="button" className="text-base-600" aria-label="More options">
          <HugeiconsIcon icon={MoreVerticalIcon} size={20} color="currentColor" strokeWidth={1.5} />
        </button>
      </div>

      {/* Notification list */}
      <div className="flex-1 overflow-y-auto">
        {NOTIFICATIONS.map(n => (
          <div
            key={n.id}
            className="flex items-start gap-space-4 px-space-5 py-space-4 bg-base-000 border-b border-base-200"
          >
            {/* Icon */}
            <div className="w-9 h-9 rounded-full bg-base-100 flex items-center justify-center shrink-0 mt-[2px]">
              <HugeiconsIcon icon={n.icon} size={18} color="var(--color-base-700)" strokeWidth={1.5} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-semibold text-base-900">{n.title}</p>
              <p className="text-[12px] mt-[2px]" style={{ color: PRIMARY }}>{n.description}</p>
            </div>

            {/* Time */}
            <span className="text-[11px] text-base-500 shrink-0 mt-[2px]">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
