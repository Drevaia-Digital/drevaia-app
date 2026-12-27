import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/sections/Navigation';
import { Footer } from '@/sections/Footer';
import { SEO } from '@/partials/SEO';
import type { Translations, Language } from '@/i18n';

interface CheckoutSuccessPageProps {
  t: Translations;
  language: Language;
  changeLanguage: (lang: Language) => void;
}

export function CheckoutSuccessPage({ t, language }: CheckoutSuccessPageProps) {
  const [searchParams] = useSearchParams();
  const paymentIntent = searchParams.get('payment_intent');

  const labels = {
    title: language === 'es' ? 'Pago pendiente de verificación' : language === 'en' ? 'Payment awaiting verification' : language === 'fr' ? 'Paiement en attente de vérification' : 'Pagamento aguardando verificação',
    subtitle: language === 'es' ? 'Estamos verificando el estado de tu pago.' : language === 'en' ? 'We are checking your payment status.' : language === 'fr' ? 'Nous vérifions le statut de votre paiement.' : 'Estamos verificando o status do seu pagamento.',
    description: language === 'es' ? 'Esta página no confirma que el pago se haya completado. Conserva esta referencia y revisa tu correo o vuelve a consultar más tarde.' : language === 'en' ? 'This page does not confirm that the payment has completed. Keep this reference and check your email or return later.' : language === 'fr' ? 'Cette page ne confirme pas que le paiement est terminé. Conservez cette référence et vérifiez votre e-mail ou revenez plus tard.' : 'Esta página não confirma que o pagamento foi concluído. Guarde esta referência e verifique seu email ou volte mais tarde.',
    reference: language === 'es' ? 'Referencia de pago (no confirma el pago)' : language === 'en' ? 'Payment reference (does not confirm payment)' : language === 'fr' ? 'Référence de paiement (ne confirme pas le paiement)' : 'Referência de pagamento (não confirma o pagamento)',
    browseMore: language === 'es' ? 'Explorar más libros' : language === 'en' ? 'Browse more books' : language === 'fr' ? 'Explorer plus de livres' : 'Explorar mais livros',
    goHome: language === 'es' ? 'Ir al inicio' : language === 'en' ? 'Go home' : language === 'fr' ? 'Aller à l\'accueil' : 'Ir para o início',
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <SEO title={`${labels.title} | Drevaia Digital`} description={labels.description} language={language} noIndex />
      <Navigation />
      <main className="flex items-center justify-center min-h-[70vh] py-16">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="w-24 h-24 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <Clock3 className="w-12 h-12 text-amber-600 dark:text-amber-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{labels.title}</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">{labels.subtitle}</p>
          <p className="text-gray-500 dark:text-gray-400 mb-8">{labels.description}</p>
          {paymentIntent && (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-8">
              <span className="text-sm text-gray-500 dark:text-gray-400">{labels.reference}</span>
              <p className="font-mono text-sm text-gray-700 dark:text-gray-300 break-all">{paymentIntent}</p>
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/library"><Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-amber-500"><BookOpen className="w-5 h-5 mr-2" />{labels.browseMore}</Button></Link>
            <Link to="/"><Button variant="outline" size="lg" className="w-full sm:w-auto">{labels.goHome}<ArrowRight className="w-5 h-5 ml-2" /></Button></Link>
          </div>
        </div>
      </main>
      <Footer t={t} />
    </div>
  );
}
