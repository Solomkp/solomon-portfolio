import AboutMeImage from "./AboutMeImage";
import AboutMeText from "./AboutMeText";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const AboutMeMain = () => {
  return (
    <section
      id="about"
      className="
  relative mx-auto
  mt-8 flex w-full max-w-[1200px]
  flex-col items-center gap-8
  overflow-hidden px-4 py-6
  sm:mt-12 sm:gap-10 sm:px-6 sm:py-8
  md:mt-20 md:flex-row md:items-start
  md:gap-10 md:overflow-visible md:py-10
  lg:gap-16
"
    >
      {/* About text and technologies */}
      <motion.div
        variants={fadeIn("right", 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="w-full min-w-0 md:w-1/2"
      >
        <AboutMeText />
      </motion.div>

      {/* Portrait — desktop only; mobile portrait is inside AboutMeText */}
      <motion.div
        variants={fadeIn("left", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="
    relative hidden w-full min-w-0
    justify-center
    md:flex md:w-1/2 md:justify-end
  "
      >
        <AboutMeImage />
      </motion.div>
    </section>
  );
};

export default AboutMeMain;