# serjio256.github.io

Каталог HTML5-игр и интерактивных 3D-роликов на GitHub Pages: https://serjio256.github.io/

## Как добавить новый проект

### Обычный HTML-проект (один или несколько файлов)
1. Создайте папку `projects/<имя-проекта>/` и положите туда `index.html` (и скриншот `cover.jpg`).
2. Добавьте запись в массив `window.PROJECTS` в `projects.js`.

### Vite / React / TypeScript проект (как `Cold Island`)
Соберите его с относительными путями (`--base=./`) прямо в папку каталога:
```powershell
npx vite build --base=./ --outDir c:\work\AIML\serjio256.github.io\projects\<имя-проекта>
```
Затем добавьте `cover.jpg` и запись в `projects.js`.

## Публикация обновлений
```powershell
git add -A
git commit -m "Add <название проекта>"
git push
```
