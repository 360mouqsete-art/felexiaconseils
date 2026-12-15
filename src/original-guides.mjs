// Original Felexia guides. Facts stay qualitative: no fees, rates, delays or
// testimonials are invented. Official sources are linked at the end of each
// article. Tax-sensitive guides carry an explicit professional-review note.
import {lot1} from './guides-lot-1.mjs';
import {lot1b} from './guides-lot-1b.mjs';
import {lot1c} from './guides-lot-1c.mjs';
import {lot2a} from './guides-lot-2.mjs';
import {lot2b} from './guides-lot-2b.mjs';
import {lot3a} from './guides-lot-3.mjs';
import {lot3b} from './guides-lot-3b.mjs';
import {lot4} from './guides-lot-4.mjs';
import {lot5} from './guides-lot-5.mjs';
import {lot6} from './guides-lot-6.mjs';
import {lot7} from './guides-lot-7.mjs';
import {lot8} from './guides-lot-8.mjs';
import {lot9} from './guides-lot-9.mjs';
import {lot10} from './guides-lot-10.mjs';
import {lot11} from './guides-lot-11.mjs';
import {lot12} from './guides-lot-12.mjs';
import {lot13} from './guides-lot-13.mjs';
import {lot14} from './guides-lot-14.mjs';
import {lot15} from './guides-lot-15.mjs';
import {lot16} from './guides-lot-16.mjs';
import {lot17} from './guides-lot-17.mjs';
import {lot18} from './guides-lot-18.mjs';
import {lot19} from './guides-lot-19.mjs';
import {lot20} from './guides-lot-20.mjs';
import {lot21} from './guides-lot-21.mjs';

// dateModified stays 19 November 2026. The catalogue date and datePublished
// are the day the lot goes online.
const modified = '2026-11-19';
const lot1Published = '2026-11-19';
const lot2Published = '2026-11-20';
const lot3Published = '2026-11-21';
const lot4Published = '2026-11-27';
const lot5Published = '2026-11-28';
const lot6Published = '2026-11-29';
const lot7Published = '2026-11-30';
const lot8Published = '2026-12-02';
const lot9Published = '2026-12-03';
const lot10Published = '2026-12-03';
const lot11Published = '2026-12-04';
const lot12Published = '2026-12-05';
const lot13Published = '2026-12-06';
const lot14Published = '2026-12-06';
const lot15Published = '2026-12-09';
const lot16Published = '2026-12-09';
const lot17Published = '2026-12-10';
const lot18Published = '2026-12-11';
const lot19Published = '2026-12-11';
const lot20Published = '2026-12-12';
const lot21Published = '2026-12-15';
const cover = {
  src:'/assets/corporate/documents.jpg',
  smallSrc:'/assets/corporate/documents-small.jpg',
  width:1100,
  height:734
};

const copy = {
  questions:{fr:'Questions pratiques', en:'Practical questions', ar:'أسئلة عملية'},
  links:{fr:'Pages liées', en:'Related pages', ar:'صفحات ذات صلة'},
  sources:{fr:'Sources officielles', en:'Official sources', ar:'مصادر رسمية'},
  updated:{
    fr:'Dernière mise à jour : 19 novembre 2026. Les textes et les portails peuvent changer. Relisez la source officielle avant de décider.',
    en:'Last updated: 19 November 2026. Statutes and portals can change. Read the official source again before you decide.',
    ar:'آخر تحيين: 19 نوفمبر 2026. قد تتغير النصوص والبوابات. أعيدوا قراءة المصدر الرسمي قبل القرار.'
  },
  fiscal:{
    fr:'Sujet fiscal : ce guide ne fixe aucun taux, aucun seuil et aucun délai de déclaration. Le Code général des impôts et les lois de finances font foi. Faites vérifier votre situation auprès d’un professionnel avant d’agir.',
    en:'Tax topic: this guide sets no rate, no threshold and no filing deadline. The General Tax Code and the finance laws prevail. Have your situation checked by a professional before you act.',
    ar:'موضوع ضريبي: لا يحدد هذا الدليل أي سعر أو سقف أو أجل تصريح. المرجع هو المدونة العامة للضرائب وقوانين المالية. تحققوا من وضعيتكم لدى مهني قبل التصرف.'
  },
  caution:{
    fr:'Ce guide est informatif. Il ne remplace pas l’examen de votre dossier.',
    en:'This guide is general information. It does not replace a review of your file.',
    ar:'هذا الدليل معلومات عامة. ولا يعوّض دراسة ملفكم.'
  }
};

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function sitePath(language, path) {
  if (path.startsWith('http') || path.startsWith('/')) return path;
  return `/${language}/${path.replace(/^\/+|\/+$/g, '')}/`;
}

function inline(language, value) {
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let html = '';
  let last = 0;
  for (const match of value.matchAll(pattern)) {
    html += esc(value.slice(last, match.index));
    html += `<a href="${esc(sitePath(language, match[2]))}">${esc(match[1])}</a>`;
    last = match.index + match[0].length;
  }
  return html + esc(value.slice(last));
}

function article(language, guide) {
  const t = value => value[language];
  const sections = guide.sections.map((section, index) => {
    const paragraphs = section.paragraphs.map(paragraph => `<p>${inline(language, t(paragraph))}</p>`).join('');
    const list = section.list ? `<ul>${t(section.list).map(item => `<li>${inline(language, item)}</li>`).join('')}</ul>` : '';
    const table = section.table ? `<table><caption>${esc(t(section.table.caption))}</caption><thead><tr>${section.table.headers[language].map(cell => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead><tbody>${section.table.rows.map(row => `<tr>${row[language].map(cell => `<td>${inline(language, cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    return `<h2 id="etape-${index + 1}">${esc(t(section.heading))}</h2>${paragraphs}${table}${list}`;
  }).join('');
  const faqs = guide.faqs.map(item => `<details class="seo-faq"><summary>${esc(t(item.q))}</summary><p>${inline(language, t(item.a))}</p></details>`).join('');
  const links = guide.links.map(item => `<li><a href="${esc(sitePath(language, item.path))}">${esc(t(item.label))}</a></li>`).join('');
  const sources = guide.sources.map(item => `<li><a href="${esc(item.href)}">${esc(t(item.name))}</a></li>`).join('');
  const sourcesHeading = guide.sourcesHeading?.[language] || copy.sources[language];
  const fiscal = guide.fiscal ? `<p>${esc(copy.fiscal[language])}</p>` : '';
  const updated = guide.updated ? guide.updated[language] : copy.updated[language];
  return `${sections}<h2 id="questions">${esc(copy.questions[language])}</h2>${faqs}<h2 id="liens">${esc(copy.links[language])}</h2><ul>${links}</ul><h2 id="sources">${esc(sourcesHeading)}</h2><p>${esc(updated)}</p>${fiscal}<p>${esc(copy.caution[language])}</p><ul>${sources}</ul>`;
}

function publish(guide, language) {
  return {
    slug:guide.slug,
    category:guide.category[language],
    title:guide.title[language],
    excerpt:guide.description[language],
    metaTitle:`${guide.title[language]} | Felexia Conseils`,
    seoTitle:guide.seoTitle?.[language],
    metaDescription:guide.metaDescription?.[language] || guide.description[language],
    html:article(language, guide),
    faq:guide.faqs.map(item => ({question:item.q[language], answer:item.a[language]})),
    publicationDate:guide.publishedOn,
    modifiedDate:guide.modifiedOn || modified,
    authors:[],
    audit:true,
    cover:guide.cover
      ? {...guide.cover, alt:guide.cover.alt?.[language] || guide.title[language]}
      : {...cover, alt:guide.title[language]}
  };
}

function dated(guides, publishedOn) {
  return guides.map(guide => ({...guide, publishedOn}));
}

export function originalGuidesFor(language) {
  return [
    ...dated([...lot1, ...lot1b, ...lot1c], lot1Published),
    ...dated([...lot2a, ...lot2b], lot2Published),
    ...dated([...lot3a, ...lot3b], lot3Published),
    ...dated(lot4, lot4Published),
    ...dated(lot5, lot5Published),
    ...dated(lot6, lot6Published),
    ...dated(lot7, lot7Published),
    ...dated(lot8, lot8Published),
    ...dated(lot9, lot9Published),
    ...dated(lot10, lot10Published),
    ...dated(lot11, lot11Published),
    ...dated(lot12, lot12Published),
    ...dated(lot13, lot13Published),
    ...dated(lot14, lot14Published),
    ...dated(lot15, lot15Published),
    ...dated(lot16, lot16Published),
    ...dated(lot17, lot17Published),
    ...dated(lot18, lot18Published),
    ...dated(lot19, lot19Published),
    ...dated(lot20, lot20Published),
    ...dated(lot21, lot21Published)
  ].map(guide => publish(guide, language));
}
