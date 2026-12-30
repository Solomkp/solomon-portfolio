import { Link } from "react-scroll";

const links = [
  { link: "About", section: "about" },
  { link: "Skills", section: "skills" },
  { link: "Experience", section: "experience" },
  { link: "Projects", section: "projects" },
  { link: "Contact", section: "contact" },
];

const NavbarLinks = ({ onNavigate }) => {
  return (
    <ul className="flex flex-col items-center gap-5 bg-transparent py-4 text-sm font-medium lg:flex-row lg:gap-7 lg:py-0">
      {links.map(({ link, section }) => (
        <li key={section} className="group relative bg-transparent">
          <Link
            spy
            smooth
            duration={500}
            offset={-100}
            to={section}
            onClick={onNavigate}
            className="cursor-pointer whitespace-nowrap bg-transparent text-[#C6C5C4] transition-colors duration-300 hover:text-[#347DA6]"
            activeClass="!text-[#347DA6]"
          >
            {link}
          </Link>

          <div className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[#28658A] transition-all duration-300 group-hover:w-full" />
        </li>
      ))}
    </ul>
  );
};

export default NavbarLinks;