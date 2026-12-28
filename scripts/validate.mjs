import { readFileSync, readdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const cv=JSON.parse(readFileSync(new URL('../src/data/cv.json',import.meta.url),'utf8'));
const all=[...cv.publications,...cv.projects,...cv.events,...cv.timeline,...cv.services];
assert.equal(new Set(all.map(x=>x.id)).size,all.length,'Duplicate IDs');
const types=new Set(['article','editorial','chapter','book','divulgation','review','thesis','proceedings','other']);
const statuses=new Set(['cvn','preprint','forthcoming']);
for(const pub of cv.publications){
 assert.ok(pub.title&&pub.authors.length&&pub.authorNames?.length===pub.authors.length,'Missing publication metadata: '+pub.id);
 assert.ok(types.has(pub.type)&&statuses.has(pub.status),'Invalid classification: '+pub.id);
 assert.ok(Number.isInteger(pub.year)&&pub.year>=1900&&pub.year<=2100,'Invalid publication year: '+pub.id);
 assert.ok(pub.sourceRecords.length&&pub.sourceRecords.every(Number.isInteger),'Missing source records: '+pub.id);
 if(pub.url){const url=new URL(pub.url);assert.ok(['https:','http:'].includes(url.protocol)&&url.hostname&&!/^10\./.test(url.hostname),'Invalid URL: '+pub.id);}
}
const source=cv.publications.flatMap(x=>x.sourceRecords);
assert.equal(source.length,new Set(source).size,'CVN source record appears in multiple publications');
assert.equal(cv.publications.length+cv.meta.publicationMergedCount+cv.meta.publicationExcludedCount,cv.meta.publicationSourceCount,'Publication audit totals do not reconcile');
for(const project of cv.projects){
 assert.ok(project.title&&['competitive','transfer'].includes(project.category),'Invalid project metadata: '+project.id);
 assert.ok(project.amountEUR===null||(Number.isFinite(project.amountEUR)&&project.amountEUR>=0),'Invalid amount');
 assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(project.start),'Invalid start date');
}
for(const event of cv.events)assert.ok(event.title&&event.event&&event.date&&['keynote','general'].includes(event.mode),'Invalid conference entry: '+event.id);
assert.ok(cv.profile.email.endsWith('@uclm.es')&&/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(cv.profile.orcid),'Institutional contact invalid');
function scan(obj){
 if(typeof obj==='string')assert.ok(!/\b\d{8}[A-Z]\b/.test(obj),'Potential Spanish ID detected in public data');
 else if(obj&&typeof obj==='object')for(const [key,val] of Object.entries(obj)){assert.ok(!/^(dni|nif|birthdate|dateOfBirth|fechaNacimiento)$/i.test(key),'Private field detected');scan(val)}
}
scan(cv);
const sourceFiles=readdirSync(new URL('../public/',import.meta.url));assert.ok(!sourceFiles.some(x=>x.toLowerCase().endsWith('.pdf')),'Private PDF must not be public');
console.log(JSON.stringify({referenceRecords:cv.publications.length,publicationIndicator:cv.publications.filter(p=>p.status==='cvn').length,competitiveProjects:cv.projects.filter(p=>p.category==='competitive'&&p.kind==='project').length,transferContracts:cv.projects.filter(p=>p.category==='transfer').length,mobilityGrants:cv.projects.filter(p=>p.kind==='mobility').length,events:cv.events.length,invited:cv.events.filter(e=>e.mode==='keynote').length,uniqueResearchPeriodRecords:cv.researchPeriods.uniqueRecords},null,2));
console.log('CV validated successfully (structure, privacy patterns, totals, URLs syntax).');
