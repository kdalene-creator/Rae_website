"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) { setFormState("error"); setErrorMessage(data.error || "Something went wrong."); return; }
      setFormState("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setFormState("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  if (formState === "success") {
    return (
      <div className="text-center py-10">
        <p className="font-logo italic text-xl text-sage mb-2">Thank you &#9825;</p>
        <p className="text-xs text-brand-gray-light">Your message has been sent. Rae will get back to you soon!</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-[11px] text-brand-gray-light mb-1.5 tracking-wide">Name</label>
        <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Your name"
          className="w-full border border-[#ddd] px-3.5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light outline-none focus:border-sage transition-colors" />
      </div>
      <div>
        <label className="block text-[11px] text-brand-gray-light mb-1.5 tracking-wide">Email</label>
        <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="your@email.com"
          className="w-full border border-[#ddd] px-3.5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light outline-none focus:border-sage transition-colors" />
      </div>
      <div>
        <label className="block text-[11px] text-brand-gray-light mb-1.5 tracking-wide">Subject</label>
        <input type="text" name="subject" required value={formData.subject} onChange={handleChange} placeholder="What is this about?"
          className="w-full border border-[#ddd] px-3.5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light outline-none focus:border-sage transition-colors" />
      </div>
      <div>
        <label className="block text-[11px] text-brand-gray-light mb-1.5 tracking-wide">Message</label>
        <textarea name="message" required value={formData.message} onChange={handleChange} placeholder="Your message..." rows={5}
          className="w-full border border-[#ddd] px-3.5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light outline-none focus:border-sage transition-colors resize-none" />
      </div>
      {formState === "error" && <p className="text-xs text-red-500">{errorMessage}</p>}
      <button type="submit" disabled={formState === "submitting"}
        className="w-full bg-sage text-white py-3.5 text-[13px] tracking-wider hover:bg-sage-light transition-colors cursor-pointer disabled:opacity-50">
        {formState === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
