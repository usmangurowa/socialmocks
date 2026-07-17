interface InputFooterProps {
  backgroundColor: string;
  textColor: string;
  placeholder?: string;
  placeholderColor?: string;
  inputBackground?: string;
  leadingIcons?: React.ReactNode;
  trailingIcons?: React.ReactNode;
  className?: string;
}

/**
 * Generic message-composer footer shared across platforms. Purely
 * presentational - typing is not supported, it's just a static mockup input.
 */
export function InputFooter({
  backgroundColor,
  textColor,
  placeholder = "Message",
  placeholderColor,
  inputBackground,
  leadingIcons,
  trailingIcons,
  className,
}: InputFooterProps) {
  return (
    <div
      data-mockup-footer
      className={`flex shrink-0 items-center gap-2 px-3 py-2 ${className ?? ""}`}
      style={{ backgroundColor }}
    >
      {leadingIcons}
      <div
        className="flex min-w-0 flex-1 items-center rounded-full px-4 py-2 text-sm"
        style={{
          backgroundColor: inputBackground ?? "rgba(255,255,255,0.15)",
          color: placeholderColor ?? textColor,
        }}
      >
        <span className="truncate opacity-70">{placeholder}</span>
      </div>
      {trailingIcons}
    </div>
  );
}
