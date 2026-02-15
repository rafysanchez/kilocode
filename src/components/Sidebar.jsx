import React, { useState } from 'react'

export default function Sidebar({ articles = [] }) {
  const [subscribed, setSubscribed] = useState(false)

  const trending = articles.slice(0, 4)
  const topics = [...new Set(articles.map((article) => article.category))].slice(0, 6)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubscribed(true)
    event.target.reset()
  }

  return (
    <aside className="sidebar" aria-label="Conteudo complementar">
      <section className="widget trend-widget">
        <h3>Tendencias</h3>
        <ul className="list">
          {trending.map((article) => (
            <li key={article.id}>
              <a href="#">{article.title}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="widget newsletter-widget">
        <h3>Seu resumo de saude</h3>
        <p>Receba atualizacoes semanais com conteudo revisado por especialistas.</p>
        <form id="subscribeForm" onSubmit={handleSubmit}>
          <input type="email" placeholder="seuemail@exemplo.com" required aria-label="Seu e-mail" />
          <button className="btn primary" type="submit">Inscrever</button>
        </form>
        {subscribed && <span className="success-msg">Inscricao confirmada.</span>}
      </section>

      <section className="widget topics-widget">
        <h3>Topicos</h3>
        <div className="topic-pills">
          {topics.map((topic) => (
            <a key={topic} href="#">{topic}</a>
          ))}
        </div>
      </section>
    </aside>
  )
}
