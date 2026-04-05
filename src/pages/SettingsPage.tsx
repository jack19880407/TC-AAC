import { useState } from 'react'
import { useStore } from '../stores/useStore'

export default function SettingsPage() {
  const { currentUser, setCurrentUser } = useStore()
  const [name, setName] = useState(currentUser?.name || '')
  const [age, setAge] = useState(currentUser?.age || 5)
  const [diagnosis, setDiagnosis] = useState<'autism' | 'developmental-delay' | 'other'>(currentUser?.diagnosis || 'autism')
  const [speechRate, setSpeechRate] = useState(currentUser?.settings.speechRate || 0.8)

  const handleSave = () => {
    setCurrentUser({
      id: currentUser?.id || Date.now().toString(),
      name,
      age,
      diagnosis: diagnosis as 'autism' | 'developmental-delay' | 'other',
      createdAt: currentUser?.createdAt || new Date(),
      settings: {
        symbolSize: 'medium',
        speechRate,
        soundEffects: true,
        highContrast: false,
        categories: []
      }
    })
    alert('保存成功！')
  }

  return (
    <div className="page-enter">
      <h1 className="text-2xl font-semibold text-text-primary mb-6">设置中心</h1>
      
      {/* 用户信息 */}
      <div className="bg-white rounded-2xl p-6 shadow-soft mb-4">
        <h3 className="font-semibold text-lg text-text-primary mb-4">👤 用户信息</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-1">姓名</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入姓名"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-1">年龄</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              min={1}
              max={20}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-1">诊断类型</label>
            <select
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value as 'autism' | 'developmental-delay' | 'other')}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
            >
              <option value="autism">自闭症</option>
              <option value="developmental-delay">发育迟缓</option>
              <option value="other">其他</option>
            </select>
          </div>
        </div>
      </div>

      {/* 语音设置 */}
      <div className="bg-white rounded-2xl p-6 shadow-soft mb-4">
        <h3 className="font-semibold text-lg text-text-primary mb-4">🔊 语音设置</h3>
        
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm text-text-secondary">语速</label>
            <span className="text-sm text-primary font-medium">{speechRate.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={1.5}
            step={0.1}
            value={speechRate}
            onChange={(e) => setSpeechRate(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>慢</span>
            <span>正常</span>
            <span>快</span>
          </div>
        </div>

        <button
          onClick={() => {
            const utterance = new SpeechSynthesisUtterance('你好，我是小螺号')
            utterance.lang = 'zh-CN'
            utterance.rate = speechRate
            speechSynthesis.speak(utterance)
          }}
          className="mt-4 w-full py-3 bg-secondary text-white rounded-xl font-medium hover:bg-secondary-dark transition-colors btn-press"
        >
          🔊 测试语音
        </button>
      </div>

      {/* 显示设置 */}
      <div className="bg-white rounded-2xl p-6 shadow-soft mb-4">
        <h3 className="font-semibold text-lg text-text-primary mb-4">📱 显示设置</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-text-primary">符号大小</span>
            <select className="px-4 py-2 rounded-xl border border-gray-200 bg-white">
              <option value="small">小</option>
              <option value="medium">中</option>
              <option value="large">大</option>
            </select>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <span className="text-text-primary">音效</span>
              <p className="text-xs text-text-secondary">点击符号时播放音效</p>
            </div>
            <button className="w-12 h-7 bg-primary rounded-full relative transition-colors">
              <div className="w-5 h-5 bg-white rounded-full absolute top-1 right-1 transition-all" />
            </button>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <span className="text-text-primary">高对比度</span>
              <p className="text-xs text-text-secondary">增强界面对比度</p>
            </div>
            <button className="w-12 h-7 bg-gray-200 rounded-full relative transition-colors">
              <div className="w-5 h-5 bg-white rounded-full absolute top-1 left-1 transition-all" />
            </button>
          </div>
        </div>
      </div>

      {/* 保存按钮 */}
      <button
        onClick={handleSave}
        className="w-full py-4 bg-primary text-white rounded-2xl font-semibold text-lg hover:bg-primary-dark transition-colors btn-press shadow-md"
      >
        保存设置
      </button>

      {/* 版本信息 */}
      <p className="text-center text-xs text-text-secondary mt-6">
        小螺号 AAC v1.0.0 | 上海小螺号能力开发中心
      </p>
    </div>
  )
}
