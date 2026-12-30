
import ContactInfo from "./ContactInfo";
import ContactSocial from "./ContactSocial";

const ContactMeRight = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-10 lg:gap-12">
      <div className="flex w-full justify-center">
        <img
          src="/images/email-image.png"
          alt="Email illustration"
          className="h-auto w-full max-w-[260px] object-contain sm:max-w-[300px]"
          loading="lazy"
        />
      </div>

      <div className="flex w-full max-w-[240px] flex-col items-center justify-center gap-8">
        <ContactInfo />
        <ContactSocial />
      </div>
    </div>
  );
};

export default ContactMeRight;
