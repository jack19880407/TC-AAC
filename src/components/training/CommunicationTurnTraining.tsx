import { useState } from 'react'
import { useStore } from '../../stores/useStore'

interface ConversationStep {
  speaker: 'AI' | 'Me'
  message: string
  symbolMessage: string
  expectedResponse?: string[]
}

const conversations = [
  {
    aiMessage: '你好！',
    aiSymbol: '👋 你好！',
    expectedResponses: ['你好！', '嗨！', '你好呀！'],
  },
  {
    aiMessage: '你今天感觉怎么样？',
    aiSymbol: '😊 你今天感觉怎么样？',
    expectedResponses: ['开心', '难过', '生气', '害怕'],
  },
  {
    aiMessage: '你想吃什么？',
    aiSymbol: '🍎 你想吃什么呢？',
    expectedResponses: ['苹果', '香蕉', '米饭', '面条'],
  },
  {
    aiMessage: '我们一起去玩吧！',
    aiSymbol: '🎮 我们一起去玩吧！',
    expectedResponses: ['好呀！', '去哪里？', '玩什么？'],
  },
  {
    aiMessage: '再见！下次再聊！',
    aiSymbol: '👋 再见！下次再聊！',
    expectedResponses: ['再见！', '拜拜！', '下次见！'],
  },
]

export default function CommunicationTurnTraining() {
  const [currentStep, setCurrentStep] = useState(0)
  const [history, setHistory] = useState<ConversationStep[]>([])
  const [myResponse, setMyResponse] = useState('')
  const [finished, setFinished] = useState(false)

  const currentConversation = conversations[currentStep]

  const handleSend = () => {
    if (!myResponse.trim()) return

    const newHistory: ConversationStep[] = [
      ...history,
      { speaker: 'AI', message: currentConversation.aiMessage, symbolMessage: currentConversation.aiSymbol },
      { speaker: 'Me', message: myResponse, symbolMessage: myResponse },
    ]
    setHistory(newHistory)
    setMyResponse('')

    // Move to next step
    if (currentStep < conversations.length - 1) {
      setTimeout(() => {
        setCurrentStep(s => s + 1)
      }, 500)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentStep(0)
    setHistory([])
    setMyResponse('')
    setFinished(false)
  }

  // Save training record when finished
  const addTrainingRecord = useStore(state => state.addTrainingRecord)

  if (finished) {
    // Save record - conversation training scores 100% for completion
    addTrainingRecord({
      id: Date.now().toString(),
      userId: '',
      taskType: 'conversation',
      taskId: 'communication-turn',
      score: 100,
      responseTime: 0,
      completedAt: new Date()
    })

    return (
      <div className="flex flex-col items-center justify-center py-8">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">对话练习完成！</h2>
        <p className="text-lg text-text-secondary mb-6">
          太棒了！你完成了 {conversations.length} 轮对话练习！
        </p>
        <div className="flex gap-4">
          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-600 transition-colors"
          >
            再来一次
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-white text-purple-500 border-2 border-purple-500 rounded-xl font-medium hover:bg-purple-500/10 transition-colors"
          >
            返回选择
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Conversation history */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-2">
        {history.map((step, index) => (
          <div
            key={index}
            className={`flex ${step.speaker === 'Me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-4 rounded-2xl ${
                step.speaker === 'Me'
                  ? 'bg-primary text-white rounded-br-sm'
                  : 'bg-white text-text-primary border border-gray-200 rounded-bl-sm'
              }`}
            >
              <p className="text-lg mb-1">{step.symbolMessage}</p>
            </div>
          </div>
        ))}

        {/* Current AI message */}
        {history.length === currentStep * 2 && (
          <div className="flex justify-start">
            <div className="max-w-[80%] p-4 rounded-2xl bg-white text-text-primary border border-gray-200 rounded-bl-sm">
              <p className="text-lg mb-1">{currentConversation.aiSymbol}</p>
            </div>
          </div>
        )}
      </div>

      {/* Suggested responses */}
      {history.length === currentStep * 2 && (
        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-2">快捷回复：</p>
          <div className="flex flex-wrap gap-2">
            {currentConversation.expectedResponses.map((response) => (
              <button
                key={response}
                onClick={() => setMyResponse(response)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm hover:border-primary hover:bg-primary/5 transition-colors"
              >
                {response}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input area */}
      <div className="flex gap-2">
        <input
          type="text"
          value={myResponse}
          onChange={(e) => setMyResponse(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="输入你的回复..."
          className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
        />
        <button
          onClick={handleSend}
          disabled={!myResponse.trim()}
          className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          发送
        </button>
      </div>

      {/* Progress indicator */}
      <div className="mt-4 flex justify-center gap-1">
        {conversations.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index < currentStep ? 'bg-green-500' : index === currentStep ? 'bg-primary' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  )
}