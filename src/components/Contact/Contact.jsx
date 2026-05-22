import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTheme } from "../../context/ThemeContext";

const Contact = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);
  const { theme } = useTheme();


  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_0eb49de",
        "template_7taaxqp",
        form.current,
        "Ch18wZbksrVYU9KvsApd-"
      )
      .then(
        () => {
          setIsSent(true);
          form.current.reset();
          toast.success("Message sent successfully! ✅", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        },
        (error) => {
          console.error("Error sending message:", error);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
      );
  };



  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
    >
      {/* Toast — theme adapts automatically */}
      <ToastContainer />

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2
          className="text-4xl font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          CONTACT
        </h2>
        <div
          className="w-32 h-1 mx-auto mt-4"
          style={{ backgroundColor: "var(--color-primary)" }}
        />
        <p
          className="mt-4 text-lg font-semibold"
          style={{ color: "var(--color-text-muted)" }}
        >
          I'd love to hear from you—reach out for any opportunities or
          questions!
        </p>
      </div>

      {/* Contact Form Card */}
      <div
        className="mt-8 w-full max-w-md p-8 rounded-2xl shadow-lg transition-all duration-300 card-surface"
      >
        <h3
          className="text-2xl font-bold text-center mb-8"
          style={{ color: "var(--color-text-primary)" }}
        >
          Connect With Me <span className="ml-1">🚀</span>
        </h3>

        <form ref={form} onSubmit={sendEmail} className="flex flex-col space-y-6">
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="input-neumorphic"
            style={{ 
              backgroundColor: "var(--color-surface-alt)",
              color: "var(--color-text-primary)",
              boxShadow: "var(--shadow-inset)"
            }}
          />
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="input-neumorphic"
            style={{ 
              backgroundColor: "var(--color-surface-alt)",
              color: "var(--color-text-primary)",
              boxShadow: "var(--shadow-inset)"
            }}
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="input-neumorphic"
            style={{ 
              backgroundColor: "var(--color-surface-alt)",
              color: "var(--color-text-primary)",
              boxShadow: "var(--shadow-inset)"
            }}
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            required
            className="input-neumorphic"
            style={{ 
              backgroundColor: "var(--color-surface-alt)",
              color: "var(--color-text-primary)",
              boxShadow: "var(--shadow-inset)",
              borderRadius: "15px"
            }}
          />

          {/* Send Button */}
          <button
            type="submit"
            className="w-full py-4 font-bold rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-95"
            style={{
              background: `linear-gradient(to right, var(--gradient-hero-from), var(--gradient-hero-to))`,
              color: "#ffffff",
              boxShadow: "var(--shadow-button)",
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
