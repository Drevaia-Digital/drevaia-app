import type { ReactNode } from "react";

type Lang = "es" | "en" | "fr" | "pt";

type Post = {
  slug: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  seoTitle?: Partial<Record<Lang, string>>;
  /**
   * Idiomas (distintos del español) con artículo completo. Los que no estén
   * marcados se sirven con `noindex` y fuera de hreflang hasta que existan.
   */
  translated?: Partial<Record<Lang, boolean>>;
  content: Record<Lang, ReactNode>;
};

export const posts: Post[] = [

 {
  slug: {
    es: "por-que-me-siento-vacio",
    en: "why-do-i-feel-empty",
    fr: "pourquoi-je-me-sens-vide",
    pt: "por-que-me-sinto-vazio",
  },

  title: {
    es: "¿Por qué me siento vacío?",
    en: "Why do I feel empty?",
    fr: "Pourquoi je me sens vide ?",
    pt: "Por que me sinto vazio?",
  },

  description: {
    es: "Sentir vacío emocional no significa que estés roto. Conoce sus causas, señales y 6 pasos para empezar a reconectar contigo.",
    en: "Feeling empty doesn't mean you're broken. Understand what emotional emptiness is, why it appears and how to start reconnecting with yourself.",
    fr: "Se sentir vide ne veut pas dire être brisé. Comprenez ce qu'est le vide émotionnel, pourquoi il apparaît et comment vous reconnecter à vous-même.",
    pt: "Sentir vazio não significa que você está quebrado. Entenda o que é o vazio emocional, por que ele aparece e como se reconectar consigo.",
  },

  seoTitle: {
    es: "¿Por qué me siento vacío? Causas y cómo salir | Drevaia",
    en: "Why Do I Feel Empty? Causes and How to Move Forward | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">A veces no falta nada afuera… y aun así sientes un hueco adentro.</p>

        <p className="mb-4">Tienes responsabilidades, personas, rutinas, incluso momentos buenos. Pero cuando todo se calma —por la noche, en un trayecto, un domingo por la tarde— aparece esa sensación difícil de explicar: vacío.</p>

        <p className="mb-4">Si llegaste aquí buscando una explicación, empecemos por lo esencial: sentir vacío no te convierte en alguien roto ni desagradecido. Es una señal. Y las señales se pueden entender.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Qué significa sentir vacío emocional?</h2>

        <p className="mb-4">El vacío emocional no es un diagnóstico. Es una experiencia que muchas personas describen con otras palabras: un hueco, estar apagado, vivir detrás de un vidrio, hacer todo bien y no sentir nada.</p>

        <p className="mb-4">No siempre se parece a la tristeza. Muchas veces es más bien una ausencia: ni mal ni bien, solo plano.</p>

        <p className="mb-4">En la mayoría de los casos no significa que estés roto. Significa que llevas demasiado tiempo desconectado de ti. Aprendiste a funcionar, a cumplir, a seguir… pero no necesariamente a escucharte.</p>

        <p className="mb-4">Es cierto que esta sensación también puede acompañar cuadros como la depresión o la ansiedad. Por eso, más abajo, te explicamos cuándo conviene hablar con un profesional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Razones frecuentes por las que te sientes vacío</h2>

        <p className="mb-4">No hay una sola causa, y casi nunca es solo una. Estas son las que más se repiten:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Vives para otros y no para ti.</strong> Atiendes, resuelves, sostienes. Tus necesidades quedan siempre para después, y “después” nunca llega.</li>
          <li><strong>Ignoras emociones pendientes.</strong> Un duelo que no hiciste, una rabia que no dijiste, un cansancio que no te permitiste. Lo que no se siente no desaparece: se acumula.</li>
          <li><strong>Te llenas de distracciones para no sentir.</strong> Pantallas, trabajo sin pausa, compras, compañía constante. Distraerse es humano; el problema es cuando es la única forma de no quedarte a solas contigo.</li>
          <li><strong>Has normalizado sobrevivir en automático.</strong> Levantarte, cumplir, acostarte, repetir. Con el tiempo la rutina deja de ser un apoyo y se vuelve una anestesia.</li>
          <li><strong>Perdiste conexión con lo que realmente deseas.</strong> Cuando llevas años eligiendo lo que “debes”, se hace difícil saber lo que quieres.</li>
        </ol>

        <p className="mb-4">También influyen los cambios de etapa: una ruptura, una pérdida, un cambio de ciudad o de trabajo, o haber logrado por fin algo que perseguías y sentir que no llenó lo que esperabas. Y a veces hay un componente físico —sueño insuficiente, agotamiento prolongado, ciertas condiciones de salud—, por eso conviene no descartar una revisión médica.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales comunes del vacío emocional</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Nada entusiasma de verdad, ni lo que antes sí.</li>
          <li>Sientes un cansancio interno constante, aunque duermas.</li>
          <li>Todo parece repetitivo, como si los días fueran copias.</li>
          <li>Buscas llenar algo sin saber qué es.</li>
          <li>Te cuesta sentir plenitud, incluso en momentos buenos.</li>
          <li>Estás con gente y te sientes lejos.</li>
          <li>Dices “estoy bien” por costumbre, no porque lo sientas.</li>
        </ul>

        <p className="mb-4">Si te reconoces en varias, no es una sentencia. Es información sobre cómo estás.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Vacío, tristeza y agotamiento: cómo distinguirlos</h2>

        <p className="mb-4">Se parecen, pero piden cosas distintas:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Tristeza:</strong> hay dolor, y suele tener un motivo reconocible. Pide ser expresada y acompañada.</li>
          <li><strong>Agotamiento:</strong> hay falta de energía por sobrecarga. Pide descanso real y menos exigencia.</li>
          <li><strong>Vacío:</strong> hay desconexión o falta de sentido, a veces sin motivo claro. Pide volver a escucharte y recuperar lo que te importa.</li>
        </ul>

        <p className="mb-4">Pueden mezclarse. Lo importante es que no tienes que tenerlo todo claro para empezar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo empezar a salir de ahí</h2>

        <p className="mb-4">No se trata de llenarte más. Se trata de volver a ti. Estos pasos son pequeños a propósito: lo pequeño se sostiene.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Ponle nombre a lo que sientes.</strong> Escribe en una frase cómo estás hoy, sin adornos. Nombrar baja la confusión.</li>
          <li><strong>Haz una pausa sin distracciones.</strong> Diez minutos al día sin pantalla: caminar, sentarte junto a una ventana, respirar. Al principio incomoda; es normal.</li>
          <li><strong>Recupera un deseo pequeño.</strong> Haz una lista de diez cosas que antes disfrutabas o que te dio curiosidad probar. Elige una y hazla esta semana, aunque no te apetezca mucho.</li>
          <li><strong>Cuida lo básico.</strong> Dormir, comer con regularidad, moverte, que te dé la luz del día. No es la solución completa, pero sin esto todo pesa más.</li>
          <li><strong>Habla con alguien de confianza.</strong> Decir “últimamente me siento vacío” en voz alta le quita poder al silencio.</li>
          <li><strong>Dale tiempo.</strong> El vacío se fue formando durante años. Salir de él también toma un proceso, no un día.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejercicio de diez minutos para esta noche</h2>

        <p className="mb-4">Toma papel y lápiz. Responde con honestidad, sin pensar si suena bien:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>¿Qué llevo tiempo ignorando?</li>
          <li>¿Qué me duele realmente?</li>
          <li>¿Qué necesito y no me permito?</li>
          <li>¿Estoy viviendo mi vida o sobreviviendo?</li>
          <li>Si nadie fuera a juzgarme, ¿qué me gustaría cambiar primero?</li>
        </ul>

        <p className="mb-4">No hace falta resolver nada. Léelo al día siguiente. Lo que se repite en tus respuestas suele señalar por dónde empezar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene pedir ayuda profesional</h2>

        <p className="mb-4">Escribirte, hacer pausas y hablar con alguien ayudan. Pero hay momentos en que acompañarte tú solo no alcanza. Consulta con un psicólogo, psiquiatra o médico si:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>El vacío dura más de dos semanas seguidas.</li>
          <li>Afecta tu trabajo, tus estudios o tus relaciones.</li>
          <li>Perdiste interés en casi todo, no solo en algunas cosas.</li>
          <li>Cambiaron mucho tu sueño o tu apetito.</li>
          <li>Sientes desesperanza que no se va.</li>
        </ul>

        <p className="mb-4">Si has pensado en hacerte daño o en quitarte la vida, busca ayuda ahora: llama a la línea de emergencias de tu país o a una línea de salud mental, o acércate a alguien que pueda acompañarte en este momento. No tienes que esperar a “estar peor” para pedir ayuda.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿Es normal sentir vacío aunque todo vaya bien en mi vida?</strong> Es más común de lo que se habla. Que por fuera todo esté en orden no garantiza que por dentro te sientas conectado; muchas veces ocurre justamente cuando por fin hay calma.</p>

        <p className="mb-4"><strong>¿El vacío emocional es lo mismo que la depresión?</strong> No necesariamente. El vacío es una experiencia; la depresión es un diagnóstico clínico que solo un profesional puede evaluar. Pueden coincidir, por eso es importante consultar si dura o te limita.</p>

        <p className="mb-4"><strong>¿Cuánto tarda en pasar?</strong> No hay un plazo fijo. Depende de su origen y de lo que cambies. Muchas personas notan un cambio cuando empiezan a escucharse con regularidad, pero es un proceso gradual.</p>

        <p className="mb-4"><strong>¿Cómo dejo de sentirme vacío rápido?</strong> No hay un atajo honesto. Lo que alivia de inmediato (distraerte, llenarte de actividad) suele devolver el vacío después. Lo que funciona es lento: volver a ti, paso a paso.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">Quizá no estás vacío.</p>

        <p className="mb-4">Quizá estás lleno de todo lo que no expresaste.</p>

        <p className="mb-4">Y sanar empieza cuando dejas de huir de ti.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres empezar con calma, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <p className="mb-4">Y si sientes que tu vacío tiene raíces más profundas, <strong>Heridas Invisibles</strong> te acompaña a entender cómo lo que viviste sigue moldeando lo que sientes hoy: <a href="https://payhip.com/b/Wz0IG" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Ver Heridas Invisibles</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/vivir-en-automatico" className="hover:text-[#c8964e]">Vivir en automático</a></li>
          <li><a href="/es/blog/como-sanar-heridas-emocionales" className="hover:text-[#c8964e]">Cómo sanar heridas emocionales</a></li>
          <li><a href="/es/blog/por-que-me-siento-perdido" className="hover:text-[#c8964e]">¿Por qué me siento perdido?</a></li>
          <li><a href="/es/blog/como-reconectar-contigo-mismo" className="hover:text-[#c8964e]">Cómo reconectar contigo mismo</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Sometimes nothing is missing on the outside… and yet you feel a hollow space inside.</p>

        <p className="mb-4">You have responsibilities, people, routines, even good moments. But when everything goes quiet —at night, on a commute, on a Sunday afternoon— that hard-to-explain feeling shows up: emptiness.</p>

        <p className="mb-4">If you came here looking for an explanation, let's start with the essentials: feeling empty does not make you broken or ungrateful. It is a signal. And signals can be understood.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What does it mean to feel emotionally empty?</h2>

        <p className="mb-4">Emotional emptiness is not a diagnosis. It is an experience that many people describe in other words: a hole, feeling switched off, living behind glass, doing everything right and feeling nothing.</p>

        <p className="mb-4">It does not always look like sadness. Often it is more of an absence: neither bad nor good, just flat.</p>

        <p className="mb-4">In most cases it does not mean you are broken. It means you have been disconnected from yourself for too long. You learned to function, to deliver, to keep going… but not necessarily to listen to yourself.</p>

        <p className="mb-4">It is true that this feeling can also accompany conditions such as depression or anxiety. That is why, further down, we explain when it is a good idea to talk to a professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common reasons you feel empty</h2>

        <p className="mb-4">There is no single cause, and it is almost never just one. These are the ones that come up most often:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>You live for others and not for yourself.</strong> You look after, solve, support. Your needs always wait for “later”, and “later” never comes.</li>
          <li><strong>You ignore pending emotions.</strong> A grief you never went through, an anger you never voiced, an exhaustion you never allowed yourself. What is not felt does not disappear: it accumulates.</li>
          <li><strong>You fill your life with distractions so you do not have to feel.</strong> Screens, nonstop work, shopping, constant company. Distraction is human; the problem is when it is the only way to avoid being alone with yourself.</li>
          <li><strong>You have normalized surviving on autopilot.</strong> Get up, deliver, go to bed, repeat. Over time the routine stops being a support and becomes an anesthetic.</li>
          <li><strong>You lost touch with what you really want.</strong> When you have spent years choosing what you “should”, it becomes hard to know what you want.</li>
        </ol>

        <p className="mb-4">Changes of stage also play a part: a breakup, a loss, a move or a job change, or finally achieving something you had been chasing and feeling that it did not fill what you expected. And sometimes there is a physical component —not enough sleep, prolonged exhaustion, certain health conditions— so it is worth not ruling out a medical check-up.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common signs of emotional emptiness</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Nothing truly excites you, not even what used to.</li>
          <li>You feel a constant inner tiredness, even when you sleep.</li>
          <li>Everything seems repetitive, as if the days were copies.</li>
          <li>You look for something to fill the gap without knowing what it is.</li>
          <li>It is hard to feel fulfilled, even in good moments.</li>
          <li>You are with people and feel far away.</li>
          <li>You say “I'm fine” out of habit, not because you feel it.</li>
        </ul>

        <p className="mb-4">If you recognize yourself in several of these, it is not a sentence. It is information about how you are doing.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Emptiness, sadness and exhaustion: how to tell them apart</h2>

        <p className="mb-4">They look alike, but they ask for different things:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Sadness:</strong> there is pain, and it usually has a recognizable reason. It asks to be expressed and accompanied.</li>
          <li><strong>Exhaustion:</strong> there is a lack of energy from overload. It asks for real rest and fewer demands.</li>
          <li><strong>Emptiness:</strong> there is disconnection or a lack of meaning, sometimes without a clear reason. It asks you to listen to yourself again and recover what matters to you.</li>
        </ul>

        <p className="mb-4">They can blend together. What matters is that you do not need to have it all figured out to begin.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to start moving out of it</h2>

        <p className="mb-4">It is not about filling yourself up more. It is about coming back to yourself. These steps are small on purpose: small things are sustainable.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Name what you feel.</strong> Write one plain sentence about how you are today. Naming reduces confusion.</li>
          <li><strong>Pause without distractions.</strong> Ten minutes a day without a screen: walk, sit by a window, breathe. It feels uncomfortable at first; that is normal.</li>
          <li><strong>Recover one small desire.</strong> List ten things you used to enjoy or were curious to try. Pick one and do it this week, even if you do not feel much like it.</li>
          <li><strong>Take care of the basics.</strong> Sleep, eat regularly, move, get daylight. It is not the whole solution, but without it everything weighs more.</li>
          <li><strong>Talk to someone you trust.</strong> Saying “lately I feel empty” out loud takes power away from the silence.</li>
          <li><strong>Give it time.</strong> The emptiness formed over years. Getting out of it is also a process, not a day.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">A ten-minute exercise for tonight</h2>

        <p className="mb-4">Take paper and a pen. Answer honestly, without worrying about how it sounds:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>What have I been ignoring for a while?</li>
          <li>What really hurts?</li>
          <li>What do I need and not allow myself?</li>
          <li>Am I living my life or surviving it?</li>
          <li>If no one were going to judge me, what would I want to change first?</li>
        </ul>

        <p className="mb-4">You do not need to solve anything. Read it again the next day. What repeats in your answers usually points to where to begin.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to ask for professional help</h2>

        <p className="mb-4">Writing, taking pauses and talking to someone all help. But there are times when supporting yourself alone is not enough. See a psychologist, psychiatrist or doctor if:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>The emptiness lasts more than two weeks in a row.</li>
          <li>It affects your work, your studies or your relationships.</li>
          <li>You have lost interest in almost everything, not just some things.</li>
          <li>Your sleep or appetite has changed a lot.</li>
          <li>You feel hopelessness that does not go away.</li>
        </ul>

        <p className="mb-4">If you have thought about harming yourself or ending your life, seek help now: call your country's emergency number or a mental health line, or reach out to someone who can be with you right now. You do not have to wait until you are “worse” to ask for help.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>Is it normal to feel empty even when everything is going well in my life?</strong> It is more common than people admit. Having everything in order outside does not guarantee you feel connected inside; it often happens precisely when things finally calm down.</p>

        <p className="mb-4"><strong>Is emotional emptiness the same as depression?</strong> Not necessarily. Emptiness is an experience; depression is a clinical diagnosis that only a professional can assess. They can overlap, which is why it matters to get help if it lasts or limits you.</p>

        <p className="mb-4"><strong>How long does it take to pass?</strong> There is no fixed timeline. It depends on its origin and on what you change. Many people notice a shift when they start listening to themselves regularly, but it is a gradual process.</p>

        <p className="mb-4"><strong>How do I stop feeling empty quickly?</strong> There is no honest shortcut. What relieves you right away (distracting yourself, filling up on activity) usually brings the emptiness back later. What works is slow: coming back to yourself, step by step.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">Maybe you are not empty.</p>

        <p className="mb-4">Maybe you are full of everything you never expressed.</p>

        <p className="mb-4">And healing begins when you stop running from yourself.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to start gently, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <p className="mb-4">And if you feel your emptiness has deeper roots, <strong>Invisible Wounds</strong> helps you understand how what you lived through still shapes what you feel today: <a href="https://payhip.com/b/BYviE" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">See Invisible Wounds</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/living-on-autopilot" className="hover:text-[#c8964e]">Living on autopilot</a></li>
          <li><a href="/en/blog/heal-emotional-wounds" className="hover:text-[#c8964e]">How to heal emotional wounds</a></li>
          <li><a href="/en/blog/why-do-i-feel-lost" className="hover:text-[#c8964e]">Why do I feel lost?</a></li>
          <li><a href="/en/blog/how-to-reconnect-with-yourself" className="hover:text-[#c8964e]">How to reconnect with yourself</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (
      <>
        <p className="mb-4">
          Parfois rien ne manque dehors… et pourtant tu te sens vide dedans.
        </p>

        <p className="mb-4">
          Le vide émotionnel est souvent une déconnexion de soi.
        </p>

        <p className="mb-4">
          Tu as appris à fonctionner, mais pas à ressentir.
        </p>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">
          Às vezes nada falta por fora… e mesmo assim você se sente vazio por dentro.
        </p>

        <p className="mb-4">
          O vazio emocional costuma ser desconexão de si mesmo.
        </p>

        <p className="mb-4">
          Você aprendeu a funcionar, mas não a sentir.
        </p>
      </>
        ),
  },
},
{
  slug: {
    es: "vivir-en-automatico",
    en: "living-on-autopilot",
    fr: "vivre-en-mode-automatique",
    pt: "viver-no-automatico",
  },

  title: {
    es: "Vivir en automático",
    en: "Living on autopilot",
    fr: "Vivre en mode automatique",
    pt: "Viver no automático",
  },

  description: {
    es: "Vivir en automático es avanzar sin presencia. Descubre sus señales, por qué ocurre y 6 pasos para volver a sentir tu vida.",
    en: "Living on autopilot means moving through life without being present. Learn its signs and simple ways to start feeling your days again.",
    fr: "Vivre en mode automatique, c'est avancer sans être présent. Découvrez ses signes et des moyens simples de recommencer à ressentir vos journées.",
    pt: "Viver no automático é avançar sem presença. Conheça seus sinais e formas simples de voltar a sentir os seus dias.",
  },

  seoTitle: {
    es: "Vivir en automático: señales, causas y cómo salir | Drevaia",
    en: "Living on Autopilot: Signs, Causes and How to Get Out | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">Vivir en automático es avanzar sin presencia.</p>

        <p className="mb-4">Haces lo necesario, cumples, respondes… pero algo dentro se apagó. Los días se parecen tanto que ya no sabrías decir qué hiciste el martes pasado.</p>

        <p className="mb-4">No siempre estás triste. A veces solo estás desconectado. Y esa desconexión, aunque silenciosa, tiene explicación y tiene salida.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Qué significa vivir en automático?</h2>

        <p className="mb-4">Es funcionar en piloto automático: el cuerpo hace lo que toca mientras la atención está en otra parte, o en ninguna. Llegas a un lugar sin recordar el camino. Terminas una conversación sin haber estado del todo ahí. Comes, trabajas, respondes mensajes, y al final del día no sientes que lo hayas vivido.</p>

        <p className="mb-4">Un cierto nivel de automatismo es normal y útil: nadie decide conscientemente cada vez cómo atarse los zapatos. El problema empieza cuando el automático deja de ser una herramienta y se convierte en la forma de vivir.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales de que vives en automático</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Los días pasan rápido y no dejan recuerdos claros.</li>
          <li>Todo parece rutina, incluso lo que antes tenía sentido.</li>
          <li>Cuesta disfrutar, aunque haya motivos para hacerlo.</li>
          <li>Te distraes para no sentir: pantallas, tareas, ruido.</li>
          <li>Respondes “bien” sin pensarlo cuando te preguntan cómo estás.</li>
          <li>Sientes un vacío interno que no sabes nombrar.</li>
          <li>Esperas el fin de semana, las vacaciones o “cuando todo se calme” para empezar a vivir.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Por qué ocurre</h2>

        <p className="mb-4">Rara vez es una decisión. Suele ser una suma de cosas:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Sobrecarga.</strong> Cuando hay demasiado que hacer, el cerebro ahorra energía automatizando. Funciona, pero tiene un precio: menos presencia.</li>
          <li><strong>Rutinas sin sentido propio.</strong> Haces lo que “toca” y hace tiempo que no eliges nada que sea realmente tuyo.</li>
          <li><strong>Evitar sentir.</strong> Estar ocupado es una forma eficaz de no escuchar lo que duele, el cansancio o lo que falta.</li>
          <li><strong>Distracción constante.</strong> El teléfono llena cada espacio vacío, incluidos los que antes servían para pensar.</li>
          <li><strong>Supervivencia emocional.</strong> En épocas difíciles, desconectarse protege. El problema es quedarse ahí cuando el peligro ya pasó.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Vivir en automático no es lo mismo que descansar</h2>

        <p className="mb-4">Descansar te devuelve energía y ganas. Vivir en automático te deja igual de plano, aunque duermas o tengas vacaciones. Si ni el descanso te recarga, probablemente no te falta tiempo libre: te falta presencia.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo empezar a salir</h2>

        <p className="mb-4">Volver a sentir comienza con detenerte. Pero detenerse no tiene que ser dramático: basta con interrumpir el piloto automático en pequeño.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Haz pausas de un minuto.</strong> Tres o cuatro veces al día, detén lo que haces. Respira lento. Pregunta: ¿cómo estoy realmente?</li>
          <li><strong>Usa tus sentidos como ancla.</strong> Nombra tres cosas que ves, dos que oyes y una que sientes en el cuerpo. Te devuelve al presente en menos de un minuto.</li>
          <li><strong>Cambia una rutina pequeña.</strong> Otro camino, otro desayuno, otra hora para caminar. Lo nuevo obliga a prestar atención.</li>
          <li><strong>Haz una cosa a la vez.</strong> Come sin pantalla. Camina sin auriculares. Conversa sin mirar el celular.</li>
          <li><strong>Elige una decisión consciente al día.</strong> Algo pequeño que sea tuyo: qué escuchar, qué cocinar, con quién hablar.</li>
          <li><strong>Escribe tres líneas al final del día.</strong> Qué pasó, cómo te sentiste y qué te gustaría repetir. Es la manera más sencilla de que los días dejen huella.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejercicio para esta semana: la regla de los tres minutos</h2>

        <p className="mb-4">Cada mañana, antes de abrir el celular, dedica tres minutos a estar contigo:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Un minuto para respirar y sentir el cuerpo.</li>
          <li>Un minuto para preguntarte cómo estás, sin corregir la respuesta.</li>
          <li>Un minuto para elegir una intención pequeña para el día.</li>
        </ul>

        <p className="mb-4">Hazlo durante siete días. Observa qué cambia, aunque sea poco.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un día que quizá te suene familiar</h2>
        <p className="mb-4">Suena la alarma y lo primero que haces es mirar el celular. Desayunas de pie, contestas mensajes de camino al trabajo, trabajas hasta que el día se acaba y por la noche te quedas frente a otra pantalla hasta que el sueño te vence. Nada fue grave. Tampoco hay nada que recuerdes con claridad.</p>
        <p className="mb-4">Ese es el rasgo central del piloto automático: no hay un gran problema que señalar, sino una vida que pasa sin que estés ahí para notarla. Reconocerlo ya es un primer cambio, porque lo que no se ve no se puede modificar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Errores frecuentes al intentar salir</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Querer cambiarlo todo de golpe.</strong> Renunciar, mudarte o reinventarte en una semana suele agotar y devolverte al punto de partida. Empieza por lo pequeño.</li>
          <li><strong>Llenar el vacío con más actividad.</strong> Apuntarte a más cosas puede ser otra forma de no sentir.</li>
          <li><strong>Exigirte disfrutar.</strong> Si te presionas con “tengo que sentirme feliz”, la desconexión aumenta. El objetivo inicial es notar, no animarte.</li>
          <li><strong>Abandonar a los tres días.</strong> Las primeras pausas se sienten raras e incluso inútiles. Es normal: la presencia se entrena poco a poco.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo saber si vas avanzando</h2>
        <p className="mb-4">No esperes una transformación espectacular. Las señales suelen ser discretas: recuerdas lo que comiste, notas el cielo al salir de casa, te das cuenta de que estabas distraído antes de que termine el día, o respondes “estoy cansado” en lugar de “bien”. Si empiezas a notar cosas así, el camino está funcionando.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene pedir ayuda profesional</h2>

        <p className="mb-4">Vivir en automático puede ser pasajero, pero también puede acompañar la depresión, la ansiedad o el agotamiento prolongado. Consulta con un profesional si:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Dura semanas o meses y no mejora con pequeños cambios.</li>
          <li>Perdiste interés en casi todo.</li>
          <li>Afecta tu trabajo, tu sueño o tus relaciones.</li>
          <li>Sientes desesperanza.</li>
        </ul>

        <p className="mb-4">Si has pensado en hacerte daño, busca ayuda ahora: llama a la línea de emergencias de tu país o a una línea de salud mental.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿Es normal vivir en automático a veces?</strong> Sí. Todos lo hacemos en épocas de mucha carga. Lo que importa es si se vuelve la regla y no la excepción.</p>

        <p className="mb-4"><strong>¿Vivir en automático es depresión?</strong> No necesariamente, pero pueden parecerse. Si hay tristeza persistente, pérdida de interés o desesperanza, consulta con un profesional.</p>

        <p className="mb-4"><strong>¿Cuánto tarda en notarse el cambio?</strong> Muchas personas notan más presencia en pocos días si hacen pausas diarias. Recuperar el sentido de la vida es más gradual.</p>

        <p className="mb-4"><strong>¿Tengo que cambiar de vida para salir del automático?</strong> No al principio. Primero cambia cómo habitas lo que ya tienes. Después sabrás con más claridad qué sí hay que cambiar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">No es que te falte voluntad.</p>

        <p className="mb-4">Quizá llevas tanto tiempo sobreviviendo que olvidaste cómo se siente estar.</p>

        <p className="mb-4">Volver a sentir comienza con detenerte.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres empezar con calma, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/por-que-me-siento-vacio" className="hover:text-[#c8964e]">¿Por qué me siento vacío?</a></li>
          <li><a href="/es/blog/por-que-me-siento-perdido" className="hover:text-[#c8964e]">¿Por qué me siento perdido?</a></li>
          <li><a href="/es/blog/como-reconectar-contigo-mismo" className="hover:text-[#c8964e]">Cómo reconectar contigo mismo</a></li>
          <li><a href="/es/blog/como-sanar-heridas-emocionales" className="hover:text-[#c8964e]">Cómo sanar heridas emocionales</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Living on autopilot is moving forward without presence.</p>

        <p className="mb-4">You do what is necessary, you deliver, you respond… but something inside switched off. The days look so alike that you could not say what you did last Tuesday.</p>

        <p className="mb-4">You are not always sad. Sometimes you are just disconnected. And that disconnection, though silent, has an explanation and a way out.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What does it mean to live on autopilot?</h2>

        <p className="mb-4">It means functioning on autopilot: the body does what needs doing while your attention is somewhere else, or nowhere. You arrive somewhere without remembering the way. You finish a conversation without having been fully there. You eat, work, answer messages, and at the end of the day you do not feel you lived it.</p>

        <p className="mb-4">A certain level of automatism is normal and useful: nobody consciously decides how to tie their shoes each time. The problem starts when autopilot stops being a tool and becomes the way you live.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signs that you are living on autopilot</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>The days go by fast and leave no clear memories.</li>
          <li>Everything feels like routine, even what used to make sense.</li>
          <li>It is hard to enjoy things, even when there are reasons to.</li>
          <li>You distract yourself so you do not have to feel: screens, tasks, noise.</li>
          <li>You answer “fine” without thinking when someone asks how you are.</li>
          <li>You feel an inner emptiness you cannot name.</li>
          <li>You wait for the weekend, for vacation or for “when everything calms down” to start living.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Why it happens</h2>

        <p className="mb-4">It is rarely a decision. It is usually a sum of things:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Overload.</strong> When there is too much to do, the brain saves energy by automating. It works, but it has a price: less presence.</li>
          <li><strong>Routines with no meaning of your own.</strong> You do what is “expected” and it has been a long time since you chose anything that was truly yours.</li>
          <li><strong>Avoiding feeling.</strong> Being busy is an effective way of not listening to what hurts, to the tiredness or to what is missing.</li>
          <li><strong>Constant distraction.</strong> The phone fills every empty space, including the ones that used to be for thinking.</li>
          <li><strong>Emotional survival.</strong> In difficult times, disconnecting protects you. The problem is staying there once the danger has passed.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Living on autopilot is not the same as resting</h2>

        <p className="mb-4">Rest gives you back energy and desire. Living on autopilot leaves you just as flat, even if you sleep well or take a vacation. If not even rest recharges you, you probably do not lack free time: you lack presence.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to start getting out</h2>

        <p className="mb-4">Feeling again begins with stopping. But stopping does not have to be dramatic: it is enough to interrupt the autopilot in small ways.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Take one-minute pauses.</strong> Three or four times a day, stop what you are doing. Breathe slowly. Ask: how am I, really?</li>
          <li><strong>Use your senses as an anchor.</strong> Name three things you see, two you hear and one you feel in your body. It brings you back to the present in under a minute.</li>
          <li><strong>Change one small routine.</strong> A different route, a different breakfast, a different time to walk. Something new forces you to pay attention.</li>
          <li><strong>Do one thing at a time.</strong> Eat without a screen. Walk without headphones. Talk without looking at your phone.</li>
          <li><strong>Make one conscious decision a day.</strong> Something small that is yours: what to listen to, what to cook, who to talk to.</li>
          <li><strong>Write three lines at the end of the day.</strong> What happened, how you felt and what you would like to repeat. It is the simplest way for days to leave a trace.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">An exercise for this week: the three-minute rule</h2>

        <p className="mb-4">Every morning, before opening your phone, give yourself three minutes to be with yourself:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>One minute to breathe and feel your body.</li>
          <li>One minute to ask yourself how you are, without correcting the answer.</li>
          <li>One minute to choose one small intention for the day.</li>
        </ul>

        <p className="mb-4">Do it for seven days. Notice what changes, even if it is little.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">A day that may sound familiar</h2>
        <p className="mb-4">The alarm goes off and the first thing you do is look at your phone. You eat breakfast standing up, answer messages on your way to work, work until the day runs out and at night you stay in front of another screen until sleep takes over. Nothing was terrible. There is also nothing you remember clearly.</p>
        <p className="mb-4">That is the central trait of autopilot: there is no big problem to point to, just a life going by without you there to notice it. Recognizing it is already a first change, because what is not seen cannot be modified.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common mistakes when trying to get out</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Trying to change everything at once.</strong> Quitting, moving or reinventing yourself in a week usually exhausts you and sends you back to the starting point. Begin with something small.</li>
          <li><strong>Filling the emptiness with more activity.</strong> Signing up for more things can be another way of not feeling.</li>
          <li><strong>Demanding that you enjoy it.</strong> If you pressure yourself with “I have to feel happy”, the disconnection grows. The first goal is to notice, not to cheer yourself up.</li>
          <li><strong>Quitting after three days.</strong> The first pauses feel strange and even useless. That is normal: presence is trained little by little.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to know you are making progress</h2>
        <p className="mb-4">Do not expect a spectacular transformation. The signs are usually discreet: you remember what you ate, you notice the sky as you leave the house, you realize you were distracted before the day ends, or you answer “I'm tired” instead of “fine”. If you start noticing things like that, the path is working.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to ask for professional help</h2>

        <p className="mb-4">Living on autopilot can be temporary, but it can also accompany depression, anxiety or prolonged exhaustion. See a professional if:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>It lasts weeks or months and does not improve with small changes.</li>
          <li>You have lost interest in almost everything.</li>
          <li>It affects your work, your sleep or your relationships.</li>
          <li>You feel hopeless.</li>
        </ul>

        <p className="mb-4">If you have thought about harming yourself, seek help now: call your country's emergency number or a mental health line.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>Is it normal to live on autopilot sometimes?</strong> Yes. We all do it in times of heavy load. What matters is whether it becomes the rule and not the exception.</p>

        <p className="mb-4"><strong>Is living on autopilot depression?</strong> Not necessarily, but they can look alike. If there is persistent sadness, loss of interest or hopelessness, see a professional.</p>

        <p className="mb-4"><strong>How long until the change shows?</strong> Many people notice more presence within a few days if they take daily pauses. Recovering a sense of meaning in life is more gradual.</p>

        <p className="mb-4"><strong>Do I have to change my life to get out of autopilot?</strong> Not at first. First change how you inhabit what you already have. Afterwards you will know more clearly what really needs to change.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">It is not that you lack willpower.</p>

        <p className="mb-4">Maybe you have been surviving for so long that you forgot what it feels like to be present.</p>

        <p className="mb-4">Feeling again begins with stopping.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to begin gently, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/why-do-i-feel-empty" className="hover:text-[#c8964e]">Why do I feel empty?</a></li>
          <li><a href="/en/blog/why-do-i-feel-lost" className="hover:text-[#c8964e]">Why do I feel lost?</a></li>
          <li><a href="/en/blog/how-to-reconnect-with-yourself" className="hover:text-[#c8964e]">How to reconnect with yourself</a></li>
          <li><a href="/en/blog/heal-emotional-wounds" className="hover:text-[#c8964e]">How to heal emotional wounds</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (<p>Contenu en construction...</p>),
    pt: (<p>Conteúdo em construção...</p>),
  },
},
{
  slug: {
    es: "como-sanar-heridas-emocionales",
    en: "heal-emotional-wounds",
    fr: "guerir-blessures-emotionnelles",
    pt: "curar-feridas-emocionais",
  },

  title: {
    es: "Cómo sanar heridas emocionales",
    en: "How to heal emotional wounds",
    fr: "Comment guérir les blessures émotionnelles",
    pt: "Como curar feridas emocionais",
  },

  description: {
    es: "Sanar no es olvidar. Guía práctica con 7 pasos, un ejercicio para hoy y señales de cuándo pedir ayuda profesional.",
    en: "Healing isn't forgetting. A practical introduction to healing emotional wounds, with first steps and when to seek professional support.",
    fr: "Guérir n'est pas oublier. Une introduction pratique pour guérir les blessures émotionnelles, avec les premiers pas et quand chercher un soutien professionnel.",
    pt: "Curar não é esquecer. Uma introdução prática para curar feridas emocionais, com primeiros passos e quando buscar ajuda profissional.",
  },

  seoTitle: {
    es: "Cómo sanar heridas emocionales: guía en 7 pasos | Drevaia",
    en: "How to Heal Emotional Wounds: a 7-Step Guide | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">Sanar heridas emocionales no es olvidar lo que pasó.</p>

        <p className="mb-4">Es dejar de vivir desde ese dolor.</p>

        <p className="mb-4">Muchas heridas nacieron cuando tuviste que adaptarte para sobrevivir emocionalmente: callar para no incomodar, ser fuerte porque nadie más podía serlo, ganarte el cariño en lugar de recibirlo. Lo que hiciste entonces tuvo sentido. La pregunta de hoy es otra: ¿sigue sirviéndote?</p>

        <p className="mb-4">Esta guía no promete borrar el pasado ni una cura rápida. Te ofrece un camino claro para empezar, a tu ritmo, y te dice con honestidad cuándo conviene hacerlo acompañado.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Qué es una herida emocional?</h2>

        <p className="mb-4">Una herida emocional es una experiencia dolorosa que no pudo procesarse en su momento y que sigue influyendo en cómo sientes, piensas y te relacionas.</p>

        <p className="mb-4">Puede venir de un hecho concreto (una pérdida, una traición, un abandono, una humillación) o de algo más silencioso y repetido: crecer sin que nadie validara lo que sentías, o sentir que tenías que ganarte el afecto.</p>

        <p className="mb-4">No se mide por lo “grave” que se vea desde afuera. Se mide por lo que dejó en ti.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales de que una herida sigue activa</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Reacciones intensas</strong> ante situaciones que, objetivamente, no lo justifican. Una crítica pequeña se siente como un ataque.</li>
          <li><strong>Miedo al abandono</strong> o al rechazo, incluso en vínculos estables.</li>
          <li><strong>Patrones repetitivos:</strong> distintas personas, la misma historia.</li>
          <li><strong>Autoexigencia constante.</strong> Nada es suficiente, y descansar da culpa.</li>
          <li><strong>V</strong><strong>ací</strong><strong>o interno</strong> o desconexión, como si hubieras apagado una parte de ti para poder seguir.</li>
          <li><strong>Evitar ciertos temas, lugares o personas</strong> para no volver a sentir lo mismo.</li>
          <li><strong>Dificultad para confiar</strong> o para pedir ayuda.</li>
        </ul>

        <p className="mb-4">Si reconoces varias, no significa que estés dañado de forma irreparable. Significa que algo pide ser atendido.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Por qué no basta con “pasar la página”</h2>

        <p className="mb-4">Las emociones que no se reconocen no se van: cambian de forma. Se vuelven irritabilidad, cansancio, ansiedad, distancia, perfeccionismo. Seguir adelante sin mirar suele funcionar un tiempo, hasta que algo —una ruptura, una pérdida, un cambio— vuelve a tocar el mismo lugar.</p>

        <p className="mb-4">Sanar no es hurgar en el dolor ni quedarse en él. Es mirar lo suficiente para entender, y luego decidir diferente.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo empezar a sanar: siete pasos</h2>

        <p className="mb-4">No son una receta ni tienen un orden rígido. Son puntos de apoyo para avanzar con seguridad.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Reconoce que algo duele.</strong> Parece obvio, pero mucha gente lleva años diciendo “no fue para tanto”. Decir “esto me afectó” es el primer acto de cuidado.</li>
          <li><strong>Comprende tu historia.</strong> Ponle contexto a lo que sientes: ¿cuándo aprendí esto? ¿qué necesitaba entonces y no recibí? Entender no justifica el daño; te explica tus reacciones.</li>
          <li><strong>Escucha lo que sientes, sin juicio.</strong> Escucharte sin juicio cambia todo. Si aparece tristeza, rabia o vergüenza, no las corrijas: nómbralas. “Siento rabia, y tiene sentido que la sienta”.</li>
          <li><strong>Expresa lo que llevas dentro.</strong> Escribir a mano, hablar con alguien de confianza, hacer arte, mover el cuerpo. Lo que sale deja de pesar igual.</li>
          <li><strong>Aprende a calmar tu cuerpo.</strong> Las heridas se sienten en el cuerpo: tensión, nudo en el pecho, insomnio. Respiración lenta, caminar, estirarte, dormir bien y reducir los estímulos ayudan a que el sistema nervioso baje la alerta.</li>
          <li><strong>Pon límites y elige vínculos que cuiden.</strong> Sanar también es dejar de exponerte a lo que repite el daño, cuando esté en tus manos.</li>
          <li><strong>Trátate como alguien que importa.</strong> Habla contigo como lo harías con alguien a quien quieres. La autocompasión no es debilidad: es la base de cualquier cambio sostenible.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejercicio para empezar hoy: la carta que no se envía</h2>

        <p className="mb-4">Te llevará unos veinte minutos.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li>Elige una situación o una persona que todavía te mueve algo por dentro.</li>
          <li>Escríbele una carta, sin filtro: lo que pasó, cómo te sentiste, lo que necesitabas y no recibiste.</li>
          <li>No la envíes. No es para el otro: es para ti.</li>
          <li>Al terminar, escribe al final una frase que le diría a esa versión de ti que lo vivió.</li>
          <li>Guárdala o deséchala con cuidado. Lo importante ya ocurrió: lo dijiste.</li>
        </ol>

        <p className="mb-4">Si algo es demasiado intenso, detente. No tienes que terminar en una sola sesión.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuánto tarda y cómo saber que avanzas</h2>

        <p className="mb-4">No hay un calendario. Algunas heridas se alivian en meses; otras, sobre todo las que vienen de la infancia, requieren años y altibajos. Que vuelvas a sentir dolor no significa que hayas retrocedido.</p>

        <p className="mb-4">Señales de avance:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Reaccionas con menos intensidad que antes ante lo mismo.</li>
          <li>Te recuperas más rápido después de un mal día.</li>
          <li>Puedes hablar del tema sin que te desborde.</li>
          <li>Notas el patrón a tiempo y eliges de otra forma.</li>
          <li>Te tratas con más amabilidad.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene hacerlo con un profesional</h2>

        <p className="mb-4">Algunas heridas son demasiado grandes para llevarlas solo, y no hay nada de malo en eso. Busca a un psicólogo o a un profesional de la salud mental si:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Viviste violencia, abuso, negligencia grave o una pérdida traumática.</li>
          <li>Tienes recuerdos intrusivos, pesadillas o sobresaltos frecuentes.</li>
          <li>Evitas partes importantes de tu vida por miedo a revivir lo ocurrido.</li>
          <li>La tristeza, la ansiedad o la rabia afectan tu trabajo, tu descanso o tus relaciones.</li>
          <li>Sientes que no puedes con esto tú solo.</li>
        </ul>

        <p className="mb-4">Si has pensado en hacerte daño o en quitarte la vida, busca ayuda ahora: llama a la línea de emergencias de tu país o a una línea de salud mental. Pedir ayuda es una decisión fuerte, no una señal de fracaso.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿Se pueden sanar las heridas emocionales de la infancia?</strong> Se pueden transformar: cambia cómo te afectan y cómo respondes. El pasado no cambia, pero tu relación con él sí.</p>

        <p className="mb-4"><strong>¿Sanar significa perdonar?</strong> No necesariamente. Perdonar puede ser parte del camino para algunas personas, pero no es obligatorio ni un requisito. Puedes sanar sin reconciliarte.</p>

        <p className="mb-4"><strong>¿Puedo sanar sin terapia?</strong> Para muchas personas, la escritura, el autoconocimiento y el apoyo de personas cercanas ayudan mucho. Cuando la herida es profunda o el malestar es intenso, la terapia es la vía más segura.</p>

        <p className="mb-4"><strong>¿Por qué a veces me siento peor al empezar?</strong> Mirar lo que el dolor evitaba puede remover emociones al principio. Es frecuente. Si se vuelve inmanejable, avanza más despacio y busca acompañamiento.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">Sanar es volver a ti.</p>

        <p className="mb-4">No se trata de dejar de sentir. Se trata de poder sentir sin que el pasado decida por ti.</p>

        <p className="mb-4">Y ese camino empieza con un paso pequeño, hoy.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres comenzar con calma, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <p className="mb-4">Para entender cómo lo que viviste moldea tu presente, puedes leer <strong>Heridas Invisibles</strong>: <a href="https://payhip.com/b/Wz0IG" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Ver Heridas Invisibles</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/por-que-me-siento-vacio" className="hover:text-[#c8964e]">¿Por qué me siento vacío?</a></li>
          <li><a href="/es/blog/apego-ansioso-senales" className="hover:text-[#c8964e]">Apego ansioso: señales y cómo empezar a sanarlo</a></li>
          <li><a href="/es/blog/sanar-abandono-emocional" className="hover:text-[#c8964e]">Sanar el abandono emocional</a></li>
          <li><a href="/es/blog/por-que-me-siento-perdido" className="hover:text-[#c8964e]">¿Por qué me siento perdido?</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Healing emotional wounds does not mean forgetting what happened.</p>

        <p className="mb-4">It means no longer living from that pain.</p>

        <p className="mb-4">Many wounds were born when you had to adapt in order to survive emotionally: staying quiet so you would not bother anyone, being strong because no one else could be, earning affection instead of receiving it. What you did back then made sense. Today's question is different: is it still serving you?</p>

        <p className="mb-4">This guide does not promise to erase the past or offer a quick cure. It gives you a clear path to begin, at your own pace, and tells you honestly when it is wise to do it with support.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What is an emotional wound?</h2>

        <p className="mb-4">An emotional wound is a painful experience that could not be processed at the time and that keeps influencing how you feel, think and relate to others.</p>

        <p className="mb-4">It can come from a specific event (a loss, a betrayal, an abandonment, a humiliation) or from something quieter and repeated: growing up without anyone validating what you felt, or feeling that you had to earn affection.</p>

        <p className="mb-4">It is not measured by how “serious” it looks from the outside. It is measured by what it left in you.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signs that a wound is still active</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Intense reactions</strong> to situations that, objectively, do not warrant them. A small criticism feels like an attack.</li>
          <li><strong>Fear of abandonment</strong> or rejection, even in stable relationships.</li>
          <li><strong>Repeating patterns:</strong> different people, the same story.</li>
          <li><strong>Constant self-demand.</strong> Nothing is enough, and resting brings guilt.</li>
          <li><strong>Inner emptiness</strong> or disconnection, as if you had switched off a part of yourself in order to keep going.</li>
          <li><strong>Avoiding certain topics, places or people</strong> so you do not feel the same thing again.</li>
          <li><strong>Difficulty trusting</strong> or asking for help.</li>
        </ul>

        <p className="mb-4">If you recognize several, it does not mean you are irreparably damaged. It means something is asking to be tended to.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Why “turning the page” is not enough</h2>

        <p className="mb-4">Emotions that are not acknowledged do not leave: they change shape. They become irritability, tiredness, anxiety, distance, perfectionism. Moving on without looking usually works for a while, until something —a breakup, a loss, a change— touches the same place again.</p>

        <p className="mb-4">Healing is not poking at the pain or staying in it. It is looking long enough to understand, and then deciding differently.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to start healing: seven steps</h2>

        <p className="mb-4">They are not a recipe and they have no rigid order. They are footholds to move forward safely.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Acknowledge that something hurts.</strong> It sounds obvious, but many people have spent years saying “it wasn't that big a deal”. Saying “this affected me” is the first act of care.</li>
          <li><strong>Understand your story.</strong> Give context to what you feel: when did I learn this? What did I need back then and not receive? Understanding does not justify the harm; it explains your reactions.</li>
          <li><strong>Listen to what you feel, without judgment.</strong> Listening to yourself without judgment changes everything. If sadness, anger or shame appear, do not correct them: name them. “I feel angry, and it makes sense that I do.”</li>
          <li><strong>Express what you carry inside.</strong> Handwriting, talking to someone you trust, making art, moving your body. What comes out stops weighing the same.</li>
          <li><strong>Learn to calm your body.</strong> Wounds are felt in the body: tension, a knot in the chest, insomnia. Slow breathing, walking, stretching, sleeping well and reducing stimulation help your nervous system lower its alert.</li>
          <li><strong>Set boundaries and choose relationships that take care of you.</strong> Healing also means no longer exposing yourself to what repeats the harm, when it is in your hands.</li>
          <li><strong>Treat yourself as someone who matters.</strong> Speak to yourself the way you would to someone you love. Self-compassion is not weakness: it is the foundation of any lasting change.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">An exercise to start today: the letter you do not send</h2>

        <p className="mb-4">It will take about twenty minutes.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li>Choose a situation or a person that still stirs something inside you.</li>
          <li>Write them a letter, unfiltered: what happened, how you felt, what you needed and did not receive.</li>
          <li>Do not send it. It is not for the other person: it is for you.</li>
          <li>When you finish, write at the end one sentence you would say to the version of you who lived through it.</li>
          <li>Keep it or let it go with care. The important part has already happened: you said it.</li>
        </ol>

        <p className="mb-4">If something becomes too intense, stop. You do not have to finish in a single session.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How long it takes and how to know you are moving forward</h2>

        <p className="mb-4">There is no calendar. Some wounds ease within months; others, especially those from childhood, take years and ups and downs. Feeling pain again does not mean you have gone backwards.</p>

        <p className="mb-4">Signs of progress:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>You react less intensely than before to the same thing.</li>
          <li>You recover faster after a bad day.</li>
          <li>You can talk about the subject without being overwhelmed.</li>
          <li>You notice the pattern in time and choose differently.</li>
          <li>You treat yourself more kindly.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to do it with a professional</h2>

        <p className="mb-4">Some wounds are too big to carry alone, and there is nothing wrong with that. Look for a psychologist or a mental health professional if:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>You lived through violence, abuse, serious neglect or a traumatic loss.</li>
          <li>You have intrusive memories, nightmares or frequent startle reactions.</li>
          <li>You avoid important parts of your life out of fear of reliving what happened.</li>
          <li>Sadness, anxiety or anger affect your work, your rest or your relationships.</li>
          <li>You feel you cannot handle this on your own.</li>
        </ul>

        <p className="mb-4">If you have thought about harming yourself or ending your life, seek help now: call your country's emergency number or a mental health line. Asking for help is a strong decision, not a sign of failure.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>Can childhood emotional wounds be healed?</strong> They can be transformed: how they affect you and how you respond changes. The past does not change, but your relationship with it does.</p>

        <p className="mb-4"><strong>Does healing mean forgiving?</strong> Not necessarily. Forgiving can be part of the path for some people, but it is neither mandatory nor a requirement. You can heal without reconciling.</p>

        <p className="mb-4"><strong>Can I heal without therapy?</strong> For many people, writing, self-knowledge and the support of people close to them help a great deal. When the wound is deep or the distress is intense, therapy is the safest route.</p>

        <p className="mb-4"><strong>Why do I sometimes feel worse when I start?</strong> Looking at what the pain was avoiding can stir up emotions at first. It is common. If it becomes unmanageable, go more slowly and look for support.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">Healing is coming back to yourself.</p>

        <p className="mb-4">It is not about no longer feeling. It is about being able to feel without the past deciding for you.</p>

        <p className="mb-4">And that path begins with one small step, today.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to begin gently, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <p className="mb-4">To understand how what you lived through shapes your present, you can read <strong>Invisible Wounds</strong>: <a href="https://payhip.com/b/BYviE" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">See Invisible Wounds</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/why-do-i-feel-empty" className="hover:text-[#c8964e]">Why do I feel empty?</a></li>
          <li><a href="/en/blog/anxious-attachment-signs" className="hover:text-[#c8964e]">Anxious attachment: signs and healing</a></li>
          <li><a href="/en/blog/heal-emotional-abandonment" className="hover:text-[#c8964e]">How to heal emotional abandonment</a></li>
          <li><a href="/en/blog/why-do-i-feel-lost" className="hover:text-[#c8964e]">Why do I feel lost?</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (<p>Guérir commence quand tu cesses de vivre depuis l’ancienne douleur.</p>),
    pt: (<p>Curar começa quando você para de viver da dor antiga.</p>),
  },
},
{
  slug: {
    es: "por-que-me-siento-perdido",
    en: "why-do-i-feel-lost",
    fr: "pourquoi-je-me-sens-perdu",
    pt: "por-que-me-sinto-perdido",
  },

  title: {
    es: "¿Por qué me siento perdido?",
    en: "Why do I feel lost?",
    fr: "Pourquoi je me sens perdu ?",
    pt: "Por que me sinto perdido?",
  },

  description: {
    es: "Sentirte perdido no significa que hayas fallado. Entiende sus causas y empieza a encontrar tu rumbo con 6 pasos y preguntas guía.",
    en: "Feeling lost doesn't mean you've failed. Understand why it happens and how to start finding your direction again.",
    fr: "Se sentir perdu ne veut pas dire avoir échoué. Comprenez pourquoi cela arrive et comment commencer à retrouver votre direction.",
    pt: "Sentir-se perdido não significa que você falhou. Entenda por que isso acontece e como começar a encontrar seu rumo.",
  },

  seoTitle: {
    es: "¿Por qué me siento perdido? Causas y cómo volver | Drevaia",
    en: "Why Do I Feel Lost? Causes and How to Find Your Way | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">Sentirse perdido no siempre significa no saber qué hacer.</p>

        <p className="mb-4">A veces significa haber avanzado tanto hacia afuera… que dejaste de escucharte por dentro. Sigues funcionando, cumples con lo que toca, pero ya no sabes hacia dónde vas ni por qué.</p>

        <p className="mb-4">Si te pasa, no eres el único, y no significa que hayas fallado. Significa que algo en tu rumbo pide ser revisado.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Qué significa sentirse perdido?</h2>

        <p className="mb-4">Es la sensación de haber perdido la brújula: no tienes claro qué quieres, qué te importa o qué sigue. Puede aparecer en una época de cambios (una ruptura, un trabajo nuevo, terminar los estudios, cumplir cierta edad) o llegar sin aviso, en medio de una vida que por fuera parece en orden.</p>

        <p className="mb-4">No es una enfermedad ni un defecto. Es una pausa forzosa para preguntarte si el camino que sigues sigue siendo tuyo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Razones comunes por las que te sientes perdido</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Viviste mucho tiempo complaciendo a otros.</strong> Elegiste pensando en lo que se esperaba de ti, y ahora no sabes qué elegirías tú.</li>
          <li><strong>Seguiste caminos que no eran tuyos.</strong> Una carrera, una relación o un estilo de vida que encajaban por fuera, pero no por dentro.</li>
          <li><strong>Ignoraste lo que sentías.</strong> Cuando se silencia lo incómodo, también se apaga la orientación que daban las emociones.</li>
          <li><strong>Perdiste conexión contigo.</strong> Pasar años en modo supervivencia deja poco espacio para conocerte.</li>
          <li><strong>Cambiaste por sobrevivir.</strong> Te adaptaste a circunstancias difíciles y quizá ya no eres la persona que esas circunstancias exigían.</li>
          <li><strong>Una etapa terminó.</strong> Cuando termina algo importante, es normal que el mapa anterior ya no sirva.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales frecuentes</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>No sabes qué quieres realmente.</li>
          <li>Todo parece confuso, incluso decisiones pequeñas.</li>
          <li>Comparas tu vida con la de otros y sales perdiendo.</li>
          <li>Sientes vacío aunque avances.</li>
          <li>Te cuesta tomar decisiones por miedo a equivocarte.</li>
          <li>Sientes que tu vida es de otra persona.</li>
          <li>Cambias de planes con frecuencia sin que ninguno te convenza.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perdido no es lo mismo que fracasado</h2>

        <p className="mb-4">Sentirse perdido suele ser la fase previa a un cambio. Mientras la vida sigue dentro de lo conocido, no hace falta preguntarse nada. Cuando aparece el “no sé qué hacer”, muchas veces es señal de que ya creciste más allá del camino que tenías.</p>

        <p className="mb-4">Eso no hace la sensación más cómoda, pero sí le da sentido.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo empezar a encontrarte</h2>

        <p className="mb-4">No necesitas tener toda la respuesta hoy. Necesitas el siguiente paso pequeño.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Deja de buscar “el propósito de tu vida”.</strong> Es demasiado grande para empezar. Busca primero lo que hoy te da un poco de energía o curiosidad.</li>
          <li><strong>Haz un inventario honesto.</strong> Escribe tres columnas: lo que ya no quiero seguir cargando, lo que quiero conservar y lo que me gustaría probar.</li>
          <li><strong>Prueba cosas pequeñas.</strong> Un curso corto, una conversación con alguien que admiras, un voluntariado. La claridad suele venir de la acción, no de pensar más.</li>
          <li><strong>Baja el ruido ajeno.</strong> Menos comparación en redes, menos opiniones sobre lo que “deberías” hacer.</li>
          <li><strong>Habla con personas que te conozcan de verdad.</strong> A veces otros ven fortalezas que tú ya no ves.</li>
          <li><strong>Permite que sea un proceso.</strong> Encontrarse no es un día de revelación; son decisiones pequeñas que se van sumando.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas para empezar hoy</h2>

        <p className="mb-4">Responde por escrito, sin buscar la respuesta perfecta:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>¿Qué ya no quiero seguir cargando?</li>
          <li>¿Qué deseo de verdad?</li>
          <li>¿Dónde me traiciono?</li>
          <li>¿Qué me haría sentir más vivo?</li>
          <li>¿Qué haría si supiera que no voy a fallar?</li>
          <li>¿Qué parte de mi vida actual seguiría eligiendo?</li>
        </ul>

        <p className="mb-4">Lee tus respuestas al día siguiente. Las que se repiten suelen señalar el rumbo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejemplo para reconocerte</h2>
        <p className="mb-4">Piensa en alguien que estudió lo que su familia consideraba seguro, consiguió un buen empleo y cumple con todo lo que se esperaba de él. Una noche cualquiera se pregunta: “¿esto es lo que quería?”. No tiene respuesta, y la pregunta le asusta más que el propio cansancio.</p>
        <p className="mb-4">Es una situación habitual, y no implica que se haya equivocado en todo. Implica que durante años eligió guiándose por una brújula externa, y que ahora la interna empieza a hablar, todavía en voz baja.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Brújula externa y brújula interna</h2>
        <p className="mb-4">Una forma útil de mirarlo: la brújula externa pregunta “qué se espera de mí”, “qué quedaría bien” o “qué haría cualquiera en mi lugar”. La interna pregunta “qué me interesa”, “qué me da energía” o “qué no quiero repetir”.</p>
        <p className="mb-4">Sentirse perdido suele ocurrir cuando la primera dejó de bastar y la segunda aún no tiene práctica. No se trata de descartar lo externo, porque las responsabilidades, el dinero y la familia importan. Se trata de darle voz también a lo interno.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Pequeños experimentos en lugar de grandes decisiones</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Elige una curiosidad y dedícale dos horas esta semana, sin pedirle que se convierta en tu proyecto de vida.</li>
          <li>Pregunta a tres personas de confianza qué cosas te ven hacer con facilidad o con entusiasmo.</li>
          <li>Durante diez días, anota cuándo sentiste energía y cuándo te apagaste. Los patrones aparecen solos.</li>
          <li>Antes de una decisión grande, prueba una versión pequeña y reversible de ella.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene pedir ayuda profesional</h2>

        <p className="mb-4">Sentirse perdido es humano, pero puede estar acompañado de ansiedad, depresión o crisis vitales que merecen apoyo. Consulta con un profesional si:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>La confusión dura meses y te paraliza.</li>
          <li>Va acompañada de tristeza profunda, angustia o desesperanza.</li>
          <li>Afecta tu sueño, tu apetito o tu trabajo.</li>
          <li>Sientes que nada tiene sentido.</li>
        </ul>

        <p className="mb-4">Si has pensado en hacerte daño, busca ayuda ahora: llama a la línea de emergencias de tu país o a una línea de salud mental.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿Es normal sentirse perdido a cualquier edad?</strong> Sí. Ocurre a los veinte, a los cuarenta y a los sesenta. Cada época de cambio puede reabrir la pregunta.</p>

        <p className="mb-4"><strong>¿Cómo sé qué quiero si no lo siento claro?</strong> Empezando por lo que descartas. A veces es más fácil saber lo que ya no quieres que lo que sí.</p>

        <p className="mb-4"><strong>¿Sentirme perdido es lo mismo que tener depresión?</strong> No necesariamente, pero pueden coincidir. Si hay tristeza persistente o pérdida de interés, consulta con un profesional.</p>

        <p className="mb-4"><strong>¿Cuánto dura esta etapa?</strong> Varía. Con pequeños pasos de exploración, muchas personas sienten más claridad en semanas o meses.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">Tal vez no estás perdido.</p>

        <p className="mb-4">Tal vez estás dejando atrás una versión que ya no eres.</p>

        <p className="mb-4">Y eso también es avanzar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres empezar con calma, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/por-que-me-siento-vacio" className="hover:text-[#c8964e]">¿Por qué me siento vacío?</a></li>
          <li><a href="/es/blog/vivir-en-automatico" className="hover:text-[#c8964e]">Vivir en automático</a></li>
          <li><a href="/es/blog/como-reconectar-contigo-mismo" className="hover:text-[#c8964e]">Cómo reconectar contigo mismo</a></li>
          <li><a href="/es/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Cómo reconstruir la autoestima</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Feeling lost does not always mean not knowing what to do.</p>

        <p className="mb-4">Sometimes it means having moved so far forward on the outside… that you stopped listening to yourself on the inside. You keep functioning, you do what is expected, but you no longer know where you are going or why.</p>

        <p className="mb-4">If this is happening to you, you are not the only one, and it does not mean you have failed. It means something about your direction is asking to be reviewed.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What does it mean to feel lost?</h2>

        <p className="mb-4">It is the feeling of having lost your compass: you are not clear about what you want, what matters to you or what comes next. It can appear in a time of change (a breakup, a new job, finishing your studies, reaching a certain age) or arrive without warning, in the middle of a life that looks in order from the outside.</p>

        <p className="mb-4">It is not an illness or a defect. It is a forced pause to ask yourself whether the path you are following is still yours.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common reasons you feel lost</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>You spent a long time pleasing others.</strong> You chose thinking about what was expected of you, and now you do not know what you would choose.</li>
          <li><strong>You followed paths that were not yours.</strong> A career, a relationship or a lifestyle that fit on the outside but not on the inside.</li>
          <li><strong>You ignored what you felt.</strong> When what is uncomfortable is silenced, the guidance that emotions gave also goes quiet.</li>
          <li><strong>You lost connection with yourself.</strong> Spending years in survival mode leaves little room to get to know yourself.</li>
          <li><strong>You changed in order to survive.</strong> You adapted to difficult circumstances and perhaps you are no longer the person those circumstances demanded.</li>
          <li><strong>A stage ended.</strong> When something important ends, it is normal for the old map to stop working.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common signs</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>You do not really know what you want.</li>
          <li>Everything seems confusing, even small decisions.</li>
          <li>You compare your life with other people's and come out behind.</li>
          <li>You feel empty even as you move forward.</li>
          <li>It is hard to decide for fear of getting it wrong.</li>
          <li>You feel that your life belongs to someone else.</li>
          <li>You change plans often without any of them convincing you.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Lost is not the same as failed</h2>

        <p className="mb-4">Feeling lost is often the stage before a change. While life stays within the familiar, there is no need to ask anything. When the “I don't know what to do” appears, it is often a sign that you have already grown beyond the path you had.</p>

        <p className="mb-4">That does not make the feeling more comfortable, but it does give it meaning.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to start finding yourself</h2>

        <p className="mb-4">You do not need to have the whole answer today. You need the next small step.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Stop looking for “the purpose of your life”.</strong> It is too big a place to start. Look first for what gives you a little energy or curiosity today.</li>
          <li><strong>Take an honest inventory.</strong> Write three columns: what I no longer want to carry, what I want to keep and what I would like to try.</li>
          <li><strong>Try small things.</strong> A short course, a conversation with someone you admire, some volunteering. Clarity usually comes from action, not from thinking more.</li>
          <li><strong>Turn down other people's noise.</strong> Less comparison on social media, fewer opinions about what you “should” do.</li>
          <li><strong>Talk to people who truly know you.</strong> Sometimes others see strengths that you no longer see.</li>
          <li><strong>Allow it to be a process.</strong> Finding yourself is not one day of revelation; it is small decisions that add up.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions to start with today</h2>

        <p className="mb-4">Answer in writing, without looking for the perfect answer:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>What do I no longer want to carry?</li>
          <li>What do I truly desire?</li>
          <li>Where do I betray myself?</li>
          <li>What would make me feel more alive?</li>
          <li>What would I do if I knew I could not fail?</li>
          <li>Which part of my current life would I still choose?</li>
        </ul>

        <p className="mb-4">Read your answers the next day. The ones that repeat usually point to the direction.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">An example you may recognize</h2>
        <p className="mb-4">Think of someone who studied what their family considered safe, got a good job and does everything that was expected of them. On an ordinary night they ask themselves: “is this what I wanted?”. They have no answer, and the question scares them more than the tiredness itself.</p>
        <p className="mb-4">It is a common situation, and it does not mean they got everything wrong. It means that for years they chose by an external compass, and that now the internal one is beginning to speak, still in a low voice.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">External compass and internal compass</h2>
        <p className="mb-4">A useful way to look at it: the external compass asks “what is expected of me”, “what would look good” or “what would anyone do in my place”. The internal one asks “what interests me”, “what gives me energy” or “what do I not want to repeat”.</p>
        <p className="mb-4">Feeling lost usually happens when the first stopped being enough and the second has not yet had any practice. It is not about discarding the external, because responsibilities, money and family matter. It is about giving a voice to the internal as well.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Small experiments instead of big decisions</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Pick one curiosity and give it two hours this week, without asking it to become your life project.</li>
          <li>Ask three people you trust what they see you doing with ease or enthusiasm.</li>
          <li>For ten days, note when you felt energy and when you switched off. The patterns appear on their own.</li>
          <li>Before a big decision, try a small, reversible version of it.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to ask for professional help</h2>

        <p className="mb-4">Feeling lost is human, but it can come with anxiety, depression or life crises that deserve support. See a professional if:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>The confusion lasts months and paralyzes you.</li>
          <li>It comes with deep sadness, distress or hopelessness.</li>
          <li>It affects your sleep, your appetite or your work.</li>
          <li>You feel that nothing has meaning.</li>
        </ul>

        <p className="mb-4">If you have thought about harming yourself, seek help now: call your country's emergency number or a mental health line.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>Is it normal to feel lost at any age?</strong> Yes. It happens at twenty, at forty and at sixty. Every time of change can reopen the question.</p>

        <p className="mb-4"><strong>How do I know what I want if I do not feel it clearly?</strong> By starting with what you rule out. Sometimes it is easier to know what you no longer want than what you do.</p>

        <p className="mb-4"><strong>Is feeling lost the same as having depression?</strong> Not necessarily, but they can coincide. If there is persistent sadness or loss of interest, see a professional.</p>

        <p className="mb-4"><strong>How long does this stage last?</strong> It varies. With small steps of exploration, many people feel more clarity within weeks or months.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">Maybe you are not lost.</p>

        <p className="mb-4">Maybe you are leaving behind a version of yourself that you no longer are.</p>

        <p className="mb-4">And that is also moving forward.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to begin gently, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/why-do-i-feel-empty" className="hover:text-[#c8964e]">Why do I feel empty?</a></li>
          <li><a href="/en/blog/living-on-autopilot" className="hover:text-[#c8964e]">Living on autopilot</a></li>
          <li><a href="/en/blog/how-to-reconnect-with-yourself" className="hover:text-[#c8964e]">How to reconnect with yourself</a></li>
          <li><a href="/en/blog/how-to-rebuild-self-esteem" className="hover:text-[#c8964e]">How to rebuild self-esteem after years of pain</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (
      <>
        <p className="mb-4">Se sentir perdu signifie souvent être déconnecté de soi.</p>
        <p className="mb-4">Tu as peut-être suivi des chemins qui n’étaient pas les tiens.</p>
        <p className="mb-4">Le retour commence par l’honnêteté.</p>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Sentir-se perdido muitas vezes é estar desconectado de si.</p>
        <p className="mb-4">Talvez você seguiu caminhos que não eram seus.</p>
        <p className="mb-4">O reencontro começa com honestidade.</p>
      </>
    ),
  },
},
{
  slug: {
    es: "como-reconectar-contigo-mismo",
    en: "how-to-reconnect-with-yourself",
    fr: "comment-se-reconnecter-a-soi",
    pt: "como-se-reconectar-consigo",
  },

  title: {
    es: "Cómo reconectar contigo mismo",
    en: "How to reconnect with yourself",
    fr: "Comment se reconnecter à soi",
    pt: "Como se reconectar consigo",
  },

  description: {
    es: "Reconectar contigo no es volverte otra persona, es regresar. 7 pasos prácticos y una rutina de 10 minutos para empezar hoy.",
    en: "Reconnecting with yourself isn't becoming someone else; it's coming back. Simple practices to start listening to yourself again.",
    fr: "Se reconnecter à soi, ce n'est pas devenir quelqu'un d'autre, c'est revenir. Des pratiques simples pour recommencer à vous écouter.",
    pt: "Reconectar-se consigo não é virar outra pessoa, é voltar. Práticas simples para voltar a se escutar.",
  },

  seoTitle: {
    es: "Cómo reconectar contigo mismo: guía práctica | Drevaia",
    en: "How to Reconnect With Yourself: a Practical Guide | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">A veces no estás roto. Solo estás lejos de ti.</p>

        <p className="mb-4">Entre responsabilidades, ruido y supervivencia, muchas personas se abandonan sin notarlo. No ocurre de un día para otro: es una suma de “luego lo hago”, de decir que sí cuando querías decir que no, de no escuchar el cansancio.</p>

        <p className="mb-4">Reconectar contigo no es volverte otra persona. Es regresar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Qué significa reconectar contigo?</h2>

        <p className="mb-4">Significa recuperar el contacto con lo que sientes, necesitas y valoras. Es poder responder, con cierta honestidad, preguntas simples: ¿cómo estoy?, ¿qué quiero?, ¿qué me hace bien y qué no?</p>

        <p className="mb-4">No requiere retirarte del mundo ni transformar tu vida. Empieza con la atención: volver a notarte.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales de que estás desconectado de ti</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>No sabes qué sientes, o respondes “bien” sin pensarlo.</li>
          <li>Decides por lo que otros esperan, no por lo que deseas.</li>
          <li>Te cuesta estar a solas sin hacer algo.</li>
          <li>Ignoras señales del cuerpo: cansancio, tensión, hambre, sueño.</li>
          <li>Sientes que actúas un papel.</li>
          <li>Hace tiempo que no haces nada solo porque te gusta.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Por qué nos desconectamos</h2>

        <p className="mb-4">La desconexión casi siempre tuvo una función: te ayudó a seguir. Cuando había que cumplir, cuidar o resistir, escucharte se volvió un lujo. Con el tiempo, lo que era una estrategia temporal se volvió costumbre.</p>

        <p className="mb-4">También influye el ruido: notificaciones, comparación constante, exceso de estímulos. Y a veces, haber aprendido de pequeño que lo que sentías no era bienvenido.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo empezar a reconectar</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Haz pausas diarias.</strong> Cinco minutos sin pantalla, sin tareas, sin música. Solo tú y lo que sientes.</li>
          <li><strong>Escucha lo que sientes.</strong> Pon nombre a la emoción sin juzgarla: “hoy estoy cansado”, “siento nostalgia”, “estoy irritable”. Nombrar es el primer paso para comprender.</li>
          <li><strong>Reduce el ruido externo.</strong> Silencia notificaciones, limita redes, elige qué información entra en tu día.</li>
          <li><strong>Haz algo que te nutra.</strong> Caminar, cocinar, dibujar, leer, estar con alguien que te hace bien. Que sea tuyo, sin objetivo ni rendimiento.</li>
          <li><strong>Di la verdad interna.</strong> Empieza en privado: escríbela. Luego, cuando estés listo, compártela con alguien de confianza.</li>
          <li><strong>Cuida tu cuerpo.</strong> Dormir, comer con regularidad y moverte te devuelven una base para sentir con más claridad.</li>
          <li><strong>Ve despacio.</strong> Reconectar es un hábito, no un evento.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Una rutina de diez minutos para volver a ti</h2>

        <p className="mb-4">Puedes hacerla cada mañana o cada noche.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Dos minutos:</strong> siéntate, respira lento y nota cómo está tu cuerpo.</li>
          <li><strong>Tres minutos:</strong> escribe sin filtro cómo te sientes hoy.</li>
          <li><strong>Tres minutos:</strong> responde: ¿qué necesito hoy? ¿Qué puedo soltar?</li>
          <li><strong>Dos minutos:</strong> elige una acción pequeña que sea para ti.</li>
        </ol>

        <p className="mb-4">Lo importante es repetirla. A las dos semanas empezarás a notar patrones.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Obstáculos frecuentes</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>“No tengo tiempo”.</strong> Empieza con un minuto. Lo importante es la constancia.</li>
          <li><strong>“Me da miedo lo que pueda encontrar”.</strong> Es comprensible. Ve poco a poco y, si algo es muy intenso, busca acompañamiento.</li>
          <li><strong>“Me siento egoísta”.</strong> Cuidarte no te quita capacidad de cuidar a otros; la sostiene.</li>
          <li><strong>“No siento nada”.</strong> Es una información válida. Sigue con las pausas: suele volver la sensibilidad poco a poco.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo suena la desconexión en el día a día</h2>
        <p className="mb-4">A veces se nota en frases pequeñas: “me da igual, lo que decidas tú”, “no sé, lo que quieran”, “no pasa nada” cuando sí pasa. Cada una por separado parece inocente. Juntas, enseñan a tu entorno, y a ti, que tu opinión no cuenta.</p>
        <p className="mb-4">Reconectar también es notar esas frases y animarte, de vez en cuando, a completar la oración con algo propio: “prefiero esto”, “hoy no puedo”, “me gustaría que…”.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">El cuerpo como puerta de entrada</h2>
        <p className="mb-4">Si ponerle nombre a lo que sientes todavía te resulta difícil, empieza por el cuerpo, que suele ser más fácil de escuchar que las emociones. Pregúntate: ¿dónde noto tensión?, ¿tengo el pecho apretado o el estómago cerrado?, ¿respiro corto?, ¿tengo hambre o sueño y llevo horas ignorándolo?</p>
        <p className="mb-4">Un cuerpo atendido da pistas concretas, y son más fáciles de aceptar que una emoción abstracta.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Una semana de práctica sencilla</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Lunes y martes:</strong> solo la pausa de cinco minutos, sin escribir nada.</li>
          <li><strong>Miércoles y jueves:</strong> añade nombrar una emoción, en voz baja o por escrito.</li>
          <li><strong>Viernes:</strong> haz una cosa pequeña solo porque te gusta.</li>
          <li><strong>Fin de semana:</strong> relee lo que escribiste y subraya lo que se repite.</li>
        </ul>
        <p className="mb-4">No es un programa terapéutico ni una prueba que superar. Es una manera ordenada de empezar, y puedes ajustarla a tu ritmo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene pedir ayuda profesional</h2>

        <p className="mb-4">Si al escucharte aparecen recuerdos dolorosos, angustia intensa o una tristeza que no cede, acompañarte con un psicólogo puede hacer el camino más seguro. También si sientes que no puedes con esto solo o si afecta tu trabajo, tu sueño o tus relaciones.</p>

        <p className="mb-4">Si has pensado en hacerte daño, busca ayuda ahora: llama a la línea de emergencias de tu país o a una línea de salud mental.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿Cuánto tarda en reconectarse uno consigo mismo?</strong> No hay un plazo fijo. Muchas personas notan más claridad en unas semanas de práctica diaria, pero es un proceso continuo.</p>

        <p className="mb-4"><strong>¿Necesito meditar?</strong> No es obligatorio. La meditación ayuda a algunas personas; otras prefieren escribir, caminar o hacer arte. Elige lo que puedas sostener.</p>

        <p className="mb-4"><strong>¿Puedo reconectar si llevo años desconectado?</strong> Sí. Es más lento si la desconexión es larga, pero la capacidad de sentir y escucharte sigue ahí.</p>

        <p className="mb-4"><strong>¿Es lo mismo que “amarse a uno mismo”?</strong> Es un paso previo. Antes de amarte, necesitas conocerte y escucharte.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">No tienes que convertirte en otra persona.</p>

        <p className="mb-4">Solo volver a la que dejaste de escuchar.</p>

        <p className="mb-4">Volver a ti puede cambiar toda tu vida.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres empezar con calma, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/por-que-me-siento-vacio" className="hover:text-[#c8964e]">¿Por qué me siento vacío?</a></li>
          <li><a href="/es/blog/por-que-me-siento-perdido" className="hover:text-[#c8964e]">¿Por qué me siento perdido?</a></li>
          <li><a href="/es/blog/vivir-en-automatico" className="hover:text-[#c8964e]">Vivir en automático</a></li>
          <li><a href="/es/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Cómo reconstruir la autoestima</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Sometimes you are not broken. You are just far from yourself.</p>

        <p className="mb-4">Between responsibilities, noise and survival, many people abandon themselves without noticing. It does not happen overnight: it is a sum of “I'll do it later”, of saying yes when you wanted to say no, of not listening to your tiredness.</p>

        <p className="mb-4">Reconnecting with yourself does not mean becoming someone else. It means coming back.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What does it mean to reconnect with yourself?</h2>

        <p className="mb-4">It means regaining contact with what you feel, need and value. It is being able to answer, with some honesty, simple questions: how am I? What do I want? What is good for me and what is not?</p>

        <p className="mb-4">It does not require withdrawing from the world or transforming your life. It starts with attention: noticing yourself again.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signs that you are disconnected from yourself</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>You do not know what you feel, or you answer “fine” without thinking.</li>
          <li>You decide based on what others expect, not on what you want.</li>
          <li>It is hard to be alone without doing something.</li>
          <li>You ignore your body's signals: tiredness, tension, hunger, sleep.</li>
          <li>You feel you are playing a role.</li>
          <li>It has been a long time since you did anything just because you like it.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Why we disconnect</h2>

        <p className="mb-4">Disconnection almost always had a function: it helped you keep going. When you had to deliver, care for others or endure, listening to yourself became a luxury. Over time, what was a temporary strategy became a habit.</p>

        <p className="mb-4">Noise also plays a part: notifications, constant comparison, too much stimulation. And sometimes, having learned as a child that what you felt was not welcome.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to start reconnecting</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Take daily pauses.</strong> Five minutes without a screen, without tasks, without music. Just you and what you feel.</li>
          <li><strong>Listen to what you feel.</strong> Name the emotion without judging it: “today I am tired”, “I feel nostalgic”, “I am irritable”. Naming is the first step to understanding.</li>
          <li><strong>Reduce the outside noise.</strong> Silence notifications, limit social media, choose what information enters your day.</li>
          <li><strong>Do something that nourishes you.</strong> Walking, cooking, drawing, reading, being with someone who is good for you. Let it be yours, with no goal and no performance.</li>
          <li><strong>Tell your inner truth.</strong> Start in private: write it down. Then, when you are ready, share it with someone you trust.</li>
          <li><strong>Take care of your body.</strong> Sleeping, eating regularly and moving give you a base from which to feel more clearly.</li>
          <li><strong>Go slowly.</strong> Reconnecting is a habit, not an event.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">A ten-minute routine to come back to yourself</h2>

        <p className="mb-4">You can do it every morning or every night.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Two minutes:</strong> sit down, breathe slowly and notice how your body is.</li>
          <li><strong>Three minutes:</strong> write, unfiltered, how you feel today.</li>
          <li><strong>Three minutes:</strong> answer: what do I need today? What can I let go of?</li>
          <li><strong>Two minutes:</strong> choose one small action that is for you.</li>
        </ol>

        <p className="mb-4">What matters is repeating it. After two weeks you will start to notice patterns.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common obstacles</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>“I don't have time.”</strong> Start with one minute. Consistency is what matters.</li>
          <li><strong>“I'm afraid of what I might find.”</strong> That is understandable. Go little by little and, if something is very intense, look for support.</li>
          <li><strong>“I feel selfish.”</strong> Taking care of yourself does not take away your ability to care for others; it sustains it.</li>
          <li><strong>“I don't feel anything.”</strong> That is valid information. Keep up the pauses: sensitivity usually comes back little by little.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What disconnection sounds like day to day</h2>
        <p className="mb-4">Sometimes it shows up in small phrases: “I don't mind, you decide”, “I don't know, whatever you want”, “it's nothing” when it is something. Each one on its own seems innocent. Together, they teach the people around you, and you, that your opinion does not count.</p>
        <p className="mb-4">Reconnecting also means noticing those phrases and daring, every once in a while, to complete the sentence with something of your own: “I prefer this”, “I can't today”, “I would like…”.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">The body as a way in</h2>
        <p className="mb-4">If naming what you feel is still hard, start with the body, which is usually easier to listen to than emotions. Ask yourself: where do I feel tension? Is my chest tight or my stomach closed? Is my breathing shallow? Am I hungry or sleepy and have I been ignoring it for hours?</p>
        <p className="mb-4">A body that is attended to gives concrete clues, and they are easier to accept than an abstract emotion.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">A simple week of practice</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Monday and Tuesday:</strong> only the five-minute pause, without writing anything.</li>
          <li><strong>Wednesday and Thursday:</strong> add naming one emotion, quietly or in writing.</li>
          <li><strong>Friday:</strong> do one small thing just because you like it.</li>
          <li><strong>Weekend:</strong> reread what you wrote and underline what repeats.</li>
        </ul>
        <p className="mb-4">It is not a therapeutic program or a test to pass. It is an orderly way to begin, and you can adjust it to your own pace.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to ask for professional help</h2>

        <p className="mb-4">If painful memories, intense distress or a sadness that will not ease appear as you listen to yourself, being accompanied by a psychologist can make the path safer. The same goes if you feel you cannot handle this alone or if it affects your work, your sleep or your relationships.</p>

        <p className="mb-4">If you have thought about harming yourself, seek help now: call your country's emergency number or a mental health line.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>How long does it take to reconnect with yourself?</strong> There is no fixed timeline. Many people notice more clarity after a few weeks of daily practice, but it is an ongoing process.</p>

        <p className="mb-4"><strong>Do I need to meditate?</strong> It is not required. Meditation helps some people; others prefer writing, walking or making art. Choose what you can sustain.</p>

        <p className="mb-4"><strong>Can I reconnect if I have been disconnected for years?</strong> Yes. It is slower if the disconnection has been long, but your capacity to feel and to listen to yourself is still there.</p>

        <p className="mb-4"><strong>Is it the same as “loving yourself”?</strong> It is a step before it. Before you can love yourself, you need to know and listen to yourself.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">You do not have to become someone else.</p>

        <p className="mb-4">Just go back to the one you stopped listening to.</p>

        <p className="mb-4">Coming back to yourself can change your whole life.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to begin gently, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/why-do-i-feel-empty" className="hover:text-[#c8964e]">Why do I feel empty?</a></li>
          <li><a href="/en/blog/why-do-i-feel-lost" className="hover:text-[#c8964e]">Why do I feel lost?</a></li>
          <li><a href="/en/blog/living-on-autopilot" className="hover:text-[#c8964e]">Living on autopilot</a></li>
          <li><a href="/en/blog/how-to-rebuild-self-esteem" className="hover:text-[#c8964e]">How to rebuild self-esteem after years of pain</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (<p>Se reconnecter à soi, c’est rentrer chez soi.</p>),
    pt: (<p>Reconectar-se consigo é voltar para casa.</p>),
  },
},
{
  slug: {
    es: "apego-ansioso-senales",
    en: "anxious-attachment-signs",
    fr: "signes-attachement-anxieux",
    pt: "sinais-apego-ansioso",
  },

  title: {
    es: "Apego ansioso: señales y cómo empezar a sanarlo",
    en: "Anxious attachment: signs and healing",
    fr: "Attachement anxieux : signes et guérison",
    pt: "Apego ansioso: sinais e cura",
  },

  description: {
    es: "¿Temes que te abandonen y sobrepiensas cada silencio? Descubre las señales del apego ansioso, su origen y cómo empezar a sanarlo.",
    en: "Afraid of being abandoned and overthinking every silence? Learn the signs of anxious attachment, where it comes from and how to begin healing.",
    fr: "Peur d'être abandonné et chaque silence vous fait ruminer ? Découvrez les signes de l'attachement anxieux, son origine et comment commencer à le guérir.",
    pt: "Tem medo de ser abandonado e remói cada silêncio? Conheça os sinais do apego ansioso, sua origem e como começar a curá-lo.",
  },

  seoTitle: {
    es: "Apego ansioso: señales, causas y cómo sanarlo | Drevaia",
    en: "Anxious Attachment: Signs, Causes and How to Heal | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">El apego ansioso no significa amar demasiado.</p>

        <p className="mb-4">Muchas veces significa temer perder tanto… que terminas perdiéndote tú.</p>

        <p className="mb-4">Si revisas el celular esperando una respuesta, si un silencio te hace imaginar lo peor, si das más de lo que recibes por miedo a que se vayan, este artículo es para ti. No para juzgarte, sino para ayudarte a entender qué hay detrás.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Qué es el apego ansioso?</h2>

        <p className="mb-4">El apego es la forma en que aprendimos a vincularnos con las personas que nos importan. La teoría del apego, que se desarrolló a partir de los estudios de John Bowlby y Mary Ainsworth, describe distintos estilos de vínculo. El apego ansioso es uno de ellos.</p>

        <p className="mb-4">No es un diagnóstico ni una etiqueta definitiva. Es un patrón: una manera de reaccionar ante la cercanía y la distancia en las relaciones, que se puede entender y, con trabajo, transformar.</p>

        <p className="mb-4">Nace cuando el amor se sintió incierto, inconsistente o condicionado. Cuando hay que estar atento para no perderlo, el cuerpo aprende a vigilar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales comunes de apego ansioso</h2>

        <p className="mb-4">No todas las personas las viven igual, ni con la misma intensidad. Estas son las más frecuentes:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Necesitas mucha validación.</strong> Preguntas si todo está bien, buscas confirmación de que te quieren, y la calma te dura poco.</li>
          <li><strong>Temes que te abandonen.</strong> Aunque no haya motivos claros, una parte de ti espera que la otra persona se vaya.</li>
          <li><strong>Sobrepiensas mensajes y silencios.</strong> Una respuesta corta o una tardanza se convierte en una historia entera en tu cabeza.</li>
          <li><strong>Te cuesta estar en calma si alguien se aleja.</strong> La distancia, incluso la normal, se siente como amenaza.</li>
          <li><strong>Das demasiado por miedo a perder.</strong> Complaces, cedes, te adaptas, aunque te cueste.</li>
          <li><strong>Tu paz depende de la respuesta externa.</strong> Tu estado de ánimo sube o baja según cómo te trate la otra persona ese día.</li>
          <li><strong>Te cuesta poner límites.</strong> Decir “no” parece arriesgar el vínculo.</li>
        </ul>

        <p className="mb-4">Reconocerte en algunas no significa que “tengas” apego ansioso como una enfermedad. Significa que hay un patrón al que vale la pena prestarle atención.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Qué lo origina</h2>

        <p className="mb-4">Suele nacer en vínculos donde el cariño era impredecible: a veces sí, a veces no. Un cuidador presente pero inconsistente, afecto que dependía de cómo te portabas, o relaciones posteriores donde el amor se sintió incierto.</p>

        <p className="mb-4">Aprendiste a vigilar el amor en lugar de sentirlo seguro.</p>

        <p className="mb-4">Eso no es un defecto de carácter. Fue una forma de adaptarte. El problema es que lo que antes te protegió hoy puede tenerte en alerta constante, incluso con personas que sí son confiables.</p>

        <p className="mb-4">También puede reactivarse en la adultez: una infidelidad, una ruptura dolorosa o una relación con alguien emocionalmente distante pueden intensificar un patrón que ya existía.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Es apego ansioso o es una relación que no te da seguridad?</h2>

        <p className="mb-4">Esta distinción es importante. A veces la inseguridad no viene solo de tu historia, sino de lo que la relación te da hoy.</p>

        <p className="mb-4">Pregúntate con honestidad:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>¿La otra persona es consistente entre lo que dice y lo que hace?</li>
          <li>¿Puedes expresar una necesidad sin miedo a represalias, burlas o castigo emocional?</li>
          <li>¿Tus dudas aparecen también con personas confiables, o sobre todo con esta?</li>
        </ul>

        <p className="mb-4">Si tu alerta se enciende ante conductas reales de desprecio, control, mentiras o silencios usados como castigo, no se trata de “trabajar tu apego” y aguantar. Se trata de proteger tu bienestar. Si esa es tu situación, hablar con un profesional es especialmente importante.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo empezar a sanarlo</h2>

        <p className="mb-4">Cambiar un patrón de apego no ocurre por decisión de un día. Se construye con práctica, y con relaciones que te den experiencias distintas. Estos son puntos de partida:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Aprende a regularte antes de reaccionar.</strong> Cuando sientas la urgencia de escribir, llamar o pedir confirmación, espera diez minutos. Respira lento, camina, bebe agua. La urgencia suele bajar sola.</li>
          <li><strong>Observa tus miedos sin obedecerlos.</strong> Ponles nombre: “ahora mismo tengo miedo de que me dejen”. Sentir un miedo no lo vuelve un hecho.</li>
          <li><strong>Construye vida propia fuera de la relación.</strong> Amistades, intereses, rutinas que sean tuyas. Cuanto más sostén tengas, menos pesa cada silencio.</li>
          <li><strong>Comunica necesidades con calma.</strong> En lugar de “nunca me escribes”, prueba con “me siento más tranquilo cuando sé de ti durante el día; ¿podemos hablar de eso?”. Pedir directamente funciona mejor que probar al otro.</li>
          <li><strong>Elige vínculos consistentes.</strong> La seguridad se aprende con personas que cumplen lo que dicen, a lo largo del tiempo.</li>
          <li><strong>Fortalece tu autoestima a diario.</strong> Cumple promesas pequeñas contigo, celebra lo que haces bien, háblate como lo harías con alguien a quien quieres.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejercicio para cuando sientas la ansiedad subir</h2>

        <p className="mb-4">La próxima vez que un mensaje sin respuesta te revuelva por dentro, escribe en un papel:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Qué está pasando</strong> (solo hechos): “No me ha respondido en tres horas”.</li>
          <li><strong>Qué historia me estoy contando:</strong> “Ya no le importo”.</li>
          <li><strong>Qué otras explicaciones podrían existir:</strong> “Está en reunión, sin batería, ocupado”.</li>
          <li><strong>Qué necesito yo ahora:</strong> “Calmarme y hacer algo que me haga bien”.</li>
        </ol>

        <p className="mb-4">No elimina el miedo, pero te devuelve algo que el apego ansioso suele quitar: la sensación de elegir cómo responder.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene buscar apoyo profesional</h2>

        <p className="mb-4">La terapia, en especial la que trabaja con vínculos, puede ayudarte a entender tu historia y a practicar formas más seguras de relacionarte. Considera consultar si:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Tu miedo al abandono te lleva a conductas que te hacen daño o dañan tus relaciones.</li>
          <li>La ansiedad en tus vínculos interfiere con tu trabajo o tu descanso.</li>
          <li>Vives una relación en la que te sientes controlado, humillado o con miedo.</li>
          <li>Notas que los mismos patrones se repiten una y otra vez.</li>
        </ul>

        <p className="mb-4">Si estás en peligro o has pensado en hacerte daño, busca ayuda inmediata en la línea de emergencias de tu país o en una línea de salud mental.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿El apego ansioso se puede cambiar?</strong> Sí. Los estilos de apego no son una condena. Con conciencia, práctica y vínculos que den seguridad, muchas personas desarrollan formas más tranquilas de relacionarse.</p>

        <p className="mb-4"><strong>¿Es lo mismo que ser celoso o dependiente?</strong> No necesariamente. Puede incluir celos o necesidad de cercanía, pero el centro está en el miedo a perder el vínculo, no en querer controlar.</p>

        <p className="mb-4"><strong>¿Solo ocurre en pareja?</strong> No. Puede aparecer también en amistades, en la familia o con figuras importantes, aunque en la pareja suele notarse más.</p>

        <p className="mb-4"><strong>¿Cómo puedo apoyar a alguien con apego ansioso?</strong> Siendo consistente: haciendo lo que dices, avisando cuando vas a tardar, y hablando de las necesidades sin burla. La paciencia ayuda, pero también son válidos tus propios límites.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">No eres intenso por sentir.</p>

        <p className="mb-4">Quizá solo aprendiste a amar desde el miedo.</p>

        <p className="mb-4">Y todo cambia cuando aprendes a amar desde la seguridad.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres empezar por ti, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <p className="mb-4">Para mirar con más profundidad lo que tus vínculos te reflejan, puedes leer <strong>Espejos para tu herida</strong>: <a href="https://payhip.com/b/cFJTb" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Ver Espejos para tu herida</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/por-que-me-siento-vacio" className="hover:text-[#c8964e]">¿Por qué me siento vacío?</a></li>
          <li><a href="/es/blog/como-sanar-heridas-emocionales" className="hover:text-[#c8964e]">Cómo sanar heridas emocionales</a></li>
          <li><a href="/es/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Cómo reconstruir la autoestima</a></li>
          <li><a href="/es/blog/sanar-abandono-emocional" className="hover:text-[#c8964e]">Sanar el abandono emocional</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Anxious attachment does not mean loving too much.</p>

        <p className="mb-4">Many times it means fearing the loss so much… that you end up losing yourself.</p>

        <p className="mb-4">If you check your phone waiting for a reply, if a silence makes you imagine the worst, if you give more than you receive out of fear that they will leave, this article is for you. Not to judge you, but to help you understand what is behind it.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What is anxious attachment?</h2>

        <p className="mb-4">Attachment is the way we learned to bond with the people who matter to us. Attachment theory, developed from the studies of John Bowlby and Mary Ainsworth, describes different bonding styles. Anxious attachment is one of them.</p>

        <p className="mb-4">It is not a diagnosis or a final label. It is a pattern: a way of reacting to closeness and distance in relationships, which can be understood and, with work, transformed.</p>

        <p className="mb-4">It is born when love felt uncertain, inconsistent or conditional. When you have to stay alert so as not to lose it, the body learns to keep watch.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common signs of anxious attachment</h2>

        <p className="mb-4">Not everyone experiences them in the same way or with the same intensity. These are the most frequent:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>You need a lot of validation.</strong> You ask whether everything is okay, you look for confirmation that you are loved, and the calm does not last.</li>
          <li><strong>You fear being abandoned.</strong> Even without clear reasons, a part of you expects the other person to leave.</li>
          <li><strong>You overthink messages and silences.</strong> A short reply or a delay becomes a whole story in your head.</li>
          <li><strong>It is hard to stay calm when someone pulls away.</strong> Distance, even ordinary distance, feels like a threat.</li>
          <li><strong>You give too much for fear of losing.</strong> You please, you give in, you adapt, even when it costs you.</li>
          <li><strong>Your peace depends on an outside response.</strong> Your mood goes up or down depending on how the other person treats you that day.</li>
          <li><strong>It is hard to set boundaries.</strong> Saying “no” seems to put the bond at risk.</li>
        </ul>

        <p className="mb-4">Recognizing yourself in some of these does not mean you “have” anxious attachment like an illness. It means there is a pattern worth paying attention to.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What causes it</h2>

        <p className="mb-4">It usually begins in bonds where affection was unpredictable: sometimes yes, sometimes no. A caregiver who was present but inconsistent, affection that depended on how you behaved, or later relationships where love felt uncertain.</p>

        <p className="mb-4">You learned to watch over love instead of feeling it as safe.</p>

        <p className="mb-4">That is not a character flaw. It was a way of adapting. The problem is that what once protected you can today keep you on constant alert, even with people who are trustworthy.</p>

        <p className="mb-4">It can also be reactivated in adulthood: an infidelity, a painful breakup or a relationship with someone emotionally distant can intensify a pattern that already existed.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Is it anxious attachment, or a relationship that does not make you feel secure?</h2>

        <p className="mb-4">This distinction matters. Sometimes insecurity does not come only from your history, but from what the relationship gives you today.</p>

        <p className="mb-4">Ask yourself honestly:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Is the other person consistent between what they say and what they do?</li>
          <li>Can you express a need without fear of retaliation, mockery or emotional punishment?</li>
          <li>Do your doubts also appear with trustworthy people, or mostly with this one?</li>
        </ul>

        <p className="mb-4">If your alarm goes off in response to real behaviors of contempt, control, lies or silence used as punishment, it is not about “working on your attachment” and putting up with it. It is about protecting your well-being. If that is your situation, talking to a professional is especially important.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to start healing it</h2>

        <p className="mb-4">Changing an attachment pattern does not happen with a decision made in one day. It is built with practice, and with relationships that give you different experiences. Here are some starting points:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Learn to regulate yourself before you react.</strong> When you feel the urge to write, call or ask for reassurance, wait ten minutes. Breathe slowly, walk, drink water. The urgency usually fades on its own.</li>
          <li><strong>Observe your fears without obeying them.</strong> Name them: “right now I am afraid they will leave me”. Feeling a fear does not make it a fact.</li>
          <li><strong>Build a life of your own outside the relationship.</strong> Friendships, interests, routines that are yours. The more support you have, the less each silence weighs.</li>
          <li><strong>Communicate needs calmly.</strong> Instead of “you never text me”, try “I feel calmer when I hear from you during the day; can we talk about that?”. Asking directly works better than testing the other person.</li>
          <li><strong>Choose consistent relationships.</strong> Security is learned with people who do what they say, over time.</li>
          <li><strong>Strengthen your self-esteem every day.</strong> Keep small promises to yourself, celebrate what you do well, speak to yourself the way you would to someone you love.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">An exercise for when you feel the anxiety rising</h2>

        <p className="mb-4">The next time an unanswered message stirs you up inside, write on a piece of paper:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>What is happening</strong> (facts only): “They haven't replied in three hours.”</li>
          <li><strong>What story I am telling myself:</strong> “They don't care about me anymore.”</li>
          <li><strong>What other explanations could exist:</strong> “They are in a meeting, out of battery, busy.”</li>
          <li><strong>What I need right now:</strong> “To calm down and do something that is good for me.”</li>
        </ol>

        <p className="mb-4">It does not eliminate the fear, but it gives back something that anxious attachment usually takes away: the sense of choosing how to respond.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to seek professional support</h2>

        <p className="mb-4">Therapy, especially therapy that works with relationships, can help you understand your history and practice safer ways of relating. Consider seeing someone if:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Your fear of abandonment leads you to behaviors that hurt you or damage your relationships.</li>
          <li>Anxiety in your relationships interferes with your work or your rest.</li>
          <li>You are in a relationship where you feel controlled, humiliated or afraid.</li>
          <li>You notice the same patterns repeating again and again.</li>
        </ul>

        <p className="mb-4">If you are in danger or have thought about harming yourself, seek immediate help through your country's emergency number or a mental health line.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>Can anxious attachment change?</strong> Yes. Attachment styles are not a life sentence. With awareness, practice and relationships that offer security, many people develop calmer ways of relating.</p>

        <p className="mb-4"><strong>Is it the same as being jealous or dependent?</strong> Not necessarily. It can include jealousy or a need for closeness, but the center is the fear of losing the bond, not wanting to control.</p>

        <p className="mb-4"><strong>Does it only happen in romantic relationships?</strong> No. It can also appear in friendships, in the family or with important figures, although it is usually more noticeable in a couple.</p>

        <p className="mb-4"><strong>How can I support someone with anxious attachment?</strong> By being consistent: doing what you say, letting them know when you will be late, and talking about needs without mockery. Patience helps, but your own boundaries are valid too.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">You are not intense for feeling.</p>

        <p className="mb-4">Maybe you simply learned to love from fear.</p>

        <p className="mb-4">And everything changes when you learn to love from security.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to start with yourself, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <p className="mb-4">To look more deeply at what your relationships reflect back to you, you can read <strong>Mirrors</strong>: <a href="https://payhip.com/b/lFxuV" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">See Mirrors</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/why-do-i-feel-empty" className="hover:text-[#c8964e]">Why do I feel empty?</a></li>
          <li><a href="/en/blog/heal-emotional-wounds" className="hover:text-[#c8964e]">How to heal emotional wounds</a></li>
          <li><a href="/en/blog/how-to-rebuild-self-esteem" className="hover:text-[#c8964e]">How to rebuild self-esteem after years of pain</a></li>
          <li><a href="/en/blog/heal-emotional-abandonment" className="hover:text-[#c8964e]">How to heal emotional abandonment</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (
      <>
        <p className="mb-4">L’attachement anxieux signifie souvent aimer avec peur.</p>
        <p className="mb-4">La guérison commence par la sécurité intérieure.</p>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Apego ansioso muitas vezes é amar com medo.</p>
        <p className="mb-4">A cura começa com segurança interna.</p>
      </>
    ),
  },
},
{
  slug: {
    es: "como-reconstruir-autoestima",
    en: "how-to-rebuild-self-esteem",
    fr: "comment-reconstruire-estime-de-soi",
    pt: "como-reconstruir-autoestima",
  },

  title: {
    es: "Cómo reconstruir la autoestima después de años de dolor",
    en: "How to rebuild self-esteem after years of pain",
    fr: "Reconstruire l’estime de soi après des années de douleur",
    pt: "Como reconstruir a autoestima após anos de dor",
  },

  description: {
    es: "La autoestima dañada se puede reconstruir. Señales, 7 pasos y un ejercicio de dos semanas para empezar, con apoyo cuando haga falta.",
    en: "Damaged self-esteem can be rebuilt. Learn the signs and the first steps to treat yourself with more respect, and when to seek support.",
    fr: "L'estime de soi abîmée peut se reconstruire. Découvrez les signes et les premiers pas pour vous traiter avec plus de respect, et quand chercher du soutien.",
    pt: "A autoestima ferida pode ser reconstruída. Conheça os sinais e os primeiros passos para se tratar com mais respeito, e quando buscar apoio.",
  },

  seoTitle: {
    es: "Cómo reconstruir la autoestima paso a paso | Drevaia",
    en: "How to Rebuild Self-Esteem After Years of Pain | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">La autoestima no siempre se rompe en un solo día.</p>

        <p className="mb-4">A veces se desgasta lentamente entre críticas, rechazo, abandono, comparaciones y años olvidándote de ti. Un comentario aquí, una ausencia allá, y un día descubres que te hablas con una dureza que a nadie más permitirías.</p>

        <p className="mb-4">Pero lo que fue herido también puede reconstruirse. No de golpe ni con frases de espejo, sino con hábitos pequeños y sostenidos.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Qué es la autoestima y por qué se daña?</h2>

        <p className="mb-4">La autoestima es la valoración que haces de ti: cómo te ves, cuánto te respetas y si sientes que mereces cuidado y amor. No es presumir ni creerte mejor que nadie; es poder reconocer tu valor sin tener que demostrarlo constantemente.</p>

        <p className="mb-4">Se forma sobre todo en las primeras etapas de la vida, a partir de cómo fuimos mirados y tratados, y se sigue moldeando después: en la escuela, en las relaciones, en el trabajo. Cuando esas experiencias fueron de crítica, comparación, indiferencia o rechazo, la conclusión que muchas personas sacan es: “el problema soy yo”.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales de autoestima dañada</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Sientes que nunca eres suficiente.</li>
          <li>Te comparas constantemente y casi siempre sales perdiendo.</li>
          <li>Te cuesta poner límites.</li>
          <li>Buscas validación externa para sentirte bien.</li>
          <li>Te hablas con dureza: “qué estúpido”, “no sirves para esto”.</li>
          <li>Saboteas oportunidades buenas o las rechazas antes de que otros lo hagan.</li>
          <li>Te cuesta aceptar elogios.</li>
          <li>Pides perdón por existir o por ocupar espacio.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Algo importante: no nació contigo</h2>

        <p className="mb-4">La baja autoestima muchas veces no nació contigo. Fue aprendida en ambientes donde no supieron reflejar tu valor. Y lo aprendido también puede desaprenderse.</p>

        <p className="mb-4">Eso no significa que la responsabilidad de repararlo sea tuya “por culpa propia”. Significa que tienes capacidad de cambiar la historia que te contaron sobre ti.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo empezar a reconstruirla</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Cuestiona la voz interna que te humilla.</strong> Cuando aparezca una frase cruel, pregunta: ¿a quién pertenece esta voz? ¿Se la diría a alguien que quiero?</li>
          <li><strong>Habla contigo como hablarías con alguien amado.</strong> No necesitas frases rosas; basta con ser justo y amable.</li>
          <li><strong>Celebra avances pequeños.</strong> Cumpliste algo, pediste ayuda, dijiste que no. Reconocerlo entrena al cerebro a notar lo que haces bien.</li>
          <li><strong>Aléjate de vínculos que te destruyen.</strong> No siempre es posible de inmediato; empieza por reducir la exposición y buscar apoyo.</li>
          <li><strong>Haz promesas pequeñas y cúmplelas.</strong> Cada promesa cumplida contigo es una prueba de confianza hacia ti.</li>
          <li><strong>Recuerda que tu valor no depende del rendimiento.</strong> No eres lo que logras ni lo que produces.</li>
          <li><strong>Rodéate de personas que te traten con respeto.</strong> La autoestima se reconstruye también en relaciones seguras.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejercicio de dos semanas: el registro de lo que sí hice</h2>

        <p className="mb-4">Cada noche escribe tres líneas:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Algo que hice hoy y estuvo bien, por pequeño que sea.</li>
          <li>Algo en lo que me traté con amabilidad.</li>
          <li>Un límite que respeté o una necesidad que escuché.</li>
        </ul>

        <p className="mb-4">Al cabo de dos semanas, léelo de nuevo. Ver los hechos por escrito pesa más que cualquier frase de ánimo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Lo que suele frenar el proceso</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Esperar sentirte digno para empezar a actuar.</strong> Normalmente es al revés: actúas con respeto hacia ti y la sensación llega después.</li>
          <li><strong>Perfeccionismo.</strong> Un día malo no borra el avance. Vuelve a empezar sin castigarte.</li>
          <li><strong>Compararte con la autoestima ajena.</strong> Lo que otros muestran no es lo que sienten.</li>
          <li><strong>Hacerlo solo cuando el dolor es muy fuerte.</strong> Funciona mejor la constancia tranquila.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo suena la voz interna dura y cómo responderle</h2>
        <p className="mb-4">La autoestima dañada suele hablar en frases absolutas: “siempre fallo”, “nunca hago nada bien”, “a nadie le importo”. Se sienten como hechos, pero son interpretaciones. Una forma de empezar a separarlas es traducirlas a algo más exacto:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>En vez de “siempre fallo”: “esta vez no salió como esperaba, y puedo ver qué aprender”.</li>
          <li>En vez de “no sirvo para esto”: “todavía no lo domino”.</li>
          <li>En vez de “soy un desastre”: “hoy cometí un error, y un error no me define”.</li>
        </ul>
        <p className="mb-4">No se trata de repetirte frases positivas que no te crees. Se trata de ser más preciso y menos cruel.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Autoestima y límites: dos cosas que se entrenan juntas</h2>
        <p className="mb-4">Cada vez que dices que sí queriendo decir que no, tu cuerpo registra que tus necesidades valen menos. Cada vez que dices un “no” tranquilo, registra lo contrario. Por eso poner límites es una de las prácticas que más ayudan a reconstruir la autoestima, aunque al principio produzca culpa.</p>
        <p className="mb-4">Empieza con límites de bajo riesgo: una invitación que no quieres aceptar, una tarea que no te corresponde, una hora de descanso que decides proteger.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Qué esperar del proceso</h2>
        <p className="mb-4">Habrá días buenos y días en que la voz crítica vuelva con fuerza. Eso no borra lo avanzado: es parte del camino. Con el tiempo suele notarse que esa voz tarda más en aparecer y que te recuperas antes.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene pedir ayuda profesional</h2>

        <p className="mb-4">La autoestima dañada puede estar relacionada con experiencias difíciles, ansiedad o depresión, y la terapia es una ayuda muy valiosa. Considera consultar si:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Tus pensamientos sobre ti son constantemente crueles o desesperanzados.</li>
          <li>Viviste maltrato, humillación o violencia.</li>
          <li>Te autolesionas o has pensado en hacerlo.</li>
          <li>La autocrítica afecta tu trabajo, tus relaciones o tu descanso.</li>
        </ul>

        <p className="mb-4">Si has pensado en hacerte daño, busca ayuda ahora: llama a la línea de emergencias de tu país o a una línea de salud mental.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿Se puede reconstruir la autoestima en la adultez?</strong> Sí. Es más lento cuando la herida es antigua, pero el cerebro sigue aprendiendo de nuevas experiencias a cualquier edad.</p>

        <p className="mb-4"><strong>¿Cuánto tarda?</strong> No hay una cifra. Los cambios pequeños suelen notarse en semanas; los más profundos, en meses o años.</p>

        <p className="mb-4"><strong>¿Las afirmaciones positivas funcionan?</strong> Pueden ayudar a algunas personas si son creíbles para ti. Cuando suenan falsas, suele funcionar mejor apoyarse en hechos concretos: lo que sí hiciste.</p>

        <p className="mb-4"><strong>¿Es lo mismo que ego o vanidad?</strong> No. La autoestima sana no necesita superioridad; se basa en respeto hacia uno mismo y hacia los demás.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">No necesitas convertirte en otra persona para merecer amor.</p>

        <p className="mb-4">Quizá solo necesitas dejar de mirarte con ojos que no eran tuyos.</p>

        <p className="mb-4">Y empezar a verte con verdad.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres empezar con calma, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/como-sanar-heridas-emocionales" className="hover:text-[#c8964e]">Cómo sanar heridas emocionales</a></li>
          <li><a href="/es/blog/apego-ansioso-senales" className="hover:text-[#c8964e]">Apego ansioso: señales y cómo empezar a sanarlo</a></li>
          <li><a href="/es/blog/sanar-abandono-emocional" className="hover:text-[#c8964e]">Sanar el abandono emocional</a></li>
          <li><a href="/es/blog/como-reconectar-contigo-mismo" className="hover:text-[#c8964e]">Cómo reconectar contigo mismo</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Self-esteem does not always break in a single day.</p>

        <p className="mb-4">Sometimes it wears down slowly amid criticism, rejection, abandonment, comparisons and years of forgetting about yourself. A comment here, an absence there, and one day you discover that you speak to yourself with a harshness you would never allow anyone else.</p>

        <p className="mb-4">But what was hurt can also be rebuilt. Not all at once or with mirror affirmations, but with small, sustained habits.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What is self-esteem and why does it get damaged?</h2>

        <p className="mb-4">Self-esteem is the value you place on yourself: how you see yourself, how much you respect yourself and whether you feel you deserve care and love. It is not boasting or believing you are better than anyone; it is being able to recognize your worth without having to prove it constantly.</p>

        <p className="mb-4">It forms mostly in the early stages of life, from how we were looked at and treated, and it keeps being shaped afterwards: at school, in relationships, at work. When those experiences involved criticism, comparison, indifference or rejection, the conclusion many people draw is: “the problem is me”.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signs of damaged self-esteem</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>You feel you are never enough.</li>
          <li>You compare yourself constantly and almost always come out behind.</li>
          <li>It is hard to set boundaries.</li>
          <li>You look for outside validation to feel good.</li>
          <li>You speak to yourself harshly: “how stupid”, “you're no good at this”.</li>
          <li>You sabotage good opportunities or turn them down before others can.</li>
          <li>It is hard to accept compliments.</li>
          <li>You apologize for existing or for taking up space.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Something important: it was not born with you</h2>

        <p className="mb-4">Low self-esteem often was not born with you. It was learned in environments that did not know how to reflect your worth. And what is learned can also be unlearned.</p>

        <p className="mb-4">That does not mean the responsibility for repairing it is yours “through your own fault”. It means you have the capacity to change the story you were told about yourself.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to start rebuilding it</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Question the inner voice that humiliates you.</strong> When a cruel phrase appears, ask: whose voice is this? Would I say it to someone I love?</li>
          <li><strong>Speak to yourself the way you would to someone you love.</strong> You do not need rosy phrases; it is enough to be fair and kind.</li>
          <li><strong>Celebrate small progress.</strong> You finished something, asked for help, said no. Recognizing it trains the brain to notice what you do well.</li>
          <li><strong>Move away from relationships that destroy you.</strong> It is not always possible right away; begin by reducing exposure and looking for support.</li>
          <li><strong>Make small promises and keep them.</strong> Every promise kept to yourself is proof of trust in yourself.</li>
          <li><strong>Remember that your worth does not depend on performance.</strong> You are not what you achieve or what you produce.</li>
          <li><strong>Surround yourself with people who treat you with respect.</strong> Self-esteem is also rebuilt in safe relationships.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">A two-week exercise: the log of what I did do</h2>

        <p className="mb-4">Every night, write three lines:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Something I did today that went well, however small.</li>
          <li>Something in which I treated myself kindly.</li>
          <li>A boundary I respected or a need I listened to.</li>
        </ul>

        <p className="mb-4">After two weeks, read it again. Seeing the facts in writing weighs more than any encouraging phrase.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What tends to slow the process down</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Waiting to feel worthy before you start acting.</strong> It is usually the other way around: you act with respect toward yourself and the feeling comes later.</li>
          <li><strong>Perfectionism.</strong> One bad day does not erase progress. Start again without punishing yourself.</li>
          <li><strong>Comparing yourself with other people's self-esteem.</strong> What others show is not what they feel.</li>
          <li><strong>Doing it only when the pain is very strong.</strong> Calm consistency works better.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What the harsh inner voice sounds like and how to answer it</h2>
        <p className="mb-4">Damaged self-esteem tends to speak in absolute phrases: “I always fail”, “I never do anything right”, “nobody cares about me”. They feel like facts, but they are interpretations. One way to start separating them is to translate them into something more accurate:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Instead of “I always fail”: “this time it did not go as I expected, and I can see what to learn”.</li>
          <li>Instead of “I'm no good at this”: “I haven't mastered it yet”.</li>
          <li>Instead of “I'm a mess”: “today I made a mistake, and a mistake does not define me”.</li>
        </ul>
        <p className="mb-4">It is not about repeating positive phrases you do not believe. It is about being more precise and less cruel.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Self-esteem and boundaries: two things that are trained together</h2>
        <p className="mb-4">Every time you say yes while meaning no, your body registers that your needs are worth less. Every time you say a calm “no”, it registers the opposite. That is why setting boundaries is one of the practices that help most in rebuilding self-esteem, even if it brings guilt at first.</p>
        <p className="mb-4">Start with low-risk boundaries: an invitation you do not want to accept, a task that is not yours, an hour of rest that you decide to protect.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What to expect from the process</h2>
        <p className="mb-4">There will be good days and days when the critical voice comes back strongly. That does not erase what you have gained: it is part of the path. Over time you usually notice that the voice takes longer to appear and that you recover sooner.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to ask for professional help</h2>

        <p className="mb-4">Damaged self-esteem can be related to difficult experiences, anxiety or depression, and therapy is a very valuable help. Consider seeing someone if:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Your thoughts about yourself are constantly cruel or hopeless.</li>
          <li>You lived through mistreatment, humiliation or violence.</li>
          <li>You self-harm or have thought about doing so.</li>
          <li>Self-criticism affects your work, your relationships or your rest.</li>
        </ul>

        <p className="mb-4">If you have thought about harming yourself, seek help now: call your country's emergency number or a mental health line.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>Can self-esteem be rebuilt in adulthood?</strong> Yes. It is slower when the wound is old, but the brain keeps learning from new experiences at any age.</p>

        <p className="mb-4"><strong>How long does it take?</strong> There is no figure. Small changes are usually noticeable within weeks; deeper ones, within months or years.</p>

        <p className="mb-4"><strong>Do positive affirmations work?</strong> They can help some people if they are believable to you. When they sound false, it usually works better to rely on concrete facts: what you did do.</p>

        <p className="mb-4"><strong>Is it the same as ego or vanity?</strong> No. Healthy self-esteem does not need superiority; it is based on respect for yourself and for others.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">You do not need to become someone else to deserve love.</p>

        <p className="mb-4">Maybe you only need to stop looking at yourself through eyes that were not yours.</p>

        <p className="mb-4">And begin to see yourself truthfully.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to begin gently, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/heal-emotional-wounds" className="hover:text-[#c8964e]">How to heal emotional wounds</a></li>
          <li><a href="/en/blog/anxious-attachment-signs" className="hover:text-[#c8964e]">Anxious attachment: signs and healing</a></li>
          <li><a href="/en/blog/heal-emotional-abandonment" className="hover:text-[#c8964e]">How to heal emotional abandonment</a></li>
          <li><a href="/en/blog/how-to-reconnect-with-yourself" className="hover:text-[#c8964e]">How to reconnect with yourself</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (
      <>
        <p className="mb-4">L’estime de soi peut se reconstruire.</p>
        <p className="mb-4">Ta valeur n’a jamais disparu.</p>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">A autoestima pode ser reconstruída.</p>
        <p className="mb-4">Seu valor nunca foi perdido.</p>
      </>
    ),
  },
},
{
  slug: {
    es: "sanar-abandono-emocional",
    en: "heal-emotional-abandonment",
    fr: "guerir-abandon-emotionnel",
    pt: "curar-abandono-emocional",
  },

  title: {
    es: "Cómo sanar el abandono emocional y volver a sentirte suficiente",
    en: "How to heal emotional abandonment",
    fr: "Guérir l’abandon émotionnel",
    pt: "Como curar o abandono emocional",
  },

  description: {
    es: "El abandono emocional deja huella, pero se puede sanar. Señales, 7 pasos y cuándo pedir ayuda profesional para sentirte suficiente.",
    en: "Emotional abandonment leaves a mark, but it can heal. Recognize the signs and take your first steps toward feeling like enough.",
    fr: "L'abandon émotionnel laisse des traces, mais on peut en guérir. Reconnaissez les signes et faites vos premiers pas pour vous sentir suffisant.",
    pt: "O abandono emocional deixa marcas, mas pode ser curado. Reconheça os sinais e dê os primeiros passos para se sentir suficiente.",
  },

  seoTitle: {
    es: "Cómo sanar el abandono emocional: guía | Drevaia",
    en: "How to Heal Emotional Abandonment: a Guide | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">El abandono emocional no siempre ocurre cuando alguien se va.</p>

        <p className="mb-4">A veces ocurre cuando alguien se queda… pero nunca está realmente contigo. Y también ocurre cuando aprendiste a abandonarte para que otros no te dejaran.</p>

        <p className="mb-4">Si te reconoces en esto, este artículo no pretende darte una fórmula mágica. Pretende ayudarte a ponerle nombre a lo que viviste y a empezar a dar pasos más seguros.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Qué es el abandono emocional?</h2>

        <p className="mb-4">Es la experiencia de no recibir presencia afectiva cuando la necesitabas: que nadie te escuchara, te validara o respondiera a lo que sentías. Puede darse en la infancia, con cuidadores que estaban pero no acompañaban, o en relaciones adultas con vínculos fríos, inconsistentes o ausentes.</p>

        <p className="mb-4">No necesita un hecho dramático. Muchas veces es una suma de pequeñas ausencias: la conversación que nunca ocurrió, el “no es para tanto”, el silencio cuando más necesitabas palabras.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales comunes</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Miedo intenso a que te dejen.</li>
          <li>Necesidad de aprobación constante.</li>
          <li>Tolerar migajas afectivas y agradecerlas.</li>
          <li>Ansiedad cuando alguien se distancia.</li>
          <li>Sentirte insuficiente o “demasiado” a la vez.</li>
          <li>Abandonarte para agradar: callar lo que sientes, ceder siempre.</li>
          <li>Dificultad para pedir ayuda o aceptar cuidado.</li>
          <li>Elegir vínculos donde tienes que esforzarte para ser visto.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo se vive por dentro</h2>

        <p className="mb-4">Quien creció con abandono emocional suele aprender dos cosas: que sus necesidades molestan y que el amor hay que ganarlo. De adulto, eso puede mostrarse de dos maneras opuestas: aferrarse a las personas por miedo a perderlas, o evitar la cercanía para no depender de nadie.</p>

        <p className="mb-4">Ambas son formas de protegerse. Ninguna es un defecto de carácter.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo empezar a sanar</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Reconoce que dolió.</strong> Sin minimizarlo ni compararlo con otros dolores. Lo que viviste cuenta.</li>
          <li><strong>Deja de normalizar vínculos fríos.</strong> Pregunta si lo que recibes es presencia o solo promesa.</li>
          <li><strong>Aprende a darte lo que pides afuera.</strong> Atención, escucha, tiempo. No sustituye a los demás, pero te evita depender de ellos para sentirte visto.</li>
          <li><strong>Pon límites al amor inconsistente.</strong> Puedes querer a alguien y, aun así, no aceptar que aparezca y desaparezca.</li>
          <li><strong>Fortalece tu valor interno.</strong> Cumple lo que te prometes, respeta tus necesidades, celebra lo que haces.</li>
          <li><strong>Busca relaciones recíprocas.</strong> La reciprocidad se nota en hechos sostenidos, no en discursos.</li>
          <li><strong>Permite que te cuiden.</strong> Al principio puede resultar extraño. Ve poco a poco.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Algo clave</h2>

        <p className="mb-4">Sanar abandono emocional no es dejar de amar. Es dejar de perseguir amor donde nunca hubo presencia real.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejercicio: la carta a la parte de ti que esperó</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li>Recuerda una situación en que necesitaste a alguien y no estuvo.</li>
          <li>Escribe una carta a ti mismo en ese momento: qué sentías, qué necesitabas.</li>
          <li>Responde como lo haría una persona que te cuida: “Te veo. No estabas exagerando. Merecías presencia”.</li>
          <li>Guárdala y léela de nuevo cuando vuelva esa sensación.</li>
        </ol>

        <p className="mb-4">Si es demasiado intenso, detente y pide acompañamiento.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuando se activa la herida</h2>
        <p className="mb-4">Suele activarse con detalles: un mensaje sin respuesta durante horas, un tono distinto, un plan cancelado. De pronto el cuerpo reacciona como si hubiera una amenaza grande: el corazón se acelera, la mente arma escenarios y sientes ganas de escribir veinte mensajes o de desaparecer.</p>
        <p className="mb-4">Ese momento se puede trabajar. Algunas ideas:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Nombra lo que ocurre:</strong> “se me activó el miedo a que me dejen”.</li>
          <li><strong>Espera antes de actuar:</strong> veinte minutos de espacio, un paseo, respiración lenta.</li>
          <li><strong>Distingue hechos de interpretaciones:</strong> ¿qué sé con certeza y qué estoy suponiendo?</li>
          <li><strong>Después, si la relación es segura, expresa lo que necesitas</strong> con una frase simple: “me quedé inquieto cuando no respondiste, ¿podemos hablarlo?”.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Pedir lo que necesitas, con frases sencillas</h2>
        <p className="mb-4">Quien aprendió que sus necesidades molestan suele pedir con rodeos, con disculpas o directamente no pedir. Practicar frases cortas y claras ayuda a que pedir deje de sentirse como una amenaza:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>“Necesito que me escuches unos minutos, no que me des una solución.”</li>
          <li>“Me ayudaría saber si vas a poder venir, aunque la respuesta sea no.”</li>
          <li>“Cuando desapareces sin avisar, me inquieto. Preferiría que me dijeras algo.”</li>
        </ul>
        <p className="mb-4">No hay garantía de que la otra persona responda como esperas, pero la respuesta que recibas te da información valiosa sobre ese vínculo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Qué esperar del proceso</h2>
        <p className="mb-4">Sanar el abandono emocional no es lineal. Habrá semanas en que te sientas sólido y otras en que una situación pequeña te devuelva el miedo de antes. No significa que hayas retrocedido: significa que la herida sigue siendo sensible y que ahora tienes más herramientas para atenderla.</p>
        <p className="mb-4">Cuando hay historias de infancia de por medio, hacerlo con acompañamiento terapéutico suele ser más seguro y más llevadero.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene pedir ayuda profesional</h2>

        <p className="mb-4">El abandono emocional deja huellas profundas, y la terapia puede ser decisiva. Busca apoyo si:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Los recuerdos o las emociones te desbordan.</li>
          <li>Repites relaciones que te hacen daño.</li>
          <li>Sientes miedo intenso o pánico ante la distancia de otros.</li>
          <li>Hay tristeza persistente, desesperanza o aislamiento.</li>
          <li>Viviste maltrato, negligencia grave o violencia.</li>
        </ul>

        <p className="mb-4">Si has pensado en hacerte daño, busca ayuda ahora: llama a la línea de emergencias de tu país o a una línea de salud mental.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿El abandono emocional es lo mismo que el apego ansioso?</strong> No. El abandono emocional es una experiencia vivida; el apego ansioso es un patrón de relación que puede surgir de ella, aunque no siempre.</p>

        <p className="mb-4"><strong>¿Puedo sanarlo si ocurrió en la infancia?</strong> Sí. No cambia lo que pasó, pero puedes cambiar cómo te afecta hoy, sobre todo con apoyo.</p>

        <p className="mb-4"><strong>¿Cómo sé si mi pareja me abandona emocionalmente?</strong> Si te sientes solo estando acompañado, tus necesidades se descartan con frecuencia y las conversaciones importantes se evitan, vale la pena hablarlo. Si no hay cambio o hay desprecio o control, busca apoyo.</p>

        <p className="mb-4"><strong>¿Sanar implica perdonar?</strong> No necesariamente. Puedes sanar sin reconciliarte ni justificar lo que pasó.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">No eras difícil de amar.</p>

        <p className="mb-4">Solo buscaste calor en lugares fríos.</p>

        <p className="mb-4">Y mereces aprender la diferencia.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres empezar con calma, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/apego-ansioso-senales" className="hover:text-[#c8964e]">Apego ansioso: señales y cómo empezar a sanarlo</a></li>
          <li><a href="/es/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Cómo reconstruir la autoestima</a></li>
          <li><a href="/es/blog/como-sanar-heridas-emocionales" className="hover:text-[#c8964e]">Cómo sanar heridas emocionales</a></li>
          <li><a href="/es/blog/por-que-atraigo-personas-frias" className="hover:text-[#c8964e]">¿Por qué atraigo personas frías?</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Emotional abandonment does not always happen when someone leaves.</p>

        <p className="mb-4">Sometimes it happens when someone stays… but is never truly with you. And it also happens when you learned to abandon yourself so that others would not leave you.</p>

        <p className="mb-4">If you recognize yourself in this, this article does not aim to give you a magic formula. It aims to help you put a name to what you lived through and to begin taking safer steps.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What is emotional abandonment?</h2>

        <p className="mb-4">It is the experience of not receiving emotional presence when you needed it: no one listened to you, validated you or responded to what you felt. It can happen in childhood, with caregivers who were there but did not accompany you, or in adult relationships with cold, inconsistent or absent bonds.</p>

        <p className="mb-4">It does not need a dramatic event. Often it is a sum of small absences: the conversation that never happened, the “it's not that big a deal”, the silence when you most needed words.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common signs</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Intense fear of being left.</li>
          <li>A need for constant approval.</li>
          <li>Tolerating emotional crumbs and being grateful for them.</li>
          <li>Anxiety when someone pulls away.</li>
          <li>Feeling insufficient and “too much” at the same time.</li>
          <li>Abandoning yourself to please: staying quiet about what you feel, always giving in.</li>
          <li>Difficulty asking for help or accepting care.</li>
          <li>Choosing relationships where you have to make an effort to be seen.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How it is lived from the inside</h2>

        <p className="mb-4">Someone who grew up with emotional abandonment usually learns two things: that their needs are a bother and that love has to be earned. As an adult, this can show up in two opposite ways: clinging to people for fear of losing them, or avoiding closeness so as not to depend on anyone.</p>

        <p className="mb-4">Both are ways of protecting yourself. Neither is a character flaw.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to start healing</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Acknowledge that it hurt.</strong> Without minimizing it or comparing it to other pain. What you lived counts.</li>
          <li><strong>Stop normalizing cold relationships.</strong> Ask whether what you receive is presence or only promises.</li>
          <li><strong>Learn to give yourself what you ask for outside.</strong> Attention, listening, time. It does not replace other people, but it keeps you from depending on them to feel seen.</li>
          <li><strong>Set limits on inconsistent love.</strong> You can care for someone and still not accept that they appear and disappear.</li>
          <li><strong>Strengthen your inner worth.</strong> Keep what you promise yourself, respect your needs, celebrate what you do.</li>
          <li><strong>Look for reciprocal relationships.</strong> Reciprocity shows in sustained actions, not in speeches.</li>
          <li><strong>Allow yourself to be cared for.</strong> At first it may feel strange. Go little by little.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Something key</h2>

        <p className="mb-4">Healing emotional abandonment is not about ceasing to love. It is about ceasing to chase love where there was never real presence.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">An exercise: the letter to the part of you that waited</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li>Remember a situation in which you needed someone and they were not there.</li>
          <li>Write a letter to yourself in that moment: what you felt, what you needed.</li>
          <li>Answer the way someone who cares for you would: “I see you. You were not exaggerating. You deserved presence.”</li>
          <li>Keep it and read it again when that feeling returns.</li>
        </ol>

        <p className="mb-4">If it is too intense, stop and ask for support.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When the wound is triggered</h2>
        <p className="mb-4">It is usually triggered by details: a message unanswered for hours, a different tone, a cancelled plan. Suddenly the body reacts as if there were a big threat: your heart speeds up, your mind builds scenarios and you feel like writing twenty messages or disappearing.</p>
        <p className="mb-4">That moment can be worked with. Some ideas:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Name what is happening:</strong> “my fear of being left has been triggered”.</li>
          <li><strong>Wait before acting:</strong> twenty minutes of space, a walk, slow breathing.</li>
          <li><strong>Separate facts from interpretations:</strong> what do I know for certain and what am I assuming?</li>
          <li><strong>Afterwards, if the relationship is safe, express what you need</strong> with a simple sentence: “I felt uneasy when you did not reply, can we talk about it?”.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Asking for what you need, in simple sentences</h2>
        <p className="mb-4">Someone who learned that their needs are a bother usually asks in roundabout ways, with apologies, or does not ask at all. Practicing short, clear sentences helps asking stop feeling like a threat:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>“I need you to listen to me for a few minutes, not to give me a solution.”</li>
          <li>“It would help me to know whether you will be able to come, even if the answer is no.”</li>
          <li>“When you disappear without telling me, I get uneasy. I would prefer you to tell me something.”</li>
        </ul>
        <p className="mb-4">There is no guarantee that the other person will respond as you hope, but the response you receive gives you valuable information about that relationship.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What to expect from the process</h2>
        <p className="mb-4">Healing emotional abandonment is not linear. There will be weeks when you feel solid and others when a small situation brings back the old fear. It does not mean you have gone backwards: it means the wound is still sensitive and that you now have more tools to tend it.</p>
        <p className="mb-4">When childhood stories are involved, doing it with therapeutic support is usually safer and easier to bear.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to ask for professional help</h2>

        <p className="mb-4">Emotional abandonment leaves deep marks, and therapy can be decisive. Seek support if:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Memories or emotions overwhelm you.</li>
          <li>You repeat relationships that hurt you.</li>
          <li>You feel intense fear or panic when others pull away.</li>
          <li>There is persistent sadness, hopelessness or isolation.</li>
          <li>You lived through mistreatment, serious neglect or violence.</li>
        </ul>

        <p className="mb-4">If you have thought about harming yourself, seek help now: call your country's emergency number or a mental health line.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>Is emotional abandonment the same as anxious attachment?</strong> No. Emotional abandonment is a lived experience; anxious attachment is a relationship pattern that can arise from it, though not always.</p>

        <p className="mb-4"><strong>Can I heal it if it happened in childhood?</strong> Yes. It does not change what happened, but you can change how it affects you today, especially with support.</p>

        <p className="mb-4"><strong>How do I know if my partner is emotionally abandoning me?</strong> If you feel alone while being accompanied, your needs are frequently dismissed and important conversations are avoided, it is worth talking about. If nothing changes or there is contempt or control, look for support.</p>

        <p className="mb-4"><strong>Does healing mean forgiving?</strong> Not necessarily. You can heal without reconciling or justifying what happened.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">You were not hard to love.</p>

        <p className="mb-4">You only looked for warmth in cold places.</p>

        <p className="mb-4">And you deserve to learn the difference.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to begin gently, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/anxious-attachment-signs" className="hover:text-[#c8964e]">Anxious attachment: signs and healing</a></li>
          <li><a href="/en/blog/how-to-rebuild-self-esteem" className="hover:text-[#c8964e]">How to rebuild self-esteem after years of pain</a></li>
          <li><a href="/en/blog/heal-emotional-wounds" className="hover:text-[#c8964e]">How to heal emotional wounds</a></li>
          <li><a href="/en/blog/why-do-i-attract-cold-people" className="hover:text-[#c8964e]">Why do I attract cold people?</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (
      <>
        <p className="mb-4">L’abandon émotionnel commence souvent à l’intérieur.</p>
        <p className="mb-4">Guérir, c’est choisir l’amour réciproque.</p>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">O abandono emocional muitas vezes começa por dentro.</p>
        <p className="mb-4">Curar é escolher amor recíproco.</p>
      </>
    ),
  },
},
{
  slug: {
    es: "por-que-atraigo-personas-frias",
    en: "why-do-i-attract-cold-people",
    fr: "pourquoi-jattire-des-personnes-froides",
    pt: "por-que-atraio-pessoas-frias",
  },

  title: {
    es: "¿Por qué atraigo personas frías?",
    en: "Why do I attract cold people?",
    fr: "Pourquoi j’attire des personnes froides ?",
    pt: "Por que atraio pessoas frias?",
  },

  description: {
    es: "Repetir vínculos fríos tiene explicación y salida. Por qué ocurre, cómo reconocerlo y 7 pasos para elegir relaciones sanas.",
    en: "Repeating emotionally distant relationships has an explanation, and a way out. Understand why it happens and how to choose differently.",
    fr: "Répéter des relations distantes a une explication, et une issue. Comprenez pourquoi cela arrive et comment choisir autrement.",
    pt: "Repetir relações distantes tem explicação e saída. Entenda por que acontece e como escolher de forma diferente.",
  },

  seoTitle: {
    es: "¿Por qué atraigo personas frías? Rompe el patrón | Drevaia",
    en: "Why Do I Attract Emotionally Cold People? | Drevaia",
  },

  translated: { en: true },

  content: {
    es: (
      <>
        <p className="mb-4">No siempre atraes personas frías.</p>

        <p className="mb-4">A veces reconoces como familiar lo que un día te dolió. Y el sistema nervioso suele confundir intensidad, distancia o incertidumbre con amor.</p>

        <p className="mb-4">Si te preguntas por qué acabas una y otra vez con personas que dan poco, tardan en responder o desaparecen cuando más las necesitas, esta lectura es para ti. No para culparte: para ayudarte a ver el patrón y a elegir distinto.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">¿Atraes personas frías o las eliges sin darte cuenta?</h2>

        <p className="mb-4">No es magia ni mala suerte. Tampoco es culpa tuya lo que otros hagan. Pero sí existe algo que se puede observar: solemos sentirnos atraídos por lo que nos resulta conocido, aunque nos haga daño.</p>

        <p className="mb-4">Si creciste ganando afecto con esfuerzo, o recibiéndolo a ratos, una relación donde tienes que perseguir al otro puede parecerte “química”. Y una persona disponible y constante puede parecerte aburrida. No porque lo sea, sino porque tu cuerpo no la reconoce todavía como amor.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Razones comunes por las que repites este patrón</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Normalizaste el afecto inconsistente.</strong> Si el cariño llegaba a veces sí y a veces no, aprendiste a esperar y a conformarte.</li>
          <li><strong>Confundes perseguir con amar.</strong> La ansiedad de esperar una respuesta se siente intensa, y la intensidad se confunde con pasión.</li>
          <li><strong>Sientes que debes ganarte el cariño.</strong> Entonces te esfuerzas más con quien da menos.</li>
          <li><strong>La disponibilidad emocional te parece aburrida.</strong> La calma se siente rara cuando estabas acostumbrado a la alerta.</li>
          <li><strong>Tu autoestima tolera menos de lo que mereces.</strong> Aceptas migajas porque crees que es lo que hay.</li>
          <li><strong>Buscas reparar heridas antiguas en relaciones nuevas.</strong> Esperas que alguien que no pudo darte lo que necesitas lo haga ahora.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Señales de que una relación es emocionalmente fría</h2>

        <p className="mb-4">No se trata de etiquetar ni diagnosticar a nadie; se trata de mirar conductas:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Inconsistencia constante: un día cerca, al siguiente ausente.</li>
          <li>Evita conversaciones profundas o las cambia de tema.</li>
          <li>Da migajas afectivas y espera que las agradezcas.</li>
          <li>Solo aparece cuando le conviene.</li>
          <li>Te hace dudar de lo evidente (“estás exagerando”).</li>
          <li>Tus necesidades siempre son “demasiado”.</li>
          <li>Después de hablar con ella, te quedas con más dudas que antes.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frío no es lo mismo que dañino</h2>

        <p className="mb-4">Hay personas distantes porque aprendieron a protegerse, y relaciones que se pueden hablar y mejorar. Pero si hay desprecio, humillación, control, mentiras repetidas o castigo con silencio, ya no es solo frialdad: es una dinámica que puede dañarte, y conviene buscar apoyo profesional o de personas de confianza.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cómo romper el patrón</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Trabaja tu valor personal.</strong> Cuanto más claro tengas lo que mereces, menos espacio hay para lo que te reduce.</li>
          <li><strong>Aprende a tolerar la calma, no solo la intensidad.</strong> Si alguien es constante y te inquieta, prueba a quedarte con la inquietud en vez de huir de ella.</li>
          <li><strong>Observa hechos, no promesas.</strong> Durante tres meses, fíjate en lo que hace, no en lo que dice que va a hacer.</li>
          <li><strong>Retírate de lo ambiguo.</strong> Si cada semana te preguntas “¿qué somos?”, ya tienes parte de la respuesta.</li>
          <li><strong>Elige reciprocidad.</strong> Busca a quien dé tanto como recibe, sin que tengas que pedirlo todo.</li>
          <li><strong>Sana heridas de abandono previas.</strong> Mientras no lo hagas, tenderás a repetir historias parecidas.</li>
          <li><strong>Date tiempo entre una relación y otra.</strong> Aprender a estar contigo evita buscar a alguien solo para llenar un hueco.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejercicio antes de iniciar o continuar un vínculo</h2>

        <p className="mb-4">Responde por escrito:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>¿Cómo me siento después de estar con esta persona: más tranquilo o más inquieto?</li>
          <li>¿Sus hechos coinciden con sus palabras?</li>
          <li>¿Estoy esforzándome yo más de lo que se esfuerza el otro?</li>
          <li>¿Puedo expresar una necesidad sin miedo?</li>
          <li>Si un amigo me contara esta relación, ¿qué le diría?</li>
        </ul>

        <p className="mb-4">No hay una respuesta correcta; sirve para mirar con honestidad.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un ejemplo de cómo se ve el patrón</h2>
        <p className="mb-4">Imagina que conoces a alguien que al principio escribe mucho y de pronto tarda días en responder. Cuando reaparece, es cálido, y tú sientes un gran alivio. Ese alivio se parece al amor, pero en realidad es el descanso de la ansiedad que esa misma situación produjo. Con el tiempo, la relación se organiza alrededor de esperar, interpretar y volver a esperar.</p>
        <p className="mb-4">Notar la diferencia entre alivio y bienestar es una de las pistas más útiles: el bienestar es estable, mientras que el alivio llega después de una tensión.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Qué cambia cuando eliges distinto</h2>
        <p className="mb-4">Al principio, una persona constante puede parecerte “sin chispa”. Ese aburrimiento muchas veces es el sistema nervioso extrañando la alerta. Si te quedas el tiempo suficiente, es posible que la calma deje de resultar aburrida y empiece a sentirse segura. Dale a esa transición unas semanas antes de decidir si hay química o solo costumbre.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas para hacerte si ya estás en una relación así</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>¿Qué parte de mí se queda esperando y qué parte ya se cansó?</li>
          <li>¿Qué le diría a un amigo que estuviera en mi lugar?</li>
          <li>¿Puedo hablar de esto con la otra persona sin que me haga sentir exagerado?</li>
          <li>¿Qué necesito para decidir con calma, sin urgencia?</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cuándo conviene pedir ayuda profesional</h2>

        <p className="mb-4">Si notas que repites relaciones que te hacen daño, o que la ansiedad en tus vínculos te desborda, la terapia puede ayudarte a entender el patrón y a construir relaciones más seguras. También si vives o viviste humillación, control, violencia o miedo en una relación.</p>

        <p className="mb-4">Si estás en peligro, llama ahora a la línea de emergencias de tu país. Si has pensado en hacerte daño, busca ayuda inmediata en una línea de salud mental.</p>

        <p className="mb-4">Este artículo es informativo y no sustituye la atención de un profesional de la salud.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Preguntas frecuentes</h2>

        <p className="mb-4"><strong>¿Por qué me atraen personas que no se comprometen?</strong> A menudo porque lo incierto reproduce una dinámica conocida y la ansiedad se confunde con atracción.</p>

        <p className="mb-4"><strong>¿Es culpa mía atraer a este tipo de personas?</strong> No. Lo que otros hacen no es tu responsabilidad. Sí puedes revisar qué tipo de vínculos eliges y qué toleras.</p>

        <p className="mb-4"><strong>¿Se puede dejar de repetir el patrón?</strong> Sí, con conciencia, límites y, muchas veces, acompañamiento terapéutico. Suele ser un proceso gradual.</p>

        <p className="mb-4"><strong>¿Cómo reconozco a alguien emocionalmente disponible?</strong> Es consistente, comunica con claridad, respeta tus límites y sus acciones coinciden con sus palabras, incluso cuando es incómodo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cierre Drevaia</h2>

        <p className="mb-4">No atraes personas frías porque vales poco.</p>

        <p className="mb-4">Quizá solo aprendiste a llamar amor a lo que dolía.</p>

        <p className="mb-4">Y hoy puedes aprender algo nuevo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Siguiente paso</h2>

        <p className="mb-4">Si quieres empezar con calma, descarga el ebook gratuito de Drevaia: <a href="/es/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recibir el libro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">También puede resonar contigo</p>

        <ul className="space-y-1">
          <li><a href="/es/blog/apego-ansioso-senales" className="hover:text-[#c8964e]">Apego ansioso: señales y cómo empezar a sanarlo</a></li>
          <li><a href="/es/blog/sanar-abandono-emocional" className="hover:text-[#c8964e]">Sanar el abandono emocional</a></li>
          <li><a href="/es/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Cómo reconstruir la autoestima</a></li>
          <li><a href="/es/blog/como-sanar-heridas-emocionales" className="hover:text-[#c8964e]">Cómo sanar heridas emocionales</a></li>
        </ul>

        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">You do not always attract cold people.</p>

        <p className="mb-4">Sometimes you recognize as familiar what once hurt you. And the nervous system often confuses intensity, distance or uncertainty with love.</p>

        <p className="mb-4">If you wonder why you keep ending up with people who give little, take a long time to reply or disappear when you need them most, this read is for you. Not to blame you: to help you see the pattern and choose differently.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Do you attract cold people, or do you choose them without realizing it?</h2>

        <p className="mb-4">It is not magic or bad luck. Nor is what others do your fault. But there is something that can be observed: we tend to be drawn to what feels familiar, even when it hurts us.</p>

        <p className="mb-4">If you grew up earning affection through effort, or receiving it only now and then, a relationship where you have to chase the other person can feel like “chemistry”. And a person who is available and consistent can feel boring. Not because they are, but because your body does not yet recognize them as love.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Common reasons you repeat this pattern</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>You normalized inconsistent affection.</strong> If care came sometimes yes and sometimes no, you learned to wait and settle.</li>
          <li><strong>You confuse chasing with loving.</strong> The anxiety of waiting for a reply feels intense, and intensity gets mistaken for passion.</li>
          <li><strong>You feel you must earn affection.</strong> So you try harder with the person who gives less.</li>
          <li><strong>Emotional availability seems boring to you.</strong> Calm feels strange when you were used to being on alert.</li>
          <li><strong>Your self-esteem tolerates less than you deserve.</strong> You accept crumbs because you believe that is all there is.</li>
          <li><strong>You try to repair old wounds in new relationships.</strong> You hope that someone who could not give you what you need will give it now.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signs that a relationship is emotionally cold</h2>

        <p className="mb-4">It is not about labeling or diagnosing anyone; it is about looking at behaviors:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Constant inconsistency: close one day, absent the next.</li>
          <li>They avoid deep conversations or change the subject.</li>
          <li>They give emotional crumbs and expect you to be grateful.</li>
          <li>They only show up when it suits them.</li>
          <li>They make you doubt the obvious (“you're exaggerating”).</li>
          <li>Your needs are always “too much”.</li>
          <li>After talking to them, you are left with more doubts than before.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cold is not the same as harmful</h2>

        <p className="mb-4">Some people are distant because they learned to protect themselves, and some relationships can be talked through and improved. But if there is contempt, humiliation, control, repeated lies or punishment through silence, it is no longer just coldness: it is a dynamic that can harm you, and it is wise to seek professional support or the support of people you trust.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How to break the pattern</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Work on your personal worth.</strong> The clearer you are about what you deserve, the less room there is for what diminishes you.</li>
          <li><strong>Learn to tolerate calm, not just intensity.</strong> If someone is consistent and it makes you uneasy, try staying with the unease instead of running from it.</li>
          <li><strong>Observe facts, not promises.</strong> For three months, pay attention to what they do, not to what they say they will do.</li>
          <li><strong>Step back from the ambiguous.</strong> If every week you ask yourself “what are we?”, you already have part of the answer.</li>
          <li><strong>Choose reciprocity.</strong> Look for someone who gives as much as they receive, without you having to ask for everything.</li>
          <li><strong>Heal earlier wounds of abandonment.</strong> As long as you do not, you will tend to repeat similar stories.</li>
          <li><strong>Give yourself time between one relationship and the next.</strong> Learning to be with yourself keeps you from seeking someone just to fill a gap.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">An exercise before starting or continuing a relationship</h2>

        <p className="mb-4">Answer in writing:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>How do I feel after being with this person: calmer or more uneasy?</li>
          <li>Do their actions match their words?</li>
          <li>Am I putting in more effort than they are?</li>
          <li>Can I express a need without fear?</li>
          <li>If a friend told me about this relationship, what would I say to them?</li>
        </ul>

        <p className="mb-4">There is no right answer; it is for looking honestly.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">An example of what the pattern looks like</h2>
        <p className="mb-4">Imagine you meet someone who at first writes a lot and suddenly takes days to reply. When they reappear, they are warm, and you feel great relief. That relief looks like love, but it is actually the rest from the anxiety that the same situation produced. Over time, the relationship becomes organized around waiting, interpreting and waiting again.</p>
        <p className="mb-4">Noticing the difference between relief and well-being is one of the most useful clues: well-being is stable, while relief comes after tension.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">What changes when you choose differently</h2>
        <p className="mb-4">At first, a consistent person may seem to you “without spark”. That boredom is often the nervous system missing the alert. If you stay long enough, it is possible that the calm stops feeling boring and begins to feel safe. Give that transition a few weeks before deciding whether there is chemistry or just habit.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions to ask yourself if you are already in a relationship like this</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Which part of me keeps waiting and which part is already tired?</li>
          <li>What would I tell a friend who was in my place?</li>
          <li>Can I talk about this with the other person without them making me feel I am exaggerating?</li>
          <li>What do I need in order to decide calmly, without urgency?</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">When it is a good idea to ask for professional help</h2>

        <p className="mb-4">If you notice that you repeat relationships that hurt you, or that anxiety in your relationships overwhelms you, therapy can help you understand the pattern and build safer relationships. The same applies if you live or lived through humiliation, control, violence or fear in a relationship.</p>

        <p className="mb-4">If you are in danger, call your country's emergency number now. If you have thought about harming yourself, seek immediate help through a mental health line.</p>

        <p className="mb-4">This article is for information only and does not replace the care of a health professional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently asked questions</h2>

        <p className="mb-4"><strong>Why am I attracted to people who do not commit?</strong> Often because uncertainty reproduces a familiar dynamic and anxiety gets mistaken for attraction.</p>

        <p className="mb-4"><strong>Is it my fault that I attract this kind of person?</strong> No. What others do is not your responsibility. You can, however, review what kinds of relationships you choose and what you tolerate.</p>

        <p className="mb-4"><strong>Can I stop repeating the pattern?</strong> Yes, with awareness, boundaries and, often, therapeutic support. It is usually a gradual process.</p>

        <p className="mb-4"><strong>How do I recognize someone who is emotionally available?</strong> They are consistent, communicate clearly, respect your boundaries and their actions match their words, even when it is uncomfortable.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Drevaia closing</h2>

        <p className="mb-4">You do not attract cold people because you are worth little.</p>

        <p className="mb-4">Maybe you simply learned to call what hurt “love”.</p>

        <p className="mb-4">And today you can learn something new.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Next step</h2>

        <p className="mb-4">If you want to begin gently, download Drevaia's free ebook: <a href="/en/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Get the free book</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">You may also resonate with</p>

        <ul className="space-y-1">
          <li><a href="/en/blog/anxious-attachment-signs" className="hover:text-[#c8964e]">Anxious attachment: signs and healing</a></li>
          <li><a href="/en/blog/heal-emotional-abandonment" className="hover:text-[#c8964e]">How to heal emotional abandonment</a></li>
          <li><a href="/en/blog/how-to-rebuild-self-esteem" className="hover:text-[#c8964e]">How to rebuild self-esteem after years of pain</a></li>
          <li><a href="/en/blog/heal-emotional-wounds" className="hover:text-[#c8964e]">How to heal emotional wounds</a></li>
        </ul>

        </div>
      </>
    ),

    fr: (
      <>
        <p className="mb-4">Vous répétez peut-être des schémas émotionnels familiers.</p>
        <p className="mb-4">Guérir, c’est choisir la constance.</p>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Você pode estar repetindo padrões emocionais familiares.</p>
        <p className="mb-4">Curar é escolher constância.</p>
      </>
    ),
  },
},
];