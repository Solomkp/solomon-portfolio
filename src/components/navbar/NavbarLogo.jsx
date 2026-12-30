const NavbarLogo = () => {
  return (
    <a
      href="#home"
      aria-label="Solomon Mkperanga - Home"
      className="flex shrink-0 items-center"
    >
      <img
        src="/images/sm-logo.png"
        alt="Solomon Mkperanga — Web and Mobile App Developer"
        className="h-auto w-[50px] object-contain sm:w-[70px] lg:w-[90px]"
      />
    </a>
  );
};

export default NavbarLogo;