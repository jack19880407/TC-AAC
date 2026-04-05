import { useStore } from '../stores/useStore'
import { getPredictedSymbols, getPredictedCategories, symbols } from '../data/symbols'
import type { Symbol } from '../types'

interface PredictionBarProps {
  onSelectSymbol: (symbol: Symbol) => void
}

export default function PredictionBar({ onSelectSymbol }: PredictionBarProps) {
  const { currentMessage, setSelectedCategory } = useStore()
  
  // Get predicted symbols based on current message
  const predictedSymbols = getPredictedSymbols(currentMessage, 8)
  const predictedCategories = getPredictedCategories(currentMessage)
  
  // If we have predictions, show them
  const hasPredictions = predictedSymbols.length > 0
  
  // If no predictions but there's a partial word, try to match
  const partialMatch = currentMessage.trim().slice(-2)
  let quickSuggestions: Symbol[] = []
  
  if (!hasPredictions && partialMatch.length >= 1) {
    quickSuggestions = symbols
      .filter(s => s.label.startsWith(partialMatch) || s.label.includes(partialMatch))
      .slice(0, 6)
  }
  
  const suggestions = hasPredictions ? predictedSymbols : quickSuggestions
  
  if (suggestions.length === 0) {
    return null
  }

  const handleCategorySuggestion = (catId: string) => {
    setSelectedCategory(catId)
  }

  // Handle clicking a predicted symbol - add to message AND switch to its category
  const handleSymbolClick = (symbol: Symbol) => {
    onSelectSymbol(symbol)
    // Auto-jump to the symbol's category for more options
    setSelectedCategory(symbol.category)
  }

  return (
    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-3 mb-3">
      {/* Category quick jumps */}
      {predictedCategories.length > 0 && (
        <div className="flex gap-2 mb-2 overflow-x-auto touch-scroll">
          <span className="text-xs text-text-secondary whitespace-nowrap">猜你想用：</span>
          {predictedCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySuggestion(cat)}
              className="px-3 py-1 bg-white rounded-full text-xs font-medium text-primary hover:bg-primary hover:text-white transition-colors whitespace-nowrap shadow-sm"
            >
              {cat === 'food' && '🍎 食物'}
              {cat === 'drink' && '🥤 饮料'}
              {cat === 'place' && '📍 地点'}
              {cat === 'people' && '👨 人物'}
              {cat === 'action' && '🏃 动作'}
              {cat === 'emotion' && '😊 情绪'}
              {cat === 'animal' && '🐾 动物'}
              {cat === 'nature' && '🌳 自然'}
              {cat === 'daily' && '📅 日常'}
              {cat === 'basic' && '🏠 基础'}
            </button>
          ))}
        </div>
      )}
      
      {/* Symbol suggestions */}
      <div className="flex gap-2 overflow-x-auto touch-scroll pb-1">
        {suggestions.map((symbol) => (
          <button
            key={symbol.id}
            onClick={() => handleSymbolClick(symbol)}
            className="flex flex-col items-center justify-center min-w-[56px] h-14 bg-white rounded-lg shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all flex-shrink-0 border border-primary/20"
          >
            <span className="text-xl">{symbol.image}</span>
          </button>
        ))}
      </div>
      
      {/* Hint text */}
      {hasPredictions && (
        <p className="text-xs text-text-secondary mt-1">
          点击符号添加到句子中
        </p>
      )}
    </div>
  )
}
