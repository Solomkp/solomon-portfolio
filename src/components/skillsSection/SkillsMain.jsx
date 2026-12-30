
import AllSkills from "./AllSkills";
import SkillsText from "./SkillsText";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const SkillsMain = () => {
  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden py-8 sm:py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <motion.div
          variants={fadeIn("down", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SkillsText />
        </motion.div>
      </div>

      <div className="mt-8 sm:mt-10">
        <AllSkills />
      </div>
    </section>
  );
};

export default SkillsMain;
