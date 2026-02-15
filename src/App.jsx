import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from './components/Header'
import ArticleCard from './components/ArticleCard'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import articlesData from './data/articles'

export default function App() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [articles] = useState(articlesData)

  const categories = useMemo(() => ['Todos', ...new Set(articles.map((article) => article.category))], [articles])

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return articles.filter((article) => {
      const matchesCategory = activeCategory === 'Todos' || article.category === activeCategory
      const searchableText = `${article.title} ${article.excerpt} ${article.category}`.toLowerCase()
      const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery)

      return matchesCategory && matchesQuery
    })
  }, [articles, activeCategory, query])

  const articleFeed = filtered.length > 0 ? filtered : articles
  const featureArticle = articleFeed[0]

  return (
    <div className="site-shell">
      <Header query={query} onQueryChange={setQuery} />

      <main>
        <section className="container topic-bar" aria-label="Filtros de categoria">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`topic-chip ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </section>

        <section className="container hero-block">
          <div className="hero-copy">
            <p className="eyebrow">Top Story</p>
            <h1>
              <Link to={`/article/${featureArticle.id}`}>{featureArticle.title}</Link>
            </h1>
            <p className="hero-summary">{featureArticle.excerpt}</p>
            <p className="hero-meta">{featureArticle.reviewedBy} - {featureArticle.date}</p>
            <Link to={`/article/${featureArticle.id}`} className="btn primary">Ler reportagem</Link>
          </div>

          <Link to={`/article/${featureArticle.id}`} className="hero-media" aria-label={featureArticle.title}>
            <img src={featureArticle.image} alt={featureArticle.title} />
          </Link>
        </section>

        <section className="container feed-heading">
          <h2>Latest Health News</h2>
          <a href="#">Ver todas</a>
        </section>

        <section className="container content-grid">
          <div className="articles" id="articlesGrid">
            {filtered.length === 0 && (
              <p className="empty-state">Nenhum artigo encontrado com os filtros atuais. Exibindo destaques.</p>
            )}
            <div className="article-list">
              {articleFeed.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>

          <Sidebar articles={articles} />
        </section>
      </main>

      <Footer />
    </div>
  )
}
