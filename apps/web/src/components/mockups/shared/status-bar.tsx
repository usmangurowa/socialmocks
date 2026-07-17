import type { DeviceSettings, Platform } from "@/types/editor";

interface StatusBarProps {
  device: DeviceSettings;
  platform: Platform;
  /** Foreground (icon/text) color override - defaults based on platform/theme. */
  tone?: "light" | "dark";
}

function WifiIcon({ color }: { color: string }) {
  return (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
      <path
        d="M8.5 10.5C9.05228 10.5 9.5 10.9477 9.5 11.5C9.5 12.0523 9.05228 12.5 8.5 12.5C7.94772 12.5 7.5 12.0523 7.5 11.5C7.5 10.9477 7.94772 10.5 8.5 10.5Z"
        fill={color}
      />
      <path
        d="M4.5 7.8C6.9 5.6 10.1 5.6 12.5 7.8"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M1.8 4.6C5.9 0.9 11.1 0.9 15.2 4.6"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CellularIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
      <rect x="0" y="7" width="3" height="5" rx="0.5" fill={color} />
      <rect x="4.5" y="5" width="3" height="7" rx="0.5" fill={color} />
      <rect x="9" y="3" width="3" height="9" rx="0.5" fill={color} />
      <rect x="13.5" y="0.5" width="3" height="11.5" rx="0.5" fill={color} />
    </svg>
  );
}

function BatteryIcon({ color, percent }: { color: string; percent: number }) {
  const width = Math.max(0, Math.min(100, percent)) * 0.01 * 18;
  return (
    <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
      <rect
        x="0.5"
        y="0.5"
        width="21"
        height="11"
        rx="2.5"
        stroke={color}
        opacity="0.4"
      />
      <rect x="2" y="2" width={width} height="8" rx="1.5" fill={color} />
      <path
        d="M23 4V8C23.8047 7.66122 24.328 6.87313 24.328 6C24.328 5.12687 23.8047 4.33878 23 4Z"
        fill={color}
        opacity="0.4"
      />
    </svg>
  );
}

/**
 * Renders the mobile OS status bar (time, wifi, cellular, battery).
 * Supports iOS and Android styling.
 */
export function StatusBar({ device, tone = "dark" }: StatusBarProps) {
  if (!device.showStatusBar || device.viewport === "desktop") return null;

  const color = tone === "light" ? "#ffffff" : "#000000";
  const isAndroid = device.os === "android";

  return (
    <div
      data-mockup-status-bar
      className="flex shrink-0 items-center justify-between px-4 pt-2 pb-1 text-[13px] font-semibold"
      style={{ color }}
    >
      <span className={isAndroid ? "text-xs font-normal" : "font-semibold"}>
        {device.systemTime}
      </span>
      <div className="flex items-center gap-1.5">
        {device.showCellular && <CellularIcon color={color} />}
        {device.showWifi && <WifiIcon color={color} />}
        <BatteryIcon color={color} percent={device.batteryPercent} />
      </div>
    </div>
  );
}
