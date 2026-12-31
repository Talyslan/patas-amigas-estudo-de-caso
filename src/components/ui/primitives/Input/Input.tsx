import type { ChangeEventHandler } from "react";
import { cn } from "@/components/ui/primitives/cn";

type InputProps = {
  name: string;
  label?: string;
  hideLabel?: boolean;
  type?: "search" | "text" | "hidden";
  defaultValue?: string;
  placeholder?: string;
  ariaLabel?: string;
  autoComplete?: string;
  id?: string;
  required?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  value?: string;
};

const inputClassName =
  "min-h-11 w-full min-w-0 rounded-pill border border-ink-200 bg-cream px-4 py-2.5 font-sans text-sm text-ink-900 transition-colors placeholder:text-ink-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-500 disabled:cursor-not-allowed disabled:opacity-50";

export function Input({
  name,
  label,
  hideLabel = false,
  type = "text",
  defaultValue,
  placeholder,
  ariaLabel,
  autoComplete,
  id,
  required,
  onChange,
  value,
}: InputProps) {
  if (type === "hidden") {
    return <input type="hidden" name={name} id={id} value={value} defaultValue={defaultValue} />;
  }

  const inputId = id ?? (label ? `input-${name}` : undefined);
  const input = (
    <input
      id={inputId}
      type={type}
      name={name}
      defaultValue={defaultValue}
      placeholder={placeholder}
      aria-label={ariaLabel}
      autoComplete={autoComplete}
      required={required}
      onChange={onChange}
      value={value}
      className={inputClassName}
    />
  );

  if (!label) {
    return input;
  }

  const labelElement = (
    <label
      htmlFor={inputId}
      className={cn(
        "text-ink-700 font-sans text-sm font-semibold",
        hideLabel ? "sr-only" : "block",
      )}
    >
      {label}
    </label>
  );

  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5 sm:flex-1">
      {labelElement}
      {input}
    </div>
  );
}
