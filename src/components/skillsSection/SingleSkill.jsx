
const SingleSkill = ({ imgSvg, text }) => {
  return (
    <div className="group relative w-full transition-transform duration-300 hover:-translate-y-2">
      <div className="flex min-h-[145px] flex-col items-center justify-center gap-4 rounded-2xl border border-[#28658A]/30 bg-[#0B192B] p-5 shadow-[0_5px_20px_rgba(0,0,0,0.15)] transition-all duration-300 group-hover:border-[#347DA6] group-hover:bg-[#12263B] group-hover:shadow-[0_0_25px_rgba(40,101,138,0.15)]">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#28658A]/30 bg-[#061020] text-4xl text-[#347DA6] transition-all duration-300 group-hover:scale-110 group-hover:text-[#65B8EA]">
          {imgSvg}
        </div>

        <p className="text-center text-sm font-semibold text-[#F2EFE9] sm:text-base">
          {text}
        </p>
      </div>
    </div>
  );
};

export default SingleSkill;
