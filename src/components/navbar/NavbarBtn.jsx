import { Link } from "react-scroll";
import { LuArrowDownRight } from "react-icons/lu";

const NavbarBtn = () => {
  return (
    <Link
      spy
      smooth
      duration={500}
      offset={-100}
      to="contact"
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#28658A]/50 bg-[#28658A] px-5 py-2.5 font-body text-sm font-bold text-[#F2EFE9] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#347DA6] hover:bg-[#347DA6] hover:shadow-lg hover:shadow-[#28658A]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#347DA6]"
    >
      <span>Hire Me</span>
      <LuArrowDownRight aria-hidden="true" className="text-lg" />
    </Link>
  );
};

export default NavbarBtn;