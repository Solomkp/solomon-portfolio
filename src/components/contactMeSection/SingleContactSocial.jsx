
const SingleContactSocial = ({ Icon, link, label }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label || "Visit social profile"}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-[#28658A] text-xl text-[#65B8EA] transition-all duration-300 hover:-translate-y-1 hover:bg-[#28658A] hover:text-[#F2EFE9] hover:shadow-[0_0_15px_rgba(40,101,138,0.3)]"
    >
      <Icon aria-hidden="true" />
    </a>
  );
};

export default SingleContactSocial;
