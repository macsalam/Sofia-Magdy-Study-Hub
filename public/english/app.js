/* Sofia Magdy's English Hub. Storage key: eng9-hub-v1 (answers, self-marks, writing drafts, timed papers).
   Content: PAPERS (data.js) = the twelve published 0861 papers with inserts and mark schemes. */
'use strict';
const KEY='eng9-hub-v1';
const DEF=()=>({v:1,view:'guide',sk:'vocab',qi:{},ans:{},mk:{},seen:{},w:{},ex:{},wp:null,pp:null,last:''});
let S=DEF();
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S=Object.assign(DEF(),o);}catch(e){S=DEF();}
let save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GATE=45;           // seconds a question must be open before its mark scheme can be shown
const EXAM_MIN=70;       // 1 hour 10 minutes, as printed on every paper
const PBY=Object.fromEntries(PAPERS.map(p=>[p.id,p]));
const pname=p=>`${p.label} · Paper ${p.p} ${p.p===1?'Non-fiction':'Fiction'}`;
const qkey=(p,q)=>p.id+'|'+q.id;
const words=t=>(String(t||'').trim().match(/\S+/g)||[]).length;
function toast(html){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.innerHTML=html;document.body.appendChild(t);setTimeout(()=>t.remove(),2600);}

/* ---------- the ten reading question types found in the papers ---------- */
const SKILLS=[
 {id:'vocab',name:'Word meaning',ask:'Find a word in the given lines that means something, or say what a word or phrase means.',
  how:['Read only the lines named in the question.','“Give one word”: copy one word exactly as it is spelled in the text. The mark schemes give the single word from the text (for example May 2026 Paper 1, 1(a): ‘spanned’).','“What does … mean?”: give the meaning in your own words, so that it would make sense if you put it back into the sentence.']},
 {id:'retrieve',name:'Find and retrieve',ask:'Pick out a fact, a word or a detail from the text.',
  how:['Go to the lines named in the question and find the exact detail.','Keep the answer short: one fact answers a one-mark question.','If the question names a word class (verb, adverb, noun phrase), check that your answer is that word class.']},
 {id:'tick',name:'Tick-box questions',ask:'Choose the right option or options.',
  how:['Tick exactly the number of boxes the question asks for.','Read every option against the lines named before ticking.'],
  rule:'Mark schemes: “Award 0 marks where more than one box is indicated.” For tick-two questions: “3 or more boxes ticked, 0 marks.”'},
 {id:'craft',name:'Writer’s choices',ask:'Why the writer used a word, a punctuation mark, a sentence length, a paragraph or a technique.',
  how:['Name what the writer did (for example: a short sentence, a dash, a simile).','Say what it does in this text: what it shows, stresses or makes the reader feel. The mark schemes reward the effect in this particular text, not a general definition.','For two-mark questions give two different points.']},
 {id:'infer',name:'Explain and infer',ask:'Explain why something happens, what a character feels, or what a detail suggests.',
  how:['Answer the “why” or “how” in a full sentence.','Use what the text shows, not what you imagine.','For two marks give two separate ideas.']},
 {id:'evidence',name:'Quotations and evidence',ask:'Give a word, phrase or quotation that shows something.',
  how:['Copy the words exactly from the text, inside quotation marks.','Keep the quotation short: only the words that prove the point.','If it asks for a “three-word phrase”, give exactly three words.']},
 {id:'opinion',name:'Opinion with evidence',ask:'The 4-mark question: tick yes or no, then give two reasons or quotations and explain each.',
  how:['Tick one box, then make both of your points support that choice.','Each point earns one mark for the quotation (or reason) and one mark for the explanation.','Use two different quotations from different parts of the lines named.'],
  rule:'Mark schemes: “Award 1 mark for each suitable quotation, up to a maximum of 2 marks, plus 1 mark for each appropriate explanation.” “Quotation cannot be correct if Reason is wrong.” “Where the Quotation is identical to the Reason give mark for Reason only.”'},
 {id:'summary',name:'Summary',ask:'Write a short summary from a table or a paragraph, or choose the sentence that summarises it.',
  how:['Use the facts in the table or the lines named.','Join the facts into proper sentences, not a list.','Count your words and stay inside the limit.'],
  rule:'Mark schemes: “Do not award more than 1 mark where summary response exceeds 40 words.” “Award 0 marks for a summary made up of facts that are presented as notes or in a repeated list.” “Accept words lifted from the text where they contribute to a cohesive summary.”'},
 {id:'cohesion',name:'Links between ideas',ask:'How one word, sentence or paragraph links back to another.',
  how:['Find the word that the question points to and look at the sentence or paragraph before it.','Say which word or idea it refers back to, or how it connects the two parts.']},
 {id:'structure',name:'Order, match and organise',ask:'Put events in order, match paragraphs to ideas, or complete a table.',
  how:['Work through the text from the top and number or match as you go.','One example is often given: use it to check what the question wants.']}
];
const SKBY=Object.fromEntries(SKILLS.map(s=>[s.id,s]));
const usable=(p,q)=>!q.cr&&p.ins.length>0;
const bank=sk=>{const out=[];for(const p of PAPERS)for(const q of p.qs)if(q.sk===sk&&usable(p,q))out.push({p,q});return out;};

/* ---------- Section B marking grid (Mark schemes, Section B: Writing; the same grid is used for Paper 1 and Paper 2) ---------- */
const STRANDS=[
 {id:'Wc',name:'Creation of texts',max:5,bands:[[1,1,'Some material included that elaborates on basic information, or some elements of the text type can be seen. A maximum of 1 mark if it is not the given text type.'],
  [2,2,'A relevant response with well-chosen ideas and content; some ideas are developed. The purpose is clear and suits the given text type, with some of its features. A straightforward viewpoint, generally consistent and right for the purpose and audience.'],
  [3,3,'Relevant ideas and content with detail developed. Features of the text type are clear throughout. A consistent viewpoint, with detail that keeps interest and a personal response that stresses particular points.'],
  [4,5,'Content is clearly aimed at a target audience with a good balance of coverage. Features of the text type are used consistently and successfully. A clear, consistent relationship between writer and reader is kept up throughout.']]},
 {id:'Wv',name:'Vocabulary and language',max:3,bands:[[1,1,'Sometimes uses vocabulary that suits the context.'],
  [2,2,'Vocabulary suits the text type. Good attempts at persuasive elements (words, tone, phrases).'],
  [3,3,'Language is wholly relevant to the text type and purpose. Specialised vocabulary used well, for effect, throughout. Words and phrases chosen to convey mood and feeling so the reader stays interested.']]},
 {id:'Ws',name:'Structure of texts',max:7,bands:[[1,1,'Structure is clear, using paragraphs or sections, with some attempt to organise the content.'],
  [2,3,'Paragraphs or sections with related points grouped together (or linked by time). Some attempt to put ideas in a logical order. Simple connectives link the paragraphs. If the context or text type is wrong, the maximum is 3.'],
  [4,5,'Ideas are developed cohesively and logically through a sustained piece of writing. Paragraphs or sections are organised to suit the text type.'],
  [6,7,'Development of ideas is managed throughout an extended piece. Well-organised paragraphs shape the whole text. Logical links between paragraphs; connectives give cohesion within and between paragraphs.']]},
 {id:'Wg',name:'Grammar and punctuation',max:7,bands:[[1,1,'Some simple sentences used successfully. Some correct full stops and capital letters.'],
  [2,3,'A growing range of sentence types, with attempts at complex sentences. Expanded noun, adverbial, adjectival and verb phrases with a range of connectives. Verbs agree with subjects; tense is consistent. Sentences correctly punctuated; commas in lists; apostrophes for possession.'],
  [4,5,'Grammar almost always accurate: simple, compound and complex sentences; modal verbs; pronouns; comparatives and superlatives; prepositions. Sentences and direct speech punctuated accurately; commas in lists and often between clauses; apostrophes accurate.'],
  [6,7,'Grammar fully right for the text type. Simple, compound and complex sentences chosen for effect; relative pronouns add detail. Punctuation clarifies meaning in complex sentences; all speech punctuation correct.']]},
 {id:'Ww',name:'Spelling',max:3,bands:[[1,1,'High-frequency words, common longer words and compound words spelled correctly; common letter strings (through, tough), prefixes, suffixes, homophones and plurals (-s, -es, -ies, -ves) usually correct.'],
  [2,2,'Less common letter strings (pour, hour, piece); some exceptions to spelling rules; silent letters (library, interest); a wide range of prefixes and suffixes (un-, im-); double consonants.'],
  [3,3,'Suffixes that sound the same (-tion, -cian); commonly confused words (aloud/allowed, desert/dessert); a wide range of regular and exception words (-ck, -k, -ch, -que).']]}
];
const EXTENT='Mark schemes, note on extent: “Award 0 marks for 20 words or fewer. Award a maximum of 7 marks for responses of between 21 and 60 words.”';
function capWriting(total,wc){if(wc<=20)return 0;if(wc<=60)return Math.min(7,total);return total;}

/* ---------- insert text ---------- */
function refLines(q){const t=(q.h+' '+q.q);
 if(/whole text|the text as a whole/i.test(t))return null;
 let m=t.match(/lines?\s+(\d+)\s*(?:–|-|to|and)\s*(\d+)/i);if(m)return [+m[1],+m[2]];
 m=t.match(/line\s+(\d+)/i);if(m)return [+m[1],+m[1]];return null;}
function insHtml(p,range,full){
 if(!p.ins.length)return `<p class="tiny">Cambridge removed this reading text from the published paper for copyright reasons.</p>`;
 const [a,b]=range||[-1,-1];
 const rows=p.ins.filter(l=>full||!range||(l[0]>=a-2&&l[0]<=b+2));
 return `<div class="ins${full?' full':''}">${rows.map((l,i)=>`<div class="ln${range&&l[0]>=a&&l[0]<=b?' hl':''}${p.ins.indexOf(l)===0?' t':''}"><i>${l[2]?l[2]:''}</i><span>${esc(l[1])}</span></div>`).join('')}</div>`;}

/* ---------- mark scheme ---------- */
function msHtml(q){
 if(q.pre)return `<div class="msbox"><b>Mark scheme</b><pre class="mspre">${esc(q.pre)}</pre></div>`;
 const L=String(q.a).split('\n');
 return `<div class="msbox"><b>Mark scheme</b>${L.map(l=>{l=l.trim();if(!l)return '';
  if(/^•\s*\|/.test(l))return `<div>• ${esc(l.replace(/^•\s*\|\s*/,''))}</div>`;
  if(l.includes(' | ')){const c=l.split(' | ');return `<div class="mr">${c.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;}
  return `<div>${esc(l)}</div>`;}).join('')}</div>`;}
function qText(q){return `<div class="qtext">${q.h?`<span class="qh">${esc(q.h)}</span>`:''}${esc(q.q)}</div>`;}
function markRow(k,m,box){const cur=box[k];
 return `<div class="markrow"><span class="tiny">Compare with the mark scheme. I earned:</span>${Array.from({length:m+1},(_,i)=>`<button class="btn" data-mk="${esc(k)}" data-v="${i}" aria-pressed="${cur===i}">${i}</button>`).join('')}<span class="tiny">of ${m}</span></div>`;}

/* ---------- page shell ---------- */
function head(eye,title,lead){$('#chEyebrow').textContent=eye;$('#chTitle').textContent=title;$('#chLead').innerHTML=lead;}
let tick=null;
function render(){
 clearInterval(tick);tick=null;
 $$('.hnav [data-page]').forEach(b=>b.setAttribute('aria-current',S.view===b.dataset.page?'page':'false'));
 $('#pills').innerHTML='';
 ({guide:vGuide,reading:vReading,writing:vWriting,papers:vPapers,print:vPrint,progress:vProgress}[S.view]||vGuide)();
 publish();
}
document.addEventListener('click',e=>{const b=e.target.closest('.hnav [data-page]');if(!b)return;S.view=b.dataset.page;if(S.view==='writing')S.wp=null;if(S.view==='papers')S.pp=null;save();render();scrollTo(0,0);});

/* ---------- Guide ---------- */
function vGuide(){
 head('Cambridge Lower Secondary Checkpoint English 0861','How the exam works and how to train',
  'Two papers, each 1 hour 10 minutes and 50 marks. Each paper has a reading section and a writing section worth 25 marks each, and the paper tells you to spend 35 minutes on each section.');
 const st=SKILLS.map(s=>{const b=bank(s.id),n=b.length,got=b.filter(x=>S.mk[qkey(x.p,x.q)]!=null).length;return {s,n,got};});
 $('#view').innerHTML=`<div class="ehome">
 <div class="card"><h2>The two papers</h2>
  <table class="etab"><tr><th></th><th>Paper 1 Non-fiction</th><th>Paper 2 Fiction</th></tr>
  <tr><td>Time</td><td>1 hour 10 minutes</td><td>1 hour 10 minutes</td></tr>
  <tr><td>Section A: Reading</td><td>About 10 to 13 questions on a non-fiction text in the insert, 25 marks</td><td>About 10 to 13 questions on a story extract in the insert, 25 marks</td></tr>
  <tr><td>Section B: Writing</td><td>One non-fiction task (article, description, competition entry, discussion), 25 marks</td><td>One story, 25 marks</td></tr>
  <tr><td>Advice on the paper</td><td colspan="2">“Spend 35 minutes on this section.” (printed at the start of each section)</td></tr></table></div>
 <div class="card"><h2>The training plan</h2>
  <ol class="howto">
   <li><b>Learn one reading question type at a time.</b> Open Reading, pick a type, and answer the real past-paper questions of that type. The mark scheme opens only after you have written an answer and spent ${GATE} seconds on the question. Then mark yourself honestly.</li>
   <li><b>Write once or twice a week.</b> Open Writing, take a real task, plan for about 5 minutes, write against the 35-minute timer, then mark yourself with the official grid.</li>
   <li><b>Sit full papers under time.</b> Open Past papers for the whole paper with the text beside the questions and a 70-minute timer. Mark it afterwards.</li>
   <li><b>Go back to the weakest type.</b> Progress shows the percentage you earned on each question type.</li>
  </ol></div>
 <div class="card"><h2>Reading question types in the twelve papers</h2><div class="skgrid">${st.map(({s,n,got})=>`<button class="sk" data-go="${s.id}"><b>${esc(s.name)}</b><small>${esc(s.ask)}</small><small>${n} questions · ${got} marked</small><span class="bar"><i style="width:${n?Math.round(got/n*100):0}%"></i></span></button>`).join('')}</div></div>
 <div class="card"><h2>How the writing is marked</h2><table class="etab"><tr><th>Strand</th><th>Marks</th></tr>${STRANDS.map(s=>`<tr><td>${s.name} (${s.id})</td><td>${s.max}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>25</b></td></tr></table><p class="rule" style="margin-top:10px">${esc(EXTENT)}</p></div>
 </div>`;
 $$('[data-go]').forEach(b=>b.onclick=()=>{S.view='reading';S.sk=b.dataset.go;save();render();scrollTo(0,0);});
}

/* ---------- Reading ---------- */
function vReading(){
 const sk=SKBY[S.sk]||SKILLS[0];S.sk=sk.id;
 head('Section A · Reading',sk.name,esc(sk.ask));
 $('#pills').innerHTML=SKILLS.map(s=>{const b=bank(s.id),got=b.filter(x=>S.mk[qkey(x.p,x.q)]!=null).length;
  return `<button class="pill" data-sk="${s.id}" aria-current="${s.id===sk.id}">${esc(s.name)}<span class="bar"><i style="width:${b.length?Math.round(got/b.length*100):0}%"></i></span></button>`;}).join('');
 $$('#pills [data-sk]').forEach(b=>b.onclick=()=>{S.sk=b.dataset.sk;save();render();});
 const B=bank(sk.id);let i=Math.min(S.qi[sk.id]||0,B.length-1);if(i<0)i=0;
 const it=B[i];
 const dot=(x,j)=>{const k=qkey(x.p,x.q),v=S.mk[k];const c=v==null?'':v===x.q.m?'full':v>0?'part':'zero';return `<button class="qdot ${c}" data-qi="${j}" aria-current="${j===i}" title="${esc(pname(x.p))} Q${esc(x.q.id)}">${j+1}</button>`;};
 $('#view').innerHTML=`<div class="card"><h2>How to earn the mark</h2><ul class="howto">${sk.how.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>${sk.rule?`<p class="rule" style="margin-top:8px">${esc(sk.rule)}</p>`:''}</div>
  <div class="card"><div class="qnav">${B.map(dot).join('')}</div></div>
  ${it?qCard(it.p,it.q,S.ans,S.mk,true):'<div class="card">No questions of this type.</div>'}
  <div class="rowend" style="display:flex;gap:8px;justify-content:space-between;margin-top:12px"><button class="btn" id="qPrev" ${i<=0?'disabled':''}>← Previous</button><button class="btn primary" id="qNext" ${i>=B.length-1?'disabled':''}>Next question →</button></div>`;
 $$('[data-qi]').forEach(b=>b.onclick=()=>{S.qi[sk.id]=+b.dataset.qi;save();render();});
 $('#qPrev').onclick=()=>{S.qi[sk.id]=i-1;save();render();};
 $('#qNext').onclick=()=>{S.qi[sk.id]=i+1;save();render();};
 if(it){S.last=sk.name;bindQ(it.p,it.q,S.ans,S.mk,()=>render());}
}
function qCard(p,q,A,MK,gated){
 const k=qkey(p,q),r=refLines(q),open=MK[k]!=null||S.seen[k+'#o'];
 if(gated&&!S.seen[k]){S.seen[k]=Date.now();save();}
 return `<div class="card" data-card="${esc(k)}">
  <div class="qmeta"><span class="tag2">${esc(pname(p))}</span><span>Question ${esc(q.id)}</span><span>${q.m} mark${q.m>1?'s':''}</span></div>
  <h3 style="margin:8px 0 6px;font-size:16px">${r?`The text, lines ${r[0]}–${r[1]} (highlighted)`:'The text'}</h3>
  <div class="insbox">${insHtml(p,r,false)}</div>
  <button class="linkbtn tiny" data-whole>Show the whole text</button>
  <div style="margin-top:10px">${qText(q)}</div>
  <label class="tiny" for="ta-${esc(k)}">My answer</label>
  <textarea class="ea" id="ta-${esc(k)}" data-ans="${esc(k)}">${esc(A[k]||'')}</textarea>
  ${gated?`<div class="gatemsg" data-gate hidden></div>`:''}
  <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn primary" data-reveal ${open?'hidden':''}>Check my answer</button></div>
  <div data-ms ${open?'':'hidden'}>${msHtml(q)}${markRow(k,q.m,MK)}</div>
 </div>`;}
function bindQ(p,q,A,MK,after){
 const k=qkey(p,q),c=$(`[data-card="${CSS.escape(k)}"]`);if(!c)return;
 const ta=$('[data-ans]',c);ta.oninput=()=>{A[k]=ta.value;save();};
 $('[data-whole]',c).onclick=e=>{const box=$('.insbox',c),full=box.dataset.full!=='1';box.innerHTML=insHtml(p,refLines(q),full);box.dataset.full=full?'1':'0';e.target.textContent=full?'Show only the lines in the question':'Show the whole text';};
 const rv=$('[data-reveal]',c);
 if(rv)rv.onclick=()=>{
  const g=$('[data-gate]',c),wait=GATE-Math.floor((Date.now()-(S.seen[k]||Date.now()))/1000);
  if(words(ta.value)<1||ta.value.trim().length<2){g.hidden=false;g.textContent='✍️ Write your answer first. The mark scheme opens after you have answered.';c.classList.add('shake');setTimeout(()=>c.classList.remove('shake'),400);return;}
  if(wait>0){g.hidden=false;g.textContent=`🔒 Read the lines again and check your answer. The mark scheme opens in ${wait} seconds.`;c.classList.add('shake');setTimeout(()=>c.classList.remove('shake'),400);return;}
  S.seen[k+'#o']=1;save();$('[data-ms]',c).hidden=false;rv.hidden=true;if(g)g.hidden=true;};
 $$('[data-mk]',c).forEach(b=>b.onclick=()=>{MK[k]=+b.dataset.v;save();after&&after();});
}

/* ---------- Writing ---------- */
function vWriting(){
 if(S.wp&&PBY[S.wp])return writeOne(PBY[S.wp]);
 head('Section B · Writing','Writing trainer','Twelve real writing tasks: six non-fiction (Paper 1) and six stories (Paper 2). Plan, write against the 35-minute timer, then mark yourself with the official grid.');
 $('#view').innerHTML=`<div class="plist">${PAPERS.map(p=>{const d=S.w[p.id]||{},wc=words(d.text),sc=wTotal(d);
  return `<div class="pc"><span class="tag2">${esc(pname(p))}</span><h3>${esc(p.kind[0].toUpperCase()+p.kind.slice(1))}</h3><p class="tiny">${esc(p.w.split('\n')[0].slice(0,130))}${p.w.split('\n')[0].length>130?'…':''}</p><p class="tiny">${wc?`${wc} words`:'Not started'}${sc!=null?` · ${sc}/25`:''}</p><button class="btn primary" data-wp="${p.id}">${wc?'Continue':'Start'}</button></div>`;}).join('')}</div>`;
 $$('[data-wp]').forEach(b=>b.onclick=()=>{S.wp=b.dataset.wp;save();render();scrollTo(0,0);});
}
function wTotal(d){if(!d||!d.b)return null;const ks=STRANDS.filter(s=>d.b[s.id]!=null);if(!ks.length)return null;return capWriting(ks.reduce((a,s)=>a+d.b[s.id],0),words(d.text));}
function gridHtml(d,key){return STRANDS.map(s=>`<div class="band"><h3 style="font-size:16px;margin-top:8px">${s.name} (${s.id}) · ${s.max} marks</h3><div class="bands">
  <div class="bandopt"><b>0</b>Does not meet the lowest box.<div class="markrow" style="margin-top:6px"><button class="btn" data-wb="${key}|${s.id}" data-v="0" aria-pressed="${d.b&&d.b[s.id]===0}">0</button></div></div>
  ${s.bands.map(([a,b,t])=>`<div class="bandopt"><b>${a===b?a:a+'–'+b} mark${b>1?'s':''}</b>${esc(t)}<div class="markrow" style="margin-top:6px">${Array.from({length:b-a+1},(_,i)=>a+i).map(v=>`<button class="btn" data-wb="${key}|${s.id}" data-v="${v}" aria-pressed="${d.b&&d.b[s.id]===v}">${v}</button>`).join('')}</div></div>`).join('')}</div></div>`).join('');}
function writeOne(p){
 const d=S.w[p.id]=S.w[p.id]||{plan:'',text:'',b:{},t0:0};
 head(pname(p),'Writing: '+p.kind,'Plan for about 5 minutes, then write. The paper gives 35 minutes for this section.');
 S.last='Writing · '+p.label+' Paper '+p.p;
 $('#view').innerHTML=`<button class="btn" id="wBack">← All writing tasks</button>
 <div class="card"><h2>The task</h2><div class="prompt">${esc(p.w)}</div></div>
 <div class="card stick" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="timer" id="wT">35:00</span><button class="btn" id="wGo">${d.t0?'Restart 35 minutes':'Start 35 minutes'}</button><span class="wc" id="wWC"></span></div>
 <div class="card"><h2>Plan</h2><textarea class="ea" id="wPlan" placeholder="Ideas, the order of your paragraphs, good words to use…">${esc(d.plan)}</textarea></div>
 <div class="card"><h2>My ${esc(p.kind)}</h2><textarea class="ea big" id="wText">${esc(d.text)}</textarea><p class="rule" style="margin-top:8px">${esc(EXTENT)}</p></div>
 <div class="card"><h2>Mark it with the official grid</h2><p class="tiny">Start from the lowest box in each row and stop at the box that fits best. Pick the lower mark in a box if only some of it is true.</p><div id="wGrid">${gridHtml(d,p.id)}</div><p style="margin-top:12px;font-size:18px"><b>Total: <span id="wTot">${wTotal(d)??'–'}</span>/25</b></p></div>`;
 $('#wBack').onclick=()=>{S.wp=null;save();render();};
 const T=$('#wT'),wc=$('#wWC');
 const upd=()=>{const n=words($('#wText').value);wc.textContent=`${n} words`+(n<=20?' · at this length the writing scores 0':n<=60?' · at this length the writing scores at most 7':'');};
 const clock=()=>{if(!d.t0){T.textContent='35:00';return;}const left=Math.max(0,d.t0+35*60000-Date.now());const m=Math.floor(left/60000),s=Math.floor(left%60000/1000);T.textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;T.classList.toggle('low',left<5*60000);if(!left){clearInterval(tick);T.textContent='Time is up';}};
 $('#wGo').onclick=()=>{d.t0=Date.now();save();clock();clearInterval(tick);tick=setInterval(clock,1000);$('#wGo').textContent='Restart 35 minutes';};
 if(d.t0)tick=setInterval(clock,1000);clock();upd();
 $('#wPlan').oninput=e=>{d.plan=e.target.value;save();};
 $('#wText').oninput=e=>{d.text=e.target.value;save();upd();$('#wTot').textContent=wTotal(d)??'–';};
 const redo=()=>{$('#wGrid').innerHTML=gridHtml(d,p.id);bindGrid(d,redo);$('#wTot').textContent=wTotal(d)??'–';};bindGrid(d,redo);
}
function bindGrid(d,redo){$$('[data-wb]').forEach(b=>b.onclick=()=>{const s=b.dataset.wb.split('|')[1];d.b=d.b||{};d.b[s]=+b.dataset.v;save();redo();publish();});}

/* ---------- Full past papers ---------- */
function vPapers(){
 if(S.pp&&PBY[S.pp])return paperOne(PBY[S.pp]);
 head('Past papers','Full papers under time','Sit a whole paper with the reading text beside the questions and a 1 hour 10 minute timer. The mark scheme opens when you finish.');
 $('#view').innerHTML=`<div class="plist">${PAPERS.map(p=>{const e=S.ex[p.id],sc=e&&e.fin?exScore(p,e):null,noR=!p.ins.length;
  return `<div class="pc"><span class="tag2">${esc(pname(p))}</span><h3>${esc(p.title||p.ins[0]&&p.ins[0][1]||'Reading text removed')}</h3>${noR?'<p class="tiny">Cambridge removed this reading text for copyright, so only Section B (writing) can be done.</p>':''}<p class="tiny">${e?(e.fin?`Finished · reading ${sc.r}/${sc.rm}${sc.w!=null?` · writing ${sc.w}/25`:''}`:'In progress'):'Not started'}</p><button class="btn primary" data-pp="${p.id}">${e?(e.fin?'Review':'Continue'):'Open'}</button></div>`;}).join('')}</div>`;
 $$('[data-pp]').forEach(b=>b.onclick=()=>{S.pp=b.dataset.pp;save();render();scrollTo(0,0);});
}
function exScore(p,e){const qs=p.qs.filter(q=>!q.cr&&p.ins.length);let r=0,rm=0;for(const q of qs){rm+=q.m;r+=e.mk[qkey(p,q)]||0;}return {r,rm,w:wTotal({b:e.wb,text:e.w})};}
function paperOne(p){
 const e=S.ex[p.id]=S.ex[p.id]||{start:0,fin:0,ans:{},mk:{},w:'',wb:{}};
 const qs=p.qs.filter(q=>!q.cr&&p.ins.length);
 head(pname(p),'Timed paper',e.fin?'Finished. Compare each answer with the mark scheme and mark yourself.':'Section A: Reading (35 minutes), then Section B: Writing (35 minutes).');
 S.last='Past paper · '+p.label+' Paper '+p.p;
 if(!e.start&&!e.fin){
  $('#view').innerHTML=`<button class="btn" id="pBack">← All papers</button><div class="card"><h2>Ready?</h2><p>${esc(p.intro||'')}</p><p>The timer runs for 1 hour 10 minutes. Your answers save as you type.</p><button class="btn primary" id="pStart" style="margin-top:10px">Start the paper</button></div>`;
  $('#pBack').onclick=()=>{S.pp=null;save();render();};
  $('#pStart').onclick=()=>{e.start=Date.now();save();render();};return;}
 const sc=e.fin?exScore(p,e):null;
 $('#view').innerHTML=`<button class="btn" id="pBack">← All papers</button>
 <div class="card stick" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="timer" id="pT"></span>${e.fin?`<b>Reading ${sc.r}/${sc.rm} · Writing ${sc.w??'–'}/25</b><button class="btn" id="pAgain">Clear and sit again</button>`:`<button class="btn primary" id="pFin">Finish and see the mark scheme</button>`}</div>
 ${qs.length?`<h2 style="margin:14px 0 8px">Section A: Reading</h2><div class="exwrap">${insHtml(p,null,true)}<div>${qs.map(q=>{const k=qkey(p,q);return `<div class="card" data-card="${esc(k)}"><div class="qmeta"><span>Question ${esc(q.id)}</span><span>${q.m} mark${q.m>1?'s':''}</span></div>${qText(q)}<textarea class="ea" data-ans="${esc(k)}" ${e.fin?'readonly':''}>${esc(e.ans[k]||'')}</textarea>${e.fin?msHtml(q)+markRow(k,q.m,e.mk):''}</div>`;}).join('')}</div></div>`:''}
 <h2 style="margin:14px 0 8px">Section B: Writing</h2>
 <div class="card"><div class="prompt">${esc(p.w)}</div><textarea class="ea big" id="pW" ${e.fin?'readonly':''} style="margin-top:10px">${esc(e.w)}</textarea><p class="wc" id="pWC"></p><p class="rule">${esc(EXTENT)}</p></div>
 ${e.fin?`<div class="card"><h2>Mark the writing</h2><div id="pGrid">${gridHtml({b:e.wb},p.id)}</div></div>`:''}`;
 $('#pBack').onclick=()=>{S.pp=null;save();render();};
 const T=$('#pT');const clock=()=>{if(e.fin){T.textContent='Finished';return;}const left=e.start+EXAM_MIN*60000-Date.now();const a=Math.abs(left),m=Math.floor(a/60000),s=Math.floor(a%60000/1000);T.textContent=(left<0?'Over time +':'')+`${m}:${String(s).padStart(2,'0')}`;T.classList.toggle('low',left<10*60000);};
 clock();if(!e.fin)tick=setInterval(clock,1000);
 const wc=()=>{const n=words($('#pW').value);$('#pWC').textContent=n+' words';};wc();
 $$('[data-ans]').forEach(t=>t.oninput=()=>{e.ans[t.dataset.ans]=t.value;save();});
 $('#pW').oninput=ev=>{e.w=ev.target.value;save();wc();};
 if($('#pFin'))$('#pFin').onclick=()=>{const blank=qs.filter(q=>!(e.ans[qkey(p,q)]||'').trim()).length;if(blank&&!confirm(`${blank} question${blank>1?'s are':' is'} still blank. Finish anyway?`))return;e.fin=Date.now();save();render();scrollTo(0,0);};
 if($('#pAgain'))$('#pAgain').onclick=()=>{if(!confirm('Clear all answers and marks for this paper?'))return;S.ex[p.id]={start:0,fin:0,ans:{},mk:{},w:'',wb:{}};save();render();};
 $$('[data-mk]').forEach(b=>b.onclick=()=>{e.mk[b.dataset.mk]=+b.dataset.v;save();render();});
 if(e.fin){const redo=()=>{$('#pGrid').innerHTML=gridHtml({b:e.wb},p.id);bind();};const bind=()=>$$('[data-wb]').forEach(b=>b.onclick=()=>{e.wb[b.dataset.wb.split('|')[1]]=+b.dataset.v;save();redo();});bind();}
}

/* ---------- Printables ---------- */
function vPrint(){
 head('Printables','Print a paper or a practice sheet','Print a whole past paper, or a sheet of real questions of the types you choose. The mark scheme can be added at the end.');
 $('#view').innerHTML=`<div class="card"><h2>A whole past paper</h2><div class="pgrid">${PAPERS.map(p=>`<label class="pchk"><input type="radio" name="pp" value="${p.id}">${esc(pname(p))}${p.ins.length?'':' (writing only)'}</label>`).join('')}</div>
  <label class="pchk"><input type="checkbox" id="ppMS" checked>Add the mark scheme at the end</label><button class="btn primary" id="ppGo">Print this paper</button></div>
 <div class="card"><h2>A practice sheet by question type</h2><div class="pgrid">${SKILLS.map(s=>`<label class="pchk"><input type="checkbox" name="ps" value="${s.id}">${esc(s.name)} (${bank(s.id).length})</label>`).join('')}</div>
  <label class="pchk">Questions per type <input type="number" id="psN" min="1" max="20" value="4" style="width:70px"></label>
  <label class="pchk"><input type="checkbox" id="psMS" checked>Add the mark scheme at the end</label><button class="btn primary" id="psGo">Print the sheet</button></div>`;
 $('#ppGo').onclick=()=>{const v=$('input[name=pp]:checked');if(!v){toast('Choose a paper first.');return;}const p=PBY[v.value];printDoc(pname(p),[{p,qs:p.qs.filter(q=>!q.cr&&p.ins.length),whole:true}],$('#ppMS').checked,p);};
 $('#psGo').onclick=()=>{const ch=$$('input[name=ps]:checked').map(x=>x.value);if(!ch.length){toast('Choose at least one question type.');return;}
  const n=Math.max(1,Math.min(20,+$('#psN').value||4));const items=[];
  for(const s of ch){const b=[...bank(s)].sort(()=>Math.random()-.5).slice(0,n);for(const x of b)items.push({p:x.p,qs:[x.q],sk:s});}
  printDoc('Practice sheet: '+ch.map(s=>SKBY[s].name).join(', '),items,$('#psMS').checked,null);};
}
function printDoc(title,items,withMS,whole){
 const lines=n=>Array.from({length:n},()=>'<div class="ln"></div>').join('');
 const insP=(p,r)=>p.ins.filter(l=>!r||(l[0]>=r[0]-2&&l[0]<=r[1]+2)).map(l=>`<div class="il"><i>${l[2]||''}</i>${esc(l[1])}</div>`).join('');
 let qn=0,body='',ms='';
 if(whole&&whole.ins.length)body+=`<h2>Insert: the reading text</h2><div class="insert">${insP(whole,null)}</div><div class="pb"></div><h2>Section A: Reading</h2>`;
 for(const it of items)for(const q of it.qs){qn++;const r=refLines(q);
  body+=`<div class="q"><div class="qh"><b>${whole?esc(q.id):qn+'.'}</b> ${whole?'':`<span class="src">${esc(pname(it.p))}, Q${esc(q.id)}</span>`}<span class="mk">[${q.m}]</span></div>
   ${!whole?`<div class="insert sm">${insP(it.p,r)}</div>`:''}
   <div class="qt">${q.h?esc(q.h)+'<br>':''}${esc(q.q).replace(/\n/g,'<br>')}</div>${lines(q.m>=3?6:q.m>=2?3:2)}</div>`;
  ms+=`<div class="q"><div class="qh"><b>${whole?esc(q.id):qn+'.'}</b> <span class="mk">[${q.m}]</span></div>${q.pre?`<pre>${esc(q.pre)}</pre>`:`<div class="qt">${esc(q.a).replace(/\n/g,'<br>').replace(/ \| /g,' — ').replace(/•\s*—/g,'•')}</div>`}</div>`;}
 if(whole){body+=`<div class="pb"></div><h2>Section B: Writing</h2><div class="qt">${esc(whole.w).replace(/\n/g,'<br>')}</div><p class="src">Spend 35 minutes on this section. [25 marks]</p>${lines(30)}`;}
 const html=`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>
 body{font:12pt/1.45 Georgia,serif;color:#222;margin:18mm 16mm}h1{font-size:17pt;margin:0 0 4px}h2{font-size:14pt;margin:16px 0 8px}
 .sub{color:#555;font-size:10pt;margin-bottom:12px}.q{break-inside:avoid;margin:0 0 14px}.qh{display:flex;gap:8px;align-items:baseline}.mk{margin-left:auto}.src{color:#666;font-size:9.5pt}
 .qt{margin:4px 0}.ln{border-bottom:1px solid #999;height:9mm}.insert{font-size:11pt}.insert.sm{font-size:10pt;border-left:3px solid #bbb;padding-left:8px;margin:6px 0;color:#333}
 .il{display:grid;grid-template-columns:8mm 1fr}.il i{font-style:normal;color:#888;font-size:8.5pt;padding-top:2px}.pb{break-after:page}pre{font:8.5pt/1.35 monospace;white-space:pre-wrap}
 </style></head><body><h1>${esc(title)}</h1><div class="sub">Cambridge Lower Secondary Checkpoint English 0861 · Sofia's English Hub${whole?' · 1 hour 10 minutes · 50 marks':''}</div>${body}
 ${withMS?`<div class="pb"></div><h2>Mark scheme</h2>${ms}${whole?'<p>Section B: mark with the writing grid (Wc 5, Wv 3, Ws 7, Wg 7, Ww 3). '+esc(EXTENT)+'</p>':''}`:''}
 <script>onload=()=>setTimeout(()=>print(),300)<\/script></body></html>`;
 const w=open('','_blank');if(!w){toast('Allow pop-ups to print.');return;}w.document.open();w.document.write(html);w.document.close();
}

/* ---------- Progress ---------- */
function skillStat(id){const b=bank(id);let got=0,max=0,n=0;for(const x of b){const v=S.mk[qkey(x.p,x.q)];if(v!=null){n++;got+=v;max+=x.q.m;}}return {n,all:b.length,got,max,pct:max?Math.round(got/max*100):null};}
function vProgress(){
 head('Progress','How Sofia is doing','Marks she gave herself against the official mark schemes.');
 const rows=SKILLS.map(s=>({s,...skillStat(s.id)})).sort((a,b)=>(a.pct??101)-(b.pct??101));
 const ws=PAPERS.map(p=>({p,t:wTotal(S.w[p.id])})).filter(x=>x.t!=null);
 const ps=PAPERS.filter(p=>S.ex[p.id]&&S.ex[p.id].fin).map(p=>({p,...exScore(p,S.ex[p.id])}));
 $('#view').innerHTML=`<div class="card"><h2>Reading question types (weakest first)</h2><table class="etab"><tr><th>Type</th><th>Answered</th><th>Marks</th><th>%</th></tr>${rows.map(r=>`<tr><td>${esc(r.s.name)}</td><td>${r.n}/${r.all}</td><td>${r.got}/${r.max}</td><td>${r.pct==null?'–':r.pct+'%'}</td></tr>`).join('')}</table></div>
 <div class="card"><h2>Writing</h2>${ws.length?`<table class="etab"><tr><th>Task</th><th>Words</th><th>Mark</th></tr>${ws.map(x=>`<tr><td>${esc(pname(x.p))} · ${esc(x.p.kind)}</td><td>${words(S.w[x.p.id].text)}</td><td>${x.t}/25</td></tr>`).join('')}</table>`:'<p class="tiny">No writing marked yet.</p>'}</div>
 <div class="card"><h2>Timed papers</h2>${ps.length?`<table class="etab"><tr><th>Paper</th><th>Reading</th><th>Writing</th></tr>${ps.map(x=>`<tr><td>${esc(pname(x.p))}</td><td>${x.r}/${x.rm}</td><td>${x.w??'–'}/25</td></tr>`).join('')}</table>`:'<p class="tiny">No paper finished yet.</p>'}</div>`;
}

/* ---------- Study Hub bridge (home page cards and planner) ---------- */
function publish(){
 try{
  localStorage.setItem('hub-idx-eng',JSON.stringify({chapters:[
   {n:1,title:'Reading',topics:SKILLS.map(s=>({id:s.id,title:s.name}))},
   {n:2,title:'Writing',topics:PAPERS.map(p=>({id:'w-'+p.id,title:p.label+' Paper '+p.p+': '+p.kind}))},
   {n:3,title:'Timed past papers',topics:PAPERS.map(p=>({id:'x-'+p.id,title:pname(p)}))}]}));
  let total=0,done=0;
  for(const s of SKILLS){const st=skillStat(s.id);total+=st.all;done+=st.n;}
  total+=PAPERS.length*2;done+=PAPERS.filter(p=>wTotal(S.w[p.id])!=null).length+PAPERS.filter(p=>S.ex[p.id]&&S.ex[p.id].fin).length;
  const prev=JSON.parse(localStorage.getItem('hub-sum-eng')||'{}');const z=n=>String(n).padStart(2,'0'),d=new Date();
  const ch=S.view==='writing'?2:S.view==='papers'?3:1;
  const sum={total,done,pct:total?Math.round(done/total*100):0,last:{label:S.last||'Reading · '+(SKBY[S.sk]||SKILLS[0]).name,ch},
   lastAt:done!==prev.done||!prev.lastAt?`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`:prev.lastAt};
  if(JSON.stringify(sum)!==JSON.stringify(prev))localStorage.setItem('hub-sum-eng',JSON.stringify(sum));
 }catch(e){}
}
render();
