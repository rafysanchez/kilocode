import React from 'react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>&copy; {year} VitaWell. Informacao em saude para decisoes mais seguras.</p>
        <nav className="footer-nav" aria-label="Links do rodape">
          <a href="#">Politica Editorial</a>
          <a href="#">Privacidade</a>
          <a href="#">Termos</a>
        </nav>
      </div>
    </footer>
  )
}
