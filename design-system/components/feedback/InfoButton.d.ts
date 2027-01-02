import * as React from "react";

/** Small info button: the explanation appears on click (native popover). Tap area 44 px, glyph 18 px. */
export interface InfoButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Text or inline elements (<br /> between paragraphs), no block elements. */
  children: React.ReactNode;
  /** Accessible name, translated by the app, e.g. "Mehr Infos zur Teamnummer". */
  label?: string;
}
export function InfoButton(props: InfoButtonProps): JSX.Element;
