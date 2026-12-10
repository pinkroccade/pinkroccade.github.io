# pinkroccade.github.io
Landingspagina "Pink Community Projecten" van PinkRoccade Local Government (VitePress, Pink-huisstijl).

## Een project toevoegen of wijzigen
Pas [`docs/data/projects.yml`](docs/data/projects.yml) aan via een pull request. Een badge hoort er alleen te staan als de repo het zelf documenteert.

## Lokaal draaien
```bash
npm install
npm run dev      # ontwikkelen
npm run build    # bouwen naar docs/.vitepress/dist
```

Deploy gaat automatisch via GitHub Actions bij een push naar `main` (Pages-bron moet op "GitHub Actions" staan).
