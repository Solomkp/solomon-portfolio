import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const HeroText = () => {
  return (
    <div className="flex h-full flex-col justify-center gap-5 text-center md:text-left">
      {/* Professional title */}
      <motion.h2
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="text-sm font-semibold uppercase tracking-[0.22em] text-[#C6C5C4] sm:text-base lg:text-lg"
      >
        Web & Mobile App Developer
      </motion.h2>

      {/* Name */}
      <motion.h1
        variants={fadeIn("right", 0.4)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="text-4xl font-extrabold uppercase leading-[1.1] tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl xl:text-7xl"
      >
        Solomon
        <br className="hidden sm:block" />
        <span className="text-[#28658A]"> MKPERANGA</span>
      </motion.h1>

      {/* Introduction */}
      <motion.p
        variants={fadeIn("up", 0.6)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="mt-2 max-w-xl text-base leading-8 text-[#C6C5C4] sm:text-lg md:mx-0 mx-auto"
      >
        A passionate Web and Mobile App Developer with{" "}
        <span className="font-semibold text-[#F2EFE9]">
          6 years of experience
        </span>
        , building responsive websites and intuitive mobile applications.
      </motion.p>

      {/* Specialization */}
      <motion.div
        variants={fadeIn("up", 0.8)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start"
      >
        <span className="rounded-full border border-[#28658A]/40 bg-[#0B192B] px-4 py-2 text-sm font-medium text-[#F2EFE9]">
          Web Development
        </span>

        <span className="rounded-full border border-[#28658A]/40 bg-[#0B192B] px-4 py-2 text-sm font-medium text-[#F2EFE9]">
          Mobile App Development
        </span>
      </motion.div>
    </div>
  );
};

export default HeroText;