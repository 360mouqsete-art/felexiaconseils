import {load} from 'cheerio';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {company} from './content.mjs';
import {addAnalytics} from './analytics.mjs';
import {editorial,editorialDate,creationSections,guideBody,contentHelpers,pick} from './seo-content.mjs';
import {applyHomepage} from './homepage-direction.mjs';
import {diagnosticCallLink} from './diagnostic-call.mjs';
import {googleAggregateRating} from './google-reviews.mjs';
import {applyDirection} from './direction-pages.mjs';
import {darijaNoticeMore, darijaNoticeShort, landingDisclaimer, landingDisclaimerSlugs, officialPortals, privateNotice, privateNoticeMore, privateNoticeShort, privateNoticeSlugs} from './private-status.mjs';
import {descriptions as priceDescriptions, domiciliationIntro, priceOffers, priceShowcase, titles as priceTitles} from './formation-prices.mjs';
import {organizationSameAs, socialProfiles} from './social-profiles.mjs';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const canonicalAliases={legal:'mentions-legales',privacy:'politique-confidentialite',terms:'cgu'};
export const nonIndexable=new Set(['404','espace-client','create','rendez-vous','merci','darija']);
export const revisedSlugs=new Set(['','creation-entreprise','tarif/creation','contact',...['general','online','sarl','foreign'].map(k=>editorial[k].slug)]);
const copyCatalog=Object.assign({},...[1,2,3].map(n=>JSON.parse(readFileSync(new URL(`./translations/part-${n}.json`,import.meta.url),'utf8'))));
const translated=(s,l)=>l==='fr'?s:copyCatalog[createHash('sha1').update(s).digest('hex').slice(0,12)]?.[l];
const version=createHash('sha256').update(readFileSync(new URL('../public/seo.css',import.meta.url))).digest('hex').slice(0,12);
const imageDimensions=JSON.parse(readFileSync(new URL('./image-dimensions.json',import.meta.url),'utf8'));
const optimizedImages=JSON.parse(readFileSync(new URL('./image-optimized.json',import.meta.url),'utf8'));

export function optimizeSeo(pages){
  for(const [file,html] of Object.entries(pages)){
    if(!/^(fr|en|ar)\//.test(file))continue;
    const l=file.split('/')[0],slug=file.slice(3).replace(/(?:\/)?index\.html$/,'');
    const $=load(html),{t,a,p,section}=contentHelpers(l);
    const route=s=>`/${l}/${s?s+'/':''}`;
    const canonicalSlug=canonicalAliases[slug]||slug;
    const canonical=company.origin+route(canonicalSlug);
    // Keep service pages reachable through ordinary, localised HTML navigation.
    // Language alternatives alone do not connect a branch to its own homepage.
    const marrakechHref=route('creation-societe-marrakech');
    if(pages[`${l}/creation-societe-marrakech/index.html`]&&!$(`header a[href="${marrakechHref}"]`).length){
      const navLabel=t('Création à Marrakech','Formation in Marrakech','التأسيس بمراكش');
      $(`header [data-primary-navigation] a[href="${route('creation-entreprise')}"], header #mobile-menu a[href="${route('creation-entreprise')}"]`).each((_,el)=>{
        const link=$(el).clone();
        link.attr('href',marrakechHref).removeAttr('aria-current').text(navLabel);
        $(el).after(link);
      });
    }
    const footer=$('footer').first();
    const footerServices=[
      ['services',t('Tous nos services','All our services','جميع خدماتنا')],
      ['offres',t('Nos offres','Our offers','عروضنا')],
      ['formalites-administratives',t('Préparation du dossier','Preparing your file','إعداد الملف')],
      ['modify-company',t('Modifier ma société','Change my company','تعديل شركتي')],
      ['support',t('Accompagnement de mon entreprise','Support for my business','مواكبة مقاولتي')],
      ['tarifs',t('Tarifs','Pricing','الأسعار')]
    ].filter(([target])=>pages[`${l}/${target}/index.html`]&&!footer.find('a[href]').toArray().some(el=>$(el).attr('href')===route(target)));
    if(footer.length&&footerServices.length){
      const legalLink=footer.find('a[href]').filter((_,el)=>['mentions-legales','legal','cgu','terms'].some(target=>$(el).attr('href')===route(target))).first();
      const quickLinks=legalLink.closest('ul');
      if(quickLinks.length){
        const linkClass=quickLinks.find('a').first().attr('class')||'';
        quickLinks.append(footerServices.map(([target,label])=>`<li><a class="${esc(linkClass)}" href="${route(target)}">${esc(label)}</a></li>`).join(''));
      }else{
        const legacyLinks=footer.find('.footer-grid>div').eq(2);
        if(legacyLinks.length)legacyLinks.append(footerServices.map(([target,label])=>`<a href="${route(target)}">${esc(label)}</a>`).join(''));
        else footer.append(`<nav class="audience-footer" aria-label="${t('Nos services','Our services','خدماتنا')}"><ul class="flex flex-col gap-2.5 text-sm">${footerServices.map(([target,label])=>`<li><a class="transition-colors hover:text-brand-ocean" href="${route(target)}">${esc(label)}</a></li>`).join('')}</ul></nav>`);
      }
    }
    const guide=slug.startsWith('guides/')&&!slug.startsWith('guides/page/');
    const key=['general','online','sarl','foreign'].find(k=>editorial[k].slug===slug);
    const setIntro=value=>{$('main h1').first().nextAll('p').first().text(value);};
    const metadata=(title,description)=>{$('title').text(title);$('meta[name="description"]').attr('content',description);};

    if(slug==='creation-entreprise'){
      const c=editorial.creation;metadata(c.title[l],c.description[l]);$('main h1').text(c.h1[l]);
      const heroParagraphs=$('main >section').first().find('p');heroParagraphs.first().text(c.intro[l]);heroParagraphs.slice(1).remove();
      $('main details').eq(1).find('p').text(t('Nous étudions notamment les projets de SARL et SARL AU. Une autre forme peut être envisagée selon l’activité, les associés et l’organisation souhaitée ; le choix est examiné avec vous.','We assess SARL and single-member SARL projects in particular. Other structures may suit the activity, shareholders and intended organisation; we review the choice with you.','ندرس خصوصاً مشاريع SARL وSARL AU. وقد يلائم شكل آخر النشاط والشركاء والتنظيم المطلوب؛ ندرس الاختيار معك.'));
      $('main details').eq(3).find('p').text(t('Préparez les identités des associés et du gérant, l’activité, le nom et le siège envisagés. La liste exacte, les pouvoirs et les éventuelles formalités bancaires sont précisés selon la structure et votre dossier.','Prepare shareholder and manager identities, the activity, proposed name and registered office. The precise checklist, signing powers and any banking formalities depend on the structure and your file.','حضّر هويات الشركاء والمسيّر والنشاط والاسم والمقر المرتقبين. تُحدَّد اللائحة الدقيقة والصلاحيات والإجراءات البنكية المحتملة حسب الشكل القانوني والملف.'));
      // Replace the slogan, retaining the existing visual component.
      $('main h2').first().text(t('Créer votre société avec un accompagnement adapté','Create your company with tailored support','أسّس شركتك بمواكبة ملائمة'));
      const faq=$('main > section').last();
      faq.before(`<div class="seo-content">${creationSections(l)}<p>${a('creation-societe-marrakech','Création de société à Marrakech','Company formation in Marrakech','تأسيس شركة بمراكش')}</p><a class="felexia-action" href="${route('create')}">${t('Démarrer mon dossier','Start my project','ابدأ ملف مشروعي')}</a></div>`);
      const steps=$('main h2').filter((_,e)=>/étapes de création|formation steps|خطوات/i.test($(e).text())).first();
      if(steps.length)steps.text(t('Comment créer une entreprise au Maroc ?','How do you start a company in Morocco?','كيف تؤسّس شركة في المغرب؟'));
    }
    if(key){
      const c=editorial[key];metadata(c.seoTitle[l]+' | Felexia Conseils',c.description[l]);$('main h1').text(c.title[l]);setIntro(c.intro[l]);
      const prose=$('.prose-lg').first();
      // Preserve old fragment URLs after the editorial rewrite.
      const oldIds=prose.find('[id]').map((_,e)=>$(e).attr('id')).get();
      prose.html(guideBody(key,l));
      for(const id of oldIds){
        let target='seo-step-1';
        if(/faq/.test(id))target='seo-faq';
        else if(/pourquoi.*felexia|pret|sources/.test(id))target='seo-next';
        else if(/capital|financ|banc|changes/.test(id))target=key==='foreign'?'seo-step-4':key==='sarl'?'seo-step-2':'seo-step-5';
        else if(/statut|signature|procuration|depot|immatriculation/.test(id))target=key==='online'||key==='foreign'?'seo-step-3':'seo-step-4';
        else if(/document|piece|siege|domicil/.test(id))target=key==='foreign'?'seo-step-2':'seo-step-3';
        else if(/forme|sarl|nom|denomination|certificat/.test(id))target='seo-step-2';
        else if(/erreur|obligation|fiscal|delai|cout|apres/.test(id))target='seo-step-5';
        prose.find('#'+target).prepend(`<span class="seo-archive-anchor" id="${esc(id)}"></span>`);
      }
      const headings=prose.find('h2');
      $('aside nav ul').first().html(headings.map((_,e)=>`<li><a class="block px-3 py-1.5" href="#${$(e).parent().attr('id')}">${esc($(e).text())}</a></li>`).get().join(''));
      $('main time').attr('datetime',editorialDate).text(t('Mis à jour le 22 septembre 2026','Updated 22 September 2026','حُدّث في 22 سبتمبر 2026'));
      $('main header span').filter((_,e)=>/min de lecture|minute read|دقائق.*قراءة/.test($(e).text())).remove();
      $('main time').next('span[aria-hidden="true"]').remove();
    }
    if(slug==='tarif/creation'||slug==='tarif/domiciliation'||slug==='tarifs'){
      const pageTitle=slug==='tarifs'?priceTitles[l]:slug==='tarif/domiciliation'?t('Tarif de domiciliation à Marrakech | Felexia Conseils','Domiciliation price in Marrakech | Felexia Conseils','سعر التوطين بمراكش | Felexia Conseils'):t('Prix de création d’entreprise à Marrakech | Felexia Conseils','Company formation prices in Marrakech | Felexia Conseils','أسعار تأسيس شركة بمراكش | Felexia Conseils');
      metadata(pageTitle,priceDescriptions[l]);
      if(slug!=='tarifs')$('main h1').text(slug==='tarif/domiciliation'?t('Domiciliation à Marrakech','Domiciliation in Marrakech','التوطين بمراكش'):t('Prix de création d’entreprise à Marrakech','Company formation prices in Marrakech','أسعار تأسيس شركة بمراكش'));
      if(slug!=='tarifs')$('main').append(`<div class="seo-content">${section('comprendre-devis',['Que comprend le tarif publié ?','What does the published price include?','ماذا يشمل السعر المنشور؟'],p('La grille indique le prix HT, frais officiels compris, du certificat négatif jusqu’au registre de commerce. Prix hors taxes, TVA 20 % en sus. Le capital social n’est pas un honoraire. La SA et la SAS partent du prix affiché, selon le capital et les actionnaires. Personne physique / auto-entrepreneur : 2 000 DH HT, sans domiciliation.','The price list shows the price excluding tax, with official fees included, from the negative certificate through the trade register. Prices exclude tax, 20% VAT extra. Share capital is not a fee. SA and SAS start from the price shown, according to the capital and the shareholders. Sole trader / auto-entrepreneur: 2,000 DH excluding tax, without domiciliation.','تعرض الشبكة السعر دون احتساب الضريبة، والمصاريف الرسمية مشمولة، من الشهادة السلبية إلى السجل التجاري. الأسعار دون احتساب الضريبة، وتُضاف ضريبة القيمة المضافة بنسبة 20٪. رأس المال ليس أتعاباً. وتنطلق SA وSAS من السعر المعروض، حسب رأس المال والمساهمين. الشخص الذاتي / المقاول الذاتي: 2 000 درهم دون احتساب الضريبة، بدون توطين.')+`<p>${a('tarifs','Voir la grille complète','See the full price list','اطلعوا على الشبكة كاملة')} · ${a('creation-entreprise','Voir l’accompagnement à la création','Explore company formation support','اطّلع على مواكبة التأسيس')}</p>`)}</div>`);
    }
    if(slug===''){
      metadata(t('Création de société à Marrakech | Felexia Conseils','Company formation in Marrakech | Felexia Conseils','تأسيس شركة بمراكش | Felexia Conseils'),t('Création de société, domiciliation et modification au Maroc, depuis un cabinet à Marrakech. Entrepreneurs, MRE et investisseurs : présentez votre projet.','Company formation, domiciliation and company changes in Morocco, from a firm in Marrakech. Entrepreneurs, Moroccans abroad and investors: tell us about your project.','تأسيس الشركات والتوطين وتعديلها في المغرب، من مكتب بمراكش. رواد الأعمال ومغاربة العالم والمستثمرون: اعرضوا مشروعكم.'));
      $('main h1').text(t('Créez et développez votre entreprise à Marrakech','Form and grow your company in Marrakech','أسّسوا وطوّروا شركتكم بمراكش'));
      $('main').append(`<div class="seo-content">${section('reperes-creation',['Votre projet de création, de la réflexion au dossier','Your formation project, from decisions to documents','مشروع تأسيسك، من الفكرة إلى الملف'],p('Entrepreneur au Maroc, MRE ou investisseur : préparez vos choix avec un cabinet et avancez avec des repères clairs. Retrouvez notre accompagnement et les guides utiles selon votre situation.','Entrepreneur in Morocco, Moroccan abroad or investor: prepare your decisions with an advisory firm and clear guidance. Explore our support and the guides relevant to your situation.','مقاول في المغرب أو مغربي بالخارج أو مستثمر: حضّر قراراتك مع مكتب استشاري ومعلومات واضحة. اكتشف مواكبتنا والأدلة المناسبة لوضعيتك.')+`<p>${a('creation-entreprise','Création d’entreprise au Maroc','Company formation in Morocco','تأسيس شركة في المغرب')} · ${a('tarifs','Tarifs de création et de domiciliation','Formation and domiciliation prices','أسعار التأسيس والتوطين')} · ${a('guides','Tous les guides','All guides','جميع الأدلة')} · ${a('guides/creer-une-sarl-maroc','Créer une SARL','Forming a SARL','تأسيس SARL')} · ${a('guides/mre-etranger','Entreprendre depuis l’étranger','Starting from abroad','التأسيس من الخارج')}</p>`)}</div>`);
    }
    if(slug==='contact'){
      metadata(t('Création d’entreprise à Marrakech : contact | Felexia Conseils','Company formation in Marrakech: contact | Felexia Conseils','تأسيس شركة بمراكش: تواصل معنا | Felexia Conseils'),t('Rencontrez Felexia Conseils à Mabrouka, Marrakech, sur rendez-vous. Création de société au Maroc, devis et échanges par téléphone, WhatsApp ou formulaire.','Meet Felexia Conseils in Mabrouka, Marrakech, by appointment. Company formation in Morocco, tailored quotes, phone, WhatsApp and online enquiries.','قابل Felexia Conseils بمبروكة، مراكش، بموعد مسبق. تأسيس الشركات بالمغرب وعروض أسعار وتواصل بالهاتف وواتساب أو النموذج.'));
      $('main').append(`<div class="seo-content">${section('cabinet-marrakech',['Votre cabinet pour créer une entreprise à Marrakech','Your company formation adviser in Marrakech','مكتبك لمواكبة تأسيس شركة بمراكش'],p('Le cabinet Felexia Conseils est situé à Mabrouka, Marrakech. Nous recevons sur rendez-vous pour préparer votre projet, examiner les informations disponibles et convenir des prochaines étapes. Notre accompagnement s’adresse également aux entrepreneurs dans tout le Maroc et aux porteurs de projet résidant à l’étranger.','Felexia Conseils is based in Mabrouka, Marrakech. We meet by appointment to discuss your project, review available information and agree next steps. We also support entrepreneurs throughout Morocco and project owners living abroad.','يوجد مكتب Felexia Conseils بمبروكة، مراكش. نستقبلك بموعد لدراسة مشروعك والمعلومات المتاحة والاتفاق على الخطوات التالية. وتشمل مواكبتنا المقاولين في جميع أنحاء المغرب وأصحاب المشاريع المقيمين بالخارج.')+`<p>${esc(company.address)}</p>`+p('Pour préparer le rendez-vous, indiquez votre activité, votre situation actuelle et les questions à traiter. Le créneau demandé dans le formulaire reste à confirmer par le cabinet. Vous pouvez aussi commencer par un échange à distance.','To prepare the appointment, explain your activity, current circumstances and questions. A requested time in the form must be confirmed by the firm. You can also begin with a remote discussion.','لتحضير الموعد، اذكر نشاطك ووضعيتك الحالية وأسئلتك. يبقى الموعد المطلوب في النموذج رهناً بتأكيد المكتب. ويمكن البدء بتواصل عن بُعد.')+`<p>${a('rendez-vous','Préparer mon rendez-vous à Marrakech','Request my Marrakech appointment','اطلب موعداً بمراكش')} · ${a('creation-entreprise','Découvrir les démarches de création au Maroc','Explore formation steps in Morocco','اكتشف إجراءات التأسيس بالمغرب')}</p>`)}</div>`);
    }

    // Remove the inherited unverified speed promise from every translated guide.
    for(const fr of ['Créez votre entreprise au Maroc en quelques jours','Votre fiduciaire en ligne au Maroc']){
      const old=translated(fr,l);if(!old)continue;
      $('main *').contents().filter((_,n)=>n.type==='text'&&n.data.trim()===old).each((_,n)=>{n.data=fr.startsWith('Créez')?t('Préparez votre création d’entreprise au Maroc','Plan your company formation in Morocco','حضّر تأسيس شركتك في المغرب'):t('Votre cabinet de conseil au Maroc','Your advisory firm in Morocco','مكتبك الاستشاري في المغرب');});
    }
    if(guide&&!key){
      // Copied source publication dates are not Felexia publication evidence.
      $('main time').remove();
    }
    if(guide){
      $('main aside h3').each((_,e)=>$(e).closest('aside').find('p').text(t('Présentez votre projet au cabinet. Les prestations, les frais et les modalités sont précisés dans une proposition adaptée à votre dossier.','Tell the firm about your project. Services, fees and arrangements are specified in a proposal tailored to your file.','اعرض مشروعك على المكتب. تُحدَّد الخدمات والأتعاب والشروط في عرض يناسب ملفك.')));
      const target=$('.prose-lg').first();
      if(!key&&target.length)target.append(`<p>${a('creation-entreprise','Passer des démarches à un accompagnement adapté à votre projet','Turn these steps into support tailored to your project','انتقل من فهم الإجراءات إلى مواكبة مناسبة لمشروعك')}</p>`);
    }

    if(slug==='faq')metadata(t('Questions fréquentes — création et domiciliation | Felexia Conseils','Frequently asked questions — formation and domiciliation | Felexia Conseils','أسئلة شائعة — التأسيس والتوطين | Felexia Conseils'),t('Réponses de Felexia Conseils à Marrakech : création de société, domiciliation, modification et contact. Les tarifs sont publiés à part. Aucun délai n’est garanti sur cette page.','Answers from Felexia Conseils in Marrakech: company formation, domiciliation, changes and contact. Prices are published separately. No timeline is guaranteed on this page.','أجوبة Felexia Conseils بمراكش: التأسيس والتوطين والتعديل والتواصل. الأسعار منشورة على حدة. ولا يُضمن أي أجل في هذه الصفحة.'));
    if(slug==='offres')metadata(t('Accompagnements et tarifs | Felexia Conseils','Support and prices | Felexia Conseils','المواكبة والأسعار | Felexia Conseils'),t('Création et domiciliation : la grille HT est publiée. Prix hors taxes, TVA 20 % en sus. Les autres missions restent dans une proposition écrite.','Formation and domiciliation: the price list excluding tax is published. Prices exclude tax, 20% VAT extra. Other work stays in a written proposal.','التأسيس والتوطين: الشبكة دون احتساب الضريبة منشورة. الأسعار دون احتساب الضريبة، وتُضاف ضريبة القيمة المضافة بنسبة 20٪. وبقية المهام تبقى في عرض مكتوب.'));
    if(slug==='about')metadata(t('Cabinet Felexia Conseils à Marrakech | Felexia Conseils','Felexia Conseils in Marrakech | Felexia Conseils','مكتب Felexia Conseils بمراكش | Felexia Conseils'),t('Cabinet à Mabrouka, Marrakech : création d’entreprise, domiciliation et modification de société, pour les entrepreneurs, les MRE et les investisseurs.','Firm in Mabrouka, Marrakech: company formation, domiciliation and company changes for entrepreneurs, Moroccans abroad and investors.','مكتب بمبروكة، مراكش: تأسيس المقاولات والتوطين وتعديل الشركات لرواد الأعمال ومغاربة العالم والمستثمرين.'));
    if(slug==='modify-company')metadata(t('Modification de société au Maroc | Felexia Conseils','Company changes in Morocco | Felexia Conseils','تعديل الشركة بالمغرب | Felexia Conseils'),t('Modifier le gérant, le siège, le capital ou l’objet. Felexia Conseils à Marrakech prépare la décision et les formalités selon vos statuts.','Change the manager, office, capital or purpose. Felexia Conseils in Marrakech prepares the decision and formalities under your articles.','تعديل المسيّر أو المقر أو رأس المال أو الغرض. يحضّر Felexia Conseils بمراكش القرار والإجراءات حسب النظام الأساسي.'));
    if(slug==='domiciliation')metadata(t('Domiciliation d’entreprise à Marrakech | Felexia Conseils','Company domiciliation in Marrakech | Felexia Conseils','توطين المقاولة بمراكش | Felexia Conseils'),t('Domiciliation à Marrakech : 990 DH HT pour 6 mois, 1 690 DH HT pour 12 mois. Prix hors taxes, TVA 20 % en sus. Contrat loi 89-17 et réception du courrier. Felexia Conseils, Mabrouka.','Domiciliation in Marrakech: 990 DH excluding tax for 6 months, 1,690 DH excluding tax for 12 months. Prices exclude tax, 20% VAT extra. Contract under law 89-17 and mail reception. Felexia Conseils, Mabrouka.','التوطين بمراكش: 990 درهماً دون احتساب الضريبة لستة أشهر، و1 690 درهماً دون احتساب الضريبة لاثني عشر شهراً. الأسعار دون احتساب الضريبة، وتُضاف ضريبة القيمة المضافة بنسبة 20٪. عقد وفق القانون 89.17 واستلام البريد. Felexia Conseils، مبروكة.'));
    if(slug==='domiciliation'){
      $('main h1').first().text(t('Domiciliation d’entreprise à Marrakech','Business domiciliation in Marrakech','توطين المقاولة بمراكش'));
      if(!$('main #conditions-domiciliation').length)$('main h1').first().after(domiciliationIntro(l));
    }
    if((slug==='tarif/creation'||slug==='tarif/domiciliation')&&!$('main #tarifs').length)$('main h1').first().after(priceShowcase(l,{heading:false}));
    if(slug==='creation-entreprise'&&!$('main a[href*="/tarifs/"]').length)$('main').append(`<p class="seo-content"><a href="${route('tarifs')}">${t('Voir les tarifs de création et de domiciliation','See formation and domiciliation prices','اطلعوا على أسعار التأسيس والتوطين')}</a></p>`);
    const publishedPrice=t('Les tarifs de création et de domiciliation sont publiés, HT, frais officiels compris, au 10 décembre 2026. Prix hors taxes, TVA 20 % en sus.','Formation and domiciliation prices are published, excluding tax, with official fees included, as of 10 December 2026. Prices exclude tax, 20% VAT extra.','أسعار التأسيس والتوطين منشورة، دون احتساب الضريبة، والمصاريف الرسمية مشمولة، في 10 ديسمبر 2026. الأسعار دون احتساب الضريبة، وتُضاف ضريبة القيمة المضافة بنسبة 20٪.');
    for(const french of ['L’accompagnement est proposé sur devis, après étude de votre projet. Les honoraires, frais et prestations sont précisés avant votre engagement.','Les honoraires, frais administratifs, services et modalités de règlement sont précisés dans un devis avant votre engagement.']){
      const current=l==='fr'?french:translated(french,l);
      if(!current)continue;
      $('main *').contents().filter((_,node)=>node.type==='text'&&node.data.trim()===current).each((_,node)=>{node.data=publishedPrice;});
    }
    if(slug.startsWith('tarif/')){
      const quoted={fr:'Sur devis',en:'On quotation',ar:'بناءً على عرض أسعار'}[l];
      $('main span').filter((_,el)=>$(el).text().trim()===quoted).text(t('Grille publiée','Published prices','الأسعار المنشورة'));
    }
    // One visible breadcrumb and matching schema, including on service pages.
    let breadcrumb=$('main nav').filter((_,e)=>$(e).find('ol').length).first();
    const crumbs=[{name:t('Accueil','Home','الرئيسية'),url:company.origin+route('')}];
    if(slug){
      if(guide||slug==='guides/page/2')crumbs.push({name:t('Guides','Guides','الأدلة'),url:company.origin+route('guides')});
      const heading=$('main h1').first().clone();heading.find('br').replaceWith(' ');
      const crumbName=slug==='creation-entreprise'?t('Création d’entreprise','Company formation','تأسيس الشركات'):slug==='contact'?t('Contact à Marrakech','Contact in Marrakech','التواصل بمراكش'):heading.text().replace(/\s+/g,' ').trim();
      crumbs.push({name:crumbName,url:canonical});
      const markup=`<ol>${crumbs.map((c,i)=>`<li>${i===crumbs.length-1?`<span aria-current="page">${esc(c.name)}</span>`:`<a href="${new URL(c.url).pathname}">${esc(c.name)}</a>`}</li>`).join('')}</ol>`;
      if(breadcrumb.length)breadcrumb.attr('class','seo-breadcrumb').html(markup);
      else{$('main').prepend(`<nav class="seo-breadcrumb" aria-label="${t('Fil d’Ariane','Breadcrumb','مسار التصفح')}">${markup}</nav>`);breadcrumb=$('main>.seo-breadcrumb');}
    }
    const title=$('title').text(),description=$('meta[name="description"]').attr('content');
    $('link[rel="canonical"]').attr('href',canonical);
    $('link[hreflang]').remove();
    for(const lang of ['fr','en','ar'])if(pages[`${lang}/${canonicalSlug?canonicalSlug+'/':''}index.html`])$('head').append(`<link rel="alternate" hreflang="${lang}" href="${company.origin}/${lang}/${canonicalSlug?canonicalSlug+'/':''}">`);
    $('head').append(`<link rel="alternate" hreflang="x-default" href="${company.origin}/fr/${canonicalSlug?canonicalSlug+'/':''}">`);
    $('meta[name="robots"]').remove();
    if(nonIndexable.has(slug))$('head').append('<meta name="robots" content="noindex,follow">');
    const socialPhoto=$('main img').filter((_,e)=>!/logos?\//.test($(e).attr('src')||'')&&!/logo-/.test($(e).attr('src')||'')).first();
    const raw=socialPhoto.attr('src')||'';
    const image=slug==='tarifs'?'/assets/tarifs/tarifs-creation-felexia-conseils.png':!raw||slug===''||/\/mylegal\/images\/static\/|Why-you-should-get-help/i.test(raw)?'/assets/og-felexia-conseils.png':raw;
    const absoluteImage=new URL(image,company.origin).href;
    const social={'og:title':title,'og:description':description,'og:url':canonical,'og:type':guide?'article':'website','og:site_name':company.name,'og:locale':{fr:'fr_MA',en:'en_GB',ar:'ar_MA'}[l],'og:image':absoluteImage,'og:image:alt':socialPhoto.attr('alt')||'FELEXIA CONSEILS'};
    for(const [name,value]of Object.entries(social)){$(`meta[property="${name}"]`).remove();$('head').append(`<meta property="${name}" content="${esc(value)}">`);}
    for(const [name,value]of Object.entries({'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':absoluteImage})){$(`meta[name="${name}"]`).remove();$('head').append(`<meta name="${name}" content="${esc(value)}">`);}
    // Replace, never append to, the previous single ProfessionalService block.
    const org=company.origin+'/#organization',site=company.origin+'/#website';
    const graph=[{'@type':['Organization','LegalService','LocalBusiness'],'@id':org,name:company.name,url:company.origin,logo:{'@type':'ImageObject','@id':company.origin+'/#logo',url:company.origin+'/assets/logo-original.png'},image:company.origin+'/assets/logo-original.png',telephone:company.mobileInternational,email:company.email,sameAs:organizationSameAs,address:{'@type':'PostalAddress',streetAddress:'Résidence Al Ihssane, Immeuble 3, Appartement 4, Mabrouka',addressLocality:'Marrakech',postalCode:company.postalCode,addressCountry:'MA'},areaServed:[{'@type':'City',name:'Marrakech'},{'@type':'Country',name:'Morocco'}],contactPoint:[{'@type':'ContactPoint',telephone:company.mobileInternational,contactType:'telephone/whatsapp',url:'https://wa.me/'+company.whatsapp,areaServed:'MA',availableLanguage:['French','English','Arabic']},{'@type':'ContactPoint',telephone:company.officeInternational,contactType:'office',areaServed:'MA',availableLanguage:['French','English','Arabic']}]},{'@type':'WebSite','@id':site,url:company.origin,name:company.name,inLanguage:['fr','en','ar'],publisher:{'@id':org}},{'@type':'WebPage','@id':canonical+'#webpage',url:canonical,name:title,description,inLanguage:l,isPartOf:{'@id':site},about:{'@id':org}}];
    if(slug){graph.push({'@type':'BreadcrumbList','@id':canonical+'#breadcrumb',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:c.url}))});graph[2].breadcrumb={'@id':canonical+'#breadcrumb'};}
    if(guide){const article={'@type':'Article','@id':canonical+'#article',headline:$('main h1').first().text(),description,inLanguage:l,image:absoluteImage,mainEntityOfPage:{'@id':canonical+'#webpage'},publisher:{'@id':org}};if($('main').text().includes('Felexia Conseils'))article.author={'@id':org};if(key)article.dateModified=editorialDate;graph.push(article);}
    if(['tarifs','domiciliation','tarif/creation','tarif/domiciliation'].includes(slug))for(const offer of priceOffers(l,canonical))graph.push(offer);
    if(slug==='faq'||slug==='creation-societe-marrakech'||slug==='creation-societe-maroc-mre'){const faqPairs=[];$('main details').each((_,element)=>{const question=$(element).find('summary').first().text().replace(/\s+/g,' ').trim();const clone=$(element).clone();clone.find('summary').remove();const answer=clone.text().replace(/\s+/g,' ').trim();if(question&&answer)faqPairs.push([question,answer]);});if(faqPairs.length)graph.push({'@type':'FAQPage','@id':canonical+'#faq',mainEntity:faqPairs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))});}
    if(slug===''&&[].concat(graph[0]['@type']).includes('LegalService')&&[].concat(graph[0]['@type']).includes('LocalBusiness'))graph[0].aggregateRating=googleAggregateRating;
    $('a[data-social]').each((_,el)=>{
      const profile=socialProfiles.find(item=>item.id===$(el).attr('data-social'));
      if(!profile)return;
      $(el).attr({href:profile.href,target:'_blank',rel:'noopener','aria-label':profile.label[l]});
    });
    if((slug==='contact'||slug==='about')&&!$('main .felexia-social-row').length){
      const row=$(`<nav class="felexia-social-row"></nav>`).attr('aria-label',t('Réseaux du cabinet','The firm’s profiles','حسابات المكتب'));
      for(const profile of socialProfiles)row.append(`<a href="${esc(profile.href)}" target="_blank" rel="noopener">${esc(profile.label[l])}</a>`);
      $('main').append(row);
    }
    $('script[type="application/ld+json"]').remove();$('head').append(`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script><link rel="icon" href="/favicon.ico" sizes="any"><link rel="stylesheet" href="/seo.css?v=${version}">`);
    // De-prioritise images lower on the page; never eagerly fetch every photo.
    $('main img').slice(1).removeAttr('fetchpriority').attr({loading:'lazy',decoding:'async'});
    if(!slug)$('main img').removeAttr('fetchpriority').attr('loading','lazy');
    $('img').each((_,e)=>{const original=$(e).attr('src');if(optimizedImages[original])$(e).attr('src',optimizedImages[original]);const size=imageDimensions[$(e).attr('src')];if(size)$(e).attr({width:String(size[0]),height:String(size[1])});});
    addAnalytics($,l,slug);
    applyDirection($, l, file);
    if(/^(fr|en|ar)\/index\.html$/.test(file)) applyHomepage($, l);
    if(slug==='contact' && !$('a.diagnostic-call').length) $('main').prepend(`<p class="diagnostic-call-row">${diagnosticCallLink(l)}</p>`);
    if(landingDisclaimerSlugs.has(slug)){
      const note=landingDisclaimer[l];
      const links=officialPortals.map(portal=>`<a href="${portal.href}">${esc(portal[l])}</a>`).join(' · ');
      const box=$(`<aside class="felexia-landing-disclaimer" role="note"><p></p><p><span></span> ${links}</p></aside>`);
      box.children('p').eq(0).text(note.text);
      box.children('p').eq(1).children('span').text(note.label+' ');
      const crumb=$('main .seo-breadcrumb, main nav').first();
      if(crumb.length)crumb.after(box);
      else $('main').prepend(box);
    }
    if(privateNoticeSlugs.has(slug)){
      const line=slug==='darija'?darijaNoticeShort:privateNoticeShort[l];
      const more=slug==='darija'?darijaNoticeMore:privateNoticeMore[l];
      const notice=$(`<p class="felexia-private-notice" role="note"><span></span><a href="#cabinet-prive"></a></p>`);
      notice.find('span').text(line);
      notice.find('a').text(more);
      const header=$('body > header').first();
      if(header.length)header.after(notice);
      else $('main').prepend(notice);
    }
    const fullNotice=$(`<p id="cabinet-prive" class="felexia-private-full"></p>`).text(privateNotice[l]);
    const pageFooter=$('footer').first();
    if(pageFooter.length)pageFooter.append(fullNotice);
    else $('body').append(fullNotice);
    const quickLabel={fr:'Devis gratuit',en:'Free quote',ar:'عرض مجاني'}[l];
    const quick=$(`<nav class="fx-mobile-actions" aria-label="WhatsApp"><a class="fx-wa" target="_blank" rel="noopener noreferrer">WhatsApp</a><a class="fx-quote"></a></nav>`);
    quick.find('.fx-wa').attr('href','https://wa.me/'+company.whatsapp);
    quick.find('.fx-quote').attr('href', slug==='creation-societe-maroc-mre' ? '#demande' : `/${l}/contact/`).text(quickLabel);
    $('body').append(quick);
    pages[file]=$.html();
  }
  return pages;
}
