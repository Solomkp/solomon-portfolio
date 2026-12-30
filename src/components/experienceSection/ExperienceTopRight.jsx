
const ExperienceTopRight = () => {
  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[#28658A]/25 bg-[#0B192B] p-5 sm:p-6">
      <div className="mb-4 h-1 w-12 rounded-full bg-[#28658A]" />

      <h3 className="mb-4 font-heading text-lg font-bold text-[#F2EFE9]">
        What I Bring
      </h3>

      <p className="text-sm leading-7 text-[#C6C5C4] sm:text-base">
        I specialize in{" "}
        <span className="font-semibold text-[#65B8EA]">
          React and modern JavaScript
        </span>
        , applying best practices to build scalable and maintainable
        applications.

        <br /><br />

        My experience includes developing business websites and
        <span className="font-semibold text-[#65B8EA]">
          {" "}cross-platform mobile applications
        </span>
        , with a focus on clean code, responsive interfaces, and meaningful
        user experiences.
      </p>
    </div>
  );
};

export default ExperienceTopRight;