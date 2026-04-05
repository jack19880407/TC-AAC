import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Message, Symbol, Category, UserSettings, TrainingRecord } from '../types'

interface AppState {
  // 当前用户
  currentUser: User | null
  setCurrentUser: (user: User | null) => void
  
  // 当前消息（编辑中）
  currentMessage: string
  currentSymbols: string[]
  currentSymbolObjects: Symbol[]
  setCurrentMessage: (message: string) => void
  addSymbol: (symbol: Symbol) => void
  removeSymbol: (symbolId: string) => void
  clearCurrentMessage: () => void
  
  // 消息历史
  messages: Message[]
  addMessage: (message: Message) => void
  toggleFavorite: (messageId: string) => void
  deleteMessage: (messageId: string) => void
  
  // 选中的分类
  selectedCategory: string
  setSelectedCategory: (categoryId: string) => void
  
  // 符号库
  symbols: Symbol[]
  setSymbols: (symbols: Symbol[]) => void
  
  // 分类
  categories: Category[]
  setCategories: (categories: Category[]) => void
  
  // 用户设置
  updateSettings: (settings: Partial<UserSettings>) => void
  
  // 播放状态
  isPlaying: boolean
  setIsPlaying: (playing: boolean) => void

  // 训练记录
  trainingRecords: TrainingRecord[]
  addTrainingRecord: (record: TrainingRecord) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // 当前用户
      currentUser: null,
      setCurrentUser: (user) => set({ currentUser: user }),
      
      // 当前消息
      currentMessage: '',
      currentSymbols: [],
      currentSymbolObjects: [],
      setCurrentMessage: (message) => set({ currentMessage: message }),
      addSymbol: (symbol) => set((state) => ({
        currentMessage: state.currentMessage + symbol.image + ' ' + symbol.label,
        currentSymbols: [...state.currentSymbols, symbol.id],
        currentSymbolObjects: [...state.currentSymbolObjects, symbol]
      })),
      removeSymbol: (symbolId) => set((state) => ({
        currentSymbols: state.currentSymbols.filter(id => id !== symbolId),
        currentSymbolObjects: state.currentSymbolObjects.filter(s => s.id !== symbolId)
      })),
      clearCurrentMessage: () => set({ currentMessage: '', currentSymbols: [], currentSymbolObjects: [] }),
      
      // 消息历史
      messages: [],
      addMessage: (message) => set((state) => ({
        messages: [message, ...state.messages].slice(0, 50)
      })),
      toggleFavorite: (messageId) => set((state) => ({
        messages: state.messages.map(msg =>
          msg.id === messageId ? { ...msg, isFavorite: !msg.isFavorite } : msg
        )
      })),
      deleteMessage: (messageId) => set((state) => ({
        messages: state.messages.filter(msg => msg.id !== messageId)
      })),
      
      // 选中的分类
      selectedCategory: 'basic',
      setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),
      
      // 符号库
      symbols: [],
      setSymbols: (symbols) => set({ symbols }),
      
      // 分类
      categories: [
        { id: 'basic', name: '基础', icon: '🏠', order: 1 },
        { id: 'food', name: '食物', icon: '🍎', order: 2 },
        { id: 'drink', name: '饮料', icon: '🥤', order: 3 },
        { id: 'people', name: '人物', icon: '👨', order: 4 },
        { id: 'action', name: '动作', icon: '🏃', order: 5 },
        { id: 'emotion', name: '情绪', icon: '😊', order: 6 },
        { id: 'place', name: '地点', icon: '📍', order: 7 },
        { id: 'daily', name: '日常', icon: '📅', order: 8 },
        { id: 'nature', name: '自然', icon: '🌳', order: 9 },
        { id: 'color', name: '颜色', icon: '🎨', order: 10 },
        { id: 'number', name: '数字', icon: '🔢', order: 11 },
        { id: 'question', name: '问题', icon: '❓', order: 12 },
        { id: 'animal', name: '动物', icon: '🐾', order: 13 },
        { id: 'body', name: '身体', icon: '🧍', order: 14 },
        { id: 'weather', name: '天气', icon: '☀️', order: 15 },
        { id: 'transport', name: '交通', icon: '🚗', order: 16 },
      ],
      setCategories: (categories) => set({ categories }),
      
      // 用户设置
      updateSettings: (settings) => set((state) => ({
        currentUser: state.currentUser 
          ? { ...state.currentUser, settings: { ...state.currentUser.settings, ...settings } }
          : null
      })),
      
      // 播放状态
      isPlaying: false,
      setIsPlaying: (playing) => set({ isPlaying: playing }),

      // 训练记录
      trainingRecords: [],
      addTrainingRecord: (record) => set((state) => ({
        trainingRecords: [record, ...state.trainingRecords].slice(0, 100)
      })),
    }),
    {
      name: 'xiaoluoahaac-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        messages: state.messages,
        symbols: state.symbols,
        trainingRecords: state.trainingRecords,
      }),
    }
  )
)
