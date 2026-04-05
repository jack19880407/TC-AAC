// 用户档案
export interface User {
  id: string
  name: string
  age: number
  diagnosis?: 'autism' | 'developmental-delay' | 'other'
  avatar?: string
  createdAt: Date
  settings: UserSettings
}

// 用户设置
export interface UserSettings {
  symbolSize: 'small' | 'medium' | 'large'
  speechRate: number
  soundEffects: boolean
  highContrast: boolean
  categories: string[]
}

// 符号
export interface Symbol {
  id: string
  label: string
  image: string
  sound?: string
  category: string
  tags: string[]
  isCustom?: boolean
}

// 消息/语句
export interface Message {
  id: string
  content: string
  symbols: string[]
  isPlayed: boolean
  createdAt: Date
  isFavorite: boolean
}

// 分类
export interface Category {
  id: string
  name: string
  icon: string
  order: number
}

// 训练记录
export interface TrainingRecord {
  id: string
  userId: string
  taskType: 'recognition' | 'expression' | 'sentence' | 'conversation'
  taskId: string
  score: number
  responseTime: number
  completedAt: Date
}

// 成就
export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt?: Date
  progress?: number
}

// 训练任务
export interface TrainingTask {
  id: string
  type: 'recognition' | 'expression' | 'sentence' | 'conversation'
  title: string
  description: string
  targetSymbols: string[]
  difficulty: 'easy' | 'medium' | 'hard'
}

// 进度数据
export interface ProgressData {
  totalMessages: number
  messagesThisWeek: number
  streakDays: number
  avgAccuracy: number
  favoriteSymbols: string[]
  recentAchievements: Achievement[]
}
