
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");
    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_n4x0oqn",
        "template_7fyczop",
        form.current,
        {
          publicKey: "Coiv9CJyaCIhzpJfD",
        },
      );

      setName("");
      setEmail("");
      setMessage("");
      setSuccess("Your message has been sent successfully!");
    } catch (err) {
      console.error("Email sending failed:", err);
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles =
    "w-full rounded-lg border border-[#28658A]/30 bg-[#0B192B] px-4 py-3 text-sm text-[#F2EFE9] placeholder:text-[#C6C5C4]/50 outline-none transition-all duration-300 focus:border-[#65B8EA] focus:ring-2 focus:ring-[#28658A]/20";

  return (
    <div className="w-full">
      {success && (
        <p
          role="status"
          className="mb-4 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400"
        >
          {success}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
        >
          {error}
        </p>
      )}

      <form
        ref={form}
        onSubmit={sendEmail}
        className="flex flex-col gap-5"
      >
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-semibold text-[#C6C5C4]"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Enter your name"
            autoComplete="name"
            required
            maxLength={100}
            className={inputStyles}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-semibold text-[#C6C5C4]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="Enter your email address"
            autoComplete="email"
            required
            maxLength={254}
            className={inputStyles}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-sm font-semibold text-[#C6C5C4]"
          >
            Your Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder="Tell me about your project or enquiry..."
            required
            maxLength={5000}
            className={`${inputStyles} min-h-[160px] resize-y`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#347DA6] bg-[#28658A] px-6 text-base font-bold text-white transition-all duration-300 hover:border-[#65B8EA] hover:bg-[#347DA6] hover:shadow-[0_0_20px_rgba(40,101,138,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending Message..." : "Send Message"}
          {!loading && <span aria-hidden="true">→</span>}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
