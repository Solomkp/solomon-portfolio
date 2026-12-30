import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";
import { TbCircle } from "react-icons/tb";

const HeroPic = () => {
  return (
    <motion.div
      variants={fadeIn("left", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0 }}
      className=" h-full flex items-center justify-center "
    >
      <img
        src="/images/HexaPic.png"
        alt="Solomon Mkperanag"
        className="max-h-[450px] w-auto"
      />

<div className="absolute -z-10 flex items-center justify-center animate-pulse">
  <div className="relative h-[300px] w-[300px] sm:h-[350px] sm:w-[350px] md:h-[500px] md:w-[700px]">
    {/* Rotating off-white circular outline */}
    <div className="absolute inset-0 animate-[spin_20s_linear_infinite] rounded-full border-2 border-[#F2EFE9]/50 blur-md">
      {/* Off-white highlight makes the rotation visible */}
      <div className="absolute left-1/2 top-0 h-8 w-3 -translate-x-1/2 rounded-full bg-[#F2EFE9] shadow-[0_0_15px_4px_rgba(242,239,233,0.7)]" />
    </div>
  </div>
</div>
    </motion.div>
  );
};

export default HeroPic;
