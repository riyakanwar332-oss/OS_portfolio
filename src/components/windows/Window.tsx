import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Rnd } from 'react-rnd';
import type { WindowState } from '@/hooks/useWindowManager';

interface WindowProps {
  window: WindowState;
  isActive: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onUpdatePosition: (x: number, y: number) => void;
  onUpdateSize: (width: number, height: number) => void;
  children: React.ReactNode;
}

export const Window = ({
  window,
  isActive,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onUpdatePosition,
  onUpdateSize,
  children,
}: WindowProps) => {
  const rndRef = useRef<Rnd>(null);

  useEffect(() => {
    if (isActive && rndRef.current) {
      // Bring to front when active
      const element = rndRef.current.getSelfElement();
      if (element) {
        element.style.zIndex = String(window.zIndex);
      }
    }
  }, [isActive, window.zIndex]);

  return (
    <Rnd
      ref={rndRef}
      default={{
        x: window.x,
        y: window.y,
        width: window.width,
        height: window.height,
      }}
      position={{ x: window.x, y: window.y }}
      size={{ width: window.width, height: window.height }}
      onDragStop={(_e, d) => {
        onUpdatePosition(d.x, d.y);
      }}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        onUpdateSize(parseInt(ref.style.width), parseInt(ref.style.height));
        onUpdatePosition(position.x, position.y);
      }}
      onMouseDown={onFocus}
      minWidth={300}
      minHeight={200}
      bounds="parent"
      dragHandleClassName="window-titlebar"
      style={{
        zIndex: window.zIndex,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.85 }}
        transition={{ 
          type: 'spring',
          stiffness: 300,
          damping: 25,
        }}
        className="w-full h-full os-window flex flex-col"
        style={{
          opacity: isActive ? 1 : 0.8,
        }}
      >
        {/* Title Bar */}
        <div 
          className="window-titlebar h-9 os-window-titlebar flex items-center justify-between px-2 select-none"
          onMouseDown={onFocus}
        >
          {/* Left: Icon and Title */}
          <div className="flex items-center gap-2">
            <span className="text-sm">{window.icon}</span>
            <span className="font-mono text-sm text-os-cyan truncate max-w-[200px]">
              {window.title}
            </span>
          </div>

          {/* Right: Window Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={onMinimize}
              className="w-6 h-6 flex items-center justify-center text-os-text-dim hover:text-os-cyan hover:bg-os-cyan/10 transition-colors"
            >
              ─
            </button>
            <button
              onClick={onMaximize}
              className="w-6 h-6 flex items-center justify-center text-os-text-dim hover:text-os-cyan hover:bg-os-cyan/10 transition-colors"
            >
              □
            </button>
            <button
              onClick={onClose}
              className="w-6 h-6 flex items-center justify-center text-os-text-dim hover:text-os-magenta hover:bg-os-magenta/10 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div 
          className="flex-1 overflow-auto bg-os-window-bg"
          onMouseDown={onFocus}
        >
          {children}
        </div>

        {/* Resize Handles - visible on hover */}
        <div className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize opacity-0 hover:opacity-100 transition-opacity">
          <div className="absolute bottom-1 right-1 w-2 h-2 bg-os-cyan/50" />
        </div>
      </motion.div>
    </Rnd>
  );
};
