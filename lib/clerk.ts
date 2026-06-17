import type { Appearance } from "@clerk/ui";
import { dark } from "@clerk/ui/themes";

export const clerkAppearance = {
  theme: dark,
  options: {
    logoPlacement: "none",
    socialButtonsPlacement: "top",
    socialButtonsVariant: "blockButton",
  },
  variables: {
    colorBackground: "var(--bg-surface)",
    colorBorder: "var(--border-default)",
    colorForeground: "var(--text-primary)",
    colorInput: "var(--bg-elevated)",
    colorInputForeground: "var(--text-primary)",
    colorMuted: "var(--bg-subtle)",
    colorMutedForeground: "var(--text-muted)",
    colorNeutral: "var(--text-primary)",
    colorPrimary: "var(--accent-primary)",
    colorPrimaryForeground: "var(--bg-base)",
    colorRing: "var(--accent-primary)",
    colorShimmer: "var(--border-subtle)",
    colorSuccess: "var(--state-success)",
    colorWarning: "var(--state-warning)",
    colorDanger: "var(--state-error)",
  },
  elements: {
    rootBox: {
      width: "100%",
    },
    cardBox: {
      width: "100%",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "var(--border-default)",
      borderRadius: "1.6rem",
      backgroundColor: "var(--bg-surface)",
      boxShadow:
        "0 1px 0 rgba(255, 255, 255, 0.02), 0 24px 80px rgba(0, 0, 0, 0.42)",
      overflow: "hidden",
    },
    card: {
      width: "100%",
      borderWidth: "0",
      boxShadow: "none",
      backgroundColor: "var(--bg-surface)",
    },
    headerTitle: {
      fontSize: "1.3rem",
      lineHeight: "1.2",
      fontWeight: 600,
      color: "var(--text-primary)",
      letterSpacing: "-0.03em",
    },
    headerSubtitle: {
      fontSize: "0.95rem",
      lineHeight: "1.5",
      color: "var(--text-muted)",
    },
    socialButtonsRoot: {
      gap: "0.5rem",
    },
    socialButtonsBlockButton: {
      height: "3.25rem",
      borderRadius: "0.75rem",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "var(--border-default)",
      backgroundColor: "var(--bg-base)",
      color: "var(--text-primary)",
    },
    socialButtonsBlockButtonText: {
      fontSize: "0.95rem",
      fontWeight: 500,
    },
    dividerRow: {
      gap: "0.75rem",
    },
    dividerLine: {
      backgroundColor: "var(--border-default)",
    },
    dividerText: {
      color: "var(--text-muted)",
      fontSize: "0.9rem",
    },
    form: {
      gap: "1rem",
    },
    formFieldLabel: {
      color: "var(--text-primary)",
      fontSize: "0.9rem",
      fontWeight: 500,
    },
    formFieldInput: {
      height: "2.75rem",
      borderRadius: "0.75rem",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "var(--border-default)",
      backgroundColor: "var(--bg-elevated)",
      color: "var(--text-primary)",
      boxShadow: "none",
    },
    formButtonPrimary: {
      height: "3rem",
      borderRadius: "0.8rem",
      backgroundColor: "var(--accent-primary)",
      color: "var(--bg-base)",
      fontWeight: 600,
    },
    footer: {
      paddingTop: "0.25rem",
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "var(--border-default)",
      backgroundColor: "var(--bg-surface)",
    },
    footerActionText: {
      color: "var(--text-muted)",
    },
    footerActionLink: {
      color: "var(--accent-primary)",
      fontWeight: 600,
    },
  },
} satisfies Appearance;
