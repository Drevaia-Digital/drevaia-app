// Portadas provisionales para libros cuya portada tiene erratas, otro título, o no lleva título ni autora.
// Uso: FUENTES=<carpeta node_modules con @fontsource> node scripts/portadas/portadas.cjs
// Requiere Playwright y un conversor (cwebp o Pillow). Deja PNG de 1024×1536 en public/images/books/tipo/;
// hay que convertirlos a <slug>-<idioma>.webp y borrar los PNG. SOLO=<slug,slug> limita los libros.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = path.resolve(__dirname, '../../public/images/books/tipo');
const F = process.env.FUENTES || '';
const face = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(F, f)).toString('base64')})}`;
const css = F ? face('Playfair Display', 600, '@fontsource/playfair-display/files/playfair-display-latin-600-normal.woff2') + face('Montserrat', 500, '@fontsource/montserrat/files/montserrat-latin-500-normal.woff2') : '';

const oro = 'fill="none" stroke="url(#o)" stroke-linecap="round" stroke-linejoin="round"', tinta = 'fill="none" stroke="#5a4438" stroke-linecap="round" stroke-linejoin="round"';
const rings = Array.from({ length: 9 }, (_, i) => {
  const r = 34 + i * 27, a = -90 + i * 23, g = 40 + (i % 3) * 16, p = (d) => [360 + r * Math.cos(d * Math.PI / 180), 330 + r * 1.16 * Math.sin(d * Math.PI / 180)].map((n) => n.toFixed(1)).join(' ');
  return `<path d="M${p(a)}A${r} ${(r * 1.16).toFixed(1)} 0 1 1 ${p(a - g)}" ${i === 5 ? oro + ' stroke-width="9"' : tinta + ' stroke-width="4.5"'}/>`;
}).join('');
const ARTE = {
  // la autorización que se firma a sí misma: la rúbrica dorada se sale del papel
  'cosas-que-no-sabias': `<path d="M150 40H470L570 140V600H150Z" fill="#fffaf0" stroke="#5a4438" stroke-width="6" stroke-linejoin="round"/><path d="M470 40V140H570Z" fill="#efe2cb" stroke="#5a4438" stroke-width="5" stroke-linejoin="round"/><path d="M206 128H400M206 214H514M206 278H514M206 342H440" ${tinta} stroke-width="5" opacity=".55"/><path d="M206 520H514" ${tinta} stroke-width="4" stroke-dasharray="2 14"/><path d="M212 500C250 380 300 390 284 460S236 540 300 500 350 420 366 462 350 520 398 486 436 440 452 474 500 500 548 430 600 352 668 336 656 386 596 420 604 356 650 262 706 196" ${oro} stroke-width="12"/>`,
  // tres piedras sobre el agua en calma: la última ya tiene luz
  '3-pasos-para-volver-a-ti': `<path d="M326 262A144 144 0 0 1 614 262Z" fill="url(#o)"/><path d="M470 84V44M344 136L316 108M596 136L624 108M292 210L254 196M648 210L686 196" ${oro} stroke-width="8"/><path d="M20 262H700" ${tinta} stroke-width="5"/><path d="M400 300H540M426 334H514" ${oro} stroke-width="8"/><g ${tinta} stroke-width="4.5"><path d="M330 412Q440 450 552 412M118 512Q256 558 392 512M196 668Q372 716 552 668" stroke-width="4" opacity=".6"/><path d="M346 392C342 366 392 352 444 352S540 366 536 392 492 416 440 416 350 414 346 392Z" fill="url(#o)"/><path d="M140 484C134 450 196 434 256 434S372 452 368 484 316 516 252 516 146 512 140 484Z" fill="#efe2cb"/><path d="M222 628C214 582 292 562 374 562S530 586 526 628 456 672 370 672 230 664 222 628Z" fill="#efe2cb"/><path d="M270 600Q300 586 340 584M178 460Q200 450 226 449M384 372Q400 366 420 365" stroke-width="4" opacity=".7"/></g>`,
  // todo lo que llega se detiene en un borde: detrás queda sitio para ti
  'como-decir-no-sin-culpa': `<path d="M20 120C150 110 240 160 362 172M10 236C120 250 210 226 312 252M30 341C130 331 200 351 292 341M10 446C120 432 210 456 312 430M20 562C150 572 240 520 362 510" ${tinta} stroke-width="5"/><path d="M532 96A250 250 0 0 0 532 586" ${oro} stroke-width="15"/><circle cx="590" cy="341" r="42" fill="url(#o)" stroke="#5a4438" stroke-width="4.5"/>`,
  // una cumbre y, encima, otra luz: siempre hay un poco más
  'nunca-pares-de-sonar': `<circle cx="470" cy="150" r="74" fill="url(#o)"/><path d="M40 600L250 300 340 420 470 250 690 600Z" fill="#efe2cb" stroke="#5a4438" stroke-width="6" stroke-linejoin="round"/><path d="M130 640C220 610 200 540 290 520S330 440 400 420 430 320 470 262" ${oro} stroke-width="9" stroke-dasharray="2 24"/><path d="M20 600H700" ${tinta} stroke-width="5"/>`,
  // la luna y su reflejo en calma
  'reflexiones-para-reconectar-contigo-mismo': `<path d="M418 92A128 128 0 1 0 470 300 104 104 0 1 1 418 92Z" fill="url(#o)" stroke="#5a4438" stroke-width="5" stroke-linejoin="round"/><path d="M70 420H650M150 474H570M225 528H495M290 582H430" ${tinta} stroke-width="5"/><path d="M300 420H430M320 474H410M335 528H392" ${oro} stroke-width="12"/>`,
  // entre muchos círculos apenas dibujados, uno se ve
  'de-invisible-a-referente': Array.from({ length: 25 }, (_, i) => { const x = 120 + (i % 5) * 120, y = 90 + Math.floor(i / 5) * 120; return i === 13 ? `<circle cx="${x}" cy="${y}" r="52" fill="url(#o)" stroke="#5a4438" stroke-width="5"/>` : `<circle cx="${x}" cy="${y}" r="36" ${tinta} stroke-width="3.5" stroke-dasharray="${3 + (i % 3) * 4} 13" opacity="${(0.45 + (i % 4) * 0.13).toFixed(2)}"/>`; }).join(''),
  // una grieta cruza el espejo, y la luz entra igual
  'espejos': `<path d="M360 40C520 40 596 170 596 330S520 620 360 620 124 490 124 330 200 40 360 40Z" fill="#fffaf0" stroke="url(#o)" stroke-width="20"/><path d="M360 84C488 84 552 196 552 330S488 576 360 576 168 464 168 330 232 84 360 84Z" fill="#f1e3c8" stroke="#5a4438" stroke-width="4"/><path d="M206 440L430 104M250 500L510 170" fill="none" stroke="#fffdf6" stroke-width="26" stroke-linecap="round" opacity=".85"/><path d="M470 122L424 226 458 272 380 356 404 416 330 470 338 574" ${tinta} stroke-width="5"/><path d="M424 226L356 214M380 356L300 330M404 416L484 446" ${tinta} stroke-width="3.5"/><circle cx="380" cy="356" r="19" fill="url(#o)"/>`,
  // el desplazamiento sin fin que por fin se detiene en un punto
  'brainrot': `<path d="M70 90C250 20 470 160 650 90M70 170C250 100 470 240 650 170M70 250C250 180 470 320 650 250M70 330C250 270 470 390 650 330" ${tinta} stroke-width="5"/><path d="M70 410C250 370 470 445 650 410M70 490C250 474 470 506 650 490" ${tinta} stroke-width="4" opacity=".6"/><path d="M70 590H650" ${oro} stroke-width="11"/><circle cx="360" cy="590" r="38" fill="url(#o)" stroke="#5a4438" stroke-width="4.5"/>`,
  // una taza caliente: descansar también cuenta
  'cuidar-tu-mente': `<path d="M150 320H530V430Q530 580 340 580T150 430Z" fill="#f1e3c8" stroke="#5a4438" stroke-width="6" stroke-linejoin="round"/><path d="M530 356Q640 350 634 430T514 498" ${tinta} stroke-width="6"/><path d="M90 624H590" ${tinta} stroke-width="5"/><path d="M250 262C210 210 290 180 250 120S290 50 270 30M350 262C310 210 390 180 350 120S390 50 370 30M450 262C410 210 490 180 450 120S490 50 470 30" ${oro} stroke-width="10"/><path d="M150 320H530" ${oro} stroke-width="14"/>`,
  // la pantalla queda atrás y se abre un horizonte
  'mas-alla-de-la-pantalla': `<rect x="214" y="40" width="292" height="560" rx="44" fill="#fffaf0" stroke="#5a4438" stroke-width="7"/><circle cx="360" cy="330" r="92" fill="url(#o)"/><path d="M20 372C130 330 240 410 360 372S590 330 700 372" ${oro} stroke-width="10"/><path d="M20 442C130 408 240 472 360 442S590 408 700 442M60 506C160 480 260 530 360 506S560 480 660 506" ${tinta} stroke-width="5"/><path d="M322 72H398" ${tinta} stroke-width="6"/>`,
  // una voz muy baja que se abre en ondas
  'susurros': `<circle cx="160" cy="340" r="34" fill="url(#o)" stroke="#5a4438" stroke-width="4.5"/><path d="M236 250Q292 340 236 430" ${oro} stroke-width="12"/><path d="M320 200Q404 340 320 480" ${tinta} stroke-width="6"/><path d="M406 150Q518 340 406 530" ${tinta} stroke-width="5" opacity=".8"/><path d="M494 104Q632 340 494 576" ${tinta} stroke-width="4" stroke-dasharray="3 17" opacity=".75"/>`,
  // dos círculos que se abrazan: donde se encuentran hay luz
  'abrazos': `<path d="M360 185A178 178 0 0 1 360 495A178 178 0 0 1 360 185Z" fill="url(#o)"/><circle cx="272" cy="340" r="178" ${tinta} stroke-width="8"/><circle cx="448" cy="340" r="178" ${oro} stroke-width="13"/><path d="M212 340A60 60 0 0 1 240 290M508 340A60 60 0 0 1 480 390" ${tinta} stroke-width="5"/>`,
  // entre muchas líneas de resultados, la lupa se detiene en una
  'guia-seo-ia': `<path d="M90 110H560M90 200H480M90 400H440M90 490H520M90 580H400" ${tinta} stroke-width="7" opacity=".55"/><path d="M90 300H370" ${oro} stroke-width="18"/><circle cx="430" cy="300" r="142" fill="#fffaf0" fill-opacity=".45" stroke="#5a4438" stroke-width="9"/><path d="M534 404L650 520" ${tinta} stroke-width="22"/><path d="M430 226L448 282 504 300 448 318 430 374 412 318 356 300 412 282Z" fill="url(#o)" stroke="#5a4438" stroke-width="4" stroke-linejoin="round"/>`,
  // el camino aparece a medida que se anda hacia la estrella
  'sabia-a-donde-queria-llegar': `<path d="M500 60L520 118 580 138 520 158 500 216 480 158 420 138 480 118Z" fill="url(#o)" stroke="#5a4438" stroke-width="4" stroke-linejoin="round"/><path d="M170 650C330 620 90 520 230 460S420 430 400 372" ${oro} stroke-width="14"/><path d="M392 330C380 296 440 286 472 250" ${tinta} stroke-width="8" stroke-dasharray="1 25"/><circle cx="400" cy="372" r="17" fill="#5a4438"/><path d="M40 650H680" ${tinta} stroke-width="5"/>`,
  // una pluma que sigue escribiendo sobre lo borrado
  'el-tiempo-no-pudo-borrar': `<path d="M600 40C430 80 330 210 296 420 460 370 600 240 600 40Z" fill="url(#o)" stroke="#5a4438" stroke-width="6" stroke-linejoin="round"/><path d="M552 104C440 210 340 340 262 540M400 262L340 250M452 200L396 180M372 330L470 322M424 256L532 238" ${tinta} stroke-width="5"/><path d="M262 540C330 500 370 580 430 540S540 520 610 548" ${oro} stroke-width="8"/><path d="M110 600H500M110 648H400" ${tinta} stroke-width="5" stroke-dasharray="3 17" opacity=".6"/>`,
  // el camino roto que sigue hasta la luz
  'lidiar-contra-la-derrota': `<circle cx="360" cy="235" r="118" fill="url(#o)" opacity=".9"/><path d="M20 352H700" ${tinta} stroke-width="4"/><path d="M318 352L120 660M402 352L600 660" ${tinta} stroke-width="4"/><path d="M360 352l-10 40 26 34-40 48 58 44-74 56 40 86" ${oro} stroke-width="10"/>`,
  // una huella: identidad que no se copia
  'tu-marca-no-puede-serlo': rings,
  // una piedra grande pesa menos que un gesto pequeño
  'pesa-mas-la-simpatia': `<path d="M360 150V610M270 610H450" ${tinta} stroke-width="6"/><path d="M130 232L590 348" ${tinta} stroke-width="6"/><circle cx="360" cy="290" r="13" fill="#5a4438"/><path d="M130 232L62 372H198ZM590 348L522 488H658Z" ${tinta} stroke-width="3.5"/><path d="M52 372H208Q196 424 130 424T52 372ZM512 488H668Q656 540 590 540T512 488Z" fill="#efe2cb" stroke="#5a4438" stroke-width="4.5"/><path d="M74 370C62 308 92 262 134 268S206 322 188 370Z" fill="#cdbca3" stroke="#5a4438" stroke-width="4"/><circle cx="590" cy="460" r="25" fill="url(#o)"/>`,
  // una grieta en el papel, cosida con hilo de oro
  'heridas-invisibles': `<path d="M362 60C330 150 402 210 352 300S396 470 346 640C380 480 336 400 384 306S352 170 362 60Z" fill="#8f7762" opacity=".55"/>${[120, 190, 262, 334, 406, 478, 550].map((y, i) => `<path d="M${308 + (i % 2) * 14} ${y + 16}L${412 + (i % 2) * 10} ${y - 14}" ${oro} stroke-width="8"/>`).join('')}`,
  // un hilo enredado que encuentra una línea
  'no-se-que-hacer-con-mi-vida': `<path d="M96 610C40 470 250 430 300 520S130 640 150 500 330 330 400 430 240 600 220 450 420 250 470 350 330 520 300 400 380 270 420 300" ${tinta} stroke-width="6"/><path d="M420 300C470 330 500 250 540 190S610 90 640 60" ${oro} stroke-width="11"/><circle cx="640" cy="60" r="20" fill="url(#o)"/>`,
  // una puerta entornada: la luz ya está ahí
  'cuando-el-miedo-te-encerro': `<path d="M210 620V60H510V620" ${tinta} stroke-width="7"/><path d="M60 620H660" ${tinta} stroke-width="5"/><path d="M438 64H506V620H438Z" fill="url(#o)" opacity=".9"/><path d="M438 620H506L640 676H470Z" fill="url(#o)" opacity=".38"/><path d="M214 64L438 98V588L214 620Z" fill="#efe2cb" stroke="#5a4438" stroke-width="6" stroke-linejoin="round"/><circle cx="408" cy="346" r="11" fill="#5a4438"/>`,
  // todos los días iguales, hasta que uno se mueve
  'sensacion-de-ir-en-automatico': Array.from({ length: 35 }, (_, i) => { const x = 108 + (i % 7) * 84, y = 76 + Math.floor(i / 7) * 128; return i === 24 ? `<path d="M${x - 26} ${y + 72}L${x + 30} ${y - 12}" ${oro} stroke-width="13"/>` : `<path d="M${x} ${y}V${y + 78}" ${tinta} stroke-width="7"/>`; }).join(''),
};
// Fotografía de la portada original; el texto antiguo queda bajo la luz de la parte superior.
const FOTO = { 'mi-amigo-fiel': 'mi-amigo-fiel.webp' };
const foto = (slug) => `data:image/webp;base64,${fs.readFileSync(path.join(OUT, '..', FOTO[slug])).toString('base64')}`;
const LIBROS = {
  'cosas-que-no-sabias': { es: ['Cosas que no sabías que te hacían libre', 'Siete permisos para volver a ti'], en: ['Things You Didn’t Know Set You Free', 'Seven permissions to return to yourself'], fr: ['Ces choses que tu ignorais et qui te rendaient libre', 'Sept permissions pour revenir à toi'], pt: ['Coisas que você não sabia que te libertavam', 'Sete permissões para voltar a você'] },
  'espejos': { es: ['Espejos', 'Para tu herida'], en: ['Mirrors for Your Wound', 'What others stir in you'], fr: ['Miroirs de l’âme', 'Quand ta blessure te parle'], pt: ['Espelhos', 'Quando sua ferida fala com você'] },
  '3-pasos-para-volver-a-ti': {
    es: ['3 pasos para volver a ti', 'Después del dolor'],
    en: ['3 Steps to Return to Yourself', 'After the pain'],
    fr: ['3 pas pour revenir à toi', 'Après la douleur'],
    pt: ['3 passos para voltar a você', 'Depois da dor'],
  },
  'como-decir-no-sin-culpa': { es: ['Decir no sin culpa', 'El poder de elegirte'], en: ['How to Say No Without Guilt', 'The power of choosing yourself'], fr: ['Comment dire non sans culpabilité', 'Le pouvoir de te choisir'], pt: ['Como dizer não sem culpa', 'O poder de escolher você'] },
  'nunca-pares-de-sonar': {
    es: ['Nunca pares de soñar', 'Hasta que lo bueno sea mejor, y lo mejor, excelente'],
    en: ['Never Stop Dreaming', 'Until good becomes better, and better becomes excellent'],
    fr: ['N’arrêtez jamais de rêver', 'Jusqu’à ce que le bon devienne meilleur, et le meilleur, excellent'],
    pt: ['Nunca pare de sonhar', 'Até que o bom seja melhor, e o melhor, excelente'],
  },
  'reflexiones-para-reconectar-contigo-mismo': {
    es: ['Reflexiones para reconectar contigo mismo', 'Un regalo para leer a tu ritmo'],
    en: ['Reflections to Reconnect with Yourself', 'A gift to read at your own pace'],
    fr: ['Réflexions pour se reconnecter à soi-même', 'Un cadeau à lire à ton rythme'],
    pt: ['Reflexões para se reconectar consigo mesmo', 'Um presente para ler no seu ritmo'],
  },
  'de-invisible-a-referente': {
    es: ['De invisible a referente', 'Arquitectura estratégica para tu identidad digital'],
    en: ['From Invisible to Authority', 'Strategic architecture for your digital identity'],
    fr: ['De l’invisible à la référence', 'Architecture stratégique pour ton identité numérique'],
    pt: ['De invisível a referência', 'Arquitetura estratégica para a sua identidade digital'],
  },
  'sabia-a-donde-queria-llegar': {
    es: ['Sabía a dónde quería llegar…', 'pero no había caminos'],
    en: ['I Knew Where I Wanted to Go…', 'but there were no paths'],
    fr: ['Je savais où je voulais aller…', 'mais il n’y avait aucun chemin'],
    pt: ['Eu sabia onde queria chegar…', 'mas não havia caminhos'],
  },
  'el-tiempo-no-pudo-borrar': {
    es: ['Las cosas que el tiempo no pudo borrar', 'Crónicas del alma humana a través de la historia'],
    en: ['The Things That Time Could Not Erase', 'Chronicles of the human soul through history'],
    fr: ['Les choses que le temps n’a pas pu effacer', 'Chroniques de l’âme humaine à travers l’histoire'],
    pt: ['Coisas que o tempo não pôde apagar', 'Crônicas da alma humana através da história'],
  },
  'lidiar-contra-la-derrota': {
    es: ['Liderar contra la derrota', 'Manual de arquitectura mental para tiempos de colapso'],
    en: ['Leading Through Defeat', 'A manual of mental architecture for times of collapse'],
    fr: ['Mener face à la défaite', 'Manuel d’architecture mentale pour temps d’effondrement'],
    pt: ['Liderar contra a derrota', 'Manual de arquitetura mental para tempos de colapso'],
  },
  'tu-marca-no-puede-serlo': {
    es: ['La vida está llena de errores, tu marca no puede serlo', 'Storytelling, copywriting emocional y estrategia digital'],
    en: ['Life Is Full of Mistakes, Your Brand Can’t Be', 'Storytelling, emotional copywriting and digital strategy'],
    fr: ['La vie est pleine d’erreurs, votre marque ne peut pas l’être', 'Storytelling, copywriting émotionnel et stratégie digitale'],
    pt: ['A vida é cheia de erros, a sua marca não pode ser', 'Storytelling, copywriting emocional e estratégia digital'],
  },
  'brainrot': {
    es: ['Qué es el brainrot y cómo recuperar tu mente', 'Lo que el consumo digital constante hace con tu atención'],
    en: ['What Is Brainrot and How to Reclaim Your Mind', 'What constant scrolling does to your attention'],
    fr: ['Qu’est-ce que le brainrot et comment retrouver votre esprit', 'Ce que le défilement constant fait à votre attention'],
    pt: ['O que é o brainrot e como recuperar sua mente', 'O que o consumo digital constante faz com a sua atenção'],
  },
  'cuidar-tu-mente': {
    es: ['Cuidar tu mente no es un lujo', 'Para quien sostiene todo lo demás'],
    en: ['Taking Care of Your Mind Is Not a Luxury', 'For those who hold up everything else'],
    fr: ['Prendre soin de votre esprit n’est pas un luxe', 'Pour qui porte tout le reste'],
    pt: ['Cuidar da sua mente não é um luxo', 'Para quem sustenta todo o resto'],
  },
  'mas-alla-de-la-pantalla': {
    es: ['Más allá de la pantalla', 'Para recuperar presencia'],
    en: ['Beyond the Screen', 'Recovering presence'],
    fr: ['Au-delà de l’écran', 'Pour retrouver de la présence'],
    pt: ['Além da tela', 'Para recuperar presença'],
  },
  'susurros': {
    es: ['Susurros', 'Lo que tu alma dice cuando todo calla'],
    en: ['Whispers', 'What your soul says when all else is silent'],
    fr: ['Murmures de l’âme', 'Ce que ton âme dit quand tout se tait'],
    pt: ['Sussurros', 'O que a sua alma diz quando tudo se cala'],
  },
  'abrazos': {
    es: ['Abrazos para tu camino', 'Lecturas que acompañan'],
    en: ['Hugs for Your Path', 'Readings that keep you company'],
    fr: ['Des étreintes pour ton chemin', 'Des lectures qui accompagnent'],
    pt: ['Abraços para o seu caminho', 'Leituras que acompanham'],
  },
  'guia-seo-ia': {
    es: ['Guía SEO + IA', 'Para posicionar tu tienda, blog o marca personal'],
    en: ['SEO + AI Guide', 'To position your store, blog or personal brand'],
    fr: ['Guide SEO + IA', 'Pour positionner ta boutique, ton blog ou ta marque'],
    pt: ['Guia de SEO + IA', 'Para posicionar sua loja, blog ou marca pessoal'],
  },
  'pesa-mas-la-simpatia': {
    es: ['Pesa más la simpatía', 'Magnetismo personal, calor humano y conexión auténtica'],
    en: ['Likeability Weighs More', 'Personal magnetism, kindness and genuine connection'],
    fr: ['La sympathie pèse davantage', 'Magnétisme personnel, chaleur humaine et lien authentique'],
    pt: ['A simpatia pesa mais', 'Magnetismo pessoal, calor humano e conexão autêntica'],
  },
  'heridas-invisibles': {
    es: ['Heridas invisibles', 'Cómo están moldeando tu realidad'],
    en: ['Invisible Wounds', 'How they are shaping your reality'],
    fr: ['Blessures invisibles', 'Comment elles façonnent ta réalité'],
    pt: ['Feridas invisíveis', 'Como estão moldando sua realidade'],
  },
  'no-se-que-hacer-con-mi-vida': {
    es: ['No sé qué hacer con mi vida', 'Para salir del bloqueo interno y encontrar dirección'],
    en: ['I Don’t Know What to Do with My Life', 'For moving past the inner block and finding direction'],
    fr: ['Je ne sais pas quoi faire de ma vie', 'Pour sortir du blocage intérieur et trouver une direction'],
    pt: ['Não sei o que fazer com a minha vida', 'Para sair do bloqueio interno e encontrar direção'],
  },
  'cuando-el-miedo-te-encerro': {
    es: ['Cuando el miedo te encerró', 'Afuera está el mundo. Pero adentro también.'],
    en: ['Locked In by Fear', 'The world is out there. But it is in here too.'],
    fr: ['Quand la peur t’a enfermé', 'Le monde est dehors. Mais il est aussi dedans.'],
    pt: ['Quando o medo trancou você', 'O mundo está lá fora. Mas também está aqui dentro.'],
  },
  'sensacion-de-ir-en-automatico': {
    es: ['Sensación de ir en automático', 'Cómo volver a ti cuando llevas demasiado tiempo viviendo en automático'],
    en: ['Feeling on Autopilot', 'How to find yourself again after living on autopilot for too long'],
    fr: ['La sensation de vivre en pilote automatique', 'Comment te retrouver quand tu vis depuis trop longtemps en automatique'],
    pt: ['Sensação de viver no automático', 'Como voltar a você quando viveu tempo demais no automático'],
  },
  'mi-amigo-fiel': {
    es: ['Mi amigo fiel', 'Para quienes aman, o amaron, a un perro'],
    en: ['My Faithful Friend', 'For those who love, or loved, a dog'],
    fr: ['Mon ami fidèle', 'Pour celles et ceux qui aiment, ou ont aimé, un chien'],
    pt: ['Meu amigo fiel', 'Para quem ama, ou amou, um cachorro'],
  },
};
const html = (slug, [t, s]) => `<style>${css}
*{box-sizing:border-box;margin:0}body{width:1024px;height:1536px;overflow:hidden;position:relative;background:linear-gradient(155deg,#fffaf0,#f6ead4 55%,#e6d2b1);color:#3c2f2f;font-family:Montserrat,sans-serif;text-align:center}
.luz{position:absolute;inset:-20%;background:linear-gradient(112deg,transparent 30%,#fff9 31%,#fffc 43%,transparent 44%,transparent 47%,#fff9 48%,#fffb 60%,transparent 61%);filter:blur(16px)}
svg.g{position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply;opacity:.38}
main{position:absolute;inset:0;padding:112px 88px 96px;display:flex;flex-direction:column;align-items:center}
h1{font:600 ${t.length > 36 ? 84 : t.length > 27 ? 94 : t.length > 19 ? 104 : 118}px/1.06 "Playfair Display",serif;text-wrap:balance;letter-spacing:-.01em;font-variant-numeric:lining-nums}
p{font-size:33px;line-height:1.4;margin-top:28px;max-width:760px;text-wrap:balance;color:#5a4438}
.a{flex:1;min-height:0;width:100%;margin:36px 0 30px;filter:drop-shadow(0 10px 12px #7a5a3a30)}b{font-weight:500;font-size:37px;letter-spacing:.24em;padding-left:.24em}</style>
${FOTO[slug] ? `<style>.f{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.v{position:absolute;inset:0;background:linear-gradient(#fdf3dc 0 28%,#fdf3dce0 31%,#fdf3dc00 42%,#fdf3dc00 84%,#fdf3dcd0 100%)}main{padding-top:84px!important}p{margin-top:18px!important}</style><img class="f" src="${foto(slug)}"><div class="v"></div>` : '<div class="luz"></div>'}<svg class="g"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3"/><feColorMatrix values="0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .33 0 0 0 .42 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>
<main><h1>${t}</h1><p>${s}</p><svg class="a" viewBox="0 0 720 680"><defs><linearGradient id="o" gradientUnits="userSpaceOnUse" x1="100" y1="60" x2="620" y2="640"><stop stop-color="#e2bd62"/><stop offset=".5" stop-color="#b07d1f"/><stop offset="1" stop-color="#e8c878"/></linearGradient></defs>${ARTE[slug] || ''}</svg><b>NOA DREVAIA</b></main>`;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1536 } });
  for (const [slug, L] of Object.entries(LIBROS).filter(([k]) => !process.env.SOLO || process.env.SOLO.split(',').includes(k))) for (const [l, tx] of Object.entries(L)) {
    await p.setContent(html(slug, tx)); await p.evaluate(() => document.fonts.ready);
    const png = path.join(OUT, `${slug}-${l}.png`); await p.screenshot({ path: png });
    const c = await p.evaluate(() => [document.querySelector('h1').getBoundingClientRect().width, document.querySelector('.a').getBoundingClientRect().height]);
    if (c[1] < 480) console.warn('arte pequeño', slug, l, c);
  }
  await b.close();
})();
