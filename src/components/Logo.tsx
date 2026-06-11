import Link from "next/link";

export default function Logo() {
  return (
    <div className="text-center pt-7 pb-4 px-6 md:px-10">
      <Link href="/">
        <span className="font-logo italic text-[64px] font-bold text-sage tracking-wide leading-none">
          Cartiae Rae
        </span>
      </Link>
    </div>
  );
}
