import React from 'react'
import { Link } from 'react-router-dom'

export default function Header({ query, onQueryChange }) {
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <p>Saude baseada em evidencias, revisada por especialistas.</p>
          <nav className="utility-nav" aria-label="Links rapidos">
            <a href="#">Newsletters</a>
            <a href="#">Sobre</a>
            <a href="#">Contato</a>
          </nav>
        </div>
      </div>

      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Pagina inicial VitaWell">
          <img src="/assets/logo-dark.svg" alt="VitaWell" className="logo" />
          <span className="brand-name">VitaWell</span>
        </Link>

        <nav className="main-nav" aria-label="Categorias principais">
          <a href="#">Nutrition</a>
          <a href="#">Sleep</a>
          <a href="#">Fitness</a>
          <a href="#">Mental Health</a>
          <a href="#">Conditions</a>
        </nav>

        <div className="header-actions">
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            className="search"
            type="search"
            placeholder="Search health topics"
            aria-label="Buscar artigos"
          />
          <button className="btn header-btn" type="button">Assine</button>
        </div>
      </div>
    </header>
  )
}
