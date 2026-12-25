import { forwardRef } from "react";

const VARIANT_CLASSES = {
  primary:
    "bg-gradient-to-r from-[#6366F1] via-[#7C3AED] to-[#6D28D9] text-white border border-white/20 shadow-[0_6px_20px_rgba(99,102,241,0.3)] hover:brightness-110",
  coral:
    "bg-gradient-to-r from-[#FF7E6B] to-[#E11D48] text-white border border-white/20 shadow-[0_6px_20px_rgba(244,63,94,0.28)] hover:brightness-110",
  secondary:
    "bg-[var(--mac-surface-subtle)] hover:bg-[var(--mac-surface-hover)] text-[var(--mac-text-primary)] border border-[var(--mac-card-border)]",
  ghost:
    "bg-transparent hover:bg-[var(--mac-surface-subtle)] text-[var(--mac-text-secondary)] border border-transparent hover:border-[var(--mac-card-border)]",
};

const SIZE_CLASSES = {
  sm: "px-3.5 py-2 text-xs rounded-lg gap-1.5",
  md: "px-4 py-2.5 text-xs sm:text-sm rounded-xl gap-2",
  lg: "px-5 py-3 text-sm rounded-xl gap-2",
};

const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    href,
    download,
    target,
    rel,
    type = "button",
    className = "",
    children,
    ...rest
  },
  ref
) {
  const baseClasses = `inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 cursor-pointer
    active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mac-window-bg)]
    ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary}
    ${SIZE_CLASSES[size] || SIZE_CLASSES.md}
    ${className}`;

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        download={download}
        target={target}
        rel={rel || (target === "_blank" ? "noopener noreferrer" : undefined)}
        className={baseClasses}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button ref={ref} type={type} className={baseClasses} {...rest}>
      {children}
    </button>
  );
});

export default Button;
