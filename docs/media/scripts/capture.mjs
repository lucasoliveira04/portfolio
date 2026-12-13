// Grava frames e capturas do site para o README.
// Uso: node capture.mjs <url> <pasta-de-saida>
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const URL = process.argv[2] ?? 'https://lucasoc.com/';
const OUT = process.argv[3] ?? 'out';
// Caminho do Chrome/Edge instalado (puppeteer-core não baixa navegador).
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
});

async function newPage(width, height, scale = 1, mobile = false) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: scale, isMobile: mobile, hasTouch: mobile });
  // Garante o tema claro e o idioma padrão a cada gravação.
  await page.evaluateOnNewDocument(() => localStorage.setItem('theme', 'light'));
  await page.goto(URL, { waitUntil: 'networkidle2' });
  await page.evaluate(() => document.fonts.ready);
  await sleep(1200);
  return page;
}

/** Grava frames enquanto `actions` roda. Salva frames + durações (ms) em OUT/<name>/. */
async function record(page, name, actions, { holdStart = 600, holdEnd = 900 } = {}) {
  const dir = path.join(OUT, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const frames = [];
  let running = true;
  const loop = (async () => {
    while (running) {
      const t = Date.now();
      const buf = await page.screenshot({ type: 'png' });
      frames.push({ buf, t });
      const spent = Date.now() - t;
      if (spent < 70) await sleep(70 - spent);
    }
  })();
  await sleep(holdStart);
  await actions();
  await sleep(holdEnd);
  running = false;
  await loop;
  const meta = frames.map((f, i) => {
    const file = `${String(i).padStart(4, '0')}.png`;
    fs.writeFileSync(path.join(dir, file), f.buf);
    const next = frames[i + 1]?.t ?? f.t + 120;
    return { file, ms: Math.max(40, next - f.t) };
  });
  fs.writeFileSync(path.join(dir, 'frames.json'), JSON.stringify(meta));
  console.log(name, frames.length, 'frames');
}

/** Rolagem suave em passos, para a gravação. */
async function smoothScrollTo(page, targetY, steps = 30, stepMs = 30) {
  const start = await page.evaluate(() => scrollY);
  for (let i = 1; i <= steps; i++) {
    const p = i / steps;
    const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    await page.evaluate((y) => window.scrollTo(0, y), start + (targetY - start) * ease);
    await sleep(stepMs);
  }
}

const top = (page, id, offset = 0) =>
  page.evaluate((id, off) => document.getElementById(id).getBoundingClientRect().top + scrollY - off, id, offset);

// ---------- Desktop ----------
const desk = await newPage(1280, 800);

// Capa
await desk.screenshot({ path: path.join(OUT, 'hero.png') });

// Tema claro/escuro
await record(desk, 'theme', async () => {
  await desk.click('button[title="Toggle dark mode"]');
  await sleep(1300);
  await desk.click('button[title="Toggle dark mode"]');
  await sleep(500);
});

// Idiomas
await record(desk, 'language', async () => {
  await desk.select('select', 'en');
  await sleep(1500);
  await desk.select('select', 'pt');
  await sleep(400);
});

// Experiência (cards entram ao rolar)
await record(
  desk,
  'experience',
  async () => {
    await smoothScrollTo(desk, await top(desk, 'experience', 60), 35, 35);
    await sleep(700);
    await smoothScrollTo(desk, (await top(desk, 'experience', 60)) + 650, 40, 40);
    await sleep(500);
  },
  { holdStart: 300 },
);

// Projetos: rola até a seção, abre o portfólio, percorre as versões e fecha
await record(
  desk,
  'projects',
  async () => {
    await smoothScrollTo(desk, await top(desk, 'projects', 72), 35, 30);
    await sleep(600);
    const cards = await desk.$$('.project-card');
    await cards[0].hover();
    await sleep(600);
    await cards[0].click();
    await sleep(1400);
    for (let i = 0; i < 30; i++) {
      await desk.evaluate(() => document.querySelector('.project-dialog__panel').scrollBy(0, 22));
      await sleep(40);
    }
    await sleep(1200);
    await desk.keyboard.press('Escape');
    await sleep(500);
    await cards[1].hover();
    await sleep(400);
    await cards[1].click();
    await sleep(1600);
    await desk.keyboard.press('Escape');
  },
  { holdStart: 300 },
);

// Capturas estáticas da seção de projetos e do modal (claro e escuro)
await desk.evaluate((y) => window.scrollTo(0, y), await top(desk, 'projects', 0));
await sleep(500);
await desk.screenshot({ path: path.join(OUT, 'projects-section.png') });
await (await desk.$$('.project-card'))[0].click();
await sleep(900);
await desk.screenshot({ path: path.join(OUT, 'project-modal-light.png') });
await desk.keyboard.press('Escape');
await desk.click('button[title="Toggle dark mode"]').catch(async () => {
  await desk.evaluate(() => document.documentElement.classList.add('dark'));
});
await sleep(300);
await (await desk.$$('.project-card'))[2].click();
await sleep(900);
await desk.screenshot({ path: path.join(OUT, 'project-modal-dark.png') });
await desk.keyboard.press('Escape');

// ---------- Mobile ----------
const mob = await newPage(390, 844, 2, true);
await mob.screenshot({ path: path.join(OUT, 'mobile-home.png') });
await mob.evaluate((y) => window.scrollTo(0, y), await top(mob, 'projects', 0));
await sleep(600);
await mob.screenshot({ path: path.join(OUT, 'mobile-projects.png') });
await (await mob.$$('.project-card'))[0].click();
await sleep(900);
await mob.screenshot({ path: path.join(OUT, 'mobile-modal.png') });
await mob.keyboard.press('Escape');
await mob.evaluate(() => document.documentElement.classList.add('dark'));
await mob.evaluate((y) => window.scrollTo(0, y), await top(mob, 'contact', 0));
await sleep(600);
await mob.screenshot({ path: path.join(OUT, 'mobile-contact-dark.png') });

await browser.close();
console.log('ok');
