import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Mail, Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Navigation } from '@/sections/Navigation';
import { GlowCursor } from '@/components/GlowCursor';
import { Footer } from '@/sections/Footer';
import { SEO } from '@/partials/SEO';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/context/LanguageContext';
import { authErrorMessage, MIN_PASSWORD, type AuthLang } from '@/lib/authMessages';

const TEXT = {
  es: {
    back: 'Volver', login: 'Iniciar sesión', register: 'Crear cuenta', forgot: 'Recuperar contraseña',
    welcome: 'Bienvenido de nuevo', space: 'Un espacio para ti',
    forgotIntro: 'Escribe tu correo y te enviaremos un enlace para elegir una nueva.',
    email: 'Correo electrónico', emailHelp: 'Solo lo usaremos para tu acceso',
    password: 'Contraseña', newPassword: 'Crea una contraseña segura', show: 'Mostrar contraseña', hide: 'Ocultar contraseña',
    loading: 'Cargando...', enter: 'Entrar', create: 'Crear mi cuenta', send: 'Enviar enlace',
    google: 'Continuar con Google', or: 'o', forgotLink: '¿Olvidaste tu contraseña?',
    noAccount: '¿No tienes cuenta?', hasAccount: '¿Ya tienes cuenta?', toLogin: 'Volver a iniciar sesión',
    phrase: 'Aquí puedes ser tú, sin filtros.', privacy: 'No compartimos tu información. Sin spam.',
    needEmail: 'Escribe tu correo', invalidEmail: 'Correo no válido', needPassword: 'Escribe tu contraseña',
    minPassword: `Usa al menos ${MIN_PASSWORD} caracteres`, checkEmail: 'Revisa tu correo',
    sent: 'Si existe una cuenta con ese correo, recibirás un enlace en unos minutos. Mira también en spam.',
    confirm: 'Te hemos enviado un enlace para confirmar tu cuenta. Si ya tenías una, inicia sesión.',
  },
  en: {
    back: 'Back', login: 'Sign in', register: 'Create account', forgot: 'Reset your password',
    welcome: 'Welcome back', space: 'A space for you',
    forgotIntro: 'Enter your email and we’ll send you a link to choose a new one.',
    email: 'Email address', emailHelp: 'Used only for your access',
    password: 'Password', newPassword: 'Create a secure password', show: 'Show password', hide: 'Hide password',
    loading: 'Loading...', enter: 'Enter', create: 'Create my account', send: 'Send link',
    google: 'Continue with Google', or: 'or', forgotLink: 'Forgot your password?',
    noAccount: 'Don’t have an account?', hasAccount: 'Already have an account?', toLogin: 'Back to sign in',
    phrase: 'Here you can be yourself, without filters.', privacy: 'We do not share your information. No spam.',
    needEmail: 'Enter your email', invalidEmail: 'Invalid email', needPassword: 'Enter your password',
    minPassword: `Use at least ${MIN_PASSWORD} characters`, checkEmail: 'Check your email',
    sent: 'If there is an account with that email, you’ll receive a link in a few minutes. Check your spam folder too.',
    confirm: 'We’ve sent you a link to confirm your account. If you already had one, sign in.',
  },
  fr: {
    back: 'Retour', login: 'Connexion', register: 'Créer un compte', forgot: 'Réinitialiser le mot de passe',
    welcome: 'Bon retour', space: 'Un espace pour vous',
    forgotIntro: 'Saisissez votre e-mail et nous vous enverrons un lien pour en choisir un nouveau.',
    email: 'Adresse e-mail', emailHelp: 'Utilisé uniquement pour votre accès',
    password: 'Mot de passe', newPassword: 'Créez un mot de passe sécurisé', show: 'Afficher le mot de passe', hide: 'Masquer le mot de passe',
    loading: 'Chargement...', enter: 'Entrer', create: 'Créer mon compte', send: 'Envoyer le lien',
    google: 'Continuer avec Google', or: 'ou', forgotLink: 'Mot de passe oublié ?',
    noAccount: 'Pas encore de compte ?', hasAccount: 'Vous avez déjà un compte ?', toLogin: 'Retour à la connexion',
    phrase: 'Ici, vous pouvez être vous-même.', privacy: 'Nous ne partageons pas vos informations.',
    needEmail: 'Entrez votre e-mail', invalidEmail: 'E-mail invalide', needPassword: 'Saisissez votre mot de passe',
    minPassword: `Utilisez au moins ${MIN_PASSWORD} caractères`, checkEmail: 'Consultez vos e-mails',
    sent: 'Si un compte existe avec cet e-mail, vous recevrez un lien dans quelques minutes. Vérifiez aussi les spams.',
    confirm: 'Nous vous avons envoyé un lien pour confirmer votre compte. Si vous en aviez déjà un, connectez-vous.',
  },
  pt: {
    back: 'Voltar', login: 'Entrar', register: 'Criar conta', forgot: 'Recuperar senha',
    welcome: 'Bem-vindo de volta', space: 'Um espaço para você',
    forgotIntro: 'Digite seu e-mail e enviaremos um link para escolher uma nova.',
    email: 'E-mail', emailHelp: 'Usado apenas para seu acesso',
    password: 'Senha', newPassword: 'Crie uma senha segura', show: 'Mostrar senha', hide: 'Ocultar senha',
    loading: 'Carregando...', enter: 'Entrar', create: 'Criar minha conta', send: 'Enviar link',
    google: 'Continuar com Google', or: 'ou', forgotLink: 'Esqueceu sua senha?',
    noAccount: 'Não tem uma conta?', hasAccount: 'Já tem uma conta?', toLogin: 'Voltar para entrar',
    phrase: 'Aqui você pode ser você mesmo.', privacy: 'Não compartilhamos suas informações.',
    needEmail: 'Digite seu e-mail', invalidEmail: 'E-mail inválido', needPassword: 'Digite sua senha',
    minPassword: `Use pelo menos ${MIN_PASSWORD} caracteres`, checkEmail: 'Confira seu e-mail',
    sent: 'Se houver uma conta com esse e-mail, você receberá um link em alguns minutos. Veja também o spam.',
    confirm: 'Enviamos um link para confirmar sua conta. Se você já tinha uma, entre.',
  },
};

interface AuthPageProps {
  mode: 'login' | 'register' | 'forgot-password';
}

export function AuthPage({ mode }: AuthPageProps) {
  // key: al pasar de una pantalla a otra se empieza sin avisos ni contraseñas escritas
  return <AuthForm key={mode} mode={mode} />;
}

function AuthForm({ mode }: AuthPageProps) {
  const { lang } = useParams();
  const { language } = useLanguage();
  const currentLang: AuthLang =
    lang === 'en' || lang === 'fr' || lang === 'pt' || lang === 'es' ? lang : language;
  const A = TEXT[currentLang];

  const navigate = useNavigate();
  const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();

  const isLogin = mode === 'login';
  const isForgot = mode === 'forgot-password';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState<'sent' | 'confirm' | null>(null);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  // Si se vuelve atrás desde Google, el navegador puede restaurar la página con los botones bloqueados
  useEffect(() => {
    const unlock = () => setBusy(false);
    window.addEventListener('pageshow', unlock);
    return () => window.removeEventListener('pageshow', unlock);
  }, []);

  const emailProblem = (value: string) =>
    !value.trim() ? A.needEmail : !/^\S+@\S+\.\S+$/.test(value.trim()) ? A.invalidEmail : undefined;
  // Al entrar solo se exige que haya algo escrito; el mínimo es para contraseñas nuevas
  const passwordProblem = (value: string) =>
    !value ? A.needPassword : !isLogin && value.length < MIN_PASSWORD ? A.minPassword : undefined;

  const run = async (action: () => Promise<void>) => {
    setFormError('');
    setBusy(true);
    try {
      await action();
    } catch (err) {
      setFormError(authErrorMessage(err, currentLang));
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = {
      email: emailProblem(email),
      password: isForgot ? undefined : passwordProblem(password),
    };
    setErrors(found);
    if (found.email || found.password) return;

    await run(async () => {
      const address = email.trim();
      if (isForgot) {
        await resetPassword(address);
        setNotice('sent');
        return;
      }
      if (isLogin) {
        await signIn(address, password);
      } else {
        const { needsConfirmation } = await signUp(address, password, currentLang);
        if (needsConfirmation) {
          setNotice('confirm');
          return;
        }
      }
      navigate(`/${currentLang}/onboarding`, { replace: true });
    });
  };

  const heading = isForgot ? A.forgot : isLogin ? A.login : A.register;
  const intro = isForgot ? A.forgotIntro : isLogin ? A.welcome : A.space;
  const passwordLabel = isLogin ? A.password : A.newPassword;
  const linkClass = 'text-amber-300 underline underline-offset-2 hover:text-white transition';
  const fieldClass = (bad?: string) =>
    `pl-11 pr-11 w-full bg-white/10 text-white placeholder:text-white/50 border rounded-lg py-2.5 transition-all duration-300 ${
      bad ? 'border-red-500' : 'border-white/10'
    } focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20`;

  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <GlowCursor />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-[120px] animate-pulse" />
      </div>

      <SEO title={`${heading} | Drevaia`} description={intro} language={currentLang} noIndex />
      <Navigation />

      <main className="pt-24 pb-16 relative z-10">
        <div className="max-w-md mx-auto px-4">
          <Link
            to={`/${currentLang}`}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300 hover:-translate-x-1 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {A.back}
          </Link>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">{notice ? A.checkEmail : heading}</h1>
              <p className="text-gray-300" role="status">{notice ? A[notice] : intro}</p>
            </div>

            {notice ? (
              <p className="text-center">
                <Link to={`/${currentLang}/auth/login`} className={linkClass}>{A.toLogin}</Link>
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* EMAIL */}
                <div>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 group-focus-within:text-purple-400 transition" />
                    <Input
                      type="email"
                      autoComplete="email"
                      aria-label={A.email}
                      aria-invalid={!!errors.email}
                      aria-describedby="auth-email-help"
                      placeholder={A.email}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: emailProblem(e.target.value) }));
                      }}
                      className={fieldClass(errors.email)}
                    />
                  </div>
                  <p id="auth-email-help" className={`text-xs mt-2 ml-1 ${errors.email ? 'text-red-400' : 'text-gray-400'}`}>
                    {errors.email || A.emailHelp}
                  </p>
                </div>

                {/* PASSWORD */}
                {!isForgot && (
                  <div>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 group-focus-within:text-purple-400 transition" />
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={isLogin ? 'current-password' : 'new-password'}
                        aria-label={passwordLabel}
                        aria-invalid={!!errors.password}
                        aria-describedby="auth-password-help"
                        placeholder={passwordLabel}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password) setErrors((prev) => ({ ...prev, password: passwordProblem(e.target.value) }));
                        }}
                        className={fieldClass(errors.password)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? A.hide : A.show}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    <p id="auth-password-help" className={`text-xs mt-2 ml-1 ${errors.password ? 'text-red-400' : 'text-gray-400'}`}>
                      {errors.password || (isLogin ? '' : A.minPassword)}
                    </p>
                    {isLogin && (
                      <p className="text-right text-sm mt-1">
                        <Link to={`/${currentLang}/auth/forgot-password`} className={linkClass}>{A.forgotLink}</Link>
                      </p>
                    )}
                  </div>
                )}

                {formError && (
                  <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {formError}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={busy}
                  className="w-full bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-700 hover:to-amber-600"
                >
                  {busy ? A.loading : isForgot ? A.send : isLogin ? A.enter : A.create}
                </Button>

                {!isForgot && (
                  <>
                    <div className="flex items-center gap-3 my-4">
                      <div className="flex-1 h-px bg-white/10"></div>
                      <span className="text-xs text-gray-400 uppercase tracking-[0.25em]">{A.or}</span>
                      <div className="flex-1 h-px bg-white/10"></div>
                    </div>

                    <Button
                      type="button"
                      onClick={() => run(signInWithGoogle)}
                      disabled={busy}
                      className="w-full bg-white text-black hover:bg-gray-100 rounded-xl font-medium h-12 flex items-center justify-center gap-3"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                        className="w-6 h-6 shrink-0"
                      >
                        <path
                          fill="#EA4335"
                          d="M24 9.5c3.54 0 6.72 1.22 9.22 3.6l6.86-6.86C35.91 2.43 30.37 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.42 17.74 9.5 24 9.5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M46.5 24.5c0-1.64-.15-3.22-.42-4.75H24v9h12.72c-.55 2.96-2.23 5.47-4.75 7.16l7.36 5.71C43.86 37.53 46.5 31.58 46.5 24.5z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M10.54 28.41A14.5 14.5 0 0 1 9.5 24c0-1.53.27-3 .74-4.41l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.86.92 7.51 2.56 10.6l7.98-6.19z"
                        />
                        <path
                          fill="#34A853"
                          d="M24 48c6.48 0 11.91-2.14 15.88-5.82l-7.36-5.71c-2.05 1.37-4.68 2.18-8.52 2.18-6.26 0-11.57-3.92-13.46-9.41l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                        />
                      </svg>
                      {A.google}
                    </Button>
                  </>
                )}

                <p className="text-sm text-gray-300 text-center">
                  {!isForgot && <>{isLogin ? A.noAccount : A.hasAccount} </>}
                  <Link to={`/${currentLang}/auth/${isLogin ? 'register' : 'login'}`} className={linkClass}>
                    {isForgot ? A.toLogin : isLogin ? A.register : A.login}
                  </Link>
                </p>

                <p className="text-sm text-gray-400 text-center">{A.phrase}</p>
                <p className="text-xs text-gray-500 text-center">{A.privacy}</p>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
