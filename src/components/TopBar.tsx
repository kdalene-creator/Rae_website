import { Camera, Music2, Video, ShoppingCart } from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex items-center justify-between px-6 md:px-10 py-2.5 text-[10px] text-brand-gray-light border-b border-[#f0f0f0]">
      <div className="flex items-center gap-3.5">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-sage transition-colors">
          <Camera size={14} />
        </a>
        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:text-sage transition-colors">
          <Music2 size={14} />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-sage transition-colors">
          <Video size={14} />
        </a>
      </div>
      <div className="flex items-center gap-3.5">
        <span className="cursor-pointer hover:text-sage transition-colors">Log in</span>
        <button className="snipcart-checkout cursor-pointer hover:text-sage transition-colors" aria-label="Cart">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  );
}
