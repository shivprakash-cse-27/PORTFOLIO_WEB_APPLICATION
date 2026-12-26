import { forwardRef, useEffect, useRef, useState } from "react";
import soundManager, { SOUND_EVENTS } from "../../audio/SoundManager";

const VARIANT_CLASSES = {
  primary:
    "bg-gradient-to-r from-[#6366F1] via-[#7C3AED] to-[#6D28D9] text-white border border-white/20 shadow-[0_6px_20px_rgba(99,102,241,0.3),inset_0_1px_0_rgba(255,255,255,0.28)] hover:shadow-[0_10px_24px_rgba(99,102,241,0.38),inset_0_1px_0_rgba(255,255,255,0.36)]",
  coral:
    "bg-gradient-to-r from-[#FF7E6B] to-[#E11D48] text-white border border-white/20 shadow-[0_6px_20px_rgba(244,63,94,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] hover:shadow-[0_10px_24px_rgba(244,63,94,0.36),inset_0_1px_0_rgba(255,255,255,0.36)]",
  secondary:
    "bg-[var(--mac-surface-subtle)] hover:bg-[var(--mac-surface-hover)] text-[var(--mac-text-primary)] border border-[var(--mac-card-border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.32)]",
  ghost:
    "bg-transparent hover:bg-[var(--mac-surface-subtle)] text-[var(--mac-text-secondary)] hover:text-[var(--mac-text-primary)] border border-transparent hover:border-[var(--mac-card-border)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]",
};

const SIZE_CLASSES = {
  sm: "px-3.5 py-2 text-xs rounded-lg gap-1.5",
  md: "px-4 py-2.5 text-xs sm:text-sm rounded-xl gap-2",
  lg: "px-5 py-3 text-sm rounded-xl gap-2",
};

const Button = forwardRef(function Button(
  /* eslint-disable react/prop-types */
  {
    variant = "primary",
    size = "md",
    href,
    download,
    target,
    rel,
    type = "button",
    disabled = false,
    soundEvent = SOUND_EVENTS.BUTTON_CLICK,
    disableSound = false,
    onClick,
    className = "",
    children,
    ...rest
  },
  /* eslint-enable react/prop-types */
  ref
) {
  const [pressFlash, setPressFlash] = useState(false);
  const flashTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) {
        clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  const isDisabled = Boolean(disabled);

  const handleClick = (event) => {
    if (isDisabled) {
      event.preventDefault();
      return;
    }

    if (!disableSound && soundEvent) {
      soundManager.play(soundEvent);
    }

    if (flashTimerRef.current) {
      clearTimeout(flashTimerRef.current);
    }
    setPressFlash(true);
    flashTimerRef.current = setTimeout(() => {
      setPressFlash(false);
      flashTimerRef.current = null;
    }, 150);

    onClick?.(event);
  };

  const interactionClasses = isDisabled
    ? "opacity-60 cursor-not-allowed"
    : "cursor-pointer hover:brightness-110 hover:-translate-y-[1px] active:scale-[0.965] active:translate-y-0 active:ring-2 active:ring-white/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

  const flashClasses =
    !isDisabled && pressFlash ? "ring-2 ring-indigo-400/35 brightness-105" : "";

  const baseClasses = `inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mac-window-bg)]
    ${interactionClasses}
    ${flashClasses}
    ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary}
    ${SIZE_CLASSES[size] || SIZE_CLASSES.md}
    ${className}`;

  if (href) {
    return (
      <a
        ref={ref}
        href={isDisabled ? undefined : href}
        download={download}
        target={target}
        rel={rel || (target === "_blank" ? "noopener noreferrer" : undefined)}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : rest.tabIndex}
        onClick={handleClick}
        className={baseClasses}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      onClick={handleClick}
      className={baseClasses}
      {...rest}
    >
      {children}
    </button>
  );
});

export default Button;
