// One job, degree or research role.
export default function Entry({ title, place, period, points = [] }) {
  return (
    <article className="mt-9 first:mt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="text-xl leading-snug">{title}</h3>
        <p className="text-[15px] whitespace-nowrap text-soft tabular-nums">{period}</p>
      </div>
      <p className="text-soft">{place}</p>
      {points.map((point) => (
        <p key={point} className="mt-2 max-w-[68ch]">
          {point}
        </p>
      ))}
    </article>
  )
}
