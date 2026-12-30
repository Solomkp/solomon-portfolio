
import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import SingleInfo from "./SingleInfo";

const ContactInfo = () => {
  return (
    <div className="flex w-full flex-col gap-4">
      <SingleInfo
        text="solomkp@gmail.com"
        Image={HiOutlineMail}
        link="mailto:solomkp@gmail.com"
      />

      <SingleInfo
        text="+2348104499992"
        Image={FiPhone}
        link="tel:+2348104499992"
      />

      <SingleInfo
        text="Nigeria, Africa"
        Image={IoLocationOutline}
      />
    </div>
  );
};

export default ContactInfo;
