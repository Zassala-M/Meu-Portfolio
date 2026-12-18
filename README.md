# Portfólio — Zassala Mário

Site estático (HTML/CSS/JS puro) em `index.html` + `style.css` + `script.js`.
Abre o `index.html` no browser ou publica a pasta inteira (GitHub Pages, Netlify, etc.).

## Estrutura de imagens

```
assets/img/
  profile/zassala-mario.webp        foto do hero
  projects/                         screenshots 16:9 dos projetos
    jf-nitida.webp
    fc-amantes-da-paz.webp
    angotalent.webp
    hospital-akatsuki.webp
    sg-consultas.webp
    diagnostico-hardware.webp
  gallery/                          fotos de bastidores (42, cerimónias, equipa…)
  og/capa-partilha.jpg              imagem 1200×630 para partilhas (LinkedIn/WhatsApp)
```

Os PNG originais ficaram na raiz da pasta como cópia de segurança;
o site usa apenas as versões `.webp` otimizadas em `assets/`
(podes apagar/mover os originais na raiz antes de publicar).

## Espaços para novas imagens (placeholders)

- **Projetos sem screenshot** (Estilo e Charme, Site de Vendas): no `index.html`,
  substitui o `<button class="project-media is-placeholder">…</button>` por:

  ```html
  <button type="button" class="project-media" data-title="Nome" data-desc="Descrição">
      <img src="assets/img/projects/nome-do-projeto.webp" alt="…">
      <span class="media-zoom" aria-hidden="true"><i class="fas fa-expand"></i></span>
  </button>
  ```

- **Galeria/Bastidores**: cada item tem uma linha comentada `<!-- <img …> -->` —
  descomenta, coloca a foto em `assets/img/gallery/` com esse nome e adiciona `width/height` se souberes.
- **Novo projeto**: copia um `<article class="project-card">` existente, muda
  `data-category` (`profissional` | `academico` | `atividade`) e o conteúdo.
  Há também um card "O próximo projeto entra aqui" como marcador visual — podes removê-lo quando já não fizer sentido.

## Publicação

1. Apaga os PNG originais da raiz, **mantém** `assets/`, `index.html`, `style.css`, `script.js`, `favicon.svg`.
2. Sobe a pasta para o GitHub (ex.: repositório `meu-protfolio`) e ativa **GitHub Pages** (branch `main`, pasta `/root`).
3. Depois de publicado, atualiza a meta `og:image` para o URL absoluto (ex.: `https://zassala-m.github.io/meu-protfolio/assets/img/og/capa-partilha.jpg`).

## Contacto / formulário

Sem backend: o formulário compõe a mensagem e abre o WhatsApp do Zassala
(`wa.me/244939894626`). Para mudar o número, edita `WHATSAPP_NUMBER` no `script.js`
e os links `wa.me/…` no `index.html`.
