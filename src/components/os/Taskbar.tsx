import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { WindowState } from '@/hooks/useWindowManager';
import { StartMenu } from './StartMenu';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: string | null;
  onRestoreWindow: (id: string) => void;
  onOpenApp: (appId: string) => void;
  onShutdown: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({
  windows,
  activeWindowId,
  onRestoreWindow,
  onOpenApp,
  onShutdown,
  isMuted,
  onToggleMute,
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const handleStartClick = () => {
    setIsStartMenuOpen(prev => !prev);
  };

  const handleAppClick = (windowId: string) => {
    if (activeWindowId === windowId) {
      // Minimize if already active
      // This would need to be passed down from parent
    } else {
      onRestoreWindow(windowId);
    }
  };

  return (
    <>
      {/* Start Menu */}
      <AnimatePresence>
        {isStartMenuOpen && (
          <StartMenu
            onOpenApp={(appId) => {
              onOpenApp(appId);
              setIsStartMenuOpen(false);
            }}
            onShutdown={onShutdown}
            onClose={() => setIsStartMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Taskbar */}
      <div className="fixed bottom-0 left-0 right-0 h-12 os-taskbar z-[1000] flex items-center px-2">
        {/* Start Button */}
        <motion.button
          className="h-9 px-4 flex items-center gap-2 border border-os-cyan/50 bg-os-cyan/10 text-os-cyan font-orbitron text-sm hover:bg-os-cyan/20 transition-colors"
          onClick={handleStartClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            boxShadow: isStartMenuOpen 
              ? '0 0 15px rgba(0, 255, 255, 0.5)' 
              : 'none',
          }}
        >
          <span className="text-lg">⬡</span>
          <span>START</span>
        </motion.button>

        {/* Running Apps */}
        <div className="flex-1 flex items-center gap-1 px-2 overflow-x-auto">
          {windows.filter(w => !w.isMinimized).map(window => (
            <motion.button
              key={window.id}
              className={`h-9 px-3 flex items-center gap-2 text-sm font-mono whitespace-nowrap transition-all ${
                activeWindowId === window.id
                  ? 'bg-os-cyan/20 text-os-cyan border border-os-cyan/50'
                  : 'bg-os-window-bg text-os-text-dim border border-os-border hover:bg-os-cyan/10'
              }`}
              onClick={() => handleAppClick(window.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{window.icon}</span>
              <span className="hidden sm:inline">{window.title}</span>
            </motion.button>
          ))}
        </div>

        {/* System Tray */}
        <div className="flex items-center gap-3 px-3">
          {/* SFX Toggle */}
          <button
            onClick={onToggleMute}
            className="font-mono text-xs text-os-text-dim hover:text-os-cyan transition-colors"
          >
            [SFX: {isMuted ? 'OFF' : 'ON'}]
          </button>

          {/* WiFi Icon */}
          <div className="text-os-text-dim">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12.55a11 11 0 0 1 14.08 0" />
              <path d="M1.42 9a16 16 0 0 1 21.16 0" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <line x1="12" y1="20" x2="12.01" y2="20" />
            </svg>
          </div>

          {/* Clock */}
          <div className="font-mono text-os-cyan text-sm min-w-[80px] text-right">
            {formatTime(currentTime)}
          </div>
        </div>
      </div>
    </>
  );
};
