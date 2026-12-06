// Каталог игр и интерактивных роликов для главной страницы.
// Чтобы добавить новый проект:
// 1. Положите папку с index.html (и cover.jpg / cover.png) в projects/<имя-папки>/
// 2. Добавьте новый объект в массив PROJECTS ниже.

window.PROJECTS = [
  {
    id: 'apollo-11',
    title: 'Аполлон-11 — полёт на Луну',
    type: 'video',
    tag: '3D-ролик · Космос',
    description: 'Интерактивная 3D-реконструкция миссии «Аполлон-11» по этапам: от старта Saturn V и орбиты Луны до возвращения на Землю.',
    href: './projects/apollo-11/',
    cover: './projects/apollo-11/cover.jpg',
    accent: '#ffb86b',
  },
  {
    id: 'voyager-1',
    title: 'Вояджер-1 · Полёт к звёздам',
    type: 'video',
    tag: '3D-ролик · Космос',
    description: 'Путешествие зонда «Вояджер-1» с 1977 года: пролёт Юпитера и Сатурна, гелиопауза и выход в межзвёздное пространство.',
    href: './projects/voyager-1/',
    cover: './projects/voyager-1/cover.jpg',
    accent: '#6ee7ff',
  },
  {
    id: 'cold-island',
    title: 'Холодный остров',
    type: 'game',
    tag: '3D-выживание',
    description: 'Выживание на северном острове от первого лица: добыча дерева и камня, крафт инструментов, строительство укрытия и костёр к ночи.',
    href: './projects/cold-island/',
    cover: './projects/cold-island/cover.jpg',
    accent: '#eab054',
  },
  {
    id: 'snake-sphere-asta',
    title: 'Змейка на 3D-шаре (Asta)',
    type: 'game',
    tag: '3D-аркада',
    description: 'Классическая змейка на поверхности планеты: собирайте солнечные плоды, ускоряйтесь и не столкнитесь со своим хвостом.',
    href: './projects/snake-sphere-asta/',
    cover: './projects/snake-sphere-asta/cover.jpg',
    accent: '#8effcc',
  },
  {
    id: 'snake-sphere-gemini',
    title: 'Змейка на 3D-шаре (Gemini)',
    type: 'game',
    tag: '3D-аркада',
    description: 'Версия 3D-змейки на земном глобусе: движение по геодезическим линиям, ускорение, торможение и указатель цели.',
    href: './projects/snake-sphere-gemini/',
    cover: './projects/snake-sphere-gemini/cover.jpg',
    accent: '#38bdf8',
  },
  {
    id: 'snake-sphere-ds',
    title: 'Змейка на 3D-шаре (DS)',
    type: 'game',
    tag: '3D-аркада',
    description: 'Процедурный земной шар с биомами и атмосферой: управляйте змейкой вокруг планеты с клавиатуры или сенсорных кнопок.',
    href: './projects/snake-sphere-ds/',
    cover: './projects/snake-sphere-ds/cover.jpg',
    accent: '#76e86b',
  },
];
