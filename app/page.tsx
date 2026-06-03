use client'

import { useState } from 'react';
import ComparisonColumn from '@/lib/components/ComparisonColumn';
import { leftDataDefault, leftDataAlternate, rightData } from '@/lib/data';
import { DeltaPopover } from '@/lib/components/DeltaPopover';

export default function Home() {
  const [activeSide, setActiveSide] = useState<'preliminary' | 'final'>('preliminary');
  const [popoverDelta, setPopoverDelta] = useState<{ label: string; leftVal: string; rightVal: string; delta: string } | null>(null);

  const leftData = activeSide === 'preliminary' ? leftDataDefault : leftDataAlternate;

  const handleStatClick = (label: string, leftVal: string, rightVal: string) => {
    const delta = computeDelta(leftVal, rightVal);
    setPopoverDelta({ label, leftVal, rightVal, delta });
  };

  const computeDelta = (a: string, b: string) => {
    // simple numeric delta if both are numeric
    const numA = parseFloat(a.replace(/[^0-9.-]/g, ''));
    const numB = parseFloat(b.replace(/[^0-9.-]/g, ''));
    if (!isNaN(numA) && !isNaN(numB)) {
      const diff = numA - numB;
      return diff > 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1);
    }
    return '—';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-6xl mx-auto mb-4">
        <h1 className="text-3xl font-bold text-gray-800">NTSB says United jet was too slow and too low in Newark landing accident</h1>
        <p className="text-gray-600 mt-2">
          Comparing the NTSB preliminary findings with flight recorder data from United Flight 169 (Venice to Newark, May 3, 2026).
        </p>
        <div className="mt-4 flex items-center gap-2">
          <span className="text-sm text-gray-500">Left column data:</span>
          <button
            onClick={() => setActiveSide('preliminary')}
            className={`px-3 py-1 text-sm rounded ${activeSide === 'preliminary' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Preliminary Report
          </button>
          <button
            onClick={() => setActiveSide('final')}
            className={`px-3 py-1 text-sm rounded ${activeSide === 'final' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Hypothetical Final Report
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-2 gap-0 relative">
        {/* Vertical divider */}
        <div className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-px bg-gray-300 z-10" />

        <ComparisonColumn
          side="left"
          header={activeSide === 'preliminary' ? 'NTSB Preliminary Findings' : 'NTSB Final Report (Simulated)'}
          color="blue"
          stats={leftData}
          onStatClick={(label, val) => {
            const rightStat = rightData.find(s => s.label === label);
            if (rightStat) handleStatClick(label, val, rightStat.value);
          }}
        />
        <ComparisonColumn
          side="right"
          header="Flight Recorder Data"
          color="orange"
          stats={rightData}
          onStatClick={(label, val) => {
            const leftStat = leftData.find(s => s.label === label);
            if (leftStat) handleStatClick(label, leftStat.value, val);
          }}
        />
      </div>

      {popoverDelta && (
        <DeltaPopover delta={popoverDelta} onClose={() => setPopoverDelta(null)} />
      )}

      <footer className="max-w-6xl mx-auto mt-8 p-4 bg-gray-100 rounded-lg text-sm text-gray-600">
        <p className="font-semibold">Synthesis:</p>
        <p>The NTSB preliminary report confirms the airspeed was approximately 160 mph at impact, well below the target approach speed of 170 mph. The aircraft descended below the glideslope, consistent with the first officer's warning. The hypothetical final report suggests a contributory factor of wind shear, though not yet confirmed.</p>
      </footer>
    </div>
  );
}
