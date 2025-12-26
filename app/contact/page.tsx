"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    emailjs
      .sendForm(
        "service_refbbeu",
        "template_antaw4g",
        form.current,
        "hr8a9xli5hue0-hgj"
      )
      .then(
        () => {
          setSent(true);
          setError("");
          form.current?.reset();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setError("Failed to send message. Try again.");
        }
      );
  };

  return (
    <div className="min-h-screen bg-[#070B0D] text-white px-6 py-20 md:px-28 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-[#0b0f11] border border-[#0AFFEF]/30 rounded-xl p-8 backdrop-blur-lg">
        <h1 className="text-3xl font-bold text-primary mb-6 text-center">Contact Us</h1>

        <form ref={form} onSubmit={sendEmail} className="grid gap-4">
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
            className="bg-[#111317] px-4 py-3 rounded-md border border-[#0AFFEF]/20 focus:border-primary outline-none"
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
            className="bg-[#111317] px-4 py-3 rounded-md border border-[#0AFFEF]/20 focus:border-primary outline-none"
          />

          <input
            type="text"
            name="from_number"
            placeholder="Your Phone Number"
            required
            className="bg-[#111317] px-4 py-3 rounded-md border border-[#0AFFEF]/20 focus:border-primary outline-none"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject (Ex: Business Inquiry)"
            required
            className="bg-[#111317] px-4 py-3 rounded-md border border-[#0AFFEF]/20 focus:border-primary outline-none"
          />

          <textarea
            name="message"
            placeholder="Your Message..."
            rows={5}
            required
            className="bg-[#111317] px-4 py-3 rounded-md border border-[#0AFFEF]/20 focus:border-primary outline-none resize-none"
          ></textarea>

          <button
            type="submit"
            className="mt-3 bg-primary text-[#1281b8] font-semibold py-3 px-6 rounded-md hover:shadow-glow transition-all duration-200"
          >
            Send Message
          </button>

          {sent && (
            <p className="text-green-400 text-center font-semibold">
              Message sent successfully 🎉
            </p>
          )}

          {error && <p className="text-red-500 text-center font-semibold">{error}</p>}
        </form>
      </div>
    </div>
  );
}
