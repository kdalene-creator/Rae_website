type Props = { message: string };

export default function PromoBanner({ message }: Props) {
  return (
    <div className="bg-mustard-light text-center py-2.5 px-6 border-t border-b border-[#e8d080]">
      <span className="text-xs text-sage tracking-wide">{message}</span>
    </div>
  );
}
