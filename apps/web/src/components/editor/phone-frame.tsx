interface PhoneFrameProps {
  children: React.ReactNode;
  os: "ios" | "android";
}

/**
 * Wraps a mockup in a stylized device bezel for on-screen presentation.
 * The bezel itself is excluded from PNG export (export targets the mockup
 * node directly via `data-mockup-target`).
 */
export function PhoneFrame({ children, os }: PhoneFrameProps) {
  return (
    <div className="relative rounded-[2.75rem] bg-neutral-900 p-3 shadow-xl dark:bg-neutral-800">
      {os === "ios" && (
        <div className="absolute top-3 left-1/2 z-10 h-6 w-28 -translate-x-1/2 rounded-full bg-neutral-900 dark:bg-neutral-800" />
      )}
      <div className="overflow-hidden rounded-[2.25rem]">{children}</div>
    </div>
  );
}
