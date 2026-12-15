export default function LotusDivider() {
  return (
    <div className="mx-auto flex max-w-xs items-center gap-4 py-2 opacity-70" aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
      <span className="text-xl">🪷</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
