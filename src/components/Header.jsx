import { Link } from 'react-router'
import { profile } from '../data/site.js'
import ThemeToggle from './ThemeToggle.jsx'

const nav = [
  { label: 'Research', to: '/#research' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Writing', to: '/#writing' },
  { label: 'Contact', to: '/#contact' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-5 sm:px-8">
        <Link to="/" className="py-3 font-serif text-lg font-medium">
          {profile.name}
        </Link>
        <div className="order-last -mx-5 w-[calc(100%+2.5rem)] overflow-x-auto px-5 sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:px-0">
          <nav aria-label="Main" className="flex justify-between gap-3 text-sm sm:gap-6 sm:text-[15px]">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="py-3 text-soft hover:text-ink">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
