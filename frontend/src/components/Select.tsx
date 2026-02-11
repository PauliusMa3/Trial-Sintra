import { SelectHTMLAttributes, Ref } from "react";
import { cn } from "../utils/cn";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  ref?: Ref<HTMLSelectElement>;
}

export function Select({ className, error, children, ref, ...props }: SelectProps) {
  return (
    <select
      ref={ref}
      className={cn(
        "w-full px-3 py-2 border rounded-md bg-white transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-blue-500",
        error ? "border-red-500" : "border-gray-300",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
