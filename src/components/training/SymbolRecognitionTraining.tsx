import { useState } from 'react'
import { symbols as allSymbols } from '../../data/symbols'
import type { Symbol } from '../../types'
import { useStore } from '../../stores/useStore'

interface Question {
  symbol: Symbol
  options: string[]
  correctIndex: number
}

// Generate questions for symbol recognition training
function generateQuestions(count: number = 5): Question[] {
  const questions: Question[] = []
  const shuffledSymbols = [...allSymbols].sort(() => Math.random() - 0.5).slice(0, count)
  
  for (const symbol of shuffledSymbols) {
    // Get 3 wrong options from same category or random
    const sameCategory = allSymbols.filter((s: Symbol) => s.category === symbol.category && s.id !== symbol.id)
    const wrongOptions = sameCategory.length >= 3
      ? sameCategory.sort(() => Math.random() - 0.5).slice(0, 3)
      : allSymbols.filter((s: Symbol) => s.id !== symbol.id).sort(() => Math.random() - 0.5).slice(0, 3)
    
    const options = [symbol.label, ...wrongOptions.map((s: Symbol) => s.label)].sort(() => Math.random() - 0.5)
    const correctIndex = options.indexOf(symbol.label)
    
    questions.push({ symbol, options, correctIndex })
  }
  
  return questions
}

export default function SymbolRecognitionTraining() {
  const [questions] = useState<Question[]>(() => generateQuestions(5))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [finished, setFinished] = useState(false)

  const currentQuestion = questions[currentIndex]

  const handleSelect = (index: number) => {
    if (answered) return
    
    setSelectedIndex(index)
    setAnswered(true)
    
    if (index === currentQuestion.correctIndex) {
      setScore(s => s + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1)
      setSelectedIndex(null)
      setAnswered(false)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setScore(0)
    setSelectedIndex(null)
    setAnswered(false)
    setFinished(false)
  }

  // Save training record when finished
  const addTrainingRecord = useStore(state => state.addTrainingRecord)

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100)
    const emoji = percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'

    // Save record
    addTrainingRecord({
      id: Date.now().toString(),
      userId: '',
      taskType: 'recognition',
      taskId: 'symbol-recognition',
      score: percentage,
      responseTime: 0,
      completedAt: new Date()
    })
    
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <div className="text-6xl mb-4">{emoji}</div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">训练完成！</h2>
        <p className="text-lg text-text-secondary mb-4">
          正确率：{score}/{questions.length} ({percentage}%)
        </p>
        <div className="flex gap-4">
          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors"
          >
            再来一次
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-white text-primary border-2 border-primary rounded-xl font-medium hover:bg-primary/10 transition-colors"
          >
            返回选择
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center">
      {/* Progress */}
      <div className="w-full mb-6">
        <div className="flex justify-between text-sm text-text-secondary mb-2">
          <span>题目 {currentIndex + 1}/{questions.length}</span>
          <span>得分：{score}</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Symbol to recognize */}
      <div className="bg-white rounded-2xl p-8 shadow-soft mb-6 min-w-[200px] min-h-[200px] flex items-center justify-center">
        <span className="text-8xl">{currentQuestion.symbol.image}</span>
      </div>

      <p className="text-lg text-text-primary mb-6">这是什么符号？</p>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-md">
        {currentQuestion.options.map((option, index) => {
          let buttonClass = 'bg-white border-2 border-gray-200 hover:border-primary hover:bg-primary/5'
          
          if (answered) {
            if (index === currentQuestion.correctIndex) {
              buttonClass = 'bg-green-100 border-2 border-green-500 text-green-700'
            } else if (index === selectedIndex && index !== currentQuestion.correctIndex) {
              buttonClass = 'bg-red-100 border-2 border-red-500 text-red-700'
            }
          }
          
          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={answered}
              className={`p-4 rounded-xl font-medium text-lg transition-all ${buttonClass}`}
            >
              {option}
            </button>
          )
        })}
      </div>

      {/* Next button */}
      {answered && (
        <button
          onClick={handleNext}
          className="mt-6 px-8 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors"
        >
          {currentIndex < questions.length - 1 ? '下一题' : '查看结果'}
        </button>
      )}
    </div>
  )
}