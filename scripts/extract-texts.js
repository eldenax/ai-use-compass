const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const a=html.indexOf('var NORMS = {'), b=html.indexOf('function listJoin');
// only data definitions: NORMS ... T, stop before functions that touch DOM
let code=html.slice(a,b);
const cut=code.search(/\nfunction |\nvar state|\n\$\(/);
if(cut>0) code=code.slice(0,cut);
const ctx={}; new Function('ctx',code+';ctx.NORMS=NORMS;ctx.T=T;ctx.USES=USES;ctx.WORK=WORK;')(ctx);
const {T,NORMS,USES,WORK}=ctx;
function pre(L){const s=L.sentenceUse('XNAME',80,80,false); const i=s.indexOf('xname'); const t=s.slice(i+5); const sep=t.match(/^[ ,]+/)[0]; return s.slice(0,i)+'{use label, lower case}'+sep;}
const names={en:'English',nb:'Norsk (bokmål)',sv:'Svenska'};
let o='# AI Use Compass – texts and templates\n\nGenerated from the AI Use Compass web page (`index.html` at the plugin root) by `scripts/extract-texts.js`. Do not edit by hand. Use these texts verbatim; fill the `{...}` slots.\n';
for(const l of Object.keys(T)){
 const L=T[l]; o+=`\n## ${names[l]||l} (\`${l}\`)\n\n### Kinds of work\n\n| id | label | phrase used in sentences |\n|---|---|---|\n`;
 WORK.forEach(w=>o+=`| ${w} | ${L.work[w]} | ${L.workPhrase[w]} |\n`);
 o+=`\n### Uses\n\n| id | label | purpose phrase (declaration) | why the norm |\n|---|---|---|---|\n`;
 USES.forEach(u=>o+=`| ${u} | ${L.uses[u]} | ${L.purposes[u]} | ${L.normWhy[u]} |\n`);
 o+=`\n### Axes\n\n- ${L.labels.own} 0 = ${L.labels.ownL}, 100 = ${L.labels.ownR}\n- ${L.labels.trans} 0 = ${L.labels.transL}, 100 = ${L.labels.transR}\n- ${L.labels.sens}\n\n### Quadrants\n\n`;
 ['q1','q2','q3','q4'].forEach(q=>o+=`- **${q} – ${L.quad[q][0]}:** ${L.quad[q][1]}\n`);
 o+=`\n### Reflection lenses (asked for every quadrant that has a use)\n\n`;
 L.lenses.forEach(x=>o+=`- **${x[0]}:** ${x[1]}\n`);
 o+=`\n### Norms\n\n${L.normsIntro}\n\n`; L.normsPrinciples.forEach(p=>o+=`- ${p}\n`);
 o+=`\n${L.normsScale}\n\n- Norm line: ${L.normLine('{own}','{trans}')}\n- Met: ${L.normMet}\n- Gap: ${L.normGap('{parts}')} (parts: "${L.gapOwn} (−n)", "${L.gapTrans} (−n)", joined with "${L.and}")\n- Extra for sensitive data: ${L.normSens.trim()}\n- Summary: ${L.summary('{m}','{n}')} / ${L.summary('{m}',1)}\n- ${L.belowTitle}: ${L.belowAdvice}\n`;
 o+=`\n### Warnings (special categories of personal data)\n\n- ${L.sensitiveWarning}\n- ${L.sensitiveCommercial}\n- If no institution is given, use "${L.instFallback}" for {inst} and "${L.prefFallback}" for {pref}.\n`;
 o+=`\n### AI use log\n\nHeading: \`${L.logHeading}\` (add " – {title}" if there is a title)\n\n- Intro, one tool: ${L.sentenceIntro('{work}',['{tool}'])}\n- Intro, several tools: ${L.sentenceIntro('{work}',['{tool1}','{tool2}'])}\n- No tools: ${L.noToolsIntro('{work}')}\n- No uses: ${L.none}\n\nOne sentence per use: "${pre(L)}" + ownership clause + ". " + transparency clause + "." + sensitive clause\n\n| ownership | clause |\n|---|---|\n`;
 [[80,'≥ 75'],[60,'50–74'],[30,'25–49'],[10,'0–24']].forEach(([v,r])=>{const s=L.sentenceUse('XNAME',v,80,false); const b=s.indexOf('xname')+5; const t=s.slice(b); const st=t.replace(/^[ ,]+/,''); o+=`| ${r} | ${st.slice(0, st.indexOf('. '))} |\n`;});
 o+=`\n| transparency | sentence |\n|---|---|\n`;
 [[80,'≥ 75'],[60,'50–74'],[30,'25–49'],[10,'0–24']].forEach(([v,r])=>{const s=L.sentenceUse('XNAME',80,v,false); o+=`| ${r} | ${s.slice(s.indexOf('. ')+2)} |\n`;});
 const se=L.sentenceUse('XNAME',80,80,true), sn=L.sentenceUse('XNAME',80,80,false); o+=`\nSensitive clause (appended): ${se.slice(sn.length).trim()}\n\nClosing: ${L.closing('{work}')}\n`;
 o+=`\n### Journal declaration\n\nFormats: ${Object.entries(L.formats).map(([k,v])=>`\`${k}\` = ${v}`).join('; ')}. Written as: ${L.authors.single} / ${L.authors.multi}.\n\n`;
 const args=(f,m,n,low)=>({fmt:f,multi:m,noAI:false,tools:'{tools}',n,purposes:'{purposes}',work:'{work}',low});
 for(const f of ['standard','detailed','short']) for(const m of [false,true]){
  const r=L.decl(args(f,m,2,false)); o+=`**${f}, ${m?'we':'I'}:**${r.heading?` heading "${r.heading}".`:''} ${r.body}\n\n`;
 }
 const lowTxt=L.decl(args('detailed',false,2,true)).body.replace(L.decl(args('detailed',false,2,false)).body.split('. ').slice(0,2).join('. ')+'.','').split('. ')[0];
 o+=`In \`detailed\`, if any use has ownership < 50, insert after the purposes sentence:${lowTxt}.\n\nWith one tool, \`standard\` reads: ${L.decl(args('standard',false,1,false)).body}\n\n`;
 const no=L.decl({noAI:true,work:'{work}'}); o+=`**No AI used:** heading "${no.heading}". ${no.body}\n\n`;
 o+=`Placeholders when empty: tools "${L.toolsPh}", purposes "${L.purposePh}". Tools and purposes are joined as "a, b ${L.and} c"; tool versions and dates go in brackets after the tools.\n`;
}
o+=`\n## Norms table (minimum ownership, minimum transparency, 0–100)\n\n| use | ownership ≥ | transparency ≥ |\n|---|---|---|\n`;
USES.forEach(u=>o+=`| ${u} | ${NORMS[u][0]} | ${NORMS[u][1]} |\n`);
o+=`\nQuadrant: ownership ≥ 50 and transparency ≥ 50 → q1; ownership ≥ 50 only → q2; transparency ≥ 50 only → q3; neither → q4.\n`;
process.stdout.write(o);
