"use client";

import { Skeleton } from "@mantine/core";
import { FC } from "react";

interface SectionHeadingProps {
  title: string;
  className?: string;
  loading?: boolean;
}

const SectionHeading: FC<SectionHeadingProps> = ({
  title,
  className,
  loading,
}) => {
  if (loading) {
    return (
      <Skeleton variant="text" width={128} height={32} className={className} />
    );
  }
  return (
    <h2 className={`text:xl md:text-2xl font-semibold ${className}`}>
      {title}
    </h2>
  );
};

export default SectionHeading;
