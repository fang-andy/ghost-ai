"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";

export interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onSidebarToggle: () => void;
}

export function EditorNavbar({
  isSidebarOpen,
  onSidebarToggle,
}: EditorNavbarProps) {
  const SidebarIcon = isSidebarOpen ? PanelLeftClose : PanelLeftOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-surface-border bg-surface/90 backdrop-blur-xl">
      <div className="flex h-full items-center gap-4 px-4 sm:px-6">
        <div className="flex w-40 items-center">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onSidebarToggle}
            aria-label={isSidebarOpen ? "Hide project sidebar" : "Show project sidebar"}
          >
            <SidebarIcon className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex flex-1 items-center justify-center px-4" aria-hidden="true" />

        <div className="flex w-40 items-center justify-end">
          <UserButton />
        </div>
      </div>
    </header>
  );
}
