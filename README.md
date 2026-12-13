<div align="center">

# Lucas.dev — Portfólio

**Meu portfólio pessoal: trajetória, experiências, projetos e contato.**
Angular 22 · Tailwind CSS 4 · Vercel

[![CI](https://github.com/lucasoliveira04/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/lucasoliveira04/portfolio/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/lucasoliveira04/portfolio?label=release&color=2563eb)](https://github.com/lucasoliveira04/portfolio/releases)
[![Site](https://img.shields.io/badge/site-lucasoc.com-0f172a)](https://lucasoc.com)

[**Ver o site**](https://lucasoc.com) · [Como contribuir](CONTRIBUTING.md) · [Versões anteriores](#-versões-anteriores)

<img src="docs/media/hero.png" alt="Primeira dobra do portfólio, com foto, título e stack" width="860" />

</div>

---

## Sumário

- [✨ O que tem no site](#-o-que-tem-no-site)
- [🧱 Stack](#-stack)
- [🚀 Rodando localmente](#-rodando-localmente)
- [🗂️ Estrutura do projeto](#️-estrutura-do-projeto)
- [🧭 Como funciona](#-como-funciona)
- [🔀 Do PR à produção](#-do-pr-à-produção)
- [🕰️ Versões anteriores](#️-versões-anteriores)

---

## ✨ O que tem no site

Uma página única, dividida em seções, com header que aparece depois da primeira dobra.

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/theme.gif" alt="Alternando entre tema claro e escuro" />
      <br /><b>Tema claro e escuro</b><br />
      <sub>A escolha fica salva no <code>localStorage</code>.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/language.gif" alt="Trocando o idioma de português para inglês" />
      <br /><b>Português e inglês</b><br />
      <sub>O inglês só é baixado quando alguém troca de idioma.</sub>
    </td>
  </tr>
</table>

### Experiência

Linha do tempo com as empresas por onde passei. Os cards entram conforme a seção aparece na tela, e cada empresa pode listar os clientes em que atuei.

<p align="center"><img src="docs/media/experience.gif" alt="Rolando pela linha do tempo de experiências" width="800" /></p>

### Projetos

Cada card abre um modal com descrição, links e a **linha do tempo das versões** do projeto. O próprio portfólio aparece aqui, com links para as versões antigas, que continuam no ar.

<p align="center"><img src="docs/media/projects.gif" alt="Abrindo o modal do portfólio e percorrendo as versões" width="800" /></p>

<table>
  <tr>
    <td width="50%"><img src="docs/media/project-modal-light.png" alt="Modal do portfólio no tema claro" /></td>
    <td width="50%"><img src="docs/media/project-modal-dark.png" alt="Modal do Nosso Mar no tema escuro" /></td>
  </tr>
</table>

### Contato e mobile

O formulário de contato envia e-mail de verdade, por uma função serverless (veja [Como funciona](#-como-funciona)). Tudo é responsivo:

<p align="center"><img src="docs/media/mobile.png" alt="Quatro telas do site no celular: início, projetos, modal e contato no tema escuro" width="860" /></p>

---

## 🧱 Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | [Angular 22](https://angular.dev) — componentes standalone, signals, control flow (`@if`, `@for`) |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com) nos templates + SCSS para padrões compartilhados |
| Traduções | [ngx-translate](https://github.com/ngx-translate/core) com JSON em `src/i18n` |
| Testes | `ng test` (Vitest) |
| Contato | Vercel Function (`api/contact.ts`) + [Resend](https://resend.com) |
| Hospedagem | [Vercel](https://vercel.com), com Analytics |
| CI/CD | GitHub Actions: testes, build, CodeQL, dependency review, Scorecard e release |

---

## 🚀 Rodando localmente

**Requisitos:** Node.js 22 ou mais novo e npm.

```bash
git clone https://github.com/lucasoliveira04/portfolio.git
cd portfolio
npm ci
npm start            # http://localhost:4200
```

| Comando | O que faz |
| --- | --- |
| `npm start` | Servidor de desenvolvimento com recarga automática |
| `npm test -- --watch=false` | Roda os testes uma vez (igual ao CI) |
| `npm run build` | Build de produção em `dist/portfolio/browser` |

> [!NOTE]
> O `.npmrc` tem `ignore-scripts=true`: o `npm ci` não executa scripts de instalação dos pacotes. É uma proteção contra pacotes maliciosos.

### Testando o formulário de contato

Com `npm start`, o site roda, mas `/api/contact` não existe (é uma função da Vercel). Para testar o envio de ponta a ponta:

1. Copie `.env.example` para `.env.local` e preencha `RESEND_API_KEY` e `CONTACT_TO`.
2. Rode `npx vercel dev` em vez de `npm start`.

Sem isso, o formulário mostra a mensagem de erro de envio, o que é esperado.

---

## 🗂️ Estrutura do projeto

```text
portfolio/
├── api/
│   └── contact.ts            # POST /api/contact: valida, aplica limite por IP e envia via Resend
├── public/                   # Arquivos servidos como estão: favicon, foto, currículos em PDF
├── src/
│   ├── app/
│   │   ├── components/       # Uma pasta por seção ou peça visual
│   │   │   ├── first_page/   #   Primeira dobra (foto, título, stack, redes)
│   │   │   ├── header/       #   Header, idioma e tema
│   │   │   ├── second-page/  #   Experiência (linha do tempo)
│   │   │   ├── projects/     #   Projetos e modal de versões
│   │   │   ├── about-me/     #   Sobre
│   │   │   ├── contacts/     #   Formulário de contato
│   │   │   ├── footer/
│   │   │   └── icon/         #   Ícones SVG inline (<app-icon name="github" />)
│   │   ├── constants/        # Dados fixos: links, stack, projetos e versões
│   │   ├── core/             # app.config, rotas, loader e parser de traduções
│   │   ├── pages/            # home (monta as seções) e notfound (404, carregada sob demanda)
│   │   └── services/         # contact (envio do formulário) e header (visibilidade)
│   ├── i18n/                 # pt.json (padrão), en.json, es.json
│   └── styles/               # SCSS compartilhado: abstracts (mixins) e components (.card, .chip...)
├── docs/media/               # GIFs e imagens deste README (e os scripts que os geram)
└── vercel.json               # Build, rewrites da SPA, headers de segurança e cache
```

---

## 🧭 Como funciona

### Uma página, várias seções

A rota `/` carrega a página `home`, que só empilha as seções. Cada seção é um componente standalone, e os links do menu rolam até o `id` de cada uma.

```mermaid
flowchart LR
    home["pages/home"] --> first["first-page<br/>#home"]
    home --> exp["second-page<br/>#experience"]
    home --> proj["app-projects<br/>#projects"]
    home --> about["app-about-me<br/>#about"]
    home --> contact["app-contact<br/>#contact"]
    home --> footer["app-footer"]
    first --> header["app-header<br/>(menu, idioma, tema)"]
```

### Dados × textos

Duas fontes alimentam as seções, e saber qual usar é a parte mais importante para contribuir:

| Onde | O que vai lá | Exemplo |
| --- | --- | --- |
| `src/app/constants/*.ts` | O que **não muda com o idioma**: URLs, datas, stack, ícones | `projects.constants.ts`, `social.constants.ts` |
| `src/i18n/{pt,en,es}.json` | Todo **texto visível**, nos três idiomas | `PROJECTS.ITEMS.PORTFOLIO.DESCRIPTION` |

A experiência profissional é a exceção: a lista inteira fica em `EXPERIENCE.LIST` nos JSONs, com um campo `visible` para esconder um item sem apagá-lo.

### Traduções

- **Português vai no bundle**: a página abre sem buscar JSON na rede.
- **Inglês e espanhol** viram chunks separados, carregados só na troca de idioma (`core/portfolio-translate-loader.ts`).
- O espanhol está pronto, mas desativado no seletor (`SUPPORTED_LANGUAGES` em `header.constants.ts`).

### Formulário de contato

```mermaid
sequenceDiagram
    autonumber
    actor V as Visitante
    participant C as ContactComponent
    participant S as ContactService
    participant A as ApiContactSender
    participant F as /api/contact (Vercel)
    participant R as Resend

    V->>C: Preenche e envia
    C->>S: send(form, honeypot)
    S->>S: Valida campos e e-mail
    S->>A: send(mensagem)
    A->>F: POST JSON
    F->>F: Honeypot, limites de tamanho, 5 envios / 10 min por IP
    F->>R: Envia o e-mail
    R-->>F: OK
    F-->>A: { ok: true }
    A-->>C: Sucesso ou erro (rate_limited, failed)
```

O canal de envio é trocável: `ContactService` depende do token `CONTACT_SENDER`, não da API diretamente. Para usar outro serviço, registre outra implementação de `ContactSender` nos providers.

### Estilos

- **Tailwind direto nos templates** para layout e ajustes pontuais.
- **SCSS em `src/styles`** só para o que se repete entre componentes: `.section`, `.card`, `.chip`, `.eyebrow`, `.blob`, `.status-dot`.
- Mixins em `src/styles/abstracts`: `dark` (dentro de componentes), `dark-global`, `respond-to(md)`, `hover`, `text(sm)` e a função `sp()` para espaçamentos.

> [!WARNING]
> Evite nomes de classe que já existem como utilitário do Tailwind (`overline`, `underline`, `hidden`...). O Tailwind gera o utilitário e ele vence a sua classe. Foi por isso que `.overline` virou `.eyebrow`.

---

## 🔀 Do PR à produção

```mermaid
gitGraph
    commit id: "main"
    branch develop
    checkout develop
    commit id: "develop"
    branch feat/minha-mudanca
    checkout feat/minha-mudanca
    commit id: "feat: ..."
    commit id: "fix: ..."
    checkout develop
    merge feat/minha-mudanca id: "PR → develop"
    checkout main
    merge develop id: "PR → main" tag: "vX.Y.Z"
```

1. Crie uma branch a partir da `develop` e abra o PR **para a `develop`**.
2. O CI roda testes e build em todo PR. A Vercel publica um preview.
3. A `develop` vai para a `main` em um PR próprio. A `main` exige 1 aprovação e o check `test` passando.
4. Cada merge na `main` vira deploy de produção em **lucasoc.com**.
5. A release é criada pelo workflow **Release** (Actions → Release → Run workflow), que calcula a próxima versão, gera a tag e anexa o build.

O passo a passo completo, com padrões de commit e checklist, está no **[CONTRIBUTING.md](CONTRIBUTING.md)**.

---

## 🕰️ Versões anteriores

O portfólio existe desde 2024 e já foi reescrito algumas vezes. Cada versão tem uma tag, uma branch `version/*` congelada e continua no ar:

| Versão | Período | Stack | Site | Código |
| --- | --- | --- | --- | --- |
| **v2** (atual) | 2026 | Angular 22, Tailwind 4 | [lucasoc.com](https://lucasoc.com) | [`main`](https://github.com/lucasoliveira04/portfolio) |
| v1.2 | 2025 – 2026 | React 19, Vite 6, Tailwind 3 | [v1-2.lucasoc.com](https://v1-2.lucasoc.com) | [`v1.2.0`](https://github.com/lucasoliveira04/portfolio/tree/v1.2.0) |
| v1.1 | 2025 | React 19, Vite 6, Tailwind 3 | [v1-1.lucasoc.com](https://v1-1.lucasoc.com) | [`v1.1.0`](https://github.com/lucasoliveira04/portfolio/tree/v1.1.0) |
| v1.0 | 2024 | React 18, Vite 5, CSS | [v1-0.lucasoc.com](https://v1-0.lucasoc.com) | [`v1.0.0`](https://github.com/lucasoliveira04/portfolio/tree/v1.0.0) |

> Nas versões antigas os formulários não enviam mais, porque as APIs daquela época foram desligadas. Elas ficam no ar só para mostrar a evolução.

---

<div align="center">
<sub>Feito por <a href="https://github.com/lucasoliveira04">Lucas Oliveira</a> · <a href="https://www.linkedin.com/in/lucas-oliveira-campos/">LinkedIn</a></sub>
</div>
