import type { ReactNode } from "react";

type Lang = "es" | "en" | "fr" | "pt";

type Post = {
  slug: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  seoTitle?: Partial<Record<Lang, string>>;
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
    en: "Understand emotional emptiness and how to reconnect with yourself.",
    fr: "Comprendre le vide émotionnel et se reconnecter à soi.",
    pt: "Entenda o vazio emocional e reconecte-se consigo.",
  },

  seoTitle: {
    es: "¿Por qué me siento vacío? Causas y cómo salir | Drevaia",
  },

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
        <p className="mb-4">
          Sometimes nothing is missing outside… yet you feel empty inside.
        </p>

        <p className="mb-4">
          Emotional emptiness often means disconnection from yourself.
        </p>

        <p className="mb-4">
          You learned how to function, but not how to feel.
        </p>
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
    es: "Descubre cómo dejar de vivir en automático y volver a sentir tu vida.",
    en: "Learn how to stop living on autopilot.",
    fr: "Sortir du mode automatique.",
    pt: "Sair do automático.",
  },

  content: {
    es: (
      <>
        <p className="mb-4">
          Vivir en automático es avanzar sin presencia.
        </p>

        <p className="mb-4">
          Haces lo necesario, cumples, respondes… pero algo dentro se apagó.
        </p>

        <p className="mb-4">
          No siempre estás triste. A veces solo estás desconectado.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Señales comunes
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Los días pasan rápido.</li>
          <li>Todo parece rutina.</li>
          <li>Cuesta disfrutar.</li>
          <li>Te distraes para no sentir.</li>
          <li>Sientes vacío interno.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cómo empezar a salir
        </h2>

        <p className="mb-4">
          Haz pausas. Respira. Pregúntate cómo estás realmente.
        </p>

        <p className="mb-4">
          Volver a sentir comienza con detenerte.
        </p>
      </>
    ),

    en: (<p>Coming soon...</p>),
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
    en: "Learn how to heal emotional wounds.",
    fr: "Guérir les blessures émotionnelles.",
    pt: "Curar feridas emocionais.",
  },

  seoTitle: {
    es: "Cómo sanar heridas emocionales: guía en 7 pasos | Drevaia",
  },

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
          <li><strong>Escucha lo que sientes, sin juicio.</strong> Escucharte sin juicio cambia todo. Si aparece tristeza, rabia o vergüenza, no las corrijas: noméalas. “Siento rabia, y tiene sentido que la sienta”.</li>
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
          <li>Guárdala o desházla con cuidado. Lo importante ya ocurrió: lo dijiste.</li>
        </ol>

        <p className="mb-4">Si algo es demasiado intenso, deténte. No tienes que terminar en una sola sesión.</p>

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

    en: (<p>Healing starts when you stop living from old pain.</p>),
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
    es: "Descubre por qué te sientes perdido y cómo volver a encontrarte.",
    en: "Understand why you feel lost and how to reconnect.",
    fr: "Comprendre pourquoi tu te sens perdu.",
    pt: "Entenda por que você se sente perdido.",
  },

  content: {
    es: (
      <>
        <p className="mb-4">
          Sentirse perdido no siempre significa no saber qué hacer.
        </p>

        <p className="mb-4">
          A veces significa haber avanzado tanto hacia afuera… que dejaste de escucharte por dentro.
        </p>

        <p className="mb-4">
          Sigues funcionando, pero ya no sabes hacia dónde vas ni por qué.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Razones comunes por las que te sientes perdido
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Viviste mucho tiempo complaciendo a otros.</li>
          <li>Seguiste caminos que no eran tuyos.</li>
          <li>Ignoraste lo que sentías.</li>
          <li>Perdiste conexión contigo.</li>
          <li>Cambiaste por sobrevivir.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Señales frecuentes
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>No sabes qué quieres realmente.</li>
          <li>Todo parece confuso.</li>
          <li>Comparas tu vida con la de otros.</li>
          <li>Sientes vacío aunque avances.</li>
          <li>Te cuesta tomar decisiones.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cómo empezar a encontrarte
        </h2>

        <p className="mb-4">
          No necesitas tener toda la respuesta hoy.
        </p>

        <p className="mb-4">
          Empieza con preguntas pequeñas:
        </p>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>¿Qué ya no quiero seguir cargando?</li>
          <li>¿Qué deseo de verdad?</li>
          <li>¿Dónde me traiciono?</li>
          <li>¿Qué me haría sentir más vivo?</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cierre Drevaia
        </h2>

        <p className="mb-4">
          Tal vez no estás perdido.
        </p>

        <p className="mb-4">
          Tal vez estás dejando atrás una versión que ya no eres.
        </p>

        <p className="mb-4">
          Y eso también es avanzar.
        </p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">
          <ul className="space-y-1">
            <li><a href="/es/blog/por-que-me-siento-vacio">Vacío emocional</a></li>
            <li><a href="/es/blog/vivir-en-automatico">Vivir en automático</a></li>
            <li><a href="/es/blog/como-reconectar-contigo-mismo">Reconectar contigo</a></li>
          </ul>
        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Feeling lost often means being disconnected from yourself.</p>
        <p className="mb-4">You may have followed paths that were never yours.</p>
        <p className="mb-4">Reconnection starts with honesty.</p>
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
    es: "Guía para volver a ti, recuperar claridad y reconectar con tu esencia.",
    en: "Reconnect with yourself and regain clarity.",
    fr: "Se reconnecter à soi.",
    pt: "Reconecte-se consigo.",
  },

  content: {
    es: (
      <>
        <p className="mb-4">
          A veces no estás roto. Solo estás lejos de ti.
        </p>

        <p className="mb-4">
          Entre responsabilidades, ruido y supervivencia, muchas personas se abandonan sin notarlo.
        </p>

        <p className="mb-4">
          Reconectar contigo no es volverte otra persona. Es regresar.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cómo empezar
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Haz pausas diarias.</li>
          <li>Escucha lo que sientes.</li>
          <li>Reduce ruido externo.</li>
          <li>Haz algo que te nutra.</li>
          <li>Di la verdad interna.</li>
        </ul>

        <p className="mb-4">
          Volver a ti puede cambiar toda tu vida.
        </p>
      </>
    ),

    en: (<p>Reconnecting with yourself is coming home.</p>),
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
    en: "Learn the signs of anxious attachment.",
    fr: "Découvrez les signes de l’attachement anxieux.",
    pt: "Descubra os sinais do apego ansioso.",
  },

  seoTitle: {
    es: "Apego ansioso: señales, causas y cómo sanarlo | Drevaia",
  },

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
        <p className="mb-4">Anxious attachment often means loving through fear.</p>
        <p className="mb-4">Healing begins with inner safety.</p>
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
    es: "Guía profunda para reconstruir la autoestima, sanar la autocrítica y volver a valorarte.",
    en: "Learn how to rebuild self-esteem and self-worth.",
    fr: "Reconstruire l’estime de soi et retrouver sa valeur.",
    pt: "Reconstruir a autoestima e recuperar seu valor.",
  },

  content: {
    es: (
      <>
        <p className="mb-4">
          La autoestima no siempre se rompe en un solo día.
        </p>

        <p className="mb-4">
          A veces se desgasta lentamente entre críticas, rechazo, abandono,
          comparaciones y años olvidándote de ti.
        </p>

        <p className="mb-4">
          Pero lo que fue herido también puede reconstruirse.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Señales de autoestima dañada
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Sientes que nunca eres suficiente.</li>
          <li>Te comparas constantemente.</li>
          <li>Te cuesta poner límites.</li>
          <li>Buscas validación externa.</li>
          <li>Te hablas con dureza.</li>
          <li>Saboteas oportunidades buenas.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cómo empezar a reconstruirla
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Cuestiona la voz interna que te humilla.</li>
          <li>Habla contigo como hablarías con alguien amado.</li>
          <li>Celebra avances pequeños.</li>
          <li>Aléjate de vínculos que te destruyen.</li>
          <li>Haz promesas pequeñas y cúmplelas.</li>
          <li>Recuerda que tu valor no depende del rendimiento.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Algo importante
        </h2>

        <p className="mb-4">
          La baja autoestima muchas veces no nació contigo.
        </p>

        <p className="mb-4">
          Fue aprendida en ambientes donde no supieron reflejar tu valor.
        </p>

        <p className="mb-4">
          Y lo aprendido también puede desaprenderse.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cierre Drevaia
        </h2>

        <p className="mb-4">
          No necesitas convertirte en otra persona para merecer amor.
        </p>

        <p className="mb-4">
          Quizá solo necesitas dejar de mirarte con ojos que no eran tuyos.
        </p>

        <p className="mb-4">
          Y empezar a verte con verdad.
        </p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">
          <ul className="space-y-1">
            <li><a href="/es/blog/como-sanar-heridas-emocionales">Sanar heridas emocionales</a></li>
            <li><a href="/es/blog/apego-ansioso-senales">Apego ansioso</a></li>
            <li><a href="/es/blog/como-reconectar-contigo-mismo">Reconectar contigo</a></li>
          </ul>
        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Self-esteem can be rebuilt.</p>
        <p className="mb-4">Your value was never lost.</p>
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
    es: "Descubre cómo sanar el abandono emocional, recuperar seguridad interna y dejar de mendigar amor.",
    en: "Learn how to heal emotional abandonment.",
    fr: "Découvrez comment guérir l’abandon émotionnel.",
    pt: "Aprenda a curar o abandono emocional.",
  },

  content: {
    es: (
      <>
        <p className="mb-4">
          El abandono emocional no siempre ocurre cuando alguien se va.
        </p>

        <p className="mb-4">
          A veces ocurre cuando alguien se queda… pero nunca está realmente contigo.
        </p>

        <p className="mb-4">
          También ocurre cuando aprendiste a abandonarte para que otros no te dejaran.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Señales comunes
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Miedo intenso a que te dejen.</li>
          <li>Necesidad de aprobación constante.</li>
          <li>Tolerar migajas afectivas.</li>
          <li>Ansiedad cuando alguien se distancia.</li>
          <li>Sentirte insuficiente.</li>
          <li>Abandonarte para agradar.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cómo empezar a sanar
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Reconoce que dolió.</li>
          <li>Deja de normalizar vínculos fríos.</li>
          <li>Aprende a darte lo que pides afuera.</li>
          <li>Pon límites al amor inconsistente.</li>
          <li>Fortalece tu valor interno.</li>
          <li>Busca relaciones recíprocas.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Algo clave
        </h2>

        <p className="mb-4">
          Sanar abandono emocional no es dejar de amar.
        </p>

        <p className="mb-4">
          Es dejar de perseguir amor donde nunca hubo presencia real.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cierre Drevaia
        </h2>

        <p className="mb-4">
          No eras difícil de amar.
        </p>

        <p className="mb-4">
          Solo buscaste calor en lugares fríos.
        </p>

        <p className="mb-4">
          Y mereces aprender la diferencia.
        </p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">
          <ul className="space-y-1">
            <li><a href="/es/blog/apego-ansioso-senales">Apego ansioso</a></li>
            <li><a href="/es/blog/como-reconstruir-autoestima">Autoestima</a></li>
            <li><a href="/es/blog/como-sanar-heridas-emocionales">Heridas emocionales</a></li>
          </ul>
        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">Emotional abandonment often starts inside.</p>
        <p className="mb-4">Healing means choosing reciprocal love.</p>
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
    es: "Descubre por qué repites vínculos fríos y cómo empezar a elegir relaciones sanas.",
    en: "Understand why you attract emotionally cold people.",
    fr: "Comprendre pourquoi vous attirez des personnes froides.",
    pt: "Entenda por que atrai pessoas frias.",
  },

  content: {
    es: (
      <>
        <p className="mb-4">
          No siempre atraes personas frías.
        </p>

        <p className="mb-4">
          A veces reconoces como familiar lo que un día te dolió.
        </p>

        <p className="mb-4">
          Y el sistema nervioso suele confundir intensidad, distancia o incertidumbre con amor.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Razones comunes por las que repites este patrón
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Normalizaste el afecto inconsistente.</li>
          <li>Confundes perseguir con amar.</li>
          <li>Sientes que debes ganarte el cariño.</li>
          <li>La disponibilidad emocional te parece aburrida.</li>
          <li>Tu autoestima tolera menos de lo que mereces.</li>
          <li>Buscas reparar heridas antiguas en relaciones nuevas.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Señales de una persona emocionalmente fría
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Inconsistencia constante.</li>
          <li>Evita conversaciones profundas.</li>
          <li>Da migajas afectivas.</li>
          <li>Solo aparece cuando le conviene.</li>
          <li>Te hace dudar de lo evidente.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cómo romper el patrón
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-300">
          <li>Trabaja tu valor personal.</li>
          <li>Aprende a tolerar la calma, no solo la intensidad.</li>
          <li>Observa hechos, no promesas.</li>
          <li>Retírate de lo ambiguo.</li>
          <li>Elige reciprocidad.</li>
          <li>Sana heridas de abandono previas.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cierre Drevaia
        </h2>

        <p className="mb-4">
          No atraes personas frías porque vales poco.
        </p>

        <p className="mb-4">
          Quizá solo aprendiste a llamar amor a lo que dolía.
        </p>

        <p className="mb-4">
          Y hoy puedes aprender algo nuevo.
        </p>

        <div className="mt-10 border-t border-white/10 pt-6 text-gray-400">
          <ul className="space-y-1">
            <li><a href="/es/blog/apego-ansioso-senales">Apego ansioso</a></li>
            <li><a href="/es/blog/sanar-abandono-emocional">Abandono emocional</a></li>
            <li><a href="/es/blog/como-reconstruir-autoestima">Autoestima</a></li>
          </ul>
        </div>
      </>
    ),

    en: (
      <>
        <p className="mb-4">You may be repeating familiar emotional patterns.</p>
        <p className="mb-4">Healing means choosing consistency.</p>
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