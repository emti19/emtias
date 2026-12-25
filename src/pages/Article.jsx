import Markdown from 'react-markdown'
import { Link, useParams } from 'react-router'
import { articles, formatDate } from '../data/writing.js'
import { profile } from '../data/site.js'
import NotFound from './NotFound.jsx'

const components = {
  // Images in public/images are written as images/name.png in the markdown
  img: ({ src, alt }) => <img src={import.meta.env.BASE_URL + src} alt={alt} />,
  h2: ({ children }) => (
    <h2 id={String(children).toLowerCase().replace(/[^a-z0-9]+/g, '-')}>{children}</h2>
  ),
}

export default function Article() {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)
  if (!article) return <NotFound />

  return (
    <article lang={article.lang} className="mx-auto max-w-[42rem] py-12 md:py-16">
      <title>{`${article.title} | ${profile.name}`}</title>
      <p lang="en">
        <Link className="link" to="/#writing">
          All writing
        </Link>
      </p>
      <h1 className="mt-8 text-4xl leading-[1.15]">{article.title}</h1>
      <p lang="en" className="mt-4 mb-10 text-soft">
        {formatDate(article.date)}
      </p>
      <div className="article-body">
        <Markdown components={components}>{article.body}</Markdown>
      </div>
    </article>
  )
}
