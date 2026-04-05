import { useState } from 'react'
import { useStore } from '../stores/useStore'

export default function MessagePreview() {
  const { 
    currentMessage, 
    currentSymbolObjects,
    clearCurrentMessage, 
    addMessage,
    messages,
    deleteMessage
  } = useStore()
  const [isPlaying, setIsPlaying] = useState(false)

  // 用标签文字播放，不用处理emoji
  const speakText = (text: string) => {
    if (!text || isPlaying) return
    setIsPlaying(true)
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)
    speechSynthesis.speak(utterance)
  }

  // 播放当前编辑的消息
  const speakCurrent = () => {
    const text = currentSymbolObjects.map(s => s.label).join('')
    speakText(text)
  }

  // 播放历史消息
  const speakMessage = (content: string) => {
    speakText(content)
  }

  const handleSend = () => {
    if (!currentMessage.trim()) return
    const textOnly = currentSymbolObjects.map(s => s.label).join('')
    const newMessage = {
      id: Date.now().toString(),
      content: textOnly,
      symbols: [],
      isPlayed: false,
      createdAt: new Date(),
      isFavorite: false
    }
    addMessage(newMessage)
    speakCurrent()
    clearCurrentMessage()
  }

  const handleClear = () => {
    speechSynthesis.cancel()
    setIsPlaying(false)
    clearCurrentMessage()
  }

  // 删除最后一个符号
  const handleRemoveLast = () => {
    if (currentSymbolObjects.length === 0) return
    const lastSymbol = currentSymbolObjects[currentSymbolObjects.length - 1]
    useStore.getState().removeSymbol(lastSymbol.id)
  }

  return (
    <div className="bg-card rounded-2xl p-4 shadow-soft flex flex-col h-full">
      {/* 消息显示区 - 图标卡片样式 */}
      <div className="bg-white rounded-2xl p-4 flex-1 min-h-[100px] shadow-inner flex items-center justify-center">
        {currentSymbolObjects.length > 0 ? (
          <div className="flex flex-wrap gap-2 justify-center overflow-auto max-h-full">
            {currentSymbolObjects.map((symbol) => (
              <div
                key={symbol.id}
                className="flex flex-col items-center justify-center p-2 bg-primary/5 rounded-xl min-w-[60px] border border-primary/20"
              >
                <span className="text-3xl">{symbol.image}</span>
                <span className="text-xs font-medium text-text-primary mt-1">{symbol.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-xl text-text-secondary/50">点击符号组成句子...</p>
          </div>
        )}
      </div>

      {/* 操作按钮 - 图标在上，文字在下 */}
      <div className="flex gap-3 mt-4 justify-center">
        {/* 播放按钮 */}
        <button
          onClick={speakCurrent}
          disabled={!currentMessage || isPlaying}
          className={`flex flex-col items-center gap-1 py-3 px-6 rounded-xl transition-all btn-press
            ${currentMessage 
              ? 'bg-secondary text-white hover:bg-secondary-dark' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          <span className={`text-3xl ${isPlaying ? 'animate-pulse' : ''}`}>🔊</span>
          <span className="text-sm font-medium">播放</span>
        </button>

        {/* 清空按钮 */}
        <button
          onClick={handleClear}
          disabled={!currentMessage}
          className={`flex flex-col items-center gap-1 py-3 px-6 rounded-xl transition-all btn-press
            ${currentMessage 
              ? 'bg-gray-200 text-text-secondary hover:bg-gray-300' 
              : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }
          `}
        >
          <span className="text-3xl">🗑️</span>
          <span className="text-sm font-medium">清空</span>
        </button>

        {/* 撤销按钮 */}
        <button
          onClick={handleRemoveLast}
          disabled={currentSymbolObjects.length === 0}
          className={`flex flex-col items-center gap-1 py-3 px-6 rounded-xl transition-all btn-press
            ${currentSymbolObjects.length > 0 
              ? 'bg-orange-400 text-white hover:bg-orange-500' 
              : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }
          `}
        >
          <span className="text-3xl">↩️</span>
          <span className="text-sm font-medium">撤销</span>
        </button>

        {/* 发送按钮 */}
        <button
          onClick={handleSend}
          disabled={!currentMessage}
          className={`flex flex-col items-center gap-1 py-3 px-6 rounded-xl transition-all btn-press
            ${currentMessage 
              ? 'bg-primary text-white hover:bg-primary-dark' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          <span className="text-3xl">📤</span>
          <span className="text-sm font-medium">发送</span>
        </button>
      </div>

      {/* 消息历史 */}
      {messages.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-medium text-text-secondary">最近发送</h3>
            <button
              onClick={() => messages.forEach(msg => deleteMessage(msg.id))}
              className="text-xs text-red-500 hover:text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors"
            >
              清空
            </button>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {messages.slice(0, 5).map((msg) => (
              <button
                key={msg.id}
                onClick={() => speakMessage(msg.content)}
                className="w-full text-left p-3 bg-white rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-between"
              >
                <span className="text-sm text-text-primary truncate">{msg.content}</span>
                <span className="text-lg ml-2">🔊</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
