import { useState, useCallback } from 'react';

interface ContextMenuState {
  isVisible: boolean;
  x: number;
  y: number;
}

interface UseContextMenuReturn {
  menuState: ContextMenuState;
  showMenu: (x: number, y: number) => void;
  hideMenu: () => void;
}

export function useContextMenu(): UseContextMenuReturn {
  const [menuState, setMenuState] = useState<ContextMenuState>({
    isVisible: false,
    x: 0,
    y: 0,
  });

  const showMenu = useCallback((x: number, y: number) => {
    // Ensure menu stays within viewport
    const menuWidth = 200;
    const menuHeight = 200;
    const adjustedX = Math.min(x, window.innerWidth - menuWidth);
    const adjustedY = Math.min(y, window.innerHeight - menuHeight);
    
    setMenuState({
      isVisible: true,
      x: adjustedX,
      y: adjustedY,
    });
  }, []);

  const hideMenu = useCallback(() => {
    setMenuState(prev => ({ ...prev, isVisible: false }));
  }, []);

  return {
    menuState,
    showMenu,
    hideMenu,
  };
}
