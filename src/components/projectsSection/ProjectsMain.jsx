
import { useState } from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import ProjectsText from "./ProjectsText";
import SingleProject from "./SingleProject";
import projects from "./projectData";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const PROJECTS_PER_PAGE = 3;

const ProjectsMain = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const currentProjects = projects.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE
  );

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 md:py-16"
    >
      <motion.div
        variants={fadeIn("top", 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <ProjectsText />
      </motion.div>

      {/* Project Cards */}
      <div className="mx-auto mt-8 grid w-full max-w-[1100px] grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
        {currentProjects.map((project) => (
          <SingleProject
            key={project.id}
            name={project.name}
            description={project.description}
            image={project.image}
            link={project.link}
            technologies={project.technologies}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-7 flex items-center justify-center gap-2">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#28658A]/30 text-[#F2EFE9] transition-all hover:border-[#347DA6] hover:bg-[#28658A]/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <BsChevronLeft />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => goToPage(page)}
                aria-label={`Go to page ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
                className={`flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-semibold transition-all ${
                  currentPage === page
                    ? "border-[#28658A] bg-[#28658A] text-white"
                    : "border-[#28658A]/30 text-[#C6C5C4] hover:border-[#347DA6] hover:bg-[#28658A]/20"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#28658A]/30 text-[#F2EFE9] transition-all hover:border-[#347DA6] hover:bg-[#28658A]/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <BsChevronRight />
          </button>
        </div>
      )}

      {/* Project Count */}
      <p className="mt-3 text-center text-xs text-[#C6C5C4]/60">
        Showing {projects.length === 0 ? 0 : startIndex + 1}-
        {Math.min(startIndex + PROJECTS_PER_PAGE, projects.length)} of{" "}
        {projects.length} projects
      </p>
    </section>
  );
};

export default ProjectsMain;
