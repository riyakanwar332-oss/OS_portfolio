export const Scanlines = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[9999] scanline-flicker"
      style={{
        background: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(255, 255, 255, 0.015) 2px,
          rgba(255, 255, 255, 0.015) 3px
        )`,
      }}
    />
  );
};
