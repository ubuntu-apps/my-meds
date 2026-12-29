export type Platform = 'ios' | 'android' | 'desktop'

export function detectPlatform(): Platform {
  const ua = navigator.userAgent
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios'
  if (/android/i.test(ua)) return 'android'
  return 'desktop'
}

/** Running as the installed app, not in a browser tab. */
export function isInStandaloneMode(): boolean {
  const iosNavigator = navigator as Navigator & { standalone?: boolean }
  return window.matchMedia('(display-mode: standalone)').matches || Boolean(iosNavigator.standalone)
}

export interface InstallGuide {
  platform: Platform
  title: string
  steps: string[]
}

export const INSTALL_GUIDES: InstallGuide[] = [
  {
    platform: 'ios',
    title: 'iPhone or iPad',
    steps: [
      'Open My Meds in Safari.',
      'Tap ••• next to the address bar, then Share. On older versions, tap the Share button: a square with an arrow pointing up.',
      'Tap Add to Home Screen, then Add.',
    ],
  },
  {
    platform: 'android',
    title: 'Android',
    steps: ['Open My Meds in Chrome.', 'Tap the menu (⋮), then Install app or Add to Home screen.', 'Tap Install.'],
  },
  {
    platform: 'desktop',
    title: 'Computer',
    steps: ['Open My Meds in Chrome or Edge.', 'Click the install icon in the address bar.', 'Open My Meds from your apps list.'],
  },
]
