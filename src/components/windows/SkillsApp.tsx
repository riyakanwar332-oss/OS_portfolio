import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { skills, personal } from '@/lib/data';

export const SkillsApp: React.FC = () => {
  const skillBarsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Animate skill bars on mount
    skillBarsRef.current.forEach((bar, index) => {
      if (bar) {
        gsap.fromTo(
          bar,
          { width: '0%' },
          { 
            width: `${skills[index].percent}%`, 
            duration: 1,
            delay: index * 0.2,
            ease: 'power2.out',
          }
        );
      }
    });
  }, []);

  return (
    <div className="h-full flex flex-col bg-os-window-bg p-6 overflow-auto">
      <div className="flex gap-8">
        {/* Left Column - System Identity */}
        <div className="w-64 flex-shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-os-border bg-os-window-title p-4"
            style={{
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.1)',
            }}
          >
            <div className="font-mono text-os-cyan text-center border-b border-os-border pb-2 mb-2">
              ╔══════════════════════╗
            </div>
            <div className="font-orbitron text-os-cyan text-center text-lg mb-1">
              ARNIM OS v1.0
            </div>
            <div className="font-mono text-os-text text-center text-sm mb-1">
              {personal.name}
            </div>
            <div className="font-mono text-os-text-dim text-center text-xs mb-1">
              {personal.title}
            </div>
            <div className="font-mono text-os-text-dim text-center text-xs">
              {personal.city}, {personal.country}
            </div>
            <div className="font-mono text-os-cyan text-center border-t border-os-border pt-2 mt-2">
              ╚══════════════════════╝
            </div>
          </motion.div>

          {/* ASCII Portrait */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 border border-os-border bg-os-window-title p-4 text-center"
          >
            <div className="font-orbitron text-6xl text-os-cyan" style={{ textShadow: '0 0 20px #00ffff' }}>
              {personal.initials}
            </div>
          </motion.div>
        </div>

        {/* Right Column - Skill Readouts */}
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-4"
          >
            <h2 className="font-orbitron text-os-cyan text-xl mb-4">
              SYSTEM SPECIFICATIONS
            </h2>
          </motion.div>

          <div className="space-y-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-os-border bg-os-window-title p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-os-text-dim text-sm">
                    {skill.label}
                  </span>
                  <span className="font-mono text-os-cyan text-sm">
                    {skill.name}
                  </span>
                  <span className="font-mono text-os-cyan text-sm">
                    {skill.percent}%
                  </span>
                </div>
                <div className="h-3 bg-os-window-bg border border-os-border overflow-hidden">
                  <div
                    ref={el => { skillBarsRef.current[index] = el; }}
                    className="h-full bg-gradient-to-r from-os-cyan to-os-cyan/50"
                    style={{
                      width: '0%',
                      boxShadow: '0 0 10px #00ffff',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 border border-os-border bg-os-window-title p-4"
          >
            <div className="grid grid-cols-3 gap-4">
              {personal.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-orbitron text-os-cyan text-2xl">
                    {stat.value}
                  </div>
                  <div className="font-mono text-os-text-dim text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-auto pt-4"
      >
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 bg-os-yellow rounded-full animate-pulse" />
          <span className="font-mono text-os-yellow text-sm animate-pulse">
            SYSTEM STATUS: ALL CORES OPERATIONAL
          </span>
        </div>
      </motion.div>
    </div>
  );
};
