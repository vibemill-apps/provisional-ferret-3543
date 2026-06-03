import StatBlock from './StatBlock';
import { StatItem } from '@/lib/data';

interface ComparisonColumnProps {
  side: 'left' | 'right';
  header: string;
  color: 'blue' | 'orange';
  stats: StatItem[];
  onStatClick: (label: string, value: string) => void;
}

export default function ComparisonColumn({ side, header, color, stats, onStatClick }: ComparisonColumnProps) {
  const bgColor = color === 'blue' ? 'bg-blue-50 border-blue-200' : 'bg-orange-50 border-orange-200';
  const headerColor = color === 'blue' ? 'text-blue-800' : 'text-orange-800';

  return (
    <div className={`p-6 border-2 rounded-lg ${bgColor}`}>
      <h2 className={`text-xl font-bold mb-4 ${headerColor}`}>{header}</h2>
      <div className="space-y-3">
        {stats.map((stat, index) => (
          <StatBlock
            key={index}
            label={stat.label}
            value={stat.value}
            onClick={() => onStatClick(stat.label, stat.value)}
          />
        ))}
      </div>
    </div>
  );
}
