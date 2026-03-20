import { useState, useCallback } from 'react';
import { DesktopIcon } from './DesktopIcon';
import { desktopIcons, wallpapers } from '@/lib/filesystem';

interface DesktopProps {
  onContextMenu: (x: number, y: number) => void;
  onOpenApp: (appId: string) => void;
}

export const Desktop = ({ 
  onContextMenu,
  onOpenApp 
}: DesktopProps) => {
  const [wallpaperIndex, setWallpaperIndex] = useState(0);

  const handleDesktopClick = useCallback(() => {
    // Deselect any selected icons
  }, []);

  const handleDesktopContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    onContextMenu(e.clientX, e.clientY);
  }, [onContextMenu]);

  const handleIconDoubleClick = useCallback((appId: string) => {
    onOpenApp(appId);
  }, [onOpenApp]);

  const cycleWallpaper = useCallback(() => {
    setWallpaperIndex(prev => (prev + 1) % wallpapers.length);
  }, []);

  return (
    <div 
      className="absolute inset-0"
      style={{
        background: `
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 39px,
            rgba(0, 255, 255, 0.03) 39px,
            rgba(0, 255, 255, 0.03) 40px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 39px,
            rgba(0, 255, 255, 0.03) 39px,
            rgba(0, 255, 255, 0.03) 40px
          ),
          ${wallpapers[wallpaperIndex]}
        `,
      }}
      onClick={handleDesktopClick}
      onContextMenu={handleDesktopContextMenu}
    >
      {/* Desktop Icons Grid */}
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        {desktopIcons.map((icon) => (
          <DesktopIcon
            key={icon.id}
            id={icon.id}
            name={icon.name}
            icon={icon.icon}
            type={icon.type}
            onDoubleClick={() => handleIconDoubleClick(icon.appId || '')}
          />
        ))}
      </div>

      {/* Hidden wallpaper cycle trigger - accessed via context menu */}
      <div 
        id="wallpaper-cycle"
        className="hidden"
        onClick={cycleWallpaper}
      />
    </div>
  );
};
