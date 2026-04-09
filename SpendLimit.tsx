import { useState } from "react";

type Props = { currentLimitCents: number | null; onSave: (cents: number | null) => void };

export function SpendLimitControl({ currentLimitCents, onSave }: Props) {
  const [unlimited, setUnlimited] = useState(currentLimitCents === null);
  const [value, setValue] = useState(((currentLimitCents ?? 5000) / 100).toString());

  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={unlimited} onChange={e => setUnlimited(e.target.checked)} />
        No spend limit
      </label>
      {!unlimited && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">$</span>
          <input
            type="number" min={0} step={5}
            className="w-32 border rounded px-2 py-1 text-sm"
            value={value}
            onChange={e => setValue(e.target.value)}
          />
          <span className="text-sm text-gray-500">/ month</span>
        </div>
      )}
      <button
        className="bg-orange-500 text-white px-4 py-1.5 rounded text-sm"
        onClick={() => onSave(unlimited ? null : Math.round(parseFloat(value) * 100))}
      >
        Save
      </button>
    </div>
  );
}
