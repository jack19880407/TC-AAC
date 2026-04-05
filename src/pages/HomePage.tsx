import { useStore } from '../stores/useStore'
import CategoryTab from '../components/CategoryTab'
import SymbolBoard from '../components/SymbolBoard'
import MessagePreview from '../components/MessagePreview'
import PredictionBar from '../components/PredictionBar'

export default function HomePage() {
  const { categories, selectedCategory, setSelectedCategory, addSymbol } = useStore()

  const handleSelectSymbol = (symbol: import('../types').Symbol) => {
    addSymbol(symbol)
  }

  return (
    <div className="flex-1 flex flex-col gap-4">
      {/* 上方：符号交流板 */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* 智能预测栏 */}
        <PredictionBar onSelectSymbol={handleSelectSymbol} />

        {/* 分类标签栏 */}
        <div className="mb-4">
          <div className="flex gap-2 overflow-x-auto touch-scroll pb-2 no-select">
            {categories.map((cat) => (
              <CategoryTab
                key={cat.id}
                category={cat}
                isSelected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
              />
            ))}
          </div>
        </div>
        
        {/* 符号网格 */}
        <div className="flex-1 min-h-0">
          <SymbolBoard />
        </div>
      </div>

      {/* 下方：消息预览 - 整个宽度，和符号板一样高 */}
      <div className="h-[calc(50vh-120px)] min-h-[200px]">
        <MessagePreview />
      </div>
    </div>
  )
}
