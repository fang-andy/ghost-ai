"use client";

import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface ProjectSidebarProps {
  isOpen: boolean;
  onClose?: () => void;
  onNewProject?: () => void;
}

function EmptyProjectsState() {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-subtle-border bg-base/40 px-6 text-center">
      <div className="text-sm font-medium text-copy-primary">
        No projects yet
      </div>
      <p className="max-w-xs text-sm leading-6 text-copy-muted">
        Projects you create or share with collaborators will appear here.
      </p>
    </div>
  );
}

export function ProjectSidebar({
  isOpen,
  onClose,
  onNewProject,
}: ProjectSidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-[20rem] border-r border-surface-border bg-surface/95 shadow-2xl backdrop-blur-xl transition-all duration-300 ease-out",
        isOpen
          ? "translate-x-0 opacity-100"
          : "-translate-x-full opacity-0 pointer-events-none"
      )}
      aria-hidden={!isOpen}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-surface-border px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-copy-primary">
              Projects
            </h2>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close project sidebar"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-hidden px-4 py-4">
          <Tabs defaultValue="my-projects" className="flex h-full flex-col">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="my-projects">My Projects</TabsTrigger>
              <TabsTrigger value="shared">Shared</TabsTrigger>
            </TabsList>

            <ScrollArea className="mt-4 flex-1 pr-2">
              <TabsContent value="my-projects" className="mt-0">
                <EmptyProjectsState />
              </TabsContent>

              <TabsContent value="shared" className="mt-0">
                <EmptyProjectsState />
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </div>

        <div className="border-t border-surface-border p-4">
          <Button
            type="button"
            variant="outline"
            className="w-full justify-start"
            onClick={onNewProject}
          >
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>
    </aside>
  );
}
