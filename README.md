# VitaWell

Site de demonstração inspirado em sites de informação sobre saúde, construído com React e Vite.

## Tecnologias

- **React 18** - Biblioteca para construção de interfaces
- **Vite 5** - Build tool rápido
- **Sass** - Pré-processador CSS
- **React Router DOM** - Roteamento SPA

## Pré-requisitos

- Node.js 18+
- npm ou yarn

## Instalação

```bash
# Clone o repositório
git clone https://github.com/rafaelsanchez/vitawell.git

# Entre no diretório
cd vitawell

# Instale as dependências
npm install
```

## Uso

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## Estrutura do Projeto

```
vitawell/
├── src/
│   ├── components/     # Componentes React reutilizáveis
│   │   ├── ArticleCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── Sidebar.jsx
│   ├── pages/          # Páginas da aplicação
│   │   └── Article.jsx
│   ├── data/           # Dados estáticos (artigos)
│   │   └── articles.js
│   ├── App.jsx         # Componente principal
│   ├── main.jsx        # Entry point
│   └── index.scss      # Estilos globais
├── assets/             # Logos e imagens SVG
├── brandkit/           # Guia de marca
├── index.html          # HTML estático original
├── css/                # CSS estático original
└── js/                 # JS estático original
```

## Funcionalidades

- **Tema claro/escuro** - Toggle no header para alternar entre temas
- **Busca de artigos** - Filtro em tempo real
- **Navegação SPA** - Roteamento sem recarregar a página
- **Design responsivo** - Adaptável a diferentes tamanhos de tela

## Versão Estática

O projeto também inclui uma versão estática original nos arquivos:
- `index.html` - Página principal
- `css/style.css` - Estilos
- `js/script.js` - Comportamentos

Para usar a versão estática, basta abrir `index.html` no navegador.

## Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.
