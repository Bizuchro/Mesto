// Запуск: node apply-to-template.cjs "путь к клону официального mesto-ad"
const fs = require('node:fs');
const path = require('node:path');
const target = path.resolve(process.argv[2] || '.');
const htmlPath = path.join(target, 'index.html');
if (target === __dirname || !fs.existsSync(htmlPath) || !fs.existsSync(path.join(target, 'src/pages/index.css'))) {
  throw new Error('Укажите отдельную папку с официальной заготовкой mesto-ad.');
}
let html = fs.readFileSync(htmlPath, 'utf8');
if (!html.includes('id="card-template"') || !html.includes('id="user-avatar"')) {
  throw new Error('Разметка не соответствует официальной заготовке mesto-ad.');
}
if (html.includes('id="user-name-error"')) {
  throw new Error('Валидация уже добавлена. Используйте исходную заготовку или внесите изменения вручную.');
}
// Меняем только формы, оставляя исходные классы, изображения и вёрстку.
const sourceHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
for (const name of ['edit-profile', 'new-place', 'edit-avatar']) {
  const formPattern = new RegExp(`<form\\b[^>]*name="${name}"[^>]*>[\\s\\S]*?<\\/form>`);
  const replacement = sourceHtml.match(formPattern);
  if (!replacement || !formPattern.test(html)) throw new Error(`Не найдена форма ${name}`);
  html = html.replace(formPattern, replacement[0]);
}
// Убираем неиспользуемую закомментированную разметку и пустые src.
html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+src=""/g, '');
const validationCss = `\n/* Валидация форм */\n.popup__input_type_error { border-bottom-color: #ff0000; }\n.popup__error { display: block; min-height: 15px; color: #ff0000; font-size: 12px; line-height: 15px; visibility: hidden; }\n.popup__error_visible { visibility: visible; }\n.popup__button_disabled { background: #fff; color: #000; border: 1px solid #000; opacity: .2; cursor: default; }\n`;
fs.copyFileSync(htmlPath, `${htmlPath}.backup`);
fs.writeFileSync(htmlPath, html);
fs.appendFileSync(path.join(target, 'src/pages/index.css'), validationCss);
for (const relativePath of ['package.json', 'vite.config.js', 'src/scripts/index.js', 'src/scripts/components/card.js', 'src/scripts/components/modal.js', 'src/scripts/components/validation.js']) {
  const destination = path.join(target, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(__dirname, relativePath), destination);
}
const ignorePath = path.join(target, '.gitignore');
fs.appendFileSync(ignorePath, '\nnode_modules/\ndist/\nindex.html.backup\n');
