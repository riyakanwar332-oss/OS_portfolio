import { useState } from 'react';
import { motion } from 'framer-motion';

interface DesktopIconProps {
  id: string;
  name: string;
  icon: string;
  type: 'file' | 'folder' | 'exe';
  onDoubleClick: () => void;
  position?: { x: number; y: number };
}

export const DesktopIcon = ({
  id,
  name,
  icon,
  type,
  onDoubleClick,
  position,
}: DesktopIconProps) => {
  const [isSelected, setIsSelected] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSelected(true);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDoubleClick();
  };

  return (
    <motion.div
      id={id}
      className="flex flex-col items-center w-20 p-2 rounded select-none"
      style={{
        position: position ? 'absolute' : 'relative',
        left: position?.x,
        top: position?.y,
        backgroundColor: isSelected ? 'rgba(0, 255, 255, 0.1)' : 'transparent',
        border: isSelected ? '1px solid rgba(0, 255, 255, 0.3)' : '1px solid transparent',
      }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Icon */}
      <motion.div 
        className="text-3xl mb-1"
        animate={{
          filter: isHovered 
            ? 'drop-shadow(0 0 8px #ff00ff)' 
            : 'drop-shadow(0 0 4px #00ffff)',
        }}
        transition={{ duration: 0.2 }}
      >
        {icon}
      </motion.div>
      
      {/* Label */}
      <div 
        className="font-mono text-xs text-center text-os-text leading-tight"
        style={{
          textShadow: isSelected 
            ? '0 0 4px #00ffff' 
            : 'none',
        }}
      >
        {name}
        {type === 'exe' && '.exe'}
      </div>
    </motion.div>
  );
};
