// Official public profiles of the firm. Used in the footer and in Organization JSON-LD.
export const socialProfiles = [
  {
    id: 'facebook',
    href: 'https://www.facebook.com/profile.php?id=61596906831210',
    label: {
      fr: 'Felexia Conseils sur Facebook',
      en: 'Felexia Conseils on Facebook',
      ar: 'Felexia Conseils على فيسبوك'
    }
  },
  {
    id: 'instagram',
    href: 'https://www.instagram.com/felexia_conseils/',
    label: {
      fr: 'Felexia Conseils sur Instagram',
      en: 'Felexia Conseils on Instagram',
      ar: 'Felexia Conseils على إنستغرام'
    }
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/company/145467653/',
    label: {
      fr: 'Felexia Conseils sur LinkedIn',
      en: 'Felexia Conseils on LinkedIn',
      ar: 'Felexia Conseils على لينكدإن'
    }
  }
];

export const organizationSameAs = socialProfiles.map(profile => profile.href);

export function socialProfileFor(href) {
  const value = String(href || '');
  if (/instagram\.com/i.test(value)) return socialProfiles.find(profile => profile.id === 'instagram');
  if (/facebook\.com\/profile/i.test(value)) return socialProfiles.find(profile => profile.id === 'facebook');
  if (/linkedin\.com\/company/i.test(value)) return socialProfiles.find(profile => profile.id === 'linkedin');
  return null;
}
