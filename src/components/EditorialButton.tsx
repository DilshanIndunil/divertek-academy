"use client";

import React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "ghost" | "light" | "glass";

interface EditorialButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  size?: "md" | "sm";
  pill?: boolean;
  fullWidth?: boolean;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function EditorialButton({
  children,
  variant = "primary",
  href,
  external = false,
  onClick,
  type = "button",
  size = "md",
  pill = false,
  fullWidth = false,
  className = "",
  disabled = false,
  ariaLabel,
}: EditorialButtonProps) {
  const classes = [
    "btn-editorial",
    `btn-editorial--${variant}`,
    size === "sm" ? "btn-editorial--sm" : "",
    pill ? "btn-editorial--pill" : "",
    fullWidth ? "w-full" : "",
    disabled ? "opacity-50 pointer-events-none" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <span className="btn-roll-viewport">
      <span className="btn-roll-track">
        <span className="btn-roll-label">{children}</span>
        <span className="btn-roll-label" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );

  if (href) {
    const isExternal =
      external ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={ariaLabel}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}

export function EditorialLink({
  href,
  children,
  className = "",
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  const isExternal = href.startsWith("http");
  const cls = `link-editorial ${light ? "link-editorial--light" : ""} ${className}`;

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        <span>{children}</span>
        <span className="link-arrow" aria-hidden="true">
          →
        </span>
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      <span>{children}</span>
      <span className="link-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
