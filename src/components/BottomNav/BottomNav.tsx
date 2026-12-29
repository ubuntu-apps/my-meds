import { CalendarCheck, Pill, History, Info, Share2 } from 'lucide-react'

export type Tab = 'today' | 'meds' | 'history' | 'about'

const TABS: { id: Tab; label: string; Icon: typeof Pill }[] = [
  { id: 'today', label: 'Today', Icon: CalendarCheck },
  { id: 'meds', label: 'Meds', Icon: Pill },
  { id: 'history', label: 'History', Icon: History },
  { id: 'about', label: 'About', Icon: Info },
]

interface BottomNavProps {
  active: Tab
  onChange: (tab: Tab) => void
  /** Opens the share sheet over the current tab. */
  onShare: () => void
}

export function BottomNav({ active, onChange, onShare }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          className={`bottom-nav__item${active === id ? ' is-active' : ''}`}
          aria-current={active === id ? 'page' : undefined}
          onClick={() => onChange(id)}
        >
          <Icon size={22} strokeWidth={2.2} aria-hidden />
          <span>{label}</span>
        </button>
      ))}
      <button type="button" className="bottom-nav__item" aria-haspopup="dialog" onClick={onShare}>
        <Share2 size={22} strokeWidth={2.2} aria-hidden />
        <span>Share</span>
      </button>
    </nav>
  )
}
