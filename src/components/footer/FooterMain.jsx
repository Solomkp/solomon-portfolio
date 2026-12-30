
import { Link } from "react-scroll";

const FooterMain = () => {
  const footerLinks = [
    { name: "About Me", section: "about" },
    { name: "Skills", section: "skills" },
    { name: "Experience", section: "experience" },
    { name: "Projects", section: "projects" },
    { name: "Contact", section: "contact" },
  ];

  return (
    <footer className="bg-[#061020] px-4 pt-16 sm:px-6">
      {/* Divider */}
      <div className="mx-auto h-px max-w-[1200px] bg-gradient-to-r from-transparent via-[#28658A]/60 to-transparent" />

      {/* Footer Content */}
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 py-8 md:flex-row md:gap-8">

        {/* Brand */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          offset={-100}
          aria-label="Solomon Mkperanga - Back to top"
          className="cursor-pointer text-center font-heading text-2xl font-extrabold tracking-tight text-[#F2EFE9] transition-colors duration-300 hover:text-[#347DA6] md:text-left"
        >
          Solomon <span className="text-[#28658A]">Mkperanga</span>
        </Link>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-7">
            {footerLinks.map((item) => (
              <li key={item.section}>
                <Link
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={-100}
                  to={item.section}
                  className="cursor-pointer whitespace-nowrap text-sm font-medium text-[#C6C5C4] transition-colors duration-300 hover:text-[#347DA6]"
                  activeClass="!text-[#347DA6]"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Copyright */}
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 border-t border-white/[0.08] py-5 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-[#C6C5C4]/75 sm:text-sm">
          © {new Date().getFullYear()} Solomon Mkperanga. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default FooterMain;
