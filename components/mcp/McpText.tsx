import { Fragment } from "react";

export default function McpText({ children }: { children: string }) {
  return (
    <p className="text-[15px] text-muted-foreground">
      {children.split(/`([^`]+)`/).map((part, index) =>
        index % 2 ? (
          <code
            key={index}
            className="rounded-xs bg-muted px-2 py-1 font-mono text-[13px] text-foreground/80"
          >
            {part}
          </code>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </p>
  );
}
