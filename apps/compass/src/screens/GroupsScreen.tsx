import { Avatar } from '@compass/design-system'

const GROUPS = [
  { id: 'sales-india',   name: 'Sales India',        members: 24, rank: 2, score: 4820 },
  { id: 'sales-apac',    name: 'Sales APAC',          members: 18, rank: 1, score: 5100 },
  { id: 'sales-emea',    name: 'Sales EMEA',          members: 15, rank: 3, score: 4610 },
  { id: 'enterprise',    name: 'Enterprise Accounts', members: 8,  rank: 4, score: 3920 },
]

const SAMPLE_MEMBERS = ['Jithu Varghese', 'Pranav Varma', 'Sneha Iyer', 'Marcus Chen', 'Priya Patel']

export function GroupsScreen() {
  return (
    <>
      {/* Top Bar */}
      <div className="flex items-center justify-between px-space-5 h-[56px] shrink-0 bg-base-000 border-b border-base-300">
        <h1 className="text-heading-h3 text-base-900 font-bold">Groups</h1>
      </div>

      <div className="flex flex-col gap-space-4 px-space-5 mt-space-4 pb-space-8">
        {GROUPS.map(g => (
          <button
            key={g.id}
            type="button"
            className="bg-base-000 rounded-md p-space-5 shadow-elevation-1 text-left hover:shadow-elevation-2 transition-shadow"
          >
            <div className="flex items-center justify-between mb-space-3">
              <div>
                <p className="text-label-lg font-semibold text-base-900">{g.name}</p>
                <p className="text-body-sm text-base-600">{g.members} members</p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-base-500 font-medium">Rank</span>
                <span className="text-heading-h3 font-bold text-[#004181]">#{g.rank}</span>
              </div>
            </div>

            {/* Members avatar stack */}
            <div className="flex items-center gap-space-3">
              <div className="flex -space-x-2">
                {SAMPLE_MEMBERS.slice(0, 4).map(name => (
                  <Avatar key={name} size={32} name={name} className="ring-2 ring-white" />
                ))}
                <div className="w-7 h-7 rounded-full bg-base-200 ring-2 ring-white flex items-center justify-center text-[9px] font-bold text-base-600">
                  +{g.members - 4}
                </div>
              </div>
              <div className="flex-1 h-1.5 rounded-full bg-base-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#004181] transition-all"
                  style={{ width: `${Math.round((g.score / 5100) * 100)}%` }}
                />
              </div>
              <span className="text-[11px] font-semibold text-base-900 tabular-nums shrink-0">{g.score.toLocaleString()} pts</span>
            </div>
          </button>
        ))}
      </div>
    </>
  )
}
