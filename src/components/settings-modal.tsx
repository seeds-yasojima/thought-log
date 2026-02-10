import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  bgColorOptions,
  fontOptions,
  contentWidthOptions,
  type AppSettings,
} from "@/hooks/use-settings";
import { cn } from "@/lib/utils";

interface SettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  settings: AppSettings;
  onUpdateSetting: <K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) => void;
  onReset: () => void;
}

export function SettingsModal({
  open,
  onOpenChange,
  settings,
  onUpdateSetting,
  onReset,
}: SettingsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>設定</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-2">
          {/* Background Color */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">背景色</Label>
            <div className="grid grid-cols-3 gap-2">
              {bgColorOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => onUpdateSetting("bgColor", option.id)}
                  className={cn(
                    "relative flex flex-col items-center gap-1.5 rounded-lg border-2 p-3 transition-all hover:border-foreground/30",
                    settings.bgColor === option.id
                      ? "border-foreground shadow-sm"
                      : "border-border"
                  )}
                >
                  <div
                    className="h-8 w-8 rounded-full border border-border/50 shadow-sm"
                    style={{
                      backgroundColor: option.value || "#ffffff",
                    }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Font Family */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">フォント</Label>
            <div className="space-y-2">
              {fontOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => onUpdateSetting("fontFamily", option.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg border-2 px-4 py-3 transition-all hover:border-foreground/30",
                    settings.fontFamily === option.id
                      ? "border-foreground shadow-sm"
                      : "border-border"
                  )}
                >
                  <span className="text-sm">{option.label}</span>
                  <span
                    className="text-base text-muted-foreground"
                    style={{ fontFamily: option.value }}
                  >
                    {option.preview}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Content Width */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">コンテンツ幅</Label>
            <div className="grid grid-cols-3 gap-2">
              {contentWidthOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => onUpdateSetting("contentWidth", option.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-lg border-2 p-3 transition-all hover:border-foreground/30",
                    settings.contentWidth === option.id
                      ? "border-foreground shadow-sm"
                      : "border-border"
                  )}
                >
                  <div className="w-full flex justify-center">
                    <div
                      className={cn(
                        "h-5 rounded-sm bg-muted-foreground/20",
                        option.id === "narrow" && "w-6",
                        option.id === "medium" && "w-10",
                        option.id === "wide" && "w-full"
                      )}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Reset */}
          <div className="flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="text-muted-foreground gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              デフォルトに戻す
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
