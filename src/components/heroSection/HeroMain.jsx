import HeroText from "./HeroText";
import HeroPic from "./HeroPic";
import HeroGradient from "./HeroGradient";

const HeroMain = () => {
  return (
    <section
        id="home"
  className="relative isolate overflow-hidden bg-[#061020] pt-44 pb-16 sm:pt-40 md:pt-40 md:pb-24"
    >
      {/* Decorative glowing background */}
      <HeroGradient />

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-12 px-4 md:flex-row md:gap-8 lg:px-6">
        {/* Introduction and call-to-action */}
        <div className="w-full md:w-1/2">
          <HeroText />
        </div>

        {/* Profile image */}
        <div className="w-full md:w-1/2">
          <HeroPic />
        </div>
      </div>
    </section>
  );
};

export default HeroMain;