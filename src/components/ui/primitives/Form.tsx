import type { FormEventHandler, ReactNode } from "react";

type FormProps = {
  children: ReactNode;
  role?: "search";
  ariaLabel?: string;
  action?: string;
  method?: "get" | "post";
  onSubmit?: FormEventHandler<HTMLFormElement>;
  id?: string;
};

export function Form({ children, role, ariaLabel, action, method, onSubmit, id }: FormProps) {
  return (
    <form
      id={id}
      role={role}
      aria-label={ariaLabel}
      action={action}
      method={method}
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-3 sm:flex-row sm:items-center"
    >
      {children}
    </form>
  );
}
