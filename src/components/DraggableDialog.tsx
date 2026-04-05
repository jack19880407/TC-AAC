import { useState, useRef, useEffect } from 'react'

interface DraggableDialogProps {
  children: React.ReactNode
}

type ResizeDirection = 'right' | 'left' | 'bottom' | null

export default function DraggableDialog({ children }: DraggableDialogProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [position, setPosition] = useState({ x: window.innerWidth - 400, y: 0 })
  const [size, setSize] = useState({ width: 450, height: 600 })
  const [isDragging, setIsDragging] = useState(false)
  const [resizeDirection, setResizeDirection] = useState<ResizeDirection>(null)
  const [isCollapsed, setIsCollapsed] = useState(false)
  
  const dialogRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 })
  const resizeRef = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0, initialWidth: 0, initialHeight: 0 })

  // Global mouse move/up handlers for drag and resize
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const deltaX = e.clientX - dragRef.current.startX
        const deltaY = dragRef.current.startY - e.clientY
        setPosition({
          x: dragRef.current.initialX + deltaX,
          y: Math.max(0, dragRef.current.initialY + deltaY)
        })
      }
      if (resizeDirection === 'right') {
        const deltaX = e.clientX - resizeRef.current.startX
        setSize({
          ...size,
          width: Math.max(250, Math.min(600, resizeRef.current.initialWidth + deltaX))
        })
      }
      if (resizeDirection === 'left') {
        const deltaX = e.clientX - resizeRef.current.startX
        const newWidth = Math.max(250, Math.min(600, resizeRef.current.initialWidth - deltaX))
        const widthDiff = resizeRef.current.initialWidth - newWidth
        setPosition({
          x: resizeRef.current.initialX + widthDiff,
          y: position.y
        })
        setSize({
          ...size,
          width: newWidth
        })
      }
      if (resizeDirection === 'bottom') {
        const deltaY = e.clientY - resizeRef.current.startY
        setSize({
          ...size,
          height: Math.max(300, Math.min(1000, resizeRef.current.initialHeight + deltaY))
        })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      setResizeDirection(null)
    }

    if (isDragging || resizeDirection) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, resizeDirection, position, size])

  const handleDragStart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: position.x,
      initialY: position.y
    }
  }

  const handleResizeStart = (direction: ResizeDirection) => (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setResizeDirection(direction)
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: position.x,
      initialY: position.y,
      initialWidth: size.width,
      initialHeight: size.height
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center text-2xl z-50 hover:bg-primary-dark"
      >
        💬
      </button>
    )
  }

  return (
    <div
      ref={dialogRef}
      style={{
        position: 'fixed',
        left: position.x,
        bottom: position.y,
        width: size.width,
        height: isCollapsed ? 'auto' : size.height,
        zIndex: 50
      }}
      className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
    >
      {/* 头部 - 拖动区域 */}
      <div
        className="bg-gray-100 px-4 py-2 flex items-center justify-between cursor-grab active:cursor-grabbing"
        onMouseDown={handleDragStart}
      >
        <span className="text-sm text-gray-500">拖动</span>
        <div className="flex gap-2">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-6 h-6 rounded-full bg-gray-300 hover:bg-gray-400 flex items-center justify-center text-xs"
          >
            {isCollapsed ? '▼' : '▲'}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="w-6 h-6 rounded-full bg-red-400 hover:bg-red-500 flex items-center justify-center text-white text-xs"
          >
            ✕
          </button>
        </div>
      </div>
      
      {/* 内容区域 */}
      {!isCollapsed && (
        <div className="flex-1 overflow-hidden relative">
          {children}
          
          {/* 左侧调整把手 */}
          <div
            className="absolute left-0 top-0 bottom-0 w-3 cursor-ew-resize hover:bg-primary/20 transition-colors"
            onMouseDown={handleResizeStart('left')}
          />
          
          {/* 右侧调整把手 */}
          <div
            className="absolute right-0 top-0 bottom-0 w-3 cursor-ew-resize hover:bg-primary/20 transition-colors"
            onMouseDown={handleResizeStart('right')}
          />
          
          {/* 底部调整把手 */}
          <div
            className="absolute bottom-0 left-0 right-0 h-3 cursor-ns-resize hover:bg-primary/20 transition-colors"
            onMouseDown={handleResizeStart('bottom')}
          />
        </div>
      )}
    </div>
  )
}