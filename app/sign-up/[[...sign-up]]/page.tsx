import { SignUp } from "@clerk/nextjs";
import { FileText, Sparkles, UsersRound } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { AuthShell } from "@/components/auth/auth-shell";
import { clerkAppearance } from "@/lib/clerk";

export default async function SignUpPage() {
  const { userId } = await auth();

  if (userId) {
    redirect("/editor");
  }

  return (
    <AuthShell
      title="Start shaping Ghost AI."
      description="Create an account to open projects, invite collaborators, and turn system ideas into a working canvas."
      features={[
        {
          icon: Sparkles,
          title: "Project-first workflows",
          description:
            "Create new projects and keep ownership clear from the first sketch.",
        },
        {
          icon: UsersRound,
          title: "Shared team rooms",
          description:
            "Invite collaborators and keep architecture decisions visible in one place.",
        },
        {
          icon: FileText,
          title: "Specs from the graph",
          description:
            "Turn the final canvas into a persistent Markdown technical spec.",
        },
      ]}
    >
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/editor"
        forceRedirectUrl="/editor"
        appearance={clerkAppearance}
      />
    </AuthShell>
  );
}
