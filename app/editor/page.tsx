import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { EditorLayout } from "@/components/editor/editor-layout";

export default async function EditorPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <EditorLayout>
      <section className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8">
        <div className="w-full max-w-5xl">
          <div className="rounded-3xl border border-surface-border bg-surface/35 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-copy-muted">
                  Editor workspace
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-copy-primary sm:text-4xl">
                  Floating editor chrome for project workspaces.
                </h1>
                <p className="max-w-xl text-sm leading-6 text-copy-secondary sm:text-base">
                  The top bar and project sidebar now live in the editor
                  layout, so every workspace page keeps the same dark
                  navigation shell.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <div className="min-h-[28rem] rounded-3xl border border-dashed border-subtle-border bg-base/50 p-6">
                <div className="flex h-full items-center justify-center text-center">
                  <div className="max-w-md space-y-3">
                    <div className="text-sm font-medium text-copy-primary">
                      Canvas placeholder
                    </div>
                    <p className="text-sm leading-6 text-copy-muted">
                      The collaborative graph surface will live here once the
                      canvas chapter lands.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </EditorLayout>
  );
}
