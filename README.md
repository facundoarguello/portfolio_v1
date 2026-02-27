# Facundo Argüello — Portfolio (Static)

Modern, bilingual (EN/ES) static portfolio, ready to deploy on GitHub Pages.

## Features

- Modern dark theme (green + orange accents)
- Language switcher (English / Spanish)
- Recruiter-focused summary section
- Horizontal timeline with color legend:
  - Green: Work
  - Orange: Education
- Technology grid with icons
- AWS tooltip details (Lambda, S3, API Gateway, RDS, EDS, SQS, SNS, AWS IoT, EC2, CloudWatch)
- Contact section with email, phone, LinkedIn, GitHub

## Architecture (hexagonal-inspired frontend)

```text
src/
  domain/
    models/
    repositories/
  application/
    usecases/
  infrastructure/
    repositories/
  ui/
    assets/
    components/
    styles/
    i18n.js
    main.js
    renderPortfolio.js
```

### Layer responsibilities

- `domain`: business entities and repository contracts
- `application`: use cases (application logic orchestration)
- `infrastructure`: concrete data source implementation
- `ui`: rendering, interaction, styles and translations

## Local run

```bash
cd portfolio-hex
python3 -m http.server 8080
```

Open: `http://localhost:8080`

## Deploy to GitHub Pages

1. Create a new GitHub repository (for example: `portfolio`)
2. Push this folder contents
3. Go to **Settings → Pages**
4. Choose **Deploy from branch**
5. Select branch `main` and folder `/ (root)`
6. Save

Your portfolio will be available at:
`https://<your-user>.github.io/<repo-name>/`

## Content update guide

Main profile data lives in:

- `src/infrastructure/repositories/StaticPortfolioRepository.js`

Edit there to update:

- About text
- Timeline entries
- Recruiter snapshot cards
- Tools and icons
- Experience history
- Contact info

## Visual customization

- Global styling: `src/ui/styles/main.css`
- Fury custom icon: `src/ui/assets/fury.svg`

## Notes

- This project is static HTML/CSS/JS (no framework build step).
- Works great for GitHub Pages and simple hosting.
