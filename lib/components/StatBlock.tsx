interface StatBlockProps {
  label: string;
  value: string;
  onClick: () => void;
}

export default function StatBlock({ label, value, onClick }: StatBlockProps) {
  return (
    <div
      className="bg-white rounded-md p-3 shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="text-lg font-semibold text-gray-800 mt-1">{value}</p>
    </div>
  );
}
