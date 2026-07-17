"use client";

import { ConfigPanel } from "@/components/editor/config-panel";
import { EditorHeader } from "@/components/editor/editor-header";
import { PreviewPanel } from "@/components/editor/preview-panel";
import { useHydration } from "@/hooks/use-hydration";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@turbo/ui/tabs";

export default function EditorPage() {
  const hydrated = useHydration();

  if (!hydrated) {
    return (
      <div className="text-muted-foreground flex h-dvh items-center justify-center text-sm">
        Loading editor…
      </div>
    );
  }

  return (
    <div className="flex h-dvh flex-col">
      <EditorHeader />

      {/* Desktop layout: side-by-side panels */}
      <div className="hidden flex-1 overflow-hidden md:grid md:grid-cols-[420px_1fr]">
        <div className="overflow-hidden border-r">
          <ConfigPanel />
        </div>
        <div className="overflow-hidden">
          <PreviewPanel />
        </div>
      </div>

      {/* Mobile layout: tabbed panels */}
      <div className="flex flex-1 flex-col overflow-hidden md:hidden">
        <Tabs
          defaultValue="editor"
          className="flex flex-1 flex-col overflow-hidden"
        >
          <TabsList className="mx-4 mt-2 grid grid-cols-2">
            <TabsTrigger value="editor">Editor</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
          <TabsContent value="editor" className="flex-1 overflow-hidden">
            <ConfigPanel />
          </TabsContent>
          <TabsContent value="preview" className="flex-1 overflow-hidden">
            <PreviewPanel />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
