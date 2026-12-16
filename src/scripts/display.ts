/** Typed access to the display settings that display-settings.js puts on the page before it paints. */
export type SettingName = "text" | "contrast" | "font" | "links" | "motion" | "cursor";

declare global {
  interface Window {
    displaySettings: {
      get: (name: SettingName) => string;
      set: (name: SettingName, value: string) => void;
      reset: () => void;
    };
  }
}

/** True while scripts may move things. Check it when an animation starts, not just when the page loads. */
export const motionOn = (): boolean => document.documentElement.dataset.motion === "on";

/** Runs whenever a setting changes, whether from the menu or the visitor's device. */
export const onDisplayChange = (listener: () => void): void => window.addEventListener("displaychange", listener);
