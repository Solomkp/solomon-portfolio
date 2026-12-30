
import { FaHtml5, FaCss3Alt, FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import {
  SiTypescript,
  SiVuedotjs,
  SiRedux,
  SiNextdotjs,
  SiWix,
  SiWebflow,
} from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";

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
  { skill: "Redux", icon: SiRedux },
  { skill: "Wix", icon: SiWix },
  { skill: "Webflow", icon: SiWebflow },
];

const AllSkills = () => {
  return (
    <div className="skills-marquee">
      <div className="skills-marquee-track">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="skills-marquee-group"
            aria-hidden={group === 1}
          >
            {skills.map(({ skill, icon: Icon }) => (
              <div key={skill} className="skills-marquee-item">
                <div className="skills-marquee-icon">
                  <Icon aria-hidden="true" />
                </div>
                <span>{skill}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllSkills;
