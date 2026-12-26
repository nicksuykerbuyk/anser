/**
 * Tweetaligheid (NL standaard op /, EN op /en/).
 * Teksten van de pagina's staan in src/content/teksten/ en src/content/uitstappen/; hier alleen de vaste interface-teksten.
 */
export type Lang = 'nl' | 'en';
export const langs: Lang[] = ['nl', 'en'];

/** Taal afleiden uit het pad: alles onder /en/ is Engels. */
export const langFromPath = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? 'en' : 'nl');

/** Pad in de gevraagde taal, bv. path('/privacy/', 'en') → '/en/privacy/' */
export const localePath = (path: string, lang: Lang) => (lang === 'en' ? `/en${path === '/' ? '/' : path}` : path);

/** Zelfde pagina in de andere taal (voor de taalknop en hreflang) */
export const switchPath = (path: string, to: Lang) => {
  const base = path.replace(/^\/en(?=\/|$)/, '') || '/';
  return localePath(base, to);
};

export const ui = {
  nl: {
    htmlLang: 'nl-BE',
    ogLocale: 'nl_BE',
    skip: 'Naar de inhoud',
    menu: 'Menu',
    mainNav: 'Hoofdmenu',
    toHome: 'naar de homepage',
    langLabel: 'Taal',
    otherLang: 'View this website in English',
    nav: [
      { label: 'Home', href: '/' },
      { label: 'Over mij', href: '/over-mij/' },
      { label: 'Natuur- en vogelgids', href: '/natuur-en-vogelgids/' },
      { label: 'Voor bedrijven', href: '/voor-bedrijven/' },
      { label: 'Ecologisch onderzoek & advies', href: '/ecologisch-onderzoek-en-advies/' },
      { label: 'Contact', href: '/contact/' },
    ],
    headerCta: { label: 'Mogelijkheden & Inspiratie', href: '/uitstappen/' },
    description: 'Onder begeleiding een stapje in de natuur zetten is een wereld laten opengaan. Je gaat versteld staan van wat er rondom ons te beleven valt.',
    crumbs: { label: 'Kruimelpad', home: 'Home', trips: 'Uitstappen' },
    footer: {
      follow: (n: string) => `Volg Tom op ${n}`,
      cta: 'Contact opnemen',
      columns: [
        { title: 'Tom Goossens', links: [['Home', '/'], ['Over mij', '/over-mij/'], ['Contact', '/contact/']] },
        { title: 'Anser', links: [['Natuur- & vogelgids', '/natuur-en-vogelgids/'], ['Voor bedrijven', '/voor-bedrijven/'], ['Onderzoek & advies', '/ecologisch-onderzoek-en-advies/']] },
        { title: 'Meer informatie', links: [['Starling reizen', 'https://www.starlingreizen.be/begeleiders/tom-goossens/']] },
      ],
      privacy: 'Privacyverklaring',
      cookies: 'Cookie-instellingen',
      madeBy: 'webdesign door Billie Branding',
    },
    form: {
      subject: 'Contactformulier website',
      name: 'Naam',
      namePh: 'Je naam',
      email: 'E-mailadres',
      emailPh: 'Je e-mailadres',
      message: 'Bericht',
      messagePh: 'Je bericht',
      privacy: ['Ik ga akkoord met de verwerking van mijn gegevens volgens de ', 'privacyverklaring', '.'],
      honeypot: 'Laat dit veld leeg',
      send: 'Verzenden',
      sending: 'Bezig met verzenden…',
      success: 'Bericht verzonden! We nemen zo snel mogelijk contact met je op.',
      error: 'Er ging iets mis.',
      retry: ' Probeer het opnieuw of mail ons rechtstreeks.',
    },
    thanks: {
      title: 'Bedankt',
      okTitle: 'Bedankt voor je bericht',
      okText: 'We nemen zo snel mogelijk contact met je op.',
      errTitle: 'Er ging iets mis',
      errText: 'Je bericht kon niet verzonden worden. Mail ons rechtstreeks via',
      back: 'Terug naar de homepage',
    },
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main menu',
    toHome: 'to the homepage',
    langLabel: 'Language',
    otherLang: 'Bekijk deze website in het Nederlands',
    nav: [
      { label: 'Home', href: '/' },
      { label: 'About me', href: '/over-mij/' },
      { label: 'Nature and Birds guide', href: '/natuur-en-vogelgids/' },
      { label: 'For companies', href: '/voor-bedrijven/' },
      { label: 'Ecological research & advice', href: '/ecologisch-onderzoek-en-advies/' },
      { label: 'Contact', href: '/contact/' },
    ],
    headerCta: { label: 'Possibilities & Inspiration', href: '/uitstappen/' },
    description: 'Attending a guided tour in your natural surroundings opens up an entirely new world. You’ll be amazed at what there is to experience all around us.',
    crumbs: { label: 'Breadcrumb', home: 'Home', trips: 'Trips' },
    footer: {
      follow: (n: string) => `Follow Tom on ${n}`,
      cta: 'Contact me',
      columns: [
        { title: 'Tom Goossens', links: [['Home', '/'], ['About me', '/over-mij/'], ['Contact', '/contact/']] },
        { title: 'Anser', links: [['Nature & bird guide', '/natuur-en-vogelgids/'], ['For companies', '/voor-bedrijven/'], ['Research & advice', '/ecologisch-onderzoek-en-advies/']] },
        { title: 'More information', links: [['Starling Travels', 'https://www.starlingreizen.be/begeleiders/tom-goossens/']] },
      ],
      privacy: 'Privacy statement',
      cookies: 'Cookie settings',
      madeBy: 'web design by Billie Branding',
    },
    form: {
      subject: 'Contactformulier website (EN)',
      name: 'Name',
      namePh: 'Your name',
      email: 'Email address',
      emailPh: 'Your email address',
      message: 'Message',
      messagePh: 'Your message',
      privacy: ['I agree to the processing of my data in accordance with the ', 'privacy statement', '.'],
      honeypot: 'Leave this field empty',
      send: 'Send',
      sending: 'Sending…',
      success: 'Message sent! We will get back to you soon.',
      error: 'Something went wrong.',
      retry: ' Please try again or email us directly.',
    },
    thanks: {
      title: 'Thank you',
      okTitle: 'Thank you for your message',
      okText: 'We will get back to you as soon as possible.',
      errTitle: 'Something went wrong',
      errText: 'Your message could not be sent. Please email us directly at',
      back: 'Back to the homepage',
    },
  },
};

/** Foutmeldingen van /api/contact */
export const apiErrors = {
  nl: {
    limit: 'Je hebt net al een bericht verstuurd. Probeer het binnen een minuut opnieuw.',
    invalid: 'Ongeldige aanvraag.',
    fields: 'Vul je naam, een geldig e-mailadres en je bericht in.',
    privacy: 'Gelieve akkoord te gaan met de privacyverklaring.',
    setup: 'Het formulier is nog niet volledig ingesteld.',
    spam: 'De spamcontrole is mislukt.',
    send: 'Je bericht kon niet verzonden worden.',
  },
  en: {
    limit: 'You just sent a message. Please try again in a minute.',
    invalid: 'Invalid request.',
    fields: 'Please enter your name, a valid email address and your message.',
    privacy: 'Please agree to the privacy statement.',
    setup: 'The form has not been fully set up yet.',
    spam: 'The spam check failed.',
    send: 'Your message could not be sent.',
  },
};
