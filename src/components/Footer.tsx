import { Camera, Music2, Video } from "lucide-react";

const paymentMethods = ["Visa", "Mastercard", "PayPal", "Apple Pay"];

export default function Footer() {
  return (
    <footer className="border-t border-[#f0f0f0] py-6 px-6 md:px-10 text-center">
      <div className="flex justify-center gap-5 mb-3.5">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-sage-light hover:text-sage transition-colors">
          <Camera size={16} />
        </a>
        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-sage-light hover:text-sage transition-colors">
          <Music2 size={16} />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-sage-light hover:text-sage transition-colors">
          <Video size={16} />
        </a>
      </div>
      <div className="flex justify-center gap-2 mb-3.5">
        {paymentMethods.map((method) => (
          <span key={method} className="bg-surface text-sage-light text-[9px] px-2.5 py-1 rounded-sm">
            {method}
          </span>
        ))}
      </div>
      <p className="text-[10px] text-brand-gray-light font-light">&copy; 2026 Cartiae Rae &middot; Privacy Policy</p>
    </footer>
  );
}
