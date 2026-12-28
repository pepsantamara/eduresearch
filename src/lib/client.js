import cv from '../data/cv.json';

const strings = {
  es: {
    skip:'Saltar al contenido', navCareer:'Trayectoria', navProjects:'Proyectos',navPublications:'Publicaciones',navEvents:'Congresos',navContact:'Contacto',
    heroTop:'Investigación · Docencia · Transferencia',exploreResearch:'Explorar investigación',getInTouch:'Colaborar y contactar',researchFocus:'Áreas de investigación',
    kpiProjects:'Proyectos competitivos',kpiProjectsNote:'Excluye ayuda de movilidad',kpiPublications:'Referencias depuradas',kpiPublicationsNote:'Excluye la referencia de 2027',
    kpiPeriods:'Registro único de tramo',kpiPeriodsNote:'Total de tramos pendiente de confirmar',kpiMobility:'Estancia registrada',kpiMobilityNote:'Más una ayuda de movilidad',
    metricSource:'Fuente: CVN UCLM · 28/12/2026 · Cómputos sobre los registros publicados en esta web.',metricMethod:'Criterios de cómputo ›',
    careerKicker:'Perfil académico',careerTitle:'Trayectoria y cargos',careerIntro:'Una trayectoria al servicio de la equidad educativa, la formación y la cooperación internacional.',
    education:'Formación académica',mobility:'Movilidad investigadora', all:'Todos', teaching:'Docencia', management:'Gestión y asociaciones',international:'Consultoría internacional',dateUnknown:'Fecha no consignada',
    projectsKicker:'Investigación aplicada',projectsTitle:'Proyectos y transferencia',projectsIntro:'Investigación competitiva, colaboración institucional y transferencia de conocimiento.',
    competitive:'Proyectos competitivos',transfer:'Contratos y convenios',searchProjects:'Buscar proyectos',projectPlaceholder:'Título, entidad, financiación…',scope:'Ámbito',moreProjects:'Ver más proyectos',
    fundingDisclaimer:'Las cuantías son las totales consignadas en el CVN, no ingresos personales. El rol se muestra según la información disponible.',
    institution:'Entidad',funder:'Financiación',role:'Rol consignado',duration:'Duración',amount:'Cuantía total (CVN)',unknown:'No consta',mobilityAid:'Ayuda de movilidad',
    publicationsKicker:'Producción y conocimiento',publicationsTitle:'Publicaciones',publicationsIntro:'Consulta las referencias por año, tipo y fuente de impacto; abre los detalles para exportar la cita.',
    searchPublications:'Buscar publicaciones',publicationPlaceholder:'Título, autor, revista, DOI…',year:'Año',type:'Tipología',impact:'Fuente de impacto',reset:'Limpiar filtros',morePublications:'Ver más publicaciones',
    publicationsDisclaimer:'Fuente de impacto tal como figura en el CVN; no refleja necesariamente la indexación vigente. Citas orientativas; revisa la referencia original.',
    article:'Artículo',editorial:'Editorial / presentación',chapter:'Capítulo',book:'Libro / monografía',divulgation:'Divulgación',review:'Reseña',thesis:'Tesis',proceedings:'Actas',other:'Otros',noImpact:'Sin fuente consignada',
    forthcoming:'Fecha futura · no contabilizada',preprint:'Preprint · confirmar versión',details:'Ver detalles',openLink:'Consultar fuente ›',publicationDetail:'Detalle de la publicación',
    authors:'Autoría consignada',venue:'Revista / obra',publisher:'Editorial',volume:'Volumen / número',pages:'Páginas',citation:'Cita orientativa APA',copyAPA:'Copiar APA',copyBib:'Copiar BibTeX',copyLink:'Copiar enlace',copied:'Copiado al portapapeles',copyFailed:'No se pudo copiar. Selecciona y copia manualmente.',
    citationWarning:'Cita generada a partir del CVN. Comprueba los apellidos, el orden de autoría y los editores antes de utilizarla.',sourceRecord:'Registro(s) CVN',
    eventsKicker:'Conocimiento compartido',eventsTitle:'Congresos y divulgación',eventsIntro:'Ponencias invitadas, participación científica y acciones de divulgación en distintas instituciones y países.',
    keynote:'Ponencia invitada / Keynote',general:'Participación general',searchEvents:'Buscar actividad',eventPlaceholder:'Título o evento…',country:'País',city:'Ciudad',moreEvents:'Ver más actividades',congress:'Congreso',outreach:'Divulgación',
    contactKicker:'Construir juntos',contactTitle:'Servicios y colaboración',contactIntro:'Abierto a colaboraciones científicas, formación, evaluación y transferencia con instituciones educativas.',
    institutionalEmail:'Correo institucional',copyEmail:'Copiar email',sendMessage:'Enviar una consulta',formFallback:'Si el formulario aún no está configurado, abrirá tu cliente de correo.',formActive:'Envía una consulta a través del servicio de formulario configurado.',
    name:'Nombre',email:'Correo electrónico',subject:'Asunto',message:'Mensaje',formPrivacy:'Tus datos se usan para responder a esta consulta. No envíes información sensible. Si se configura un proveedor externo, el envío se procesa mediante dicho servicio.',
    consent:'Acepto el tratamiento de mis datos para responder a la consulta.',send:'Enviar consulta',sendPending:'Enviando…',sendOK:'Consulta enviada. Gracias por contactar.',sendError:'No se pudo enviar. Inténtalo de nuevo o utiliza el correo institucional.',
    mailOpened:'Se ha preparado un correo. Revísalo y envíalo desde tu aplicación de correo.',askService:'Consultar colaboración',dataCriteria:'Fuente y criterios de depuración de los datos',footerSource:'CVN actualizado a 28/12/2026.',
    empty:'No hay resultados con los filtros seleccionados.',results:'resultados',showing:'mostrando',futureYear:'Fecha futura',notPublished:'Referencia no contabilizada en el indicador de publicaciones.'
  },
  en: {
    skip:'Skip to content',navCareer:'Career',navProjects:'Projects',navPublications:'Publications',navEvents:'Events',navContact:'Contact',
    heroTop:'Research · Teaching · Knowledge transfer',exploreResearch:'Explore research',getInTouch:'Collaborate and contact',researchFocus:'Research areas',
    kpiProjects:'Competitive projects',kpiProjectsNote:'Excludes mobility grant',kpiPublications:'Cleaned references',kpiPublicationsNote:'Excludes the 2027 reference',
    kpiPeriods:'Unique research period record',kpiPeriodsNote:'Total research periods to be confirmed',kpiMobility:'Recorded research stay',kpiMobilityNote:'Plus one mobility grant',
    metricSource:'Source: UCLM CVN · 28 Dec 2026 · Counts calculated from records displayed on this site.',metricMethod:'Counting criteria ›',
    careerKicker:'Academic profile',careerTitle:'Career and positions',careerIntro:'A career dedicated to educational equity, professional development and international cooperation.',
    education:'Academic qualifications',mobility:'Research mobility',all:'All',teaching:'Teaching',management:'Management and associations',international:'International consulting',dateUnknown:'Date not recorded',
    projectsKicker:'Applied research',projectsTitle:'Projects and knowledge transfer',projectsIntro:'Competitive research, institutional collaboration and knowledge transfer.',
    competitive:'Competitive projects',transfer:'Contracts and agreements',searchProjects:'Search projects',projectPlaceholder:'Title, organisation, funding…',scope:'Scope',moreProjects:'Show more projects',
    fundingDisclaimer:'Amounts are the total figures recorded in the CVN, not personal income. Roles are displayed according to the available information.',
    institution:'Institution',funder:'Funder',role:'Recorded role',duration:'Duration',amount:'Total amount (CVN)',unknown:'Not recorded',mobilityAid:'Mobility grant',
    publicationsKicker:'Research and knowledge',publicationsTitle:'Publications',publicationsIntro:'Browse references by year, type and impact source; open details to export a citation.',
    searchPublications:'Search publications',publicationPlaceholder:'Title, author, journal, DOI…',year:'Year',type:'Type',impact:'Impact source',reset:'Clear filters',morePublications:'Show more publications',
    publicationsDisclaimer:'Impact source as stated in the CVN; it may not reflect current indexing. Citations are provisional; check the original reference.',
    article:'Article',editorial:'Editorial / introduction',chapter:'Book chapter',book:'Book / monograph',divulgation:'Science communication',review:'Review',thesis:'Thesis',proceedings:'Proceedings',other:'Other',noImpact:'No source recorded',
    forthcoming:'Future-dated · excluded from count',preprint:'Preprint · final version unconfirmed',details:'View details',openLink:'View source ›',publicationDetail:'Publication details',
    authors:'Recorded authors',venue:'Journal / work',publisher:'Publisher',volume:'Volume / issue',pages:'Pages',citation:'Provisional APA citation',copyAPA:'Copy APA',copyBib:'Copy BibTeX',copyLink:'Copy link',copied:'Copied to clipboard',copyFailed:'Could not copy. Select and copy the text manually.',
    citationWarning:'Citation generated from the CVN. Check surnames, authorship order and editors before use.',sourceRecord:'CVN record(s)',
    eventsKicker:'Shared knowledge',eventsTitle:'Conferences and outreach',eventsIntro:'Invited talks, scientific participation and outreach activities in different institutions and countries.',
    keynote:'Invited talk / Keynote',general:'General participation',searchEvents:'Search activities',eventPlaceholder:'Title or event…',country:'Country',city:'City',moreEvents:'Show more activities',congress:'Conference',outreach:'Outreach',
    contactKicker:'Working together',contactTitle:'Services and collaboration',contactIntro:'Open to scientific collaborations, training, evaluation and knowledge transfer with educational institutions.',
    institutionalEmail:'Institutional email',copyEmail:'Copy email',sendMessage:'Send an enquiry',formFallback:'If the form is not configured, it will open your email client.',formActive:'Submit an enquiry via the configured form service.',
    name:'Name',email:'Email address',subject:'Subject',message:'Message',formPrivacy:'Your details are used to respond to your enquiry. Do not send sensitive information. If an external provider is configured, it processes the submission.',
    consent:'I agree to the processing of my data to respond to this enquiry.',send:'Send enquiry',sendPending:'Sending…',sendOK:'Enquiry sent. Thank you for getting in touch.',sendError:'Could not send. Please retry or use the institutional email.',
    mailOpened:'An email has been prepared. Review and send it from your email application.',askService:'Enquire about collaboration',dataCriteria:'Data sources and cleaning criteria',footerSource:'CVN updated 28 December 2026.',
    empty:'No results match the selected filters.',results:'results',showing:'showing',futureYear:'Future-dated',notPublished:'Reference excluded from the publications indicator.'
  }
};

const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const fold=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const distinct=xs=>[...new Set(xs.filter(x=>x!=null&&x!==''))];
const getSaved=key=>{try{return localStorage.getItem(key)}catch{return null}};
const save=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
let lang=getSaved('cv-lang')==='en'?'en':'es';
let career='all', project='competitive', eventMode='all';
let limits={project:6,publication:10,event:9};
let lastPublication=null;
const t=key=>strings[lang][key]??key;
const local=obj=>obj?.[lang]??obj?.es??obj??'';
const localizedDate=d=>d?new Intl.DateTimeFormat(lang==='es'?'es-ES':'en-GB',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z')):t('dateUnknown');
const euros=n=>n==null?t('unknown'):new Intl.NumberFormat(lang==='es'?'es-ES':'en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:n%1?2:0}).format(n);
const terms=(row,query)=>fold(Object.values(row).flat(2).join(' ')).includes(fold(query.trim()));
const empty=()=>`<div class="empty">${esc(t('empty'))}</div>`;
const statusCount=(id,records,limit)=>$(id).textContent=`${records.length} ${t('results')}${records.length>limit?` · ${t('showing')} ${limit}`:''}`;
const buttonMore=(id,n,lim)=>$(id).hidden=n<=lim;
const categories=(id,options,value,handler)=>{
 const parent=$(id);
 parent.innerHTML=options.map(k=>`<button type="button" aria-pressed="${value===k}" data-option="${esc(k)}">${esc(t(k))}</button>`).join('');
 parent.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>handler(button.dataset.option)));
};
const setOptions=(id,options, labelFn=x=>x)=>{
 const sel=$(id), value=sel.value;
 sel.replaceChildren(new Option(t('all'),'all'),...options.map(v=>new Option(labelFn(v),v)));
 sel.value=options.map(String).includes(value)?value:'all';
};
const roleText=role=>{
 if(lang==='es')return role;
 if(role.includes('Única persona'))return 'Only person listed in the CVN PI/co-PI field';
 if(role.includes('Equipo consignado'))return 'Listed research team; individual role not specified';
 if(role.includes('Beneficiario'))return 'Recorded mobility grant recipient';
 if(role.includes('Miembro del equipo'))return 'Research team member; named PIs: Pedro Ricardo Álvarez Pérez and David López Aguilar.';
 return role;
};
const scopeText=s=>lang==='en'?({'Autonómica':'Regional','Nacional':'National','Unión Europea':'European Union','Otros':'Other','Internacional no UE':'International (non-EU)'})[s]||s:s;
const countryText=s=>lang==='en'?({'España':'Spain','México':'Mexico','Alemania':'Germany','Bélgica':'Belgium','Reino Unido':'United Kingdom','Italia':'Italy','Finlandia':'Finland','Austria':'Austria','Colombia':'Colombia','Portugal':'Portugal'})[s]||s:s;

function renderCareer(){
 categories('career-filters',['all','teaching','management','international'],career,v=>{career=v;renderCareer()});
 const items=cv.timeline.filter(x=>career==='all'||x.category===career).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 $('timeline').innerHTML=items.map(x=>`<article class="timeline-item"><span class="date">${esc(x.date?localizedDate(x.date):t('dateUnknown'))} · ${esc(t(x.category))}</span><h3>${esc(local(x.title))}</h3><div class="org">${esc(x.organization)}</div><p>${esc(local(x.description))}</p></article>`).join('')||empty();
 $('education-list').innerHTML=cv.education.map(e=>`<div class="compact-row"><span>${esc(e.date.slice(0,4))}</span><div><strong>${esc(e.title)}</strong><small>${esc(e.institution)}${e.note?' · '+esc(e.note):''}</small></div></div>`).join('');
 const stays=cv.mobility.map(e=>`<div class="compact-row"><span>${esc(e.start.slice(0,4))}</span><div><strong>${esc(e.institution)} · ${esc(e.city)}, ${esc(countryText(e.country))}</strong><small>${esc(e.type)} · ${esc(e.topic)}</small></div></div>`);
 const aid=cv.projects.filter(x=>x.kind==='mobility').map(e=>`<div class="compact-row"><span>${esc(e.start.slice(0,4))}</span><div><strong>${esc(e.title)}</strong><small>${esc(t('mobilityAid'))} · ${esc(euros(e.amountEUR))}</small></div></div>`);
 $('mobility-list').innerHTML=[...stays,...aid].join('');
}
function renderProjects(){
 categories('project-tabs',['competitive','transfer'],project,v=>{project=v;limits.project=6;$('project-scope').value='all';renderProjects()});
 const all=cv.projects.filter(x=>x.category===project);
 setOptions('project-scope',distinct(all.map(x=>x.scope)).sort(),scopeText);
 const q=$('project-search').value, scope=$('project-scope').value;
 const filtered=all.filter(x=>(scope==='all'||x.scope===scope)&&terms(x,q)).sort((a,b)=>(b.start||'').localeCompare(a.start||''));
 $('projects-grid').innerHTML=filtered.slice(0,limits.project).map(x=>`<article class="project-card"><div class="card-top"><span class="badge">${esc(x.kind==='mobility'?t('mobilityAid'):scopeText(x.scope))}</span><span class="card-date">${esc(x.start?.slice(0,4)||t('unknown'))}</span></div><h3>${esc(x.title)}</h3><dl class="project-data">${[['institution',x.institution],['funder',x.funder],['role',roleText(x.role)],['duration',x.duration]].map(([k,v])=>`<div><dt>${esc(t(k))}</dt><dd>${esc(v&&v!=='-'?v:t('unknown'))}</dd></div>`).join('')}</dl><div class="project-money">${esc(euros(x.amountEUR))}<small>${esc(t('amount'))}</small></div>${x.note?`<p class="note">${esc(x.note)}</p>`:''}</article>`).join('')||empty();
 statusCount('project-count',filtered,limits.project);buttonMore('project-more',filtered.length,limits.project);
}
function publicationTags(p){
 return `<span class="badge">${esc(t(p.type))}</span>${p.impact?`<span class="badge">${esc(p.impact)}</span>`:''}${p.status!=='cvn'?`<span class="badge accent-badge">${esc(t(p.status))}</span>`:''}`;
}
function validLink(p){try{const u=new URL(p.url);return ['https:','http:'].includes(u.protocol)&&u.hostname?p.url:null}catch{return null}}
function renderPublications(){
 setOptions('publication-year',distinct(cv.publications.map(x=>String(x.year))).sort((a,b)=>+b-+a));
 setOptions('publication-type',distinct(cv.publications.map(x=>x.type)),t);
 setOptions('publication-impact',distinct(cv.publications.map(x=>x.impact||'noImpact')),x=>x==='noImpact'?t(x):x);
 const q=$('publication-search').value,y=$('publication-year').value,k=$('publication-type').value,i=$('publication-impact').value;
 const records=cv.publications.filter(p=>(y==='all'||+y===p.year)&&(k==='all'||k===p.type)&&(i==='all'||i===(p.impact||'noImpact'))&&terms(p,q));
 $('publication-list').innerHTML=records.slice(0,limits.publication).map(p=>`<article class="pub-row"><time class="pub-year" datetime="${p.year}">${p.year}</time><div class="pub-content"><h3>${esc(p.title)}</h3><p>${esc(p.authors.join('; '))}</p><p class="pub-venue">${esc([p.venue||p.publisher,p.volume,p.pages].filter(Boolean).join(' · '))}</p><div class="pub-tags">${publicationTags(p)}</div></div><div class="pub-actions"><button class="button secondary pub-details" type="button" data-publication="${esc(p.id)}">${esc(t('details'))} ›</button>${validLink(p)?`<a target="_blank" rel="noopener noreferrer" href="${esc(validLink(p))}">${esc(t('openLink'))}</a>`:''}</div></article>`).join('')||empty();
 $('publication-list').querySelectorAll('[data-publication]').forEach(b=>b.onclick=()=>openPublication(b.dataset.publication));
 statusCount('publication-count',records,limits.publication);buttonMore('publication-more',records.length,limits.publication);
}
function formatAPA(p){
 const names=p.authorNames.map(a=>`${a.family}, ${a.given.split(/\s+/).filter(Boolean).map(x=>x[0]+'.').join(' ')}`);
 const authors=names.length>1?names.slice(0,-1).join(', ')+', & '+names.at(-1):names[0];
 const title=p.title.replace(/\.$/,'');
 const venue=[p.venue,p.volume,p.pages].filter(Boolean).join(', ');
 let body=p.type==='chapter'||p.type==='proceedings'?`${title}. In ${p.venue||''}${p.pages?` (pp. ${p.pages})`:''}.${p.publisher?' '+p.publisher+'.':''}`:
 p.type==='book'?`${title}.${p.publisher?' '+p.publisher+'.':''}`:`${title}.${venue?' '+venue+'.':''}`;
 return `${authors} (${p.year}). ${body}${p.doi?' https://doi.org/'+p.doi:validLink(p)?' '+p.url:''}`;
}
function formatBib(p){
 const type=({article:'article',editorial:'article',chapter:'incollection',book:'book',thesis:'phdthesis',proceedings:'inproceedings',review:'misc',divulgation:'misc',other:'misc'})[p.type]||'misc';
 const fields={author:p.authorNames.map(a=>a.family+', '+a.given).join(' and '),title:p.title,year:String(p.year)};
 if(p.venue)fields[type==='article'?'journal':type==='incollection'||type==='inproceedings'?'booktitle':type==='phdthesis'?'school':'howpublished']=p.venue;
 for(const [k,v] of Object.entries({publisher:p.publisher,volume:p.volume,pages:p.pages?.replace('–','--'),doi:p.doi,url:validLink(p),isbn:p.isbn,issn:p.issn}))if(v)fields[k]=v;
 const cleanBib=v=>String(v).replace(/[{}]/g,'').replace(/\\/g,'');
 return '@'+type+'{sanchezSantamaria'+p.year+p.id.replace('pub-','')+',\n'+Object.entries(fields).map(([k,v])=>'  '+k+' = {'+cleanBib(v)+'}').join(',\n')+'\n}';
}
let toastTimer;
function notify(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3200)}
async function copyText(value){try{await navigator.clipboard.writeText(value);notify(t('copied'));}catch{const el=document.createElement('textarea');el.value=value;el.style.position='fixed';el.style.opacity='0';document.body.appendChild(el);el.select();let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();notify(t(ok?'copied':'copyFailed'))}}
function openPublication(id){
 const p=cv.publications.find(x=>x.id===id);if(!p)return;
 lastPublication=id;
 const rows=[['year',p.year],['venue',p.venue],['publisher',p.publisher],['volume',p.volume],['pages',p.pages],['impact',p.impact],['DOI',p.doi],['ISBN',p.isbn],['ISSN',p.issn],['sourceRecord',p.sourceRecords.join(', ')]];
 $('dialog-content').innerHTML=`<div class="dialog-content"><div class="pub-tags">${publicationTags(p)}</div><h2 id="dialog-title">${esc(p.title)}</h2><p>${esc(p.authors.join('; '))}</p><dl class="dialog-meta">${rows.filter(([,v])=>v).map(([k,v])=>`<div><dt>${esc(t(k))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${p.note?`<p class="note">${esc(p.note)}</p>`:''}${p.status!=='cvn'?`<p class="note">${esc(t('notPublished'))}</p>`:''}<div class="citation-box"><strong>${esc(t('citation'))}</strong><p id="apa-text">${esc(formatAPA(p))}</p></div><div class="citation-actions"><button class="button primary" id="copy-apa">${esc(t('copyAPA'))}</button><button class="button secondary" id="copy-bib">${esc(t('copyBib'))}</button>${validLink(p)?`<a class="button secondary" href="${esc(validLink(p))}" target="_blank" rel="noopener noreferrer">${esc(t('openLink'))}</a>`:''}</div><p class="fineprint">${esc(t('citationWarning'))}</p></div>`;
 $('copy-apa').onclick=()=>copyText(formatAPA(p));$('copy-bib').onclick=()=>copyText(formatBib(p));
 if(!$('publication-dialog').open)$('publication-dialog').showModal();
}
function renderEvents(){
 categories('event-tabs',['all','keynote','general'],eventMode,v=>{eventMode=v;limits.event=9;renderEvents()});
 const all=cv.events.filter(e=>eventMode==='all'||e.mode===eventMode);
 setOptions('event-country',distinct(all.map(e=>e.country)).sort(),countryText);
 const country=$('event-country').value;
 setOptions('event-city',distinct(all.filter(e=>country==='all'||e.country===country).map(e=>e.city)).sort());
 const city=$('event-city').value,q=$('event-search').value;
 const items=all.filter(e=>(country==='all'||e.country===country)&&(city==='all'||e.city===city)&&terms(e,q));
 $('event-grid').innerHTML=items.slice(0,limits.event).map(e=>`<article class="event-card"><div class="card-top"><span class="badge ${e.mode==='keynote'?'accent-badge':''}">${esc(e.mode==='keynote'?t('keynote'):t(e.type))}</span><time class="card-date" datetime="${esc(e.date)}">${esc(localizedDate(e.date))}</time></div><h3>${esc(e.title)}</h3><p>${esc(e.event)}</p><p class="event-location">${esc([e.city,countryText(e.country)].filter(Boolean).join(' · '))}</p></article>`).join('')||empty();
 statusCount('event-count',items,limits.event);buttonMore('event-more',items.length,limits.event);
}
function renderServices(){
 $('services-list').innerHTML=cv.services.map((s,i)=>`<article class="service"><span class="service-icon" aria-hidden="true">${['◎','›','+','◇'][i]}</span><h3>${esc(local(s.title))}</h3><p>${esc(local(s.description))}</p><button class="text-btn" type="button" data-service="${esc(s.id)}">${esc(t('askService'))} ›</button></article>`).join('');
 $('services-list').querySelectorAll('[data-service]').forEach(b=>b.onclick=()=>{const s=cv.services.find(s=>s.id===b.dataset.service);$('contact-subject').value=local(s.title);$('contact-form').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});$('contact-name').focus({preventScroll:true})});
}
function renderMethods(){
 const c=cv.projects.filter(x=>x.category==='competitive'&&x.kind==='project').length, tr=cv.projects.filter(x=>x.category==='transfer').length;
 const count=cv.publications.filter(x=>x.status==='cvn').length;
 const a=lang==='es'?
 [`Fuente: CVN FECYT de la UCLM, exportado el 28/12/2026. No se publica el PDF original ni datos privados.`,
 `Proyectos: ${c} competitivos (excluida una ayuda de movilidad) y ${tr} contratos/convenios. Se excluyó una probable duplicación competitiva y un contrato duplicado exacto. Importes totales del CVN; no ingresos personales.`,
 `Publicaciones: de los ${cv.meta.publicationSourceCount} registros de producción científica, se conservan ${cv.publications.length}; ${cv.meta.publicationMergedCount} agrupados y ${cv.meta.publicationExcludedCount} descartados por insuficiencia bibliográfica o por no constituir una publicación identificable. ${count} referencias sin fecha futura. Incluye distintos tipos de producción, no solo artículos.`,
 `Tramos: dos entradas idénticas registradas el 10/11/2022; se muestra un registro único, no un número confirmado de sexenios. Debe contrastarse con el certificado oficial.`,
 `Movilidad: una estancia posdoctoral explicitada en el CVN y una ayuda José Castillejo. La ayuda no se equipara automáticamente a una segunda estancia.`,
 `Indexación, autoría y títulos proceden del CVN. Se han localizado versiones definitivas y enlaces de varias referencias; no se ha verificado el estado HTTP de todos. Las citas de los registros importados pueden requerir completar autores, editores e identificadores.`,
 `Los títulos bibliográficos, nombres de entidades y algunos campos curriculares se mantienen en el idioma de la fuente.`] :
 [`Source: UCLM FECYT CVN exported 28 December 2026. The original PDF and private data are not published.`,
 `Projects: ${c} competitive projects (excluding a mobility grant) and ${tr} contracts/agreements. One probable duplicate project and one exact duplicate contract were excluded. Amounts are CVN totals, not personal income.`,
 `Publications: ${cv.publications.length} of ${cv.meta.publicationSourceCount} scientific output records retained; ${cv.meta.publicationMergedCount} merged and ${cv.meta.publicationExcludedCount} excluded due to insufficient metadata or not being an identifiable publication. ${count} references excluding the future-dated item. Includes multiple output types, not only articles.`,
 `Research periods: two identical entries dated 10 November 2022; one unique record is shown, not a confirmed total. Verify against the official certificate.`,
 `Mobility: one explicit postdoctoral stay and one José Castillejo mobility grant. A grant is not automatically counted as a second stay.`,
 `Indexing, titles and authorship are taken from the CVN. Final versions and links were located for selected references; not all HTTP statuses were verified. Imported citations may require additional authors, editors or identifiers.`,
 `Bibliographic titles, institutional names and some CV fields remain in the source language.`];
 $('methods-content').innerHTML='<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
}

function translate(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
 document.querySelectorAll('[data-placeholder]').forEach(el=>el.placeholder=t(el.dataset.placeholder));
 document.querySelector('[data-dynamic="role"]').textContent=local(cv.profile.title);
 document.querySelector('[data-dynamic="faculty"]').textContent=local(cv.profile.faculty);
 document.querySelector('[data-dynamic="summary"]').textContent=local(cv.profile.summary);
 $('focus-list').innerHTML=local(cv.profile.interests).map((x,i)=>`<div class="focus-row"><span class="focus-icon" aria-hidden="true">${['+','›','◎','◇','≋'][i]}</span><span>${esc(x)}</span></div>`).join('');
 $('role-list').innerHTML=(lang==='es'?cv.profile.roles:cv.profile.rolesEn).map(r=>'<p>'+esc(r)+'</p>').join('');
 $('form-description').textContent=t($('contact-form').dataset.formspree||$('contact-form').dataset.web3?'formActive':'formFallback');
 renderCareer();renderProjects();renderPublications();renderEvents();renderServices();renderMethods();
 if(lastPublication&&$('publication-dialog').open)openPublication(lastPublication);
}
function updateTheme(){const dark=document.documentElement.dataset.theme==='dark';$('theme-toggle').setAttribute('aria-pressed',String(dark));$('theme-toggle').firstElementChild.textContent=dark?'☼':'◐'}
$('theme-toggle').onclick=()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';save('cv-theme',document.documentElement.dataset.theme);updateTheme()};
updateTheme();
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;save('cv-lang',lang);translate()});
$('nav-toggle').onclick=()=>{const nav=$('primary-nav');const open=nav.classList.toggle('open');$('nav-toggle').setAttribute('aria-expanded',String(open))};
$('primary-nav').querySelectorAll('a').forEach(a=>a.onclick=()=>{$('primary-nav').classList.remove('open');$('nav-toggle').setAttribute('aria-expanded','false')});
$('dialog-close').onclick=()=>$('publication-dialog').close();
$('publication-dialog').addEventListener('click',e=>{if(e.target===$('publication-dialog'))$('publication-dialog').close()});
$('publication-dialog').addEventListener('close',()=>lastPublication=null);
for(const [id,kind,renderer] of [['project-search','project',renderProjects],['project-scope','project',renderProjects],['publication-search','publication',renderPublications],['publication-year','publication',renderPublications],['publication-type','publication',renderPublications],['publication-impact','publication',renderPublications],['event-search','event',renderEvents],['event-country','event',renderEvents],['event-city','event',renderEvents]]){
 $(id).addEventListener(id.endsWith('search')?'input':'change',()=>{limits[kind]=kind==='project'?6:kind==='publication'?10:9;renderer()});
}
$('project-more').onclick=()=>{limits.project+=6;renderProjects()};
$('publication-more').onclick=()=>{limits.publication+=10;renderPublications()};
$('event-more').onclick=()=>{limits.event+=9;renderEvents()};
$('publication-reset').onclick=()=>{ $('publication-search').value='';for(const id of ['publication-year','publication-type','publication-impact'])$(id).value='all';limits.publication=10;renderPublications() };
$('copy-email').onclick=()=>copyText(cv.profile.email);
$('contact-form').addEventListener('submit',async e=>{
 e.preventDefault();const f=e.currentTarget, fd=new FormData(f), status=$('form-status'), submit=$('form-submit');
 if(fd.get('website'))return;
 const payload={name:fd.get('name'),email:fd.get('email'),subject:fd.get('subject'),message:fd.get('message')};
 const endpoint=f.dataset.formspree|| (f.dataset.web3?'https://api.web3forms.com/submit':'');
 if(!endpoint){
  const body=`${payload.message}\n\n${payload.name}\n${payload.email}`;
  window.location.href='mailto:'+cv.profile.email+'?subject='+encodeURIComponent(payload.subject)+'&body='+encodeURIComponent(body);
  status.textContent=t('mailOpened');return;
 }
 submit.disabled=true;status.textContent=t('sendPending');
 try{
  if(!f.dataset.formspree)payload.access_key=f.dataset.web3;
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});
  if(!response.ok)throw Error('HTTP '+response.status);
  const result=await response.json();if(result.success===false||result.ok===false||result.error||result.errors?.length)throw Error('Form provider rejected submission');
  status.textContent=t('sendOK');f.reset();
 }catch{status.textContent=t('sendError')}finally{submit.disabled=false}
});
translate();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const numbers=document.querySelectorAll('[data-count]');
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(!entry.isIntersecting)return;io.unobserve(entry.target);
   const max=Number(entry.target.dataset.count),start=performance.now();
   const tick=now=>{const progress=Math.min(1,(now-start)/650);entry.target.textContent=Math.round(max*(1-Math.pow(1-progress,3)));if(progress<1)requestAnimationFrame(tick)};
   requestAnimationFrame(tick);
  }),{threshold:.35});
  numbers.forEach(n=>io.observe(n));
 }
}
