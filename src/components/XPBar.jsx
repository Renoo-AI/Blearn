export function XPBar({ current, max }) {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));

  return (
    <div className="w-full bg-surface border border-border rounded-full h-3 overflow-hidden">
      <div
        className="h-full bg-primary transition-all duration-500 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
