'use client';

export default function CyberBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: -1 }}>
      {/* Animated Grid */}
      <div className="grid-background h-[200vh] w-full" />
      
      {/* Scanline Effect */}
      <div className="scanline-overlay" />
      
      {/* Moving Scanline Bar */}
      <div className="absolute top-0 left-0 w-full h-[100px] bg-neon-cyan/10 animate-scanline blur-xl" />
      
      {/* Vignette */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
    </div>
  );
}
