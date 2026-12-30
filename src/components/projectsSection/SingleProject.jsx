
import { BsArrowUpRight } from "react-icons/bs";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const SingleProject = ({
  name,
  description,
  image,
  link,
  technologies = [],
}) => {
  return (
    <motion.article
      variants={fadeIn("top", 0)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#28658A]/20 bg-[#0B192B] transition-all duration-300 hover:-translate-y-1 hover:border-[#347DA6]/50"
    >
      <div className="aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#12263B]">
        <img
          src={image}
          alt={`${name} website preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-heading text-lg font-bold text-[#F2EFE9] transition-colors duration-300 group-hover:text-[#65B8EA]">
          {name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#C6C5C4]">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-[#28658A]/25 bg-[#061020] px-2.5 py-1 text-xs text-[#C6C5C4]"
            >
              {technology}
            </span>
          ))}
        </div>

        {link && (
          <div className="mt-auto pt-5">
            <div className="border-t border-white/10 pt-4">
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#65B8EA] transition-all duration-300 hover:gap-3 hover:text-[#F2EFE9]"
              >
                Visit Website
                <BsArrowUpRight />
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default SingleProject;
