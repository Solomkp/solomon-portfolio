
const ExperienceTopMiddle = () => {
  return (
    <div className="relative flex w-full max-w-[320px] items-center justify-center lg:max-w-[360px]">
      {/* Decorative Glow */}
      <div className="absolute inset-10 rounded-full bg-[#28658A]/20 blur-3xl" />

      {/* Experience Image */}
      <img
        src="/images/experience-image.png"
        alt="Developer experience illustration"
        loading="lazy"
        className="relative z-10 h-auto w-full object-contain drop-shadow-[0_15px_30px_rgba(40,101,138,0.15)]"
      />
    </div>
  );
};

export default ExperienceTopMiddle;