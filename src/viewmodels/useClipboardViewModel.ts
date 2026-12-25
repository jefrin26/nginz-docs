import { useState } from "react";

export function useClipboardViewModel() {
  const [copied, setCopied] = useState(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1500);

      return true;
    } catch {
      setCopied(false);
      return false;
    }
  };

  return {
    copied,
    copy,
  };
}