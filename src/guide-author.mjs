import {company} from './content.mjs';

const linkedin = 'https://www.linkedin.com/in/my-abdelaziz-hadigui-029518136/';

export const guideAuthor = {
  photo: '/images/auteur/abdelaziz-hadigui.webp',
  linkedin,
  name: 'My Abdelaziz Hadigui',
  role: {
    fr: 'Fondateur et directeur général de Felexia Conseils, Marrakech',
    en: 'Founder and general manager of Felexia Conseils, Marrakech',
    ar: 'مؤسس ومدير عام Felexia Conseils، مراكش'
  },
  jobTitle: {
    fr: 'Fondateur et directeur général',
    en: 'Founder and general manager',
    ar: 'مؤسس ومدير عام'
  },
  sentence: {
    fr: 'Depuis plus de 15 ans, il accompagne les entrepreneurs marocains, les MRE et les investisseurs étrangers dans la création et la vie de leur société au Maroc : conseil juridique, fiscal et social.',
    en: 'For more than 15 years, he has supported Moroccan entrepreneurs, Moroccans living abroad and foreign investors in forming their company in Morocco and in its life there: legal, tax and social advice.',
    ar: 'منذ أكثر من 15 عاماً، يواكب المقاولين المغاربة ومغاربة العالم والمستثمرين الأجانب في تأسيس شركتهم بالمغرب وفي حياتها: استشارة قانونية وضريبية واجتماعية.'
  },
  education: {
    fr: 'EDBA (Università di Corsica), Master Finance (ENCG Marrakech), Licence en droit privé (Université Cadi Ayyad)',
    en: 'EDBA (Università di Corsica), Master Finance (ENCG Marrakech), Licence en droit privé (Université Cadi Ayyad)',
    ar: 'EDBA (Università di Corsica)، Master Finance (ENCG Marrakech)، إجازة في القانون الخاص (Université Cadi Ayyad)'
  },
  alt: {
    fr: 'My Abdelaziz Hadigui, fondateur de Felexia Conseils',
    en: 'My Abdelaziz Hadigui, founder of Felexia Conseils',
    ar: 'My Abdelaziz Hadigui، مؤسس Felexia Conseils'
  },
  profile: {
    fr: 'Voir le profil LinkedIn',
    en: 'View the LinkedIn profile',
    ar: 'الاطلاع على ملف LinkedIn'
  }
};

export function guideAuthorBox(lang) {
  if (!guideAuthor.photo) return '';
  const text = key => guideAuthor[key][lang] || guideAuthor[key].fr;
  return `<aside class="guide-author" role="note"><img src="${guideAuthor.photo}" alt="${text('alt')}" width="96" height="96" loading="lazy" decoding="async"><div><p><strong>${guideAuthor.name}</strong></p><p>${text('role')}</p><p>${text('sentence')}</p><p>${text('education')}</p><p><a href="${guideAuthor.linkedin}" rel="noopener" target="_blank">${text('profile')}</a></p></div></aside>`;
}

export function authorPerson(lang) {
  return {
    '@type': 'Person',
    name: guideAuthor.name,
    jobTitle: guideAuthor.jobTitle[lang] || guideAuthor.jobTitle.fr,
    worksFor: {'@type': 'Organization', name: 'Felexia Conseils'},
    image: company.origin + guideAuthor.photo,
    sameAs: guideAuthor.linkedin
  };
}
