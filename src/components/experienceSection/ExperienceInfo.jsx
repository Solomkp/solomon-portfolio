
const ExperienceInfo = ({ number, text }) => {
  return (
    <div className="group flex flex-col items-center justify-center gap-2 text-center">
      <p className="font-heading text-4xl font-extrabold tracking-tight text-[#65B8EA] transition-all duration-300 group-hover:text-[#F2EFE9] sm:text-5xl lg:text-6xl">
        {number}
      </p>

      <div className="h-1 w-8 rounded-full bg-[#28658A] transition-all duration-300 group-hover:w-14" />

      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#C6C5C4] sm:text-sm">
        {text}
      </p>
    </div>
  );
};

export default ExperienceInfo;