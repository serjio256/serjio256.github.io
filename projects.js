// Каталог игр и интерактивных роликов для главной страницы.
// Чтобы добавить новый проект:
// 1. Положите папку с index.html (и cover.jpg / cover.png) в projects/<имя-папки>/
// 2. Добавьте новый объект в массив PROJECTS ниже.

window.PROJECTS = [
  {
    id: 'blacksite-fps',
    title: 'BLACKSITE — Rain Protocol',
    type: 'game',
    tag: '3D-шутер · Фотореализм',
    description: 'Ночной штурм укреплённого прибрежного склада под ливнем: фотографические PBR-текстуры, отражения в лужах, объёмные прожекторы и молнии. Бой с ЧВК, подрыв C4 трёх узлов связи и эвакуация под зелёной ракетницей; MK18 Mod 1 с глушителем, лазером и фонариком, 3 сложности и ранги S–C.',
    model: 'kimi-k3.2-flash',
    prompt: 'You know, you should also build me a FPS. Insanely detailed quality pls, something that looks visually like it can keep up with AAA. Make it small in scope (like a tiny level) but otherwise impressive photorealistic graphics.',
    tokens: `Расход токенов за всю сессию (по журналу на текущий момент):
Вызовов модели: 168 (167 в основном цикле + 1 вызов сжатия контекста).
Выходные (сгенерировано): 472 665 (~0,47 млн).
Входные без кэша: 654 880 (~0,65 млн).
Входные из кэша (cache read): 32 089 600 (~32,09 млн, ~97% входного объёма — это повторная передача контекста на каждом шаге агента).
Суммарно вход + выход: 33 217 145 (~33,2 млн).`,
    href: './projects/blacksite-fps/',
    cover: './projects/blacksite-fps/cover.jpg',
    accent: '#8df0c1',
  },
  {
    id: 'earth-snake-ouroboros',
    title: 'OUROBOROS — змейка на поверхности Земли',
    type: 'game',
    tag: '3D-аркада · Фотореализм',
    description: 'Хромово-огненная змейка скользит по фотореалистичной Земле: без стен и краёв — каждая прямая возвращает вас к собственному следу. Буст сжигает хвост как топливо, комбо до x8, метеориты и бонус за пересечение терминатора дня и ночи.',
    model: 'gemini-4-carbon',
    prompt: `You are an elite game director, technical artist, and graphics engineer. Build "OUROBOROS" — a jaw-dropping, ultra-realistic 3D Snake game played on the surface of planet Earth. Deliverable: one complete, self-contained HTML file (Three.js via a pinned CDN import map, WebAudio, no build step, no other dependencies). Output only the finished, working code — no explanations, no questions, no placeholders, no partial slices.
VISION
A chrome-and-ember serpent glides over a photoreal Earth at treetop altitude, carving a luminous wake across oceans and continents. The planet is the board: no walls, no edges — every straight line is a great circle that eventually brings you back into your own trail. Your orbit is your enemy. The first frame must stun: Earth fills the view, the terminator glows, city lights sparkle on the night side, clouds drift, stars and a Milky Way band behind, the serpent already alive in an attract-mode demo orbit.
CORE LOOP & MECHANICS (all mandatory, all genuinely working)
- Movement: the head advances along the sphere at a constant base speed; steering rotates its tangent heading (A/D or Left/Right). With no input the serpent flies a perfect great circle and returns to its start — this loop is the heart of the game.
- Growth: eat golden energy cores (+1 segment, +100 x multiplier). The body follows the head's recorded surface path, arc-length resampled, hugging the terrain, never clipping the globe.
- Boost (the signature risk/reward): hold Space/Up to burn tail segments as fuel — speed x1.8, score ticks up, tail visibly shrinks, embers stream off the body. Minimum length 4; you cannot burn below it.
- Brake: Down/S slows and tightens the turn radius for precision threading.
- Combo: pickups within 5 s chain the multiplier x1 to x8; the HUD meter decays visibly; crossing the day/night terminator grants a x2 "terminator bonus" for 3 s, rewarding bold routing.
- Pickups, each telegraphed by a vertical beam of light: gold cores (grow), cyan phase orbs (5 s of ghosting through your own tail), magenta shields (absorb one hit). Spawn on reachable surface, never inside the body.
- Hazards: your own body (fair angular-distance collision, tuned hitbox) and, from level 3, meteor strikes telegraphed by a 2 s target ring, then impact shockwave.
- Day/night cycle: the sun orbits in real time; on the night side cores spawn near city lights and the serpent's head lamp illuminates the terrain below.
- Progression: every 8 cores advances the orbit level — speed up, denser spawns, meteors from level 3. Difficulty select on the start screen: Drift / Storm / Cataclysm (base speed, meteor density, combo window).
- Loss: tail or meteor hit without a shield triggers a cinematic crash — slow-mo, surface shockwave ring, particle burst, camera pull-back — then the results screen with instant restart. Best score persisted in guarded localStorage.
CAMERA
Damped chase camera behind and above the serpent, looking along its tangent, up vector locked to the surface normal; wheel/pinch adjusts chase distance; subtle speed-based FOV kick and shake on boost and crash; the camera never clips into the globe. On the start screen and in pause: free orbit — drag to rotate, wheel to zoom, inertial damping — around the living planet.
ULTRA-REALISTIC RENDERING (Three.js r160+, ACESFilmic tone mapping, sRGB output)
- Earth: 2048 px day map, normal map, ocean specular mask, and night-lights emissive blended by sun direction via an onBeforeCompile shader injection; a separate slowly drifting alpha cloud sphere; a Fresnel atmosphere shell (additive blue-to-cyan rim) plus outer glow.
- Textures: load from threejs.org/examples/textures/planets/ with a jsdelivr GitHub mirror fallback; if both fail, generate procedural canvas textures (continents, city lights, clouds) so the game always runs and never shows a broken sphere.
- Lighting: warm directional sun key with a procedural lens-flare sprite, cool hemisphere fill, serpent head point light on the night side; emissive accents feed the bloom.
- Sky: 8000-star field with color-temperature variation, a procedural Milky Way band, slow nebula sprites, a small orbiting Moon.
- Serpent: InstancedMesh PBR segments (metalness ~0.9, roughness ~0.25, PMREM space environment map), iridescent sheen, emissive spine ribbon, glowing eyes, fading surface wake.
- Post: EffectComposer + UnrealBloomPass (threshold ~0.85, strength ~0.7) + FXAA + a film-grain/vignette pass; chromatic-aberration kick on boost. No depth of field during play.
- Particles: fully pooled pickup bursts, boost embers, crash shockwave expanding along the surface, meteor trails.
SOUND (WebAudio, fully synthesized, on by default after the first user gesture)
Deep space drone pad, speed-tied wind, pentatonic pickup chimes rising with the combo, boost burn noise, shield hum, meteor whistle and impact, crash sub-drop, UI ticks. One always-visible mute button at the top that silences everything in one action and shows its current state.
UI/UX
Start screen: the live rotating Earth behind the title "OUROBOROS", tagline "every straight line comes back for you", difficulty select, control diagram, START. HUD: score and best, length, speed, combo meter, boost fuel, shield icon, orbit level. Pause (P/Esc) with resume and restart. Game over: cores eaten, max combo, distance in km, time survived, score, NEW RECORD badge, restart button. Settings limited to essentials: difficulty, audio, restart. Mobile: left/right touch zones steer, dedicated on-screen boost and brake buttons, fully playable from 360x640 in portrait and landscape.
ENGINEERING
One single requestAnimationFrame loop; fixed 60 Hz logic with render interpolation and dt clamp; pixelRatio capped at 2; InstancedMesh for body and particles; zero per-frame allocations in hot paths; geometries and materials reused, never rebuilt; pause on visibilitychange; resize without distortion; preventDefault on game keys; no duplicated loops, listeners, timers, or state on restart.
ACCEPTANCE (verify every item before delivering)
The full loop start -> steer -> eat -> grow -> boost -> crash -> restart runs error-free; straight movement demonstrably closes a great circle; tail collision is accurate and fair; boost actually consumes the tail; phase and shield pickups work; meteors telegraph and kill; the camera never enters the globe; restart fully resets state; mute silences all audio; pause/resume is correct; resize and mobile layouts are clean with no clipped HUD; 60 fps on mid-range hardware; the texture fallback keeps the game playable. Output only the complete HTML file.`,
    href: './projects/earth-snake-ouroboros/',
    cover: './projects/earth-snake-ouroboros/cover.jpg',
    accent: '#ff7a1f',
  },
  {
    id: 'nightglass-fps',
    title: 'NIGHTGLASS — Sector 07',
    type: 'game',
    tag: '3D-шутер · Фотореализм',
    description: 'Фотореалистичный FPS в дождливом неоновом переулке: отражения в лужах, шейдерный дождь с молниями и громом, 3 волны боевых андроидов (22 противника), карабин VK-7 и пистолет RHO-9 с прицеливанием, тактический HUD с радаром и полностью процедурный звук.',
    model: 'deepseek-v4.1-flash-1214',
    prompt: 'You know, you should also build me a FPS. Insanely detailed quality pls, something that looks visually like it can keep up with AAA. Make it small in scope (like a tiny level) but otherwise impressive photorealistic graphics.',
    href: './projects/nightglass-fps/',
    cover: './projects/nightglass-fps/cover.jpg',
    accent: '#5fe6ff',
  },
  {
    id: 'rainhouse-fps',
    title: 'RAINHOUSE — Sector 04',
    type: 'game',
    tag: '3D-шутер · Фотореализм',
    description: 'Фотореалистичный шутер от первого лица: дождливый двор подстанции с отражениями в лужах, 5 волн противников и бесконечный режим, MK18 MOD-1 и P226-TAC с прицеливанием, лазером и фонариком.',
    model: 'gemini-4-carbon',
    prompt: 'You know, you should also build me a FPS. Insanely detailed quality pls, something that looks visually like it can keep up with AAA. Make it small in scope (like a tiny level) but otherwise impressive photorealistic graphics.',
    href: './projects/rainhouse-fps/',
    cover: './projects/rainhouse-fps/cover.jpg',
    accent: '#f5b961',
  },
  {
    id: 'zombie-td-subq',
    title: 'Последний рубеж — 3D-оборона',
    type: 'game',
    tag: '3D Tower Defense',
    description: '3D-оборона от волн зомби: 8 видов турелей с улучшениями, 5 локаций разной сложности и до 16 волн мертвецов.',
    model: 'Opencode GO SubQ Savant 1.4 max',
    href: './projects/zombie-td-subq/',
    cover: './projects/zombie-td-subq/cover.jpg',
    accent: '#a3e635',
  },
  {
    id: 'apollo-11-landing',
    title: 'Аполлон-11 · Первое прилунение (3D)',
    type: 'video',
    tag: '3D-Ролик · Космос',
    description: 'Реалистичная 3D-реконструкция миссии «Аполлон-11»: посадка лунного модуля «Орёл» в Море Спокойствия и первый шаг Нила Армстронга.',
    model: 'Antigravity geminy 4 neon high',
    prompt: 'Создай html страницу с 3D графикой с реалистичной графикой полета на на луну корабля апполон, С ПЕРВЫМ ПРИлунением.',
    href: './projects/apollo-11-landing/',
    cover: './projects/apollo-11-landing/cover.jpg',
    accent: '#f59e0b',
  },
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
    id: 'solar-system',
    title: 'Гелиос — живая 3D Солнечная система',
    type: 'video',
    tag: '3D-Визуализация · Космос',
    description: 'Интерактивная 3D-модель Солнечной системы с реальными эфемеридами: Земля с днём/ночью и облаками, 88 созвездий, кометы и зонды.',
    model: 'kimi-k3',
    prompt: 'Красивая 3D анимация солнечной системы, Можно вращать, включать отображение созвездий. У земли реальный глобус и реальная анимация смены дня и ночи. Можно включать кометы, спутники самые известные. Координаты планет, луны, комет, спутников улетевших далеко от земли учитывают их реальное расположение на выбранную дату.',
    href: './projects/solar-system/',
    cover: './projects/solar-system/cover.jpg',
    accent: '#38bdf8',
  },
  {
    id: 'prince-of-persia',
    title: 'Принц Персии — Песок и сталь',
    type: 'game',
    tag: '2D-Платформер · Мобильная',
    description: 'Мобильное браузерное приключение в стиле классического Принца Персии: акробатика, фехтование, 3 главы дворца и перемотка времени.',
    model: 'kimi-k3.1-pro-max',
    prompt: 'Браузерная игра для мобильных телефонов, Принц Персии',
    href: './projects/prince-of-persia/',
    cover: './projects/prince-of-persia/cover.jpg',
    accent: '#e8b86d',
  },
  {
    id: 'aeronaut',
    title: 'AERONAUT — Высший пилотаж',
    type: 'game',
    tag: '3D-Авиасимулятор',
    description: 'Учебный 3D-полёт на EXTRA 330LX в швейцарских Альпах: бочка, мёртвая петля, Иммельман, переворот и Кубинская восьмёрка.',
    model: 'gpt-6-astra-max',
    prompt: '3D html игра про самолет, который должен показывать разные фигуры высшего пилотажа',
    href: './projects/aeronaut/',
    cover: './projects/aeronaut/cover.jpg',
    accent: '#f97316',
  },
  {
    id: 'zombie-td-claude',
    title: 'Мёртвый рубеж — люди против зомби',
    type: 'game',
    tag: '2D Tower Defense',
    description: 'Оборона убежища выживших от орды мертвецов: 12 бойцов с разным оружием, 9 видов зомби, 5 секторов и 3 сложности.',
    model: 'claude-fable-5.2-high',
    prompt: 'Хочу свою html игру в стиле tower defence, пусть будут люди против зомби, куча разных вариантов вооружения у башен, и чтобы было несколько уровней.',
    href: './projects/zombie-td-claude/',
    cover: './projects/zombie-td-claude/cover.jpg',
    accent: '#f5c518',
  },
  {
    id: 'zombie-td',
    title: 'БАСТИОН 3D — Оборона от зомби',
    type: 'game',
    tag: '3D Tower Defense',
    description: 'Тактическая 3D-оборона базы от волн зомби: 8 видов башен с улучшениями, 4 локации и авиаудары.',
    model: 'gemini-4-neon',
    prompt: 'Хочу свою html игру в стиле tower defence, пусть будут люди против зомби, куча разных вариантов вооружения у башен, и чтобы было несколько уровней. Игра в 3d. Графика отличная.',
    href: './projects/zombie-td/',
    cover: './projects/zombie-td/cover.jpg',
    accent: '#fbbf24',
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
