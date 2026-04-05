import type { Category } from '../types'

interface CategoryTabProps {
  category: Category
  isSelected: boolean
  onClick: () => void
}

export default function CategoryTab({ category, isSelected, onClick }: CategoryTabProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center px-4 py-2 rounded-xl min-w-[64px] transition-all duration-200 no-select
        ${isSelected 
          ? 'bg-primary text-white shadow-md' 
          : 'bg-white text-text-secondary hover:bg-primary/10'
        }
      `}
    >
      <span className="text-2xl mb-1">{category.icon}</span>
      <span className="text-xs font-medium">{category.name}</span>
    </button>
  )
}
