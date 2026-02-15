# Plano: Preparar Projeto VitaWell para GitHub

## Resumo

Preparar o projeto VitaWell para publicação no GitHub como um repositório público com licença MIT.

## Estado Atual do Projeto

O projeto é uma aplicação React/Vite para um site de informações sobre saúde chamado "VitaWell". Contém:

- **Frontend React**: Componentes em [`src/`](src/) com React Router
- **Arquivos estáticos**: HTML/CSS/JS originais em [`index.html`](index.html), [`css/`](css/), [`js/`](js/)
- **Assets**: Logos em SVG em [`assets/`](assets/)
- **Brandkit**: Documentação de marca em [`brandkit/`](brandkit/)
- **Build tool**: Vite com Sass

## Tarefas a Realizar

### 1. Criar arquivo `.gitignore`

Criar arquivo `.gitignore` na raiz do projeto com padrões para:

```
# Dependencies
node_modules/

# Build output
dist/

# Environment files
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/

# OS files
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Cache
.cache/
*.tsbuildinfo
```

### 2. Criar arquivo `LICENSE`

Criar arquivo `LICENSE` com a licença MIT padrão:

```
MIT License

Copyright (c) 2026 Rafael Sanchez

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### 3. Atualizar `README.md`

Atualizar o README para documentar:

- Descrição do projeto
- Tecnologias utilizadas (React, Vite, Sass, React Router)
- Pré-requisitos (Node.js)
- Instruções de instalação
- Instruções de uso (desenvolvimento e build)
- Estrutura do projeto
- Licença

Estrutura proposta:

````markdown
# VitaWell

Site de demonstração inspirado em sites de informação sobre saúde, construído com React e Vite.

## Tecnologias

- React 18
- Vite 5
- Sass
- React Router DOM

## Pré-requisitos

- Node.js 18+
- npm ou yarn

## Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/vitawell.git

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
│   ├── components/     # Componentes React
│   ├── pages/          # Páginas da aplicação
│   ├── data/           # Dados estáticos (artigos)
│   ├── App.jsx         # Componente principal
│   ├── main.jsx        # Entry point
│   └── index.scss      # Estilos globais
├── assets/             # Logos e imagens
├── brandkit/           # Guia de marca
├── index.html          # HTML estático original
├── css/                # CSS estático original
└── js/                 # JS estático original
```

## Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.
````

### 4. Atualizar `package.json`

Modificar o arquivo [`package.json`](package.json):

- Remover `"private": true`
- Adicionar campo `repository`
- Adicionar campo `author`
- Adicionar campo `license`
- Adicionar campo `keywords` (opcional)

Exemplo:

```json
{
  "name": "vitawell",
  "version": "0.1.0",
  "description": "Site de demonstração inspirado em sites de informação sobre saúde",
  "license": "MIT",
  "author": "Rafael Sanchez",
  "repository": {
    "type": "git",
    "url": "https://github.com/rafaelsanchez/vitawell.git"
  },
  "keywords": ["react", "vite", "health", "demo"],
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.14.1"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "sass": "^1.70.0"
  }
}
```

## Diagrama de Fluxo

```mermaid
flowchart TD
    A[Estado Atual] --> B[Criar .gitignore]
    B --> C[Criar LICENSE MIT]
    C --> D[Atualizar README.md]
    D --> E[Atualizar package.json]
    E --> F[Projeto Pronto para GitHub]
```

## Próximos Passos Após Implementação

1. Inicializar repositório Git: `git init`
2. Adicionar arquivos: `git add .`
3. Commit inicial: `git commit -m "Initial commit"`
4. Criar repositório no GitHub
5. Adicionar remote: `git remote add origin https://github.com/rafaelsanchez/vitawell.git`
6. Push: `git push -u origin main`

## Arquivos a Serem Criados/Modificados

| Arquivo | Ação | Descrição |
|---------|------|-----------|
| `.gitignore` | Criar | Ignorar node_modules, dist, etc. |
| `LICENSE` | Criar | Licença MIT |
| `README.md` | Atualizar | Documentação completa do projeto |
| `package.json` | Atualizar | Metadados do projeto |

## Observações

- O projeto contém tanto a versão React/Vite quanto a versão estática original
- O README deve documentar ambas as versões ou focar na versão React
- O copyright year na licença deve ser ajustado conforme necessário
- O nome do autor e URL do repositório devem ser fornecidos pelo usuário
