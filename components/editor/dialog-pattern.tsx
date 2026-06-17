import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface DialogPatternProps {
  title: string;
  description?: string;
  footerActions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function DialogPattern({
  title,
  description,
  footerActions,
  children,
  className,
}: DialogPatternProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-surface-border bg-surface p-6 text-copy-primary shadow-2xl",
        className
      )}
    >
      <div className="space-y-2">
        <h2 className="text-lg font-semibold leading-none tracking-tight">
          {title}
        </h2>

        {description ? (
          <p className="text-sm leading-6 text-copy-secondary">{description}</p>
        ) : null}
      </div>

      {children ? <div className="mt-6">{children}</div> : null}

      {footerActions ? (
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {footerActions}
        </div>
      ) : null}
    </div>
  );
}
