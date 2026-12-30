import NavbarLogo from "./NavbarLogo";
import NavbarLinks from "./NavbarLinks";
import NavbarBtn from "./NavbarBtn";
import NavbarToggler from "./NavbarToggler";
import { useSelector, useDispatch } from "react-redux";
import { toggleMenu } from "../../state/menuSlice";

const NavbarMain = () => {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.menu.menuOpen);

  const handleNavigate = () => {
    if (menuOpen) {
      dispatch(toggleMenu());
    }
  };

  return (
    <nav className="fixed left-0 top-0 z-50 w-full px-4 pt-4">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 rounded-full border border-white/10 bg-[#061020]/90 px-4 py-3 shadow-lg backdrop-blur-xl sm:px-5 sm:py-4 md:px-7">
        {/* Brand logo */}
        <div className="shrink-0">
          <NavbarLogo />
        </div>

        {/* Navigation links */}
        <div
          id="mobile-navigation"
          className={`
            ${
              menuOpen ? "block" : "hidden"
            }
            absolute left-0 top-full mt-3 w-full
            rounded-2xl border border-white/10
            bg-[#0B192B]/95 p-4 shadow-xl backdrop-blur-xl
            lg:static lg:mt-0 lg:block lg:w-auto
            lg:rounded-none lg:border-0 lg:bg-transparent
            lg:p-0 lg:shadow-none lg:backdrop-blur-none
          `}
        >
          <NavbarLinks onNavigate={handleNavigate} />
        </div>

        {/* Desktop call-to-action */}
        <div className="hidden shrink-0 lg:block">
          <NavbarBtn />
        </div>

        {/* Mobile menu toggler */}
        <div className="flex shrink-0 items-center justify-center lg:hidden">
          <NavbarToggler />
        </div>
      </div>
    </nav>
  );
};

export default NavbarMain;