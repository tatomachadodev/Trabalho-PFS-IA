import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "../../utils/cn";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ label, error, id, className, ...props }, ref): JSX.Element {
  const textareaId = id ?? props.name;

  return (
    <label className="block">
      {label ? <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span> : null}
      <textarea
        ref={ref}
        id={textareaId}
        className={cn(
          "min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white",
          error && "border-red-400 focus:border-red-500 focus:ring-red-500/20",
          className,
        )}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error && textareaId ? `${textareaId}-error` : undefined}
        {...props}
      />
      {error && textareaId ? <span id={`${textareaId}-error`} className="mt-1 block text-sm text-red-600 dark:text-red-400">{error}</span> : null}
    </label>
  );
});
