
import { FaLaptopCode, FaMobileAlt } from "react-icons/fa";

const ExperienceTopLeft = () => {
  return (
    <div className="flex w-full max-w-[320px] flex-col items-center rounded-2xl border border-[#28658A]/20 bg-[#0B192B] p-6">
      <h3 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-[#65B8EA]">
        My Journey
      </h3>

      <div className="mt-7 flex w-full items-center justify-center gap-5">
        <div className="flex flex-col items-center gap-3">
          <FaLaptopCode className="text-3xl text-[#65B8EA]" />
          <span className="text-sm font-semibold text-[#F2EFE9]">
            Web Development
          </span>
        </div>

        <div className="h-14 w-px bg-[#28658A]/40" />

        <div className="flex flex-col items-center gap-3">
          <FaMobileAlt className="text-3xl text-[#65B8EA]" />
          <span className="text-sm font-semibold text-[#F2EFE9]">
            Mobile Development
          </span>
        </div>
      </div>

      <p className="mt-7 text-center text-sm leading-7 text-[#C6C5C4]">
        Building modern websites and cross-platform mobile applications,
        turning ideas into practical digital experiences.
      </p>
    </div>
  );
};

export default ExperienceTopLeft;