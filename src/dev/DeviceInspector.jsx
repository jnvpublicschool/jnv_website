import { useState } from 'react';
import { Monitor, ChevronUp, ChevronDown } from 'lucide-react';
import { useDevice } from '../core/device/useDevice';

export function DeviceInspector() {
  const [open, setOpen] = useState(false);
  const device = useDevice();

  if (!import.meta.env.DEV) return null;

  return (
    <aside
      aria-label="Development Device Inspector"
      className="fixed bottom-4 right-4 z-[var(--z-inspector)] text-xs font-mono"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)] bg-slate-900 text-white shadow-[var(--shadow-lg)] border border-slate-700 cursor-pointer"
      >
        <Monitor className="w-3.5 h-3.5 text-[var(--color-accent)]" />
        <span>
          {device.breakpoint.toUpperCase()} • {device.viewportWidth}×{device.viewportHeight}
        </span>
        {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-2 w-80 max-h-[65vh] overflow-y-auto rounded-[var(--radius-md)] bg-slate-900 text-slate-200 p-4 shadow-[var(--shadow-lg)] border border-slate-700 space-y-1.5">
          <p className="text-[11px] uppercase tracking-wider text-[var(--color-accent)] font-semibold mb-2">
            Device Analysis Engine (DEV ONLY)
          </p>
          <Row label="Device" value={device.deviceType} />
          <Row label="OS" value={device.operatingSystem} />
          <Row label="Browser" value={device.browser} />
          <Row label="Viewport" value={`${device.viewportWidth} × ${device.viewportHeight}`} />
          <Row label="Screen" value={`${device.screenWidth} × ${device.screenHeight}`} />
          <Row label="Breakpoint" value={device.breakpoint} />
          <Row label="DPR" value={device.devicePixelRatio} />
          <Row label="Orientation" value={device.orientation} />
          <Row label="Touch" value={String(device.isTouchDevice)} />
          <Row label="Hover" value={String(device.hasHover)} />
          <Row label="Pointer" value={device.hasFinePointer ? 'fine' : 'coarse'} />
          <Row label="Reduced Motion" value={String(device.prefersReducedMotion)} />
          <Row label="Data Saver" value={String(device.isDataSaverEnabled)} />
        </div>
      )}
    </aside>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1">
      <span className="text-slate-400">{label}</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  );
}

