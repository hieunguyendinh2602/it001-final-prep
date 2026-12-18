import { useEffect, useState } from 'react';

export type GlassLevel = 'off' | 'light' | 'medium' | 'strong';
export type AccentTheme = 'blue' | 'indigo' | 'emerald' | 'amber';
export type ReadingFontSize = 'sm' | 'base' | 'lg';

export interface UiSettings {
  glassLevel: GlassLevel;
  accent: AccentTheme;
  fontSize: ReadingFontSize;
  ambientBg: boolean;
  theorySidebarCollapsed: boolean;
  practiceSidebarCollapsed: boolean;
}

const STORAGE_KEY = 'it001_uit_ui_settings_v1';

export const DEFAULT_UI_SETTINGS: UiSettings = {
  glassLevel: 'light',
  accent: 'blue',
  fontSize: 'base',
  ambientBg: true,
  theorySidebarCollapsed: false,
  practiceSidebarCollapsed: false,
};

export function useUiSettings() {
  const [settings, setSettings] = useState<UiSettings>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_UI_SETTINGS;
      const parsed = JSON.parse(raw) as Partial<UiSettings>;
      return {
        glassLevel:
          parsed.glassLevel && ['off', 'light', 'medium', 'strong'].includes(parsed.glassLevel)
            ? parsed.glassLevel
            : DEFAULT_UI_SETTINGS.glassLevel,
        accent:
          parsed.accent && ['blue', 'indigo', 'emerald', 'amber'].includes(parsed.accent)
            ? parsed.accent
            : DEFAULT_UI_SETTINGS.accent,
        fontSize:
          parsed.fontSize && ['sm', 'base', 'lg'].includes(parsed.fontSize)
            ? parsed.fontSize
            : DEFAULT_UI_SETTINGS.fontSize,
        ambientBg:
          typeof parsed.ambientBg === 'boolean' ? parsed.ambientBg : DEFAULT_UI_SETTINGS.ambientBg,
        theorySidebarCollapsed:
          typeof parsed.theorySidebarCollapsed === 'boolean'
            ? parsed.theorySidebarCollapsed
            : false,
        practiceSidebarCollapsed:
          typeof parsed.practiceSidebarCollapsed === 'boolean'
            ? parsed.practiceSidebarCollapsed
            : false,
      };
    } catch {
      return DEFAULT_UI_SETTINGS;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.glass = settings.glassLevel;
    root.dataset.accent = settings.accent;
    root.dataset.fontSize = settings.fontSize;
    root.dataset.ambient = settings.ambientBg ? 'on' : 'off';
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const updateSettings = (patch: Partial<UiSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const resetUiSettings = () => setSettings(DEFAULT_UI_SETTINGS);

  return { settings, updateSettings, resetUiSettings };
}
