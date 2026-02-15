import React from 'react'
import { Link, useParams } from 'react-router-dom'
import articles from '../data/articles'

export default function Article() {
  const { id } = useParams()
  const article = articles.find((item) => item.id === id)

  if (!article) {
    return (
      <main className="article-page">
        <div className="container article-shell not-found">
          <h2>Artigo nao encontrado</h2>
          <p>O conteudo solicitado nao existe ou foi removido.</p>
          <Link to="/" className="back-link">Voltar para a home</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="article-page">
      <div className="container article-shell">
        <article className="article-content">
          <p className="article-category">{article.category}</p>
          <h1>{article.title}</h1>
          <p className="article-summary">{article.excerpt}</p>
          <p className="article-byline">
            {article.reviewedBy} - {article.readTime} min de leitura - {article.date}
          </p>

          <img src={article.image} alt={article.title} className="article-cover" />

          <div className="article-text">
            <p>{article.content}</p>
            <p>{article.extra}</p>
          </div>

          <Link to="/" className="back-link">&lt;- Voltar para as noticias</Link>
        </article>
      </div>
    </main>
  )
}
