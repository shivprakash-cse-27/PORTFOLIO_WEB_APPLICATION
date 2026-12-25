import { TONE_STYLES } from "./tokens";

const IconTile = ({
  icon,
  tone = "indigo",
  size = "md",
  className = "",
}) => {
  const toneCls = TONE_STYLES[tone]?.tile || TONE_STYLES.indigo.tile;
  const sizeCls =
    size === "sm"
      ? "w-8 h-8 rounded-lg"
      : size === "lg"
      ? "w-12 h-12 rounded-xl"
      : "w-10 h-10 rounded-xl";

  return (
    <div
      className={`flex items-center justify-center shrink-0 border ${sizeCls} ${toneCls} ${className}`}
    >
      {icon}
    </div>
  );
};

export default IconTile;
