
import SingleExperience from "./SingleExperience";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const experiences = [
  {
    id: 1,
    job: "Web Developer",
    company: "Wavehouse LLC, USA",
    date: "2025",
    responsibilities: [
      "Worked on web development projects for the company.",
      "Designed and implemented web interfaces.",
      "Applied modern web development practices to deliver digital solutions.",
    ],
  },
  {
    id: 2,
    job: "Freelance Web Designer",
    company: "Kal The Car Guy, Australia",
    date: "2025/2026",
    responsibilities: [
      "Secured a freelance project through Upwork.",
      "Designed a professional website based on the client's requirements.",
      "Delivered a website tailored to the client's brand and online presence.",
    ],
  },
  {
    id: 3,
    job: "Web Development Instructor",
    company: "Suburbancares Program, Lagos",
    date: "2025",
    responsibilities: [
      "Taught web development to students participating in the programme.",
      "Introduced students to practical web development concepts.",
      "Guided students through hands-on learning activities.",
    ],
  },
];

const AllExperiences = () => {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
      {experiences.map((experience, index) => (
        <motion.div
          key={experience.id}
          variants={fadeIn("up", index * 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="h-full"
        >
          <SingleExperience experience={experience} />
        </motion.div>
      ))}
    </div>
  );
};

export default AllExperiences;