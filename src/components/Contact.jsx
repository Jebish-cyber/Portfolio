import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import supabase from "../lib/supabase"; // Adjust path if needed
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Jebish-cyber",
    icon: <FaGithub />,
    className:
      "border-cyan-400/30 bg-cyan-500/10 text-cyan-200 hover:border-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-100",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jebish-j-479b6a328",
    icon: <FaLinkedin />,
    className:
      "border-blue-400/30 bg-blue-500/10 text-blue-200 hover:border-blue-300 hover:bg-blue-500/20 hover:text-blue-100",
  },
  {
    label: "Email",
    href: "mailto:jebishj76@gmail.com",
    icon: <FaEnvelope />,
    className:
      "border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200 hover:border-fuchsia-300 hover:bg-fuchsia-500/20 hover:text-fuchsia-100",
  },
];

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);
    setStatus("Sending your message...");

    try {
      // Save message to Supabase
      const { error } = await supabase.from("contact_messages").insert([
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
      ]);

      if (error) {
        throw error;
      }

      // Send EmailJS notification
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            name: form.name,
            email: form.email,
            message: form.message,
            title: "Portfolio Contact",
          },
          publicKey
        );
      }

      setStatus(
        "Thank you for reaching out! Your message has been received. I'll get back to you soon."
      );

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      setStatus("Something went wrong. Please try again.");
    }

    setSubmitting(false);
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-panel rounded-[2rem] p-8 sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">
                Contact
              </p>

              <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">
                Let's build something meaningful together.
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-300">
                Whether you are looking for an AI-focused collaborator,
                backend engineer, or a thoughtful product partner, I would
                love to connect.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium shadow-sm transition ${social.className}`}
                  >
                    <span className="text-base">{social.icon}</span>
                    <span className="ml-2">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-[1.6rem] border border-white/10 bg-slate-900/70 p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Name</span>

                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
                  />
                </label>

                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Email</span>

                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
                  />
                </label>
              </div>

              <label className="mt-4 block text-sm text-slate-300">
                <span className="mb-2 block">Message</span>

                <textarea
                  name="message"
                  rows="5"
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>

              {status && (
                <p className="mt-4 text-sm text-cyan-300">{status}</p>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;