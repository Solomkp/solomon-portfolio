import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaMobileAlt,
} from "react-icons/fa";

import {
  SiTypescript,
  SiNextdotjs,
  SiFramer,
  SiReactquery,
  SiPostgresql,
  SiPrisma,
  SiHono,
  SiExpress,
  SiDocker,
  SiTailwindcss,
  SiVite,
  SiExpo,
  SiSupabase,
  SiFirebase,
} from "react-icons/si";

const firstRow = [
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: FaJs },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: FaReact },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Vite", icon: SiVite },
];

const secondRow = [
  { name: "React Query", icon: SiReactquery },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Prisma", icon: SiPrisma },
  { name: "Hono", icon: SiHono },
  { name: "Express", icon: SiExpress },
  { name: "Docker", icon: SiDocker },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "React Native", icon: FaMobileAlt },
  { name: "Expo", icon: SiExpo },
  { name: "Supabase", icon: SiSupabase },
  { name: "Firebase", icon: SiFirebase },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
];

const TechnologyBadge = ({ name, icon: Icon }) => (
  <div
    key={name}
    className="flex shrink-0 items-center gap-2 rounded-full border border-[#28658A]/40 bg-[#0B192B] px-4 py-2.5 text-sm font-medium text-[#C6C5C4] transition-all duration-300 hover:border-[#347DA6] hover:bg-[#12263B] hover:text-[#F2EFE9] sm:px-5"
  >
    <Icon
      aria-hidden="true"
      className="shrink-0 text-lg text-[#65B8EA]"
    />

    <span className="whitespace-nowrap">{name}</span>
  </div>
);

const TechnologyRow = ({ technologies, direction = "left" }) => {
  // Duplicate the list so the animation can loop continuously.
  const repeatedTechnologies = [...technologies, ...technologies];

  return (
    <div className="technology-marquee overflow-hidden">
      <div
        className={`technology-marquee-track ${
          direction === "right"
            ? "technology-marquee-right"
            : "technology-marquee-left"
        }`}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
            aria-hidden={group === 1}
          >
            {repeatedTechnologies.map((technology, index) => (
              <TechnologyBadge
                key={`${group}-${technology.name}-${index}`}
                {...technology}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const RotatingTechnologies = () => {
  return (
    <section
      className="w-full overflow-hidden py-5"
      aria-label="Technologies I have worked with"
    >
      <div className="mb-5 flex flex-col gap-2">
        <TechnologyRow
          technologies={firstRow}
          direction="left"
        />

        <TechnologyRow
          technologies={secondRow}
          direction="right"
        />
      </div>

      <p className="mt-4 text-center text-xs text-[#C6C5C4]/70">
        Technologies I use to build web and mobile experiences
      </p>
    </section>
  );
};

export default RotatingTechnologies;