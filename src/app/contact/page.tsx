import { Camera, Music2, Video } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <div className="text-center pt-9 pb-3 px-6">
        <h1 className="font-logo italic text-[28px] text-sage">Get in Touch</h1>
        <p className="text-xs text-sage-light mt-1.5 tracking-wide">Questions, bookings, or just to say hello &#9825;</p>
      </div>
      <section className="max-w-md mx-auto px-6 py-6">
        <ContactForm />
      </section>
      <section className="border-t border-[#f0f0f0] py-7 px-6 text-center">
        <p className="text-xs text-brand-gray-light mb-3">Or find me on social media</p>
        <div className="flex justify-center gap-6">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sage text-xs underline hover:text-sage-light transition-colors flex items-center gap-1">
            <Camera size={14} /> Instagram
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-sage text-xs underline hover:text-sage-light transition-colors flex items-center gap-1">
            <Music2 size={14} /> TikTok
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-sage text-xs underline hover:text-sage-light transition-colors flex items-center gap-1">
            <Video size={14} /> YouTube
          </a>
        </div>
      </section>
    </>
  );
}
