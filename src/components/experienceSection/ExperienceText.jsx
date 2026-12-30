
const ExperienceText = () => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-2 text-center">
      <h2 className="font-heading text-4xl font-extrabold tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl">
        My <span className="text-[#28658A]">Experience</span>
      </h2>

      <div className="mt-5 h-1 w-16 rounded-full bg-[#28658A] shadow-[0_0_12px_rgba(40,101,138,0.45)]" />

      <p className="mt-5 max-w-2xl text-base leading-8 text-[#C6C5C4] sm:mt-7 sm:text-lg">
        My professional journey spans web development, freelance projects,
        and technology education. Through these experiences, I've developed
        practical skills in building digital solutions and helping others
        grow their understanding of technology over the years.
      </p>
    </div>
  );
};

export default ExperienceText;
