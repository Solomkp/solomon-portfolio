
const SingleInfo = ({ text, Image, link }) => {
  const content = (
    <div className="flex items-center justify-start gap-4">
      <Image className="shrink-0 text-2xl text-[#65B8EA]" />
      <p className="text-sm font-medium text-[#F2EFE9] transition-colors duration-300 hover:text-[#65B8EA] sm:text-base">
        {text}
      </p>
    </div>
  );

  return link ? (
    <a
      href={link}
      className="transition-opacity duration-300 hover:opacity-80"
    >
      {content}
    </a>
  ) : (
    content
  );
};

export default SingleInfo;
