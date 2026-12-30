
import AllExperiences from "./AllExperiences";
import ExperienceText from "./ExperienceText";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const ExperienceMain = () => {
  return (
    <section
      id="experience"
      className="relative mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 md:py-16"
    >
      <motion.div
        variants={fadeIn("down", 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <ExperienceText />
      </motion.div>

      <div className="mt-8 sm:mt-10">
        <AllExperiences />
      </div>
    </section>
  );
};

export default ExperienceMain;
