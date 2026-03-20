import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { bootMessages } from '@/lib/filesystem';

interface BootSequenceProps {
  onComplete: () => void;
}

export const BootSequence = ({ onComplete }: BootSequenceProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const versionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [currentMessage, setCurrentMessage] = useState('');
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    // Safety timeout - force complete after 8 seconds
    const safetyTimeout = setTimeout(() => {
      onComplete();
    }, 8000);

    try {
      const tl = gsap.timeline();
      
      // Initial state
      gsap.set(logoRef.current, { opacity: 0, scale: 0.8 });
      gsap.set(versionRef.current, { opacity: 0 });
      gsap.set(progressRef.current, { opacity: 0 });
      gsap.set(progressBarRef.current, { width: '0%' });
      gsap.set(flashRef.current, { opacity: 0 });
      gsap.set(dialogRef.current, { opacity: 0, scale: 0.9 });

      // Boot sequence animation
      tl.to(logoRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'power2.out',
      })
      .to(versionRef.current, {
        opacity: 1,
        duration: 0.3,
      }, '+=0.2')
      .to(progressRef.current, {
        opacity: 1,
        duration: 0.3,
      }, '+=0.5');

      // Progress bar and message cycling
      let messageIndex = 0;
      const messageInterval = setInterval(() => {
        if (messageIndex < bootMessages.length) {
          setCurrentMessage(bootMessages[messageIndex]);
          messageIndex++;
        }
      }, 300);

      tl.to(progressBarRef.current, {
        width: '100%',
        duration: 1.5,
        ease: 'power1.inOut',
      }, '+=0.2');

      // Flash effect
      tl.to(flashRef.current, {
        opacity: 1,
        duration: 0.02,
      }, '+=0.1')
      .to(flashRef.current, {
        opacity: 0,
        duration: 0.1,
      })
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          clearInterval(messageInterval);
          setShowDialog(true);
          gsap.to(dialogRef.current, {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            delay: 0.2,
          });
        },
      });

      return () => {
        clearInterval(messageInterval);
        clearTimeout(safetyTimeout);
        tl.kill();
      };
    } catch (error) {
      console.error('Boot sequence error:', error);
      clearTimeout(safetyTimeout);
      onComplete();
    }
  }, [onComplete]);

  const handleDialogClose = () => {
    gsap.to(dialogRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.2,
      onComplete,
    });
  };

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 bg-black z-[9998] flex items-center justify-center"
    >
      {/* Flash overlay */}
      <div 
        ref={flashRef}
        className="absolute inset-0 bg-white pointer-events-none"
      />
      
      {!showDialog ? (
        <div className="text-center">
          {/* Logo */}
          <div 
            ref={logoRef}
            className="font-orbitron text-4xl md:text-6xl text-os-cyan mb-4"
            style={{
              textShadow: '0 0 20px #00ffff, 0 0 40px #00ffff',
            }}
          >
            ARNIM OS
          </div>
          
          {/* Version */}
          <div 
            ref={versionRef}
            className="font-mono text-os-text-dim text-sm mb-12"
          >
            VERSION 1.0.0 — BUILD 2024.JAIPUR
          </div>
          
          {/* Progress bar */}
          <div ref={progressRef} className="w-80 mx-auto">
            <div className="font-mono text-os-cyan text-xs mb-2 text-center">
              {currentMessage || bootMessages[0]}
            </div>
            <div className="h-1 bg-os-window-title border border-os-border rounded overflow-hidden">
              <div 
                ref={progressBarRef}
                className="h-full bg-os-cyan"
                style={{
                  boxShadow: '0 0 10px #00ffff',
                }}
              />
            </div>
          </div>
        </div>
      ) : (
        <div 
          ref={dialogRef}
          className="os-window p-6 max-w-md"
        >
          <div className="font-orbitron text-os-cyan text-xl mb-4">
            SYSTEM NOTICE
          </div>
          <div className="font-mono text-os-text mb-6">
            Welcome back, Operative. 4 files await your attention.
          </div>
          <button
            onClick={handleDialogClose}
            className="px-6 py-2 bg-os-cyan/10 border border-os-cyan text-os-cyan font-mono text-sm hover:bg-os-cyan/20 transition-colors"
          >
            [OK]
          </button>
        </div>
      )}
    </div>
  );
};
