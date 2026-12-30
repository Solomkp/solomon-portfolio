
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";
import { BsCalendar3 } from "react-icons/bs";

const SingleExperience = ({ experience }) => {
  return (
    <motion.article
      variants={fadeIn("up", 0)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="group flex h-full w-full flex-col rounded-xl border border-[#28658A]/25 bg-[#0B192B] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#347DA6]/60 hover:shadow-[0_12px_35px_rgba(40,101,138,0.12)] sm:p-6"
    >
      <div className="mb-5 h-1 w-12 rounded-full bg-[#28658A] transition-all duration-300 group-hover:w-20" />

      <h3 className="font-heading text-xl font-bold leading-snug text-[#F2EFE9] transition-colors duration-300 group-hover:text-[#65B8EA]">
        {experience.job}
      </h3>

      <p className="mt-2 text-base font-semibold text-[#65B8EA]">
        {experience.company}
      </p>

      {experience.date && (
        <div className="mt-3 flex items-center gap-2 text-sm text-[#C6C5C4]/70">
          <BsCalendar3 className="shrink-0 text-[#347DA6]" />
          <span>{experience.date}</span>
        </div>
      )}

      <ul className="mt-5 flex-1 space-y-3">
        {experience.responsibilities.map((resp, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-sm leading-6 text-[#C6C5C4]"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#347DA6]" />
            <span>{resp}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
};

export default SingleExperience;