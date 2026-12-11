import * as React from "react";

/** Loading placeholder bars (pulse, no shimmer; static with reduced motion). Last line is shorter when lines > 1. */
export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
  lines?: number;
  width?: string | number;
  height?: string | number;
}
export function Skeleton(props: SkeletonProps): JSX.Element;
