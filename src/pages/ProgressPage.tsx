import { useStore } from '../stores/useStore'
import { useMemo } from 'react'

export default function ProgressPage() {
  const { currentUser, messages, trainingRecords } = useStore()

  // Calculate real stats from training records
  const stats = useMemo(() => {
    const totalSessions = trainingRecords.length
    const avgAccuracy = totalSessions > 0
      ? Math.round(trainingRecords.reduce((sum, r) => sum + r.score, 0) / totalSessions)
      : 0
    const lastTraining = trainingRecords.length > 0
      ? new Date(trainingRecords[0].completedAt).toLocaleDateString('zh-CN')
      : null

    // Training count by type
    const byType = trainingRecords.reduce((acc, r) => {
      acc[r.taskType] = (acc[r.taskType] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return { totalSessions, avgAccuracy, lastTraining, byType }
  }, [trainingRecords])

  return (
    <div className="page-enter">
      <h1 className="text-2xl font-semibold text-text-primary mb-6">成长中心</h1>

      {/* 欢迎卡片 */}
      <div className="bg-gradient-to-r from-accent to-pink-400 rounded-2xl p-6 text-white mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-4xl">
            🐚
          </div>
          <div>
            <h2 className="text-xl font-semibold">
              {currentUser?.name || '小使用者'}加油！
            </h2>
            <p className="text-white/80 text-sm mt-1">
              已发送 {messages.length} 条消息，继续努力！ ✨
            </p>
          </div>
        </div>
      </div>

      {/* 训练统计 */}
      <div className="bg-white rounded-2xl p-6 shadow-soft mb-6">
        <h3 className="font-semibold text-lg text-text-primary mb-4">📊 训练统计</h3>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-3xl font-bold text-primary">{stats.totalSessions}</div>
            <div className="text-sm text-text-secondary mt-1">训练次数</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-3xl font-bold text-secondary">{stats.avgAccuracy}%</div>
            <div className="text-sm text-text-secondary mt-1">平均正确率</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-lg font-bold text-accent">
              {stats.lastTraining || '暂无'}
            </div>
            <div className="text-sm text-text-secondary mt-1">最近训练</div>
          </div>
        </div>

        {/* 各类训练次数 */}
        {stats.totalSessions > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex flex-wrap gap-2">
              {Object.entries(stats.byType).map(([type, count]) => (
                <span key={type} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {type === 'recognition' && '看图选含义'} {count}次
                </span>
              ))}
              {stats.byType['expression'] && (
                <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm">
                  选符号说话 {stats.byType['expression']}次
                </span>
              )}
              {stats.byType['sentence'] && (
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                  听句子填空 {stats.byType['sentence']}次
                </span>
              )}
              {stats.byType['conversation'] && (
                <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">
                  模拟对话 {stats.byType['conversation']}次
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 进步数据 */}
      <div className="bg-white rounded-2xl p-6 shadow-soft">
        <h3 className="font-semibold text-lg text-text-primary mb-4">📈 本周进步</h3>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text-secondary">消息数量</span>
              <span className="text-text-primary font-medium">{messages.length} 条</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-success rounded-full" style={{ width: `${Math.min(messages.length * 5, 100)}%` }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text-secondary">训练完成</span>
              <span className="text-text-primary font-medium">{stats.totalSessions} 次</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-secondary rounded-full" style={{ width: `${Math.min(stats.totalSessions * 10, 100)}%` }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text-secondary">平均正确率</span>
              <span className="text-text-primary font-medium">{stats.avgAccuracy}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: `${stats.avgAccuracy}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* 激励提示 */}
      {stats.totalSessions === 0 && messages.length === 0 && (
        <div className="mt-6 p-4 bg-card rounded-xl border-2 border-dashed border-primary/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">💪</span>
            <div>
              <h4 className="font-medium text-text-primary">开始你的学习之旅！</h4>
              <p className="text-sm text-text-secondary">发送消息或完成训练来记录你的进步</p>
            </div>
          </div>
        </div>
      )}

      {stats.totalSessions > 0 && stats.avgAccuracy >= 80 && (
        <div className="mt-6 p-4 bg-card rounded-xl border-2 border-dashed border-primary/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎉</span>
            <div>
              <h4 className="font-medium text-text-primary">太棒了！</h4>
              <p className="text-sm text-text-secondary">你的平均正确率达到 {stats.avgAccuracy}%！</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}