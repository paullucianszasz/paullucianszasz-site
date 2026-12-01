// SEO pe ruta (RO/EN) — titluri si meta descriptions orientate spre cautari locale:
// "psihoterapeut CBT Cluj-Napoca", "psihoterapie cognitiv-comportamentala", "terapie REBT online".
// canonical = ruta indexata; alt = pagina oglinda in cealalta limba (hreflang).
// Titluri max ~60 caractere, descrieri max ~160.
const ogImage = '/assets/og-image.png';

// JSON-LD: Person (schema.org nu are tipul "Psychologist", asa ca Person este tipul corect) + LocalBusiness pentru cabinet.
// Coordonele geo lipsesc; le adaugam cand confirmi locatia din Google Maps.
// sameAs vine din retelele afisate in footer (src/data/site.js), doar cele cu url completat.
import { site, office } from './site.js';
const social = site.ro.footer.social.filter((s) => s.url).map((s) => s.url);
const sameAs = social.length ? { sameAs: social } : {};

// Adresa exacta din footer (NAP), aceeasi cu cea din Google Business Profile; vine din office (site.js).
// Coordonele geo lipsesc: le adaugam cand confirmi locatia din Google Maps.
const address = {
  '@type': 'PostalAddress',
  streetAddress: office.street,
  addressLocality: office.locality,
  ...(office.postalCode ? { postalCode: office.postalCode } : {}),  // codul postal lipseste pana il confirm de pe certificat; campul gol nu intra in JSON-LD
  addressCountry: 'RO'
};

// Cabinet (LocalBusiness): programul afisat pe Contact, Luni – Vineri 16:00 – 20:00.
// Numele exact din Google Business Profile; ramane identic in ambele limbi, pentru NAP.
const businessName = 'Cabinet individual de psihologie Paul Lucian Szasz';
const business = (url) => ({
  '@type': 'LocalBusiness',
  name: businessName,
  url,
  telephone: '+40723333609',
  address,
  areaServed: 'Cluj-Napoca',
  openingHours: 'Mo-Fr 16:00-20:00'
});

const personRo = {
  name: 'Dr. Paul Lucian Szasz',
  jobTitle: 'Psiholog cu drept de liberă practică în Psihoterapii cognitive și comportamentale',
  url: 'https://paullucianszasz.ro/despre-mine/',
  image: '/assets/me-2.jpg',
  telephone: '+40723333609',
  email: 'paullucianszaszpsihoterapeut@gmail.com',
  memberOf: {
    '@type': 'Organization',
    name: 'Asociația de Psihoterapii Cognitive și Comportamentale din România (APCCR)',
    url: 'https://psihoterapiecbt.ro/'
  },
  address,
  areaServed: 'Cluj-Napoca',
  knowsLanguage: ['Romanian', 'English'],
  knowsAbout: [
    'Terapie cognitiv-comportamentală (CBT)',
    'Terapie Rațional-Emotivă și Comportamentală (REBT)',
    'Psihoterapie',
    'Anxietate și atacuri de panică',
    'Depresie',
    'Gestionarea furiei',
    'Stres și epuizare (burnout)',
    'Dificultăți în relații',
    'Tulburări de personalitate',
    'Terapie de cuplu',
    'Perfecționism'
  ],
  ...sameAs
};

const personEn = {
  name: 'Dr. Paul Lucian Szasz',
  jobTitle: 'Psychologist with the right to private practice in Cognitive and Behavioral Psychotherapies',
  url: 'https://paullucianszasz.ro/en/about-me/',
  image: '/assets/me-2.jpg',
  telephone: '+40723333609',
  email: 'paullucianszaszpsihoterapeut@gmail.com',
  address,
  areaServed: 'Cluj-Napoca',
  knowsLanguage: ['Romanian', 'English'],
  knowsAbout: [
    'Cognitive Behavioral Therapy (CBT)',
    'Rational Emotive and Behavioral Therapy (REBT)',
    'Psychotherapy',
    'Anxiety and panic attacks',
    'Depression',
    'Anger management',
    'Stress and burnout',
    'Relationship difficulties',
    'Personality disorders',
    'Couples therapy',
    'Perfectionism'
  ],
  ...sameAs
};

export const seo = {
  ro: {
    lang: 'ro',
    ogImage,
    siteName: 'Paul Lucian Szasz',
    defaultDesc: 'Psihoterapeut CBT și REBT în Cluj-Napoca. Ședințe în cabinet sau online. Programează o consultație inițială.',
    person: personRo,
    business: business('https://paullucianszasz.ro/contacts/'),
    pages: {
      '/': {
        title: 'Psiholog și psihoterapeut CBT în Cluj-Napoca | Paul Lucian Szasz',
        desc: 'Psiholog și psihoterapeut CBT în Cluj-Napoca. Ședințe de 50 minute, la cabinet sau online: anxietate, depresie, furie, stres. Programează o consultație.',
        canonical: '/',
        alt: '/en/'
      },
      '/psihoterapie/': {
        title: 'Psihoterapie CBT și REBT în Cluj-Napoca | Paul Lucian Szasz',
        desc: 'Terapie cognitiv-comportamentală (CBT) și Terapie Rațional-Emotivă și Comportamentală (REBT), în ședințe de 50 minute, în cabinet în Cluj-Napoca sau online.',
        canonical: '/psihoterapie/',
        alt: '/en/psychotherapy/'
      },
      '/blog/': {
        title: 'Blog — sănătate mintală, CBT și REBT | Paul Lucian Szasz',
        desc: 'Articole despre sănătate mintală, tehnici CBT și REBT și practici utile între ședințe, scrise de Dr. Paul Lucian Szasz, psihoterapeut în Cluj-Napoca.',
        canonical: '/blog/',
        alt: '/en/blog/'
      },
      '/despre-mine/': {
        title: 'Despre mine | Paul Lucian Szasz, psihoterapeut CBT Cluj-Napoca',
        desc: 'Psiholog cu drept de liberă practică în Psihoterapii cognitive și comportamentale, acreditat în registrul public al CPR. Cabinet în Cluj-Napoca și ședințe online.',
        canonical: '/despre-mine/',
        alt: '/en/about-me/'
      },
      '/contacts/': {
        title: 'Psihoterapeut CBT Cluj-Napoca — contact și programări',
        desc: `Programări Luni – Vineri, 16:00 – 20:00, la +40 723 333 609, WhatsApp sau email. Cabinet pe ${office.streetRo}, ${office.locality}, sau ședințe online.`,
        canonical: '/contacts/',
        alt: '/en/contact/'
      }
    }
  },
  en: {
    lang: 'en',
    ogImage,
    siteName: 'Paul Lucian Szasz',
    defaultDesc: 'CBT and REBT psychotherapist in Cluj-Napoca. Sessions in the office or online. Book an initial consultation.',
    person: personEn,
    business: business('https://paullucianszasz.ro/en/contact/'),
    pages: {
      '/en/': {
        title: 'CBT & REBT Psychotherapist in Cluj-Napoca | Paul Lucian Szasz',
        desc: 'Psychologist and CBT psychotherapist in Cluj-Napoca. 50-minute sessions in the office or online, for anxiety, depression, anger and stress.',
        canonical: '/en/',
        alt: '/'
      },
      '/en/psychotherapy/': {
        title: 'Cognitive Behavioral Therapy (CBT) & REBT | Paul Lucian Szasz',
        desc: 'Cognitive Behavioral Therapy (CBT) and Rational Emotive and Behavioral Therapy (REBT), in 50-minute sessions, in the Cluj-Napoca office or online.',
        canonical: '/en/psychotherapy/',
        alt: '/psihoterapie/'
      },
      '/en/blog/': {
        title: 'Blog — mental health & CBT | Paul Lucian Szasz',
        desc: 'Articles about mental health, CBT and REBT techniques, and practices you can use between sessions, by Dr. Paul Lucian Szasz, psychotherapist in Cluj-Napoca.',
        canonical: '/en/blog/',
        alt: '/blog/'
      },
      '/en/about-me/': {
        title: 'About me | Paul Lucian Szasz, CBT & REBT Psychotherapist',
        desc: 'Psychologist with the right to private practice in Cognitive and Behavioral Psychotherapies, listed in the public CPR register. Cluj-Napoca office, sessions online.',
        canonical: '/en/about-me/',
        alt: '/despre-mine/'
      },
      '/en/contact/': {
        title: 'CBT Psychotherapist Cluj-Napoca — contact and bookings',
        desc: `Bookings Monday – Friday, 16:00 – 20:00, on +40 723 333 609, WhatsApp or email. Office at ${office.streetEn}, ${office.locality}, or online sessions.`,
        canonical: '/en/contact/',
        alt: '/contacts/'
      }
    }
  }
};
