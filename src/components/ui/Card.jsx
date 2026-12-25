const Card = ({
  children,
  className = "",
  interactive = false,
  active = false,
  as: Component = "div",
  ...rest
}) => {
  return (
    <Component
      className={`relative rounded-2xl bg-[#11172d]/88 border shadow-[0_8px_24px_rgba(3,6,18,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]
        transition-all duration-200
        ${
          active
            ? "border-indigo-400/55 ring-1 ring-indigo-400/25"
            : "border-white/[0.11]"
        }
        ${
          interactive
            ? "hover:border-indigo-400/45 hover:bg-[#151d38]/92 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            : ""
        }
        ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Card;
