import { useState } from 'react'
import {
  SymbolRecognitionTraining,
  SymbolExpressionTraining,
  SentencePracticeTraining,
  CommunicationTurnTraining,
} from '../components/training'

type TrainingType = 'recognition' | 'expression' | 'sentence' | 'turn' | null

export default function TrainingPage() {
  const [activeTraining, setActiveTraining] = useState<TrainingType>(null)

  const trainingTypes = [
    {
      id: 'recognition' as const,
      icon: '🎯',
      title: '符号识别',
      description: '看图选含义',
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 'expression' as const,
      icon: '🗣️',
      title: '符号表达',
      description: '选符号说话',
      color: 'from-green-400 to-green-600',
    },
    {
      id: 'sentence' as const,
      icon: '✏️',
      title: '句式练习',
      description: '补全句子',
      color: 'from-orange-400 to-orange-600',
    },
    {
      id: 'turn' as const,
      icon: '💬',
      title: '交流轮替',
      description: '模拟对话',
      color: 'from-purple-400 to-purple-600',
    },
  ]

  // Render active training component
  if (activeTraining) {
    return (
      <div className="page-enter">
        <button
          onClick={() => setActiveTraining(null)}
          className="mb-4 flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
        >
          <span>←</span>
          <span>返回训练选择</span>
        </button>

        <div className="bg-white rounded-2xl p-6 shadow-soft">
          {activeTraining === 'recognition' && <SymbolRecognitionTraining />}
          {activeTraining === 'expression' && <SymbolExpressionTraining />}
          {activeTraining === 'sentence' && <SentencePracticeTraining />}
          {activeTraining === 'turn' && <CommunicationTurnTraining />}
        </div>
      </div>
    )
  }

  // Training selection view
  return (
    <div className="page-enter">
      <h1 className="text-2xl font-semibold text-text-primary mb-6">训练模式</h1>
      
      {/* 训练类型选择 */}
      <div className="grid grid-cols-2 gap-4">
        {trainingTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveTraining(type.id)}
            className={`bg-gradient-to-br ${type.color} rounded-2xl p-6 shadow-soft card-hover text-left text-white transition-all hover:scale-[1.02] active:scale-[0.98]`}
          >
            <div className="text-4xl mb-3">{type.icon}</div>
            <h3 className="font-semibold text-lg mb-1">{type.title}</h3>
            <p className="text-sm text-white/80">{type.description}</p>
          </button>
        ))}
      </div>

      {/* 训练统计 */}
      <div className="mt-8 bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white">
        <h3 className="font-semibold text-lg mb-4">今日训练</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-3xl font-bold">0</div>
            <div className="text-sm text-white/80">完成任务</div>
          </div>
          <div>
            <div className="text-3xl font-bold">--</div>
            <div className="text-sm text-white/80">正确率</div>
          </div>
          <div>
            <div className="text-3xl font-bold">🔔</div>
            <div className="text-sm text-white/80">连续0天</div>
          </div>
        </div>
      </div>

      {/* 提示信息 */}
      <div className="mt-6 p-4 bg-accent/10 rounded-xl">
        <p className="text-sm text-accent-dark">
          💡 提示：每天坚持训练10分钟，效果更好哦！
        </p>
      </div>
    </div>
  )
}