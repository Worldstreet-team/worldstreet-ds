import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  type AvatarSize,
} from "@/components/ui/avatar";

const SIZES: AvatarSize[] = ["xs", "sm", "md", "lg", "xl", "2xl"];
const TEAM = ["AO", "KB", "TM", "FE"];

export default function AvatarDemo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-xl p-card">
      <div className="flex flex-wrap items-end justify-center gap-stack-md">
        {SIZES.map((size) => (
          <Avatar key={size} size={size}>
            <AvatarFallback>AO</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        ))}
      </div>

      <AvatarGroup>
        {TEAM.map((initials) => (
          <Avatar key={initials} size="lg">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+8</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}
