interface StatBadgeProps {
  label: string;
  sub: string;
}

export default function StatBadge({ label, sub }: StatBadgeProps) {
  return (
    <div className="flex flex-col">
      <span className="text-2xl md:text-3xl font-display font-bold leading-none mb-1">{label}</span>
      <span className="text-[10px] md:text-xs text-zinc-500 font-medium uppercase tracking-wider">{sub}</span>
    </div>
  );
}
