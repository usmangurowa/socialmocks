"use client";

import { useRef, useState } from "react";
import { ImessageMockup } from "@/components/mockups/imessage/imessage-mockup";
import { InstagramMockup } from "@/components/mockups/instagram/instagram-mockup";
import { WhatsappMockup } from "@/components/mockups/whatsapp/whatsapp-mockup";
import { useExport } from "@/hooks/use-export";
import { useEditorStore } from "@/store/editor-store";
import { Download, ZoomIn, ZoomOut } from "lucide-react";

import { Button } from "@turbo/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@turbo/ui/tooltip";

import { PhoneFrame } from "./phone-frame";

const SCALE_STEPS = [0.5, 0.65, 0.75, 0.9, 1, 1.1];

export function PreviewPanel() {
  const platform = useEditorStore((s) => s.platform);
  const chatType = useEditorStore((s) => s.chatType);
  const device = useEditorStore((s) => s.device);
  const participants = useEditorStore((s) => s.participants);
  const messages = useEditorStore((s) => s.messages);

  const [scale, setScale] = useState(0.75);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isExporting, exportPng } = useExport({
    fileNamePrefix: `socialmocks-${platform}`,
  });

  const zoomOut = () =>
    setScale((s) => SCALE_STEPS[Math.max(0, SCALE_STEPS.indexOf(s) - 1)] ?? s);
  const zoomIn = () =>
    setScale(
      (s) =>
        SCALE_STEPS[
          Math.min(SCALE_STEPS.length - 1, SCALE_STEPS.indexOf(s) + 1)
        ] ?? s,
    );

  const mockupProps = { chatType, device, participants, messages };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-1">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={zoomOut}>
                  <ZoomOut className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Zoom out</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <span className="text-muted-foreground w-12 text-center text-sm">
            {Math.round(scale * 100)}%
          </span>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={zoomIn}>
                  <ZoomIn className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Zoom in</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <Button
          onClick={() => exportPng()}
          disabled={isExporting}
          className="gap-2"
        >
          <Download className="size-4" />
          {isExporting ? "Exporting…" : "Export PNG"}
        </Button>
      </div>

      <div
        ref={containerRef}
        className="bg-muted/40 flex flex-1 items-center justify-center overflow-auto p-8"
      >
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "center",
          }}
        >
          {device.viewport === "mobile" ? (
            <PhoneFrame os={device.os}>
              {platform === "whatsapp" && <WhatsappMockup {...mockupProps} />}
              {platform === "imessage" && <ImessageMockup {...mockupProps} />}
              {platform === "instagram" && <InstagramMockup {...mockupProps} />}
            </PhoneFrame>
          ) : (
            <>
              {platform === "whatsapp" && <WhatsappMockup {...mockupProps} />}
              {platform === "imessage" && <ImessageMockup {...mockupProps} />}
              {platform === "instagram" && <InstagramMockup {...mockupProps} />}
            </>
          )}
        </div>
      </div>

      <div className="text-muted-foreground border-t px-4 py-2 text-center text-xs">
        SocialMocks is not affiliated with WhatsApp, iMessage, or Instagram.
      </div>
    </div>
  );
}
