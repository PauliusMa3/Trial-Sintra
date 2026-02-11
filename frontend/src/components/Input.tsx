import { InputHTMLAttributes, Ref } from "react";
import { cn } from "../utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  ref?: Ref<HTMLInputElement>;
}

export function Input({ className, error, ref, ...props }: InputProps) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full px-3 py-2 border rounded-md transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-blue-500",
        error ? "border-red-500" : "border-gray-300",
        className
      )}
      {...props}
    />
  );
}
