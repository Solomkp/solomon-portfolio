
import ContactMeLeft from "./ContactMeLeft";
import ContactMeRight from "./ContactMeRight";

const ContactMeMain = () => {
  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-[1200px] scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12 md:py-16"
    >
      <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <h2 className="font-heading text-4xl font-extrabold tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl">
          Get in <span className="text-[#28658A]">Touch</span>
        </h2>

        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#28658A] shadow-[0_0_12px_rgba(40,101,138,0.45)]" />

        <p className="mt-5 text-base leading-8 text-[#C6C5C4] sm:mt-7 sm:text-lg">
          Have a project in mind, a question, or an opportunity to collaborate?
          I'd love to hear from you. Let's create something meaningful together.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[rgba(198,197,196,0.16)] bg-[#0B192B] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.15)] sm:gap-10 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
        <ContactMeLeft />
        <ContactMeRight />
      </div>
    </section>
  );
};

export default ContactMeMain;
