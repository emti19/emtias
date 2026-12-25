import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="py-24">
      <title>Page not found</title>
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-4">
        This address doesn’t match any page. Start again from the{' '}
        <Link className="link" to="/">
          home page
        </Link>
        .
      </p>
    </section>
  )
}
