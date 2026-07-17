"use client";

import type { OS, TimeFormat, Viewport } from "@/types/editor";
import { useEditorStore } from "@/store/editor-store";

import { Input } from "@turbo/ui/input";
import { Label } from "@turbo/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@turbo/ui/select";
import { Separator } from "@turbo/ui/separator";
import { Slider } from "@turbo/ui/slider";
import { Switch } from "@turbo/ui/switch";

export function DeviceSection() {
  const device = useEditorStore((s) => s.device);
  const updateDevice = useEditorStore((s) => s.updateDevice);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <Label className="text-muted-foreground text-xs">OS</Label>
          <Select
            value={device.os}
            onValueChange={(value) => updateDevice({ os: value as OS })}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ios">iOS</SelectItem>
              <SelectItem value="android">Android</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label className="text-muted-foreground text-xs">Theme</Label>
          <Select
            value={device.chatTheme}
            onValueChange={(value) =>
              updateDevice({ chatTheme: value as "light" | "dark" })
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <Label className="text-muted-foreground text-xs">Time</Label>
          <Input
            type="text"
            value={device.systemTime}
            onChange={(e) => updateDevice({ systemTime: e.target.value })}
            placeholder="9:41"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label className="text-muted-foreground text-xs">Format</Label>
          <Select
            value={device.timeFormat}
            onValueChange={(value) =>
              updateDevice({ timeFormat: value as TimeFormat })
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12h">12-hour</SelectItem>
              <SelectItem value="24h">24-hour</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-muted-foreground text-xs">Battery</Label>
          <span className="text-muted-foreground text-xs">
            {device.batteryPercent}%
          </span>
        </div>
        <Slider
          value={[device.batteryPercent]}
          min={0}
          max={100}
          step={1}
          onValueChange={([value]) =>
            updateDevice({ batteryPercent: value ?? device.batteryPercent })
          }
        />
      </div>

      <Separator />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm">Wi-Fi icon</Label>
          <Switch
            checked={device.showWifi}
            onCheckedChange={(checked) => updateDevice({ showWifi: checked })}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm">Cellular icon</Label>
          <Switch
            checked={device.showCellular}
            onCheckedChange={(checked) =>
              updateDevice({ showCellular: checked })
            }
          />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm">Status bar</Label>
          <Switch
            checked={device.showStatusBar}
            onCheckedChange={(checked) =>
              updateDevice({ showStatusBar: checked })
            }
          />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm">Header</Label>
          <Switch
            checked={device.showHeader}
            onCheckedChange={(checked) => updateDevice({ showHeader: checked })}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm">Footer / input bar</Label>
          <Switch
            checked={device.showFooter}
            onCheckedChange={(checked) => updateDevice({ showFooter: checked })}
          />
        </div>
      </div>

      <Separator />

      <div className="flex flex-col gap-1.5">
        <Label className="text-muted-foreground text-xs">Viewport</Label>
        <Select
          value={device.viewport}
          onValueChange={(value) =>
            updateDevice({ viewport: value as Viewport })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="mobile">Mobile</SelectItem>
            <SelectItem value="desktop">Desktop</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
