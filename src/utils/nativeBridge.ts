import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';

export function isNativeMobile(): boolean {
  return Capacitor.isNativePlatform();
}

export function getPlatform(): 'ios' | 'android' | 'web' {
  const p = Capacitor.getPlatform();
  if (p === 'ios' || p === 'android') return p;
  return 'web';
}

export async function initNativeShell(): Promise<void> {
  if (!isNativeMobile()) return;
  try {
    await StatusBar.setStyle({ style: Style.Light });
    if (getPlatform() === 'android') {
      await StatusBar.setBackgroundColor({ color: '#FAF7F2' });
    }
  } catch {
    // Ignore on unsupported devices
  }
}

export function triggerHaptic(
  kind: 'light' | 'medium' | 'success' | 'warning' | 'error' = 'light'
): void {
  if (isNativeMobile()) {
    if (kind === 'success') {
      Haptics.notification({ type: NotificationType.Success }).catch(() => {});
    } else if (kind === 'warning') {
      Haptics.notification({ type: NotificationType.Warning }).catch(() => {});
    } else if (kind === 'error') {
      Haptics.notification({ type: NotificationType.Error }).catch(() => {});
    } else if (kind === 'medium') {
      Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
    } else {
      Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
    }
    return;
  }

  // Fallback subtle vibration on Android mobile browsers
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      if (kind === 'success') navigator.vibrate(15);
      else if (kind === 'error') navigator.vibrate([25, 40, 25]);
      else if (kind === 'medium') navigator.vibrate(12);
      else navigator.vibrate(8);
    } catch {
      // Ignore browser blocks
    }
  }
}
