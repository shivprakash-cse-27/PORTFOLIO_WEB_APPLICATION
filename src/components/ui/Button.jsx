import { forwardRef } from "react";

const VARIANT_CLASSES = {
  primary:
    "bg-gradient-to-r from-[#6366F1] via-[#7C3AED] to-[#6D28D9] text-white border border-white/20 shadow-[0_6px_20px_rgba(99,102,241,0.32)] hover:brightness-110",
  coral:
    "bg-gradient-to-r from-[#FF7E6B] to-[#E11D48] text-white border border-white/20 shadow-[0_6px_20px_rgba(244,63,94,0.3)] hover:brightness-110",
  secondary:
    "bg-[#171e38]/90 hover:bg-[#1f2848] text-slate-100 border border-white/15 hover:border-indigo-300/40",
  ghost:
    "bg-transparent hover:bg-white/[0.08] text-slate-200 border border-transparent hover:border-white/12",
};

const SIZE_CLASSES = {
  sm: "px-3.5 py-2 text-xs rounded-lg gap-1.5",
  md: "px-4.5 py-2.5 px-4 text-xs sm:text-sm rounded-xl gap-2",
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
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1124]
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
