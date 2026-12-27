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
    pt: "Por que me sinto vazio? Causas e como sair | Drevaia",
    fr: "Pourquoi je me sens vide ? Causes et comment en sortir | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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
        <p className="mb-4">Parfois, rien ne manque à l’extérieur… et pourtant tu ressens un creux à l’intérieur.</p>

        <p className="mb-4">Tu as des responsabilités, des personnes, des routines, même de bons moments. Mais quand tout se calme, le soir, dans les transports, un dimanche après-midi, cette sensation difficile à expliquer apparaît&nbsp;: le vide.</p>

        <p className="mb-4">Si tu es arrivé ici à la recherche d’une explication, commençons par l’essentiel&nbsp;: ressentir du vide ne fait pas de toi quelqu’un de brisé ni d’ingrat. C’est un signal. Et les signaux peuvent se comprendre.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Que signifie ressentir un vide émotionnel&nbsp;?</h2>

        <p className="mb-4">Le vide émotionnel n’est pas un diagnostic. C’est une expérience que beaucoup de personnes décrivent avec d’autres mots&nbsp;: un creux, se sentir éteint, vivre derrière une vitre, tout faire correctement et ne rien ressentir.</p>

        <p className="mb-4">Il ne ressemble pas toujours à de la tristesse. Souvent, c’est plutôt une absence&nbsp;: ni mal ni bien, simplement plat.</p>

        <p className="mb-4">Dans la plupart des cas, cela ne veut pas dire que tu es brisé. Cela veut dire que tu es déconnecté de toi depuis trop longtemps. Tu as appris à fonctionner, à assurer, à continuer… mais pas forcément à t’écouter.</p>

        <p className="mb-4">Il est vrai que cette sensation peut aussi accompagner des états comme la dépression ou l’anxiété. C’est pourquoi nous expliquons plus bas quand il est préférable d’en parler à un professionnel.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Les raisons fréquentes pour lesquelles tu te sens vide</h2>

        <p className="mb-4">Il n’y a pas une seule cause, et ce n’est presque jamais une seule. Voici celles qui reviennent le plus souvent&nbsp;:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Tu vis pour les autres et non pour toi.</strong> Tu t’occupes, tu résous, tu soutiens. Tes besoins passent toujours après, et «&nbsp;après&nbsp;» n’arrive jamais.</li>
          <li><strong>Tu ignores des émotions en attente.</strong> Un deuil que tu n’as pas fait, une colère que tu n’as pas dite, une fatigue que tu ne t’es pas permise. Ce qui n’est pas ressenti ne disparaît pas&nbsp;: cela s’accumule.</li>
          <li><strong>Tu te remplis de distractions pour ne pas ressentir.</strong> Écrans, travail sans pause, achats, compagnie constante. Se distraire est humain&nbsp;; le problème, c’est quand c’est la seule façon d’éviter de te retrouver seul avec toi-même.</li>
          <li><strong>Tu as normalisé le fait de survivre en mode automatique.</strong> Te lever, assurer, te coucher, recommencer. Avec le temps, la routine cesse d’être un appui et devient une anesthésie.</li>
          <li><strong>Tu as perdu le contact avec ce que tu désires vraiment.</strong> Quand tu choisis depuis des années ce que tu «&nbsp;dois&nbsp;», il devient difficile de savoir ce que tu veux.</li>
        </ol>

        <p className="mb-4">Les changements d’étape jouent aussi&nbsp;: une rupture, une perte, un déménagement ou un changement de travail, ou le fait d’avoir enfin obtenu quelque chose que tu poursuivais et de sentir que cela n’a pas comblé ce que tu espérais. Et parfois, il y a une composante physique (manque de sommeil, épuisement prolongé, certains problèmes de santé), c’est pourquoi il vaut mieux ne pas écarter un bilan médical.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes courants du vide émotionnel</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Rien ne t’enthousiasme vraiment, pas même ce qui le faisait avant.</li>
          <li>Tu ressens une fatigue intérieure constante, même quand tu dors.</li>
          <li>Tout semble répétitif, comme si les jours étaient des copies.</li>
          <li>Tu cherches à combler quelque chose sans savoir quoi.</li>
          <li>Tu as du mal à ressentir de la plénitude, même dans les bons moments.</li>
          <li>Tu es entouré de gens et tu te sens loin.</li>
          <li>Tu dis «&nbsp;ça va&nbsp;» par habitude, pas parce que tu le ressens.</li>
        </ul>

        <p className="mb-4">Si tu te reconnais dans plusieurs de ces signes, ce n’est pas une sentence. C’est une information sur ton état.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Vide, tristesse et épuisement&nbsp;: comment les distinguer</h2>

        <p className="mb-4">Ils se ressemblent, mais ils demandent des choses différentes&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Tristesse&nbsp;:</strong> il y a de la douleur, et elle a généralement une cause reconnaissable. Elle demande à être exprimée et accompagnée.</li>
          <li><strong>Épuisement&nbsp;:</strong> il y a un manque d’énergie dû à la surcharge. Il demande un vrai repos et moins d’exigences.</li>
          <li><strong>Vide&nbsp;:</strong> il y a de la déconnexion ou un manque de sens, parfois sans raison claire. Il demande que tu recommences à t’écouter et que tu retrouves ce qui compte pour toi.</li>
        </ul>

        <p className="mb-4">Ils peuvent se mélanger. L’important, c’est que tu n’as pas besoin d’y voir clair pour commencer.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment commencer à en sortir</h2>

        <p className="mb-4">Il ne s’agit pas de te remplir davantage. Il s’agit de revenir à toi. Ces étapes sont petites volontairement&nbsp;: ce qui est petit se tient dans la durée.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Mets des mots sur ce que tu ressens.</strong> Écris en une phrase comment tu vas aujourd’hui, sans fioritures. Nommer réduit la confusion.</li>
          <li><strong>Fais une pause sans distractions.</strong> Dix minutes par jour sans écran&nbsp;: marcher, t’asseoir près d’une fenêtre, respirer. Au début, c’est inconfortable&nbsp;; c’est normal.</li>
          <li><strong>Retrouve un petit désir.</strong> Fais la liste de dix choses que tu aimais ou que tu avais envie d’essayer. Choisis-en une et fais-la cette semaine, même si tu n’en as pas très envie.</li>
          <li><strong>Prends soin de l’essentiel.</strong> Dormir, manger régulièrement, bouger, recevoir la lumière du jour. Ce n’est pas toute la solution, mais sans cela tout pèse davantage.</li>
          <li><strong>Parle à quelqu’un de confiance.</strong> Dire à voix haute «&nbsp;ces derniers temps, je me sens vide&nbsp;» enlève du pouvoir au silence.</li>
          <li><strong>Donne-toi du temps.</strong> Le vide s’est formé pendant des années. En sortir est aussi un processus, pas une affaire d’un jour.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exercice de dix minutes pour ce soir</h2>

        <p className="mb-4">Prends une feuille et un stylo. Réponds honnêtement, sans te demander si cela sonne bien&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Qu’est-ce que j’ignore depuis un moment&nbsp;?</li>
          <li>Qu’est-ce qui me fait vraiment mal&nbsp;?</li>
          <li>De quoi ai-je besoin sans me l’autoriser&nbsp;?</li>
          <li>Est-ce que je vis ma vie ou est-ce que je la survis&nbsp;?</li>
          <li>Si personne ne devait me juger, qu’aimerais-je changer en premier&nbsp;?</li>
        </ul>

        <p className="mb-4">Tu n’as rien à résoudre. Relis-le le lendemain. Ce qui se répète dans tes réponses indique souvent par où commencer.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il est préférable de demander l’aide d’un professionnel</h2>

        <p className="mb-4">Écrire, faire des pauses et parler à quelqu’un aident. Mais il y a des moments où s’accompagner seul ne suffit pas. Consulte un psychologue, un psychiatre ou un médecin si&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Le vide dure plus de deux semaines d’affilée.</li>
          <li>Il affecte ton travail, tes études ou tes relations.</li>
          <li>Tu as perdu l’intérêt pour presque tout, et pas seulement pour certaines choses.</li>
          <li>Ton sommeil ou ton appétit ont beaucoup changé.</li>
          <li>Tu ressens un désespoir qui ne part pas.</li>
        </ul>

        <p className="mb-4">Si tu as pensé à te faire du mal ou à mettre fin à tes jours, cherche de l’aide maintenant&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24) ou, en cas d’urgence, le 15 (SAMU) ou le 112&nbsp;; ailleurs, contacte le numéro d’urgence local ou une ligne d’écoute en santé mentale, ou tourne-toi vers quelqu’un qui peut rester avec toi en ce moment. Tu n’as pas besoin d’attendre d’aller «&nbsp;plus mal&nbsp;» pour demander de l’aide.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>Est-il normal de ressentir du vide alors que tout va bien dans ma vie&nbsp;?</strong> C’est plus courant qu’on ne le dit. Avoir tout en ordre à l’extérieur ne garantit pas de se sentir connecté à l’intérieur&nbsp;; cela arrive souvent justement quand le calme revient enfin.</p>

        <p className="mb-4"><strong>Le vide émotionnel, est-ce la même chose que la dépression&nbsp;?</strong> Pas nécessairement. Le vide est une expérience&nbsp;; la dépression est un diagnostic clinique que seul un professionnel peut évaluer. Ils peuvent coïncider, c’est pourquoi il est important de consulter si cela dure ou te limite.</p>

        <p className="mb-4"><strong>Combien de temps cela met-il à passer&nbsp;?</strong> Il n’y a pas de délai fixe. Cela dépend de son origine et de ce que tu changes. Beaucoup de personnes remarquent un changement quand elles commencent à s’écouter régulièrement, mais c’est un processus progressif.</p>

        <p className="mb-4"><strong>Comment arrêter de me sentir vide rapidement&nbsp;?</strong> Il n’existe pas de raccourci honnête. Ce qui soulage tout de suite (te distraire, te remplir d’activités) ramène souvent le vide ensuite. Ce qui fonctionne est lent&nbsp;: revenir à toi, pas à pas.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Peut-être que tu n’es pas vide.</p>

        <p className="mb-4">Peut-être que tu es plein de tout ce que tu n’as jamais exprimé.</p>

        <p className="mb-4">Et la guérison commence quand tu cesses de te fuir.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer en douceur, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <p className="mb-4">Et si tu sens que ton vide a des racines plus profondes, <strong>Blessures Invisibles</strong> t’accompagne pour comprendre comment ce que tu as vécu continue de façonner ce que tu ressens aujourd’hui&nbsp;: <a href="https://payhip.com/b/6xTwV" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Voir Blessures Invisibles</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/vivre-en-mode-automatique" className="hover:text-[#c8964e]">Vivre en mode automatique</a></li>
          <li><a href="/fr/blog/guerir-blessures-emotionnelles" className="hover:text-[#c8964e]">Comment guérir les blessures émotionnelles</a></li>
          <li><a href="/fr/blog/pourquoi-je-me-sens-perdu" className="hover:text-[#c8964e]">Pourquoi je me sens perdu&nbsp;?</a></li>
          <li><a href="/fr/blog/comment-se-reconnecter-a-soi" className="hover:text-[#c8964e]">Comment se reconnecter à soi</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Às vezes não falta nada por fora… e, mesmo assim, você sente um buraco por dentro.</p>

        <p className="mb-4">Você tem responsabilidades, pessoas, rotinas, até bons momentos. Mas, quando tudo se acalma —à noite, no trajeto de volta, numa tarde de domingo— aparece aquela sensação difícil de explicar: o vazio.</p>

        <p className="mb-4">Se você chegou aqui em busca de uma explicação, vamos começar pelo essencial: sentir vazio não faz de você alguém quebrado nem ingrato. É um sinal. E os sinais podem ser compreendidos.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que significa sentir vazio emocional?</h2>

        <p className="mb-4">O vazio emocional não é um diagnóstico. É uma experiência que muitas pessoas descrevem com outras palavras: um buraco, sentir-se apagado, viver atrás de um vidro, fazer tudo certo e não sentir nada.</p>

        <p className="mb-4">Nem sempre se parece com tristeza. Muitas vezes é mais uma ausência: nem mal, nem bem, apenas plano.</p>

        <p className="mb-4">Na maioria dos casos, isso não significa que você esteja quebrado. Significa que faz tempo demais que você está desconectado de si. Você aprendeu a funcionar, a cumprir, a seguir em frente… mas não necessariamente a se escutar.</p>

        <p className="mb-4">É verdade que essa sensação também pode acompanhar quadros como a depressão ou a ansiedade. Por isso, mais adiante, explicamos quando vale a pena conversar com um profissional.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Motivos frequentes pelos quais você se sente vazio</h2>

        <p className="mb-4">Não existe uma causa única, e quase nunca é só uma. Estas são as que mais se repetem:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Você vive para os outros e não para si.</strong> Cuida, resolve, sustenta. As suas necessidades ficam sempre para depois, e o “depois” nunca chega.</li>
          <li><strong>Você ignora emoções pendentes.</strong> Um luto que não viveu, uma raiva que não disse, um cansaço que não se permitiu sentir. O que não se sente não desaparece: se acumula.</li>
          <li><strong>Você se enche de distrações para não sentir.</strong> Telas, trabalho sem pausa, compras, companhia constante. Distrair-se é humano; o problema é quando essa é a única forma de não ficar a sós consigo.</li>
          <li><strong>Você normalizou sobreviver no automático.</strong> Levantar, cumprir, deitar, repetir. Com o tempo, a rotina deixa de ser um apoio e se torna uma anestesia.</li>
          <li><strong>Você perdeu a conexão com o que realmente deseja.</strong> Quando passa anos escolhendo o que “deve”, fica difícil saber o que quer.</li>
        </ol>

        <p className="mb-4">As mudanças de etapa também influenciam: um término, uma perda, uma mudança de cidade ou de trabalho, ou ter finalmente conquistado algo que você perseguia e sentir que não preencheu o que esperava. E, às vezes, há um componente físico —sono insuficiente, exaustão prolongada, certas condições de saúde—, por isso convém não descartar uma avaliação médica.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais comuns do vazio emocional</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Nada empolga de verdade, nem o que antes empolgava.</li>
          <li>Você sente um cansaço interno constante, mesmo dormindo.</li>
          <li>Tudo parece repetitivo, como se os dias fossem cópias.</li>
          <li>Você busca preencher algo sem saber o que é.</li>
          <li>É difícil sentir plenitude, mesmo nos momentos bons.</li>
          <li>Você está com gente e se sente longe.</li>
          <li>Você diz “estou bem” por hábito, não porque sinta isso.</li>
        </ul>

        <p className="mb-4">Se você se reconhece em vários, não é uma sentença. É informação sobre como você está.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Vazio, tristeza e esgotamento: como distingui-los</h2>

        <p className="mb-4">Parecem-se, mas pedem coisas diferentes:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Tristeza:</strong> há dor, e geralmente com um motivo reconhecível. Pede para ser expressa e acompanhada.</li>
          <li><strong>Esgotamento:</strong> falta energia por excesso de carga. Pede descanso de verdade e menos cobrança.</li>
          <li><strong>Vazio:</strong> há desconexão ou falta de sentido, às vezes sem motivo claro. Pede que você volte a se escutar e a recuperar o que importa para você.</li>
        </ul>

        <p className="mb-4">Podem se misturar. O importante é que você não precisa ter tudo claro para começar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como começar a sair daí</h2>

        <p className="mb-4">Não se trata de se encher ainda mais. Trata-se de voltar para você. Estes passos são pequenos de propósito: o que é pequeno se sustenta.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Dê nome ao que você sente.</strong> Escreva em uma frase como você está hoje, sem enfeites. Nomear diminui a confusão.</li>
          <li><strong>Faça uma pausa sem distrações.</strong> Dez minutos por dia sem tela: caminhar, sentar perto de uma janela, respirar. No começo incomoda; é normal.</li>
          <li><strong>Recupere um desejo pequeno.</strong> Faça uma lista de dez coisas que você curtia ou que despertavam sua curiosidade. Escolha uma e faça esta semana, mesmo sem muita vontade.</li>
          <li><strong>Cuide do básico.</strong> Dormir, comer com regularidade, se mexer, receber a luz do dia. Não é a solução completa, mas sem isso tudo pesa mais.</li>
          <li><strong>Converse com alguém de confiança.</strong> Dizer em voz alta “ultimamente me sinto vazio” tira o poder do silêncio.</li>
          <li><strong>Dê tempo ao tempo.</strong> O vazio foi se formando ao longo de anos. Sair dele também é um processo, não um dia.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exercício de dez minutos para esta noite</h2>

        <p className="mb-4">Pegue papel e caneta. Responda com honestidade, sem se preocupar se soa bem:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>O que eu venho ignorando há tempos?</li>
          <li>O que realmente me dói?</li>
          <li>De que preciso e não me permito?</li>
          <li>Estou vivendo a minha vida ou apenas sobrevivendo?</li>
          <li>Se ninguém fosse me julgar, o que eu gostaria de mudar primeiro?</li>
        </ul>

        <p className="mb-4">Você não precisa resolver nada. Releia no dia seguinte. O que se repete nas suas respostas costuma indicar por onde começar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando vale a pena buscar ajuda profissional</h2>

        <p className="mb-4">Escrever, fazer pausas e conversar com alguém ajudam. Mas há momentos em que se acompanhar sozinho não basta. Procure um psicólogo, psiquiatra ou médico se:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>O vazio dura mais de duas semanas seguidas.</li>
          <li>Afeta o seu trabalho, os seus estudos ou as suas relações.</li>
          <li>Você perdeu o interesse por quase tudo, e não apenas por algumas coisas.</li>
          <li>Seu sono ou seu apetite mudaram muito.</li>
          <li>Você sente uma desesperança que não vai embora.</li>
        </ul>

        <p className="mb-4">Se você já pensou em se machucar ou em tirar a própria vida, busque ajuda agora: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito) ou, em uma emergência, para o 192 (SAMU); em outros países, ligue para o número de emergência local ou para uma linha de saúde mental, ou procure alguém que possa ficar com você neste momento. Você não precisa esperar “ficar pior” para pedir ajuda.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>É normal sentir vazio mesmo quando tudo vai bem na minha vida?</strong> É mais comum do que se fala. Ter tudo em ordem por fora não garante que você se sinta conectado por dentro; muitas vezes isso acontece justamente quando, enfim, há calma.</p>

        <p className="mb-4"><strong>O vazio emocional é a mesma coisa que depressão?</strong> Não necessariamente. O vazio é uma experiência; a depressão é um diagnóstico clínico que só um profissional pode avaliar. Podem coincidir, por isso é importante buscar ajuda se ele durar ou limitar você.</p>

        <p className="mb-4"><strong>Quanto tempo leva para passar?</strong> Não há prazo fixo. Depende da origem e do que você muda. Muitas pessoas notam uma mudança quando começam a se escutar com regularidade, mas é um processo gradual.</p>

        <p className="mb-4"><strong>Como deixar de me sentir vazio rápido?</strong> Não existe atalho honesto. O que alivia na hora (se distrair, se encher de atividades) costuma trazer o vazio de volta depois. O que funciona é lento: voltar para você, passo a passo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Talvez você não esteja vazio.</p>

        <p className="mb-4">Talvez esteja cheio de tudo o que nunca expressou.</p>

        <p className="mb-4">E a cura começa quando você para de fugir de si.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar com calma, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <p className="mb-4">E, se você sente que o seu vazio tem raízes mais profundas, <strong>Feridas Invisíveis</strong> acompanha você para entender como o que você viveu continua moldando o que sente hoje: <a href="https://payhip.com/b/OWV4T" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Ver Feridas Invisíveis</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/viver-no-automatico" className="hover:text-[#c8964e]">Viver no automático</a></li>
          <li><a href="/pt/blog/curar-feridas-emocionais" className="hover:text-[#c8964e]">Como curar feridas emocionais</a></li>
          <li><a href="/pt/blog/por-que-me-sinto-perdido" className="hover:text-[#c8964e]">Por que me sinto perdido?</a></li>
          <li><a href="/pt/blog/como-se-reconectar-consigo" className="hover:text-[#c8964e]">Como se reconectar consigo</a></li>
        </ul>

        </div>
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
    pt: "Viver no automático: sinais, causas e como sair | Drevaia",
    fr: "Vivre en mode automatique : signes, causes et comment en sortir | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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

    fr: (
      <>
        <p className="mb-4">Vivre en mode automatique, c’est avancer sans présence.</p>

        <p className="mb-4">Tu fais le nécessaire, tu assures, tu réponds… mais quelque chose en toi s’est éteint. Les jours se ressemblent tellement que tu ne saurais plus dire ce que tu as fait mardi dernier.</p>

        <p className="mb-4">Tu n’es pas toujours triste. Parfois, tu es simplement déconnecté. Et cette déconnexion, même silencieuse, a une explication et une issue.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Que signifie vivre en mode automatique&nbsp;?</h2>

        <p className="mb-4">C’est fonctionner en pilote automatique&nbsp;: le corps fait ce qu’il faut pendant que l’attention est ailleurs, ou nulle part. Tu arrives quelque part sans te souvenir du trajet. Tu termines une conversation sans y avoir vraiment été. Tu manges, tu travailles, tu réponds aux messages, et à la fin de la journée, tu n’as pas le sentiment de l’avoir vécue.</p>

        <p className="mb-4">Un certain niveau d’automatisme est normal et utile&nbsp;: personne ne décide consciemment, à chaque fois, comment lacer ses chaussures. Le problème commence quand l’automatique cesse d’être un outil et devient la manière de vivre.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes que tu vis en mode automatique</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Les jours passent vite et ne laissent pas de souvenirs clairs.</li>
          <li>Tout ressemble à de la routine, même ce qui avait du sens avant.</li>
          <li>Il est difficile de profiter, même quand il y a des raisons de le faire.</li>
          <li>Tu te distrais pour ne pas ressentir&nbsp;: écrans, tâches, bruit.</li>
          <li>Tu réponds «&nbsp;ça va&nbsp;» sans réfléchir quand on te demande comment tu vas.</li>
          <li>Tu ressens un vide intérieur que tu ne sais pas nommer.</li>
          <li>Tu attends le week-end, les vacances ou «&nbsp;que tout se calme&nbsp;» pour commencer à vivre.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Pourquoi cela arrive</h2>

        <p className="mb-4">C’est rarement une décision. C’est généralement une somme de choses&nbsp;:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>La surcharge.</strong> Quand il y a trop à faire, le cerveau économise de l’énergie en automatisant. Ça marche, mais cela a un prix&nbsp;: moins de présence.</li>
          <li><strong>Des routines sans sens propre.</strong> Tu fais ce qu’il «&nbsp;faut&nbsp;» et cela fait longtemps que tu n’as rien choisi qui soit vraiment à toi.</li>
          <li><strong>Éviter de ressentir.</strong> Être occupé est une façon efficace de ne pas entendre ce qui fait mal, la fatigue ou ce qui manque.</li>
          <li><strong>La distraction constante.</strong> Le téléphone comble chaque espace vide, y compris ceux qui servaient autrefois à penser.</li>
          <li><strong>La survie émotionnelle.</strong> Dans les périodes difficiles, se déconnecter protège. Le problème, c’est d’y rester quand le danger est passé.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Vivre en mode automatique n’est pas la même chose que se reposer</h2>

        <p className="mb-4">Se reposer redonne de l’énergie et de l’envie. Vivre en mode automatique te laisse tout aussi plat, même si tu dors bien ou que tu es en vacances. Si même le repos ne te recharge pas, ce n’est probablement pas du temps libre qui te manque&nbsp;: c’est de la présence.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment commencer à en sortir</h2>

        <p className="mb-4">Recommencer à ressentir commence par s’arrêter. Mais s’arrêter n’a pas besoin d’être dramatique&nbsp;: il suffit d’interrompre le pilote automatique en petit.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Fais des pauses d’une minute.</strong> Trois ou quatre fois par jour, arrête ce que tu fais. Respire lentement. Demande-toi&nbsp;: comment suis-je vraiment&nbsp;?</li>
          <li><strong>Utilise tes sens comme ancrage.</strong> Nomme trois choses que tu vois, deux que tu entends et une que tu sens dans ton corps. Cela te ramène au présent en moins d’une minute.</li>
          <li><strong>Change une petite routine.</strong> Un autre chemin, un autre petit-déjeuner, une autre heure pour marcher. La nouveauté oblige à prêter attention.</li>
          <li><strong>Fais une chose à la fois.</strong> Mange sans écran. Marche sans écouteurs. Parle sans regarder ton téléphone.</li>
          <li><strong>Choisis une décision consciente par jour.</strong> Quelque chose de petit qui soit à toi&nbsp;: ce que tu écoutes, ce que tu cuisines, avec qui tu parles.</li>
          <li><strong>Écris trois lignes en fin de journée.</strong> Ce qui s’est passé, comment tu t’es senti et ce que tu aimerais revivre. C’est la façon la plus simple de faire en sorte que les jours laissent une trace.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exercice pour cette semaine&nbsp;: la règle des trois minutes</h2>

        <p className="mb-4">Chaque matin, avant d’ouvrir ton téléphone, consacre trois minutes à être avec toi&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Une minute pour respirer et sentir ton corps.</li>
          <li>Une minute pour te demander comment tu vas, sans corriger la réponse.</li>
          <li>Une minute pour choisir une petite intention pour la journée.</li>
        </ul>

        <p className="mb-4">Fais-le pendant sept jours. Observe ce qui change, même si c’est peu.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Une journée qui te dira peut-être quelque chose</h2>

        <p className="mb-4">L’alarme sonne et la première chose que tu fais, c’est regarder ton téléphone. Tu prends ton petit-déjeuner debout, tu réponds à des messages en allant au travail, tu travailles jusqu’à la fin de la journée et le soir, tu restes devant un autre écran jusqu’à ce que le sommeil te gagne. Rien n’a été grave. Il n’y a rien non plus dont tu te souviennes clairement.</p>

        <p className="mb-4">C’est le trait central du pilote automatique&nbsp;: il n’y a pas de grand problème à désigner, mais une vie qui passe sans que tu sois là pour la remarquer. Le reconnaître est déjà un premier changement, parce que ce qui ne se voit pas ne peut pas se modifier.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Erreurs fréquentes quand on essaie d’en sortir</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Vouloir tout changer d’un coup.</strong> Démissionner, déménager ou te réinventer en une semaine épuise souvent et te ramène au point de départ. Commence par le petit.</li>
          <li><strong>Combler le vide avec encore plus d’activité.</strong> T’inscrire à plus de choses peut être une autre façon de ne pas ressentir.</li>
          <li><strong>T’obliger à profiter.</strong> Si tu te mets la pression avec «&nbsp;je dois me sentir heureux&nbsp;», la déconnexion augmente. L’objectif de départ est de remarquer, pas de t’encourager.</li>
          <li><strong>Abandonner au bout de trois jours.</strong> Les premières pauses semblent étranges, voire inutiles. C’est normal&nbsp;: la présence s’entraîne peu à peu.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment savoir si tu avances</h2>

        <p className="mb-4">N’attends pas une transformation spectaculaire. Les signes sont généralement discrets&nbsp;: tu te souviens de ce que tu as mangé, tu remarques le ciel en sortant de chez toi, tu t’aperçois que tu étais distrait avant la fin de la journée, ou tu réponds «&nbsp;je suis fatigué&nbsp;» au lieu de «&nbsp;ça va&nbsp;». Si tu commences à remarquer ce genre de choses, le chemin fonctionne.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il est préférable de demander l’aide d’un professionnel</h2>

        <p className="mb-4">Vivre en mode automatique peut être passager, mais cela peut aussi accompagner la dépression, l’anxiété ou un épuisement prolongé. Consulte un professionnel si&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Cela dure des semaines ou des mois et ne s’améliore pas avec de petits changements.</li>
          <li>Tu as perdu l’intérêt pour presque tout.</li>
          <li>Cela affecte ton travail, ton sommeil ou tes relations.</li>
          <li>Tu ressens du désespoir.</li>
        </ul>

        <p className="mb-4">Si tu as pensé à te faire du mal, cherche de l’aide maintenant&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24) ou, en cas d’urgence, le 15 (SAMU) ou le 112&nbsp;; ailleurs, contacte le numéro d’urgence local ou une ligne d’écoute en santé mentale.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>Est-il normal de vivre en mode automatique parfois&nbsp;?</strong> Oui. Nous le faisons tous dans les périodes de forte charge. Ce qui compte, c’est que cela ne devienne pas la règle plutôt que l’exception.</p>

        <p className="mb-4"><strong>Vivre en mode automatique, est-ce de la dépression&nbsp;?</strong> Pas nécessairement, mais cela peut y ressembler. En cas de tristesse persistante, de perte d’intérêt ou de désespoir, consulte un professionnel.</p>

        <p className="mb-4"><strong>Combien de temps faut-il pour remarquer un changement&nbsp;?</strong> Beaucoup de personnes remarquent plus de présence en quelques jours si elles font des pauses quotidiennes. Retrouver le sens de la vie est plus progressif.</p>

        <p className="mb-4"><strong>Dois-je changer de vie pour sortir du mode automatique&nbsp;?</strong> Pas au début. Change d’abord la façon dont tu habites ce que tu as déjà. Ensuite, tu verras plus clairement ce qu’il faut réellement changer.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Ce n’est pas la volonté qui te manque.</p>

        <p className="mb-4">Peut-être que tu survis depuis si longtemps que tu as oublié ce que cela fait d’être là.</p>

        <p className="mb-4">Recommencer à ressentir commence par s’arrêter.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer en douceur, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/pourquoi-je-me-sens-vide" className="hover:text-[#c8964e]">Pourquoi je me sens vide&nbsp;?</a></li>
          <li><a href="/fr/blog/pourquoi-je-me-sens-perdu" className="hover:text-[#c8964e]">Pourquoi je me sens perdu&nbsp;?</a></li>
          <li><a href="/fr/blog/comment-se-reconnecter-a-soi" className="hover:text-[#c8964e]">Comment se reconnecter à soi</a></li>
          <li><a href="/fr/blog/guerir-blessures-emotionnelles" className="hover:text-[#c8964e]">Comment guérir les blessures émotionnelles</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Viver no automático é avançar sem presença.</p>

        <p className="mb-4">Você faz o necessário, cumpre, responde… mas algo por dentro se apagou. Os dias se parecem tanto que você não saberia dizer o que fez na terça-feira passada.</p>

        <p className="mb-4">Nem sempre você está triste. Às vezes está apenas desconectado. E essa desconexão, ainda que silenciosa, tem explicação e tem saída.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que significa viver no automático?</h2>

        <p className="mb-4">É funcionar em piloto automático: o corpo faz o que precisa ser feito enquanto a atenção está em outro lugar, ou em lugar nenhum. Você chega a um lugar sem lembrar do caminho. Termina uma conversa sem ter estado ali por inteiro. Come, trabalha, responde mensagens e, no fim do dia, não sente que viveu aquilo.</p>

        <p className="mb-4">Um certo nível de automatismo é normal e útil: ninguém decide conscientemente, a cada vez, como amarrar os sapatos. O problema começa quando o automático deixa de ser uma ferramenta e se torna a forma de viver.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais de que você vive no automático</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Os dias passam rápido e não deixam lembranças claras.</li>
          <li>Tudo parece rotina, até o que antes fazia sentido.</li>
          <li>É difícil aproveitar, mesmo havendo motivos para isso.</li>
          <li>Você se distrai para não sentir: telas, tarefas, barulho.</li>
          <li>Você responde “bem” sem pensar quando perguntam como você está.</li>
          <li>Você sente um vazio interno que não sabe nomear.</li>
          <li>Você espera o fim de semana, as férias ou “quando tudo se acalmar” para começar a viver.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Por que acontece</h2>

        <p className="mb-4">Raramente é uma decisão. Costuma ser a soma de várias coisas:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Sobrecarga.</strong> Quando há coisa demais para fazer, o cérebro economiza energia automatizando. Funciona, mas tem um preço: menos presença.</li>
          <li><strong>Rotinas sem sentido próprio.</strong> Você faz o que “tem que ser feito” e faz tempo que não escolhe nada que seja realmente seu.</li>
          <li><strong>Evitar sentir.</strong> Estar ocupado é uma forma eficaz de não escutar o que dói, o cansaço ou o que falta.</li>
          <li><strong>Distração constante.</strong> O celular preenche cada espaço vazio, inclusive os que antes serviam para pensar.</li>
          <li><strong>Sobrevivência emocional.</strong> Em épocas difíceis, desconectar protege. O problema é ficar ali quando o perigo já passou.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Viver no automático não é o mesmo que descansar</h2>

        <p className="mb-4">Descansar devolve energia e vontade. Viver no automático deixa você igualmente sem relevo, mesmo dormindo bem ou estando de férias. Se nem o descanso recarrega você, provavelmente não falta tempo livre: falta presença.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como começar a sair</h2>

        <p className="mb-4">Voltar a sentir começa com parar. Mas parar não precisa ser dramático: basta interromper o piloto automático em ponto pequeno.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Faça pausas de um minuto.</strong> Três ou quatro vezes ao dia, pare o que está fazendo. Respire devagar. Pergunte: como estou de verdade?</li>
          <li><strong>Use os sentidos como âncora.</strong> Nomeie três coisas que você vê, duas que ouve e uma que sente no corpo. Isso traz você de volta ao presente em menos de um minuto.</li>
          <li><strong>Mude uma pequena rotina.</strong> Outro caminho, outro café da manhã, outro horário para caminhar. O novo obriga a prestar atenção.</li>
          <li><strong>Faça uma coisa de cada vez.</strong> Coma sem tela. Caminhe sem fones de ouvido. Converse sem olhar o celular.</li>
          <li><strong>Escolha uma decisão consciente por dia.</strong> Algo pequeno que seja seu: o que ouvir, o que cozinhar, com quem falar.</li>
          <li><strong>Escreva três linhas no fim do dia.</strong> O que aconteceu, como você se sentiu e o que gostaria de repetir. É a maneira mais simples de os dias deixarem marca.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exercício para esta semana: a regra dos três minutos</h2>

        <p className="mb-4">Toda manhã, antes de abrir o celular, dedique três minutos a estar com você:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Um minuto para respirar e sentir o corpo.</li>
          <li>Um minuto para se perguntar como você está, sem corrigir a resposta.</li>
          <li>Um minuto para escolher uma pequena intenção para o dia.</li>
        </ul>

        <p className="mb-4">Faça isso por sete dias. Observe o que muda, mesmo que seja pouco.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um dia que talvez soe familiar</h2>

        <p className="mb-4">O alarme toca e a primeira coisa que você faz é olhar o celular. Toma o café em pé, responde mensagens a caminho do trabalho, trabalha até o dia acabar e, à noite, fica diante de outra tela até o sono vencer. Nada foi grave. Também não há nada de que você se lembre com clareza.</p>

        <p className="mb-4">Essa é a característica central do piloto automático: não há um grande problema a apontar, e sim uma vida que passa sem que você esteja ali para perceber. Reconhecer isso já é uma primeira mudança, porque o que não se vê não se pode modificar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Erros frequentes ao tentar sair</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Querer mudar tudo de uma vez.</strong> Pedir demissão, se mudar ou se reinventar em uma semana costuma esgotar e levar você de volta ao ponto de partida. Comece pelo pequeno.</li>
          <li><strong>Preencher o vazio com mais atividade.</strong> Se inscrever em mais coisas pode ser outra forma de não sentir.</li>
          <li><strong>Exigir-se aproveitar.</strong> Se você se pressiona com “preciso me sentir feliz”, a desconexão aumenta. O objetivo inicial é perceber, não se animar.</li>
          <li><strong>Desistir no terceiro dia.</strong> As primeiras pausas parecem estranhas e até inúteis. É normal: a presença se treina aos poucos.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como saber se você está avançando</h2>

        <p className="mb-4">Não espere uma transformação espetacular. Os sinais costumam ser discretos: você se lembra do que comeu, percebe o céu ao sair de casa, nota que estava distraído antes de o dia terminar, ou responde “estou cansado” em vez de “bem”. Se você começa a notar coisas assim, o caminho está funcionando.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando vale a pena buscar ajuda profissional</h2>

        <p className="mb-4">Viver no automático pode ser passageiro, mas também pode acompanhar a depressão, a ansiedade ou o esgotamento prolongado. Procure um profissional se:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Dura semanas ou meses e não melhora com pequenas mudanças.</li>
          <li>Você perdeu o interesse por quase tudo.</li>
          <li>Afeta o seu trabalho, o seu sono ou as suas relações.</li>
          <li>Você sente desesperança.</li>
        </ul>

        <p className="mb-4">Se você já pensou em se machucar, busque ajuda agora: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito) ou, em uma emergência, para o 192 (SAMU); em outros países, ligue para o número de emergência local ou para uma linha de saúde mental.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>É normal viver no automático às vezes?</strong> Sim. Todos fazemos isso em épocas de muita carga. O que importa é se vira a regra e não a exceção.</p>

        <p className="mb-4"><strong>Viver no automático é depressão?</strong> Não necessariamente, mas podem se parecer. Se houver tristeza persistente, perda de interesse ou desesperança, procure um profissional.</p>

        <p className="mb-4"><strong>Quanto tempo leva para a mudança aparecer?</strong> Muitas pessoas notam mais presença em poucos dias se fazem pausas diárias. Recuperar o sentido da vida é mais gradual.</p>

        <p className="mb-4"><strong>Preciso mudar de vida para sair do automático?</strong> Não no começo. Primeiro mude a forma como você habita o que já tem. Depois você saberá com mais clareza o que realmente precisa mudar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Não é que falte vontade a você.</p>

        <p className="mb-4">Talvez você tenha passado tanto tempo sobrevivendo que esqueceu como é estar.</p>

        <p className="mb-4">Voltar a sentir começa com parar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar com calma, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/por-que-me-sinto-vazio" className="hover:text-[#c8964e]">Por que me sinto vazio?</a></li>
          <li><a href="/pt/blog/por-que-me-sinto-perdido" className="hover:text-[#c8964e]">Por que me sinto perdido?</a></li>
          <li><a href="/pt/blog/como-se-reconectar-consigo" className="hover:text-[#c8964e]">Como se reconectar consigo</a></li>
          <li><a href="/pt/blog/curar-feridas-emocionais" className="hover:text-[#c8964e]">Como curar feridas emocionais</a></li>
        </ul>

        </div>
      </>
    ),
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
    pt: "Como curar feridas emocionais: guia em 7 passos | Drevaia",
    fr: "Guérir les blessures émotionnelles : guide en 7 étapes | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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

    fr: (
      <>
        <p className="mb-4">Guérir des blessures émotionnelles, ce n’est pas oublier ce qui s’est passé.</p>

        <p className="mb-4">C’est cesser de vivre depuis cette douleur.</p>

        <p className="mb-4">Beaucoup de blessures sont nées quand tu as dû t’adapter pour survivre émotionnellement&nbsp;: te taire pour ne pas déranger, être fort parce que personne d’autre ne pouvait l’être, mériter l’affection au lieu de la recevoir. Ce que tu as fait alors avait du sens. La question d’aujourd’hui est autre&nbsp;: est-ce que cela te sert encore&nbsp;?</p>

        <p className="mb-4">Ce guide ne promet ni d’effacer le passé ni une guérison rapide. Il te propose un chemin clair pour commencer, à ton rythme, et te dit honnêtement quand il vaut mieux le faire accompagné.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Qu’est-ce qu’une blessure émotionnelle&nbsp;?</h2>

        <p className="mb-4">Une blessure émotionnelle est une expérience douloureuse qui n’a pas pu être traitée sur le moment et qui continue d’influencer ta façon de ressentir, de penser et de te relier aux autres.</p>

        <p className="mb-4">Elle peut venir d’un fait précis (une perte, une trahison, un abandon, une humiliation) ou de quelque chose de plus silencieux et de répété&nbsp;: avoir grandi sans que personne ne valide ce que tu ressentais, ou avoir senti que tu devais mériter l’affection.</p>

        <p className="mb-4">Elle ne se mesure pas à sa «&nbsp;gravité&nbsp;» vue de l’extérieur. Elle se mesure à ce qu’elle a laissé en toi.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes qu’une blessure est encore active</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Des réactions intenses</strong> face à des situations qui, objectivement, ne les justifient pas. Une petite critique est vécue comme une attaque.</li>
          <li><strong>La peur de l’abandon</strong> ou du rejet, même dans des liens stables.</li>
          <li><strong>Des schémas répétitifs&nbsp;:</strong> des personnes différentes, la même histoire.</li>
          <li><strong>Une exigence envers toi-même constante.</strong> Rien n’est suffisant, et te reposer culpabilise.</li>
          <li><strong>Un vide intérieur</strong> ou une déconnexion, comme si tu avais éteint une partie de toi pour pouvoir continuer.</li>
          <li><strong>Éviter certains sujets, lieux ou personnes</strong> pour ne pas ressentir de nouveau la même chose.</li>
          <li><strong>Une difficulté à faire confiance</strong> ou à demander de l’aide.</li>
        </ul>

        <p className="mb-4">Si tu en reconnais plusieurs, cela ne veut pas dire que tu sois irrémédiablement abîmé. Cela veut dire que quelque chose demande à être pris en compte.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Pourquoi «&nbsp;tourner la page&nbsp;» ne suffit pas</h2>

        <p className="mb-4">Les émotions qui ne sont pas reconnues ne partent pas&nbsp;: elles changent de forme. Elles deviennent irritabilité, fatigue, anxiété, distance, perfectionnisme. Avancer sans regarder fonctionne souvent un temps, jusqu’à ce que quelque chose (une rupture, une perte, un changement) touche de nouveau le même endroit.</p>

        <p className="mb-4">Guérir, ce n’est pas fouiller la douleur ni y rester. C’est regarder assez pour comprendre, puis décider autrement.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment commencer à guérir&nbsp;: sept étapes</h2>

        <p className="mb-4">Ce n’est pas une recette et il n’y a pas d’ordre rigide. Ce sont des points d’appui pour avancer en sécurité.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Reconnais que quelque chose fait mal.</strong> Cela paraît évident, mais beaucoup de personnes passent des années à dire «&nbsp;ce n’était pas si grave&nbsp;». Dire «&nbsp;cela m’a affecté&nbsp;» est le premier acte de soin.</li>
          <li><strong>Comprends ton histoire.</strong> Donne un contexte à ce que tu ressens&nbsp;: quand ai-je appris cela&nbsp;? De quoi avais-je besoin alors sans le recevoir&nbsp;? Comprendre ne justifie pas le tort causé&nbsp;; cela t’explique tes réactions.</li>
          <li><strong>Écoute ce que tu ressens, sans jugement.</strong> T’écouter sans juger change tout. Si de la tristesse, de la colère ou de la honte apparaissent, ne les corrige pas&nbsp;: nomme-les. «&nbsp;Je ressens de la colère, et il est logique que je la ressente.&nbsp;»</li>
          <li><strong>Exprime ce que tu portes en toi.</strong> Écrire à la main, parler à une personne de confiance, faire de l’art, bouger ton corps. Ce qui sort ne pèse plus pareil.</li>
          <li><strong>Apprends à apaiser ton corps.</strong> Les blessures se ressentent dans le corps&nbsp;: tension, nœud dans la poitrine, insomnie. Respirer lentement, marcher, t’étirer, bien dormir et réduire les stimulations aident le système nerveux à baisser l’alerte.</li>
          <li><strong>Pose des limites et choisis des liens qui prennent soin de toi.</strong> Guérir, c’est aussi cesser de t’exposer à ce qui répète le tort, quand c’est en ton pouvoir.</li>
          <li><strong>Traite-toi comme quelqu’un qui compte.</strong> Parle-toi comme tu parlerais à quelqu’un que tu aimes. L’auto-compassion n’est pas une faiblesse&nbsp;: c’est la base de tout changement durable.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exercice pour commencer aujourd’hui&nbsp;: la lettre qu’on n’envoie pas</h2>

        <p className="mb-4">Il te prendra environ vingt minutes.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li>Choisis une situation ou une personne qui remue encore quelque chose en toi.</li>
          <li>Écris-lui une lettre, sans filtre&nbsp;: ce qui s’est passé, ce que tu as ressenti, ce dont tu avais besoin sans le recevoir.</li>
          <li>Ne l’envoie pas. Elle n’est pas pour l’autre&nbsp;: elle est pour toi.</li>
          <li>En terminant, écris à la fin une phrase que tu dirais à la version de toi qui a vécu cela.</li>
          <li>Garde-la ou jette-la avec soin. L’important a déjà eu lieu&nbsp;: tu l’as dit.</li>
        </ol>

        <p className="mb-4">Si quelque chose est trop intense, arrête-toi. Tu n’as pas à terminer en une seule séance.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Combien de temps cela prend et comment savoir que tu avances</h2>

        <p className="mb-4">Il n’y a pas de calendrier. Certaines blessures s’apaisent en quelques mois&nbsp;; d’autres, surtout celles qui viennent de l’enfance, demandent des années et des hauts et des bas. Ressentir de nouveau de la douleur ne veut pas dire que tu as reculé.</p>

        <p className="mb-4">Signes de progrès&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Tu réagis avec moins d’intensité qu’avant face à la même situation.</li>
          <li>Tu te remets plus vite après une mauvaise journée.</li>
          <li>Tu peux en parler sans être submergé.</li>
          <li>Tu remarques le schéma à temps et tu choisis autrement.</li>
          <li>Tu te traites avec plus de bienveillance.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il vaut mieux le faire avec un professionnel</h2>

        <p className="mb-4">Certaines blessures sont trop grandes pour être portées seul, et il n’y a rien de mal à cela. Consulte un psychologue ou un professionnel de la santé mentale si&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Tu as vécu de la violence, des abus, une négligence grave ou une perte traumatique.</li>
          <li>Tu as des souvenirs envahissants, des cauchemars ou des sursauts fréquents.</li>
          <li>Tu évites des parties importantes de ta vie par peur de revivre ce qui s’est passé.</li>
          <li>La tristesse, l’anxiété ou la colère affectent ton travail, ton repos ou tes relations.</li>
          <li>Tu sens que tu ne peux pas y arriver seul.</li>
        </ul>

        <p className="mb-4">Si tu as pensé à te faire du mal ou à mettre fin à tes jours, cherche de l’aide maintenant&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24) ou, en cas d’urgence, le 15 (SAMU) ou le 112&nbsp;; ailleurs, contacte le numéro d’urgence local ou une ligne d’écoute en santé mentale. Demander de l’aide est une décision forte, pas un signe d’échec.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>Peut-on guérir des blessures émotionnelles de l’enfance&nbsp;?</strong> On peut les transformer&nbsp;: cela change la façon dont elles t’affectent et dont tu réponds. Le passé ne change pas, mais ta relation avec lui, si.</p>

        <p className="mb-4"><strong>Guérir signifie-t-il pardonner&nbsp;?</strong> Pas nécessairement. Pardonner peut faire partie du chemin pour certaines personnes, mais ce n’est ni obligatoire ni une condition. Tu peux guérir sans te réconcilier.</p>

        <p className="mb-4"><strong>Puis-je guérir sans thérapie&nbsp;?</strong> Pour beaucoup de personnes, l’écriture, la connaissance de soi et le soutien de proches aident beaucoup. Quand la blessure est profonde ou que le mal-être est intense, la thérapie est la voie la plus sûre.</p>

        <p className="mb-4"><strong>Pourquoi me sens-je parfois plus mal au début&nbsp;?</strong> Regarder ce que la douleur évitait peut remuer des émotions au départ. C’est fréquent. Si cela devient ingérable, avance plus lentement et cherche un accompagnement.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Guérir, c’est revenir à toi.</p>

        <p className="mb-4">Il ne s’agit pas de cesser de ressentir. Il s’agit de pouvoir ressentir sans que le passé décide à ta place.</p>

        <p className="mb-4">Et ce chemin commence par un petit pas, aujourd’hui.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer en douceur, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <p className="mb-4">Pour comprendre comment ce que tu as vécu façonne ton présent, tu peux lire <strong>Blessures Invisibles</strong>&nbsp;: <a href="https://payhip.com/b/6xTwV" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Voir Blessures Invisibles</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/pourquoi-je-me-sens-vide" className="hover:text-[#c8964e]">Pourquoi je me sens vide&nbsp;?</a></li>
          <li><a href="/fr/blog/signes-attachement-anxieux" className="hover:text-[#c8964e]">Attachement anxieux&nbsp;: signes et comment commencer à le guérir</a></li>
          <li><a href="/fr/blog/guerir-abandon-emotionnel" className="hover:text-[#c8964e]">Guérir l’abandon émotionnel</a></li>
          <li><a href="/fr/blog/pourquoi-je-me-sens-perdu" className="hover:text-[#c8964e]">Pourquoi je me sens perdu&nbsp;?</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Curar feridas emocionais não é esquecer o que aconteceu.</p>

        <p className="mb-4">É deixar de viver a partir dessa dor.</p>

        <p className="mb-4">Muitas feridas nasceram quando você teve que se adaptar para sobreviver emocionalmente: calar para não incomodar, ser forte porque ninguém mais podia ser, conquistar o carinho em vez de recebê-lo. O que você fez naquele momento fez sentido. A pergunta de hoje é outra: isso ainda serve a você?</p>

        <p className="mb-4">Este guia não promete apagar o passado nem uma cura rápida. Oferece um caminho claro para começar, no seu ritmo, e diz com honestidade quando convém fazê-lo acompanhado.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que é uma ferida emocional?</h2>

        <p className="mb-4">Uma ferida emocional é uma experiência dolorosa que não pôde ser processada na hora e que continua influenciando como você sente, pensa e se relaciona.</p>

        <p className="mb-4">Pode vir de um fato concreto (uma perda, uma traição, um abandono, uma humilhação) ou de algo mais silencioso e repetido: crescer sem que ninguém validasse o que você sentia, ou sentir que precisava merecer afeto.</p>

        <p className="mb-4">Ela não se mede pela “gravidade” que parece ter vista de fora. Mede-se pelo que deixou em você.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais de que uma ferida continua ativa</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Reações intensas</strong> diante de situações que, objetivamente, não justificam isso. Uma crítica pequena é sentida como um ataque.</li>
          <li><strong>Medo do abandono</strong> ou da rejeição, mesmo em vínculos estáveis.</li>
          <li><strong>Padrões repetitivos:</strong> pessoas diferentes, a mesma história.</li>
          <li><strong>Autoexigência constante.</strong> Nada é suficiente, e descansar dá culpa.</li>
          <li><strong>Vazio interno</strong> ou desconexão, como se você tivesse apagado uma parte de si para poder seguir em frente.</li>
          <li><strong>Evitar certos assuntos, lugares ou pessoas</strong> para não voltar a sentir o mesmo.</li>
          <li><strong>Dificuldade de confiar</strong> ou de pedir ajuda.</li>
        </ul>

        <p className="mb-4">Se você reconhece várias, isso não significa que esteja irremediavelmente danificado. Significa que algo pede para ser cuidado.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Por que não basta “virar a página”</h2>

        <p className="mb-4">As emoções que não são reconhecidas não vão embora: mudam de forma. Viram irritabilidade, cansaço, ansiedade, distância, perfeccionismo. Seguir em frente sem olhar costuma funcionar por um tempo, até que algo —um término, uma perda, uma mudança— toca de novo no mesmo ponto.</p>

        <p className="mb-4">Curar não é ficar remexendo na dor nem se prender a ela. É olhar o suficiente para entender e, depois, decidir de outro jeito.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como começar a curar: sete passos</h2>

        <p className="mb-4">Não são uma receita nem têm uma ordem rígida. São pontos de apoio para avançar com segurança.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Reconheça que algo dói.</strong> Parece óbvio, mas muita gente passa anos dizendo “não foi tanta coisa assim”. Dizer “isso me afetou” é o primeiro ato de cuidado.</li>
          <li><strong>Compreenda a sua história.</strong> Dê contexto ao que você sente: quando aprendi isso? De que eu precisava naquele momento e não recebi? Entender não justifica o dano; explica as suas reações.</li>
          <li><strong>Escute o que você sente, sem julgamento.</strong> Escutar-se sem julgar muda tudo. Se aparecer tristeza, raiva ou vergonha, não as corrija: nomeie-as. “Sinto raiva, e faz sentido que eu a sinta.”</li>
          <li><strong>Expresse o que você carrega por dentro.</strong> Escrever à mão, conversar com alguém de confiança, fazer arte, movimentar o corpo. O que sai deixa de pesar do mesmo jeito.</li>
          <li><strong>Aprenda a acalmar o seu corpo.</strong> As feridas são sentidas no corpo: tensão, nó no peito, insônia. Respiração lenta, caminhar, se alongar, dormir bem e reduzir os estímulos ajudam o sistema nervoso a baixar o alerta.</li>
          <li><strong>Estabeleça limites e escolha vínculos que cuidem.</strong> Curar também é deixar de se expor ao que repete o dano, quando isso estiver ao seu alcance.</li>
          <li><strong>Trate-se como alguém que importa.</strong> Fale consigo como falaria com alguém que você ama. A autocompaixão não é fraqueza: é a base de qualquer mudança sustentável.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exercício para começar hoje: a carta que não se envia</h2>

        <p className="mb-4">Leva cerca de vinte minutos.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li>Escolha uma situação ou uma pessoa que ainda mexe com você por dentro.</li>
          <li>Escreva uma carta para ela, sem filtro: o que aconteceu, como você se sentiu, o que precisava e não recebeu.</li>
          <li>Não a envie. Ela não é para o outro: é para você.</li>
          <li>Ao terminar, escreva no final uma frase que diria à versão de você que viveu aquilo.</li>
          <li>Guarde-a ou descarte-a com cuidado. O importante já aconteceu: você disse.</li>
        </ol>

        <p className="mb-4">Se algo for intenso demais, pare. Você não precisa terminar em uma única sessão.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quanto tempo leva e como saber que você está avançando</h2>

        <p className="mb-4">Não existe calendário. Algumas feridas aliviam em meses; outras, sobretudo as que vêm da infância, exigem anos e altos e baixos. Voltar a sentir dor não significa que você retrocedeu.</p>

        <p className="mb-4">Sinais de avanço:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Você reage com menos intensidade do que antes diante da mesma situação.</li>
          <li>Você se recupera mais rápido depois de um dia ruim.</li>
          <li>Consegue falar do assunto sem se sentir sobrecarregado.</li>
          <li>Percebe o padrão a tempo e escolhe de outra forma.</li>
          <li>Trata-se com mais gentileza.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando convém fazer isso com um profissional</h2>

        <p className="mb-4">Algumas feridas são grandes demais para carregar sozinho, e não há nada de errado nisso. Procure um psicólogo ou outro profissional de saúde mental se:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Você viveu violência, abuso, negligência grave ou uma perda traumática.</li>
          <li>Tem lembranças intrusivas, pesadelos ou sobressaltos frequentes.</li>
          <li>Evita partes importantes da sua vida por medo de reviver o que aconteceu.</li>
          <li>A tristeza, a ansiedade ou a raiva afetam o seu trabalho, o seu descanso ou as suas relações.</li>
          <li>Sente que não consegue dar conta disso sozinho.</li>
        </ul>

        <p className="mb-4">Se você já pensou em se machucar ou em tirar a própria vida, busque ajuda agora: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito) ou, em uma emergência, para o 192 (SAMU); em outros países, ligue para o número de emergência local ou para uma linha de saúde mental. Pedir ajuda é uma decisão forte, não um sinal de fracasso.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>É possível curar as feridas emocionais da infância?</strong> É possível transformá-las: muda como elas afetam você e como você responde. O passado não muda, mas a sua relação com ele, sim.</p>

        <p className="mb-4"><strong>Curar significa perdoar?</strong> Não necessariamente. Perdoar pode fazer parte do caminho para algumas pessoas, mas não é obrigatório nem um requisito. Você pode curar sem se reconciliar.</p>

        <p className="mb-4"><strong>Posso me curar sem terapia?</strong> Para muitas pessoas, a escrita, o autoconhecimento e o apoio de pessoas próximas ajudam bastante. Quando a ferida é profunda ou o mal-estar é intenso, a terapia é o caminho mais seguro.</p>

        <p className="mb-4"><strong>Por que às vezes me sinto pior no começo?</strong> Olhar para aquilo que a dor evitava pode mexer com emoções no início. É frequente. Se ficar difícil de administrar, avance mais devagar e busque acompanhamento.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Curar é voltar para você.</p>

        <p className="mb-4">Não se trata de deixar de sentir. Trata-se de poder sentir sem que o passado decida por você.</p>

        <p className="mb-4">E esse caminho começa com um passo pequeno, hoje.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar com calma, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <p className="mb-4">Para entender como o que você viveu molda o seu presente, você pode ler <strong>Feridas Invisíveis</strong>: <a href="https://payhip.com/b/OWV4T" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Ver Feridas Invisíveis</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/por-que-me-sinto-vazio" className="hover:text-[#c8964e]">Por que me sinto vazio?</a></li>
          <li><a href="/pt/blog/sinais-apego-ansioso" className="hover:text-[#c8964e]">Apego ansioso: sinais e como começar a curá-lo</a></li>
          <li><a href="/pt/blog/curar-abandono-emocional" className="hover:text-[#c8964e]">Como curar o abandono emocional</a></li>
          <li><a href="/pt/blog/por-que-me-sinto-perdido" className="hover:text-[#c8964e]">Por que me sinto perdido?</a></li>
        </ul>

        </div>
      </>
    ),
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
    pt: "Por que me sinto perdido? Causas e como voltar a si | Drevaia",
    fr: "Pourquoi je me sens perdu ? Causes et comment retrouver sa voie | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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
        <p className="mb-4">Se sentir perdu ne veut pas toujours dire ne pas savoir quoi faire.</p>

        <p className="mb-4">Parfois, cela veut dire avoir tant avancé vers l’extérieur… que tu as cessé de t’écouter à l’intérieur. Tu continues de fonctionner, tu fais ce qu’il faut, mais tu ne sais plus où tu vas ni pourquoi.</p>

        <p className="mb-4">Si cela t’arrive, tu n’es pas le seul, et cela ne veut pas dire que tu as échoué. Cela veut dire que quelque chose dans ta trajectoire demande à être revu.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Que signifie se sentir perdu&nbsp;?</h2>

        <p className="mb-4">C’est la sensation d’avoir perdu la boussole&nbsp;: tu ne sais plus clairement ce que tu veux, ce qui compte pour toi ou ce qui vient ensuite. Cela peut apparaître dans une période de changements (une rupture, un nouveau travail, la fin des études, un certain âge) ou arriver sans prévenir, au milieu d’une vie qui, vue de l’extérieur, semble en ordre.</p>

        <p className="mb-4">Ce n’est ni une maladie ni un défaut. C’est une pause forcée pour te demander si le chemin que tu suis est toujours le tien.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Raisons courantes pour lesquelles tu te sens perdu</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Tu as longtemps cherché à faire plaisir aux autres.</strong> Tu as choisi en pensant à ce que l’on attendait de toi, et maintenant tu ne sais pas ce que tu choisirais pour toi-même.</li>
          <li><strong>Tu as suivi des chemins qui n’étaient pas les tiens.</strong> Une carrière, une relation ou un mode de vie qui allaient bien de l’extérieur, mais pas de l’intérieur.</li>
          <li><strong>Tu as ignoré ce que tu ressentais.</strong> Quand on fait taire ce qui dérange, on éteint aussi l’orientation que donnaient les émotions.</li>
          <li><strong>Tu as perdu le contact avec toi.</strong> Passer des années en mode survie laisse peu de place pour te connaître.</li>
          <li><strong>Tu as changé pour survivre.</strong> Tu t’es adapté à des circonstances difficiles et tu n’es peut-être plus la personne que ces circonstances exigeaient.</li>
          <li><strong>Une étape s’est terminée.</strong> Quand quelque chose d’important prend fin, il est normal que l’ancienne carte ne serve plus.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes fréquents</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Tu ne sais pas ce que tu veux vraiment.</li>
          <li>Tout semble confus, même les petites décisions.</li>
          <li>Tu compares ta vie à celle des autres et tu en sors perdant.</li>
          <li>Tu ressens du vide même en avançant.</li>
          <li>Tu as du mal à prendre des décisions par peur de te tromper.</li>
          <li>Tu as l’impression que ta vie appartient à quelqu’un d’autre.</li>
          <li>Tu changes souvent de projets sans qu’aucun ne te convainque.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perdu n’est pas synonyme d’échec</h2>

        <p className="mb-4">Se sentir perdu est souvent la phase qui précède un changement. Tant que la vie reste dans le connu, il n’y a rien à se demander. Quand surgit le «&nbsp;je ne sais pas quoi faire&nbsp;», c’est souvent le signe que tu as déjà grandi au-delà du chemin que tu avais.</p>

        <p className="mb-4">Cela ne rend pas la sensation plus confortable, mais cela lui donne du sens.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment commencer à te retrouver</h2>

        <p className="mb-4">Tu n’as pas besoin d’avoir toute la réponse aujourd’hui. Tu as besoin du prochain petit pas.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Cesse de chercher «&nbsp;le sens de ta vie&nbsp;».</strong> C’est trop grand pour commencer. Cherche d’abord ce qui te donne aujourd’hui un peu d’énergie ou de curiosité.</li>
          <li><strong>Fais un inventaire honnête.</strong> Écris trois colonnes&nbsp;: ce que je ne veux plus porter, ce que je veux garder et ce que j’aimerais essayer.</li>
          <li><strong>Essaie de petites choses.</strong> Un cours court, une conversation avec quelqu’un que tu admires, du bénévolat. La clarté vient souvent de l’action, pas de plus de réflexion.</li>
          <li><strong>Baisse le bruit extérieur.</strong> Moins de comparaison sur les réseaux, moins d’opinions sur ce que tu «&nbsp;devrais&nbsp;» faire.</li>
          <li><strong>Parle avec des personnes qui te connaissent vraiment.</strong> Parfois, les autres voient des forces que tu ne vois plus.</li>
          <li><strong>Accepte que ce soit un processus.</strong> Se retrouver n’est pas un jour de révélation&nbsp;; ce sont de petites décisions qui s’additionnent.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Des questions pour commencer aujourd’hui</h2>

        <p className="mb-4">Réponds par écrit, sans chercher la réponse parfaite&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Qu’est-ce que je ne veux plus porter&nbsp;?</li>
          <li>Qu’est-ce que je désire vraiment&nbsp;?</li>
          <li>Où est-ce que je me trahis&nbsp;?</li>
          <li>Qu’est-ce qui me ferait me sentir plus vivant&nbsp;?</li>
          <li>Que ferais-je si je savais que je ne vais pas échouer&nbsp;?</li>
          <li>Quelle partie de ma vie actuelle continuerais-je à choisir&nbsp;?</li>
        </ul>

        <p className="mb-4">Relis tes réponses le lendemain. Celles qui se répètent indiquent souvent le cap.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exemple pour te reconnaître</h2>

        <p className="mb-4">Pense à quelqu’un qui a étudié ce que sa famille considérait comme sûr, qui a trouvé un bon emploi et qui remplit tout ce que l’on attendait de lui. Un soir ordinaire, il se demande&nbsp;: «&nbsp;est-ce vraiment ce que je voulais&nbsp;?&nbsp;». Il n’a pas de réponse, et la question lui fait plus peur que la fatigue elle-même.</p>

        <p className="mb-4">C’est une situation courante, et cela ne veut pas dire qu’il s’est trompé sur tout. Cela veut dire que pendant des années, il a choisi guidé par une boussole extérieure, et que la boussole intérieure commence maintenant à parler, encore à voix basse.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Boussole extérieure et boussole intérieure</h2>

        <p className="mb-4">Une façon utile de voir les choses&nbsp;: la boussole extérieure demande «&nbsp;qu’attend-on de moi&nbsp;», «&nbsp;qu’est-ce qui ferait bien&nbsp;» ou «&nbsp;que ferait n’importe qui à ma place&nbsp;». L’intérieure demande «&nbsp;qu’est-ce qui m’intéresse&nbsp;», «&nbsp;qu’est-ce qui me donne de l’énergie&nbsp;» ou «&nbsp;qu’est-ce que je ne veux pas répéter&nbsp;».</p>

        <p className="mb-4">Se sentir perdu arrive souvent quand la première ne suffit plus et que la seconde n’a pas encore d’entraînement. Il ne s’agit pas d’écarter l’extérieur, parce que les responsabilités, l’argent et la famille comptent. Il s’agit de donner aussi la parole à l’intérieur.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">De petites expériences plutôt que de grandes décisions</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Choisis une curiosité et consacre-lui deux heures cette semaine, sans exiger qu’elle devienne le projet de ta vie.</li>
          <li>Demande à trois personnes de confiance ce qu’elles te voient faire avec facilité ou avec enthousiasme.</li>
          <li>Pendant dix jours, note quand tu as ressenti de l’énergie et quand tu t’es éteint. Les schémas apparaissent d’eux-mêmes.</li>
          <li>Avant une grande décision, essaie-en une version petite et réversible.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il est préférable de demander l’aide d’un professionnel</h2>

        <p className="mb-4">Se sentir perdu est humain, mais cela peut s’accompagner d’anxiété, de dépression ou de crises de vie qui méritent du soutien. Consulte un professionnel si&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>La confusion dure des mois et te paralyse.</li>
          <li>Elle s’accompagne d’une tristesse profonde, d’angoisse ou de désespoir.</li>
          <li>Elle affecte ton sommeil, ton appétit ou ton travail.</li>
          <li>Tu as l’impression que rien n’a de sens.</li>
        </ul>

        <p className="mb-4">Si tu as pensé à te faire du mal, cherche de l’aide maintenant&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24) ou, en cas d’urgence, le 15 (SAMU) ou le 112&nbsp;; ailleurs, contacte le numéro d’urgence local ou une ligne d’écoute en santé mentale.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>Est-il normal de se sentir perdu à tout âge&nbsp;?</strong> Oui. Cela arrive à vingt, à quarante et à soixante ans. Chaque période de changement peut rouvrir la question.</p>

        <p className="mb-4"><strong>Comment savoir ce que je veux si je ne le sens pas clairement&nbsp;?</strong> En commençant par ce que tu écartes. Il est parfois plus facile de savoir ce que tu ne veux plus que ce que tu veux.</p>

        <p className="mb-4"><strong>Me sentir perdu, est-ce la même chose qu’avoir une dépression&nbsp;?</strong> Pas nécessairement, mais les deux peuvent coïncider. En cas de tristesse persistante ou de perte d’intérêt, consulte un professionnel.</p>

        <p className="mb-4"><strong>Combien de temps dure cette étape&nbsp;?</strong> Cela varie. Avec de petits pas d’exploration, beaucoup de personnes ressentent plus de clarté en quelques semaines ou quelques mois.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Peut-être que tu n’es pas perdu.</p>

        <p className="mb-4">Peut-être que tu laisses derrière toi une version de toi que tu n’es plus.</p>

        <p className="mb-4">Et cela aussi, c’est avancer.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer en douceur, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/pourquoi-je-me-sens-vide" className="hover:text-[#c8964e]">Pourquoi je me sens vide&nbsp;?</a></li>
          <li><a href="/fr/blog/vivre-en-mode-automatique" className="hover:text-[#c8964e]">Vivre en mode automatique</a></li>
          <li><a href="/fr/blog/comment-se-reconnecter-a-soi" className="hover:text-[#c8964e]">Comment se reconnecter à soi</a></li>
          <li><a href="/fr/blog/comment-reconstruire-estime-de-soi" className="hover:text-[#c8964e]">Comment reconstruire l’estime de soi</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Sentir-se perdido nem sempre significa não saber o que fazer.</p>

        <p className="mb-4">Às vezes significa ter avançado tanto para fora… que você deixou de se escutar por dentro. Você continua funcionando, cumpre o que precisa ser feito, mas já não sabe para onde vai nem por quê.</p>

        <p className="mb-4">Se isso acontece com você, você não é o único, e não significa que tenha falhado. Significa que algo no seu rumo pede para ser revisto.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que significa sentir-se perdido?</h2>

        <p className="mb-4">É a sensação de ter perdido a bússola: você não tem claro o que quer, o que importa para você ou o que vem a seguir. Pode aparecer em uma época de mudanças (um término, um trabalho novo, o fim dos estudos, certa idade) ou chegar sem aviso, no meio de uma vida que, por fora, parece em ordem.</p>

        <p className="mb-4">Não é uma doença nem um defeito. É uma pausa forçada para se perguntar se o caminho que você segue continua sendo seu.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Razões comuns pelas quais você se sente perdido</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Você passou muito tempo agradando aos outros.</strong> Escolheu pensando no que se esperava de você, e agora não sabe o que escolheria por conta própria.</li>
          <li><strong>Você seguiu caminhos que não eram seus.</strong> Uma carreira, um relacionamento ou um estilo de vida que se encaixavam por fora, mas não por dentro.</li>
          <li><strong>Você ignorou o que sentia.</strong> Quando o incômodo é silenciado, apaga-se também a orientação que as emoções davam.</li>
          <li><strong>Você perdeu a conexão consigo.</strong> Passar anos no modo sobrevivência deixa pouco espaço para se conhecer.</li>
          <li><strong>Você mudou para sobreviver.</strong> Adaptou-se a circunstâncias difíceis e talvez já não seja a pessoa que essas circunstâncias exigiam.</li>
          <li><strong>Uma etapa terminou.</strong> Quando algo importante acaba, é normal que o mapa anterior deixe de servir.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais frequentes</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Você não sabe o que realmente quer.</li>
          <li>Tudo parece confuso, até as decisões pequenas.</li>
          <li>Você compara a sua vida com a dos outros e sai perdendo.</li>
          <li>Sente vazio mesmo avançando.</li>
          <li>Tem dificuldade para tomar decisões por medo de errar.</li>
          <li>Sente que a sua vida é de outra pessoa.</li>
          <li>Muda de planos com frequência sem que nenhum o convença.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perdido não é o mesmo que fracassado</h2>

        <p className="mb-4">Sentir-se perdido costuma ser a fase anterior a uma mudança. Enquanto a vida segue dentro do que é conhecido, não é preciso se perguntar nada. Quando aparece o “não sei o que fazer”, muitas vezes é sinal de que você já cresceu além do caminho que tinha.</p>

        <p className="mb-4">Isso não torna a sensação mais confortável, mas dá a ela um sentido.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como começar a se encontrar</h2>

        <p className="mb-4">Você não precisa ter toda a resposta hoje. Precisa do próximo passo pequeno.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Pare de procurar “o propósito da sua vida”.</strong> É grande demais para começar. Procure primeiro o que hoje dá a você um pouco de energia ou curiosidade.</li>
          <li><strong>Faça um inventário honesto.</strong> Escreva três colunas: o que eu não quero mais carregar, o que quero manter e o que gostaria de experimentar.</li>
          <li><strong>Experimente coisas pequenas.</strong> Um curso curto, uma conversa com alguém que você admira, um voluntariado. A clareza costuma vir da ação, não de pensar mais.</li>
          <li><strong>Abaixe o ruído alheio.</strong> Menos comparação nas redes, menos opiniões sobre o que você “deveria” fazer.</li>
          <li><strong>Converse com pessoas que conhecem você de verdade.</strong> Às vezes os outros enxergam forças que você já não vê.</li>
          <li><strong>Permita que seja um processo.</strong> Encontrar-se não é um dia de revelação; são decisões pequenas que vão se somando.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas para começar hoje</h2>

        <p className="mb-4">Responda por escrito, sem buscar a resposta perfeita:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>O que eu não quero mais carregar?</li>
          <li>O que eu desejo de verdade?</li>
          <li>Onde eu me traio?</li>
          <li>O que me faria sentir mais vivo?</li>
          <li>O que eu faria se soubesse que não vou fracassar?</li>
          <li>Que parte da minha vida atual eu continuaria escolhendo?</li>
        </ul>

        <p className="mb-4">Leia as suas respostas no dia seguinte. As que se repetem costumam apontar o rumo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exemplo para se reconhecer</h2>

        <p className="mb-4">Pense em alguém que estudou o que a família considerava seguro, conseguiu um bom emprego e cumpre tudo o que se esperava dele. Numa noite qualquer, pergunta-se: “era isso que eu queria?”. Não tem resposta, e a pergunta assusta mais do que o próprio cansaço.</p>

        <p className="mb-4">É uma situação comum e não implica que ele tenha errado em tudo. Implica que, durante anos, escolheu guiado por uma bússola externa e que agora a interna começa a falar, ainda em voz baixa.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Bússola externa e bússola interna</h2>

        <p className="mb-4">Uma forma útil de olhar para isso: a bússola externa pergunta “o que se espera de mim”, “o que ficaria bem” ou “o que qualquer pessoa faria no meu lugar”. A interna pergunta “o que me interessa”, “o que me dá energia” ou “o que não quero repetir”.</p>

        <p className="mb-4">Sentir-se perdido costuma acontecer quando a primeira deixou de bastar e a segunda ainda não tem prática. Não se trata de descartar o externo, porque as responsabilidades, o dinheiro e a família importam. Trata-se de dar voz também ao interno.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Pequenos experimentos em vez de grandes decisões</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Escolha uma curiosidade e dedique duas horas a ela esta semana, sem exigir que se torne o projeto da sua vida.</li>
          <li>Pergunte a três pessoas de confiança o que elas veem você fazer com facilidade ou com entusiasmo.</li>
          <li>Durante dez dias, anote quando sentiu energia e quando se apagou. Os padrões aparecem sozinhos.</li>
          <li>Antes de uma decisão grande, experimente uma versão pequena e reversível dela.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando vale a pena buscar ajuda profissional</h2>

        <p className="mb-4">Sentir-se perdido é humano, mas pode vir acompanhado de ansiedade, depressão ou crises de vida que merecem apoio. Procure um profissional se:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>A confusão dura meses e paralisa você.</li>
          <li>Vem acompanhada de tristeza profunda, angústia ou desesperança.</li>
          <li>Afeta o seu sono, o seu apetite ou o seu trabalho.</li>
          <li>Você sente que nada tem sentido.</li>
        </ul>

        <p className="mb-4">Se você já pensou em se machucar, busque ajuda agora: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito) ou, em uma emergência, para o 192 (SAMU); em outros países, ligue para o número de emergência local ou para uma linha de saúde mental.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>É normal sentir-se perdido em qualquer idade?</strong> Sim. Acontece aos vinte, aos quarenta e aos sessenta. Cada época de mudança pode reabrir a pergunta.</p>

        <p className="mb-4"><strong>Como saber o que quero se não sinto isso com clareza?</strong> Começando pelo que você descarta. Às vezes é mais fácil saber o que você já não quer do que o que quer.</p>

        <p className="mb-4"><strong>Sentir-me perdido é o mesmo que ter depressão?</strong> Não necessariamente, mas podem coincidir. Se houver tristeza persistente ou perda de interesse, procure um profissional.</p>

        <p className="mb-4"><strong>Quanto tempo dura essa etapa?</strong> Varia. Com pequenos passos de exploração, muitas pessoas sentem mais clareza em semanas ou meses.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Talvez você não esteja perdido.</p>

        <p className="mb-4">Talvez esteja deixando para trás uma versão que você já não é.</p>

        <p className="mb-4">E isso também é avançar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar com calma, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/por-que-me-sinto-vazio" className="hover:text-[#c8964e]">Por que me sinto vazio?</a></li>
          <li><a href="/pt/blog/viver-no-automatico" className="hover:text-[#c8964e]">Viver no automático</a></li>
          <li><a href="/pt/blog/como-se-reconectar-consigo" className="hover:text-[#c8964e]">Como se reconectar consigo</a></li>
          <li><a href="/pt/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Como reconstruir a autoestima</a></li>
        </ul>

        </div>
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
    es: "Reconectar con uno mismo no es volverte otra persona, es regresar. 7 pasos prácticos y una rutina de 10 minutos para empezar hoy.",
    en: "Reconnecting with yourself isn't becoming someone else; it's coming back. Simple practices to start listening to yourself again.",
    fr: "Se reconnecter à soi, ce n'est pas devenir quelqu'un d'autre, c'est revenir. Des pratiques simples pour recommencer à vous écouter.",
    pt: "Reconectar-se consigo não é virar outra pessoa, é voltar. Práticas simples para voltar a se escutar.",
  },

  seoTitle: {
    es: "Cómo reconectar contigo mismo: guía práctica | Drevaia",
    en: "How to Reconnect With Yourself: a Practical Guide | Drevaia",
    pt: "Como se reconectar consigo: guia prático | Drevaia",
    fr: "Comment se reconnecter à soi : guide pratique | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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

    fr: (
      <>
        <p className="mb-4">Parfois, tu n’es pas brisé. Tu es simplement loin de toi.</p>

        <p className="mb-4">Entre les responsabilités, le bruit et la survie, beaucoup de personnes s’abandonnent sans s’en rendre compte. Cela n’arrive pas du jour au lendemain&nbsp;: c’est une somme de «&nbsp;je le ferai plus tard&nbsp;», de «&nbsp;oui&nbsp;» dits quand on voulait dire non, de fatigue qu’on n’écoute pas.</p>

        <p className="mb-4">Te reconnecter à toi, ce n’est pas devenir une autre personne. C’est revenir.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Que signifie se reconnecter à soi&nbsp;?</h2>

        <p className="mb-4">Cela signifie retrouver le contact avec ce que tu ressens, ce dont tu as besoin et ce que tu valorises. C’est pouvoir répondre, avec une certaine honnêteté, à des questions simples&nbsp;: comment suis-je&nbsp;? que veux-je&nbsp;? qu’est-ce qui me fait du bien et qu’est-ce qui ne m’en fait pas&nbsp;?</p>

        <p className="mb-4">Cela n’exige pas de te retirer du monde ni de transformer ta vie. Cela commence par l’attention&nbsp;: te remarquer de nouveau.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes que tu es déconnecté de toi</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Tu ne sais pas ce que tu ressens, ou tu réponds «&nbsp;ça va&nbsp;» sans y penser.</li>
          <li>Tu décides selon ce que les autres attendent, pas selon ce que tu désires.</li>
          <li>Tu as du mal à rester seul sans rien faire.</li>
          <li>Tu ignores les signaux du corps&nbsp;: fatigue, tension, faim, sommeil.</li>
          <li>Tu as l’impression de jouer un rôle.</li>
          <li>Cela fait longtemps que tu n’as rien fait uniquement parce que cela te plaît.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Pourquoi nous nous déconnectons</h2>

        <p className="mb-4">La déconnexion a presque toujours eu une fonction&nbsp;: elle t’a aidé à tenir. Quand il fallait assurer, prendre soin ou résister, t’écouter est devenu un luxe. Avec le temps, ce qui était une stratégie temporaire est devenu une habitude.</p>

        <p className="mb-4">Le bruit joue aussi&nbsp;: notifications, comparaison constante, excès de stimuli. Et parfois, avoir appris petit que ce que tu ressentais n’était pas le bienvenu.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment commencer à te reconnecter</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Fais des pauses quotidiennes.</strong> Cinq minutes sans écran, sans tâches, sans musique. Juste toi et ce que tu ressens.</li>
          <li><strong>Écoute ce que tu ressens.</strong> Nomme l’émotion sans la juger&nbsp;: «&nbsp;aujourd’hui je suis fatigué&nbsp;», «&nbsp;je ressens de la nostalgie&nbsp;», «&nbsp;je suis irritable&nbsp;». Nommer est le premier pas pour comprendre.</li>
          <li><strong>Réduis le bruit extérieur.</strong> Coupe les notifications, limite les réseaux, choisis quelles informations entrent dans ta journée.</li>
          <li><strong>Fais quelque chose qui te nourrit.</strong> Marcher, cuisiner, dessiner, lire, être avec quelqu’un qui te fait du bien. Que ce soit à toi, sans objectif ni performance.</li>
          <li><strong>Dis ta vérité intérieure.</strong> Commence en privé&nbsp;: écris-la. Puis, quand tu seras prêt, partage-la avec quelqu’un de confiance.</li>
          <li><strong>Prends soin de ton corps.</strong> Dormir, manger régulièrement et bouger te donnent une base pour ressentir plus clairement.</li>
          <li><strong>Va doucement.</strong> Se reconnecter est une habitude, pas un événement.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Une routine de dix minutes pour revenir à toi</h2>

        <p className="mb-4">Tu peux la faire chaque matin ou chaque soir.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Deux minutes&nbsp;:</strong> assieds-toi, respire lentement et remarque comment va ton corps.</li>
          <li><strong>Trois minutes&nbsp;:</strong> écris sans filtre comment tu te sens aujourd’hui.</li>
          <li><strong>Trois minutes&nbsp;:</strong> réponds&nbsp;: de quoi ai-je besoin aujourd’hui&nbsp;? Que puis-je lâcher&nbsp;?</li>
          <li><strong>Deux minutes&nbsp;:</strong> choisis une petite action qui soit pour toi.</li>
        </ol>

        <p className="mb-4">L’important est de la répéter. Au bout de deux semaines, tu commenceras à remarquer des schémas.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Obstacles fréquents</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>«&nbsp;Je n’ai pas le temps.&nbsp;»</strong> Commence par une minute. L’important est la régularité.</li>
          <li><strong>«&nbsp;J’ai peur de ce que je pourrais trouver.&nbsp;»</strong> C’est compréhensible. Va petit à petit et, si quelque chose est très intense, cherche un accompagnement.</li>
          <li><strong>«&nbsp;Je me sens égoïste.&nbsp;»</strong> Prendre soin de toi ne t’enlève pas la capacité de prendre soin des autres&nbsp;; cela la soutient.</li>
          <li><strong>«&nbsp;Je ne ressens rien.&nbsp;»</strong> C’est une information valable. Continue les pauses&nbsp;: la sensibilité revient souvent peu à peu.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">À quoi ressemble la déconnexion au quotidien</h2>

        <p className="mb-4">Parfois, elle se remarque dans de petites phrases&nbsp;: «&nbsp;ça m’est égal, ce que tu décides&nbsp;», «&nbsp;je ne sais pas, ce que vous voulez&nbsp;», «&nbsp;ce n’est rien&nbsp;» alors que si. Prise isolément, chacune semble innocente. Ensemble, elles apprennent à ton entourage, et à toi, que ton avis ne compte pas.</p>

        <p className="mb-4">Se reconnecter, c’est aussi remarquer ces phrases et oser, de temps en temps, compléter la phrase avec quelque chose de toi&nbsp;: «&nbsp;je préfère ceci&nbsp;», «&nbsp;aujourd’hui, je ne peux pas&nbsp;», «&nbsp;j’aimerais que…&nbsp;».</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Le corps comme porte d’entrée</h2>

        <p className="mb-4">Si mettre des mots sur ce que tu ressens est encore difficile, commence par le corps, qui est souvent plus facile à écouter que les émotions. Demande-toi&nbsp;: où ressens-je de la tension&nbsp;? ai-je la poitrine serrée ou l’estomac noué&nbsp;? ma respiration est-elle courte&nbsp;? ai-je faim ou sommeil depuis des heures sans m’en occuper&nbsp;?</p>

        <p className="mb-4">Un corps écouté donne des indices concrets, plus faciles à accepter qu’une émotion abstraite.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Une semaine de pratique simple</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Lundi et mardi&nbsp;:</strong> uniquement la pause de cinq minutes, sans rien écrire.</li>
          <li><strong>Mercredi et jeudi&nbsp;:</strong> ajoute le fait de nommer une émotion, à voix basse ou par écrit.</li>
          <li><strong>Vendredi&nbsp;:</strong> fais une petite chose uniquement parce qu’elle te plaît.</li>
          <li><strong>Week-end&nbsp;:</strong> relis ce que tu as écrit et souligne ce qui se répète.</li>
        </ul>

        <p className="mb-4">Ce n’est ni un programme thérapeutique ni une épreuve à réussir. C’est une manière ordonnée de commencer, et tu peux l’ajuster à ton rythme.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il est préférable de demander l’aide d’un professionnel</h2>

        <p className="mb-4">Si, en t’écoutant, des souvenirs douloureux, une angoisse intense ou une tristesse qui ne cède pas apparaissent, être accompagné par un psychologue peut rendre le chemin plus sûr. C’est aussi le cas si tu sens que tu ne peux pas y arriver seul ou si cela affecte ton travail, ton sommeil ou tes relations.</p>

        <p className="mb-4">Si tu as pensé à te faire du mal, cherche de l’aide maintenant&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24) ou, en cas d’urgence, le 15 (SAMU) ou le 112&nbsp;; ailleurs, contacte le numéro d’urgence local ou une ligne d’écoute en santé mentale.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>Combien de temps faut-il pour se reconnecter à soi&nbsp;?</strong> Il n’y a pas de délai fixe. Beaucoup de personnes remarquent plus de clarté après quelques semaines de pratique quotidienne, mais c’est un processus continu.</p>

        <p className="mb-4"><strong>Ai-je besoin de méditer&nbsp;?</strong> Ce n’est pas obligatoire. La méditation aide certaines personnes&nbsp;; d’autres préfèrent écrire, marcher ou faire de l’art. Choisis ce que tu peux tenir dans la durée.</p>

        <p className="mb-4"><strong>Puis-je me reconnecter si je suis déconnecté depuis des années&nbsp;?</strong> Oui. C’est plus lent si la déconnexion est longue, mais la capacité de ressentir et de t’écouter est toujours là.</p>

        <p className="mb-4"><strong>Est-ce la même chose que «&nbsp;s’aimer soi-même&nbsp;»&nbsp;?</strong> C’est une étape préalable. Avant de t’aimer, tu as besoin de te connaître et de t’écouter.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Tu n’as pas à devenir une autre personne.</p>

        <p className="mb-4">Seulement à revenir vers celle que tu as cessé d’écouter.</p>

        <p className="mb-4">Revenir à toi peut changer toute ta vie.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer en douceur, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/pourquoi-je-me-sens-vide" className="hover:text-[#c8964e]">Pourquoi je me sens vide&nbsp;?</a></li>
          <li><a href="/fr/blog/pourquoi-je-me-sens-perdu" className="hover:text-[#c8964e]">Pourquoi je me sens perdu&nbsp;?</a></li>
          <li><a href="/fr/blog/vivre-en-mode-automatique" className="hover:text-[#c8964e]">Vivre en mode automatique</a></li>
          <li><a href="/fr/blog/comment-reconstruire-estime-de-soi" className="hover:text-[#c8964e]">Comment reconstruire l’estime de soi</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Às vezes você não está quebrado. Está apenas longe de si.</p>

        <p className="mb-4">Entre responsabilidades, ruído e sobrevivência, muitas pessoas se abandonam sem perceber. Não acontece de um dia para o outro: é uma soma de “depois eu faço”, de dizer sim quando se queria dizer não, de não escutar o cansaço.</p>

        <p className="mb-4">Reconectar-se consigo não é se tornar outra pessoa. É voltar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que significa se reconectar consigo?</h2>

        <p className="mb-4">Significa recuperar o contato com o que você sente, precisa e valoriza. É poder responder, com alguma honestidade, a perguntas simples: como estou?, o que quero?, o que me faz bem e o que não?</p>

        <p className="mb-4">Não exige que você se afaste do mundo nem que transforme a sua vida. Começa com a atenção: voltar a se notar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais de que você está desconectado de si</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Você não sabe o que sente, ou responde “bem” sem pensar.</li>
          <li>Decide pelo que os outros esperam, não pelo que deseja.</li>
          <li>Tem dificuldade de ficar a sós sem fazer alguma coisa.</li>
          <li>Ignora os sinais do corpo: cansaço, tensão, fome, sono.</li>
          <li>Sente que está interpretando um papel.</li>
          <li>Faz tempo que você não faz nada só porque gosta.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Por que nos desconectamos</h2>

        <p className="mb-4">A desconexão quase sempre teve uma função: ajudou você a seguir em frente. Quando era preciso cumprir, cuidar ou resistir, escutar-se virou um luxo. Com o tempo, o que era uma estratégia temporária virou costume.</p>

        <p className="mb-4">Também influencia o ruído: notificações, comparação constante, excesso de estímulos. E, às vezes, ter aprendido desde pequeno que o que você sentia não era bem-vindo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como começar a se reconectar</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Faça pausas diárias.</strong> Cinco minutos sem tela, sem tarefas, sem música. Só você e o que sente.</li>
          <li><strong>Escute o que você sente.</strong> Dê nome à emoção sem julgá-la: “hoje estou cansado”, “sinto nostalgia”, “estou irritado”. Nomear é o primeiro passo para compreender.</li>
          <li><strong>Reduza o ruído externo.</strong> Silencie notificações, limite as redes, escolha que informação entra no seu dia.</li>
          <li><strong>Faça algo que alimente você.</strong> Caminhar, cozinhar, desenhar, ler, estar com alguém que faz bem a você. Que seja seu, sem objetivo nem desempenho.</li>
          <li><strong>Diga a verdade interna.</strong> Comece em privado: escreva-a. Depois, quando estiver pronto, compartilhe com alguém de confiança.</li>
          <li><strong>Cuide do seu corpo.</strong> Dormir, comer com regularidade e se movimentar devolvem uma base para sentir com mais clareza.</li>
          <li><strong>Vá devagar.</strong> Reconectar-se é um hábito, não um evento.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Uma rotina de dez minutos para voltar a você</h2>

        <p className="mb-4">Você pode fazê-la toda manhã ou toda noite.</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Dois minutos:</strong> sente-se, respire devagar e perceba como está o seu corpo.</li>
          <li><strong>Três minutos:</strong> escreva sem filtro como você se sente hoje.</li>
          <li><strong>Três minutos:</strong> responda: do que preciso hoje? O que posso soltar?</li>
          <li><strong>Dois minutos:</strong> escolha uma ação pequena que seja para você.</li>
        </ol>

        <p className="mb-4">O importante é repetir. Em duas semanas, você começará a notar padrões.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Obstáculos frequentes</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>“Não tenho tempo.”</strong> Comece com um minuto. O importante é a constância.</li>
          <li><strong>“Tenho medo do que posso encontrar.”</strong> É compreensível. Vá aos poucos e, se algo for muito intenso, busque acompanhamento.</li>
          <li><strong>“Me sinto egoísta.”</strong> Cuidar de você não tira a sua capacidade de cuidar dos outros; ela a sustenta.</li>
          <li><strong>“Não sinto nada.”</strong> É uma informação válida. Continue com as pausas: a sensibilidade costuma voltar aos poucos.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como a desconexão soa no dia a dia</h2>

        <p className="mb-4">Às vezes ela aparece em frases pequenas: “tanto faz, o que você decidir”, “não sei, o que vocês quiserem”, “não foi nada” quando foi. Cada uma, isoladamente, parece inocente. Juntas, ensinam ao seu entorno, e a você, que a sua opinião não conta.</p>

        <p className="mb-4">Reconectar-se também é perceber essas frases e se animar, de vez em quando, a completar a oração com algo seu: “prefiro isto”, “hoje não consigo”, “eu gostaria que…”.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O corpo como porta de entrada</h2>

        <p className="mb-4">Se dar nome ao que você sente ainda é difícil, comece pelo corpo, que costuma ser mais fácil de escutar do que as emoções. Pergunte-se: onde sinto tensão?, o peito está apertado ou o estômago fechado?, minha respiração está curta?, estou com fome ou com sono e há horas ignoro isso?</p>

        <p className="mb-4">Um corpo atendido dá pistas concretas, e elas são mais fáceis de aceitar do que uma emoção abstrata.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Uma semana de prática simples</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Segunda e terça:</strong> apenas a pausa de cinco minutos, sem escrever nada.</li>
          <li><strong>Quarta e quinta:</strong> acrescente nomear uma emoção, em voz baixa ou por escrito.</li>
          <li><strong>Sexta:</strong> faça uma coisa pequena só porque você gosta.</li>
          <li><strong>Fim de semana:</strong> releia o que escreveu e sublinhe o que se repete.</li>
        </ul>

        <p className="mb-4">Não é um programa terapêutico nem uma prova a ser superada. É uma maneira organizada de começar, e você pode ajustá-la ao seu ritmo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando vale a pena buscar ajuda profissional</h2>

        <p className="mb-4">Se, ao se escutar, aparecerem lembranças dolorosas, angústia intensa ou uma tristeza que não cede, ser acompanhado por um psicólogo pode tornar o caminho mais seguro. Também se você sente que não dá conta disso sozinho ou se isso afeta o seu trabalho, o seu sono ou as suas relações.</p>

        <p className="mb-4">Se você já pensou em se machucar, busque ajuda agora: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito) ou, em uma emergência, para o 192 (SAMU); em outros países, ligue para o número de emergência local ou para uma linha de saúde mental.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>Quanto tempo leva para se reconectar consigo?</strong> Não há prazo fixo. Muitas pessoas notam mais clareza em algumas semanas de prática diária, mas é um processo contínuo.</p>

        <p className="mb-4"><strong>Preciso meditar?</strong> Não é obrigatório. A meditação ajuda algumas pessoas; outras preferem escrever, caminhar ou fazer arte. Escolha o que você consegue sustentar.</p>

        <p className="mb-4"><strong>Posso me reconectar se estou desconectado há anos?</strong> Sim. É mais lento se a desconexão é longa, mas a capacidade de sentir e de se escutar continua aí.</p>

        <p className="mb-4"><strong>É a mesma coisa que “amar a si mesmo”?</strong> É um passo anterior. Antes de se amar, você precisa se conhecer e se escutar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Você não precisa se tornar outra pessoa.</p>

        <p className="mb-4">Só voltar para aquela que você deixou de escutar.</p>

        <p className="mb-4">Voltar para você pode mudar a sua vida inteira.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar com calma, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/por-que-me-sinto-vazio" className="hover:text-[#c8964e]">Por que me sinto vazio?</a></li>
          <li><a href="/pt/blog/por-que-me-sinto-perdido" className="hover:text-[#c8964e]">Por que me sinto perdido?</a></li>
          <li><a href="/pt/blog/viver-no-automatico" className="hover:text-[#c8964e]">Viver no automático</a></li>
          <li><a href="/pt/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Como reconstruir a autoestima</a></li>
        </ul>

        </div>
      </>
    ),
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
    pt: "Apego ansioso: sinais, causas e como curá-lo | Drevaia",
    fr: "Attachement anxieux : signes, causes et comment le guérir | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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
        <p className="mb-4">L’attachement anxieux ne veut pas dire aimer trop.</p>

        <p className="mb-4">Souvent, cela veut dire craindre tellement de perdre… que tu finis par te perdre toi-même.</p>

        <p className="mb-4">Si tu vérifies ton téléphone en attendant une réponse, si un silence te fait imaginer le pire, si tu donnes plus que tu ne reçois par peur qu’on s’en aille, cet article est pour toi. Non pas pour te juger, mais pour t’aider à comprendre ce qu’il y a derrière.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Qu’est-ce que l’attachement anxieux&nbsp;?</h2>

        <p className="mb-4">L’attachement est la façon dont nous avons appris à nous lier aux personnes qui comptent pour nous. La théorie de l’attachement, développée à partir des travaux de John Bowlby et Mary Ainsworth, décrit différents styles de lien. L’attachement anxieux en est un.</p>

        <p className="mb-4">Ce n’est ni un diagnostic ni une étiquette définitive. C’est un schéma&nbsp;: une manière de réagir à la proximité et à la distance dans les relations, qui peut se comprendre et, avec du travail, se transformer.</p>

        <p className="mb-4">Il naît quand l’amour a été vécu comme incertain, inconstant ou conditionnel. Quand il faut rester attentif pour ne pas le perdre, le corps apprend à surveiller.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes courants de l’attachement anxieux</h2>

        <p className="mb-4">Toutes les personnes ne les vivent pas de la même façon, ni avec la même intensité. Voici les plus fréquents&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Tu as besoin de beaucoup de validation.</strong> Tu demandes si tout va bien, tu cherches la confirmation qu’on t’aime, et le calme dure peu.</li>
          <li><strong>Tu crains d’être abandonné.</strong> Même sans raisons claires, une partie de toi s’attend à ce que l’autre s’en aille.</li>
          <li><strong>Tu surinterprètes les messages et les silences.</strong> Une réponse courte ou un retard devient toute une histoire dans ta tête.</li>
          <li><strong>Tu as du mal à rester serein quand quelqu’un s’éloigne.</strong> La distance, même normale, est vécue comme une menace.</li>
          <li><strong>Tu donnes trop par peur de perdre.</strong> Tu fais plaisir, tu cèdes, tu t’adaptes, même si cela te coûte.</li>
          <li><strong>Ta paix dépend de la réponse extérieure.</strong> Ton humeur monte ou descend selon la façon dont l’autre te traite ce jour-là.</li>
          <li><strong>Tu as du mal à poser des limites.</strong> Dire «&nbsp;non&nbsp;» semble mettre le lien en danger.</li>
        </ul>

        <p className="mb-4">Te reconnaître dans certains de ces signes ne veut pas dire que tu «&nbsp;as&nbsp;» l’attachement anxieux comme une maladie. Cela veut dire qu’il y a un schéma auquel il vaut la peine de prêter attention.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Ce qui l’origine</h2>

        <p className="mb-4">Il naît généralement dans des liens où l’affection était imprévisible&nbsp;: parfois oui, parfois non. Un parent ou un proche présent mais inconstant, une affection qui dépendait de ta conduite, ou des relations ultérieures où l’amour a été vécu comme incertain.</p>

        <p className="mb-4">Tu as appris à surveiller l’amour au lieu de le sentir en sécurité.</p>

        <p className="mb-4">Ce n’est pas un défaut de caractère. C’était une façon de t’adapter. Le problème, c’est que ce qui t’a protégé autrefois peut aujourd’hui te tenir en alerte constante, même avec des personnes fiables.</p>

        <p className="mb-4">Il peut aussi se réactiver à l’âge adulte&nbsp;: une infidélité, une rupture douloureuse ou une relation avec quelqu’un d’émotionnellement distant peuvent intensifier un schéma déjà existant.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Est-ce de l’attachement anxieux ou une relation qui ne te donne pas de sécurité&nbsp;?</h2>

        <p className="mb-4">Cette distinction est importante. Parfois, l’insécurité ne vient pas seulement de ton histoire, mais de ce que la relation t’offre aujourd’hui.</p>

        <p className="mb-4">Demande-toi honnêtement&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>L’autre personne est-elle cohérente entre ce qu’elle dit et ce qu’elle fait&nbsp;?</li>
          <li>Peux-tu exprimer un besoin sans craindre des représailles, des moqueries ou une punition émotionnelle&nbsp;?</li>
          <li>Tes doutes apparaissent-ils aussi avec des personnes fiables, ou surtout avec celle-ci&nbsp;?</li>
        </ul>

        <p className="mb-4">Si ton alerte se déclenche face à de vrais comportements de mépris, de contrôle, de mensonges ou de silences utilisés comme punition, il ne s’agit pas de «&nbsp;travailler ton attachement&nbsp;» et d’endurer. Il s’agit de protéger ton bien-être. Si c’est ta situation, parler à un professionnel est particulièrement important.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment commencer à le guérir</h2>

        <p className="mb-4">Changer un schéma d’attachement ne se fait pas sur une décision d’un jour. Cela se construit avec de la pratique, et avec des relations qui t’offrent d’autres expériences. Voici des points de départ&nbsp;:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Apprends à te réguler avant de réagir.</strong> Quand tu sens l’urgence d’écrire, d’appeler ou de demander une confirmation, attends dix minutes. Respire lentement, marche, bois de l’eau. L’urgence redescend souvent d’elle-même.</li>
          <li><strong>Observe tes peurs sans leur obéir.</strong> Nomme-les&nbsp;: «&nbsp;en ce moment, j’ai peur qu’on me quitte&nbsp;». Ressentir une peur n’en fait pas un fait.</li>
          <li><strong>Construis une vie à toi en dehors de la relation.</strong> Des amitiés, des centres d’intérêt, des routines qui t’appartiennent. Plus tu as de soutien, moins chaque silence pèse.</li>
          <li><strong>Communique tes besoins calmement.</strong> Au lieu de «&nbsp;tu ne m’écris jamais&nbsp;», essaie «&nbsp;je me sens plus tranquille quand j’ai de tes nouvelles dans la journée&nbsp;; peut-on en parler&nbsp;?&nbsp;». Demander directement fonctionne mieux que tester l’autre.</li>
          <li><strong>Choisis des liens constants.</strong> La sécurité s’apprend avec des personnes qui font ce qu’elles disent, dans la durée.</li>
          <li><strong>Renforce ton estime de soi chaque jour.</strong> Tiens de petites promesses envers toi, célèbre ce que tu fais bien, parle-toi comme tu parlerais à quelqu’un que tu aimes.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exercice pour quand tu sens l’anxiété monter</h2>

        <p className="mb-4">La prochaine fois qu’un message sans réponse te retourne à l’intérieur, écris sur une feuille&nbsp;:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Ce qui se passe</strong> (seulement les faits)&nbsp;: «&nbsp;Il ne m’a pas répondu depuis trois heures.&nbsp;»</li>
          <li><strong>L’histoire que je me raconte&nbsp;:</strong> «&nbsp;Je ne compte plus pour lui.&nbsp;»</li>
          <li><strong>Quelles autres explications pourraient exister&nbsp;:</strong> «&nbsp;Il est en réunion, sans batterie, occupé.&nbsp;»</li>
          <li><strong>De quoi j’ai besoin maintenant&nbsp;:</strong> «&nbsp;Me calmer et faire quelque chose qui me fait du bien.&nbsp;»</li>
        </ol>

        <p className="mb-4">Cela n’élimine pas la peur, mais te rend quelque chose que l’attachement anxieux enlève souvent&nbsp;: le sentiment de choisir comment répondre.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il est préférable de chercher un soutien professionnel</h2>

        <p className="mb-4">La thérapie, en particulier celle qui travaille sur les liens, peut t’aider à comprendre ton histoire et à pratiquer des façons plus sûres de te relier aux autres. Envisage de consulter si&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Ta peur de l’abandon te mène à des comportements qui te font du mal ou nuisent à tes relations.</li>
          <li>L’anxiété dans tes liens interfère avec ton travail ou ton repos.</li>
          <li>Tu vis une relation où tu te sens contrôlé, humilié ou apeuré.</li>
          <li>Tu remarques que les mêmes schémas se répètent encore et encore.</li>
        </ul>

        <p className="mb-4">Si tu es en danger ou si tu as pensé à te faire du mal, cherche une aide immédiate&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24) ou, en cas d’urgence, le 15 (SAMU) ou le 112&nbsp;; ailleurs, contacte le numéro d’urgence local ou une ligne d’écoute en santé mentale.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>L’attachement anxieux peut-il changer&nbsp;?</strong> Oui. Les styles d’attachement ne sont pas une condamnation. Avec de la conscience, de la pratique et des liens qui apportent de la sécurité, beaucoup de personnes développent des façons plus sereines de se relier aux autres.</p>

        <p className="mb-4"><strong>Est-ce la même chose qu’être jaloux ou dépendant&nbsp;?</strong> Pas nécessairement. Cela peut inclure de la jalousie ou un besoin de proximité, mais le centre, c’est la peur de perdre le lien, pas la volonté de contrôler.</p>

        <p className="mb-4"><strong>Cela n’arrive-t-il qu’en couple&nbsp;?</strong> Non. Cela peut aussi apparaître dans les amitiés, la famille ou avec des figures importantes, même si en couple, cela se remarque davantage.</p>

        <p className="mb-4"><strong>Comment puis-je soutenir quelqu’un qui a un attachement anxieux&nbsp;?</strong> En étant constant&nbsp;: faire ce que tu dis, prévenir quand tu vas tarder, et parler des besoins sans moquerie. La patience aide, mais tes propres limites sont aussi valables.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Tu n’es pas intense parce que tu ressens.</p>

        <p className="mb-4">Peut-être que tu as simplement appris à aimer par la peur.</p>

        <p className="mb-4">Et tout change quand tu apprends à aimer depuis la sécurité.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer par toi, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <p className="mb-4">Pour regarder plus en profondeur ce que tes liens te renvoient, tu peux lire <strong>Miroirs de l’âme</strong>&nbsp;: <a href="https://payhip.com/b/jOcke" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Voir Miroirs</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/pourquoi-je-me-sens-vide" className="hover:text-[#c8964e]">Pourquoi je me sens vide&nbsp;?</a></li>
          <li><a href="/fr/blog/guerir-blessures-emotionnelles" className="hover:text-[#c8964e]">Comment guérir les blessures émotionnelles</a></li>
          <li><a href="/fr/blog/comment-reconstruire-estime-de-soi" className="hover:text-[#c8964e]">Comment reconstruire l’estime de soi</a></li>
          <li><a href="/fr/blog/guerir-abandon-emotionnel" className="hover:text-[#c8964e]">Guérir l’abandon émotionnel</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">O apego ansioso não significa amar demais.</p>

        <p className="mb-4">Muitas vezes significa temer tanto perder… que você acaba se perdendo.</p>

        <p className="mb-4">Se você confere o celular à espera de uma resposta, se um silêncio faz você imaginar o pior, se dá mais do que recebe por medo de que as pessoas vão embora, este artigo é para você. Não para julgá-lo, mas para ajudar a entender o que há por trás.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que é o apego ansioso?</h2>

        <p className="mb-4">O apego é a forma como aprendemos a nos vincular às pessoas que importam para nós. A teoria do apego, desenvolvida a partir dos estudos de John Bowlby e Mary Ainsworth, descreve diferentes estilos de vínculo. O apego ansioso é um deles.</p>

        <p className="mb-4">Não é um diagnóstico nem um rótulo definitivo. É um padrão: uma maneira de reagir à proximidade e à distância nas relações, que pode ser compreendida e, com trabalho, transformada.</p>

        <p className="mb-4">Nasce quando o amor foi sentido como incerto, inconsistente ou condicionado. Quando é preciso estar atento para não perdê-lo, o corpo aprende a vigiar.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais comuns de apego ansioso</h2>

        <p className="mb-4">Nem todas as pessoas os vivem do mesmo jeito, nem com a mesma intensidade. Estes são os mais frequentes:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Você precisa de muita validação.</strong> Pergunta se está tudo bem, busca confirmação de que gostam de você, e a calma dura pouco.</li>
          <li><strong>Teme ser abandonado.</strong> Mesmo sem motivos claros, uma parte de você espera que a outra pessoa vá embora.</li>
          <li><strong>Pensa demais sobre mensagens e silêncios.</strong> Uma resposta curta ou uma demora vira uma história inteira na sua cabeça.</li>
          <li><strong>Tem dificuldade de ficar em paz quando alguém se afasta.</strong> A distância, mesmo a normal, é sentida como ameaça.</li>
          <li><strong>Dá demais por medo de perder.</strong> Agrada, cede, se adapta, mesmo que isso custe caro.</li>
          <li><strong>Sua paz depende da resposta externa.</strong> O seu humor sobe ou desce conforme a outra pessoa trata você naquele dia.</li>
          <li><strong>Tem dificuldade de impor limites.</strong> Dizer “não” parece colocar o vínculo em risco.</li>
        </ul>

        <p className="mb-4">Reconhecer-se em algumas não significa que você “tenha” apego ansioso como se fosse uma doença. Significa que há um padrão ao qual vale a pena prestar atenção.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que o origina</h2>

        <p className="mb-4">Costuma nascer em vínculos em que o carinho era imprevisível: às vezes sim, às vezes não. Um cuidador presente, mas inconsistente, um afeto que dependia do seu comportamento, ou relações posteriores em que o amor foi sentido como incerto.</p>

        <p className="mb-4">Você aprendeu a vigiar o amor em vez de senti-lo seguro.</p>

        <p className="mb-4">Isso não é um defeito de caráter. Foi uma forma de se adaptar. O problema é que o que antes protegeu você hoje pode mantê-lo em alerta constante, mesmo com pessoas que são confiáveis.</p>

        <p className="mb-4">Também pode ser reativado na vida adulta: uma traição, um término doloroso ou uma relação com alguém emocionalmente distante podem intensificar um padrão que já existia.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">É apego ansioso ou uma relação que não dá segurança?</h2>

        <p className="mb-4">Essa distinção é importante. Às vezes a insegurança não vem só da sua história, mas do que a relação oferece hoje.</p>

        <p className="mb-4">Pergunte-se com honestidade:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>A outra pessoa é coerente entre o que diz e o que faz?</li>
          <li>Você consegue expressar uma necessidade sem medo de represálias, deboche ou castigo emocional?</li>
          <li>Suas dúvidas aparecem também com pessoas confiáveis, ou sobretudo com esta?</li>
        </ul>

        <p className="mb-4">Se o seu alerta se acende diante de condutas reais de desprezo, controle, mentiras ou silêncios usados como castigo, não se trata de “trabalhar o seu apego” e aguentar. Trata-se de proteger o seu bem-estar. Se essa é a sua situação, conversar com um profissional é especialmente importante.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como começar a curá-lo</h2>

        <p className="mb-4">Mudar um padrão de apego não acontece por decisão de um dia. Constrói-se com prática e com relações que ofereçam experiências diferentes. Estes são pontos de partida:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Aprenda a se regular antes de reagir.</strong> Quando sentir a urgência de escrever, ligar ou pedir confirmação, espere dez minutos. Respire devagar, caminhe, beba água. A urgência costuma baixar sozinha.</li>
          <li><strong>Observe os seus medos sem obedecê-los.</strong> Dê nome a eles: “neste momento tenho medo de que me deixem”. Sentir um medo não o transforma em fato.</li>
          <li><strong>Construa uma vida própria fora da relação.</strong> Amizades, interesses, rotinas que sejam suas. Quanto mais sustentação você tiver, menos pesa cada silêncio.</li>
          <li><strong>Comunique necessidades com calma.</strong> Em vez de “você nunca me escreve”, tente “me sinto mais tranquilo quando tenho notícias suas durante o dia; podemos conversar sobre isso?”. Pedir diretamente funciona melhor do que testar o outro.</li>
          <li><strong>Escolha vínculos consistentes.</strong> A segurança se aprende com pessoas que cumprem o que dizem, ao longo do tempo.</li>
          <li><strong>Fortaleça a sua autoestima todos os dias.</strong> Cumpra pequenas promessas consigo, celebre o que você faz bem, fale consigo como falaria com alguém que você ama.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exercício para quando você sentir a ansiedade subir</h2>

        <p className="mb-4">Da próxima vez que uma mensagem sem resposta revirar você por dentro, escreva em um papel:</p>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>O que está acontecendo</strong> (só fatos): “Ele não me responde há três horas.”</li>
          <li><strong>Que história estou contando a mim mesmo:</strong> “Já não importo para ele.”</li>
          <li><strong>Que outras explicações poderiam existir:</strong> “Está em reunião, sem bateria, ocupado.”</li>
          <li><strong>De que preciso agora:</strong> “Me acalmar e fazer algo que me faça bem.”</li>
        </ol>

        <p className="mb-4">Isso não elimina o medo, mas devolve a você algo que o apego ansioso costuma tirar: a sensação de escolher como responder.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando convém buscar apoio profissional</h2>

        <p className="mb-4">A terapia, em especial a que trabalha com vínculos, pode ajudar você a entender a sua história e a praticar formas mais seguras de se relacionar. Considere procurar ajuda se:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Seu medo do abandono leva você a condutas que machucam você ou prejudicam as suas relações.</li>
          <li>A ansiedade nos seus vínculos interfere no seu trabalho ou no seu descanso.</li>
          <li>Você vive uma relação em que se sente controlado, humilhado ou com medo.</li>
          <li>Percebe que os mesmos padrões se repetem uma e outra vez.</li>
        </ul>

        <p className="mb-4">Se você está em perigo ou já pensou em se machucar, busque ajuda imediata: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito) ou, em uma emergência, para o 192 (SAMU); em outros países, ligue para o número de emergência local ou para uma linha de saúde mental.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>O apego ansioso pode mudar?</strong> Sim. Os estilos de apego não são uma condenação. Com consciência, prática e vínculos que ofereçam segurança, muitas pessoas desenvolvem formas mais tranquilas de se relacionar.</p>

        <p className="mb-4"><strong>É o mesmo que ser ciumento ou dependente?</strong> Não necessariamente. Pode incluir ciúmes ou necessidade de proximidade, mas o centro está no medo de perder o vínculo, não em querer controlar.</p>

        <p className="mb-4"><strong>Só acontece no namoro ou no casamento?</strong> Não. Pode aparecer também em amizades, na família ou com figuras importantes, embora no relacionamento amoroso costume ser mais perceptível.</p>

        <p className="mb-4"><strong>Como posso apoiar alguém com apego ansioso?</strong> Sendo consistente: fazendo o que diz, avisando quando for demorar e falando das necessidades sem deboche. A paciência ajuda, mas os seus próprios limites também são válidos.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Você não é intenso por sentir.</p>

        <p className="mb-4">Talvez tenha apenas aprendido a amar a partir do medo.</p>

        <p className="mb-4">E tudo muda quando você aprende a amar a partir da segurança.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar por você, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <p className="mb-4">Para olhar com mais profundidade o que os seus vínculos refletem para você, leia <strong>Espelhos: quando sua ferida fala com você</strong>: <a href="https://payhip.com/b/BpZPY" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Ver Espelhos</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/por-que-me-sinto-vazio" className="hover:text-[#c8964e]">Por que me sinto vazio?</a></li>
          <li><a href="/pt/blog/curar-feridas-emocionais" className="hover:text-[#c8964e]">Como curar feridas emocionais</a></li>
          <li><a href="/pt/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Como reconstruir a autoestima</a></li>
          <li><a href="/pt/blog/curar-abandono-emocional" className="hover:text-[#c8964e]">Como curar o abandono emocional</a></li>
        </ul>

        </div>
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
    pt: "Como reconstruir a autoestima passo a passo | Drevaia",
    fr: "Reconstruire l’estime de soi pas à pas | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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
        <p className="mb-4">L’estime de soi ne se brise pas toujours en un seul jour.</p>

        <p className="mb-4">Parfois, elle s’use lentement entre critiques, rejet, abandon, comparaisons et des années passées à t’oublier. Un commentaire ici, une absence là, et un jour tu découvres que tu te parles avec une dureté que tu ne permettrais à personne d’autre.</p>

        <p className="mb-4">Mais ce qui a été blessé peut aussi se reconstruire. Pas d’un coup ni avec des phrases devant le miroir, mais avec de petites habitudes tenues dans la durée.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Qu’est-ce que l’estime de soi et pourquoi s’abîme-t-elle&nbsp;?</h2>

        <p className="mb-4">L’estime de soi est la valeur que tu t’accordes&nbsp;: comment tu te vois, combien tu te respectes et si tu sens que tu mérites soin et amour. Ce n’est pas se vanter ni se croire meilleur que quiconque&nbsp;; c’est pouvoir reconnaître ta valeur sans avoir à la prouver en permanence.</p>

        <p className="mb-4">Elle se forme surtout dans les premières étapes de la vie, à partir de la façon dont on nous a regardés et traités, et continue de se façonner ensuite&nbsp;: à l’école, dans les relations, au travail. Quand ces expériences ont été faites de critique, de comparaison, d’indifférence ou de rejet, la conclusion que beaucoup de personnes en tirent est&nbsp;: «&nbsp;le problème, c’est moi&nbsp;».</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes d’une estime de soi abîmée</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Tu as le sentiment de ne jamais être suffisant.</li>
          <li>Tu te compares constamment et tu en sors presque toujours perdant.</li>
          <li>Tu as du mal à poser des limites.</li>
          <li>Tu cherches une validation extérieure pour te sentir bien.</li>
          <li>Tu te parles durement&nbsp;: «&nbsp;quel idiot&nbsp;», «&nbsp;je ne suis bon à rien&nbsp;».</li>
          <li>Tu sabotes de bonnes opportunités ou tu les refuses avant que les autres ne le fassent.</li>
          <li>Tu as du mal à accepter les compliments.</li>
          <li>Tu t’excuses d’exister ou de prendre de la place.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quelque chose d’important&nbsp;: cela n’est pas né avec toi</h2>

        <p className="mb-4">La faible estime de soi n’est souvent pas née avec toi. Elle a été apprise dans des environnements qui n’ont pas su refléter ta valeur. Et ce qui s’apprend peut aussi se désapprendre.</p>

        <p className="mb-4">Cela ne veut pas dire que la responsabilité de la réparer est la tienne «&nbsp;par ta faute&nbsp;». Cela veut dire que tu as la capacité de changer l’histoire qu’on t’a racontée sur toi.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment commencer à la reconstruire</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Remets en question la voix intérieure qui t’humilie.</strong> Quand une phrase cruelle apparaît, demande-toi&nbsp;: à qui appartient cette voix&nbsp;? La dirais-je à quelqu’un que j’aime&nbsp;?</li>
          <li><strong>Parle-toi comme tu parlerais à quelqu’un que tu aimes.</strong> Tu n’as pas besoin de phrases à l’eau de rose&nbsp;; il suffit d’être juste et bienveillant.</li>
          <li><strong>Célèbre les petits progrès.</strong> Tu as tenu quelque chose, demandé de l’aide, dit non. Le reconnaître entraîne le cerveau à remarquer ce que tu fais bien.</li>
          <li><strong>Éloigne-toi des liens qui te détruisent.</strong> Ce n’est pas toujours possible tout de suite&nbsp;; commence par réduire l’exposition et chercher du soutien.</li>
          <li><strong>Fais de petites promesses et tiens-les.</strong> Chaque promesse tenue envers toi est une preuve de confiance en toi.</li>
          <li><strong>Rappelle-toi que ta valeur ne dépend pas de ta performance.</strong> Tu n’es pas ce que tu accomplis ni ce que tu produis.</li>
          <li><strong>Entoure-toi de personnes qui te traitent avec respect.</strong> L’estime de soi se reconstruit aussi dans des relations sûres.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exercice de deux semaines&nbsp;: le registre de ce que j’ai fait</h2>

        <p className="mb-4">Chaque soir, écris trois lignes&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Quelque chose que j’ai fait aujourd’hui et qui était bien, aussi petit soit-il.</li>
          <li>Quelque chose où je me suis traité avec bienveillance.</li>
          <li>Une limite que j’ai respectée ou un besoin que j’ai écouté.</li>
        </ul>

        <p className="mb-4">Au bout de deux semaines, relis le tout. Voir les faits par écrit pèse plus que n’importe quelle phrase d’encouragement.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Ce qui freine souvent le processus</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Attendre de te sentir digne pour commencer à agir.</strong> C’est généralement l’inverse&nbsp;: tu agis avec respect envers toi et la sensation vient ensuite.</li>
          <li><strong>Le perfectionnisme.</strong> Une mauvaise journée n’efface pas le progrès. Recommence sans te punir.</li>
          <li><strong>Te comparer à l’estime de soi des autres.</strong> Ce que les autres montrent n’est pas ce qu’ils ressentent.</li>
          <li><strong>Ne le faire que lorsque la douleur est très forte.</strong> La constance tranquille fonctionne mieux.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">À quoi ressemble la voix intérieure dure et comment lui répondre</h2>

        <p className="mb-4">L’estime de soi abîmée parle souvent en phrases absolues&nbsp;: «&nbsp;j’échoue toujours&nbsp;», «&nbsp;je ne fais jamais rien de bien&nbsp;», «&nbsp;je ne compte pour personne&nbsp;». Elles sont vécues comme des faits, mais ce sont des interprétations. Une façon de commencer à les séparer est de les traduire en quelque chose de plus exact&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Au lieu de «&nbsp;j’échoue toujours&nbsp;»&nbsp;: «&nbsp;cette fois, cela ne s’est pas passé comme prévu, et je peux voir ce que j’apprends&nbsp;».</li>
          <li>Au lieu de «&nbsp;je ne suis bon à rien&nbsp;»&nbsp;: «&nbsp;je ne maîtrise pas encore cela&nbsp;».</li>
          <li>Au lieu de «&nbsp;je suis un désastre&nbsp;»&nbsp;: «&nbsp;aujourd’hui, j’ai fait une erreur, et une erreur ne me définit pas&nbsp;».</li>
        </ul>

        <p className="mb-4">Il ne s’agit pas de te répéter des phrases positives auxquelles tu ne crois pas. Il s’agit d’être plus précis et moins cruel.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Estime de soi et limites&nbsp;: deux choses qui s’entraînent ensemble</h2>

        <p className="mb-4">Chaque fois que tu dis oui en voulant dire non, ton corps enregistre que tes besoins valent moins. Chaque fois que tu dis un «&nbsp;non&nbsp;» tranquille, il enregistre le contraire. C’est pourquoi poser des limites est l’une des pratiques qui aident le plus à reconstruire l’estime de soi, même si cela provoque de la culpabilité au début.</p>

        <p className="mb-4">Commence par des limites à faible risque&nbsp;: une invitation que tu ne veux pas accepter, une tâche qui ne te revient pas, une heure de repos que tu décides de protéger.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">À quoi s’attendre du processus</h2>

        <p className="mb-4">Il y aura de bons jours et des jours où la voix critique reviendra avec force. Cela n’efface pas ce qui a été gagné&nbsp;: cela fait partie du chemin. Avec le temps, on remarque souvent que cette voix met plus longtemps à apparaître et que tu te remets plus vite.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il est préférable de demander l’aide d’un professionnel</h2>

        <p className="mb-4">Une estime de soi abîmée peut être liée à des expériences difficiles, à l’anxiété ou à la dépression, et la thérapie est une aide très précieuse. Envisage de consulter si&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Tes pensées sur toi sont constamment cruelles ou désespérées.</li>
          <li>Tu as subi de la maltraitance, de l’humiliation ou de la violence.</li>
          <li>Tu te fais du mal ou tu y as pensé.</li>
          <li>L’autocritique affecte ton travail, tes relations ou ton repos.</li>
        </ul>

        <p className="mb-4">Si tu as pensé à te faire du mal, cherche de l’aide maintenant&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24) ou, en cas d’urgence, le 15 (SAMU) ou le 112&nbsp;; ailleurs, contacte le numéro d’urgence local ou une ligne d’écoute en santé mentale.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>Peut-on reconstruire l’estime de soi à l’âge adulte&nbsp;?</strong> Oui. C’est plus lent quand la blessure est ancienne, mais le cerveau continue d’apprendre de nouvelles expériences à tout âge.</p>

        <p className="mb-4"><strong>Combien de temps cela prend-il&nbsp;?</strong> Il n’y a pas de chiffre. Les petits changements se remarquent souvent en quelques semaines&nbsp;; les plus profonds, en mois ou en années.</p>

        <p className="mb-4"><strong>Les affirmations positives fonctionnent-elles&nbsp;?</strong> Elles peuvent aider certaines personnes si elles sont crédibles à tes yeux. Quand elles sonnent faux, il vaut souvent mieux s’appuyer sur des faits concrets&nbsp;: ce que tu as réellement fait.</p>

        <p className="mb-4"><strong>Est-ce la même chose que l’ego ou la vanité&nbsp;?</strong> Non. Une estime de soi saine n’a pas besoin de supériorité&nbsp;; elle repose sur le respect de soi et des autres.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Tu n’as pas besoin de devenir une autre personne pour mériter l’amour.</p>

        <p className="mb-4">Peut-être as-tu seulement besoin de cesser de te regarder avec des yeux qui n’étaient pas les tiens.</p>

        <p className="mb-4">Et de commencer à te voir avec vérité.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer en douceur, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/guerir-blessures-emotionnelles" className="hover:text-[#c8964e]">Comment guérir les blessures émotionnelles</a></li>
          <li><a href="/fr/blog/signes-attachement-anxieux" className="hover:text-[#c8964e]">Attachement anxieux&nbsp;: signes et comment commencer à le guérir</a></li>
          <li><a href="/fr/blog/guerir-abandon-emotionnel" className="hover:text-[#c8964e]">Guérir l’abandon émotionnel</a></li>
          <li><a href="/fr/blog/comment-se-reconnecter-a-soi" className="hover:text-[#c8964e]">Comment se reconnecter à soi</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">A autoestima nem sempre se quebra em um único dia.</p>

        <p className="mb-4">Às vezes ela se desgasta lentamente entre críticas, rejeição, abandono, comparações e anos esquecendo de você. Um comentário aqui, uma ausência ali, e um dia você descobre que fala consigo com uma dureza que não permitiria a mais ninguém.</p>

        <p className="mb-4">Mas o que foi ferido também pode ser reconstruído. Não de uma vez nem com frases diante do espelho, e sim com hábitos pequenos e constantes.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que é autoestima e por que ela se danifica?</h2>

        <p className="mb-4">A autoestima é a valorização que você faz de si: como você se vê, quanto se respeita e se sente que merece cuidado e amor. Não é se gabar nem se achar melhor do que ninguém; é poder reconhecer o seu valor sem precisar prová-lo o tempo todo.</p>

        <p className="mb-4">Forma-se sobretudo nas primeiras etapas da vida, a partir de como fomos olhados e tratados, e continua se moldando depois: na escola, nas relações, no trabalho. Quando essas experiências foram de crítica, comparação, indiferença ou rejeição, a conclusão que muitas pessoas tiram é: “o problema sou eu”.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais de autoestima danificada</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Você sente que nunca é suficiente.</li>
          <li>Compara-se constantemente e quase sempre sai perdendo.</li>
          <li>Tem dificuldade de impor limites.</li>
          <li>Busca validação externa para se sentir bem.</li>
          <li>Fala consigo com dureza: “que idiota”, “não sirvo para isso”.</li>
          <li>Sabota boas oportunidades ou as recusa antes que os outros o façam.</li>
          <li>Tem dificuldade de aceitar elogios.</li>
          <li>Pede desculpas por existir ou por ocupar espaço.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Algo importante: isso não nasceu com você</h2>

        <p className="mb-4">A baixa autoestima muitas vezes não nasceu com você. Foi aprendida em ambientes que não souberam refletir o seu valor. E o que se aprende também pode ser desaprendido.</p>

        <p className="mb-4">Isso não significa que a responsabilidade de repará-la seja sua “por culpa própria”. Significa que você tem capacidade de mudar a história que contaram sobre você.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como começar a reconstruí-la</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Questione a voz interna que humilha você.</strong> Quando aparecer uma frase cruel, pergunte: a quem pertence essa voz? Eu diria isso a alguém que amo?</li>
          <li><strong>Fale consigo como falaria com alguém querido.</strong> Você não precisa de frases cor-de-rosa; basta ser justo e gentil.</li>
          <li><strong>Celebre pequenos avanços.</strong> Você cumpriu algo, pediu ajuda, disse não. Reconhecer isso treina o cérebro a notar o que você faz bem.</li>
          <li><strong>Afaste-se de vínculos que destroem você.</strong> Nem sempre é possível de imediato; comece reduzindo a exposição e buscando apoio.</li>
          <li><strong>Faça pequenas promessas e cumpra-as.</strong> Cada promessa cumprida a si mesmo é uma prova de confiança em você.</li>
          <li><strong>Lembre-se de que o seu valor não depende do desempenho.</strong> Você não é o que conquista nem o que produz.</li>
          <li><strong>Cerque-se de pessoas que tratem você com respeito.</strong> A autoestima também se reconstrói em relações seguras.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exercício de duas semanas: o registro do que eu fiz</h2>

        <p className="mb-4">Toda noite, escreva três linhas:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Algo que fiz hoje e foi bom, por menor que seja.</li>
          <li>Algo em que me tratei com gentileza.</li>
          <li>Um limite que respeitei ou uma necessidade que escutei.</li>
        </ul>

        <p className="mb-4">Depois de duas semanas, leia tudo de novo. Ver os fatos por escrito pesa mais do que qualquer frase de incentivo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que costuma frear o processo</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Esperar se sentir digno para começar a agir.</strong> Normalmente é o contrário: você age com respeito por si e a sensação vem depois.</li>
          <li><strong>Perfeccionismo.</strong> Um dia ruim não apaga o avanço. Recomece sem se castigar.</li>
          <li><strong>Comparar-se com a autoestima alheia.</strong> O que os outros mostram não é o que sentem.</li>
          <li><strong>Fazer isso só quando a dor está muito forte.</strong> Funciona melhor a constância tranquila.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como soa a voz interna dura e como responder a ela</h2>

        <p className="mb-4">A autoestima danificada costuma falar em frases absolutas: “eu sempre falho”, “nunca faço nada direito”, “ninguém se importa comigo”. Parecem fatos, mas são interpretações. Uma forma de começar a separá-las é traduzi-las para algo mais exato:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Em vez de “eu sempre falho”: “desta vez não saiu como eu esperava, e posso ver o que aprender”.</li>
          <li>Em vez de “não sirvo para isso”: “ainda não domino isso”.</li>
          <li>Em vez de “sou um desastre”: “hoje cometi um erro, e um erro não me define”.</li>
        </ul>

        <p className="mb-4">Não se trata de repetir frases positivas em que você não acredita. Trata-se de ser mais preciso e menos cruel.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Autoestima e limites: duas coisas que se treinam juntas</h2>

        <p className="mb-4">Cada vez que você diz sim querendo dizer não, o seu corpo registra que as suas necessidades valem menos. Cada vez que você diz um “não” tranquilo, registra o contrário. Por isso, impor limites é uma das práticas que mais ajudam a reconstruir a autoestima, mesmo que no começo gere culpa.</p>

        <p className="mb-4">Comece com limites de baixo risco: um convite que você não quer aceitar, uma tarefa que não é sua, uma hora de descanso que você decide proteger.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que esperar do processo</h2>

        <p className="mb-4">Haverá dias bons e dias em que a voz crítica voltará com força. Isso não apaga o que foi avançado: faz parte do caminho. Com o tempo, costuma-se notar que essa voz demora mais a aparecer e que você se recupera mais cedo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando vale a pena buscar ajuda profissional</h2>

        <p className="mb-4">A autoestima danificada pode estar relacionada a experiências difíceis, ansiedade ou depressão, e a terapia é uma ajuda muito valiosa. Considere procurar um profissional se:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Seus pensamentos sobre você são constantemente cruéis ou desesperançados.</li>
          <li>Você viveu maus-tratos, humilhação ou violência.</li>
          <li>Você se machuca ou já pensou em fazê-lo.</li>
          <li>A autocrítica afeta o seu trabalho, as suas relações ou o seu descanso.</li>
        </ul>

        <p className="mb-4">Se você já pensou em se machucar, busque ajuda agora: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito) ou, em uma emergência, para o 192 (SAMU); em outros países, ligue para o número de emergência local ou para uma linha de saúde mental.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>É possível reconstruir a autoestima na vida adulta?</strong> Sim. É mais lento quando a ferida é antiga, mas o cérebro continua aprendendo com novas experiências em qualquer idade.</p>

        <p className="mb-4"><strong>Quanto tempo leva?</strong> Não há um número. As mudanças pequenas costumam ser notadas em semanas; as mais profundas, em meses ou anos.</p>

        <p className="mb-4"><strong>As afirmações positivas funcionam?</strong> Podem ajudar algumas pessoas se forem críveis para você. Quando soam falsas, costuma funcionar melhor se apoiar em fatos concretos: o que você de fato fez.</p>

        <p className="mb-4"><strong>É o mesmo que ego ou vaidade?</strong> Não. A autoestima saudável não precisa de superioridade; baseia-se no respeito por si mesmo e pelos outros.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Você não precisa se tornar outra pessoa para merecer amor.</p>

        <p className="mb-4">Talvez só precise deixar de se olhar com olhos que não eram seus.</p>

        <p className="mb-4">E começar a se ver com verdade.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar com calma, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/curar-feridas-emocionais" className="hover:text-[#c8964e]">Como curar feridas emocionais</a></li>
          <li><a href="/pt/blog/sinais-apego-ansioso" className="hover:text-[#c8964e]">Apego ansioso: sinais e como começar a curá-lo</a></li>
          <li><a href="/pt/blog/curar-abandono-emocional" className="hover:text-[#c8964e]">Como curar o abandono emocional</a></li>
          <li><a href="/pt/blog/como-se-reconectar-consigo" className="hover:text-[#c8964e]">Como se reconectar consigo</a></li>
        </ul>

        </div>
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
    pt: "Como curar o abandono emocional: guia | Drevaia",
    fr: "Guérir l’abandon émotionnel : guide | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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
        <p className="mb-4">L’abandon émotionnel n’arrive pas toujours quand quelqu’un s’en va.</p>

        <p className="mb-4">Parfois, il arrive quand quelqu’un reste… mais n’est jamais vraiment là avec toi. Et il arrive aussi quand tu as appris à t’abandonner toi-même pour que les autres ne te quittent pas.</p>

        <p className="mb-4">Si tu t’y reconnais, cet article n’a pas la prétention de te donner une formule magique. Il veut t’aider à mettre des mots sur ce que tu as vécu et à commencer à faire des pas plus sûrs.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Qu’est-ce que l’abandon émotionnel&nbsp;?</h2>

        <p className="mb-4">C’est l’expérience de ne pas avoir reçu de présence affective quand tu en avais besoin&nbsp;: que personne ne t’écoute, ne te valide ou ne réponde à ce que tu ressentais. Il peut se produire dans l’enfance, avec des figures de soin présentes mais qui n’accompagnaient pas, ou dans des relations adultes avec des liens froids, inconstants ou absents.</p>

        <p className="mb-4">Il n’a pas besoin d’un événement dramatique. Souvent, c’est une somme de petites absences&nbsp;: la conversation qui n’a jamais eu lieu, le «&nbsp;ce n’est pas si grave&nbsp;», le silence quand tu avais le plus besoin de mots.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes courants</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Une peur intense d’être quitté.</li>
          <li>Un besoin constant d’approbation.</li>
          <li>Tolérer des miettes d’affection et en être reconnaissant.</li>
          <li>De l’anxiété quand quelqu’un prend ses distances.</li>
          <li>Te sentir insuffisant et «&nbsp;trop&nbsp;» à la fois.</li>
          <li>T’abandonner pour faire plaisir&nbsp;: taire ce que tu ressens, toujours céder.</li>
          <li>Une difficulté à demander de l’aide ou à accepter qu’on prenne soin de toi.</li>
          <li>Choisir des liens où tu dois faire des efforts pour être vu.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment cela se vit de l’intérieur</h2>

        <p className="mb-4">Celui qui a grandi avec de l’abandon émotionnel apprend souvent deux choses&nbsp;: que ses besoins dérangent et que l’amour doit se mériter. À l’âge adulte, cela peut se manifester de deux façons opposées&nbsp;: s’accrocher aux gens par peur de les perdre, ou éviter la proximité pour ne dépendre de personne.</p>

        <p className="mb-4">Les deux sont des façons de se protéger. Aucune n’est un défaut de caractère.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment commencer à guérir</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Reconnais que cela a fait mal.</strong> Sans le minimiser ni le comparer à d’autres douleurs. Ce que tu as vécu compte.</li>
          <li><strong>Cesse de normaliser les liens froids.</strong> Demande-toi si ce que tu reçois est de la présence ou seulement une promesse.</li>
          <li><strong>Apprends à te donner ce que tu demandes aux autres.</strong> Attention, écoute, temps. Cela ne remplace pas les autres, mais t’évite de dépendre d’eux pour te sentir vu.</li>
          <li><strong>Pose des limites à l’amour inconstant.</strong> Tu peux aimer quelqu’un et, malgré tout, ne pas accepter qu’il apparaisse et disparaisse.</li>
          <li><strong>Renforce ta valeur intérieure.</strong> Tiens ce que tu te promets, respecte tes besoins, célèbre ce que tu fais.</li>
          <li><strong>Cherche des relations réciproques.</strong> La réciprocité se voit dans des actes durables, pas dans des discours.</li>
          <li><strong>Permets-toi d’être pris en charge.</strong> Au début, cela peut sembler étrange. Va petit à petit.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quelque chose de fondamental</h2>

        <p className="mb-4">Guérir de l’abandon émotionnel, ce n’est pas cesser d’aimer. C’est cesser de courir après un amour là où il n’y a jamais eu de vraie présence.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exercice&nbsp;: la lettre à la partie de toi qui a attendu</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li>Rappelle-toi une situation où tu as eu besoin de quelqu’un et où cette personne n’était pas là.</li>
          <li>Écris une lettre à toi-même à ce moment-là&nbsp;: ce que tu ressentais, ce dont tu avais besoin.</li>
          <li>Réponds comme le ferait une personne qui prend soin de toi&nbsp;: «&nbsp;Je te vois. Tu n’exagérais pas. Tu méritais de la présence.&nbsp;»</li>
          <li>Garde-la et relis-la quand cette sensation reviendra.</li>
        </ol>

        <p className="mb-4">Si c’est trop intense, arrête-toi et demande un accompagnement.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand la blessure s’active</h2>

        <p className="mb-4">Elle s’active souvent à cause de détails&nbsp;: un message sans réponse pendant des heures, un ton différent, un projet annulé. Soudain, le corps réagit comme s’il y avait une grande menace&nbsp;: le cœur s’accélère, l’esprit construit des scénarios et tu as envie d’écrire vingt messages ou de disparaître.</p>

        <p className="mb-4">Ce moment peut se travailler. Quelques idées&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Nomme ce qui se passe&nbsp;:</strong> «&nbsp;la peur d’être quitté s’est réveillée en moi&nbsp;».</li>
          <li><strong>Attends avant d’agir&nbsp;:</strong> vingt minutes de recul, une promenade, une respiration lente.</li>
          <li><strong>Distingue les faits des interprétations&nbsp;:</strong> que sais-je avec certitude et que suis-je en train de supposer&nbsp;?</li>
          <li><strong>Ensuite, si la relation est sûre, exprime ce dont tu as besoin</strong> avec une phrase simple&nbsp;: «&nbsp;je suis resté inquiet quand tu n’as pas répondu, peut-on en parler&nbsp;?&nbsp;».</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Demander ce dont tu as besoin, avec des phrases simples</h2>

        <p className="mb-4">Celui qui a appris que ses besoins dérangent demande souvent avec des détours, des excuses, ou ne demande pas du tout. S’entraîner à des phrases courtes et claires aide à ce que demander cesse d’être vécu comme une menace&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>«&nbsp;J’ai besoin que tu m’écoutes quelques minutes, pas que tu me donnes une solution.&nbsp;»</li>
          <li>«&nbsp;Cela m’aiderait de savoir si tu pourras venir, même si la réponse est non.&nbsp;»</li>
          <li>«&nbsp;Quand tu disparais sans prévenir, je m’inquiète. Je préférerais que tu me dises quelque chose.&nbsp;»</li>
        </ul>

        <p className="mb-4">Rien ne garantit que l’autre répondra comme tu l’espères, mais la réponse que tu reçois te donne une information précieuse sur ce lien.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">À quoi s’attendre du processus</h2>

        <p className="mb-4">Guérir de l’abandon émotionnel n’est pas linéaire. Il y aura des semaines où tu te sentiras solide et d’autres où une petite situation te ramènera la peur d’avant. Cela ne veut pas dire que tu as reculé&nbsp;: cela veut dire que la blessure reste sensible et que tu as maintenant plus d’outils pour la soigner.</p>

        <p className="mb-4">Quand il y a des histoires d’enfance en jeu, le faire avec un accompagnement thérapeutique est souvent plus sûr et plus supportable.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il est préférable de demander l’aide d’un professionnel</h2>

        <p className="mb-4">L’abandon émotionnel laisse des traces profondes, et la thérapie peut être décisive. Cherche du soutien si&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Les souvenirs ou les émotions te submergent.</li>
          <li>Tu répètes des relations qui te font du mal.</li>
          <li>Tu ressens une peur intense ou de la panique face à la distance des autres.</li>
          <li>Il y a une tristesse persistante, du désespoir ou de l’isolement.</li>
          <li>Tu as subi de la maltraitance, une négligence grave ou de la violence.</li>
        </ul>

        <p className="mb-4">Si tu as pensé à te faire du mal, cherche de l’aide maintenant&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24) ou, en cas d’urgence, le 15 (SAMU) ou le 112&nbsp;; ailleurs, contacte le numéro d’urgence local ou une ligne d’écoute en santé mentale.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>L’abandon émotionnel est-il la même chose que l’attachement anxieux&nbsp;?</strong> Non. L’abandon émotionnel est une expérience vécue&nbsp;; l’attachement anxieux est un schéma relationnel qui peut en découler, mais pas toujours.</p>

        <p className="mb-4"><strong>Puis-je en guérir si cela s’est produit dans l’enfance&nbsp;?</strong> Oui. Cela ne change pas ce qui s’est passé, mais tu peux changer la façon dont cela t’affecte aujourd’hui, surtout avec du soutien.</p>

        <p className="mb-4"><strong>Comment savoir si mon partenaire m’abandonne émotionnellement&nbsp;?</strong> Si tu te sens seul alors que tu es accompagné, si tes besoins sont fréquemment écartés et si les conversations importantes sont évitées, cela vaut la peine d’en parler. S’il n’y a pas de changement, ou s’il y a du mépris ou du contrôle, cherche du soutien.</p>

        <p className="mb-4"><strong>Guérir implique-t-il de pardonner&nbsp;?</strong> Pas nécessairement. Tu peux guérir sans te réconcilier ni justifier ce qui s’est passé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Tu n’étais pas difficile à aimer.</p>

        <p className="mb-4">Tu cherchais seulement de la chaleur dans des endroits froids.</p>

        <p className="mb-4">Et tu mérites d’apprendre la différence.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer en douceur, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/signes-attachement-anxieux" className="hover:text-[#c8964e]">Attachement anxieux&nbsp;: signes et comment commencer à le guérir</a></li>
          <li><a href="/fr/blog/comment-reconstruire-estime-de-soi" className="hover:text-[#c8964e]">Comment reconstruire l’estime de soi</a></li>
          <li><a href="/fr/blog/guerir-blessures-emotionnelles" className="hover:text-[#c8964e]">Comment guérir les blessures émotionnelles</a></li>
          <li><a href="/fr/blog/pourquoi-jattire-des-personnes-froides" className="hover:text-[#c8964e]">Pourquoi j’attire des personnes froides&nbsp;?</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">O abandono emocional nem sempre acontece quando alguém vai embora.</p>

        <p className="mb-4">Às vezes acontece quando alguém fica… mas nunca está realmente com você. E também acontece quando você aprendeu a se abandonar para que os outros não deixassem você.</p>

        <p className="mb-4">Se você se reconhece nisso, este artigo não pretende oferecer uma fórmula mágica. Pretende ajudar você a dar nome ao que viveu e a começar a dar passos mais seguros.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que é o abandono emocional?</h2>

        <p className="mb-4">É a experiência de não receber presença afetiva quando você precisava: que ninguém escutasse, validasse ou respondesse ao que você sentia. Pode acontecer na infância, com cuidadores que estavam ali mas não acompanhavam, ou em relações adultas com vínculos frios, inconsistentes ou ausentes.</p>

        <p className="mb-4">Não precisa de um fato dramático. Muitas vezes é a soma de pequenas ausências: a conversa que nunca aconteceu, o “não é para tanto”, o silêncio quando você mais precisava de palavras.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais comuns</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Medo intenso de ser deixado.</li>
          <li>Necessidade constante de aprovação.</li>
          <li>Tolerar migalhas afetivas e agradecer por elas.</li>
          <li>Ansiedade quando alguém se distancia.</li>
          <li>Sentir-se insuficiente e “demais” ao mesmo tempo.</li>
          <li>Abandonar-se para agradar: calar o que sente, ceder sempre.</li>
          <li>Dificuldade de pedir ajuda ou de aceitar cuidado.</li>
          <li>Escolher vínculos em que você precisa se esforçar para ser visto.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como se vive por dentro</h2>

        <p className="mb-4">Quem cresceu com abandono emocional costuma aprender duas coisas: que as suas necessidades incomodam e que o amor precisa ser conquistado. Na vida adulta, isso pode se mostrar de duas maneiras opostas: se agarrar às pessoas por medo de perdê-las, ou evitar a proximidade para não depender de ninguém.</p>

        <p className="mb-4">Ambas são formas de se proteger. Nenhuma é um defeito de caráter.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como começar a curar</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Reconheça que doeu.</strong> Sem minimizar nem comparar com outras dores. O que você viveu conta.</li>
          <li><strong>Pare de normalizar vínculos frios.</strong> Pergunte se o que você recebe é presença ou apenas promessa.</li>
          <li><strong>Aprenda a dar a si o que você pede lá fora.</strong> Atenção, escuta, tempo. Não substitui os outros, mas evita que você dependa deles para se sentir visto.</li>
          <li><strong>Imponha limites ao amor inconsistente.</strong> Você pode querer bem a alguém e, ainda assim, não aceitar que apareça e desapareça.</li>
          <li><strong>Fortaleça o seu valor interno.</strong> Cumpra o que promete a si, respeite as suas necessidades, celebre o que você faz.</li>
          <li><strong>Busque relações recíprocas.</strong> A reciprocidade se nota em fatos sustentados, não em discursos.</li>
          <li><strong>Permita que cuidem de você.</strong> No começo pode parecer estranho. Vá aos poucos.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Algo fundamental</h2>

        <p className="mb-4">Curar o abandono emocional não é deixar de amar. É deixar de perseguir amor onde nunca houve presença real.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exercício: a carta para a parte de você que esperou</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li>Lembre de uma situação em que você precisou de alguém e a pessoa não estava.</li>
          <li>Escreva uma carta para você naquele momento: o que sentia, do que precisava.</li>
          <li>Responda como faria uma pessoa que cuida de você: “Eu vejo você. Você não estava exagerando. Merecia presença.”</li>
          <li>Guarde-a e leia de novo quando essa sensação voltar.</li>
        </ol>

        <p className="mb-4">Se for intenso demais, pare e peça acompanhamento.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando a ferida é ativada</h2>

        <p className="mb-4">Costuma ser ativada por detalhes: uma mensagem sem resposta por horas, um tom diferente, um plano cancelado. De repente o corpo reage como se houvesse uma grande ameaça: o coração acelera, a mente monta cenários e dá vontade de escrever vinte mensagens ou de desaparecer.</p>

        <p className="mb-4">Esse momento pode ser trabalhado. Algumas ideias:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Nomeie o que está acontecendo:</strong> “ativou-se em mim o medo de ser deixado”.</li>
          <li><strong>Espere antes de agir:</strong> vinte minutos de espaço, uma caminhada, respiração lenta.</li>
          <li><strong>Distinga fatos de interpretações:</strong> o que eu sei com certeza e o que estou supondo?</li>
          <li><strong>Depois, se a relação for segura, expresse o que você precisa</strong> com uma frase simples: “fiquei inquieto quando você não respondeu, podemos conversar sobre isso?”.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Pedir o que você precisa, com frases simples</h2>

        <p className="mb-4">Quem aprendeu que as suas necessidades incomodam costuma pedir com rodeios, com desculpas ou simplesmente não pedir. Praticar frases curtas e claras ajuda a fazer com que pedir deixe de ser sentido como uma ameaça:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>“Preciso que você me escute por alguns minutos, não que me dê uma solução.”</li>
          <li>“Me ajudaria saber se você vai poder vir, mesmo que a resposta seja não.”</li>
          <li>“Quando você some sem avisar, fico inquieto. Preferiria que me dissesse alguma coisa.”</li>
        </ul>

        <p className="mb-4">Não há garantia de que a outra pessoa responderá como você espera, mas a resposta que você receber dá informação valiosa sobre esse vínculo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que esperar do processo</h2>

        <p className="mb-4">Curar o abandono emocional não é linear. Haverá semanas em que você se sentirá firme e outras em que uma situação pequena trará de volta o medo de antes. Isso não significa que você retrocedeu: significa que a ferida continua sensível e que agora você tem mais ferramentas para cuidar dela.</p>

        <p className="mb-4">Quando há histórias de infância no meio, fazer isso com acompanhamento terapêutico costuma ser mais seguro e mais leve.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando vale a pena buscar ajuda profissional</h2>

        <p className="mb-4">O abandono emocional deixa marcas profundas, e a terapia pode ser decisiva. Busque apoio se:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>As lembranças ou as emoções sobrecarregam você.</li>
          <li>Você repete relações que machucam.</li>
          <li>Sente medo intenso ou pânico diante da distância dos outros.</li>
          <li>Há tristeza persistente, desesperança ou isolamento.</li>
          <li>Você viveu maus-tratos, negligência grave ou violência.</li>
        </ul>

        <p className="mb-4">Se você já pensou em se machucar, busque ajuda agora: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito) ou, em uma emergência, para o 192 (SAMU); em outros países, ligue para o número de emergência local ou para uma linha de saúde mental.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>O abandono emocional é o mesmo que apego ansioso?</strong> Não. O abandono emocional é uma experiência vivida; o apego ansioso é um padrão de relação que pode surgir dela, embora nem sempre.</p>

        <p className="mb-4"><strong>Posso curar isso se aconteceu na infância?</strong> Sim. Não muda o que aconteceu, mas você pode mudar como isso afeta você hoje, sobretudo com apoio.</p>

        <p className="mb-4"><strong>Como sei se o meu parceiro me abandona emocionalmente?</strong> Se você se sente sozinho estando acompanhado, as suas necessidades são descartadas com frequência e as conversas importantes são evitadas, vale a pena falar sobre isso. Se não houver mudança, ou se houver desprezo ou controle, busque apoio.</p>

        <p className="mb-4"><strong>Curar implica perdoar?</strong> Não necessariamente. Você pode curar sem se reconciliar nem justificar o que aconteceu.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Você não era difícil de amar.</p>

        <p className="mb-4">Só procurou calor em lugares frios.</p>

        <p className="mb-4">E merece aprender a diferença.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar com calma, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/sinais-apego-ansioso" className="hover:text-[#c8964e]">Apego ansioso: sinais e como começar a curá-lo</a></li>
          <li><a href="/pt/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Como reconstruir a autoestima</a></li>
          <li><a href="/pt/blog/curar-feridas-emocionais" className="hover:text-[#c8964e]">Como curar feridas emocionais</a></li>
          <li><a href="/pt/blog/por-que-atraio-pessoas-frias" className="hover:text-[#c8964e]">Por que atraio pessoas frias?</a></li>
        </ul>

        </div>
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
    pt: "Por que atraio pessoas frias? Quebre o padrão | Drevaia",
    fr: "Pourquoi j’attire des personnes froides ? Briser le schéma | Drevaia",
  },

  translated: { en: true, pt: true, fr: true },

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
        <p className="mb-4">Tu n’attires pas toujours des personnes froides.</p>

        <p className="mb-4">Parfois, tu reconnais comme familier ce qui t’a un jour fait mal. Et le système nerveux confond souvent l’intensité, la distance ou l’incertitude avec l’amour.</p>

        <p className="mb-4">Si tu te demandes pourquoi tu te retrouves sans cesse avec des personnes qui donnent peu, tardent à répondre ou disparaissent quand tu as le plus besoin d’elles, cette lecture est pour toi. Non pas pour te culpabiliser&nbsp;: pour t’aider à voir le schéma et à choisir autrement.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Attires-tu des personnes froides ou les choisis-tu sans t’en rendre compte&nbsp;?</h2>

        <p className="mb-4">Ce n’est ni de la magie ni de la malchance. Ce que font les autres n’est pas non plus ta faute. Mais il existe quelque chose que l’on peut observer&nbsp;: nous sommes souvent attirés par ce qui nous est familier, même si cela nous fait du mal.</p>

        <p className="mb-4">Si tu as grandi en gagnant l’affection par l’effort, ou en la recevant par moments, une relation où tu dois courir après l’autre peut te sembler de la «&nbsp;chimie&nbsp;». Et une personne disponible et constante peut te sembler ennuyeuse. Non pas parce qu’elle l’est, mais parce que ton corps ne la reconnaît pas encore comme de l’amour.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Raisons courantes pour lesquelles tu répètes ce schéma</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Tu as normalisé l’affection inconstante.</strong> Si la tendresse arrivait parfois oui, parfois non, tu as appris à attendre et à te contenter.</li>
          <li><strong>Tu confonds courir après et aimer.</strong> L’anxiété d’attendre une réponse est vécue comme intense, et l’intensité est confondue avec la passion.</li>
          <li><strong>Tu sens que tu dois mériter l’affection.</strong> Alors tu fais plus d’efforts avec celui qui donne le moins.</li>
          <li><strong>La disponibilité émotionnelle te semble ennuyeuse.</strong> Le calme paraît étrange quand tu étais habitué à l’alerte.</li>
          <li><strong>Ton estime de soi tolère moins que ce que tu mérites.</strong> Tu acceptes des miettes parce que tu crois que c’est tout ce qu’il y a.</li>
          <li><strong>Tu cherches à réparer d’anciennes blessures dans de nouvelles relations.</strong> Tu attends que quelqu’un qui n’a pas pu te donner ce dont tu avais besoin le fasse maintenant.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Signes qu’une relation est émotionnellement froide</h2>

        <p className="mb-4">Il ne s’agit pas d’étiqueter ni de diagnostiquer quelqu’un&nbsp;; il s’agit de regarder des comportements&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Une inconstance permanente&nbsp;: un jour proche, le lendemain absent.</li>
          <li>Il ou elle évite les conversations profondes ou change de sujet.</li>
          <li>Il ou elle donne des miettes d’affection et attend que tu les remercies.</li>
          <li>Il ou elle n’apparaît que lorsque cela l’arrange.</li>
          <li>Il ou elle te fait douter de l’évidence («&nbsp;tu exagères&nbsp;»).</li>
          <li>Tes besoins sont toujours «&nbsp;trop&nbsp;».</li>
          <li>Après avoir parlé avec cette personne, tu te retrouves avec plus de doutes qu’avant.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Froid n’est pas la même chose que nuisible</h2>

        <p className="mb-4">Il y a des personnes distantes parce qu’elles ont appris à se protéger, et des relations dont on peut parler et qui peuvent s’améliorer. Mais s’il y a du mépris, de l’humiliation, du contrôle, des mensonges répétés ou des punitions par le silence, ce n’est plus seulement de la froideur&nbsp;: c’est une dynamique qui peut te nuire, et il vaut mieux chercher le soutien d’un professionnel ou de personnes de confiance.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Comment briser le schéma</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Travaille ta valeur personnelle.</strong> Plus tu as clairement en tête ce que tu mérites, moins il y a de place pour ce qui te diminue.</li>
          <li><strong>Apprends à tolérer le calme, pas seulement l’intensité.</strong> Si quelqu’un est constant et que cela t’inquiète, essaie de rester avec l’inquiétude au lieu de la fuir.</li>
          <li><strong>Observe les faits, pas les promesses.</strong> Pendant trois mois, regarde ce que la personne fait, pas ce qu’elle dit qu’elle va faire.</li>
          <li><strong>Retire-toi de l’ambigu.</strong> Si chaque semaine tu te demandes «&nbsp;qu’est-ce qu’on est&nbsp;?&nbsp;», tu as déjà une partie de la réponse.</li>
          <li><strong>Choisis la réciprocité.</strong> Cherche quelqu’un qui donne autant qu’il reçoit, sans que tu aies à tout demander.</li>
          <li><strong>Guéris les blessures d’abandon antérieures.</strong> Tant que tu ne le feras pas, tu auras tendance à répéter des histoires semblables.</li>
          <li><strong>Donne-toi du temps entre deux relations.</strong> Apprendre à être avec toi évite de chercher quelqu’un uniquement pour combler un vide.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exercice avant de commencer ou de poursuivre un lien</h2>

        <p className="mb-4">Réponds par écrit&nbsp;:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Comment est-ce que je me sens après avoir été avec cette personne&nbsp;: plus serein ou plus inquiet&nbsp;?</li>
          <li>Ses actes correspondent-ils à ses paroles&nbsp;?</li>
          <li>Est-ce que je fais plus d’efforts que l’autre&nbsp;?</li>
          <li>Puis-je exprimer un besoin sans peur&nbsp;?</li>
          <li>Si une amie ou un ami me racontait cette relation, que lui dirais-je&nbsp;?</li>
        </ul>

        <p className="mb-4">Il n’y a pas de bonne réponse&nbsp;; cela sert à regarder avec honnêteté.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Un exemple de ce à quoi ressemble le schéma</h2>

        <p className="mb-4">Imagine que tu rencontres quelqu’un qui, au début, écrit beaucoup et, soudain, met des jours à répondre. Quand il ou elle réapparaît, c’est chaleureux, et tu ressens un grand soulagement. Ce soulagement ressemble à de l’amour, mais c’est en réalité le répit de l’anxiété que cette même situation a produite. Avec le temps, la relation s’organise autour d’attendre, d’interpréter et d’attendre à nouveau.</p>

        <p className="mb-4">Remarquer la différence entre soulagement et bien-être est l’un des indices les plus utiles&nbsp;: le bien-être est stable, tandis que le soulagement arrive après une tension.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Ce qui change quand tu choisis autrement</h2>

        <p className="mb-4">Au début, une personne constante peut te sembler «&nbsp;sans étincelle&nbsp;». Cet ennui est souvent le système nerveux qui regrette l’alerte. Si tu restes assez longtemps, il est possible que le calme cesse d’être ennuyeux et commence à être ressenti comme sûr. Donne à cette transition quelques semaines avant de décider s’il y a de la chimie ou seulement de l’habitude.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Des questions à te poser si tu es déjà dans une relation comme celle-ci</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Quelle partie de moi reste à attendre et quelle partie est déjà fatiguée&nbsp;?</li>
          <li>Que dirais-je à un ami qui serait à ma place&nbsp;?</li>
          <li>Puis-je en parler avec l’autre personne sans qu’elle me fasse sentir exagéré&nbsp;?</li>
          <li>De quoi ai-je besoin pour décider calmement, sans urgence&nbsp;?</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quand il est préférable de demander l’aide d’un professionnel</h2>

        <p className="mb-4">Si tu remarques que tu répètes des relations qui te font du mal, ou que l’anxiété dans tes liens te submerge, la thérapie peut t’aider à comprendre le schéma et à construire des relations plus sûres. C’est aussi le cas si tu vis ou as vécu de l’humiliation, du contrôle, de la violence ou de la peur dans une relation.</p>

        <p className="mb-4">Si tu es en danger, appelle maintenant le numéro d’urgence de ton pays (en France, le 17 pour la police ou le 112&nbsp;; le 3919 est la ligne nationale d’écoute pour les femmes victimes de violences). Si tu as pensé à te faire du mal, cherche une aide immédiate&nbsp;: en France, appelle le 3114 (numéro national de prévention du suicide, gratuit, 24 h/24)&nbsp;; ailleurs, contacte une ligne d’écoute en santé mentale.</p>

        <p className="mb-4">Cet article est informatif et ne remplace pas la prise en charge par un professionnel de santé.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Questions fréquentes</h2>

        <p className="mb-4"><strong>Pourquoi suis-je attiré par des personnes qui ne s’engagent pas&nbsp;?</strong> Souvent parce que l’incertain reproduit une dynamique connue et que l’anxiété est confondue avec l’attirance.</p>

        <p className="mb-4"><strong>Est-ce ma faute si j’attire ce type de personnes&nbsp;?</strong> Non. Ce que font les autres n’est pas ta responsabilité. Mais tu peux revoir quel type de liens tu choisis et ce que tu tolères.</p>

        <p className="mb-4"><strong>Peut-on cesser de répéter le schéma&nbsp;?</strong> Oui, avec de la conscience, des limites et, souvent, un accompagnement thérapeutique. C’est généralement un processus progressif.</p>

        <p className="mb-4"><strong>Comment reconnaître quelqu’un d’émotionnellement disponible&nbsp;?</strong> Cette personne est constante, communique clairement, respecte tes limites et ses actes correspondent à ses paroles, même quand c’est inconfortable.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Conclusion Drevaia</h2>

        <p className="mb-4">Tu n’attires pas des personnes froides parce que tu vaux peu.</p>

        <p className="mb-4">Peut-être as-tu seulement appris à appeler amour ce qui faisait mal.</p>

        <p className="mb-4">Et aujourd’hui, tu peux apprendre quelque chose de nouveau.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Prochaine étape</h2>

        <p className="mb-4">Si tu veux commencer en douceur, télécharge l’ebook gratuit de Drevaia&nbsp;: <a href="/fr/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Recevoir le livre gratuit</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Cela peut aussi te parler</p>

        <ul className="space-y-1">
          <li><a href="/fr/blog/signes-attachement-anxieux" className="hover:text-[#c8964e]">Attachement anxieux&nbsp;: signes et comment commencer à le guérir</a></li>
          <li><a href="/fr/blog/guerir-abandon-emotionnel" className="hover:text-[#c8964e]">Guérir l’abandon émotionnel</a></li>
          <li><a href="/fr/blog/comment-reconstruire-estime-de-soi" className="hover:text-[#c8964e]">Comment reconstruire l’estime de soi</a></li>
          <li><a href="/fr/blog/guerir-blessures-emotionnelles" className="hover:text-[#c8964e]">Comment guérir les blessures émotionnelles</a></li>
        </ul>

        </div>
      </>
    ),

    pt: (
      <>
        <p className="mb-4">Nem sempre você atrai pessoas frias.</p>

        <p className="mb-4">Às vezes você reconhece como familiar aquilo que um dia machucou. E o sistema nervoso costuma confundir intensidade, distância ou incerteza com amor.</p>

        <p className="mb-4">Se você se pergunta por que acaba, vez após vez, com pessoas que dão pouco, demoram a responder ou desaparecem quando você mais precisa delas, esta leitura é para você. Não para culpá-lo: para ajudar a ver o padrão e a escolher diferente.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Você atrai pessoas frias ou as escolhe sem perceber?</h2>

        <p className="mb-4">Não é mágica nem má sorte. Também não é culpa sua o que os outros fazem. Mas existe algo que se pode observar: costumamos nos sentir atraídos pelo que nos é familiar, mesmo quando nos faz mal.</p>

        <p className="mb-4">Se você cresceu conquistando afeto com esforço, ou recebendo-o aos poucos, uma relação em que você precisa correr atrás do outro pode parecer “química”. E uma pessoa disponível e constante pode parecer entediante. Não porque seja, mas porque o seu corpo ainda não a reconhece como amor.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Razões comuns pelas quais você repete esse padrão</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Você normalizou o afeto inconsistente.</strong> Se o carinho chegava às vezes sim, às vezes não, você aprendeu a esperar e a se contentar.</li>
          <li><strong>Você confunde correr atrás com amar.</strong> A ansiedade de esperar uma resposta é sentida como intensa, e a intensidade é confundida com paixão.</li>
          <li><strong>Você sente que precisa merecer o carinho.</strong> Então se esforça mais com quem dá menos.</li>
          <li><strong>A disponibilidade emocional parece entediante.</strong> A calma soa estranha quando você estava acostumado ao alerta.</li>
          <li><strong>A sua autoestima tolera menos do que você merece.</strong> Você aceita migalhas porque acredita que é o que há.</li>
          <li><strong>Você busca reparar feridas antigas em relações novas.</strong> Espera que alguém que não pôde dar o que você precisava o faça agora.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sinais de que uma relação é emocionalmente fria</h2>

        <p className="mb-4">Não se trata de rotular nem de diagnosticar ninguém; trata-se de olhar para condutas:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Inconsistência constante: um dia perto, no seguinte ausente.</li>
          <li>Evita conversas profundas ou muda de assunto.</li>
          <li>Dá migalhas afetivas e espera que você as agradeça.</li>
          <li>Só aparece quando lhe convém.</li>
          <li>Faz você duvidar do óbvio (“você está exagerando”).</li>
          <li>As suas necessidades são sempre “demais”.</li>
          <li>Depois de conversar com essa pessoa, você fica com mais dúvidas do que antes.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Frio não é o mesmo que prejudicial</h2>

        <p className="mb-4">Há pessoas distantes porque aprenderam a se proteger, e relações que podem ser conversadas e melhoradas. Mas, se há desprezo, humilhação, controle, mentiras repetidas ou castigo por meio do silêncio, já não é só frieza: é uma dinâmica que pode prejudicar você, e convém buscar apoio profissional ou de pessoas de confiança.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Como quebrar o padrão</h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-300">
          <li><strong>Trabalhe o seu valor pessoal.</strong> Quanto mais claro você tiver o que merece, menos espaço há para o que diminui você.</li>
          <li><strong>Aprenda a tolerar a calma, não só a intensidade.</strong> Se alguém é constante e isso inquieta você, tente ficar com a inquietação em vez de fugir dela.</li>
          <li><strong>Observe fatos, não promessas.</strong> Durante três meses, preste atenção no que a pessoa faz, não no que diz que vai fazer.</li>
          <li><strong>Afaste-se do ambíguo.</strong> Se toda semana você se pergunta “o que somos?”, você já tem parte da resposta.</li>
          <li><strong>Escolha reciprocidade.</strong> Busque quem dê tanto quanto recebe, sem que você precise pedir tudo.</li>
          <li><strong>Cure feridas de abandono anteriores.</strong> Enquanto não fizer isso, tenderá a repetir histórias parecidas.</li>
          <li><strong>Dê-se tempo entre uma relação e outra.</strong> Aprender a estar consigo evita buscar alguém só para preencher um vazio.</li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exercício antes de iniciar ou continuar um vínculo</h2>

        <p className="mb-4">Responda por escrito:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Como me sinto depois de estar com essa pessoa: mais tranquilo ou mais inquieto?</li>
          <li>Os atos dela coincidem com as palavras?</li>
          <li>Estou me esforçando mais do que o outro se esforça?</li>
          <li>Consigo expressar uma necessidade sem medo?</li>
          <li>Se um amigo me contasse essa relação, o que eu diria a ele?</li>
        </ul>

        <p className="mb-4">Não há resposta certa; serve para olhar com honestidade.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Um exemplo de como o padrão aparece</h2>

        <p className="mb-4">Imagine que você conhece alguém que, no começo, escreve muito e de repente demora dias para responder. Quando reaparece, é caloroso, e você sente um grande alívio. Esse alívio se parece com amor, mas na verdade é o descanso da ansiedade que essa mesma situação produziu. Com o tempo, a relação se organiza em torno de esperar, interpretar e voltar a esperar.</p>

        <p className="mb-4">Notar a diferença entre alívio e bem-estar é uma das pistas mais úteis: o bem-estar é estável, enquanto o alívio chega depois de uma tensão.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">O que muda quando você escolhe diferente</h2>

        <p className="mb-4">No começo, uma pessoa constante pode parecer “sem faísca”. Esse tédio muitas vezes é o sistema nervoso sentindo falta do alerta. Se você ficar tempo suficiente, é possível que a calma deixe de ser entediante e comece a ser sentida como segura. Dê a essa transição algumas semanas antes de decidir se há química ou só costume.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas para se fazer se você já está em uma relação assim</h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Que parte de mim fica esperando e que parte já se cansou?</li>
          <li>O que eu diria a um amigo que estivesse no meu lugar?</li>
          <li>Posso falar sobre isso com a outra pessoa sem que ela me faça sentir exagerado?</li>
          <li>Do que preciso para decidir com calma, sem urgência?</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Quando vale a pena buscar ajuda profissional</h2>

        <p className="mb-4">Se você percebe que repete relações que machucam, ou que a ansiedade nos seus vínculos sobrecarrega você, a terapia pode ajudar a entender o padrão e a construir relações mais seguras. Também se você vive ou viveu humilhação, controle, violência ou medo em uma relação.</p>

        <p className="mb-4">Se você está em perigo, ligue agora para o número de emergência do seu país (no Brasil, 190 para a polícia ou 192 para o SAMU; e a Central de Atendimento à Mulher, 180, atende denúncias de violência contra a mulher). Se você já pensou em se machucar, busque ajuda imediata: no Brasil, ligue para o CVV pelo 188 (24 horas, gratuito); em outros países, procure uma linha de saúde mental.</p>

        <p className="mb-4">Este artigo é informativo e não substitui o atendimento de um profissional de saúde.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Perguntas frequentes</h2>

        <p className="mb-4"><strong>Por que me atraem pessoas que não se comprometem?</strong> Muitas vezes porque o incerto reproduz uma dinâmica conhecida e a ansiedade é confundida com atração.</p>

        <p className="mb-4"><strong>É culpa minha atrair esse tipo de pessoa?</strong> Não. O que os outros fazem não é responsabilidade sua. Mas você pode revisar que tipo de vínculos escolhe e o que tolera.</p>

        <p className="mb-4"><strong>É possível deixar de repetir o padrão?</strong> Sim, com consciência, limites e, muitas vezes, acompanhamento terapêutico. Costuma ser um processo gradual.</p>

        <p className="mb-4"><strong>Como reconheço alguém emocionalmente disponível?</strong> É consistente, comunica com clareza, respeita os seus limites e os seus atos coincidem com as suas palavras, mesmo quando é incômodo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Encerramento Drevaia</h2>

        <p className="mb-4">Você não atrai pessoas frias porque vale pouco.</p>

        <p className="mb-4">Talvez tenha apenas aprendido a chamar de amor o que doía.</p>

        <p className="mb-4">E hoje você pode aprender algo novo.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Próximo passo</h2>

        <p className="mb-4">Se quiser começar com calma, baixe o ebook gratuito da Drevaia: <a href="/pt/empieza" className="underline decoration-[#c8964e]/60 hover:text-[#c8964e]">Receber o livro gratuito</a>.</p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">

          <p className="mb-2 text-sm uppercase tracking-wide">Também pode ressoar com você</p>

        <ul className="space-y-1">
          <li><a href="/pt/blog/sinais-apego-ansioso" className="hover:text-[#c8964e]">Apego ansioso: sinais e como começar a curá-lo</a></li>
          <li><a href="/pt/blog/curar-abandono-emocional" className="hover:text-[#c8964e]">Como curar o abandono emocional</a></li>
          <li><a href="/pt/blog/como-reconstruir-autoestima" className="hover:text-[#c8964e]">Como reconstruir a autoestima</a></li>
          <li><a href="/pt/blog/curar-feridas-emocionais" className="hover:text-[#c8964e]">Como curar feridas emocionais</a></li>
        </ul>

        </div>
      </>
    ),
  },
},
];