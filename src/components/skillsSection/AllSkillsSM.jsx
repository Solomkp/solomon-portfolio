
import { FaHtml5, FaCss3Alt, FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import {
  SiTypescript,
  SiVuedotjs,
  SiNextdotjs,
  SiWix,
  SiWebflow,
} from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";

import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const skills = [
  { skill: "HTML", icon: FaHtml5 },
  { skill: "CSS", icon: FaCss3Alt },
  { skill: "JavaScript", icon: IoLogoJavascript },
  { skill: "TypeScript", icon: SiTypescript },
  { skill: "ReactJS", icon: FaReact },
  { skill: "React Native", icon: FaReact },
  { skill: "VueJS", icon: SiVuedotjs },
  { skill: "NextJS", icon: SiNextdotjs },
  { skill: "Tailwind CSS", icon: RiTailwindCssFill },
  { skill: "Wix", icon: SiWix },
  { skill: "Webflow", icon: SiWebflow },
];
const AllSkillsSM = () => {
  return (
    <div className="my-12 grid w-full grid-cols-2 gap-8 px-2 sm:grid-cols-3 sm:gap-10 md:grid-cols-4">
      {skills.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.skill}
            variants={fadeIn("up", index * 0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="group flex flex-col items-center justify-center gap-3"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#28658A]/30 bg-[#0B192B] text-5xl text-[#347DA6] shadow-[0_0_15px_rgba(40,101,138,0.08)] transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#347DA6] group-hover:bg-[#12263B] group-hover:text-[#65B8EA] group-hover:shadow-[0_0_25px_rgba(40,101,138,0.18)] sm:h-24 sm:w-24 sm:text-6xl">
              <Icon aria-hidden="true" />
            </div>

            <p className="text-center text-sm font-semibold text-[#F2EFE9] transition-colors duration-300 group-hover:text-[#65B8EA] sm:text-base">
              {item.skill}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default AllSkillsSM;
