type Page = 'home' | 'training' | 'progress' | 'settings'

interface BottomNavProps {
  currentPage: Page
  onNavigate: (page: Page) => void
}

const tabs = [
  { id: 'home' as Page, label: '首页', icon: '🏠' },
  { id: 'training' as Page, label: '训练', icon: '📊' },
  { id: 'progress' as Page, label: '成长', icon: '🌟' },
  { id: 'settings' as Page, label: '设置', icon: '⚙️' },
]

export default function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  return (
    <nav className="bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = currentPage === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`
                flex flex-col items-center py-2 px-4 rounded-xl transition-all min-touch
                ${isActive 
                  ? 'text-primary' 
                  : 'text-text-secondary hover:bg-gray-100'
                }
              `}
            >
              <span className={`text-2xl mb-1 transition-transform ${isActive ? 'scale-110' : ''}`}>
                {tab.icon}
              </span>
              <span className={`text-xs font-medium ${isActive ? 'text-primary' : ''}`}>
                {tab.label}
              </span>
              {isActive && (
                <div className="w-1 h-1 bg-primary rounded-full mt-1" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
