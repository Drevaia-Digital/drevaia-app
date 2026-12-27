export type AuthLang = 'es' | 'en' | 'fr' | 'pt';

/** Mínimo para contraseñas nuevas. Al entrar no se exige: las cuentas antiguas pueden tener 6. */
export const MIN_PASSWORD = 8;

type Key = 'credentials' | 'unconfirmed' | 'rate' | 'weak' | 'same' | 'exists' | 'expired' | 'generic';

const MESSAGES: Record<AuthLang, Record<Key, string>> = {
  es: {
    credentials: 'El correo o la contraseña no coinciden. Revísalos e inténtalo de nuevo.',
    unconfirmed: 'Aún falta confirmar tu correo. Abre el enlace que te enviamos y vuelve a entrar.',
    rate: 'Has hecho varios intentos seguidos. Espera unos minutos y vuelve a probar.',
    weak: 'Esa contraseña es fácil de adivinar. Prueba con una más larga o menos común.',
    same: 'Elige una contraseña distinta de la anterior.',
    exists: 'Ya existe una cuenta con ese correo. Inicia sesión o recupera tu contraseña.',
    expired: 'El enlace ha caducado. Solicita uno nuevo.',
    generic: 'No hemos podido completar la acción. Comprueba tu conexión e inténtalo de nuevo.',
  },
  en: {
    credentials: 'The email or password doesn’t match. Check them and try again.',
    unconfirmed: 'Your email isn’t confirmed yet. Open the link we sent you, then sign in.',
    rate: 'There have been several attempts in a row. Wait a few minutes and try again.',
    weak: 'That password is easy to guess. Try a longer or less common one.',
    same: 'Choose a password different from your previous one.',
    exists: 'There is already an account with that email. Sign in or reset your password.',
    expired: 'The link has expired. Request a new one.',
    generic: 'We couldn’t complete that. Check your connection and try again.',
  },
  fr: {
    credentials: 'L’e-mail ou le mot de passe ne correspond pas. Vérifiez-les et réessayez.',
    unconfirmed: 'Votre e-mail n’est pas encore confirmé. Ouvrez le lien reçu, puis connectez-vous.',
    rate: 'Il y a eu plusieurs tentatives de suite. Attendez quelques minutes et réessayez.',
    weak: 'Ce mot de passe est facile à deviner. Choisissez-en un plus long ou moins courant.',
    same: 'Choisissez un mot de passe différent du précédent.',
    exists: 'Un compte existe déjà avec cet e-mail. Connectez-vous ou réinitialisez votre mot de passe.',
    expired: 'Le lien a expiré. Demandez-en un nouveau.',
    generic: 'L’action n’a pas pu aboutir. Vérifiez votre connexion et réessayez.',
  },
  pt: {
    credentials: 'O e-mail ou a senha não correspondem. Confira e tente novamente.',
    unconfirmed: 'Falta confirmar seu e-mail. Abra o link que enviamos e entre novamente.',
    rate: 'Houve várias tentativas seguidas. Aguarde alguns minutos e tente de novo.',
    weak: 'Essa senha é fácil de adivinhar. Tente uma mais longa ou menos comum.',
    same: 'Escolha uma senha diferente da anterior.',
    exists: 'Já existe uma conta com esse e-mail. Entre ou recupere sua senha.',
    expired: 'O link expirou. Solicite um novo.',
    generic: 'Não foi possível concluir. Verifique sua conexão e tente novamente.',
  },
};

const BY_CODE: Record<string, Key> = {
  invalid_credentials: 'credentials',
  email_not_confirmed: 'unconfirmed',
  over_request_rate_limit: 'rate',
  over_email_send_rate_limit: 'rate',
  weak_password: 'weak',
  same_password: 'same',
  user_already_exists: 'exists',
  email_exists: 'exists',
  otp_expired: 'expired',
  session_not_found: 'expired',
  session_expired: 'expired',
};

export function authErrorMessage(error: unknown, lang: AuthLang): string {
  const { code = '', status, name = '' } = (error ?? {}) as { code?: string; status?: number; name?: string };
  const key = BY_CODE[code]
    ?? (status === 429 ? 'rate' : name === 'AuthSessionMissingError' ? 'expired' : 'generic');
  return MESSAGES[lang][key];
}
