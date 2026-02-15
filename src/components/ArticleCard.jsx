import React from 'react'
import { Link } from 'react-router-dom'

export default function ArticleCard({ article }) {
  return (
    <article className="article-row" data-title={article.title}>
      <Link to={`/article/${article.id}`} className="article-row-media" aria-label={article.title}>
        <img src={article.image} alt={article.title} loading="lazy" />
      </Link>

      <div className="article-row-body">
        <p className="article-row-kicker">{article.category}</p>
        <h3 className="article-row-title">
          <Link to={`/article/${article.id}`}>{article.title}</Link>
        </h3>
        <p className="article-row-excerpt">{article.excerpt}</p>
        <p className="article-row-meta">
          {article.reviewedBy} - {article.readTime} min de leitura - {article.date}
        </p>
      </div>
    </article>
  )
}
