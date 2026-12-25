import type { LeverContributions } from '@/lib/cost-engine/types';

const labels: { key: keyof LeverContributions; name: string; color: string }[] = [
  { key: 'routing', name: 'Routing', color: '#111827' },
  { key: 'modelDowngrade', name: 'Model', color: '#4b5563' },
  { key: 'promptCaching', name: 'Cache', color: '#65a30d' },
  { key: 'batchPricing', name: 'Batch', color: '#84cc16' },
  { key: 'committedCapacity', name: 'Capacity', color: '#b7f34a' },
];

export function LeverChart({ values }: { values: LeverContributions }) {
  const total = Object.values(values).reduce((a, b) => a + b, 0) || 1;
  return (
    <div>
      <svg role="img" aria-label="Savings by optimization lever" viewBox="0 0 600 34" className="h-9 w-full overflow-hidden rounded-lg">
        {labels.map((label, index) => {
          const width = (values[label.key] / total) * 600;
          const start = labels.slice(0, index).reduce((sum, item) => sum + (values[item.key] / total) * 600, 0);
          return <rect key={label.key} x={start} y="0" width={width} height="34" fill={label.color}><title>{label.name}: ${values[label.key].toFixed(2)}</title></rect>;
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-3 text-xs">
        {labels.map((label) => <span key={label.key}><i className="mr-1 inline-block h-2 w-2 rounded-full" style={{ background: label.color }} />{label.name} ${values[label.key].toLocaleString()}</span>)}
      </div>
    </div>
  );
}
