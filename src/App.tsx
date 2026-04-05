import { useState } from 'react'
import { useStore } from './stores/useStore'
import Header from './components/Header'
import CategoryTab from './components/CategoryTab'
import SymbolBoard from './components/SymbolBoard'
import MessagePreview from './components/MessagePreview'
import PredictionBar from './components/PredictionBar'
import DraggableDialog from './components/DraggableDialog'
import BottomNav from './components/BottomNav'
import HomePage from './pages/HomePage'
import TrainingPage from './pages/TrainingPage'
import ProgressPage from './pages/ProgressPage'
import SettingsPage from './pages/SettingsPage'

type Page = 'home' | 'training' | 'progress' | 'settings'

  function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const { categories, selectedCategory, setSelectedCategory, addSymbol } = useStore()

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'training':
        return <TrainingPage />
      case 'progress':
        return <ProgressPage />
      case 'settings':
        return <SettingsPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      {currentPage === 'home' && (
        <div className="flex-1 flex flex-col p-4 max-w-7xl mx-auto w-full">
          {/* 上方：智能预测栏 */}
          <PredictionBar onSelectSymbol={addSymbol} />

          {/* 符号交流板 - 全屏 */}
          <div className="flex-1 flex flex-col min-h-0 pb-48">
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
          
          {/* 悬浮消息框 - 可拖动可调整大小 */}
          <DraggableDialog>
            <MessagePreview />
          </DraggableDialog>
        </div>
      )}
      
      {currentPage !== 'home' && (
        <div className="flex-1 p-4 max-w-4xl mx-auto w-full page-enter">
          {renderPage()}
        </div>
      )}
      
      <BottomNav currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  )
}

export default App
