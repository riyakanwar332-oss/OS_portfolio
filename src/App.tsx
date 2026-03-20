import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BootSequence } from '@/components/os/BootSequence';
import { Desktop } from '@/components/os/Desktop';
import { Taskbar } from '@/components/os/Taskbar';
import { ContextMenu } from '@/components/os/ContextMenu';
import { WindowManager } from '@/components/os/WindowManager';
import { Scanlines } from '@/components/ui/Scanlines';
import { PixelCursor } from '@/components/ui/PixelCursor';
import { useWindowManager } from '@/hooks/useWindowManager';
import { useContextMenu } from '@/hooks/useContextMenu';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { desktopIcons, wallpapers } from '@/lib/filesystem';

function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [, setWallpaperIndex] = useState(0);
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  
  const windowManager = useWindowManager();
  const contextMenu = useContextMenu();
  const soundEffects = useSoundEffects();

  // Handle boot completion
  const handleBootComplete = useCallback(() => {
    setIsBooting(false);
    soundEffects.playSound('boot');
  }, [soundEffects]);

  // Open an application window
  const handleOpenApp = useCallback((appId: string) => {
    const icon = desktopIcons.find(i => i.appId === appId);
    if (!icon) return;

    // Check if window already exists
    const existingWindow = windowManager.windows.find(w => w.appId === appId);
    if (existingWindow) {
      windowManager.restoreWindow(existingWindow.id);
      windowManager.focusWindow(existingWindow.id);
      return;
    }

    // Default sizes for different apps
    const defaultSizes: Record<string, { width: number; height: number }> = {
      about: { width: 550, height: 500 },
      projects: { width: 800, height: 550 },
      skills: { width: 700, height: 450 },
      terminal: { width: 600, height: 400 },
      mail: { width: 700, height: 500 },
      player: { width: 450, height: 500 },
      recycle: { width: 300, height: 200 },
    };

    const titleMap: Record<string, string> = {
      about: 'about.txt - Notepad',
      projects: 'projects/ - File Explorer',
      skills: 'sysinfo.exe - System Information',
      terminal: 'terminal.exe - Terminal',
      mail: 'mail.exe - Email Client',
      player: 'player.exe - Media Player',
      recycle: 'recycle_bin/',
    };

    windowManager.openWindow(
      appId,
      titleMap[appId] || icon.name,
      icon.icon,
      defaultSizes[appId]
    );
    
    soundEffects.playSound('open');
  }, [windowManager, soundEffects]);

  // Handle desktop context menu
  const handleDesktopContextMenu = useCallback((x: number, y: number) => {
    contextMenu.showMenu(x, y);
  }, [contextMenu]);

  // Context menu actions
  const handleRefresh = useCallback(() => {
    // Refresh desktop - just a visual feedback
    window.location.reload();
  }, []);

  const handleChangeWallpaper = useCallback(() => {
    setWallpaperIndex(prev => (prev + 1) % wallpapers.length);
  }, []);

  const handleSystemInfo = useCallback(() => {
    handleOpenApp('skills');
  }, [handleOpenApp]);

  const handleAboutMachine = useCallback(() => {
    handleOpenApp('about');
  }, [handleOpenApp]);

  // Shutdown handler
  const handleShutdown = useCallback(() => {
    setIsShuttingDown(true);
    setTimeout(() => {
      window.location.reload();
    }, 2000);
  }, []);

  // Close context menu on click outside
  useEffect(() => {
    const handleClick = () => {
      if (contextMenu.menuState.isVisible) {
        contextMenu.hideMenu();
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [contextMenu]);

  // Handle window close sound
  const handleCloseWindow = useCallback((id: string) => {
    windowManager.closeWindow(id);
    soundEffects.playSound('close');
  }, [windowManager, soundEffects]);

  if (isShuttingDown) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="font-orbitron text-os-cyan text-2xl mb-4 animate-pulse">
            SHUTTING DOWN ARNIM OS...
          </div>
          <div className="font-mono text-os-text-dim text-sm">
            Please wait
          </div>
        </div>
        <Scanlines />
        <PixelCursor />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Boot Sequence */}
      <AnimatePresence>
        {isBooting && (
          <BootSequence onComplete={handleBootComplete} />
        )}
      </AnimatePresence>

      {/* Desktop */}
      {!isBooting && (
        <>
          <Desktop
            onContextMenu={handleDesktopContextMenu}
            onOpenApp={handleOpenApp}
          />

          {/* Window Manager */}
          <WindowManager
            windows={windowManager.windows}
            activeWindowId={windowManager.activeWindowId}
            onCloseWindow={handleCloseWindow}
            onMinimizeWindow={windowManager.minimizeWindow}
            onMaximizeWindow={windowManager.maximizeWindow}
            onFocusWindow={windowManager.focusWindow}
            onUpdatePosition={windowManager.updateWindowPosition}
            onUpdateSize={windowManager.updateWindowSize}
            onOpenApp={handleOpenApp}
          />

          {/* Context Menu */}
          <AnimatePresence>
            {contextMenu.menuState.isVisible && (
              <ContextMenu
                x={contextMenu.menuState.x}
                y={contextMenu.menuState.y}
                onRefresh={handleRefresh}
                onChangeWallpaper={handleChangeWallpaper}
                onSystemInfo={handleSystemInfo}
                onAboutMachine={handleAboutMachine}
                onClose={contextMenu.hideMenu}
              />
            )}
          </AnimatePresence>

          {/* Taskbar */}
          <Taskbar
            windows={windowManager.windows}
            activeWindowId={windowManager.activeWindowId}
            onRestoreWindow={windowManager.restoreWindow}
            onOpenApp={handleOpenApp}
            onShutdown={handleShutdown}
            isMuted={soundEffects.isMuted}
            onToggleMute={soundEffects.toggleMute}
          />
        </>
      )}

      {/* Global Overlays */}
      <Scanlines />
      <PixelCursor />
    </div>
  );
}

export default App;
