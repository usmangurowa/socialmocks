"use client";

import { useCallback, useState } from "react";
import { toPng } from "html-to-image";
import { toast } from "sonner";

interface UseExportOptions {
  /** CSS selector or ref target used to locate the export node. */
  selector?: string;
  fileNamePrefix?: string;
}

interface UseExportResult {
  isExporting: boolean;
  exportPng: (targetElement?: HTMLElement | null) => Promise<void>;
  copyToClipboard: (targetElement?: HTMLElement | null) => Promise<void>;
}

const WATERMARK_TEXT = "SocialMocks";

async function renderWatermarkedPng(node: HTMLElement): Promise<string> {
  const dataUrl = await toPng(node, {
    pixelRatio: 2,
    cacheBust: true,
  });

  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Failed to load rendered image"));
    img.src = dataUrl;
  });

  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return dataUrl;

  ctx.drawImage(img, 0, 0);

  const fontSize = Math.max(12, Math.round(img.width * 0.032));
  ctx.font = `600 ${fontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";

  const padding = fontSize * 0.8;
  const x = img.width - padding;
  const y = img.height - padding;

  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillText(WATERMARK_TEXT, x + 1, y + 1);
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillText(WATERMARK_TEXT, x, y);

  return canvas.toDataURL("image/png");
}

function resolveTarget(
  explicitTarget?: HTMLElement | null,
  selector = "[data-mockup-target]",
): HTMLElement | null {
  if (explicitTarget) return explicitTarget;
  return document.querySelector<HTMLElement>(selector);
}

export function useExport(options: UseExportOptions = {}): UseExportResult {
  const [isExporting, setIsExporting] = useState(false);
  const { selector, fileNamePrefix = "socialmocks" } = options;

  const exportPng = useCallback(
    async (targetElement?: HTMLElement | null) => {
      const node = resolveTarget(targetElement, selector);
      if (!node) {
        toast.error("Nothing to export - preview not found.");
        return;
      }

      setIsExporting(true);
      try {
        const dataUrl = await renderWatermarkedPng(node);
        const link = document.createElement("a");
        const timestamp = Date.now();
        link.download = `${fileNamePrefix}-${timestamp}.png`;
        link.href = dataUrl;
        link.click();
        toast.success("Mockup exported as PNG");
      } catch (error) {
        console.error("Export failed", error);
        toast.error("Failed to export mockup. Please try again.");
      } finally {
        setIsExporting(false);
      }
    },
    [selector, fileNamePrefix],
  );

  const copyToClipboard = useCallback(
    async (targetElement?: HTMLElement | null) => {
      const node = resolveTarget(targetElement, selector);
      if (!node) {
        toast.error("Nothing to copy - preview not found.");
        return;
      }

      if (
        typeof navigator === "undefined" ||
        typeof ClipboardItem === "undefined"
      ) {
        toast.error("Clipboard copy isn't supported in this browser.");
        return;
      }

      setIsExporting(true);
      try {
        const dataUrl = await renderWatermarkedPng(node);
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob }),
        ]);
        toast.success("Copied mockup to clipboard");
      } catch (error) {
        console.error("Copy to clipboard failed", error);
        toast.error("Failed to copy mockup to clipboard.");
      } finally {
        setIsExporting(false);
      }
    },
    [selector],
  );

  return { isExporting, exportPng, copyToClipboard };
}
