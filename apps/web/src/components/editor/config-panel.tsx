"use client";

import { useEditorStore } from "@/store/editor-store";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@turbo/ui/accordion";
import { Button } from "@turbo/ui/button";

import { AppSection } from "./sections/app-section";
import { DeviceSection } from "./sections/device-section";
import { MessagesSection } from "./sections/messages-section";
import { PeopleSection } from "./sections/people-section";

export function ConfigPanel() {
  const reset = useEditorStore((s) => s.reset);
  const loadExample = useEditorStore((s) => s.loadExample);
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={undo}>
            Undo
          </Button>
          <Button variant="outline" size="sm" onClick={redo}>
            Redo
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={loadExample}>
            Load example
          </Button>
          <Button variant="ghost" size="sm" onClick={reset}>
            Reset
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2">
        <Accordion
          type="multiple"
          defaultValue={["app", "device", "people", "messages"]}
          className="w-full"
        >
          <AccordionItem value="app">
            <AccordionTrigger>App</AccordionTrigger>
            <AccordionContent>
              <AppSection />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="device">
            <AccordionTrigger>Device</AccordionTrigger>
            <AccordionContent>
              <DeviceSection />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="people">
            <AccordionTrigger>People</AccordionTrigger>
            <AccordionContent>
              <PeopleSection />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="messages">
            <AccordionTrigger>Messages</AccordionTrigger>
            <AccordionContent>
              <MessagesSection />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
