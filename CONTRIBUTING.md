# Como contribuir

Obrigado por querer melhorar o portfólio! Este guia leva você do clone ao PR aprovado. Para a visão geral do projeto (stack, estrutura e arquitetura), leia antes o [README](README.md).

<p align="center"><img src="docs/media/projects.gif" alt="Seção de projetos do portfólio em uso" width="720" /></p>

## Sumário

- [1. Preparando o ambiente](#1-preparando-o-ambiente)
- [2. Fluxo de branches](#2-fluxo-de-branches)
- [3. Commits](#3-commits)
- [4. Receitas para as mudanças mais comuns](#4-receitas-para-as-mudanças-mais-comuns)
- [5. Testes](#5-testes)
- [6. Abrindo o PR](#6-abrindo-o-pr)
- [7. Release e deploy](#7-release-e-deploy)
- [8. Atualizando os GIFs do README](#8-atualizando-os-gifs-do-readme)

---

## 1. Preparando o ambiente

```bash
git clone https://github.com/lucasoliveira04/portfolio.git
cd portfolio
git switch develop
npm ci
npm start            # http://localhost:4200
```

- **Node.js 22+** (o CI usa o 22).
- Use `npm ci`, não `npm install`, para respeitar o `package-lock.json`.
- O editor deve respeitar o `.editorconfig` (2 espaços, aspas simples em TS) e o Prettier configurado no `package.json` (`printWidth: 100`).

## 2. Fluxo de branches

| Branch | Para quê |
| --- | --- |
| `main` | Produção. Cada merge vai para **lucasoc.com**. Exige 1 aprovação e o check `test` |
| `develop` | Integração. **Todo PR de contribuição aponta para cá** |
| `feat/*`, `fix/*`, `docs/*`, `chore/*` | Seu trabalho, criado a partir da `develop` |
| `version/*` | Versões antigas congeladas. **Não altere**: cada uma alimenta um subdomínio `v1-x.lucasoc.com` |

```bash
git switch develop && git pull
git switch -c feat/minha-mudanca
```

## 3. Commits

Use [Conventional Commits](https://www.conventionalcommits.org/pt-br/), com a descrição em português, no imperativo ou no presente:

```text
feat: seção de projetos com versões
fix: carregar /api/contact como ESM
docs: README com GIFs e guia de contribuição
chore(deps): atualiza Angular para 22.3
ci: adiciona workflow de release
```

| Tipo | Quando |
| --- | --- |
| `feat` | Algo novo para quem visita o site |
| `fix` | Correção de bug |
| `refactor` | Mudança de código sem mudar comportamento |
| `style` | Só visual/CSS, sem mudar comportamento |
| `docs` | Documentação |
| `test` | Testes |
| `chore` / `ci` | Dependências, configuração, workflows |

As notas das releases são geradas a partir dos títulos dos PRs, então capriche no título.

## 4. Receitas para as mudanças mais comuns

> [!TIP]
> Regra geral: **URLs, datas e stack** vão em `src/app/constants/`. **Texto visível** vai nos três arquivos de `src/i18n/` (`pt.json`, `en.json`, `es.json`), com as mesmas chaves.

### Adicionar um projeto

<img src="docs/media/project-modal-light.png" alt="Modal de um projeto com descrição, links e versões" width="560" align="right" />

1. Em `src/app/constants/projects.constants.ts`, adicione um item em `PROJECTS`:

   ```ts
   {
     key: 'MEU_PROJETO',                 // chave dos textos em PROJECTS.ITEMS
     period: '2026',
     repo: 'https://github.com/...',     // opcional: sem ele, não aparecem links de código
     links: [{ type: 'SITE', url: 'https://...' }], // SITE, GAME ou VIDEO; o 1º fica em destaque
     stack: ['Java', 'Spring Boot'],
     inProgress: true,                   // opcional: selo "Em construção"
     hasRole: true,                      // opcional: bloco "Meu papel"
     versions: [
       { label: 'v1.0', tag: 'v1.0.0', period: '2026', stack: ['Java'], current: true, key: 'V1_0' },
     ],
   },
   ```

2. Nos três JSONs, dentro de `PROJECTS.ITEMS`, adicione os textos:

   ```json
   "MEU_PROJETO": {
     "NAME": "Meu projeto",
     "SUMMARY": "Uma frase para o card.",
     "DESCRIPTION": "O parágrafo do modal.",
     "ROLE": "Só se hasRole for true.",
     "VERSIONS": { "V1_0": "O que essa versão trouxe." }
   }
   ```

<br clear="right" />

### Adicionar ou esconder uma experiência

As experiências ficam inteiras nos JSONs, em `EXPERIENCE.LIST` (um item por empresa, com `clients` opcionais). Para esconder sem apagar, use `"visible": false`. Lembre de repetir a mudança nos três idiomas.

### Adicionar um texto qualquer

1. Crie a chave nos três JSONs, no mesmo lugar da hierarquia.
2. Use no template: `{{ 'SECAO.MINHA_CHAVE' | translate }}`.
3. Com parâmetro: `"ANOS": "{{n}} anos"` e `{{ 'SECAO.ANOS' | translate: { n: 3 } }}`.

### Adicionar um ícone

Os ícones são SVG inline em `src/app/components/icon/icons.ts`. Copie o `viewBox` e os `d` do SVG original (Font Awesome Free ou Devicon) para uma nova entrada e use `<app-icon name="nome-do-icone" />`. O ícone herda a cor e o tamanho do texto.

### Adicionar uma seção

1. Crie o componente standalone em `src/app/components/minha-secao/`, com um `<section id="minha-secao" class="section ...">` na raiz.
2. Adicione-o em `pages/home/home.ts` (imports) e `home.html`, na ordem em que deve aparecer.
3. Para ter link no menu, inclua um item em `NAV_ITEMS` (`header.constants.ts`) com `fragment: 'minha-secao'` e o texto em `NAV` nos JSONs.

### Estilos

- Prefira utilitários do Tailwind no template, com variantes `dark:` e `md:`.
- Se um padrão se repetir em vários componentes, leve-o para `src/styles/components/` e importe em `src/styles.scss`.
- Estilo de um componente só fica no `.scss` dele, dentro de `@layer components`, usando os mixins de `abstracts` (`dark`, `respond-to`, `hover`, `text`, `sp()`).
- Não use nomes que já sejam utilitários do Tailwind (`overline`, `underline`, `hidden`...), porque o utilitário vence.

## 5. Testes

```bash
npm test -- --watch=false   # o mesmo comando do CI
npm run build               # garante que o build de produção passa
```

Os testes ficam ao lado do código (`*.spec.ts`). Mudou serviço ou lógica de componente? Acrescente ou ajuste o teste correspondente.

Antes de abrir o PR, abra o site no navegador e confira:

- [ ] Tema claro **e** escuro
- [ ] Português **e** inglês
- [ ] Celular (DevTools → modo responsivo)

## 6. Abrindo o PR

1. Faça push da sua branch e abra o PR **para a `develop`**.
2. Preencha o template: o que mudou e o checklist.
3. Mudou algo visual? Anexe um print ou GIF.
4. Aguarde o CI (`test`, dependency review, Snyk) e o preview da Vercel, que aparece como comentário no PR.

```mermaid
flowchart LR
    A[Sua branch] -->|PR| B[develop]
    B -->|PR + 1 aprovação| C[main]
    C -->|deploy automático| D[lucasoc.com]
    C -->|workflow Release| E[tag vX.Y.Z]
```

## 7. Release e deploy

Feito pelo mantenedor depois que a `develop` entra na `main`:

1. **Deploy:** automático pela Vercel a cada merge na `main`.
2. **Release:** Actions → **Release** → *Run workflow*, escolhendo o incremento:
   - `patch` (2.1.0 → 2.1.1): correções
   - `minor` (2.1.0 → 2.2.0): funcionalidades novas
   - `major` (2.1.0 → 3.0.0): reescritas
3. O workflow cria a tag, as notas a partir dos PRs e anexa o build em `.zip`.

## 8. Atualizando os GIFs do README

As imagens de `docs/media/` são gravadas do site real com os scripts em `docs/media/scripts/`. Para regravar depois de uma mudança visual:

```bash
# Em uma pasta fora do repositório
npm i puppeteer-core
node <repo>/docs/media/scripts/capture.mjs https://lucasoc.com/ out    # ou http://localhost:4200/
python <repo>/docs/media/scripts/build_media.py out <repo>/docs/media
```

- Precisa do Chrome instalado. Em outro caminho ou com o Edge, defina `CHROME_PATH`.
- O `build_media.py` usa o [Pillow](https://pypi.org/project/pillow/) (`pip install pillow`).
- Mantenha cada GIF com no máximo ~3 MB, para o README carregar rápido.

---

Dúvidas? Abra uma [issue](https://github.com/lucasoliveira04/portfolio/issues) ou fale comigo pelo [LinkedIn](https://www.linkedin.com/in/lucas-oliveira-campos/).
