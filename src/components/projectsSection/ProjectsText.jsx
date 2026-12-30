
const ProjectsText = () => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-2 text-center">
      {/* Section Heading */}
      <h2 className="font-heading text-4xl font-extrabold tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl">
        My <span className="text-[#28658A]">Projects</span>
      </h2>

      {/* Accent */}
      <div className="mt-5 h-1 w-16 rounded-full bg-[#28658A] shadow-[0_0_12px_rgba(40,101,138,0.45)]" />

      {/* Introduction */}
      <p className="mt-5 max-w-2xl text-base leading-8 text-[#C6C5C4] sm:mt-7 sm:text-lg">
        Explore a selection of projects I've designed and developed, ranging
        from professional business websites to interactive digital
        experiences. Each project reflects my passion for combining
        thoughtful design with practical functionality and modern technology.
      </p>
    </div>
  );
};

export default ProjectsText;
