import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface AuthFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface AuthShellProps {
  children: ReactNode;
  title: string;
  description: string;
  features: AuthFeature[];
}

export function AuthShell({
  children,
  title,
  description,
  features,
}: AuthShellProps) {
  return (
    <main className="min-h-screen bg-base">
      <div className="grid min-h-screen lg:grid-cols-[1.15fr_0.85fr]">
        <section className="hidden border-r border-border-default bg-base px-6 py-6 lg:flex lg:flex-col">
          <div className="flex h-full max-w-[40rem] flex-col justify-between">
            <div className="space-y-14">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-[0.3rem] bg-brand">
                  <span className="h-2.5 w-2.5 rounded-[0.2rem] bg-base/90" />
                </span>
                <span className="text-sm font-semibold text-copy-primary">
                  Ghost AI
                </span>
              </div>

              <div className="max-w-[34rem] space-y-5 pt-14">
                <h1 className="max-w-[18ch] text-[2.15rem] font-semibold leading-[1.08] tracking-[-0.04em] text-copy-primary xl:text-[2.6rem]">
                  {title}
                </h1>
                <p className="max-w-[42rem] text-base leading-7 text-copy-muted">
                  {description}
                </p>
              </div>

              <ul className="space-y-7">
                {features.map(({ icon: Icon, title: featureTitle, description: featureDescription }) => (
                  <li key={featureTitle} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[0.35rem] border border-border-subtle bg-surface/50 text-brand">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="space-y-1">
                      <h2 className="text-sm font-semibold text-copy-primary">
                        {featureTitle}
                      </h2>
                      <p className="max-w-[34rem] text-sm leading-6 text-copy-muted">
                        {featureDescription}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-copy-faint">
              © 2026 Ghost AI. All rights reserved.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
          <div className="w-full max-w-[25rem] rounded-[1.9rem] border border-border-default bg-surface/90 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="p-4 sm:p-5">
            {children}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
