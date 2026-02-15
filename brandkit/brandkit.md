# Brandkit — VitaWell

Este documento descreve as diretrizes básicas de marca e os tokens reutilizáveis para o site de exemplo "VitaWell" (projeto de demonstração).

## Paleta de cores

- Primária: --primary: #0AA3A3 (teal)
- Primária escura: --primary-600: #048B8B
- Accent/CTA: --accent: #1F8DD6
- Superfície: --surface: #F7F9FB
- Fundo: --bg: #FFFFFF
- Texto: --text: #0F1720
- Texto secundário: --muted: #6B7280

Use as variáveis CSS no :root para manter consistência. Exemplo:

```css
:root{ --primary:#0AA3A3; --accent:#1F8DD6; --bg:#fff }
```

## Tipografia

- Títulos: Merriweather (serif) — bom para títulos e contraste legível.
- Corpo: Inter (sans-serif) — legível em UI.

Google Fonts usados:

`https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Merriweather:wght@400;700&display=swap`

## Logo

- Arquivo: `assets/logo.svg`
- Versões: colorida (padrão), monocromática (para fundos escuros e claros) e uma versão só-ícone pequena.
- Margens: deixar espaço livre igual à altura do ícone ao redor do logo.

Arquivos gerados neste projeto:

- `assets/logo.svg` — logo principal (colorido)
- `assets/logo-dark.svg` — versão para fundos escuros
- `assets/logo-icon.svg` — ícone quadrado (uso em favicons, avatars)

Para gerar PNGs a partir dos SVGs recomendamos usar uma ferramenta como `rsvg-convert`, `inkscape` ou um serviço de exportação. Exemplo com Inkscape:

```bash
inkscape assets/logo-icon.svg --export-type=png --export-filename=assets/logo-icon.png --export-width=128 --export-height=128
```

## Componentes e estilos

- Botão primário: background `--primary`, color `#fff`, border-radius 10px.
- Botão ghost: fundo transparente, borda leve.
- Cartões: background `--surface`, border-radius 10px, box-shadow leve.

## Tokens CSS úteis

```css
:root{
  --bg: #ffffff;
  --surface: #f7f9fb;
  --text: #0f1720;
  --muted: #6b7280;
  --primary: #0aa3a3;
  --accent: #1f8dd6;
  --radius: 10px;
}
```

## Paleta de cores (hex)

- #0AA3A3 — Primária
- #048B8B — Primária escura
- #1F8DD6 — Accent
- #F7F9FB — Superfície
- #0F1720 — Texto
- #6B7280 — Muted

## Exemplos de uso

- Links: usar `--accent` ou `--primary` em hover/estado ativo.
- Destaque de artigos: utilizar imagem + cartão leve com sombra.

## Exportáveis

- `assets/logo.svg` — SVG vetorial para uso web.
- Tokens CSS no `css/style.css` para rápido copy/paste.

---
Observação: este brandkit é um ponto de partida. Para produção, gere variações de logo, arquivos em PNG/SVG/ICO e um ficheiro de identidade mais completo (ex.: `brandkit.zip` com assets e guidelines de uso).
