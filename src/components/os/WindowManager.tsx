import { AnimatePresence } from 'framer-motion';
import type { WindowState } from '@/hooks/useWindowManager';
import { Window } from '@/components/windows/Window';
import { AboutApp } from '@/components/windows/AboutApp';
import { ProjectsApp } from '@/components/windows/ProjectsApp';
import { SkillsApp } from '@/components/windows/SkillsApp';
import { TerminalApp } from '@/components/windows/TerminalApp';
import { MailApp } from '@/components/windows/MailApp';
import { MediaPlayerApp } from '@/components/windows/MediaPlayerApp';

interface WindowManagerProps {
  windows: WindowState[];
  activeWindowId: string | null;
  onCloseWindow: (id: string) => void;
  onMinimizeWindow: (id: string) => void;
  onMaximizeWindow: (id: string) => void;
  onFocusWindow: (id: string) => void;
  onUpdatePosition: (id: string, x: number, y: number) => void;
  onUpdateSize: (id: string, width: number, height: number) => void;
  onOpenApp: (appId: string) => void;
}

export const WindowManager = ({
  windows,
  activeWindowId,
  onCloseWindow,
  onMinimizeWindow,
  onMaximizeWindow,
  onFocusWindow,
  onUpdatePosition,
  onUpdateSize,
  onOpenApp,
}: WindowManagerProps) => {
  const renderAppContent = (win: WindowState) => {
    switch (win.appId) {
      case 'about':
        return <AboutApp />;
      case 'projects':
        return <ProjectsApp onOpenProject={(url: string) => window.open(url, '_blank')} />;
      case 'skills':
        return <SkillsApp />;
      case 'terminal':
        return <TerminalApp onOpenApp={onOpenApp} />;
      case 'mail':
        return <MailApp />;
      case 'player':
        return <MediaPlayerApp />;
      case 'recycle':
        return (
          <div className="p-8 text-center">
            <div className="text-6xl mb-4">🗑️</div>
            <div className="font-mono text-os-text-dim">
              Nothing to delete. Yet.
            </div>
          </div>
        );
      default:
        return (
          <div className="p-8 text-center">
            <div className="font-mono text-os-text-dim">
              Unknown application: {win.appId}
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <AnimatePresence>
        {windows.map(window => (
          !window.isMinimized && (
            <Window
              key={window.id}
              window={window}
              isActive={activeWindowId === window.id}
              onClose={() => onCloseWindow(window.id)}
              onMinimize={() => onMinimizeWindow(window.id)}
              onMaximize={() => onMaximizeWindow(window.id)}
              onFocus={() => onFocusWindow(window.id)}
              onUpdatePosition={(x, y) => onUpdatePosition(window.id, x, y)}
              onUpdateSize={(width, height) => onUpdateSize(window.id, width, height)}
            >
              {renderAppContent(window)}
            </Window>
          )
        ))}
      </AnimatePresence>
    </>
  );
};
