
const SkillsCircle = () => {
  return (
    <div
      className="
        absolute left-1/2 top-1/2
        flex h-[160px] w-[160px]
        -translate-x-1/2 -translate-y-1/2
        items-center justify-center
        overflow-hidden rounded-full
        border-2 border-[#28658A]
        bg-[#0B192B]
        shadow-[0_0_30px_rgba(40,101,138,0.2)]
        sm:h-[180px] sm:w-[180px]
        md:h-[200px] md:w-[200px]
      "
    >
      <img
        src="/images/skills.avif"
        alt="My technical skills"
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
      />
    </div>
  );
};

export default SkillsCircle;
