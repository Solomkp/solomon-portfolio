
const SubHeroMain = () => {
  const qualities = ["Fast Learner", "Teamwork", "Detail-Oriented"];

  return (
    <section className="relative w-full overflow-hidden border-y border-[#28658A]/20 bg-[#0B192B] px-5 py-7 sm:py-9">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center gap-5 sm:flex-row sm:justify-around sm:gap-6">
        {qualities.map((quality) => (
          <div
            key={quality}
            className="flex w-full items-center justify-center gap-3 sm:w-auto"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#347DA6] shadow-[0_0_10px_rgba(40,101,138,0.6)]" />

            <p className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.12em] text-[#F2EFE9] sm:text-base md:text-lg">
              {quality}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SubHeroMain;
