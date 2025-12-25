"use client";

import React from "react";
import { cn } from "@/lib/utils"; // optional helper

type NeumoVariant = "soft" | "pressed" | "flat";
type NeumoColor = "light" | "dark";

interface NeumoButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  color?: NeumoColor;
  variant?: NeumoVariant;
  radius?: string;
  intensity?: number;
  glow?: boolean;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const PrimaryButton: React.FC<NeumoButtonProps> = ({
  children,
  color = "light",
  variant = "soft",
  radius = "8px",
  intensity = 10,
  glow = false,
  loading = false,
  disabled,
  iconLeft,
  iconRight,
  className,
  style,
  ...props
}) => {
  const isDisabled = disabled || loading;

  const bg = color === "dark" ? "#1f2937" : "var(--primary)";
  const shadowLight = color === "dark" ? "#2b3446" : "#ffffff";
  const shadowDark = color === "dark" ? "#131a26" : "#b8bcc8";

  const boxShadow =
    variant === "pressed"
      ? `inset ${intensity}px ${intensity}px ${intensity *
      2}px ${shadowDark}, inset -${intensity}px -${intensity}px ${intensity *
      2}px ${shadowLight}`
      : `${intensity}px ${intensity}px ${intensity *
      2}px ${shadowDark}, -${intensity}px -${intensity}px ${intensity *
      2}px ${shadowLight}`;

  return (
    <button
      disabled={isDisabled}
      className={cn(
        "relative inline-flex text-primary-foreground items-center gap-2 px-4 py-2 font-medium transition-all active:scale-[0.98] focus:outline-none",
        isDisabled && "opacity-60 cursor-not-allowed",
        glow && "shadow-[0_0_10px_rgba(0,0,0,0.15)]",
        className
      )}
      style={{
        background: bg,
        borderRadius: radius,
        boxShadow,
        ...style,
      }}
      {...props}
    >
      {loading && (
        <span className="size-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
      )}
      {!loading && iconLeft}
      <span>{children}</span>
      {!loading && iconRight}
    </button>
  );
};
