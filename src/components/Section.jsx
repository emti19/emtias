// A ruled section: title in the left margin, content on the right.
export default function Section({ id, title, children }) {
  return (
    <section
      id={id}
      className="grid gap-x-10 gap-y-7 border-t border-rule py-12 md:grid-cols-[11rem_minmax(0,1fr)] md:py-16"
    >
      <h2 className="text-2xl leading-tight">{title}</h2>
      <div>{children}</div>
    </section>
  )
}
