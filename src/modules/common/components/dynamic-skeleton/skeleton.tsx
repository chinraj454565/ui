"use client";

import React from "react";
import clsx from "clsx";

interface SkeletonProps {
  /** Height in pixels */
  height?: number;
  /** Width in pixels */
  width?: number | string;
  /** Border radius preset or custom px value */
  radius?: "none" | "sm" | "md" | "lg" | "xl" | number;
  /** Additional classNames */
  className?: string;
}

/**
 * Reusable skeleton loader component.
 * Example:
 * <Skeleton height={16} width={80} radius="sm" />
 */
export default function Skeleton({
  height = 16,
  width = "100%",
  radius = "md",
  className,
}: SkeletonProps) {
  const radiusClass = clsx({
    "rounded-none": radius === "none",
    "rounded-sm": radius === "sm",
    "rounded-md": radius === "md",
    "rounded-lg": radius === "lg",
    "rounded-xl": radius === "xl",
  });

  const inlineStyle: React.CSSProperties = {
    height,
    width,
    borderRadius: typeof radius === "number" ? radius : undefined,
  };

  return (
    <div
      className={clsx(
        "bg-gray-200 animate-pulse",
        radiusClass,
        className
      )}
      style={inlineStyle}
    />
  );
}
