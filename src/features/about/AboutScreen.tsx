import { useState } from 'react'
import { Share2 } from 'lucide-react'
import { Button, ScreenHeader } from '../../components/ui'
import { detectPlatform, INSTALL_GUIDES, isInStandaloneMode } from '../../lib/platform'
import type { InstallGuide } from '../../lib/platform'
import { APP_URL, shareApp } from '../../lib/shareApp'
import type { ShareResult } from '../../lib/shareApp'

const SHARE_NOTES: Record<ShareResult, string> = {
  shared: '',
  cancelled: '',
  copied: 'Copied. Paste it into a message or email.',
  unsupported: `Couldn't share from this browser. The address is ${APP_URL}`,
}

function InstallSteps({ guide }: { guide: InstallGuide }) {
  return (
    <>
      <h3>{guide.title}</h3>
      <ol>
        {guide.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </>
  )
}

export function AboutScreen() {
  const [shareNote, setShareNote] = useState('')
  const installed = isInStandaloneMode()
  const platform = detectPlatform()
  const others = INSTALL_GUIDES.filter((g) => installed || g.platform !== platform)

  const handleShare = async () => {
    setShareNote('')
    setShareNote(SHARE_NOTES[await shareApp()])
  }

  return (
    <section className="screen about">
      <ScreenHeader title="About" />
      <p>
        My Meds keeps your medications in one place. See today's doses, mark each one taken or skipped, and look back
        at your history. It's free, with no ads and no account.
      </p>

      <div className="about__card">
        <h2>Share My Meds</h2>
        <p>Send a friend the link and how to install it. Your medications are never included.</p>
        <Button variant="primary" onClick={() => void handleShare()}>
          <Share2 size={18} aria-hidden /> Share the app
        </Button>
        <p className="about__note" role="status">
          {shareNote}
        </p>
      </div>

      <div className="about__card">
        <h2>Good to know</h2>
        <ul>
          <li>
            <strong>Reminders need the app open.</strong> If it's closed or your phone is asleep, a reminder can be
            missed. Don't rely on it as your only alarm.
          </li>
          <li>
            <strong>Your list stays on this device.</strong> Nothing is sent anywhere, and there's no backup. Clearing
            your browser's data or losing the device loses your list and history.
          </li>
          <li>
            <strong>It's a record, not medical advice.</strong> Ask your doctor or pharmacist about your medications.
          </li>
        </ul>
      </div>

      <div className="about__card">
        <h2>Install</h2>
        {installed ? (
          <p>You're using the installed app.</p>
        ) : (
          INSTALL_GUIDES.filter((g) => g.platform === platform).map((g) => <InstallSteps key={g.platform} guide={g} />)
        )}
        <details>
          <summary>{installed ? 'How to install' : 'Other devices'}</summary>
          {others.map((g) => (
            <InstallSteps key={g.platform} guide={g} />
          ))}
        </details>
      </div>
    </section>
  )
}
