const HeroGradient = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Main steel-blue glow on the upper right */}
      <div className="absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full bg-[#28658A]/20 blur-[120px] animate-pulse" />

      {/* Secondary glow on the left */}
      <div className="absolute -left-32 top-[15%] h-[320px] w-[320px] rounded-full bg-[#28658A]/15 blur-[110px]" />

      {/* Soft blue highlight near the center */}
      <div className="absolute right-[25%] top-0 h-[260px] w-[260px] rounded-full bg-[#347DA6]/10 blur-[100px]" />
    </div>
  );
};

export default HeroGradient;