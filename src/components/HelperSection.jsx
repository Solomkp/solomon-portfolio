import React from "react";

const HelperSection = () => {
  return (
    <section
      aria-hidden="true"
      className="relative h-24 w-full overflow-hidden bg-[#061020] sm:h-32"
    >
      <div className="absolute left-1/2 top-1/2 h-24 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#28658A]/15 blur-3xl sm:w-96" />
      <div className="absolute left-1/2 top-1/2 h-px w-3/4 max-w-3xl -translate-x-1/2 bg-gradient-to-r from-transparent via-[#28658A]/50 to-transparent" />
    </section>
  );
};

export default HelperSection;