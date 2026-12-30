// Los momentos con los que se elige lectura: agrupan la biblioteca y son la entrada desde la portada (/library#duele).
import type { Language } from '@/i18n';
import type { Momento } from './fichas';

export type Grupo = Momento | 'otros';

export const ORDEN: Grupo[] = ['lejos', 'duele', 'limites', 'camino', 'trabajo', 'otros'];

export const MOMENTOS: Record<Language, Record<Grupo, string>> = {
  es: { lejos: 'Me siento lejos de mí', duele: 'Algo todavía me duele', limites: 'Sostener todo me agota', camino: 'No veo el siguiente paso', trabajo: 'Quiero que mi trabajo se vea', otros: 'Más lecturas' },
  en: { lejos: 'I feel far from myself', duele: 'Something still hurts', limites: 'I’m worn out from holding on', camino: 'I can’t see the next step', trabajo: 'I want my work to be seen', otros: 'More to read' },
  fr: { lejos: 'Je me sens loin de moi', duele: 'Quelque chose me fait encore mal', limites: 'Je n’en peux plus de tout porter', camino: 'Je ne vois pas le prochain pas', trabajo: 'Je veux que mon travail soit vu', otros: 'Autres lectures' },
  pt: { lejos: 'Eu me sinto longe de mim', duele: 'Algo ainda me dói', limites: 'Sustentar tudo me esgota', camino: 'Não vejo o próximo passo', trabajo: 'Quero que meu trabalho seja visto', otros: 'Mais leituras' },
};
