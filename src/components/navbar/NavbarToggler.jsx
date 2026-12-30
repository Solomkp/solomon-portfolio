import { GiHamburgerMenu } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../../state/menuSlice";

const NavbarToggler = () => {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.menu.menuOpen);

  const setToggleMenu = () => {
    dispatch(toggleMenu());
  };

  return (
    <button
      type="button"
      onClick={setToggleMenu}
      aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={menuOpen}
      aria-controls="mobile-navigation"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl text-[#F2EFE9] transition-all duration-300 hover:border-[#28658A] hover:bg-[#28658A]/10 hover:text-[#347DA6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#347DA6]"
    >
      <GiHamburgerMenu aria-hidden="true" />
    </button>
  );
};

export default NavbarToggler;