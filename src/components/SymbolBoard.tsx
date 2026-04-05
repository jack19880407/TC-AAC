import { useStore } from '../stores/useStore'
import { symbols as allSymbols, getPredictedCategories } from '../data/symbols'
import type { Symbol } from '../types'

interface SymbolTileProps {
  symbol: Symbol
  onClick: () => void
}

function SymbolTile({ symbol, onClick }: SymbolTileProps) {
  return (
    <button
      onClick={onClick}
      className="symbol-tile flex flex-col items-center justify-center p-2 bg-white rounded-xl shadow-soft hover:shadow-lifted active:scale-95 transition-all duration-150 min-touch"
    >
      <span className="text-4xl mb-1">{symbol.image}</span>
      <span className="text-sm font-medium text-text-primary">{symbol.label}</span>
    </button>
  )
}

export default function SymbolBoard() {
  const { selectedCategory, addSymbol, setSelectedCategory } = useStore()
  
  const filteredSymbols = allSymbols.filter(s => s.category === selectedCategory)
  const displaySymbols = filteredSymbols.length > 0 ? filteredSymbols : allSymbols.slice(0, 12)

  // Handle symbol click with smart prediction
  const handleSymbolClick = (symbol: Symbol) => {
    // First add the symbol to message
    addSymbol(symbol)
    
    // Then check if this symbol triggers a prediction and jump
    const predictions = getPredictedCategories(symbol.label)
    if (predictions.length > 0) {
      setSelectedCategory(predictions[0])
    }
  }

  return (
    <div className="bg-card rounded-2xl p-4 shadow-soft">
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 gap-3">
        {displaySymbols.map((symbol) => (
          <SymbolTile
            key={symbol.id}
            symbol={symbol}
            onClick={() => handleSymbolClick(symbol)}
          />
        ))}
      </div>
      
      {filteredSymbols.length === 0 && (
        <p className="text-center text-text-secondary mt-4">
          该分类暂无符号
        </p>
      )}
    </div>
  )
}
