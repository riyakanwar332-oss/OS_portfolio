
import { motion } from 'framer-motion';
import { desktopIcons } from '@/lib/filesystem';
import { personal } from '@/lib/data';

interface StartMenuProps {
  onOpenApp: (appId: string) => void;
  onShutdown: () => void;
  onClose: () => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({ 
  onOpenApp, 
  onShutdown,
  onClose 
}) => {
  const handleAppClick = (appId: string) => {
    onOpenApp(appId);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="fixed bottom-14 left-2 w-64 os-window z-[1001]"
      style={{
        boxShadow: '0 0 30px rgba(0, 255, 255, 0.2), 0 10px 40px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Profile Header */}
      <div className="p-4 border-b border-os-border bg-gradient-to-r from-os-window-title to-os-cyan/5">
        <div className="font-orbitron text-os-cyan text-lg">
          {personal.name.toUpperCase()}
        </div>
        <div className="font-mono text-os-text-dim text-xs">
          {personal.title}
        </div>
      </div>

      {/* App List */}
      <div className="p-2">
        {desktopIcons.filter(icon => icon.appId && icon.appId !== 'recycle').map(icon => (
          <motion.button
            key={icon.id}
            className="w-full flex items-center gap-3 p-2 text-left font-mono text-os-text hover:bg-os-cyan/10 hover:text-os-cyan transition-colors rounded"
            onClick={() => handleAppClick(icon.appId || '')}
            whileHover={{ x: 4 }}
          >
            <span className="text-xl">{icon.icon}</span>
            <span className="text-sm">
              {icon.name}
              {icon.type === 'exe' && '.exe'}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Shutdown Button */}
      <div className="p-2 border-t border-os-border">
        <motion.button
          className="w-full flex items-center justify-center gap-2 p-2 font-mono text-os-magenta hover:bg-os-magenta/10 transition-colors rounded"
          onClick={onShutdown}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>⏻</span>
          <span>SHUT DOWN</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
