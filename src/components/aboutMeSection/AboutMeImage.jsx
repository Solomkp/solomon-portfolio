const AboutMeImage = () => {
  return (
    <div className="relative mx-auto h-[420px] w-[280px] sm:h-[470px] sm:w-[310px] md:mx-0 md:h-[500px] md:w-[330px]">
      {/* Portrait Frame */}
      <div className="absolute inset-0 z-10 overflow-hidden rounded-tl-[100px] rounded-tr-[100px] rounded-bl-[100px] rounded-br-[24px] border border-[#28658A]/30 bg-[#0B192B] shadow-[0_0_35px_rgba(40,101,138,0.15)]">
        <img
          src="/images/about-me.png"
          alt="Portrait of Solomon Mkperanga"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>

      {/* Decorative Steel-Blue Shape */}
      <div
        aria-hidden="true"
        className="absolute bottom-[-18px] left-[-18px] -z-10 h-full w-[85%] rounded-bl-[110px] rounded-tr-[110px] rounded-br-[20px] rounded-tl-[20px] border border-[#28658A]/50 bg-[#28658A]/15 shadow-[0_0_35px_rgba(40,101,138,0.12)] sm:bottom-[-24px] sm:left-[-24px]"
      />

      {/* Subtle Accent */}
      <div
        aria-hidden="true"
        className="absolute -right-3 top-10 -z-10 h-20 w-20 rounded-full bg-[#28658A]/20 blur-2xl"
      />
    </div>
  );
};

export default AboutMeImage;