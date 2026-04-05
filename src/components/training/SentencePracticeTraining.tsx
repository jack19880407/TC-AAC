import { useState, useEffect } from 'react'
import { useStore } from '../../stores/useStore'
import { symbols as allSymbols } from '../../data/symbols'
import type { Symbol } from '../../types'

// Map option text to symbols from the database
function findSymbol(label: string): Symbol | null {
  // Direct match
  const exact = allSymbols.find(s => s.label === label)
  if (exact) return exact

  // Partial match (e.g., "吃苹果" → "苹果")
  for (const symbol of allSymbols) {
    if (label.includes(symbol.label) || symbol.label.includes(label)) {
      return symbol
    }
  }

  // Multi-word match (e.g., "吃苹果" → first matching symbol)
  for (const symbol of allSymbols) {
    if (label.includes(symbol.label)) {
      return symbol
    }
  }

  return null
}

interface OptionWithSymbol {
  text: string
  symbol: Symbol | null
}

interface Question {
  sentence: string
  blank: string
  options: OptionWithSymbol[]
}

// 完整的句子模板（所有选项都能在符号库中找到对应图标）
const sentenceTemplates = [
  { sentence: '我要吃苹果', blank: '苹果', options: ['苹果', '香蕉', '米饭', '面条'] },
  { sentence: '我想喝水', blank: '水', options: ['水', '牛奶', '果汁', '可乐'] },
  { sentence: '我和妈妈一起玩', blank: '妈妈', options: ['妈妈', '爸爸', '老师', '同学'] },
  { sentence: '我回家了', blank: '回家', options: ['回家', '睡觉', '吃饭', '上学'] },
  { sentence: '今天天气很好', blank: '晴天', options: ['晴天', '雨天', '雪天', '阴天'] },
  { sentence: '我感觉很开心', blank: '开心', options: ['开心', '难过', '生气', '害怕'] },
  { sentence: '我吃了苹果', blank: '苹果', options: ['苹果', '香蕉', '面包', '饺子'] },
  { sentence: '我去公园玩', blank: '公园', options: ['公园', '家', '学校', '医院'] },
  { sentence: '妈妈给我苹果', blank: '妈妈', options: ['妈妈', '爸爸', '爷爷', '奶奶'] },
  { sentence: '这是红色的苹果', blank: '红色', options: ['红色', '蓝色', '绿色', '黄色'] },
  { sentence: '我学会画画了', blank: '画画', options: ['画画', '唱歌', '跳舞', '读书'] },
  { sentence: '我看到了小猫', blank: '小猫', options: ['小猫', '小狗', '小鸟', '小鱼'] },
  { sentence: '我想吃饺子', blank: '饺子', options: ['饺子', '蛋糕', '汉堡', '披萨'] },
  { sentence: '我想喝牛奶', blank: '牛奶', options: ['牛奶', '果汁', '可乐', '茶'] },
  { sentence: '我和爸爸一起去公园', blank: '爸爸', options: ['爸爸', '妈妈', '爷爷', '奶奶'] },
  { sentence: '我看到一只小狗', blank: '小狗', options: ['小狗', '小猫', '小鸟', '小鱼'] },
  { sentence: '我想去游乐场玩', blank: '游乐场', options: ['游乐场', '公园', '超市', '医院'] },
  { sentence: '我感觉很累', blank: '累', options: ['累', '饿', '困', '无聊'] },
  { sentence: '我想吃冰淇淋', blank: '冰淇淋', options: ['冰淇淋', '蛋糕', '糖果', '巧克力'] },
  { sentence: '我想去动物园', blank: '动物园', options: ['动物园', '公园', '学校', '家'] },
]

function generateQuestions(count: number = 5): Question[] {
  const shuffled = [...sentenceTemplates].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count).map(q => ({
    ...q,
    options: [...q.options].sort(() => Math.random() - 0.5).map(text => ({
      text,
      symbol: findSymbol(text)
    }))
  }))
}

export default function SentencePracticeTraining() {
  const [questions, setQuestions] = useState<Question[]>(() => generateQuestions(5))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [answered, setAnswered] = useState(false)
  const [finished, setFinished] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasPlayed, setHasPlayed] = useState(false)
  const [recorded, setRecorded] = useState(false)

  const currentQuestion = questions[currentIndex]
  const addTrainingRecord = useStore(state => state.addTrainingRecord)

  // Save training record when finished (useEffect to avoid calling during render)
  useEffect(() => {
    if (finished && !recorded) {
      const percentage = Math.round((score / questions.length) * 100)
      addTrainingRecord({
        id: Date.now().toString(),
        userId: '',
        taskType: 'sentence',
        taskId: 'sentence-practice',
        score: percentage,
        responseTime: 0,
        completedAt: new Date()
      })
      setRecorded(true)
    }
  }, [finished, recorded, score, questions.length, addTrainingRecord])

  // 播放句子
  const speak = (text: string) => {
    if (isPlaying) return
    setIsPlaying(true)
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)
    speechSynthesis.speak(utterance)
  }

  // 播放当前题目
  const playSentence = () => {
    speak(currentQuestion.sentence)
    setHasPlayed(true)
  }

  // 自动播放第一题
  useEffect(() => {
    if (!hasPlayed && !answered) {
      const timer = setTimeout(() => {
        playSentence()
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [currentIndex, hasPlayed, answered])

  const handleSelect = (option: string) => {
    if (answered) return
    
    setSelectedOption(option)
    setAnswered(true)
    
    if (option === currentQuestion.blank) {
      setScore(s => s + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1)
      setSelectedOption(null)
      setAnswered(false)
      setHasPlayed(false)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setQuestions(generateQuestions(5))
    setCurrentIndex(0)
    setScore(0)
    setSelectedOption(null)
    setAnswered(false)
    setFinished(false)
    setHasPlayed(false)
    setRecorded(false)
  }

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100)
    const emoji = percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'
    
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
            className="px-6 py-3 bg-accent text-white rounded-xl font-medium hover:bg-accent-dark transition-colors"
          >
            再来一次
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-white text-accent border-2 border-accent rounded-xl font-medium hover:bg-accent/10 transition-colors"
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
            className="h-full bg-accent transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* 听句子提示 */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 shadow-soft mb-6 w-full max-w-md text-center">
        <p className="text-xl text-text-primary mb-4">🎧 听句子，选择正确的词语</p>
        
        {/* 播放按钮 */}
        <button
          onClick={playSentence}
          disabled={isPlaying}
          className={`px-8 py-4 rounded-xl font-medium text-lg transition-all flex items-center gap-3 mx-auto ${
            isPlaying 
              ? 'bg-secondary/50 text-white cursor-not-allowed' 
              : 'bg-secondary text-white hover:bg-secondary-dark'
          }`}
        >
          <span className={`text-2xl ${isPlaying ? 'animate-pulse' : ''}`}>🔊</span>
          {isPlaying ? '播放中...' : hasPlayed ? '重新播放' : '点击播放'}
        </button>

        {hasPlayed && !answered && (
          <p className="text-sm text-text-secondary mt-3">请选择正确的词语填空</p>
        )}
      </div>

      {/* 选项 - 显示空白处要填的内容 */}
      {!answered && hasPlayed && (
        <div className="w-full max-w-md">
          <p className="text-lg text-text-secondary mb-4 text-center">空白处应该填什么？</p>
          <div className="grid grid-cols-2 gap-3">
            {currentQuestion.options.map((option) => (
              <button
                key={option.text}
                onClick={() => handleSelect(option.text)}
                className="p-4 bg-white border-2 border-gray-200 rounded-xl flex flex-col items-center gap-2 hover:border-accent hover:bg-accent/5 transition-all"
              >
                <span className="text-5xl">
                  {option.symbol ? option.symbol.image : '📝'}
                </span>
                <span className="text-lg font-medium text-text-primary">
                  {option.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 结果反馈 */}
      {answered && (
        <div className={`mt-4 p-4 rounded-xl ${selectedOption === currentQuestion.blank ? 'bg-green-100' : 'bg-red-100'}`}>
          {selectedOption === currentQuestion.blank ? (
            <p className="text-green-700 text-lg font-medium">✓ 回答正确！🎉</p>
          ) : (
            <div className="text-red-700">
              <p className="text-lg font-medium">✗ 回答错误</p>
              <p className="text-sm mt-1">正确答案是：{currentQuestion.blank}</p>
            </div>
          )}
        </div>
      )}

      {/* 下一题按钮 */}
      {answered && (
        <button
          onClick={handleNext}
          className="mt-6 px-8 py-3 bg-accent text-white rounded-xl font-medium hover:bg-accent-dark transition-colors"
        >
          {currentIndex < questions.length - 1 ? '下一题' : '查看结果'}
        </button>
      )}

      {/* 未播放提示 */}
      {!hasPlayed && (
        <div className="text-center text-text-secondary mt-4">
          <p>点击上方播放按钮听句子</p>
        </div>
      )}
    </div>
  )
}
