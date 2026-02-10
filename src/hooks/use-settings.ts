import { useState, useEffect, useCallback } from "react";

export interface AppSettings {
  bgColor: string;
  fontFamily: string;
  contentWidth: string;
}

const STORAGE_KEY = "thought-log-settings";

const defaultSettings: AppSettings = {
  bgColor: "default",
  fontFamily: "system",
  contentWidth: "medium",
};

export const bgColorOptions = [
  { id: "default", label: "デフォルト", value: "" },
  { id: "warm", label: "ウォーム", value: "#faf8f5" },
  { id: "cool", label: "クール", value: "#f5f7fa" },
  { id: "green", label: "グリーン", value: "#f4f8f4" },
  { id: "rose", label: "ローズ", value: "#faf5f6" },
  { id: "sand", label: "サンド", value: "#f8f6f0" },
] as const;

export const fontOptions = [
  {
    id: "system",
    label: "システム",
    value:
      'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    preview: "Aa あア",
  },
  {
    id: "serif",
    label: "明朝体",
    value:
      'ui-serif, "Hiragino Mincho ProN", "Yu Mincho", "MS PMincho", Georgia, serif',
    preview: "Aa あア",
  },
  {
    id: "rounded",
    label: "丸ゴシック",
    value:
      '"Hiragino Maru Gothic ProN", "Kosugi Maru", ui-sans-serif, sans-serif',
    preview: "Aa あア",
  },
  {
    id: "mono",
    label: "等幅",
    value:
      'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
    preview: "Aa あア",
  },
] as const;

export const contentWidthOptions = [
  { id: "narrow", label: "狭い", className: "max-w-xl mx-auto px-6" },
  { id: "medium", label: "標準", className: "max-w-3xl mx-auto px-8" },
  { id: "wide", label: "広い", className: "max-w-6xl mx-auto px-8 md:px-16 lg:px-24" },
] as const;

function loadSettings(): AppSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...defaultSettings, ...JSON.parse(stored) };
    }
  } catch {
    // ignore
  }
  return defaultSettings;
}

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  // Apply settings to document
  useEffect(() => {
    const root = document.documentElement;

    // Background color
    const bgOption = bgColorOptions.find((o) => o.id === settings.bgColor);
    if (bgOption && bgOption.value) {
      root.style.setProperty("--background", bgOption.value);
    } else {
      root.style.removeProperty("--background");
    }

    // Font family
    const fontOption = fontOptions.find((o) => o.id === settings.fontFamily);
    if (fontOption) {
      root.style.setProperty("--app-font", fontOption.value);
      document.body.style.fontFamily = fontOption.value;
    } else {
      root.style.removeProperty("--app-font");
      document.body.style.fontFamily = "";
    }
  }, [settings]);

  const updateSetting = useCallback(
    <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
  }, []);

  return {
    settings,
    updateSetting,
    resetSettings,
  };
}
