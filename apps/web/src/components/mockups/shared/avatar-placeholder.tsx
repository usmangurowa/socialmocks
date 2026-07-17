interface AvatarPlaceholderProps {
  name: string;
  avatarUrl?: string;
  size?: number;
  className?: string;
}

const COLORS = [
  "#f97316",
  "#ec4899",
  "#8b5cf6",
  "#06b6d4",
  "#22c55e",
  "#eab308",
];

function colorForName(name: string) {
  const index = name
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return COLORS[index % COLORS.length];
}

function initialsForName(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1]?.[0] ?? ""}`.toUpperCase();
}

/** Renders an avatar image, or a generated color initials fallback. */
export function AvatarPlaceholder({
  name,
  avatarUrl,
  size = 36,
  className,
}: AvatarPlaceholderProps) {
  if (avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatarUrl}
        alt={name}
        width={size}
        height={size}
        className={`shrink-0 rounded-full object-cover ${className ?? ""}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${className ?? ""}`}
      style={{
        width: size,
        height: size,
        backgroundColor: colorForName(name),
        fontSize: size * 0.4,
      }}
    >
      {initialsForName(name)}
    </div>
  );
}
