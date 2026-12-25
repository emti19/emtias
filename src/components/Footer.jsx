import { profile } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-5 sm:px-8">
      <p className="border-t border-rule py-8 text-sm text-soft">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
