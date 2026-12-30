import { Link } from "react-scroll";
import { FaCode } from "react-icons/fa";
import RotatingTechnologies from "./RotatingTechnologies";
import AboutMeImage from "./AboutMeImage";

const AboutMeText = () => {
  return (
    <div className="flex w-full flex-col items-center text-center md:items-start md:text-left">
      {/* Heading */}
      <h2 className="font-heading text-4xl font-extrabold tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl">
        About <span className="text-[#28658A]">Me</span>
      </h2>

      {/* Accent */}
      <div className="mt-5 h-1 w-16 rounded-full bg-[#28658A] shadow-[0_0_12px_rgba(40,101,138,0.45)]" />

      {/* Introduction */}
      <div className="mt-7 max-w-2xl space-y-4 text-base leading-8 text-[#C6C5C4] sm:text-lg">
        <p>
          I'm Solomon Mkperanga, a Web and Mobile App Developer passionate
          about building modern, responsive, and user-friendly digital
          experiences. I use React and modern JavaScript technologies to create
          websites that combine clean design with practical functionality.
        </p>

        <p>
          Beyond the web, I develop cross-platform mobile applications using
          React Native and Expo. I enjoy transforming ideas into useful digital
          products, solving problems through code, and creating experiences
          that work smoothly across different screen sizes and devices.
        </p>

        <p>
          I'm committed to continuous learning, improving my development
          skills, and sharing knowledge that helps others grow in technology.
        </p>
      </div>

      {/* Portrait: visible only on mobile and tablet below md */}
      <div className="mt-12 flex w-full justify-center md:hidden">
        <AboutMeImage />
      </div>

      {/* Rotating Technologies — animation unchanged */}
      <div className="mt-9 w-full min-w-0">
        <div className="mb-2 flex items-center justify-center gap-3 md:justify-start">
          <FaCode className="text-xl text-[#347DA6]" />

          <h3 className="font-heading text-lg font-bold text-[#F2EFE9] sm:text-xl">
            Technologies I've Worked With
          </h3>
        </div>

        <RotatingTechnologies />
      </div>

      {/* Projects Button */}
      <Link
        to="projects"
        spy={true}
        smooth={true}
        duration={500}
        offset={-100}
        className="group mt-9 inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#28658A] bg-[#28658A]/10 px-6 py-3 font-semibold text-[#F2EFE9] transition-all duration-300 hover:-translate-y-1 hover:bg-[#28658A] hover:shadow-[0_0_25px_rgba(40,101,138,0.25)]"
      >
        <span>Explore My Projects</span>

        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </Link>
    </div>
  );
};

export default AboutMeText;