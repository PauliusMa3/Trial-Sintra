import { TextareaHTMLAttributes, Ref } from "react";
import { cn } from "../utils/cn";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}

export function Textarea({ className, error, ref, ...props }: TextareaProps) {
  return (
    <textarea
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
