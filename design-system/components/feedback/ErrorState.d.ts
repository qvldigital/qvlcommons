import * as React from "react";

/** Body for error and not-found pages (404, 500, no access). Texts via props, so every language fits; buttons wrap. */
export interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Small label above the title, e.g. "404". */
  code?: string;
  title: string;
  description?: string;
  /** Main action, e.g. "Zur Startseite" or "Nochmal versuchen". */
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
}
export function ErrorState(props: ErrorStateProps): JSX.Element;
