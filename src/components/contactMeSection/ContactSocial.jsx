
import SingleContactSocial from "./SingleContactSocial";
import { FaFacebook, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiGithub } from "react-icons/fi";

const ContactSocial = () => {
  const socialLinks = [
    {
      link: "https://www.linkedin.com/in/solomon-mkperanga",
      Icon: FaLinkedinIn,
      label: "LinkedIn",
    },
    {
      link: "https://github.com/Solomkp",
      Icon: FiGithub,
      label: "GitHub",
    },
    {
      link: "https://www.instagram.com/talenteddigitalskills",
      Icon: FaInstagram,
      label: "Instagram",
    },
    {
      link: "https://web.facebook.com/mkperanga.solomon",
      Icon: FaFacebook,
      label: "Facebook",
    },
  ];

  return (
    <div className="flex w-full items-center justify-start gap-4">
      {socialLinks.map(({ link, Icon, label }) => (
        <SingleContactSocial
          key={label}
          link={link}
          Icon={Icon}
          label={label}
        />
      ))}
    </div>
  );
};

export default ContactSocial;
