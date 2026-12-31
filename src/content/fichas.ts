// Presentación editorial de cada ficha (/{idioma}/books/{slug}).
// `vive`: la situación con la que la persona se reconoce. Describe lo que vive; no promete resultados.
// `descripcion` y `momento` (grupo de la biblioteca) están en fichas.json, que también usa scripts/prerender/books.mjs.
// `sigue`: lecturas que continúan la conversación, en orden. Solo slugs que existen en la tabla `books` o en libros-propios.json.
import type { Language } from '@/i18n';
import { publicSlug } from '@/lib/bookTitles';
import TEXTOS from './fichas.json';

export type Momento = 'lejos' | 'duele' | 'limites' | 'camino' | 'trabajo';

interface Ficha {
  momento?: Momento;
  descripcion?: Record<Language, string>;
  vive?: Record<Language, string>;
  sigue?: string[];
  /** Páginas y comienzo gratuito por idioma, para libros de la tabla con edición nueva (los propios los llevan en libros-propios.json). */
  paginas?: number;
  muestra?: Record<Language, string>;
}

const FICHAS: Record<string, Ficha> = {
  'como-decir-no-sin-culpa': {
    vive: {
      es: 'Decir sí a todo te está agotando. Decir no te hace sentir culpa.',
      en: 'Saying yes to everything is wearing you out. Saying no makes you feel guilty.',
      fr: 'Dire oui à tout t’épuise. Dire non te fait culpabiliser.',
      pt: 'Dizer sim a tudo está te esgotando. Dizer não te faz sentir culpa.',
    },
    sigue: ['cosas-que-no-sabias', 'no-te-muevas-por-mi', 'heridas-invisibles'],
  },
  'cuando-el-miedo-te-encerro': {
    vive: {
      es: 'Cuando el refugio se volvió una jaula.',
      en: 'When the shelter became a cage.',
      fr: 'Quand le refuge est devenu une cage.',
      pt: 'Quando o refúgio virou uma gaiola.',
    },
    sigue: ['heridas-invisibles', 'sabia-a-donde-queria-llegar', 'abrazos'],
  },
  'cuidar-tu-mente': {
    vive: {
      es: 'Emprender y sostenerlo todo sin quemarte por dentro.',
      en: 'Building something and holding it all together without burning out inside.',
      fr: 'Entreprendre et tout porter sans te consumer de l’intérieur.',
      pt: 'Empreender e sustentar tudo sem se queimar por dentro.',
    },
    sigue: ['como-decir-no-sin-culpa', 'sensacion-de-ir-en-automatico', 'mas-alla-de-la-pantalla'],
  },
  'de-invisible-a-referente': {
    vive: {
      es: 'Tener algo valioso que decir y que nadie lo vea.',
      en: 'Having something valuable to say and no one seeing it.',
      fr: 'Avoir quelque chose de précieux à dire et que personne ne le voie.',
      pt: 'Ter algo valioso a dizer e ninguém ver.',
    },
    sigue: ['tu-marca-no-puede-serlo', 'pesa-mas-la-simpatia', 'guia-seo-ia'],
  },
  'el-tiempo-no-pudo-borrar': {
    vive: {
      es: 'Lo que heredamos, lo que callamos y lo que seguimos cargando.',
      en: 'What we inherit, what we keep silent and what we still carry.',
      fr: 'Ce dont nous héritons, ce que nous taisons et ce que nous portons encore.',
      pt: 'O que herdamos, o que calamos e o que ainda carregamos.',
    },
    sigue: ['heridas-invisibles', 'mi-amigo-fiel', 'abrazos'],
  },
  'heridas-invisibles': {
    vive: {
      es: 'Algo dentro de ti parece frenarte, aunque te esfuerzas tanto.',
      en: 'Something inside seems to hold you back, no matter how hard you try.',
      fr: 'Quelque chose en toi semble te freiner, malgré tous tes efforts.',
      pt: 'Algo dentro de você parece te frear, embora você se esforce tanto.',
    },
    sigue: ['espejos', 'el-tiempo-no-pudo-borrar', 'cuando-el-miedo-te-encerro'],
  },
  'mas-alla-de-la-pantalla': {
    vive: {
      es: 'Conexión todo el día y, aun así, cada vez más distancia.',
      en: 'Connected all day and, even so, further and further away.',
      fr: 'Une connexion toute la journée et, pourtant, toujours plus de distance.',
      pt: 'Conexão o dia todo e, ainda assim, cada vez mais distância.',
    },
    sigue: ['brainrot', 'sensacion-de-ir-en-automatico', 'reflexiones-para-reconectar-contigo-mismo'],
  },
  'mi-amigo-fiel': {
    vive: {
      es: 'Para quienes aman, o amaron, a un perro.',
      en: 'For those who love, or loved, a dog.',
      fr: 'Pour celles et ceux qui aiment, ou ont aimé, un chien.',
      pt: 'Para quem ama, ou amou, um cachorro.',
    },
    sigue: ['el-tiempo-no-pudo-borrar', 'abrazos', 'susurros'],
  },
  'no-se-que-hacer-con-mi-vida': {
    vive: {
      es: 'Sentirte sin rumbo aunque todo parezca estar bien.',
      en: 'Feeling adrift even though everything seems fine.',
      fr: 'Te sentir sans cap alors que tout semble aller bien.',
      pt: 'Sentir-se sem rumo mesmo que tudo pareça bem.',
    },
    sigue: ['sabia-a-donde-queria-llegar', 'sensacion-de-ir-en-automatico', 'nunca-pares-de-sonar'],
  },
  'cosas-que-no-sabias': {
    vive: {
      es: 'Estás pendiente de que todos estén bien, y ya no recuerdas qué quieres tú.',
      en: 'You make sure everyone else is all right, and you no longer remember what you want.',
      fr: 'Tu veilles à ce que tout le monde aille bien, et tu ne sais plus ce que tu veux, toi.',
      pt: 'Você cuida para que todos estejam bem, e já não lembra o que você quer.',
    },
    sigue: ['como-decir-no-sin-culpa', 'heridas-invisibles', 'porque-lo-escribi'],
  },
  'fracases-o-no': {
    vive: {
      es: 'Algo no salió, y contestaste «todo bien».',
      en: 'Something didn’t work out, and you said “all good.”',
      fr: 'Quelque chose n’a pas marché, et tu as répondu « tout va bien ».',
      pt: 'Algo não deu certo, e você respondeu “tudo bem”.',
    },
    sigue: ['sabia-a-donde-queria-llegar', 'no-se-que-hacer-con-mi-vida', 'heridas-invisibles'],
  },
  'no-te-muevas-por-mi': {
    vive: {
      es: 'Explicar lo que te pasa una y otra vez, y que nadie se mueva.',
      en: 'Explaining what you’re going through again and again, and no one moving.',
      fr: 'Expliquer ce qui t’arrive encore et encore, et que personne ne bouge.',
      pt: 'Explicar o que acontece com você várias vezes, e ninguém se mexer.',
    },
    sigue: ['como-decir-no-sin-culpa', 'la-verdadera-pregunta-debajo-de-las-palabras', 'pesa-mas-la-simpatia'],
  },
  'nunca-pares-de-sonar': {
    vive: {
      es: 'Lo bueno no siempre es suficiente cuando sabes que puedes más.',
      en: 'Good is not always enough when you know you have more in you.',
      fr: 'Le bien ne suffit pas toujours quand tu sais que tu peux plus.',
      pt: 'O bom nem sempre basta quando você sabe que pode mais.',
    },
    sigue: ['sabia-a-donde-queria-llegar', 'lidiar-contra-la-derrota', 'no-se-que-hacer-con-mi-vida'],
  },
  'la-verdadera-pregunta-debajo-de-las-palabras': {
    vive: {
      es: 'Hablar veinte minutos con alguien y sentir que no se encontraron.',
      en: 'Talking with someone for twenty minutes and feeling you never met.',
      fr: 'Parler vingt minutes avec quelqu’un et sentir que vous ne vous êtes pas rencontrés.',
      pt: 'Conversar vinte minutos com alguém e sentir que vocês não se encontraram.',
    },
    sigue: ['porque-lo-escribi', 'no-te-muevas-por-mi', 'como-decir-no-sin-culpa'],
  },
  'lidiar-contra-la-derrota': {
    vive: {
      es: 'Después de un golpe fuerte, cómo volver a decidir con claridad.',
      en: 'After a hard blow, how to decide clearly again.',
      fr: 'Après un coup dur, comment décider à nouveau avec clarté.',
      pt: 'Depois de um golpe forte, como voltar a decidir com clareza.',
    },
    sigue: ['fracases-o-no', 'sabia-a-donde-queria-llegar', 'tu-marca-no-puede-serlo'],
  },
  'pesa-mas-la-simpatia': {
    vive: {
      es: 'Lo que la gente recuerda de ti pesa más que lo que dijiste.',
      en: 'What people remember about you weighs more than what you said.',
      fr: 'Ce que les gens retiennent de toi pèse plus que ce que tu as dit.',
      pt: 'O que as pessoas lembram de você pesa mais do que o que você disse.',
    },
    sigue: ['de-invisible-a-referente', 'lidiar-contra-la-derrota', 'tu-marca-no-puede-serlo'],
  },
  'porque-lo-escribi': {
    vive: {
      es: 'Ese mensaje que escribes, borras y vuelves a empezar.',
      en: 'That message you write, delete and start again.',
      fr: 'Ce message que tu écris, effaces et recommences.',
      pt: 'Aquela mensagem que você escreve, apaga e recomeça.',
    },
    sigue: ['la-verdadera-pregunta-debajo-de-las-palabras', 'heridas-invisibles', 'el-tiempo-no-pudo-borrar'],
  },
  'sabia-a-donde-queria-llegar': {
    vive: {
      es: 'Tener claro el destino y no ver el camino.',
      en: 'Knowing the destination and not seeing the way.',
      fr: 'Connaître la destination et ne pas voir le chemin.',
      pt: 'Ter claro o destino e não ver o caminho.',
    },
    sigue: ['fracases-o-no', 'no-se-que-hacer-con-mi-vida', 'nunca-pares-de-sonar'],
  },
  'sensacion-de-ir-en-automatico': {
    vive: {
      es: 'Tu cuerpo sigue, pero tú ya no estás ahí.',
      en: 'Your body keeps going, but you are no longer there.',
      fr: 'Ton corps continue, mais toi, tu n’es plus là.',
      pt: 'Seu corpo continua, mas você já não está ali.',
    },
    sigue: ['mas-alla-de-la-pantalla', 'no-se-que-hacer-con-mi-vida', 'reflexiones-para-reconectar-contigo-mismo'],
  },
  'tu-marca-no-puede-serlo': {
    vive: {
      es: 'Por qué muchos proyectos en internet no conectan, y cómo comunicar con verdad.',
      en: 'Why many online projects fail to connect, and how to communicate with truth.',
      fr: 'Pourquoi tant de projets en ligne ne touchent personne, et comment communiquer avec vérité.',
      pt: 'Por que muitos projetos na internet não conectam, e como comunicar com verdade.',
    },
    sigue: ['de-invisible-a-referente', 'guia-seo-ia', 'pesa-mas-la-simpatia'],
  },
};

export const getFicha = (slug?: string): Ficha => {
  const key = publicSlug(slug).toLowerCase();
  return { ...FICHAS[key], ...(TEXTOS as Record<string, Ficha>)[key] };
};
