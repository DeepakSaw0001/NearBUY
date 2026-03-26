import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?:    "sm" | "md" | "lg";
  loading?: boolean;
}

export function Button({
  variant = "primary",
  size    = "md",
  loading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const base = "inline-flex items-center justify-center font-semibold rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed";

  const variants = {
    primary:   "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200",
    outline:   "border border-slate-300 text-slate-700 hover:border-blue-400 hover:text-blue-600",
    danger:    "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100",
    ghost:     "text-slate-600 hover:bg-slate-100",
  };

  const sizes = {
    sm:  "px-3 py-1.5 text-xs",
    md:  "px-4 py-2.5 text-sm",
    lg:  "px-6 py-3 text-base",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          Loading…
        </span>
      ) : children}
    </button>
  );
}