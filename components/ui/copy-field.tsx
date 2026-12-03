"use client";

import * as React from "react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

const RESET_MS = 2000;

type CopyFieldProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "readOnly" | "onCopy"
> & {
  value: string;
  onCopy?: (value: string) => void;
  copyLabel?: string;
  mono?: boolean;
};

function CopyField({
  value,
  onCopy,
  copyLabel = "Copy",
  mono = false,
  className,
  onFocus,
  ...props
}: CopyFieldProps) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    onCopy?.(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), RESET_MS);
  };

  return (
    <div data-slot="copy-field" className={cn("relative w-full", className)}>
      <input
        {...props}
        readOnly
        value={value}
        onFocus={(event) => {
          event.currentTarget.select();
          onFocus?.(event);
        }}
        className={cn(
          "h-control-md w-full min-w-0 truncate rounded-control border border-line-control bg-transparent pr-12 pl-control-x text-fg disabled:cursor-not-allowed disabled:text-fg-disabled",
          mono ? "type-code" : "type-body md:type-body-sm",
        )}
      />
      <button
        type="button"
        data-slot="copy-field-button"
        data-copied={copied || undefined}
        aria-label={copied ? "Copied" : copyLabel}
        onClick={copy}
        disabled={props.disabled}
        className="absolute inset-y-1 right-1 inline-flex aspect-square cursor-pointer items-center justify-center rounded-sm text-fg-muted transition-colors hover:bg-surface-strong hover:text-fg disabled:pointer-events-none disabled:opacity-disabled data-copied:text-success-text motion-reduce:transition-none [&_svg]:size-icon-sm"
      >
        {copied ? <CheckIcon weight="regular" aria-hidden /> : <CopyIcon weight="duotone" aria-hidden />}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}

export { CopyField, type CopyFieldProps };
