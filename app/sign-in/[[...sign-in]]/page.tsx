import { SignIn } from "@clerk/nextjs";
import { FileText, Sparkles, UsersRound } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { AuthShell } from "@/components/auth/auth-shell";
import { clerkAppearance } from "@/lib/clerk";

export default async function SignInPage() {
  const { userId } = await auth();

  if (userId) {
    redirect("/editor");
  }

  return (
    <AuthShell
      title="Design systems at the speed of thought."
      description="Describe your architecture in plain English. Ghost AI maps it to a shared canvas your whole team can refine in real time."
      features={[
        {
          icon: Sparkles,
          title: "AI Architecture Generation",
          description:
            "Describe your system, and AI maps it to nodes and edges on a live canvas.",
        },
        {
          icon: UsersRound,
          title: "Real-time Collaboration",
          description:
            "Live cursors, presence indicators, and shared node editing across your team.",
        },
        {
          icon: FileText,
          title: "Instant Spec Generation",
          description:
            "Export a complete Markdown technical spec directly from the canvas graph.",
        },
      ]}
    >
      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/editor"
        forceRedirectUrl="/editor"
        appearance={clerkAppearance}
      />
    </AuthShell>
  );
}
