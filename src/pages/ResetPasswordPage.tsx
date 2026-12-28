import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Navigation } from '@/sections/Navigation';
import { SEO } from '@/partials/SEO';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { authService } from '@/services/auth';
import { authErrorMessage, MIN_PASSWORD } from '@/lib/authMessages';
import { clearRecovery, isRecovering } from '@/lib/recovery';

const TEXT = {
  es: {
    title: 'Elige una contraseña nueva', intro: 'Cuando la guardes, podrás entrar con ella.',
    password: 'Contraseña nueva', repeat: 'Repite la contraseña', show: 'Mostrar contraseñas',
    save: 'Guardar contraseña', saving: 'Guardando...', checking: 'Comprobando el enlace...',
    min: `Usa al menos ${MIN_PASSWORD} caracteres.`, mismatch: 'Las contraseñas no coinciden.',
    doneTitle: 'Contraseña actualizada', done: 'Ya has iniciado sesión. Puedes continuar.', go: 'Continuar',
    badTitle: 'Este enlace ya no sirve', bad: 'Puede haber caducado o haberse usado antes. Solicita otro y te lo enviaremos.', again: 'Solicitar otro enlace',
  },
  en: {
    title: 'Choose a new password', intro: 'Once you save it, you can use it to sign in.',
    password: 'New password', repeat: 'Repeat the password', show: 'Show passwords',
    save: 'Save password', saving: 'Saving...', checking: 'Checking the link...',
    min: `Use at least ${MIN_PASSWORD} characters.`, mismatch: 'The passwords don’t match.',
    doneTitle: 'Password updated', done: 'You’re signed in and ready to continue.', go: 'Continue',
    badTitle: 'This link no longer works', bad: 'It may have expired or already been used. Request another and we’ll send it to you.', again: 'Request another link',
  },
  fr: {
    title: 'Choisissez un nouveau mot de passe', intro: 'Une fois enregistré, il vous servira à vous connecter.',
    password: 'Nouveau mot de passe', repeat: 'Répétez le mot de passe', show: 'Afficher les mots de passe',
    save: 'Enregistrer', saving: 'Enregistrement...', checking: 'Vérification du lien...',
    min: `Utilisez au moins ${MIN_PASSWORD} caractères.`, mismatch: 'Les mots de passe ne correspondent pas.',
    doneTitle: 'Mot de passe mis à jour', done: 'Vous êtes connecté et pouvez continuer.', go: 'Continuer',
    badTitle: 'Ce lien n’est plus valable', bad: 'Il a peut-être expiré ou déjà été utilisé. Demandez-en un autre et nous vous l’enverrons.', again: 'Demander un autre lien',
  },
  pt: {
    title: 'Escolha uma nova senha', intro: 'Depois de salvar, você poderá entrar com ela.',
    password: 'Nova senha', repeat: 'Repita a senha', show: 'Mostrar senhas',
    save: 'Salvar senha', saving: 'Salvando...', checking: 'Verificando o link...',
    min: `Use pelo menos ${MIN_PASSWORD} caracteres.`, mismatch: 'As senhas não coincidem.',
    doneTitle: 'Senha atualizada', done: 'Você já entrou e pode continuar.', go: 'Continuar',
    badTitle: 'Este link não funciona mais', bad: 'Ele pode ter expirado ou já ter sido usado. Solicite outro e nós o enviaremos.', again: 'Solicitar outro link',
  },
};

type Stage = 'checking' | 'form' | 'invalid' | 'done';

export default function ResetPasswordPage() {
  const { language } = useLanguage();
  const T = TEXT[language];
  const [stage, setStage] = useState<Stage>('checking');
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let mounted = true;
    // getSession espera a que Supabase termine de leer el enlace
    supabase.auth.getSession()
      .then(({ data }) => { if (mounted) setStage(data.session && isRecovering() ? 'form' : 'invalid'); })
      .catch(() => { if (mounted) setStage('invalid'); });
    return () => { mounted = false; };
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < MIN_PASSWORD) return setError(T.min);
    if (password !== repeat) return setError(T.mismatch);
    setError('');
    setBusy(true);
    try {
      await authService.updatePassword(password);
      clearRecovery();
      setStage('done');
    } catch (err) {
      setError(authErrorMessage(err, language));
    } finally {
      setBusy(false);
    }
  };

  const title = stage === 'done' ? T.doneTitle : stage === 'invalid' ? T.badTitle : T.title;
  const action = 'inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-amber-500 px-4 py-2.5 font-medium text-white';
  const field = 'pl-11 pr-4 w-full bg-white/10 text-white border border-white/10 rounded-lg py-2.5';

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <SEO title={`${title} | Drevaia`} description={T.intro} language={language} noIndex />
      <Navigation />
      <main className="mx-auto max-w-md px-4 pb-16 pt-32">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
          {stage === 'checking' ? (
            <p role="status" className="text-center text-gray-300">{T.checking}</p>
          ) : (
            <>
              <h1 className="mb-2 text-center text-3xl font-bold">{title}</h1>
              <p role="status" className="mb-8 text-center text-gray-300">
                {stage === 'done' ? T.done : stage === 'invalid' ? T.bad : T.intro}
              </p>
            </>
          )}

          {stage === 'form' && (
            <form onSubmit={submit} className="space-y-5" noValidate>
              {([['new-password', T.password, password, setPassword], ['repeat-password', T.repeat, repeat, setRepeat]] as const).map(([id, label, value, set]) => (
                <div key={id}>
                  <label htmlFor={id} className="mb-2 block text-sm text-gray-300">{label}</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" aria-hidden="true" />
                    <Input id={id} type={show ? 'text' : 'password'} autoComplete="new-password" value={value}
                      onChange={(e) => set(e.target.value)} aria-describedby="reset-help" className={field} />
                  </div>
                </div>
              ))}
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> {T.show}
              </label>
              <p id="reset-help" role={error ? 'alert' : undefined} className={`text-sm ${error ? 'text-red-400' : 'text-gray-400'}`}>
                {error || T.min}
              </p>
              <Button type="submit" disabled={busy} className={action}>{busy ? T.saving : T.save}</Button>
            </form>
          )}
          {stage === 'done' && <Link to={`/${language}`} className={action}>{T.go}</Link>}
          {stage === 'invalid' && <Link to={`/${language}/auth/forgot-password`} className={action}>{T.again}</Link>}
        </div>
      </main>
    </div>
  );
}
