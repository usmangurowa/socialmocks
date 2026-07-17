"use client";

import { useExport } from "@/hooks/use-export";
import { useEditorStore } from "@/store/editor-store";
import { Download, MessageSquareText } from "lucide-react";

import { Button } from "@turbo/ui/button";
import { ThemeToggle } from "@turbo/ui/theme";

export function EditorHeader() {
  const platform = useEditorStore((s) => s.platform);
  const { isExporting, exportPng } = useExport({
    fileNamePrefix: `socialmocks-${platform}`,
  });

  return (
    <header className="flex shrink-0 items-center justify-between border-b px-4 py-3">
      <div className="flex items-center gap-2">
        <MessageSquareText className="text-primary size-5" />
        <span className="text-base font-semibold">SocialMocks</span>
      </div>
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          className="hidden gap-2 md:inline-flex"
          onClick={() => exportPng()}
          disabled={isExporting}
        >
          <Download className="size-4" />
          Export
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
