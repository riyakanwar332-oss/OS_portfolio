import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const MediaPlayerApp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();

    const barCount = 32;
    const bars: number[] = new Array(barCount).fill(0);
    let time = 0;

    const animate = () => {
      if (!isPlaying) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const barWidth = canvas.width / barCount;
      const maxBarHeight = canvas.height * 0.8;

      bars.forEach((_, i) => {
        // Generate wave-like animation using multiple sine waves
        const frequency1 = Math.sin(time * 0.05 + i * 0.3) * 0.5 + 0.5;
        const frequency2 = Math.sin(time * 0.08 + i * 0.5) * 0.3 + 0.3;
        const frequency3 = Math.sin(time * 0.03 + i * 0.2) * 0.2 + 0.2;
        
        const height = (frequency1 + frequency2 + frequency3) / 3 * maxBarHeight;
        
        // Gradient from cyan to magenta
        const gradient = ctx.createLinearGradient(0, canvas.height - height, 0, canvas.height);
        gradient.addColorStop(0, '#00ffff');
        gradient.addColorStop(1, '#ff00ff');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(
          i * barWidth + 1,
          canvas.height - height,
          barWidth - 2,
          height
        );
        
        // Add glow effect
        ctx.shadowColor = '#00ffff';
        ctx.shadowBlur = 10;
        ctx.fillRect(
          i * barWidth + 1,
          canvas.height - height,
          barWidth - 2,
          2
        );
        ctx.shadowBlur = 0;
      });

      time += 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="h-full flex flex-col bg-os-window-bg">
      {/* Title Bar */}
      <div className="h-10 bg-os-window-title border-b border-os-border flex items-center justify-center px-4">
        <span className="font-orbitron text-os-cyan">ARNIM_OS_PLAYER.exe</span>
      </div>

      {/* Track Info */}
      <div className="p-4 border-b border-os-border">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-os-cyan/10 border border-os-cyan flex items-center justify-center">
            <span className="text-3xl">🎵</span>
          </div>
          <div>
            <div className="font-orbitron text-os-cyan text-lg">
              ARNIM_OS_AMBIENT.wav
            </div>
            <div className="font-mono text-os-text-dim text-sm">
              Cyberpunk Lo-Fi Mix
            </div>
            <div className="font-mono text-os-green text-xs mt-1">
              {isPlaying ? '● PLAYING' : '❚❚ PAUSED'}
            </div>
          </div>
        </div>
      </div>

      {/* Visualizer */}
      <div className="flex-1 p-4 min-h-[150px]">
        <canvas
          ref={canvasRef}
          className="w-full h-full border border-os-border bg-black"
        />
      </div>

      {/* Controls */}
      <div className="p-4 border-t border-os-border bg-os-window-title">
        <div className="flex items-center justify-center gap-4">
          <motion.button
            className="w-10 h-10 flex items-center justify-center text-os-text-dim hover:text-os-cyan transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            |◀◀
          </motion.button>
          
          <motion.button
            onClick={togglePlay}
            className="w-14 h-14 flex items-center justify-center bg-os-cyan/20 border border-os-cyan text-os-cyan rounded-full"
            whileHover={{ 
              scale: 1.1,
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.4)',
            }}
            whileTap={{ scale: 0.9 }}
          >
            {isPlaying ? '❚❚' : '▶'}
          </motion.button>
          
          <motion.button
            className="w-10 h-10 flex items-center justify-center text-os-text-dim hover:text-os-cyan transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ▶▶|
          </motion.button>
          
          <div className="w-px h-8 bg-os-border mx-2" />
          
          <div className="flex items-center gap-2">
            <span className="text-os-text-dim">🔊</span>
            <div className="w-24 h-2 bg-os-window-bg border border-os-border rounded overflow-hidden">
              <div className="w-3/4 h-full bg-os-cyan" />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="h-6 bg-os-window-title border-t border-os-border overflow-hidden flex items-center">
        <div className="whitespace-nowrap animate-marquee font-mono text-xs text-os-text-dim">
          NOW PLAYING: ARNIM_OS_AMBIENT.WAV ─── CYBERPUNK LO-FI MIX ─── MOOD: BUILDING ─── NOW PLAYING: ARNIM_OS_AMBIENT.WAV ─── CYBERPUNK LO-FI MIX ─── MOOD: BUILDING ───
        </div>
      </div>
    </div>
  );
};
