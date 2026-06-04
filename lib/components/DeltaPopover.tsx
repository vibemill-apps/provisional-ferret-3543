interface DeltaPopoverProps {
  delta: {
    label: string;
    leftVal: string;
    rightVal: string;
    delta: string;
  };
  onClose: () => void;
}

export function DeltaPopover({ delta, onClose }: DeltaPopoverProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50" onClick={onClose}>
      <div className="absolute inset-0 bg-black opacity-30" />
      <div
        className="relative bg-white rounded-lg shadow-xl p-6 max-w-sm w-full mx-4"
        onClick={e => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold mb-2">{delta.label}</h3>
        <div className="space-y-2 text-sm">
          <p><span className="font-medium text-blue-600">NTSB:</span> {delta.leftVal}</p>
          <p><span className="font-medium text-orange-600">Flight Recorder:</span> {delta.rightVal}</p>
          <p className="border-t pt-2 mt-2">
            <span className="font-medium">Delta:</span> {delta.delta}
          </p>
        </div>
        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm"
        >
          Close
        </button>
      </div>
    </div>
  );
}
