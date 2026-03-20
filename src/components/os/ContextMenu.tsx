import { Fragment } from 'react';
import { motion } from 'framer-motion';

interface ContextMenuProps {
  x: number;
  y: number;
  onRefresh: () => void;
  onChangeWallpaper: () => void;
  onSystemInfo: () => void;
  onAboutMachine: () => void;
  onClose: () => void;
}

export const ContextMenu = ({
  x,
  y,
  onRefresh,
  onChangeWallpaper,
  onSystemInfo,
  onAboutMachine,
  onClose,
}: ContextMenuProps) => {
  const menuItems = [
    { label: 'REFRESH DESKTOP', action: onRefresh },
    { label: 'CHANGE WALLPAPER', action: onChangeWallpaper },
    { label: 'SYSTEM INFORMATION', action: onSystemInfo },
    { label: 'ABOUT THIS MACHINE', action: onAboutMachine },
  ];

  return (
    <>
      {/* Backdrop to close menu */}
      <div 
        className="fixed inset-0 z-[998]"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.1 }}
        className="fixed os-window z-[999] min-w-[200px]"
        style={{ left: x, top: y }}
      >
        <div className="py-1">
          {menuItems.map((item, index) => (
            <Fragment key={item.label}>
              {index === 4 && (
                <div className="my-1 border-t border-os-border" />
              )}
              <button
                className="w-full px-4 py-2 text-left font-mono text-sm text-os-text hover:bg-os-cyan/10 hover:text-os-cyan transition-colors"
                onClick={() => {
                  item.action();
                  onClose();
                }}
              >
                {item.label}
              </button>
            </Fragment>
          ))}
        </div>
        
        <div className="border-t border-os-border py-2 px-4">
          <div className="font-mono text-xs text-os-text-dim">
            ARNIM OS v1.0
          </div>
        </div>
      </motion.div>
    </>
  );
};
