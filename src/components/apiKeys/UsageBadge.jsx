/**
 * UsageBadge component displays usage percentage as a circular progress indicator
 */
export default function UsageBadge({ value }) {
  return (
    <div className="relative flex h-12 w-12 items-center justify-center">
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(#4ade80 ${value * 3.6}deg, #e4e4e7 0deg)`,
        }}
      />
      <span className="absolute inset-[4px] rounded-full bg-white text-xs font-semibold text-zinc-600">
        <span className="flex h-full items-center justify-center">{value}%</span>
      </span>
    </div>
  );
}

