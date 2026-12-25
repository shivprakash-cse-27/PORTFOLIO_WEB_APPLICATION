const Card = ({
  children,
  className = "",
  interactive = false,
  active = false,
  as: Component = "div",
  style,
  ...rest
}) => {
  return (
    <Component
      className={`relative rounded-2xl border mac-card-surface transition-all duration-200
        ${active ? "ring-2 ring-indigo-400/50 border-indigo-400/60" : ""}
        ${
          interactive
            ? "mac-card-interactive hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            : ""
        }
        ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Card;
