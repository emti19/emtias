import { Fragment } from 'react'
import { Link } from 'react-router'
import Entry from '../components/Entry.jsx'
import Section from '../components/Section.jsx'
import {
  contact,
  education,
  experience,
  links,
  profile,
  projects,
  publications,
  research,
  skills,
} from '../data/site.js'
import { articles, formatDate } from '../data/writing.js'

const asset = (path) => import.meta.env.BASE_URL + path

const linkIcons = {
  document: (
    <>
      <path d="M6 3.75h7l5 5v11.5H6z" />
      <path d="M13 3.75v5h5M9 13h6M9 16h6" />
    </>
  ),
  mail: (
    <>
      <rect x="3.75" y="5.75" width="16.5" height="12.5" rx="1.5" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </>
  ),
  scholar: (
    <>
      <path d="m2.75 9 9.25-5 9.25 5-9.25 5-9.25-5Z" />
      <path d="M6.5 11.5v4c3.5 2.5 7.5 2.5 11 0v-4M21.25 9v5" />
    </>
  ),
  code: (
    <>
      <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14" />
    </>
  ),
  link: (
    <>
      <path d="M10 13.5a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.72 1.72" />
      <path d="M14 10.5a4 4 0 0 0-5.66 0l-3 3A4 4 0 0 0 11 19.16l1.72-1.72" />
    </>
  ),
}

function LinkIcon({ name }) {
  const icon = linkIcons[name]
  if (!icon) throw new Error(`Unknown profile link icon: ${name}`)

  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  )
}

function Hero() {
  return (
    <section className="grid items-center gap-10 py-12 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-14 md:py-20">
      <div className="order-last text-center md:order-first md:text-left">
        <h1 className="text-5xl leading-none tracking-tight sm:text-6xl">{profile.name}</h1>
        <p className="mx-auto mt-6 max-w-[36ch] font-serif text-2xl leading-snug text-pretty md:mx-0">
          {profile.tagline}
        </p>
        <div className="mx-auto mt-6 max-w-[62ch] space-y-3 text-soft md:mx-0">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 md:justify-start">
          <li>
            <a className="link inline-flex items-center gap-2 font-semibold" href={asset(profile.cv)}>
              <LinkIcon name="document" />
              Curriculum vitae (PDF)
            </a>
          </li>
          {links.map((item) => (
            <li key={item.href}>
              <a className="link inline-flex items-center gap-2" href={item.href}>
                <LinkIcon name={item.icon} />
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <img
        src={asset(profile.photo)}
        alt="The University of Alabama in Huntsville"
        width="960"
        height="1200"
        className="mx-auto w-44 md:mx-0 md:w-full"
      />
    </section>
  )
}

function Publication({ title, authors, me, venue, year, doi }) {
  return (
    <article className="mt-6">
      <h4 className="max-w-[60ch] font-serif text-xl leading-snug font-medium">{title}</h4>
      <p className="mt-2">
        {authors.map((author, i) => (
          <Fragment key={author}>
            {i > 0 && ', '}
            {author === me ? <strong className="font-semibold">{author}</strong> : author}
          </Fragment>
        ))}
      </p>
      <p className="max-w-[68ch] text-soft">
        <cite>{venue}</cite>, {year}.
      </p>
      <p className="mt-2">
        <a className="link break-words" href={`https://doi.org/${doi}`}>
          doi.org/{doi}
        </a>
      </p>
    </article>
  )
}

function Project({ name, description, href, linkLabel }) {
  return (
    <li className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[minmax(0,1fr)_auto]">
      <h4 className="font-serif text-xl leading-snug font-medium">{name}</h4>
      <a className="link order-last justify-self-start sm:order-none" href={href}>
        {linkLabel}
        <span className="sr-only">: {name}</span>
      </a>
      <p className="max-w-[60ch] text-soft">{description}</p>
    </li>
  )
}

export default function Home() {
  return (
    <>
      <title>{`${profile.name}, PhD student in computer science`}</title>
      <Hero />

      <Section id="research" title="Research">
        {research.map((item) => (
          <Entry key={item.title} {...item} />
        ))}
        <h3 className="mt-12 text-soft">Publication{publications.length > 1 && 's'}</h3>
        {publications.map((item) => (
          <Publication key={item.doi} {...item} />
        ))}
      </Section>

      <Section id="education" title="Education">
        {education.map((item) => (
          <Entry key={item.title} {...item} />
        ))}
      </Section>

      <Section id="experience" title="Experience">
        {experience.map((item) => (
          <Entry key={item.title} {...item} />
        ))}
      </Section>

      <Section id="projects" title="Projects">
        {projects.map(({ group, items }) => (
          <div key={group} className="mt-12 first:mt-0">
            <h3 className="pb-4 text-lg text-soft">{group}</h3>
            <ul>
              {items.map((item) => (
                <Project key={item.name} {...item} />
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section id="skills" title="Skills">
        <dl className="space-y-4">
          {skills.map((item) => (
            <div key={item.label} className="grid gap-x-8 sm:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className="text-soft">{item.label}</dt>
              <dd className="max-w-[56ch]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="writing" title="Writing">
        {articles.map((article) => (
          <article key={article.slug} lang={article.lang} className="mt-9 first:mt-0">
            <h3 className="text-xl leading-snug">
              <Link className="link" to={`/writing/${article.slug}`}>
                {article.title}
              </Link>
            </h3>
            <p lang="en" className="mt-1 text-[15px] text-soft">
              {formatDate(article.date)}
            </p>
            <p className="mt-2 max-w-[68ch]">{article.summary}</p>
          </article>
        ))}
      </Section>

      <Section id="contact" title="Contact">
        <p className="max-w-[60ch]">
          Email is the best way to reach me about research, teaching or collaboration.
        </p>
        <dl className="mt-6 space-y-2">
          {contact.map((item) => (
            <div key={item.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)]">
              <dt className="text-soft">{item.label}</dt>
              <dd>
                <a className="link" href={item.href}>
                  {item.value}
                </a>
              </dd>
            </div>
          ))}
          <div className="grid grid-cols-[6.5rem_minmax(0,1fr)]">
            <dt className="text-soft">Location</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
      </Section>
    </>
  )
}
