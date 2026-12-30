import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const HeroImage = () => {
  return (
    <motion.div
      variants={fadeIn("left", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="relative flex min-h-[380px] w-full items-center justify-center overflow-visible sm:min-h-[450px] md:min-h-[550px]"
    >
      {/* Circular decorations and layered glow effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <div className="relative aspect-square w-[300px] sm:w-[360px] md:w-[440px] lg:w-[500px]">

          {/* Outer steel-blue circular outline */}
          <div className="hero-circle-rotate absolute inset-0 rounded-full border-2 border-[#28658A]/70" />

          {/* Outer steel-blue glow */}
          <div className="hero-circle-rotate absolute inset-0 rounded-full border-2 border-[#28658A]/35 blur-md" />

          {/* Middle off-white circular outline */}
          <div className="hero-circle-rotate-reverse absolute inset-[10px] rounded-full border border-[#F2EFE9]/45" />

          {/* Middle off-white glow */}
          <div className="hero-circle-rotate-reverse absolute inset-[10px] rounded-full border border-[#F2EFE9]/25 blur-lg" />

          {/* Inner steel-blue circular outline */}
          <div className="hero-circle-rotate-slow absolute inset-[22px] rounded-full border border-[#28658A]/45" />

          {/* Soft background glow */}
          <div className="absolute inset-[15%] rounded-full bg-[#28658A]/15 blur-3xl" />

          {/* Moving highlight on the outer circle */}
          <div className="hero-circle-rotate absolute inset-0 rounded-full">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[#F2EFE9] shadow-[0_0_14px_4px_rgba(242,239,233,0.45)]" />
          </div>
        </div>
      </div>

      {/* Portrait */}
      <img
        src="/images/me.png"
        alt="Portrait of Solomon Mkperanga"
        className="relative z-10 h-auto max-h-[450px] w-auto max-w-[90%] object-contain sm:max-h-[480px] md:max-h-[520px]"
      />
    </motion.div>
  );
};

export default HeroImage;