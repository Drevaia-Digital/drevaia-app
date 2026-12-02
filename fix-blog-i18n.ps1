$path = "src\i18n\index.ts"

$content = Get-Content $path -Raw

$es = @'
    blog: {
      title: 'Blog Drevaia',
      description: 'Sanación emocional, autoestima, relaciones y evolución interior.',
      all: 'Todos',
      categories: {
        selfEsteem: 'Autoestima',
        emotionalWounds: 'Heridas emocionales',
        relationships: 'Relaciones',
        innerEmptiness: 'Vacío interior',
        personalGrowth: 'Crecimiento personal',
      },
      searchPlaceholder: 'Buscar artículos...',
      readArticle: 'Leer artículo →',
      newsletterTitle: 'Recibe guía emocional gratuita + recursos exclusivos',
      newsletterDescription: 'Reflexiones profundas + recursos exclusivos Drevaia.',
      emailPlaceholder: 'Tu mejor email',
      accessFree: 'Acceder gratis',
      sending: 'Enviando...',
      success: '¡Revisa tu email pronto!',
      sendError: 'No se pudo enviar',
      connectionError: 'Error de conexión',
      ctaTitle: 'Cambia tu historia desde dentro',
      ctaDescription: 'Accede a ebooks y herramientas profundas para reconstruirte emocionalmente.',
      startFree: 'Empezar gratis',
      viewLibrary: 'Ver biblioteca',
    },
'@

$pt = @'
    blog: {
      title: 'Blog Drevaia',
      description: 'Cura emocional, autoestima, relacionamentos e evolução interior.',
      all: 'Todos',
      categories: {
        selfEsteem: 'Autoestima',
        emotionalWounds: 'Feridas emocionais',
        relationships: 'Relacionamentos',
        innerEmptiness: 'Vazio interior',
        personalGrowth: 'Crescimento pessoal',
      },
      searchPlaceholder: 'Buscar artigos...',
      readArticle: 'Ler artigo →',
      newsletterTitle: 'Receba orientação emocional gratuita + recursos exclusivos',
      newsletterDescription: 'Reflexões profundas + recursos exclusivos Drevaia.',
      emailPlaceholder: 'Seu melhor e-mail',
      accessFree: 'Acessar gratuitamente',
      sending: 'Enviando...',
      success: 'Verifique seu e-mail em breve!',
      sendError: 'Não foi possível enviar',
      connectionError: 'Erro de conexão',
      ctaTitle: 'Mude sua história de dentro para fora',
      ctaDescription: 'Acesse ebooks e ferramentas profundas para se reconstruir emocionalmente.',
      startFree: 'Começar gratuitamente',
      viewLibrary: 'Ver biblioteca',
    },
'@

$fr = @'
    blog: {
      title: 'Blog Drevaia',
      description: 'Guérison émotionnelle, estime de soi, relations et évolution intérieure.',
      all: 'Tous',
      categories: {
        selfEsteem: 'Estime de soi',
        emotionalWounds: 'Blessures émotionnelles',
        relationships: 'Relations',
        innerEmptiness: 'Vide intérieur',
        personalGrowth: 'Développement personnel',
      },
      searchPlaceholder: 'Rechercher des articles...',
      readArticle: 'Lire l’article →',
      newsletterTitle: 'Recevez gratuitement des conseils émotionnels + des ressources exclusives',
      newsletterDescription: 'Réflexions profondes + ressources exclusives Drevaia.',
      emailPlaceholder: 'Votre meilleur e-mail',
      accessFree: 'Accéder gratuitement',
      sending: 'Envoi...',
      success: 'Vérifiez bientôt votre e-mail !',
      sendError: 'Impossible d’envoyer',
      connectionError: 'Erreur de connexion',
      ctaTitle: 'Changez votre histoire de l’intérieur',
      ctaDescription: 'Accédez à des ebooks et outils profonds pour vous reconstruire émotionnellement.',
      startFree: 'Commencer gratuitement',
      viewLibrary: 'Voir la bibliothèque',
    },
'@

$en = @'
    blog: {
      title: 'Drevaia Blog',
      description: 'Emotional healing, self-esteem, relationships, and inner growth.',
      all: 'All',
      categories: {
        selfEsteem: 'Self-esteem',
        emotionalWounds: 'Emotional wounds',
        relationships: 'Relationships',
        innerEmptiness: 'Inner emptiness',
        personalGrowth: 'Personal growth',
      },
      searchPlaceholder: 'Search articles...',
      readArticle: 'Read article →',
      newsletterTitle: 'Receive free emotional guidance + exclusive resources',
      newsletterDescription: 'Deep reflections + exclusive Drevaia resources.',
      emailPlaceholder: 'Your best email',
      accessFree: 'Access for free',
      sending: 'Sending...',
      success: 'Check your email soon!',
      sendError: 'Could not send',
      connectionError: 'Connection error',
      ctaTitle: 'Change your story from within',
      ctaDescription: 'Access deep ebooks and tools to rebuild yourself emotionally.',
      startFree: 'Start for free',
      viewLibrary: 'View library',
    },
'@

$marker = "    legal: {"

$parts = $content -split [regex]::Escape($marker)

if ($parts.Count -ne 5) {
    Write-Host "ERROR: Se esperaban 4 bloques de idioma y se encontraron $($parts.Count - 1)." -ForegroundColor Red
    exit 1
}

$content = $parts[0] + $es + $marker + `
           $parts[1] + $pt + $marker + `
           $parts[2] + $fr + $marker + `
           $parts[3] + $en + $marker + `
           $parts[4]

Set-Content $path $content -Encoding UTF8

Write-Host "Blog i18n insertado correctamente." -ForegroundColor Green