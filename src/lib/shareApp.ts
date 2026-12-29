/** The app's own address, so a shared link is right whichever copy it is sent from. */
export const APP_URL = 'https://my-meds.appfront.cc/'

export type ShareVariant = 'text' | 'full'

/** Only about the app: nothing the person has entered is ever included. */
const SHARE_TEXT: Record<ShareVariant, string> = {
  text: `My Meds is a free app for keeping track of your medications. No account needed: ${APP_URL}`,
  full: [
    'My Meds is a free app for keeping track of your medications and which doses you have taken. No account, and your list stays on your device.',
    '',
    `Open or install: ${APP_URL}`,
    '',
    'iPhone/iPad: open in Safari, tap ••• (or Share), then Add to Home Screen',
    'Android: open in Chrome, tap the menu, then Install app',
  ].join('\n'),
}

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'unsupported'

/** Opens the device's share menu; where there is none, copies the message instead. */
export async function shareApp(variant: ShareVariant): Promise<ShareResult> {
  const text = SHARE_TEXT[variant]
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: 'My Meds', text })
      return 'shared'
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'cancelled'
      // Any other failure: fall through to copying.
    }
  }
  try {
    await navigator.clipboard.writeText(text)
    return 'copied'
  } catch {
    return 'unsupported'
  }
}
