/* Sofia Magdy's Maths Hub. Storage keys: math9-hub-v1 (progress), math9-prefs (font), math9-notes (notes), math9-times (marked times table facts). */
'use strict';
const KEY='math9-hub-v1',PKEY='math9-prefs',NKEY='math9-notes',TKEY='math9-times';
const DEF=()=>({mv:2,checks:{},done:{},stk:{},bq:{},cl:{},cards:{},quiz:{},sec:{},ch:1,later:{},view:'chapter'});
let S=DEF();
try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);S=Object.assign(DEF(),o);if(!o.mv)S.mv=0;}}catch(e){S=DEF();}
// done = steps ever answered (keeps later steps open after Clear); stk = stickers earned
for(const k in S.checks){if(!S.done[k])S.done[k]=1;if(!S.stk[k])S.stk[k]=1;}
// Topic 1.1 gained four new steps after step 3 (31 Oct 2026): move saved progress on old steps 4 to 6 along by four.
if(!S.mv){const mv=k=>{const m=/^1\.1-(\d+)$/.exec(k);return m&&+m[1]>=3?'1.1-'+(+m[1]+4):k;};
 for(const box of ['checks','done','stk']){const o={};for(const k in S[box])o[mv(k)]=S[box][k];S[box]=o;}
 const L={};for(const k in S.later){const nk=mv(k);L[nk]=Object.assign({},S.later[k],nk!==k?{i:+nk.split('-')[1]}:{});}S.later=L;S.mv=2;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
let P={font:0};try{Object.assign(P,JSON.parse(localStorage.getItem(PKEY)||'{}'));}catch(e){}
const saveP=()=>{try{localStorage.setItem(PKEY,JSON.stringify(P));}catch(e){}};
let T={marks:{},tab:'grid',one:7,hide:false};try{Object.assign(T,JSON.parse(localStorage.getItem(TKEY)||'{}'));}catch(e){}
const saveT=()=>{try{localStorage.setItem(TKEY,JSON.stringify({marks:T.marks,tab:T.tab,one:T.one,hide:T.hide}));}catch(e){}};

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- maths notation helpers ---------- */
const F=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;            // fraction
const MX=(w,a,b)=>`${w}${F(a,b)}`;                                                        // mixed number
const SQ=x=>`<span class="rt"><span class="rs">√</span><span class="rr">${x}</span></span>`; // square root
const CR=x=>`<span class="rt"><span class="ri">3</span><span class="rs">√</span><span class="rr">${x}</span></span>`; // cube root
const PW=(b,e)=>`${b}<sup>${e}</sup>`;                                                    // power
const M=s=>`<span class="m">${s}</span>`;
const MI='−';
const SF=(a,n)=>`${a} × 10<sup>${n}</sup>`;                                               // standard form

/* ---------- falling cherry blossom petals ---------- */
(function petals(){const c=$('#snow');if(!c)return;const g=c.getContext('2d');let W,H,F=[];
 const COLS=['#B78993','#D0BDBF','#C99AA6','#E2B8C2','#B97C8C'];
 function size(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
  F=Array.from({length:Math.round(Math.min(46,W*H/26000))},()=>({x:Math.random()*W,y:Math.random()*H,s:7+Math.random()*9,v:.35+Math.random()*.6,w:Math.random()*6.3,rot:Math.random()*6.3,spin:(Math.random()-.5)*.02,flip:Math.random()*6.3,col:COLS[Math.floor(Math.random()*COLS.length)],a:.55+Math.random()*.35}));}
 size();addEventListener('resize',size);
 function petal(p){const k=Math.abs(Math.cos(p.flip))*.75+.25;g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.scale(1,k);g.globalAlpha=p.a;
  const s=p.s;g.beginPath();g.moveTo(0,-s);g.bezierCurveTo(s*.85,-s*.75,s*.75,s*.55,0,s);g.bezierCurveTo(-s*.75,s*.55,-s*.85,-s*.75,0,-s);g.closePath();
  const gr=g.createLinearGradient(0,-s,0,s);gr.addColorStop(0,p.col);gr.addColorStop(1,'#EFEDEE');g.fillStyle=gr;g.fill();
  g.beginPath();g.moveTo(-s*.18,-s*.98);g.lineTo(0,-s*.72);g.lineTo(s*.18,-s*.98);g.fillStyle='rgba(239,237,238,.9)';g.fill();
  g.strokeStyle='rgba(97,87,86,.18)';g.lineWidth=.8;g.beginPath();g.moveTo(0,-s*.6);g.lineTo(0,s*.8);g.stroke();g.restore();}
 function draw(t){g.clearRect(0,0,W,H);for(const p of F){if(!reduceMotion){p.y+=p.v;p.x+=Math.sin(t/1700+p.w)*.55+.15;p.rot+=p.spin;p.flip+=.018;if(p.y>H+20){p.y=-20;p.x=Math.random()*W;}if(p.x>W+20)p.x=-20;}petal(p);}
  if(!reduceMotion)requestAnimationFrame(draw);}
 requestAnimationFrame(draw);})();

function toast(html,cls=''){const t=document.createElement('div');t.className='toast '+cls;t.setAttribute('role','status');t.innerHTML=html;document.body.appendChild(t);setTimeout(()=>t.remove(),cls==='big'?3600:2600);}

/* =================== CHAPTER 1 CONTENT (Number and calculation) =================== */
const C=(q,opts,ans,why)=>({q,opts,ans,why});
const Q=(p,q,a)=>({p,q,a});
const subs=(arr)=>`<div class="sub">${arr.map(([l,t])=>`<b>${l}</b><span>${t}</span>`).join('')}</div>`;

const TOPICS1=[
{id:'1.0',title:'Warm-up: Getting started',src:'Chapter 1 Introduction',
 goals:['remember square numbers and square roots','remember cube numbers and cube roots','get ready for numbers like '+SQ(2)],
 hook:{q:`Can you find a fraction that gives exactly 2 when you multiply it by itself?`,a:`Keep this question in mind. By the end of Topic 1.1 you'll know the answer: no fraction does it. ${SQ(2)} is a new kind of number, called an irrational number.`},
 big:`Some numbers have neat square roots, like ${SQ(16)} = 4. Others, like ${SQ(2)}, never come out neatly.`,
 steps:[
 {t:'Square numbers are real squares',refresh:true,body:`<p>Draw a square that is 3 tiles wide and 3 tiles tall. It has 3 × 3 = 9 tiles. That's why 9 is called a <span class="kw">square number</span>.</p>
  <p>Going backwards is called the <span class="kw">square root</span>. The square root of 9 is the side length: ${SQ(9)} = 3.</p>
  <div class="plain"><span class="kicker">In plain words</span><p>Square number = side × side. Square root = "what side made this square?"</p></div>
  <div class="ex"><span class="kicker">From the book</span><p>1, 4, 9 and 16 are the first four square numbers. ${SQ(1)} = 1, ${SQ(4)} = 2, ${SQ(9)} = 3, ${SQ(16)} = 4.</p></div>`,
  vis:'squares',check:C(`What is ${SQ(81)}?`,['8','9','40.5','81'],1,`9 × 9 = 81, so a square with 81 tiles has sides of 9.`)},
 {t:'Cube numbers are real cubes',refresh:true,body:`<p>Stack tiny blocks into a cube that is 4 blocks wide, 4 deep and 4 tall. You use 4 × 4 × 4 = 64 blocks. 64 is a <span class="kw">cube number</span>.</p>
  <p>Going backwards is the <span class="kw">cube root</span>: ${CR(64)} = 4.</p>
  <div class="plain"><span class="kicker">Learn these by heart</span><p>${M('1, 8, 27, 64, 125')} are ${PW(1,3)}, ${PW(2,3)}, ${PW(3,3)}, ${PW(4,3)}, ${PW(5,3)}.</p></div>
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>${PW(5,3)} = 5 × 5 × 5 = 125 and ${CR(64)} = 4.</p></div>`,
  vis:'cubes',check:C(`What is ${PW(5,3)}?`,['15','25','125','555'],2,`${PW(5,3)} means 5 × 5 × 5. 5 × 5 = 25, and 25 × 5 = 125.`)},
 {t:'Is there a fraction that squares to 2?',body:`<p>${SQ(2)} must be between 1 and 2, because 1 × 1 = 1 and 2 × 2 = 4.</p>
  <p>The book tries some fractions. Each one gets closer to 2, but never exactly 2:</p>
  <div class="ex"><p>(${MX(1,1,2)})<sup>2</sup> = ${MX(2,1,4)} &nbsp;(too big)</p><p>(${MX(1,5,12)})<sup>2</sup> = ${MX(2,1,144)} &nbsp;(closer)</p><p>(${MX(1,169,408)})<sup>2</sup> = ${MX(2,1,166464)} &nbsp;(even closer)</p></div>
  <p>A calculator shows ${SQ(2)} = 1.414213562, but that is <b>rounded</b>. If you multiply 1.414213562 × 1.414213562, you don't get exactly 2.</p>`,
  vis:'closer',check:C(`The calculator shows ${SQ(2)} = 1.414213562. Is that the exact value?`,['Yes, calculators are always exact','No, it is rounded to fit the screen'],1,`The calculator cuts the decimal off to fit the screen, so 1.414213562 is a rounded value.`)}
 ],
 mistakes:[[`${SQ(2)} = 1.414213562 exactly, because the calculator says so.`,`That decimal is rounded. Multiplying it by itself doesn't give exactly 2.`],[`${SQ(9)} = 4.5, because 9 ÷ 2 = 4.5.`,`A square root is not "half". ${SQ(9)} = 3, because 3 × 3 = 9.`]],
 bq:[
  Q('Getting started · Question 1',`Write as a number: ${subs([['a',PW(12,2)],['b',SQ(81)],['c',PW(5,3)],['d',CR(64)]])}`,subs([['a','144'],['b','9'],['c','125'],['d','4']])),
  Q('Getting started · Question 2',`${PW(2,8)} = 256. Use this fact to work out the value of ${subs([['a',PW(2,9)],['b',PW(2,7)]])}`,subs([['a','512'],['b','128']])),
  Q('Getting started · Question 3',`Here is a multiplication: ${PW(15,5)} × ${PW(15,2)}.<br>Write the correct answer from this list: ${PW(15,7)} &nbsp; ${PW(15,10)} &nbsp; ${PW(30,7)} &nbsp; ${PW(30,10)}`,PW(15,7)),
  Q('Getting started · Question 4',`Write the answer to ${PW(15,5)} ÷ ${PW(15,2)} in index form.`,PW(15,3)),
  Q('Getting started · Question 5',`Look at these numbers: &nbsp;4 &nbsp; ${MI}4.5 &nbsp; 3000 &nbsp; ${MX(17,3,20)} &nbsp; ${SQ(225)}${subs([['a','Which of these numbers are integers?'],['b','Which of these numbers are rational numbers?']])}`,subs([['a',`4, 3000 and ${SQ(225)}`],['b','All of them.']])),
  Q('Getting started · Question 6','Write one million as a power of 10.',PW(10,6))
 ],
 checklist:[]},

{id:'1.1',title:'Irrational numbers',src:'Section 1.1',
 goals:['learn the difference between rational numbers and irrational numbers','use square numbers to estimate square roots','use cube numbers to estimate cube roots'],
 hook:{q:`${SQ(9)} = 3 exactly. What do you think ${SQ(7)} is?`,a:`It is between 2 and 3, because 2 × 2 = 4 and 3 × 3 = 9. A calculator shows 2.645751…, and the digits go on forever with no pattern. That makes ${SQ(7)} an irrational number.`},
 big:`A rational number can be written as a fraction. An irrational number can't: its decimal goes on forever with no repeating pattern.`,
 steps:[
 {t:'Integers and rational numbers',body:`<p><span class="kw">Integers</span> are whole numbers. They can be negative. For example 13, ${MI}26 and 100 004.</p>
  <p><span class="kw">Rational numbers</span> are numbers you can write as a fraction, like ${MX(9,3,4)} or ${MX(MI+'3',4,15)}.</p>
  <div class="plain"><span class="kicker">Good to know</span><p>Every integer is rational too: 5 = ${F(5,1)}.</p></div>`,
  vis:'sets',check:C('Is 13 a rational number?',['Yes, because 13 = 13/1','No, because it is not a fraction'],0,'Every integer can be written over 1, so every integer is rational.')},
 {t:'Fractions as decimals: they stop or repeat',body:`<p>Turn any fraction into a decimal and one of two things happens:</p>
  <ul><li>it <b>stops</b> (terminates): ${MX(9,3,4)} = 9.75</li><li>it <b>repeats</b> (recurs) forever: ${MX(18,5,11)} = 18.454545… (the 4 and 5 repeat)</li></ul>
  <div class="ex"><span class="kicker">From the book</span><p>${MX(MI+'3',4,15)} = ${MI}3.266666… (the 6 repeats)</p></div>`,
  vis:'tape',check:C(`${MX(18,5,11)} = 18.454545… What kind of decimal is this?`,['It stops','It repeats','It has no pattern'],1,'The digits 4 and 5 repeat forever, so it is a recurring decimal. That means it is rational.')},
 {t:'Irrational numbers and surds',body:`<p>Some numbers <b>never stop and never repeat</b>. These are <span class="kw">irrational numbers</span>. You can't write them as a fraction.</p>
  <p>${SQ(7)} = 2.645751… is irrational. So are ${SQ(23)}, ${CR(10)} and ${CR(45)}.</p>
  <p>An irrational square root or cube root has a special name: a <span class="kw">surd</span>.</p>
  <div class="plain"><span class="kicker">Not a surd, but irrational</span><p>π (pi) = 3.141592… is irrational, but it isn't a root, so it isn't called a surd.</p></div>`,
  vis:'sorter',check:C('Which one is a surd?',[SQ(9),SQ(7),'π',F(1,3)],1,`${SQ(7)} is an irrational root, so it is a surd. ${SQ(9)} = 3 is an integer, π is irrational but not a root, and ${F(1,3)} is rational.`)},
 {t:'Zoom in: √2 never settles down',body:`<p>Here is the clearest way to see the difference. Zoom in on a number line again and again, one decimal place at a time.</p>
  <ul><li>${F(3,8)} lands <b>exactly</b> on a mark after three zooms: 0.375. It stops.</li><li>${F(1,3)} is always the same distance into the gap: 0.333… The 3s repeat forever.</li><li>${SQ(2)} is never exactly on a mark, and its digits never fall into a repeating pattern: 1.41421356…</li></ul>
  <div class="plain"><span class="kicker">In plain words</span><p>Rational numbers either stop or repeat. Irrational numbers do neither, however far you zoom.</p></div>`,
  vis:'zoom',check:C('Which decimal belongs to an irrational number?',['0.375','0.333…','1.41421356…','2.5'],2,'1.41421356… is √2. It never stops and never repeats. 0.375 stops and 0.333… repeats, so those are rational.')},
 {t:'You can draw √2 exactly',body:`<p>Irrational numbers are real lengths, not just long decimals.</p>
  <p>Draw a 2 by 2 square. Its area is 4. Now join the middles of its sides to make a tilted square. The tilted square is exactly <b>half</b> of the big one, so its area is 2.</p>
  <p>A square with area 2 has sides of ${SQ(2)}. So you have drawn a line exactly ${SQ(2)} long, even though no fraction is equal to it.</p>
  <div class="ex"><span class="kicker">Pattern</span><p>Area 4 → side ${SQ(4)} = 2 (rational) &nbsp;·&nbsp; Area 2 → side ${SQ(2)} (irrational) &nbsp;·&nbsp; Area 9 → side ${SQ(9)} = 3 (rational)</p></div>`,
  vis:'area2',check:C('A square has an area of 5 cm². Is its side length rational or irrational?',['Rational','Irrational'],1,`The side is ${SQ(5)}. 5 is not a square number, so ${SQ(5)} is irrational.`)},
 {t:'Irrational numbers live on the number line too',body:`<p>Every irrational number has its own exact spot on the number line, between the rational numbers.</p>
  <p>To find roughly where a square root goes, use the square numbers either side: ${SQ(5)} is between ${SQ(4)} = 2 and ${SQ(9)} = 3.</p>
  <p>Tap each number to place it.</p>`,
  vis:'irrline',check:C('π is between which two whole numbers?',['2 and 3','3 and 4','4 and 5','31 and 32'],1,'π = 3.141592…, so it is between 3 and 4.')},
 {t:'Game: rational or irrational?',body:`<p>Time to practise sorting. Here is the quick test:</p>
  <div class="scrollx"><table class="dt"><tr><th>Rational</th><th>Irrational</th></tr><tr><td>integers, like −26 or 7</td><td>square roots of numbers that are not square numbers, like ${SQ(7)}</td></tr><tr><td>fractions, like ${F(23,8)}</td><td>cube roots of numbers that are not cube numbers, like ${CR(45)}</td></tr><tr><td>decimals that stop or repeat</td><td>π</td></tr><tr><td>roots that come out exactly, like ${SQ('1.21')} = 1.1</td><td></td></tr></table></div>
  <p>The numbers in the game all come from the book's exercise.</p>`,
  vis:'sortgame',check:C(`Is ${SQ('1.21')} rational or irrational?`,['Rational, because it equals 1.1','Irrational, because it is a square root'],0,`1.1 × 1.1 = 1.21, so ${SQ('1.21')} = 1.1, which stops. It is rational. This matches the book's answer to Exercise 1.1, Question 2b.`)},
 {t:'Is the square root a whole number?',refresh:true,body:`<p>Here is the quick test the book uses:</p>
  <ul><li>If the number <b>is</b> a square number (1, 4, 9, 16, 25, …), its square root is an integer. ${SQ(49)} = 7.</li><li>If it <b>isn't</b>, the square root is irrational. ${SQ(19)} is irrational.</li></ul>
  <div class="ex"><span class="kicker">Exercise 1.1, Question 1</span><p>${SQ(9)} is the integer 3. ${SQ(39)} is irrational, because 39 is not a square number.</p></div>`,
  vis:'sqtest',check:C(`Is ${SQ(100)} an integer or a surd?`,['An integer (10)','A surd'],0,'100 = 10 × 10 is a square number, so its square root is the integer 10.')},
 {t:'Squeeze a square root between two whole numbers',body:`<p>You can say where a square root sits without a calculator. Find the square numbers just below and just above.</p>
  <div class="ex"><span class="kicker">Worked example 1.1</span><p>Show that ${SQ(90)} is between 9 and 10.</p><p>${PW(9,2)} = 81 and ${PW(10,2)} = 100.</p><p>81 &lt; 90 &lt; 100, so 9 &lt; ${SQ(90)} &lt; 10.</p></div>
  <div class="plain"><span class="kicker">Recipe</span><p>1. List square numbers. 2. Find the two around your number. 3. Their roots are your answer.</p></div>`,
  vis:'sqline',check:C(`${SQ(55)} is between which two whole numbers?`,['5 and 6','6 and 7','7 and 8','27 and 28'],2,`${PW(7,2)} = 49 and ${PW(8,2)} = 64. 55 is between 49 and 64, so ${SQ(55)} is between 7 and 8.`)},
 {t:'Squeeze a cube root the same way',body:`<p>Same idea, but use cube numbers: ${M('1, 8, 27, 64, 125, 216, 343, 512, 729, 1000')}.</p>
  <div class="ex"><span class="kicker">Worked example 1.1</span><p>${CR(90)} is between N and N + 1. Find N.</p><p>${PW(4,3)} = 64 and ${PW(5,3)} = 125. 64 &lt; 90 &lt; 125.</p><p>So 4 &lt; ${CR(90)} &lt; 5, and N = 4.</p></div>`,
  vis:'crline',check:C(`${CR(100)} is between which two whole numbers?`,['3 and 4','4 and 5','9 and 10','33 and 34'],1,`${PW(4,3)} = 64 and ${PW(5,3)} = 125. 100 is between them, so ${CR(100)} is between 4 and 5.`)}
 ],
 mistakes:[[`${SQ(9)} is irrational because it's a square root.`,`${SQ(9)} = 3, an integer. Only roots that don't come out whole are irrational.`],[`Adding two irrational numbers always gives an irrational number.`,`Not always. The book says this is false: ${SQ(2)} + (${MI}${SQ(2)}) = 0.`],[`5.020020002… has a pattern, so it is rational.`,`A pattern that keeps growing isn't a repeating pattern. The book says it is not rational.`]],
 bq:[
  Q('Exercise 1.1 · Question 1',`Write whether each of these numbers is an integer or an irrational number. Explain how you know.${subs([['a',SQ(9)],['b',SQ(19)],['c',SQ(39)],['d',SQ(49)],['e',SQ(99)]])}`,subs([['a','integer, 3'],['b','irrational'],['c','irrational'],['d','integer, 7'],['e','irrational']])),
  Q('Exercise 1.1 · Question 2',`${subs([['a',`Write the rational numbers in this list: &nbsp;${SQ(1)} &nbsp; ${MX(7,5,12)} &nbsp; ${MI}38 &nbsp; ${SQ(160)} &nbsp; ${MI}${SQ('2.25')} &nbsp; ${MI}${SQ(35)}`],['b',`Write the irrational numbers in this list: &nbsp;0.3333… &nbsp; ${MI}16 &nbsp; ${SQ(200)} &nbsp; ${SQ('1.21')} &nbsp; ${F(23,8)} &nbsp; ${CR(343)}`]])}`,subs([['a',`${SQ(1)}, ${MX(7,5,12)}, ${MI}38 and ${MI}${SQ('2.25')} are rational.`],['b',`${SQ(200)} is the only irrational number.`]])),
  Q('Exercise 1.1 · Question 3',`Write whether each of these numbers is an integer or a surd. Explain how you know.${subs([['a',SQ(100)],['b',CR(100)],['c',SQ(1000)],['d',CR(1000)],['e',SQ(10000)],['f',CR(10000)]])}`,subs([['a','integer'],['b','surd'],['c','surd'],['d','integer'],['e','integer'],['f','surd']])),
  Q('Exercise 1.1 · Question 4',`Is each of these numbers rational or irrational? Give a reason for each answer.${subs([['a',`2 + ${SQ(2)}`],['b',SQ('2 + 2')],['c',`4 + ${CR(4)}`],['d',CR('4 + 4')]])}`,subs([['a',`irrational, because ${SQ(2)} is irrational`],['b',`rational, because it is equal to ${SQ(4)} = 2`],['c',`irrational, because ${CR(4)} is irrational`],['d',`rational, because it is equal to ${CR(8)} = 2`]])),
  Q('Exercise 1.1 · Question 5',`Find ${subs([['a','two irrational numbers that add up to 0'],['b','two irrational numbers that add up to 2.']])}`,`Your own answer. The course gives examples: ${subs([['a',`${SQ(2)} and ${MI}${SQ(2)}`],['b',`${SQ(2)} and 2 ${MI} ${SQ(2)}`]])}`),
  Q('Exercise 1.1 · Question 6 (Think like a mathematician)',`${subs([['a',`Use a calculator to find &nbsp;i ${SQ(8)} × ${SQ(2)} &nbsp; ii ${SQ(3)} × ${SQ(12)} &nbsp; iii ${SQ(20)} × ${SQ(5)} &nbsp; iv ${SQ(2)} × ${SQ(18)}`],['b','What do you notice about your answers?'],['c','Find another multiplication similar to the multiplications in part a.'],['d','Find similar multiplications using cube roots instead of square roots.']])}`,subs([['a','i 4 &nbsp; ii 6 &nbsp; iii 10 &nbsp; iv 6'],['b','They are all positive integers.'],['c','Your own answer.'],['d','Your own answer.']])),
  Q('Exercise 1.1 · Question 7',`Without using a calculator, show that ${subs([['a',`7 &lt; ${SQ(55)} &lt; 8`],['b',`4 &lt; ${CR(100)} &lt; 5`]])}`,subs([['a',`${PW(7,2)} = 49 and ${PW(8,2)} = 64`],['b',`${PW(4,3)} = 64 and ${PW(5,3)} = 125`]])),
  Q('Exercise 1.1 · Question 8','Without using a calculator, find an irrational number between'+subs([['a','4 and 5'],['b','12 and 13.']]),subs([['a','The square root of any integer between 16 and 25 is a possible answer.'],['b','The square root of any integer between 144 and 169 is a possible answer.']])),
  Q('Exercise 1.1 · Question 9',`Without using a calculator, estimate ${subs([['a',`${SQ(190)} to the nearest integer`],['b',`${CR(190)} to the nearest integer.`]])}`,subs([['a','14'],['b','6']])),
  Q('Exercise 1.1 · Question 10',`${subs([['a',`Use a calculator to find &nbsp;i (${SQ(2)} + 1) × (${SQ(2)} ${MI} 1) &nbsp; ii (${SQ(3)} + 1) × (${SQ(3)} ${MI} 1) &nbsp; iii (${SQ(4)} + 1) × (${SQ(4)} ${MI} 1)`],['b','Continue the pattern of the multiplications in part a.'],['c',`Generalise the results to find (${SQ('N')} + 1) × (${SQ('N')} ${MI} 1) where N is a positive integer.`],['d','Check your generalisation with further examples.']])}`,subs([['a','i 1 &nbsp; ii 2 &nbsp; iii 3'],['b',`(${SQ(5)} + 1) × (${SQ(5)} ${MI} 1) = 4, and so on`],['c',`(${SQ('N')} + 1) × (${SQ('N')} ${MI} 1) = N ${MI} 1`],['d','Your own answer.']])),
  Q('Exercise 1.1 · Question 11',`Here is a decimal: 5.020 020 002 000 020 000 020 000 002…<div class="speech" style="margin:10px 0 4px">There's a regular pattern here: one zero, then two zeros, then three, and so on. So this number is rational.</div><div class="who">Arun (his words are shortened here)</div>${subs([['a','Is Arun correct? Give a reason for your answer.'],['b',"Compare your answer with a partner's. Do you agree? If not, who is correct?"]])}`,subs([['a','No. It is not a repeating pattern.'],['b','Your own answer.']])),
  Q('Exercise 1.1 · Question 11 c (Reflection)',`Are these statements true or false?${subs([['i','The sum of two integers is always an integer.'],['ii','The sum of two rational numbers is always a rational number.'],['iii','The sum of two irrational numbers is always an irrational number.']])}<p>A calculator answer is 3.646 153 846, rounded to 9 decimal places. Can you decide whether the number is rational or irrational?</p>`,`${subs([['i','true'],['ii','true'],['iii','false']])}<p>No. The decimal might repeat or it might not, so you can't tell from the calculator answer.</p>`)
 ],
 checklist:['I know the difference between rational numbers and irrational numbers.','I can use square numbers to estimate a square root.','I can use cube numbers to estimate a cube root.']},

{id:'1.2',title:'Standard form',src:'Section 1.2',
 goals:['write large numbers in standard form','write small numbers in standard form'],
 hook:{q:'The Sun is about 149 600 000 km away. That is a lot of zeros to write. Is there a shorter way?',a:`Yes. In standard form it is ${SF('1.496',8)} km. The "8" tells you how many places to move the decimal point.`},
 big:`Standard form is a short way to write very big and very small numbers: a number from 1 up to (but not including) 10, times a power of 10.`,
 steps:[
 {t:'Multiplying by 10, 100, 1000',refresh:true,body:`<p>When you multiply by 10, every digit moves <b>one place to the left</b>. The number gets 10 times bigger.</p>
  <p>Dividing by 10 moves every digit <b>one place to the right</b>.</p>
  <div class="ex"><span class="kicker">From the book</span><p>4.67 × 10 = 46.7 &nbsp; 4.67 × 100 = 467 &nbsp; 4.67 × 1000 = 4670</p></div>
  <div class="plain"><span class="kicker">Tip</span><p>× 100 is just × 10, twice. × 1000 is × 10 three times.</p></div>`,
  vis:'pv',check:C('What is 4.67 × 100?',['4.6700','46.7','467','4670'],2,'× 100 moves the digits two places left: 4.67 → 46.7 → 467.')},
 {t:'Powers of 10',body:`<p>The small raised number on 10 tells you how many tens are multiplied together. It is the same as the number of zeros.</p>
  <div class="ex"><p>${PW(10,2)} = 10 × 10 = 100 (2 zeros)</p><p>${PW(10,3)} = 1000 (3 zeros)</p><p>${PW(10,6)} = 1 000 000 = one million</p><p>${PW(10,9)} = 1 000 000 000 = one billion</p></div>
  <p>So 4.67 × ${PW(10,2)} is the same as 4.67 × 100 = 467.</p>`,
  vis:'tens',check:C(`Which power of 10 is one million?`,[PW(10,5),PW(10,6),PW(10,7),PW(10,1000000)],1,`One million = 1 000 000 has 6 zeros, so it is ${PW(10,6)}.`)},
 {t:'What standard form looks like',body:`<p>A number in <span class="kw">standard form</span> has two parts:</p>
  <div class="bigm">a × 10<sup>n</sup></div>
  <ul><li><b>a</b> is at least 1 and less than 10 (written 1 ⩽ a &lt; 10)</li><li><b>n</b> is an integer (it can be negative)</li></ul>
  <div class="plain"><span class="kicker">Other name</span><p>Standard form is also called <span class="kw">scientific notation</span>.</p></div>
  <div class="ex"><span class="kicker">Exercise 1.2, Question 10</span><p>65 × ${PW(10,4)} is <b>not</b> standard form, because 65 is not between 1 and 10.</p></div>`,
  vis:'anatomy',check:C('Which one is in standard form?',['65 × 10<sup>4</sup>','6.5 × 10<sup>5</sup>','0.65 × 10<sup>6</sup>','6.5 × 100 000'],1,'Only 6.5 × 10<sup>5</sup> has a front number between 1 and 10 and a power of 10.')},
 {t:'Big numbers into standard form',body:`<p>Count how many places the decimal point hops to land just after the <b>first digit that isn't zero</b>. That count is the power.</p>
  <div class="ex"><span class="kicker">Worked example 1.2</span><p>256 million = 256 000 000. The point hops 8 places to sit after the 2.</p><p>So 256 million = ${SF('2.56',8)}.</p><p>25.6 billion = 25 600 000 000 = ${SF('2.56',10)}.</p></div>
  <p>Try your own numbers with the hopper.</p>`,
  vis:'hopper',check:C('Write 63 000 000 in standard form.',[SF('63',6),SF('6.3',7),SF('6.3',6),SF('0.63',8)],1,'The point hops 7 places to sit after the 6: 6.3 × 10<sup>7</sup>.')},
 {t:'Small numbers: negative powers',body:`<p>For numbers smaller than 1, the point hops to the <b>right</b>, and the power is <b>negative</b>.</p>
  <div class="ex"><span class="kicker">From the book</span><p>4.67 × 10<sup>${MI}1</sup> = 0.467 &nbsp; 4.67 × 10<sup>${MI}2</sup> = 0.0467 &nbsp; 4.67 × 10<sup>${MI}3</sup> = 0.00467</p><p>0.000 025 6 = ${SF('2.56',MI+'5')}</p></div>
  <div class="plain"><span class="kicker">Tip</span><p>Think of × 10<sup>${MI}1</sup> as ÷ 10.</p></div>`,
  vis:'tenstair',check:C('Write 0.000 812 in standard form.',[SF('8.12',4),SF('8.12',MI+'4'),SF('812',MI+'6'),SF('8.12',MI+'3')],1,'The point hops 4 places right to sit after the 8, so the power is −4.')},
 {t:'Comparing and adding',body:`<p><b>To compare</b>, look at the powers first. The bigger power wins. If the powers match, compare the front numbers.</p>
  <p><b>To add</b> numbers with the same power, add the front numbers and keep the power. Then tidy up if the front number is 10 or more.</p>
  <div class="ex"><span class="kicker">Exercise 1.2, Question 12</span><p>${SF('2.5',6)} + ${SF('3.6',6)} = ${SF('6.1',6)}</p><p>${SF('9.2',4)} + ${SF('8.3',4)} = 17.5 × 10<sup>4</sup> = ${SF('1.75',5)}</p></div>
  <div class="plain"><span class="kicker">Shortcut from Question 14</span><p>To multiply by 10, add 1 to the power. To multiply by 1000, add 3. To divide by 1000, subtract 3.</p></div>`,
  vis:'compare',check:C(`Which is bigger: ${SF(3,5)} or ${SF(9,4)}?`,[SF(3,5),SF(9,4),'They are equal'],0,`Compare the powers first: 5 is bigger than 4. ${SF(3,5)} = 300 000 and ${SF(9,4)} = 90 000.`)}
 ],
 mistakes:[[`65 × ${PW(10,4)} is in standard form.`,`The front number must be at least 1 and less than 10. It should be 6.5 × ${PW(10,5)}.`],[`0.0015 = 1.5 × 10<sup>3</sup>`,`Small numbers have a negative power: 0.0015 = 1.5 × 10<sup>${MI}3</sup>.`],[`${SF('9.2',4)} + ${SF('8.3',4)} = 17.5 × ${PW(10,4)}, and that's the final answer.`,`17.5 is too big for standard form. Write it as ${SF('1.75',5)}.`]],
 bq:[
  Q('Exercise 1.2 · Question 1','Write these numbers in standard form.'+subs([['a','300 000'],['b','320 000'],['c','328 000'],['d','328 710']]),subs([['a',SF(3,5)],['b',SF('3.2',5)],['c',SF('3.28',5)],['d',SF('3.2871',5)]])),
  Q('Exercise 1.2 · Question 2','Write these numbers in standard form.'+subs([['a','63 000 000'],['b','488 000 000'],['c','3 040 000'],['d','520 000 000 000']]),subs([['a',SF('6.3',7)],['b',SF('4.88',8)],['c',SF('3.04',6)],['d',SF('5.2',11)]])),
  Q('Exercise 1.2 · Question 3','These numbers are in standard form. Write each number in full.'+subs([['a',SF('5.4',3)],['b',SF('1.41',6)],['c',SF('2.337',10)],['d',SF('8.725',7)]]),subs([['a','5400'],['b','1 410 000'],['c','23 370 000 000'],['d','87 250 000']])),
  Q('Exercise 1.2 · Question 4',`Here are the distances of some planets from the Sun. Write each distance in standard form.<div class="scrollx"><table class="dt"><tr><th>Planet</th><th>Mercury</th><th>Mars</th><th>Uranus</th></tr><tr><th>Distance (km)</th><td>57 900 000</td><td>227 900 000</td><td>2 870 000 000</td></tr></table></div>`,`Mercury ${SF('5.79',7)} km; Mars ${SF('2.279',8)} km; Uranus ${SF('2.87',9)} km`),
  Q('Exercise 1.2 · Question 5',`Here are the areas of four countries.<div class="scrollx"><table class="dt"><tr><th>Country</th><th>China</th><th>Indonesia</th><th>Russia</th><th>Kazakhstan</th></tr><tr><th>Area (km<sup>2</sup>)</th><td>${SF('9.6',6)}</td><td>${SF('1.9',6)}</td><td>${SF('1.7',7)}</td><td>${SF('2.7',6)}</td></tr></table></div>${subs([['a','Which country has the largest area?'],['b','Which country has the smallest area?'],['c','Copy and complete this sentence with a whole number: The largest country is approximately … times larger than the smallest country.']])}`,subs([['a','Russia'],['b','Indonesia'],['c','The largest country is approximately 9 times larger than the smallest country.']])),
  Q('Exercise 1.2 · Question 6','Write these numbers in standard form.'+subs([['a','0.000 007'],['b','0.000 812'],['c','0.000 066 91'],['d','0.000 000 205']]),subs([['a',SF(7,MI+'6')],['b',SF('8.12',MI+'4')],['c',SF('6.691',MI+'5')],['d',SF('2.05',MI+'7')]])),
  Q('Exercise 1.2 · Question 7','These numbers are in standard form. Write each number in full.'+subs([['a',SF('1.5',MI+'3')],['b',SF('1.234',MI+'5')],['c',SF('7.9',MI+'8')],['d',SF('9.003',MI+'4')]]),subs([['a','0.0015'],['b','0.000 012 34'],['c','0.000 000 079'],['d','0.000 900 3']])),
  Q('Exercise 1.2 · Question 8',`The mass of an electron is ${SF('9.11',MI+'31')} kg. This is 0.000…911 kg.${subs([['a','How many zeros are there between the decimal point and the 9?'],['b','Work out the mass of 1 million electrons. Give the answer in kilograms in standard form.']])}`,subs([['a','30'],['b',SF('9.11',MI+'25')+' kg']])),
  Q('Exercise 1.2 · Question 9',`Here are four numbers: &nbsp;w = ${SF('9.81',MI+'5')} &nbsp; x = ${SF('2.8',MI+'4')} &nbsp; y = ${SF('9.091',MI+'5')} &nbsp; z = ${SF(4,MI+'4')}${subs([['a','Which number is the largest?'],['b','Which number is the smallest?']])}`,subs([['a','z'],['b','y']])),
  Q('Exercise 1.2 · Question 10',`${subs([['a',`Explain why the number 65 × ${PW(10,4)} is not in standard form.`],['b',`Write 65 × ${PW(10,4)} in standard form.`],['c',`Write 48.3 × ${PW(10,6)} in standard form.`]])}`,subs([['a','65 is not between 1 and 10.'],['b',SF('6.5',5)],['c',SF('4.83',7)]])),
  Q('Exercise 1.2 · Question 11','Write these numbers in standard form.'+subs([['a','15 × 10<sup>'+MI+'3</sup>'],['b','27.3 × 10<sup>'+MI+'4</sup>'],['c','50 × 10<sup>'+MI+'9</sup>']]),subs([['a',SF('1.5',MI+'2')],['b',SF('2.73',MI+'3')],['c',SF(5,MI+'8')]])),
  Q('Exercise 1.2 · Question 12','Do these additions. Write the answers in standard form.'+subs([['a',SF('2.5',6)+' + '+SF('3.6',6)],['b',SF('4.6',5)+' + '+SF('1.57',5)],['c',SF('9.2',4)+' + '+SF('8.3',4)]]),subs([['a',SF('6.1',6)],['b',SF('6.17',5)],['c',SF('1.75',5)]])),
  Q('Exercise 1.2 · Question 13','Do these additions. Write the answers in standard form.'+subs([['a',SF('4.5',MI+'6')+' + '+SF('3.1',MI+'6')],['b',SF('5.12',MI+'5')+' + '+SF('2.9',MI+'5')],['c',SF(9,MI+'8')+' + '+SF(7,MI+'8')]]),subs([['a',SF('7.6',MI+'6')],['b',SF('8.02',MI+'5')],['c',SF('1.6',MI+'7')]])),
  Q('Exercise 1.2 · Question 14',`${subs([['a',`Multiply these numbers by 10. Give each answer in standard form. &nbsp;i ${SF(7,5)} &nbsp; ii ${SF('3.4',6)} &nbsp; iii ${SF('4.1',MI+'5')} &nbsp; iv ${SF('1.37',MI+'4')}`],['b','Generalise your results from part a.'],['c','Describe how to multiply or divide a number in standard form by 1000.'],['d','What are the advantages of writing numbers in standard form?']])}`,subs([['a',`i ${SF(7,6)} &nbsp; ii ${SF('3.4',7)} &nbsp; iii ${SF('4.1',MI+'4')} &nbsp; iv ${SF('1.37',MI+'3')}`],['b','To multiply a number in standard form by 10, you add 1 to the index.'],['c','To multiply by 1000, add 3 to the index. To divide by 1000, subtract 3 from the index.'],['d','You can compare them easily, you don\'t need lots of zeros, and you can enter them in a calculator.']]))
 ],
 checklist:['I can write large numbers in standard form.','I can write small numbers in standard form.','I can write a number in standard form out in full.']},

{id:'1.3',title:'Indices',src:'Section 1.3',
 goals:['use positive, negative and zero indices','use the index laws for multiplication and division'],
 hook:{q:`${PW(3,2)} = 9 and ${PW(3,1)} = 3. Following the pattern, what could ${PW(3,0)} be?`,a:`Each step to the left divides by 3. 3 ÷ 3 = 1, so ${PW(3,0)} = 1. It looks strange, but it fits the pattern.`},
 big:`The index (the small raised number) counts how many times you multiply. Negative and zero indices follow the same pattern, just going the other way.`,
 steps:[
 {t:'What an index means',refresh:true,body:`<p>The <span class="kw">index</span> is the small raised number. It tells you how many copies to multiply.</p>
  <div class="ex"><p>${PW(3,4)} = 3 × 3 × 3 × 3 = 81</p><p>${PW(2,5)} = 2 × 2 × 2 × 2 × 2 = 32</p></div>
  <div class="plain"><span class="kicker">Careful</span><p>${PW(3,4)} is not 3 × 4. It is four 3s multiplied.</p></div>`,
  vis:'chips',check:C(`What is ${PW(2,5)}?`,['10','25','32','7'],2,`${PW(2,5)} = 2 × 2 × 2 × 2 × 2 = 32.`)},
 {t:'The powers of 3 staircase',body:`<p>Look at the powers of 3 from the book:</p>
  <div class="scrollx"><table class="dt"><tr><th>${PW(3,2)}</th><th>${PW(3,3)}</th><th>${PW(3,4)}</th><th>${PW(3,5)}</th><th>${PW(3,6)}</th></tr><tr><td>9</td><td>27</td><td>81</td><td>243</td><td>729</td></tr></table></div>
  <p>Move <b>right</b>: the index goes up 1 and you <b>multiply by 3</b>.</p><p>Move <b>left</b>: the index goes down 1 and you <b>divide by 3</b>.</p>
  <p>Keep going left past ${PW(3,1)} = 3 and you get ${PW(3,0)} = 1, then ${PW(3,MI+'1')} = ${F(1,3)}, then ${PW(3,MI+'2')} = ${F(1,9)}.</p>`,
  vis:'stair3',check:C(`What is ${PW(3,0)}?`,['0','1','3',F(1,3)],1,`3 ÷ 3 = 1, so ${PW(3,0)} = 1.`)},
 {t:'Zero and negative indices',body:`<p>The pattern works for every positive whole number, not only 3:</p>
  <div class="bigm">a<sup>0</sup> = 1 &nbsp;&nbsp;&nbsp; a<sup>${MI}n</sup> = ${F(1,'a<sup>n</sup>')}</div>
  <div class="ex"><span class="kicker">From the book</span><p>5<sup>${MI}2</sup> = ${F(1,PW(5,2))} = ${F(1,25)} &nbsp;&nbsp; 8<sup>${MI}3</sup> = ${F(1,PW(8,3))} = ${F(1,512)} &nbsp;&nbsp; ${PW(6,0)} = 1</p></div>
  <div class="plain"><span class="kicker">In plain words</span><p>A negative index means "1 over" the same power with a positive index.</p></div>`,
  vis:'negflip',check:C(`What is 4<sup>${MI}1</sup>?`,[MI+'4',F(1,4),'0','4'],1,`4<sup>${MI}1</sup> = ${F(1,PW(4,1))} = ${F(1,4)}. A negative index never makes the answer negative.`)},
 {t:'Multiplying powers: add the indices',body:`<p>When the base numbers are the same, count all the copies together.</p>
  <div class="ex"><p>${PW(3,2)} × ${PW(3,3)} = (3 × 3) × (3 × 3 × 3) = ${PW(3,5)}</p></div>
  <div class="bigm">n<sup>a</sup> × n<sup>b</sup> = n<sup>a + b</sup></div>
  <p>It also works with negative indices. The book shows ${PW(3,2)} × 3<sup>${MI}1</sup> = 3 and 3<sup>${MI}1</sup> × 3<sup>${MI}1</sup> = 3<sup>${MI}2</sup>.</p>`,
  vis:'mul',check:C(`Write 5<sup>4</sup> × 5<sup>${MI}2</sup> as a single power.`,[PW(5,2),PW(5,6),PW(5,MI+'8'),PW(25,2)],0,`Add the indices: 4 + (${MI}2) = 2. So the answer is ${PW(5,2)}.`)},
 {t:'Dividing powers: subtract the indices',body:`<p>Dividing cancels copies from the top and bottom.</p>
  <div class="ex"><p>${PW(2,5)} ÷ ${PW(2,3)} = ${F('2 × 2 × 2 × 2 × 2','2 × 2 × 2')} = ${PW(2,2)}</p></div>
  <div class="bigm">n<sup>a</sup> ÷ n<sup>b</sup> = n<sup>a ${MI} b</sup></div>
  <div class="ex"><span class="kicker">Exercise 1.3, Question 15</span><p>${PW(6,2)} ÷ ${PW(6,5)} = 6<sup>2 ${MI} 5</sup> = 6<sup>${MI}3</sup></p></div>`,
  vis:'div',check:C(`Write ${PW(10,3)} ÷ ${PW(10,8)} as a single power.`,[PW(10,5),'10<sup>'+MI+'5</sup>','10<sup>11</sup>',PW(1,5)],1,`Subtract the indices: 3 ${MI} 8 = ${MI}5. So the answer is 10<sup>${MI}5</sup>.`)},
 {t:'Changing the base number',body:`<p>Some numbers are powers of smaller numbers: 8 = ${PW(2,3)}, 27 = ${PW(3,3)}, 9 = ${PW(3,2)}.</p>
  <p>Swap them in, then add the indices:</p>
  <div class="ex"><span class="kicker">Exercise 1.3, Question 17</span><p>${PW(8,2)} = ${PW(2,3)} × ${PW(2,3)} = ${PW(2,6)}</p><p>${PW(27,2)} = ${PW(3,3)} × ${PW(3,3)} = ${PW(3,6)}</p></div>`,
  vis:'base',check:C(`Write ${PW(9,2)} as a power of 3.`,[PW(3,2),PW(3,3),PW(3,4),PW(3,18)],2,`9 = ${PW(3,2)}, so ${PW(9,2)} = ${PW(3,2)} × ${PW(3,2)} = ${PW(3,4)}.`)}
 ],
 mistakes:[[`${PW(3,0)} = 0`,`${PW(3,0)} = 1. Anything (except 0) to the power 0 is 1.`],[`5<sup>${MI}2</sup> = ${MI}25`,`A negative index means "1 over": 5<sup>${MI}2</sup> = ${F(1,25)}.`],[`${PW(3,2)} × ${PW(3,3)} = ${PW(3,6)} (multiplying the indices)`,`Add the indices when you multiply: ${PW(3,5)}.`]],
 bq:[
  Q('Exercise 1.3 · Question 1','Write each number as a fraction.'+subs([['a','4<sup>'+MI+'1</sup>'],['b','2<sup>'+MI+'3</sup>'],['c','9<sup>'+MI+'2</sup>'],['d','6<sup>'+MI+'3</sup>'],['e','10<sup>'+MI+'4</sup>'],['f','2<sup>'+MI+'5</sup>']]),subs([['a',F(1,4)],['b',F(1,8)],['c',F(1,81)],['d',F(1,216)],['e',F(1,'10 000')],['f',F(1,32)]])),
  Q('Exercise 1.3 · Question 2',`Here are five numbers: &nbsp;2<sup>${MI}4</sup> &nbsp; 3<sup>${MI}3</sup> &nbsp; 4<sup>${MI}2</sup> &nbsp; 5<sup>${MI}1</sup> &nbsp; ${PW(6,0)}<br>List the numbers in order of size, smallest first.`,`3<sup>${MI}3</sup>, then 2<sup>${MI}4</sup> and 4<sup>${MI}2</sup> (these two are equal), then 5<sup>${MI}1</sup>, then ${PW(6,0)}`),
  Q('Exercise 1.3 · Question 3','Write these numbers as powers of 2.'+subs([['a',F(1,2)],['b',F(1,4)],['c','64'],['d',F(1,64)],['e','1'],['f','8<sup>'+MI+'1</sup>']]),subs([['a','2<sup>'+MI+'1</sup>'],['b','2<sup>'+MI+'2</sup>'],['c',PW(2,6)],['d','2<sup>'+MI+'6</sup>'],['e',PW(2,0)],['f','2<sup>'+MI+'3</sup>']])),
  Q('Exercise 1.3 · Question 4','Write each number as a power of 10.'+subs([['a','100'],['b','1000'],['c','1'],['d','0.1'],['e','0.001'],['f','0.000 001']]),subs([['a',PW(10,2)],['b',PW(10,3)],['c',PW(10,0)],['d','10<sup>'+MI+'1</sup>'],['e','10<sup>'+MI+'3</sup>'],['f','10<sup>'+MI+'6</sup>']])),
  Q('Exercise 1.3 · Question 5',`Write ${F(1,64)}`+subs([['a','as a power of 64'],['b','as a power of 8'],['c','as a power of 4'],['d','as a power of 2.']]),subs([['a','64<sup>'+MI+'1</sup>'],['b','8<sup>'+MI+'2</sup>'],['c','4<sup>'+MI+'3</sup>'],['d','2<sup>'+MI+'6</sup>']])),
  Q('Exercise 1.3 · Question 6',subs([['a',`Write ${F(1,81)} as a power of a positive integer.`],['b','How many different ways can you write the answer to part a?']]),subs([['a',`3<sup>${MI}4</sup> or 9<sup>${MI}2</sup> or 81<sup>${MI}1</sup>`],['b','Three ways, the ones in part a.']])),
  Q('Exercise 1.3 · Question 7','When x = 6, find the value of'+subs([['a','x<sup>2</sup>'],['b','x<sup>'+MI+'2</sup>'],['c','x<sup>0</sup>'],['d','x<sup>'+MI+'3</sup>']]),subs([['a','36'],['b',F(1,36)],['c','1'],['d',F(1,216)]])),
  Q('Exercise 1.3 · Question 8','Write m<sup>'+MI+'2</sup> as a fraction when'+subs([['a','m = 9'],['b','m = 15'],['c','m = 1'],['d','m = 20']]),subs([['a',F(1,81)],['b',F(1,225)],['c','1'],['d',F(1,400)]])),
  Q('Exercise 1.3 · Question 9',`y = x<sup>2</sup> + x<sup>${MI}2</sup> and x is a positive number.${subs([['a','Write y as a mixed number when &nbsp;i x = 1 &nbsp; ii x = 2 &nbsp; iii x = 3'],['b','Find the value of x when &nbsp;i y = 25.04 &nbsp; ii y = 100.01']])}`,subs([['a',`i 2 &nbsp; ii ${MX(4,1,4)} &nbsp; iii ${MX(9,1,9)}`],['b','i x = 5 &nbsp; ii x = 10']])),
  Q('Exercise 1.3 · Question 10',`${subs([['a',`Write the answer to each multiplication as a power of 3. &nbsp;i ${PW(3,2)} × ${PW(3,3)} &nbsp; ii ${PW(3,4)} × ${PW(3,5)} &nbsp; iii ${PW(3,6)} × ${PW(3,4)} &nbsp; iv 3 × ${PW(3,5)}`],['b',`You used the rule 3<sup>a</sup> × 3<sup>b</sup> = 3<sup>a+b</sup> when the indices are positive integers. Show that the rule still gives the correct answers when a or b is negative: &nbsp;i ${PW(3,2)} × 3<sup>${MI}1</sup> &nbsp; ii 3<sup>${MI}2</sup> × 3 &nbsp; iii ${PW(3,3)} × 3<sup>${MI}1</sup> &nbsp; iv 3<sup>${MI}1</sup> × 3<sup>${MI}1</sup> &nbsp; v 3<sup>${MI}2</sup> × 3<sup>${MI}1</sup>`],['c','Write two examples of your own to show that the rule works.'],['d','Give your work to a partner to check.']])}`,subs([['a',`i ${PW(3,5)} &nbsp; ii ${PW(3,9)} &nbsp; iii ${PW(3,10)} &nbsp; iv ${PW(3,6)}`],['b',`i 3 &nbsp; ii 3<sup>${MI}1</sup> &nbsp; iii ${PW(3,2)} &nbsp; iv 3<sup>${MI}2</sup> &nbsp; v 3<sup>${MI}3</sup>`],['c','Your own answers.'],['d','Your own answers.']])),
  Q('Exercise 1.3 · Question 11','Write the answer to each multiplication as a power of 5.'+subs([['a',`${PW(5,4)} × ${PW(5,2)}`],['b',`${PW(5,4)} × 5<sup>${MI}2</sup>`],['c',`5<sup>${MI}4</sup> × ${PW(5,2)}`],['d',`5<sup>${MI}4</sup> × 5<sup>${MI}2</sup>`]]),subs([['a',PW(5,6)],['b',PW(5,2)],['c','5<sup>'+MI+'2</sup>'],['d','5<sup>'+MI+'6</sup>']])),
  Q('Exercise 1.3 · Question 12','Write the answer to each multiplication as a single power.'+subs([['a',`6<sup>${MI}3</sup> × ${PW(6,2)}`],['b',`${PW(7,5)} × 7<sup>${MI}2</sup>`],['c',`11<sup>${MI}4</sup> × 11<sup>${MI}6</sup>`],['d',`4<sup>${MI}6</sup> × ${PW(4,2)}`]]),subs([['a','6<sup>'+MI+'1</sup>'],['b',PW(7,3)],['c','11<sup>'+MI+'10</sup>'],['d','4<sup>'+MI+'4</sup>']])),
  Q('Exercise 1.3 · Question 13','Find the value of x in each case.'+subs([['a',`${PW(2,5)} × 2<sup>x</sup> = ${PW(2,9)}`],['b',`3<sup>x</sup> × 3<sup>${MI}2</sup> = ${PW(3,4)}`],['c',`4<sup>x</sup> × 4<sup>${MI}3</sup> = 4<sup>${MI}5</sup>`],['d',`12<sup>${MI}3</sup> × 12<sup>x</sup> = ${PW(12,2)}`]]),subs([['a','x = 4'],['b','x = 6'],['c',`x = ${MI}2`],['d','x = 5']])),
  Q('Exercise 1.3 · Question 14 (Think like a mathematician)',`${subs([['a',`Write as a single power: &nbsp;i ${PW(2,5)} ÷ ${PW(2,3)} &nbsp; ii ${PW(4,5)} ÷ ${PW(4,2)} &nbsp; iii ${PW(5,6)} ÷ ${PW(5,5)} &nbsp; iv ${PW(2,10)} ÷ ${PW(2,7)}`],['b',`The rule for part a is n<sup>a</sup> ÷ n<sup>b</sup> = n<sup>a ${MI} b</sup> when a and b are positive integers. Write some examples to show that this rule also works for indices that are negative integers.`],['c','Give your examples to a partner to check.']])}`,subs([['a',`i ${PW(2,2)} &nbsp; ii ${PW(4,3)} &nbsp; iii ${PW(5,1)} or 5 &nbsp; iv ${PW(2,3)}`],['b','Your own answers.'],['c','Your own answers.']])),
  Q('Exercise 1.3 · Question 15','Write the answer to each division as a single power.'+subs([['a',`${PW(6,2)} ÷ ${PW(6,5)}`],['b',`${PW(9,3)} ÷ ${PW(9,4)}`],['c',`${PW(15,2)} ÷ ${PW(15,6)}`],['d',`${PW(10,3)} ÷ ${PW(10,8)}`]]),subs([['a','6<sup>'+MI+'3</sup>'],['b','9<sup>'+MI+'1</sup>'],['c','15<sup>'+MI+'4</sup>'],['d','10<sup>'+MI+'5</sup>']])),
  Q('Exercise 1.3 · Question 16','Write the answer to each division as a single power.'+subs([['a',`${PW(2,2)} ÷ 2<sup>${MI}3</sup>`],['b',`${PW(8,5)} ÷ 8<sup>${MI}2</sup>`],['c',`5<sup>${MI}4</sup> ÷ ${PW(5,2)}`],['d',`12<sup>${MI}3</sup> ÷ 12<sup>${MI}5</sup>`]]),subs([['a',PW(2,5)],['b',PW(8,7)],['c','5<sup>'+MI+'6</sup>'],['d',PW(12,2)]])),
  Q('Exercise 1.3 · Question 17','Write down'+subs([['a',`${PW(8,2)} as a power of 2`],['b',`8<sup>${MI}2</sup> as a power of 2`],['c',`${PW(27,2)} as a power of 3`],['d',`27<sup>${MI}2</sup> as a power of 3`],['e',`${PW(27,2)} as a power of 9`],['f',`27<sup>${MI}2</sup> as a power of 9.`]]),subs([['a',PW(2,6)],['b','2<sup>'+MI+'6</sup>'],['c',PW(3,6)],['d','3<sup>'+MI+'6</sup>'],['e',PW(9,3)],['f','9<sup>'+MI+'3</sup>']]))
 ],
 checklist:['I can use positive, negative and zero indices.','I can use the index law for multiplication.','I can use the index law for division.']}
];

const KEYWORDS1=[
 {id:'k1',topic:'1.1',t:'integer',d:'A whole number. It can be positive, negative or zero, like 13, −26 or 100 004.'},
 {id:'k2',topic:'1.1',t:'rational number',d:'A number you can write as a fraction. Its decimal stops or repeats.'},
 {id:'k3',topic:'1.1',t:'irrational number',d:'A number you can\'t write as a fraction. Its decimal never stops and never repeats, like √7 = 2.645751…'},
 {id:'k4',topic:'1.1',t:'surd',d:'An irrational number that is a square root or a cube root, like √23 or ∛10.'},
 {id:'k5',topic:'1.2',t:'standard form',d:'A way to write a number as a × 10ⁿ, where a is from 1 up to (not including) 10 and n is an integer.'},
 {id:'k6',topic:'1.2',t:'scientific notation',d:'Another name for standard form.'},
 {id:'k7',topic:'1.3',t:'index',d:'The small raised number in a power. In 3⁴ the index is 4: multiply four 3s.'}
];

const CYP1=[
 {p:'1',q:'Write whether each number is rational or irrational.'+subs([['a',SQ(4)],['b',SQ(5)],['c',SQ('6.25')],['d',SQ('62.5')],['e',SQ(625)]]),a:subs([['a','rational'],['b','irrational'],['c','rational'],['d','irrational'],['e','rational']])},
 {p:'2',q:'Write whether each number is rational or irrational. Give a reason for each answer.'+subs([['a',SQ(PW(3,2)+' + '+PW(4,2))],['b',`${SQ(9)} + ${SQ(7)}`]]),a:subs([['a',`rational, because it is equal to ${SQ(25)} = 5`],['b',`irrational, because it is 3 + ${SQ(7)} and ${SQ(7)} is a surd`]])},
 {p:'3',q:`Without using a calculator, find an integer n such that n &lt; ${CR(50)} &lt; n + 1.`,a:'n = 3'},
 {p:'4',q:'Write each number in standard form.'+subs([['a','86 000 000 000'],['b','0.000 006 45']]),a:subs([['a',SF('8.6',10)],['b',SF('6.45',MI+'6')]])},
 {p:'5',q:`Write these numbers in order of size, smallest first.<br>A = ${SF(9,MI+'4')} &nbsp; B = ${SF(6,MI+'3')} &nbsp; C = ${SF(8,MI+'5')} &nbsp; D = ${SF('7.5',MI+'4')}`,a:'C, D, A, B'},
 {p:'6',q:'Write each number as a fraction.'+subs([['a','7<sup>'+MI+'2</sup>'],['b','3<sup>'+MI+'4</sup>'],['c','2<sup>'+MI+'7</sup>']]),a:subs([['a',F(1,49)],['b',F(1,81)],['c',F(1,128)]])},
 {p:'7',q:'Write each number as a power of 5.'+subs([['a','125'],['b','1'],['c','0.04']]),a:subs([['a',PW(5,3)],['b',PW(5,0)],['c','5<sup>'+MI+'2</sup>']])},
 {p:'8',q:'Write the answer to each calculation as the power of a single number.'+subs([['a',`${PW(6,8)} × 6<sup>${MI}3</sup>`],['b',`12<sup>${MI}2</sup> × 12<sup>${MI}3</sup>`],['c',`${PW(4,2)} ÷ ${PW(4,8)}`],['d',`15<sup>${MI}4</sup> ÷ 15<sup>${MI}6</sup>`]]),a:subs([['a',PW(6,5)],['b','12<sup>'+MI+'5</sup>'],['c','4<sup>'+MI+'6</sup>'],['d',PW(15,2)]])}
];

const QUIZ1=[
 C(`What is ${SQ(64)}?`,['6','8','32','16'],1,`8 × 8 = 64.`),
 C(`Which number is irrational?`,[SQ(36),SQ(30),'0.75',F(2,3)],1,`30 is not a square number, so ${SQ(30)} never stops and never repeats.`),
 C(`${MX(18,5,11)} = 18.4545… Is it rational?`,['Yes, the decimal repeats','No, the decimal goes on forever'],0,'A decimal that repeats forever comes from a fraction, so it is rational.'),
 C(`${SQ(90)} is between`,['8 and 9','9 and 10','10 and 11','44 and 46'],1,`${PW(9,2)} = 81 and ${PW(10,2)} = 100.`),
 C(`${CR(90)} is between`,['3 and 4','4 and 5','9 and 10','5 and 6'],1,`${PW(4,3)} = 64 and ${PW(5,3)} = 125.`),
 C(`Which is a surd?`,[CR(8),CR(10),SQ(25),'π'],1,`${CR(10)} is an irrational cube root. ${CR(8)} = 2 and ${SQ(25)} = 5 are integers, and π is not a root.`),
 C('Write 488 000 000 in standard form.',[SF('48.8',7),SF('4.88',8),SF('4.88',9),SF('488',6)],1,'The point hops 8 places to sit after the 4.'),
 C(`Write ${SF('1.41',6)} in full.`,['141 000','1 410 000','14 100 000','1.410 000'],1,'Move the point 6 places right: 1 410 000.'),
 C('Write 0.000 007 in standard form.',[SF(7,6),SF(7,MI+'6'),SF(7,MI+'5'),SF('0.7',MI+'5')],1,'The point hops 6 places right to sit after the 7, so the power is −6.'),
 C(`Which is smallest? ${SF(9,MI+'4')}, ${SF(6,MI+'3')}, ${SF(8,MI+'5')}`,[SF(9,MI+'4'),SF(6,MI+'3'),SF(8,MI+'5')],2,'The most negative power (−5) gives the smallest number.'),
 C(`What is 2<sup>${MI}3</sup>?`,[MI+'8',F(1,8),F(1,6),MI+'6'],1,`2<sup>${MI}3</sup> = ${F(1,PW(2,3))} = ${F(1,8)}.`),
 C(`What is ${PW(7,0)}?`,['0','1','7','70'],1,'Any non-zero number to the power 0 is 1.'),
 C(`${PW(6,8)} × 6<sup>${MI}3</sup> =`,[PW(6,5),PW(6,11),'6<sup>'+MI+'24</sup>',PW(36,5)],0,`Add the indices: 8 + (${MI}3) = 5.`),
 C(`${PW(4,2)} ÷ ${PW(4,8)} =`,[PW(4,6),'4<sup>'+MI+'6</sup>',PW(4,4),PW(1,6)],1,`Subtract the indices: 2 ${MI} 8 = ${MI}6.`),
 C('Write 125 as a power of 5.',[PW(5,2),PW(5,3),PW(5,25),PW(25,5)],1,'5 × 5 × 5 = 125.'),
 C(`Write ${PW(8,2)} as a power of 2.`,[PW(2,4),PW(2,5),PW(2,6),PW(2,16)],2,`8 = ${PW(2,3)}, so ${PW(8,2)} = ${PW(2,3)} × ${PW(2,3)} = ${PW(2,6)}.`)
];

/* chapters in the book (titles from the course contents); only chapter 1 is built so far */
const BOOK_CHAPTERS=[[1,'Number and calculation'],[2,'Expressions and formulae'],[3,'Decimals, percentages and rounding'],[4,'Equations and inequalities'],[5,'Angles'],[6,'Statistical investigations'],[7,'Shapes and measurements'],[8,'Fractions'],[9,'Sequences and functions'],[10,'Graphs'],[11,'Ratio and proportion'],[12,'Probability'],[13,'Position and transformation'],[14,'Volume, surface area and symmetry'],[15,'Interpreting and discussing results']];
const CHAPTERS_DATA={
 1:{title:'Number and calculation',topics:TOPICS1,kw:KEYWORDS1,cyp:CYP1,quiz:QUIZ1,cypNote:'The online course does not show marks for these questions.'}
};

/* =================== CHAPTER 2 CONTENT (Expressions and formulae) =================== */
const V_=s=>`<i>${s}</i>`;              // variable in italics
const X2=(b,e)=>`${b}<sup>${e}</sup>`;  // power with letters
const BR=s=>`(${s})`;
const work=lines=>`<div class="ex">${lines.map(l=>`<p class="m" style="white-space:normal">${l}</p>`).join('')}</div>`;

const TOPICS2=[
{id:'2.0',title:'Warm-up: Getting started',src:'Chapter 2 Introduction',
 goals:['remember that a letter stands for a number','remember the order of operations','get comfortable with negative numbers'],
 hook:{q:'Sara thinks of a number. She divides it by 3, then adds 7. How could you write that without knowing her number?',a:`Call her number ${V_('x')}. Then her answer is ${F('x',3)} + 7. That is an <b>expression</b>, and this chapter is all about them.`},
 big:'Algebra is just arithmetic with a letter standing in for a number you don\'t know yet.',
 steps:[
 {t:'A letter is a number in disguise',refresh:true,body:`<p>In algebra, a letter like ${V_('x')} stands for a number.</p>
  <p>When two things are written next to each other, they are <b>multiplied</b>: 3${V_('x')} means 3 × ${V_('x')}.</p>
  <div class="plain"><span class="kicker">Try it</span><p>If ${V_('x')} = 4, then 3${V_('x')} = 3 × 4 = 12, and ${V_('x')} + 5 = 9.</p></div>`,
  vis:'letterbox',check:C(`If ${V_('x')} = 5, what is 2${V_('x')} + 1?`,['8','11','26','16'],1,'2x means 2 × 5 = 10. Then 10 + 1 = 11.')},
 {t:'The order of operations',refresh:true,body:`<p>When a calculation has several parts, do them in this order:</p>
  <ol><li><b>Brackets</b> first</li><li><b>Indices</b> (powers like 4<sup>2</sup>)</li><li><b>Divide and multiply</b></li><li><b>Add and subtract</b> last</li></ol>
  <div class="plain"><span class="kicker">From the book</span><p>Work out brackets and indices before divisions and multiplications. Always work out additions and subtractions last.</p></div>`,
  vis:'order',check:C('What is 2 + 3 × 4?',['20','14','24','9'],1,'Multiply first: 3 × 4 = 12. Then add: 2 + 12 = 14.')},
 {t:'Negative numbers: the two big rules',refresh:true,body:`<p><b>Rule 1.</b> Subtracting a negative is the same as adding: 20 − (−18) = 20 + 18 = 38.</p>
  <p><b>Rule 2.</b> When you multiply or divide, two signs that are the same give a positive answer, and two different signs give a negative answer.</p>
  <div class="ex"><p>−3 × −2 = 6 &nbsp;&nbsp; 6 × −3 = −18 &nbsp;&nbsp; −12 ÷ 2 = −6</p></div>`,
  vis:'negline',check:C('What is 20 − (−18)?',['2','−38','38','−2'],2,'Subtracting −18 is the same as adding 18: 20 + 18 = 38.')}
 ],
 mistakes:[['3x means 3 + x.','3x means 3 × x. Letters next to numbers are multiplied.'],['2 + 3 × 4 = 20, working left to right.','Multiply before you add: 2 + 12 = 14.']],
 bq:[
  Q('Getting started · Question 1','Sara thinks of a number, '+V_('x')+'. She divides the number by 3, then adds 7. Write an expression for the number Sara gets.',`${F('x',3)} + 7`),
  Q('Getting started · Question 2','Copy and complete'+subs([['a','3<sup>2</sup> × 3<sup>4</sup> = 3<sup>□</sup>'],['b',`${F('5<sup>12</sup>','5<sup>9</sup>')} = 5<sup>□</sup>`],['c','(7<sup>2</sup>)<sup>5</sup> = 7<sup>□</sup>']]),subs([['a','3<sup>6</sup>'],['b','5<sup>3</sup>'],['c','7<sup>10</sup>']])),
  Q('Getting started · Question 3','Expand'+subs([['a','x(x + 2)'],['b','3y(4y − 7w)']]),subs([['a','x<sup>2</sup> + 2x'],['b','12y<sup>2</sup> − 21yw']])),
  Q('Getting started · Question 4','Factorise'+subs([['a','4x + 12'],['b','4x<sup>2</sup> + 14x']]),subs([['a','4(x + 3)'],['b','2x(2x + 7)']])),
  Q('Getting started · Question 5','Work out'+subs([['a',`${F(3,4)} + ${F(2,3)}`],['b',`${MX(2,1,2)} − ${MX(1,3,10)}`]]),subs([['a',`${F(17,12)} or ${MX(1,5,12)}`],['b',`${F(6,5)} or ${MX(1,1,5)}`]])),
  Q('Getting started · Question 6',subs([['a','Use the formula F = ma to work out F when m = 10 and a = 2.5.'],['b','Rearrange the formula F = ma to make a the subject.'],['c','Use your formula in part b to work out a when F = 72 and m = 12.']]),subs([['a','F = 25'],['b',`a = ${F('F','m')}`],['c','a = 6']]))
 ],
 checklist:[]},

{id:'2.1',title:'Substituting into expressions',src:'Section 2.1',
 goals:['use the correct order of operations in algebraic expressions'],
 hook:{q:`If ${V_('x')} = −3, is ${V_('x')}<sup>2</sup> equal to 9 or −9?`,a:`It is 9. ${V_('x')}<sup>2</sup> means (−3) × (−3), and two negatives multiplied give a positive. Writing −3<sup>2</sup> without brackets is the trap: the book shows this exact mistake in Pierre's homework.`},
 big:'Substitute means swap each letter for its number, put negative numbers in brackets, then follow the order of operations.',
 steps:[
 {t:'Swap the letters for numbers',body:`<p><b>Substitute</b> means replace each letter with its value. Write × signs back in, and put negative numbers in brackets so you don't lose the minus sign.</p>
  <div class="ex"><span class="kicker">Worked example 2.1a</span><p>5a − 6b when a = 4 and b = −3</p><p>= 5 × 4 − 6 × (−3)</p><p>= 20 − (−18) = 20 + 18 = 38</p></div>
  <p>Use the stepper to see each line appear.</p>`,
  vis:'subst',check:C('Work out a + 2b when a = −2 and b = 3.',['4','8','−8','1'],0,'a + 2b = −2 + 2 × 3 = −2 + 6 = 4. This is Exercise 2.1, Question 2b.')},
 {t:'Powers come before multiplying',body:`<p>If there is a power, work it out <b>before</b> you multiply.</p>
  <div class="ex"><span class="kicker">Worked example 2.1b</span><p>3x<sup>2</sup> − 2y<sup>3</sup> when x = −5 and y = 2</p><p>= 3 × (−5)<sup>2</sup> − 2 × 2<sup>3</sup></p><p>= 3 × 25 − 2 × 8 &nbsp;(powers first)</p><p>= 75 − 16 = 59</p></div>`,
  vis:'subst2',check:C(`When x = 2, what is x<sup>3</sup> + 3x?`,['12','14','216','18'],1,'Power first: 2³ = 8. Then 3 × 2 = 6. 8 + 6 = 14.')},
 {t:'The squared-negative trap',body:`<p>These look alike but are different:</p>
  <ul><li>(−3)<sup>2</sup> = (−3) × (−3) = <b>9</b></li><li>−3<sup>2</sup> = −(3 × 3) = <b>−9</b></li></ul>
  <p>When you substitute a negative number, <b>always use brackets</b>. Then square or cube the whole thing, sign included.</p>
  <div class="plain"><span class="kicker">Cubes keep the sign</span><p>(−2)<sup>3</sup> = (−2) × (−2) × (−2) = −8. An odd power of a negative number is negative.</p></div>`,
  vis:'negsq',check:C('What is (−2)<sup>3</sup>?',['8','−8','−6','6'],1,'(−2) × (−2) = 4, then 4 × (−2) = −8.')},
 {t:'Brackets and fractions inside expressions',body:`<p>Work out what is inside the brackets first. If there is a fraction, that counts as a division.</p>
  <div class="ex"><span class="kicker">Worked example 2.1c</span><p>p(5 − ${F('4q','p')}) when p = 2 and q = −3</p><p>= 2(5 − ${F('4 × (−3)',2)}) = 2(5 − (−6))</p><p>= 2 × 11 = 22</p></div>`,
  vis:'subst3',check:C(`Work out y<sup>2</sup> − ${F('10x','y')} when x = 3 and y = 5.`,['19','25','−5','20'],0,'Power: 5² = 25. Fraction: 10 × 3 ÷ 5 = 6. Then 25 − 6 = 19.')},
 {t:'Counter-examples',body:`<p>A <span class="kw">counter-example</span> is <b>one</b> example that shows a statement is not true.</p>
  <div class="ex"><span class="kicker">Dai's homework</span><p>Is 2x<sup>2</sup> = (2x)<sup>2</sup>? Let x = 3.</p><p>2x<sup>2</sup> = 2 × 3<sup>2</sup> = 2 × 9 = 18</p><p>(2x)<sup>2</sup> = (2 × 3)<sup>2</sup> = 6<sup>2</sup> = 36</p><p>18 ≠ 36, so the statement is not true.</p></div>`,
  vis:'counter',check:C('When x = 2, what is 3x<sup>2</sup>?',['36','12','6','18'],1,'Power first: 2² = 4, then 3 × 4 = 12. (3x)² would be 6² = 36, so they are different.')}
 ],
 mistakes:[['−3<sup>2</sup> = 9','Without brackets, only the 3 is squared: −3² = −9. Write (−3)² = 9.'],['20 − −18 = 2','Subtracting a negative means adding: 20 + 18 = 38.'],['2x² means (2x)²','Only the x is squared: 2x² = 2 × x × x.']],
 bq:[
  Q('Exercise 2.1 · Question 1','Copy and complete the workings to find the value of each expression when x = 3 and y = 5.'+subs([['a','x − 2y = 3 − 2 × 5 = 3 − □ = □'],['b','x<sup>3</sup> + xy = 3<sup>3</sup> + 3 × 5 = □ + □ = □'],['c',`y<sup>2</sup> − ${F('10x','y')} = (5)<sup>2</sup> − ${F('10 × 3',5)} = □ − ${F(30,5)} = □ − □ = □`]]),subs([['a','3 − 10 = −7'],['b','27 + 15 = 42'],['c',`25 − ${F(30,5)} = 25 − 6 = 19`]])),
  Q('Exercise 2.1 · Question 2','Work out the value of each expression when a = −2, b = 3, c = −4 and d = 6.'+subs([['a','b + d'],['b','a + 2b'],['c','2d − b'],['d','4b + 2a'],['e','bd − 10'],['f','d<sup>2</sup> + ab'],['g',`${F('d',2)} − a`],['h','20 + b<sup>3</sup>'],['i','ab + cd'],['j',`${F('bc','d')} + a`]]),subs([['a','9'],['b','4'],['c','9'],['d','8'],['e','8'],['f','30'],['g','5'],['h','47'],['i','−30'],['j','−4']])),
  Q('Exercise 2.1 · Question 3 (Think like a mathematician)',`The expression ab − ${F('c','d')} has a value of 24. Write values for a, b, c and d when`+subs([['i','a, b, c and d are all positive numbers'],['ii','a, b, c and d are all negative numbers'],['iii','a, b, c and d are a mixture of positive and negative numbers.']]),'Your own answers. The course gives examples:'+subs([['i','a = 3, b = 10, c = 12, d = 2'],['ii','a = −3, b = −10, c = −12, d = −2'],['iii','a = 3, b = 4, c = −36, d = 3']])),
  Q('Exercise 2.1 · Question 4',`This is part of Pierre's homework. The question was: work out the value of each expression when x = −3 and y = −2. a x<sup>2</sup> + xy &nbsp; b y<sup>3</sup> − ${F('6x','y')}`+work([`Pierre's a: −3<sup>2</sup> + −3 × −2 = −9 + 6 = −3`,`Pierre's b: (−2)<sup>3</sup> − ${F('6 × −3','−2')} = 8 − ${F('−18','−2')} = 8 − 9 = −1`])+subs([['a','Look at Pierre\'s answers. Do you think his working and answers are correct? Give a reason for your answer.']]),'Your own answer. For example: part a is incorrect, as −3<sup>2</sup> should be written as (−3)<sup>2</sup>, which is 9 and not −9. Part b is incorrect, as (−2)<sup>3</sup> is −8 and not 8.'),
  Q('Exercise 2.1 · Question 5 (Think like a mathematician)','The expression x<sup>2</sup> + y has a value of 15. Write down three pairs of integer values for x and y when'+subs([['a','x and y are both positive numbers'],['b','x and y are both negative numbers'],['c','x is negative and y is positive, or vice versa.']]),subs([['a','x = 1 and y = 14, x = 2 and y = 11, x = 3 and y = 6'],['b','Your own answer. For example: x = −4 and y = −1, x = −5 and y = −10, x = −6 and y = −21'],['c','Your own answer. For example: x = −1 and y = 14, x = −2 and y = 11, x = −3 and y = 6, or x = 4 and y = −1, x = 5 and y = −10, x = 6 and y = −21']])),
  Q('Exercise 2.1 · Question 6','Copy and complete the workings to find the value of each expression when m = 2 and p = −4.'+subs([['a','4(m + 2p) = 4(2 + 2 × −4) = 4(2 − □) = 4 × □ = □'],['b','p<sup>3</sup> − 3mp = (−4)<sup>3</sup> − 3 × 2 × −4 = □ + □ = □'],['c',`(${F('p','m')})<sup>5</sup> + p<sup>3</sup> = (${F('−4',2)})<sup>5</sup> + (−4)<sup>3</sup> = (□)<sup>5</sup> − □ = □ − □ = □`]]),subs([['a','4(2 − 8) = 4 × −6 = −24'],['b','−64 + 24 = −40'],['c','(−2)<sup>5</sup> − 64 = −32 − 64 = −96']])),
  Q('Exercise 2.1 · Question 7','Work out the value of each expression when w = 5, x = 2, y = −8 and z = −1.'+subs([['a','3(w + x)'],['b','x(2w − y)'],['c','3w − z<sup>3</sup>'],['d','(2x)<sup>3</sup>'],['e','x<sup>2</sup> + y<sup>2</sup>'],['f',`${F('wx','z')} + y`],['g','2(x<sup>3</sup> − z<sup>2</sup>)'],['h','25 − 2w<sup>2</sup>'],['i','w + z(2x − y)'],['j','(3z)<sup>4</sup> − z<sup>7</sup>']]),subs([['a','21'],['b','36'],['c','16'],['d','64'],['e','68'],['f','−18'],['g','14'],['h','−25'],['i','−7'],['j','82']])),
  Q('Exercise 2.1 · Question 8','Use a counter-example to show that these statements are not true (x ≠ 0, y ≠ 0).'+subs([['a','3x<sup>2</sup> = (3x)<sup>2</sup>'],['b','(−y)<sup>4</sup> = −y<sup>4</sup>'],['c','2(x + y) = 2x + y']]),'Your own counter-examples. The course gives:'+subs([['a','when x = 2, 3x<sup>2</sup> = 3 × 4 = 12 and (3x)<sup>2</sup> = 6<sup>2</sup> = 36, and 12 ≠ 36'],['b','when y = 2, (−y)<sup>4</sup> = (−2)<sup>4</sup> = 16 and −y<sup>4</sup> = −2<sup>4</sup> = −16, and 16 ≠ −16'],['c','when x = 3 and y = 4, 2(x + y) = 2 × 7 = 14 and 2x + y = 6 + 4 = 10, and 14 ≠ 10']])),
  Q('Exercise 2.1 · Question 9','Work out the value of each expression.'+subs([['a',`4(x<sup>2</sup> − 1) + ${F('x<sup>3</sup>',4)} + 12 when x = 2`],['b',`${F('3y − 5',2)} + 2y<sup>3</sup> − ${F(21,'y')} when y = 3`]]),subs([['a','26'],['b','49']])),
  Q('Exercise 2.1 · Question 10',subs([['a',`Show that 5a<sup>2</sup> − 9(b − a) + ${F(2,'b<sup>5</sup>')} + 7ab = ${F('−5a','b')} − 6a<sup>3</sup> − (ab)<sup>4</sup> + ${F(9,'b<sup>2</sup> − a<sup>3</sup>')} when a = −2 and b = −1.`],['b','Reflection: Which questions did you find easy, and which difficult? Do you feel confident using the order of operations and substituting negative numbers?']]),'Your own answers.')
 ],
 checklist:['I can use the correct order of operations in algebraic expressions.','I can substitute negative numbers into expressions.','I can use a counter-example to show a statement is not true.']},

{id:'2.2',title:'Constructing expressions',src:'Section 2.2',
 goals:['use letters to represent numbers','use the correct order of operations in algebraic expressions'],
 hook:{q:'Nasima thinks of a number, multiplies it by 2, then adds 9. Which is right: 9x + 2, 2x + 9, 2(x + 9) or 11x?',a:'2x + 9. First "multiply by 2" gives 2x, then "add 9" gives 2x + 9. This is Exercise 2.2, Question 2c.'},
 big:'An expression is a recipe for a number, written with a letter for the number you don\'t know.',
 steps:[
 {t:'Turning words into algebra',body:`<p>Each instruction becomes a small piece of algebra. Say Kara's number is n:</p>
  <div class="scrollx"><table class="dt"><tr><th>Words</th><th>Algebra</th></tr><tr><td>adds 5</td><td>n + 5</td></tr><tr><td>multiplies by 5</td><td>5n</td></tr><tr><td>divides by 5</td><td>${F('n',5)}</td></tr><tr><td>subtracts 5</td><td>n − 5</td></tr><tr><td>subtracts the number <b>from</b> 5</td><td>5 − n</td></tr></table></div>
  <p>Build your own with the number machine.</p>`,
  vis:'machine',check:C('Kara multiplies her number by 5, then subtracts 5. Which expression is right?',['5 − 5n','5n − 5','5(n − 5)','n − 25'],1,'Multiply first: 5n. Then subtract 5: 5n − 5.')},
 {t:'When to use brackets',body:`<p>If you <b>add or subtract first</b> and <b>then multiply</b>, the first part needs brackets.</p>
  <div class="ex"><span class="kicker">Worked example 2.2</span><p>Ahmad adds 3 to his number, then multiplies the result by 4: <b>4(n + 3)</b></p><p>Ahmad divides his number by 3, then subtracts 6: <b>${F('n',3)} − 6</b></p></div>
  <div class="plain"><span class="kicker">Why</span><p>4n + 3 would mean "multiply by 4, then add 3". The brackets show the adding happens first.</p></div>`,
  vis:'machine2',check:C('Luis subtracts 7 from his number, then multiplies the result by 5. Which expression is right?',['5x − 7','5(x − 7)','7 − 5x','x − 35'],1,'Subtracting happens first, so x − 7 goes in brackets, then × 5: 5(x − 7).')},
 {t:'Squares, roots and cubes',body:`<ul><li>multiplies the number by itself → n<sup>2</sup></li><li>square roots the number → ${SQ('n')}</li><li>cubes the number → n<sup>3</sup></li><li>cube roots the number → ${CR('n')}</li></ul>
  <div class="ex"><span class="kicker">Worked example 2.2</span><p>Multiplies the number by itself, then halves the result: ${F('n<sup>2</sup>',2)}</p><p>Square roots the number, then adds 5: ${SQ('n')} + 5</p></div>`,
  vis:'machine3',check:C('Which expression means "multiply the number by 3, square the result, then add 7"?',['3x<sup>2</sup> + 7','(3x)<sup>2</sup> + 7','3(x + 7)<sup>2</sup>','3x + 49'],1,'Multiply by 3 gives 3x. Squaring the result squares all of 3x: (3x)². Then + 7. The course also accepts 9x² + 7.')},
 {t:'Perimeter and area with letters',body:`<p><b>Perimeter</b> is the distance all the way round: add all four sides.</p><p><b>Area</b> is length × width.</p>
  <div class="ex"><span class="kicker">Mia's homework</span><p>Rectangle with length x + 5 and width 2x</p><p>Perimeter = x + 5 + 2x + x + 5 + 2x = 6x + 10</p><p>Area = 2x(x + 5) = 2x<sup>2</sup> + 10x</p></div>
  <div class="plain"><span class="kicker">Sofia's way</span><p>Perimeter = 2 × length + 2 × width = 2(x + 5) + 2(2x), then expand.</p></div>`,
  vis:'rect',check:C('A rectangle is 3x long and y wide. What is its area?',['3x + y','6x + 2y','3xy','3x<sup>2</sup>y'],2,'Area = length × width = 3x × y = 3xy.')},
 {t:'Check your expression with a number',body:`<p>Pick a number for x, and work out the answer two ways. If they match, your expression is right.</p>
  <div class="ex"><span class="kicker">Exercise 2.2, Question 4</span><p>When x = 3: length = 3 + 5 = 8, width = 2 × 3 = 6</p><p>Perimeter = 2 × 8 + 2 × 6 = 28</p><p>Using 6x + 10: 6 × 3 + 10 = 28 &nbsp;✓ They match.</p></div>`,
  vis:'rect2',check:C('Use x = 3 in 2x<sup>2</sup> + 10x. What do you get?',['48','36','60','28'],0,'Power first: 3² = 9, so 2 × 9 = 18. Then 10 × 3 = 30. 18 + 30 = 48, the same as 8 × 6.')}
 ],
 mistakes:[['"Subtracts the number from 5" is n − 5.','"From 5" means start with 5: 5 − n.'],['"Adds 3, then multiplies by 4" is 4n + 3.','The adding comes first, so it needs brackets: 4(n + 3).'],['Area of x + 5 by 2x is 2x × x + 5.','Multiply the whole length: 2x(x + 5) = 2x² + 10x.']],
 bq:[
  Q('Exercise 2.2 · Question 1','Kara thinks of a number, n. Write the correct expression from this list for the number Kara gets when she: &nbsp;<span class="m">5 − n &nbsp; 5(n + 5) &nbsp; 5n − 5 &nbsp; '+F('n − 5',5)+' &nbsp; n + 5 &nbsp; '+F('n',5)+' + 5</span>'+subs([['a','adds five to the number'],['b','multiplies the number by five, then subtracts five'],['c','divides the number by five, then adds five'],['d','adds five to the number, then multiplies by five'],['e','subtracts five from the number, then divides by five'],['f','subtracts the number from five.']]),subs([['a','n + 5'],['b','5n − 5'],['c',F('n',5)+' + 5'],['d','5(n + 5)'],['e',F('n − 5',5)],['f','5 − n']])),
  Q('Exercise 2.2 · Question 2','Luis thinks of a number, x. Write an expression, in terms of x, for the number Luis gets when he:'+subs([['a','multiplies the number by 7'],['b','subtracts the number from 20'],['c','(Nasima) multiplies the number by 2, then adds 9. Which is right: 9x + 2, 2x + 9, 2(x + 9) or 11x?'],['d','divides the number by 6, then subtracts 4'],['e','multiplies the number by itself'],['f','divides 100 by the number'],['g','subtracts 7 from the number, then multiplies the result by 5'],['h','square roots the number'],['i','cubes the number'],['j','cube roots the number'],['k','multiplies the number by 3, squares the result, then adds 7'],['l','multiplies the number by 2, cubes the result, then subtracts 100.']]),subs([['a','7x'],['b','20 − x'],['c','2x + 9'],['d',F('x',6)+' − 4'],['e','x<sup>2</sup>'],['f',F(100,'x')],['g','5(x − 7)'],['h',SQ('x')],['i','x<sup>3</sup>'],['j',CR('x')],['k','(3x)<sup>2</sup> + 7 or 9x<sup>2</sup> + 7'],['l','(2x)<sup>3</sup> − 100 or 8x<sup>3</sup> − 100']])),
  Q('Exercise 2.2 · Question 3','Write an expression for i the perimeter and ii the area of each rectangle. Write each expression in its simplest form.'+subs([['a','sides x and y'],['b','sides 3x and y'],['c','sides 3x and 2y'],['d','a square with sides x'],['e','a square with sides 2x'],['f','sides 2x and x<sup>2</sup>']]),subs([['a','i 2x + 2y &nbsp; ii xy'],['b','i 6x + 2y &nbsp; ii 3xy'],['c','i 6x + 4y &nbsp; ii 6xy'],['d','i 4x &nbsp; ii x<sup>2</sup>'],['e','i 8x &nbsp; ii 4x<sup>2</sup>'],['f','i 2x<sup>2</sup> + 4x &nbsp; ii 2x<sup>3</sup>']])),
  Q('Exercise 2.2 · Question 4','Mia\'s homework: a rectangle has length x + 5 and width 2x. Perimeter = x + 5 + 2x + x + 5 + 2x = 6x + 10. Area = 2x(x + 5) = 2x<sup>2</sup> + 10x.<div class="speech" style="margin-top:10px">I use a different method. I work out perimeter = 2(x + 5) + 2(2x), then I expand the brackets and simplify.</div><div class="who">Sofia</div>'+subs([['a','Show that Sofia\'s method will give the correct expression for the perimeter.'],['b','Critique each method. Whose method do you prefer? Explain why.'],['c','When x = 3, work out the length, width, perimeter and area.'],['d','When x = 3, work out 6x + 10 and 2x<sup>2</sup> + 10x.'],['e','What do you notice about your answers to parts c and d? Is this a good way to check your expressions?']]),subs([['a','2(x + 5) + 2(2x) = 2x + 10 + 4x = 6x + 10'],['b','Your own answer.'],['c','length 8, width 6, perimeter 2 × 8 + 2 × 6 = 28, area 8 × 6 = 48'],['d','6 × 3 + 10 = 28 and 2 × 3<sup>2</sup> + 10 × 3 = 18 + 30 = 48'],['e','Your own answer.']])),
  Q('Exercise 2.2 · Question 5','Write an expression for i the perimeter and ii the area of each rectangle, in its simplest form. iii Then use the value given to check your expressions.'+subs([['a','x + 2 by 3, with x = 4'],['b','y − 6 by 4, with y = 10'],['c','n by n + 4, with n = 6'],['d','p<sup>2</sup> by 4p, with p = 2']]),subs([['a','P = 2x + 10, A = 3x + 6; when x = 4, P = 18 and A = 18'],['b','P = 2y − 4, A = 4y − 24; when y = 10, P = 16 and A = 16'],['c','P = 4n + 8, A = n<sup>2</sup> + 4n; when n = 6, P = 32 and A = 60'],['d','P = 2p<sup>2</sup> + 8p, A = 4p<sup>3</sup>; when p = 2, P = 24 and A = 32']])),
  Q('Exercise 2.2 · Question 6 (Think like a mathematician)','Rods: blue x + 1, red x + 2, green 2x + 1, yellow 3x. Alicia shows that 3 red + 5 yellow = 3(x + 2) + 5(3x) = 18x + 6, and 6 green + 2 yellow = 6(2x + 1) + 2(3x) = 18x + 6, so they are the same length.'+subs([['a','Show that i 2 red + 2 yellow = 4 green &nbsp; ii 3 red + 3 yellow = 6 green &nbsp; iii 4 red + 4 yellow = 8 green'],['b','What does part a tell you about red, yellow and green rods?'],['c','Show that i 6 red + 2 yellow = 12 blue &nbsp; ii 9 red + 3 yellow = 18 blue &nbsp; iii 12 red + 4 yellow = 24 blue'],['d','What does part c tell you about red, yellow and blue rods?']]),subs([['a','i both 8x + 4 &nbsp; ii both 12x + 6 &nbsp; iii both 16x + 8'],['b','n red + n yellow = 2n green'],['c','i both 12x + 12 &nbsp; ii both 18x + 18 &nbsp; iii both 24x + 24'],['d','3n red + n yellow = 6n blue']])),
  Q('Exercise 2.2 · Question 7','A triangle has sides (3w)<sup>2</sup>, 2v(3v − 2w) and 5w(w + v).'+subs([['a','Work out the lengths of the sides when w = 2 and v = 3.'],['b','Use part a to work out the perimeter.'],['c','Write an expression for the perimeter. Show that it simplifies to 14w<sup>2</sup> + vw + 6v<sup>2</sup>.'],['d','Substitute w = 2 and v = 3 into your expression from part c. Check parts b and d match.']]),subs([['a','36, 30 and 50'],['b','116'],['c','9w<sup>2</sup> + 6v<sup>2</sup> − 4vw + 5w<sup>2</sup> + 5vw = 14w<sup>2</sup> + vw + 6v<sup>2</sup>'],['d','116']])),
  Q('Exercise 2.2 · Question 8 (Think like a mathematician)','A quadrilateral has sides 3a<sup>2</sup> − 7b, 8b − 3a, a<sup>2</sup> + 6b and 4(a + 3b).'+subs([['a','Work out the lengths of the sides when a = −5 and b = 2.'],['b','Work out the perimeter when a = −5 and b = 2.'],['c','Write an expression for the perimeter. Show that it simplifies to a + 4a<sup>2</sup> + 19b.'],['d','Use part c to work out the perimeter when a = −5 and b = 2.'],['e','Work out the perimeter when a = 4 and b = −3.'],['f','Is your answer to part e a valid measurement? Explain.']]),subs([['a','61, 31, 37 and 4'],['b','133'],['c','4a<sup>2</sup> + 7b − 3a + 4a + 12b = 4a<sup>2</sup> + a + 19b'],['d','133'],['e','11'],['f','Not valid: the perimeter is positive, but three of the side lengths are negative, which is not possible.']])),
  Q('Exercise 2.2 · Question 9','A rectangle has width 3x<sup>2</sup> + 4 and height 5 − x<sup>2</sup>.'+subs([['a','Write an expression for the perimeter.'],['b','Show that it simplifies to 2(2x<sup>2</sup> + 9).'],['c','Arun says: "When x = 2 and x = −2, you get the same perimeter." Is Arun correct? Show your working.']]),subs([['a','2(3x<sup>2</sup> + 4) + 2(5 − x<sup>2</sup>)'],['b','6x<sup>2</sup> + 8 + 10 − 2x<sup>2</sup> = 4x<sup>2</sup> + 18 = 2(2x<sup>2</sup> + 9)'],['c','Arun is correct. x only appears squared, and 2 and −2 give the same square: 2(2 × 4 + 9) = 34 both times.']])),
  Q('Exercise 2.2 · Question 10',subs([['a','A square has an area of 25 cm<sup>2</sup>. Show that its perimeter is 20 cm.'],['b','A square has an area of 49 cm<sup>2</sup>. Work out its perimeter.'],['c','A square has an area of x cm<sup>2</sup>. Write an expression for its perimeter.']]),subs([['a',`side = ${SQ(25)} = 5 cm, perimeter = 4 × 5 = 20 cm`],['b',`side = ${SQ(49)} = 7 cm, perimeter = 28 cm`],['c',`4${SQ('x')}`]])),
  Q('Exercise 2.2 · Question 11',subs([['a','A cube has side length x cm. Write an expression for its volume.'],['b','A cube has a volume of y cm<sup>3</sup>. Write an expression for its side length.']]),subs([['a','x<sup>3</sup>'],['b',CR('y')]]))
 ],
 checklist:['I can use letters to represent numbers.','I can write expressions from words, using brackets when needed.','I can write expressions for perimeter and area, and check them with a number.']},

{id:'2.3',title:'Expressions and indices',src:'Section 2.3',
 goals:['use the laws of indices in algebraic expressions'],
 hook:{q:'You know 3<sup>2</sup> × 3<sup>4</sup> = 3<sup>6</sup>. What do you think x<sup>2</sup> × x<sup>3</sup> is?',a:'x<sup>5</sup>. The same rules you used with numbers in Chapter 1 work with letters: when you multiply, you add the indices.'},
 big:'Multiply: add the indices. Divide: subtract them. Power of a power: multiply them.',
 steps:[
 {t:'What x³ really means',refresh:true,body:`<p>x<sup>3</sup> means x × x × x: three x's multiplied together.</p>
  <p>So x<sup>2</sup> × x<sup>3</sup> = (x × x) × (x × x × x). Count the x's: there are 5. That's x<sup>5</sup>.</p>`,
  vis:'xmul',check:C('How many x\'s are multiplied in x<sup>4</sup> × x<sup>5</sup>?',['20','9','1','45'],1,'4 + 5 = 9 x\'s altogether, so the answer is x⁹.')},
 {t:'Multiplying: add the indices',body:`<div class="bigm">x<sup>a</sup> × x<sup>b</sup> = x<sup>a + b</sup></div>
  <div class="ex"><span class="kicker">Worked example 2.3</span><p>x<sup>2</sup> × x<sup>3</sup> = x<sup>2 + 3</sup> = x<sup>5</sup></p></div>
  <div class="plain"><span class="kicker">Only for the same letter</span><p>You can add the indices only when the letters match.</p></div>`,
  vis:'xmul',check:C('Simplify m<sup>8</sup> × m<sup>6</sup>.',['m<sup>48</sup>','m<sup>14</sup>','m<sup>2</sup>','2m<sup>14</sup>'],1,'Add the indices: 8 + 6 = 14.')},
 {t:'Dividing: subtract the indices',body:`<div class="bigm">x<sup>a</sup> ÷ x<sup>b</sup> = x<sup>a − b</sup></div>
  <div class="ex"><span class="kicker">Worked example 2.3</span><p>y<sup>7</sup> ÷ y<sup>4</sup> = y<sup>7 − 4</sup> = y<sup>3</sup></p></div>
  <div class="ex"><span class="kicker">Exercise 2.3, Question 3</span><p>Arun says x<sup>2</sup> ÷ x<sup>2</sup> = 0, Sofia says 1, Zara says x.</p><p>Sofia is right: x<sup>2 − 2</sup> = x<sup>0</sup> = 1. Anything divided by itself is 1.</p></div>
  <p>If the bottom index is bigger, the answer has a negative index: q<sup>4</sup> ÷ q<sup>7</sup> = q<sup>−3</sup> = ${F(1,'q<sup>3</sup>')}.</p>`,
  vis:'xdiv',check:C('Simplify q<sup>9</sup> ÷ q<sup>4</sup>.',['q<sup>13</sup>','q<sup>5</sup>','q<sup>36</sup>','5q'],1,'Subtract the indices: 9 − 4 = 5.')},
 {t:'Power of a power: multiply the indices',body:`<div class="bigm">(x<sup>a</sup>)<sup>b</sup> = x<sup>a × b</sup></div>
  <p>(z<sup>3</sup>)<sup>4</sup> means z<sup>3</sup> written 4 times: z<sup>3</sup> × z<sup>3</sup> × z<sup>3</sup> × z<sup>3</sup> = z<sup>12</sup>.</p>
  <div class="ex"><span class="kicker">Worked example 2.3</span><p>(z<sup>3</sup>)<sup>4</sup> = z<sup>3 × 4</sup> = z<sup>12</sup></p></div>`,
  vis:'powpow',check:C('Simplify (y<sup>2</sup>)<sup>5</sup>.',['y<sup>7</sup>','y<sup>10</sup>','y<sup>25</sup>','5y<sup>2</sup>'],1,'Multiply the indices: 2 × 5 = 10.')},
 {t:'Numbers in front of the letters',body:`<p>Deal with the numbers and the letters separately.</p>
  <div class="ex"><span class="kicker">Kai's method</span><p>6x<sup>2</sup> × 3x<sup>4</sup> = 6 × 3 × x<sup>2</sup> × x<sup>4</sup> = 18x<sup>6</sup></p></div>
  <div class="ex"><span class="kicker">Sasha's method</span><p>6x<sup>5</sup> ÷ 3x<sup>2</sup> = ${F('6x<sup>5</sup>','3x<sup>2</sup>')}: 6 ÷ 3 = 2, and x<sup>5 − 2</sup> = x<sup>3</sup>, so 2x<sup>3</sup></p></div>
  <div class="plain"><span class="kicker">Watch the bracket</span><p>(3x<sup>2</sup>)<sup>3</sup> cubes <b>everything</b> inside: 3<sup>3</sup> × x<sup>6</sup> = 27x<sup>6</sup>, not 3x<sup>6</sup>.</p></div>
  <div class="plain"><span class="kicker">Adding like terms</span><p>6w<sup>4</sup> + 2w<sup>4</sup> = 8w<sup>4</sup>. When you add, the index stays the same.</p></div>`,
  vis:'coef',check:C('Simplify (3x<sup>2</sup>)<sup>3</sup>.',['3x<sup>6</sup>','27x<sup>6</sup>','9x<sup>5</sup>','27x<sup>5</sup>'],1,'Cube the 3 as well: 3³ = 27, and (x²)³ = x⁶. Arun was right in Question 8.')}
 ],
 mistakes:[['x² × x³ = x⁶ (multiplying the indices)','When you multiply, add the indices: x⁵.'],['x² ÷ x² = 0','x² ÷ x² = x⁰ = 1.'],['(3x²)³ = 3x⁶','The 3 is cubed too: 27x⁶.'],['5m³ + 3m³ = 8m⁶','When you add like terms, the index stays: 8m³.']],
 bq:[
  Q('Exercise 2.3 · Question 1','Copy and complete.'+subs([['a','x<sup>4</sup> × x<sup>5</sup> = x<sup>4+5</sup> = x<sup>□</sup>'],['b','y<sup>2</sup> × y<sup>4</sup> = y<sup>2+4</sup> = y<sup>□</sup>'],['c','u<sup>8</sup> ÷ u<sup>6</sup> = u<sup>8−6</sup> = u<sup>□</sup>'],['d','w<sup>5</sup> ÷ w = w<sup>5−1</sup> = w<sup>□</sup>'],['e','(g<sup>3</sup>)<sup>2</sup> = g<sup>3×2</sup> = g<sup>□</sup>'],['f','(h<sup>5</sup>)<sup>12</sup> = h<sup>5×12</sup> = h<sup>□</sup>'],['g','5m<sup>3</sup> + 3m<sup>3</sup> = □m<sup>3</sup>'],['h','8n<sup>2</sup> − n<sup>2</sup> = □n<sup>2</sup>']]),subs([['a','x<sup>9</sup>'],['b','y<sup>6</sup>'],['c','u<sup>2</sup>'],['d','w<sup>4</sup>'],['e','g<sup>6</sup>'],['f','h<sup>60</sup>'],['g','8m<sup>3</sup>'],['h','7n<sup>2</sup>']])),
  Q('Exercise 2.3 · Question 2','Simplify each expression.'+subs([['a','m<sup>8</sup> × m<sup>6</sup>'],['b','n<sup>9</sup> × n<sup>3</sup>'],['c','p<sup>6</sup> × p'],['d','q<sup>9</sup> ÷ q<sup>4</sup>'],['e','r<sup>6</sup> ÷ r<sup>3</sup>'],['f','t<sup>7</sup> ÷ t<sup>2</sup>'],['g','(x<sup>7</sup>)<sup>3</sup>'],['h','(y<sup>2</sup>)<sup>5</sup>'],['i','(z<sup>3</sup>)<sup>4</sup>'],['j','3t<sup>7</sup> + 2t<sup>7</sup>'],['k','8g<sup>2</sup> − 3g<sup>2</sup>'],['l','3h<sup>9</sup> + h<sup>9</sup> − 5h<sup>9</sup>']]),subs([['a','m<sup>14</sup>'],['b','n<sup>12</sup>'],['c','p<sup>7</sup>'],['d','q<sup>5</sup>'],['e','r<sup>3</sup>'],['f','t<sup>5</sup>'],['g','x<sup>21</sup>'],['h','y<sup>10</sup>'],['i','z<sup>12</sup>'],['j','5t<sup>7</sup>'],['k','5g<sup>2</sup>'],['l','−h<sup>9</sup>']])),
  Q('Exercise 2.3 · Question 3 (Think like a mathematician)','Arun, Sofia and Zara simplify x<sup>2</sup> ÷ x<sup>2</sup>. Arun: "I think the answer is 0." Sofia: "I think the answer is 1." Zara: "I think the answer is x."'+subs([['a','Do you agree with Arun, Sofia, Zara or none of them?'],['c','Write down the correct simplified expression for x<sup>2</sup> ÷ x<sup>2</sup>.'],['d','What can you say about x<sup>5</sup> ÷ x<sup>5</sup>, y<sup>4</sup> ÷ y<sup>4</sup>, a<sup>b</sup> ÷ a<sup>b</sup> and c<sup>d</sup> ÷ c<sup>d</sup>? Explain.']]),subs([['a','Sofia is correct. x<sup>2</sup> ÷ x<sup>2</sup> = x<sup>2−2</sup> = x<sup>0</sup> = 1'],['c','1'],['d','All the answers are 1. The index is 0, and anything to the power 0 is 1. (Or: any expression divided by itself is 1.)']])),
  Q('Exercise 2.3 · Question 4','Kai\'s homework: 6x<sup>2</sup> × 3x<sup>4</sup> = 6 × x<sup>2</sup> × 3 × x<sup>4</sup> = 6 × 3 × x<sup>2</sup> × x<sup>4</sup> = 18 × x<sup>2+4</sup> = 18x<sup>6</sup>. Use Kai\'s method to simplify:'+subs([['a','3x<sup>2</sup> × 2x<sup>3</sup>'],['b','4y<sup>4</sup> × 3y<sup>5</sup>'],['c','6z<sup>2</sup> × 5z<sup>5</sup>'],['d','2m<sup>4</sup> × 2m<sup>3</sup>'],['e','4n<sup>6</sup> × n<sup>7</sup>'],['f','p<sup>2</sup> × 8p']]),subs([['a','6x<sup>5</sup>'],['b','12y<sup>9</sup>'],['c','30z<sup>7</sup>'],['d','4m<sup>7</sup>'],['e','4n<sup>13</sup>'],['f','8p<sup>3</sup>']])),
  Q('Exercise 2.3 · Question 5 (Think like a mathematician)',`Harsha's method: 6x<sup>5</sup> ÷ 3x<sup>2</sup>: 6 ÷ 3 = 2 and x<sup>5</sup> ÷ x<sup>2</sup> = x<sup>3</sup>, so 2x<sup>3</sup>. Sasha's method: write ${F('6x<sup>5</sup>','3x<sup>2</sup>')}, cancel 6 and 3 to 2 and 1, giving 2x<sup>5−2</sup> = 2x<sup>3</sup>.`+subs([['a','Critique the methods. Whose do you prefer?'],['b','Do you prefer a division sign or a fraction? Why?'],['c','How could you simplify 4x<sup>5</sup> ÷ 6x<sup>3</sup>, 12y<sup>7</sup> ÷ 8y<sup>6</sup> and 6z<sup>9</sup> ÷ 36z<sup>4</sup>? Whose method is easier for these?']]),subs([['a','Your own answer.'],['b','Your own answer.'],['c',`Sasha's method is easiest: 4x<sup>5</sup> ÷ 6x<sup>3</sup> = ${F('2x<sup>2</sup>',3)}, 12y<sup>7</sup> ÷ 8y<sup>6</sup> = ${F('3y',2)}, 6z<sup>9</sup> ÷ 36z<sup>4</sup> = ${F('z<sup>5</sup>',6)}`]])),
  Q('Exercise 2.3 · Question 6','Simplify each expression.'+subs([['a','6q<sup>10</sup> ÷ 2q<sup>6</sup>'],['b','9r<sup>9</sup> ÷ 3r<sup>5</sup>'],['c','15t<sup>7</sup> ÷ 5t'],['d',F('8u<sup>7</sup>','4u<sup>2</sup>')],['e',F('2v<sup>6</sup>','v<sup>2</sup>')],['f',F('5w<sup>7</sup>','w<sup>6</sup>')]]),subs([['a','3q<sup>4</sup>'],['b','3r<sup>4</sup>'],['c','3t<sup>6</sup>'],['d','2u<sup>5</sup>'],['e','2v<sup>4</sup>'],['f','5w']])),
  Q('Exercise 2.3 · Question 7','Which answer is correct, A, B, C or D?'+subs([['a',`Simplify ${F('6x<sup>6</sup>','12x<sup>3</sup>')}: &nbsp;A 2x<sup>2</sup> &nbsp; B 2x<sup>3</sup> &nbsp; C ${F(1,2)}x<sup>2</sup> &nbsp; D ${F(1,2)}x<sup>3</sup>`],['b',`Simplify ${F('4y<sup>8</sup>','10y<sup>2</sup>')}: &nbsp;A ${F(2,5)}y<sup>6</sup> &nbsp; B ${F(2,5)}y<sup>4</sup> &nbsp; C ${MX(2,1,2)}y<sup>6</sup> &nbsp; D ${MX(2,1,2)}y<sup>4</sup>`],['c',`Simplify ${F('25k<sup>3</sup>','15k<sup>2</sup>')}: &nbsp;A ${F(3,5)}k &nbsp; B ${F(3,5)}k<sup>1.5</sup> &nbsp; C ${F(5,3)}k &nbsp; D ${F(5,3)}k<sup>1.5</sup>`],['d',`Simplify ${F('20m<sup>6</sup>','6m<sup>6</sup>')}: &nbsp;A ${MX(3,1,3)}m &nbsp; B ${MX(3,1,3)} &nbsp; C ${F(3,10)}m &nbsp; D ${F(3,10)}`]]),subs([['a',`D ${F(1,2)}x<sup>3</sup>`],['b',`A ${F(2,5)}y<sup>6</sup>`],['c',`C ${F(5,3)}k`],['d',`B ${MX(3,1,3)}`]])),
  Q('Exercise 2.3 · Question 8','Marcus and Arun simplify (3x<sup>2</sup>)<sup>3</sup>. Marcus: "I think the answer is 3x<sup>6</sup>." Arun: "I think the answer is 27x<sup>6</sup>."'+subs([['a','Who is correct? Explain why.'],['b','Simplify &nbsp;i (4x<sup>5</sup>)<sup>2</sup> &nbsp; ii (5y<sup>4</sup>)<sup>3</sup> &nbsp; iii (2z<sup>7</sup>)<sup>4</sup>'],['c','Activity 2.3: write five expressions that each simplify to 36x<sup>12</sup>.']]),subs([['a','Arun is correct. (3x<sup>2</sup>)<sup>3</sup> = 3<sup>3</sup> × (x<sup>2</sup>)<sup>3</sup> = 27x<sup>6</sup>. Everything inside the bracket is cubed.'],['b','i 16x<sup>10</sup> &nbsp; ii 125y<sup>12</sup> &nbsp; iii 16z<sup>28</sup>'],['c','Your own answers, for example 3x<sup>2</sup> × 12x<sup>10</sup>, 4x<sup>8</sup> × 9x<sup>4</sup>, 36x<sup>14</sup> ÷ x<sup>2</sup>, 72x<sup>20</sup> ÷ 2x<sup>8</sup>, (6x<sup>6</sup>)<sup>2</sup>, 36(x<sup>3</sup>)<sup>4</sup>']])),
  Q('Exercise 2.3 · Question 9','Simplify these expressions. Write your answers using a negative power and a fraction. Part a has been done for you.'+subs([['a',`q<sup>4</sup> ÷ q<sup>7</sup> = q<sup>4−7</sup> = q<sup>−3</sup> = ${F(1,'q<sup>3</sup>')}`],['b','r<sup>3</sup> ÷ r<sup>5</sup>'],['c','t<sup>7</sup> ÷ t<sup>12</sup>'],['d','v<sup>6</sup> ÷ v<sup>7</sup>']]),subs([['b',`r<sup>−2</sup> = ${F(1,'r<sup>2</sup>')}`],['c',`t<sup>−5</sup> = ${F(1,'t<sup>5</sup>')}`],['d',`v<sup>−1</sup> = ${F(1,'v')}`]])),
  Q('Exercise 2.3 · Question 10',`Match each rectangular card with the correct oval card.<br>Rectangles: &nbsp;A 5y<sup>6</sup> ÷ 10y<sup>8</sup> &nbsp; B 3y<sup>2</sup> ÷ 9y<sup>7</sup> &nbsp; C 4y<sup>4</sup> ÷ 6y<sup>8</sup> &nbsp; D ${F('9y<sup>4</sup>','12y<sup>7</sup>')} &nbsp; E ${F('15y<sup>2</sup>','10y<sup>6</sup>')} &nbsp; F ${F('15y','12y<sup>3</sup>')}<br>Ovals: &nbsp;i ${F(2,'3y<sup>4</sup>')} &nbsp; ii ${F(1,'6y<sup>7</sup>')} &nbsp; iii ${F(1,'2y<sup>2</sup>')} &nbsp; iv ${F(1,'3y<sup>5</sup>')} &nbsp; v ${F(5,'4y<sup>2</sup>')} &nbsp; vi ${F(3,'2y<sup>4</sup>')} &nbsp; vii ${F(3,'4y<sup>3</sup>')}`+subs([['b','There is one oval card left. Write an expression that simplifies to give it.']]),subs([['a','A and iii, B and iv, C and i, D and vii, E and vi, F and v'],['b',`Your own answer: anything that simplifies to ${F(1,'6y<sup>7</sup>')}, for example ${F('5y<sup>2</sup>','30y<sup>9</sup>')}`]]))
 ],
 checklist:['I can multiply powers of the same letter by adding the indices.','I can divide powers of the same letter by subtracting the indices.','I can simplify a power of a power, including numbers in front.']},

{id:'2.4',title:'Expanding two brackets',src:'Section 2.4',
 goals:['expand two brackets'],
 hook:{q:'You can expand x(x + 2). How would you multiply (x + 2)(x + 3)?',a:'Multiply every term in the first bracket by every term in the second: x × x, x × 3, 2 × x and 2 × 3. That gives x² + 3x + 2x + 6 = x² + 5x + 6.'},
 big:'Every term in the first bracket multiplies every term in the second bracket. Then collect like terms.',
 steps:[
 {t:'One bracket: a quick reminder',refresh:true,body:`<p>To <span class="kw">expand</span> means to multiply out the brackets.</p>
  <p>The term outside multiplies <b>each</b> term inside.</p>
  <div class="ex"><span class="kicker">From the warm-up</span><p>x(x + 2) = x × x + x × 2 = x<sup>2</sup> + 2x</p><p>3y(4y − 7w) = 12y<sup>2</sup> − 21yw</p></div>`,
  vis:'grid1',check:C('Expand 3(x + 5).',['3x + 5','3x + 15','x + 15','8x'],1,'3 × x = 3x and 3 × 5 = 15, so 3x + 15.')},
 {t:'Two brackets: the area picture',body:`<p>Think of (x + 2)(x + 3) as a rectangle cut into four pieces. Each piece is one multiplication.</p>
  <div class="ex"><span class="kicker">Worked example 2.4a</span><p>(x + 2)(x + 3) = x<sup>2</sup> + 3x + 2x + 6</p><p>= x<sup>2</sup> + 5x + 6 &nbsp;(collect 3x + 2x)</p></div>
  <p>Slide the numbers, including negatives, and watch the four pieces change.</p>`,
  vis:'grid2',check:C('Expand and simplify (x + 3)(x + 7).',['x<sup>2</sup> + 21','x<sup>2</sup> + 10x + 21','x<sup>2</sup> + 21x + 10','2x + 10'],1,'x², 7x, 3x and 21. Collect 7x + 3x = 10x.')},
 {t:'Negatives: follow the arrows',body:`<p>Draw four arrows, one for each multiplication. Keep each sign with its number.</p>
  <div class="ex"><span class="kicker">Worked example 2.4b</span><p>(y + 8)(y − 4) = y<sup>2</sup> − 4y + 8y − 32</p><p>= y<sup>2</sup> + 4y − 32</p></div>
  <div class="plain"><span class="kicker">Sign check</span><p>+ × − = − &nbsp; and &nbsp; − × − = +</p></div>`,
  vis:'foil',check:C('Expand and simplify (x + 5)(x − 3).',['x<sup>2</sup> + 2x − 15','x<sup>2</sup> − 2x − 15','x<sup>2</sup> + 8x − 15','x<sup>2</sup> + 2x + 15'],0,'x², −3x, +5x and −15. −3x + 5x = 2x.')},
 {t:'Perfect squares',body:`<p>(x + 2)<sup>2</sup> means (x + 2)(x + 2). Write it out twice, then expand.</p>
  <div class="ex"><span class="kicker">Exercise 2.4, Question 7</span><p>(x + 2)<sup>2</sup> = x<sup>2</sup> + 2x + 2x + 4 = x<sup>2</sup> + 4x + 4</p><p>(x − 3)<sup>2</sup> = x<sup>2</sup> − 3x − 3x + 9 = x<sup>2</sup> − 6x + 9</p></div>
  <div class="bigm">(x + a)<sup>2</sup> = x<sup>2</sup> + 2ax + a<sup>2</sup></div>
  <p>This is called a <span class="kw">perfect square</span>.</p>`,
  vis:'grid2sq',check:C('Expand (y + 5)<sup>2</sup>.',['y<sup>2</sup> + 25','y<sup>2</sup> + 10y + 25','y<sup>2</sup> + 5y + 25','2y + 10'],1,'(y + 5)(y + 5) = y² + 5y + 5y + 25 = y² + 10y + 25. The middle term is easy to forget.')},
 {t:'The difference of two squares',body:`<p>When the brackets are the same except for the sign, the middle terms cancel out.</p>
  <div class="ex"><span class="kicker">Exercise 2.4, Question 9</span><p>(x + 3)(x − 3) = x<sup>2</sup> − 3x + 3x − 9 = x<sup>2</sup> − 9</p></div>
  <div class="bigm">(x + a)(x − a) = x<sup>2</sup> − a<sup>2</sup></div>
  <p>This is called the <span class="kw">difference of two squares</span>.</p>`,
  vis:'grid2dots',check:C('Expand (x − 10)(x + 10).',['x<sup>2</sup> − 100','x<sup>2</sup> + 100','x<sup>2</sup> − 20x − 100','x<sup>2</sup> − 20'],0,'The −10x and +10x cancel. 10 × (−10) = −100.')}
 ],
 mistakes:[['(x + 2)² = x² + 4','You need the middle term: x² + 4x + 4.'],['(x + 2)(x + 3) = x² + 6','Every term times every term: x² + 3x + 2x + 6 = x² + 5x + 6.'],['(y + 8)(y − 4): 8 × −4 = +32','A plus times a minus gives a minus: −32.']],
 bq:[
  Q('Exercise 2.4 · Question 1','Copy and complete these multiplications.'+subs([['a','(x + 4)(x + 1) = x<sup>2</sup> + 1x + □x + □ = x<sup>2</sup> + □x + □'],['b','(x + 6)(x − 3) = x<sup>2</sup> + 6x − □x − □ = x<sup>2</sup> + □x − □'],['c','(x + 2)(x − 8) = x<sup>2</sup> − □x + □x − □ = x<sup>2</sup> − □x − □'],['d','(x − 1)(x − 4) = x<sup>2</sup> − x − □x + □ = x<sup>2</sup> − □x + □']]),subs([['a','x<sup>2</sup> + 1x + 4x + 4 = x<sup>2</sup> + 5x + 4'],['b','x<sup>2</sup> + 6x − 3x − 18 = x<sup>2</sup> + 3x − 18'],['c','x<sup>2</sup> − 8x + 2x − 16 = x<sup>2</sup> − 6x − 16'],['d','x<sup>2</sup> − x − 4x + 4 = x<sup>2</sup> − 5x + 4']])),
  Q('Exercise 2.4 · Question 2','Expand and simplify.'+subs([['a','(x + 3)(x + 7)'],['b','(x + 1)(x + 10)'],['c','(x + 5)(x − 3)'],['d','(x − 4)(x + 8)'],['e','(x − 7)(x − 2)'],['f','(x − 12)(x − 2)']]),subs([['a','x<sup>2</sup> + 10x + 21'],['b','x<sup>2</sup> + 11x + 10'],['c','x<sup>2</sup> + 2x − 15'],['d','x<sup>2</sup> + 4x − 32'],['e','x<sup>2</sup> − 9x + 14'],['f','x<sup>2</sup> − 14x + 24']])),
  Q('Exercise 2.4 · Question 3 (Think like a mathematician)','Sofia: "I use the same method as in Question 1." Zara: "This is the method I use: (x + 4)(x + 1) = x(x + 1) + 4(x + 1) = x<sup>2</sup> + x + 4x + 4 = x<sup>2</sup> + 5x + 4."'+subs([['a','Critique Zara\'s method. Do you prefer Zara\'s method or Sofia\'s? Why?'],['b','Can you think of another method to expand two brackets?']]),'Your own answers and explanations.'),
  Q('Exercise 2.4 · Question 4','Expand and simplify. Use your favourite method.'+subs([['a','(y + 2)(y + 4)'],['b','(z + 6)(z + 8)'],['c','(m + 4)(m − 3)'],['d','(a − 9)(a + 2)'],['e','(p − 6)(p − 5)'],['f','(n − 10)(n − 20)']]),subs([['a','y<sup>2</sup> + 6y + 8'],['b','z<sup>2</sup> + 14z + 48'],['c','m<sup>2</sup> + m − 12'],['d','a<sup>2</sup> − 7a − 18'],['e','p<sup>2</sup> − 11p + 30'],['f','n<sup>2</sup> − 30n + 200']])),
  Q('Exercise 2.4 · Question 5 (Think like a mathematician)','Look at this expansion: (x + 5)(x + 4) = x<sup>2</sup> + 5x + 4x + 20 = x<sup>2</sup> + 9x + 20.'+subs([['a','How would it change if the + in (x + 4) changed to −?'],['b','How would it change if the + in (x + 5) changed to −?'],['c','How would it change if both + signs changed to −?'],['d','A is greater than B. C and D are numbers worked out from A and B. Write the missing signs: &nbsp;i (x + A)(x + B) = x<sup>2</sup> □ Cx □ D &nbsp; ii (x + A)(x − B) = x<sup>2</sup> □ Cx □ D &nbsp; iii (x − A)(x + B) = x<sup>2</sup> □ Cx □ D &nbsp; iv (x − A)(x − B) = x<sup>2</sup> □ Cx □ D']]),subs([['a','x<sup>2</sup> + 1x − 20'],['b','x<sup>2</sup> − 1x − 20'],['c','x<sup>2</sup> − 9x + 20'],['d','i + and + &nbsp; ii + and − &nbsp; iii − and − &nbsp; iv − and +']])),
  Q('Exercise 2.4 · Question 6','Which is the correct expansion, A, B or C?'+subs([['a','(w + 9)(w + 3): &nbsp;A w<sup>2</sup> + 12w − 27 &nbsp; B w<sup>2</sup> − 12w + 27 &nbsp; C w<sup>2</sup> + 12w + 27'],['b','(x + 7)(x − 5): &nbsp;A x<sup>2</sup> + 2x − 35 &nbsp; B x<sup>2</sup> − 2x + 35 &nbsp; C x<sup>2</sup> − 2x − 35'],['c','(y − 8)(y + 6): &nbsp;A y<sup>2</sup> − 2y + 48 &nbsp; B y<sup>2</sup> − 2y − 48 &nbsp; C y<sup>2</sup> + 2y − 48'],['d','(z − 4)(z − 5): &nbsp;A z<sup>2</sup> − 9z + 20 &nbsp; B z<sup>2</sup> − 9z − 20 &nbsp; C z<sup>2</sup> + 9z + 20']]),subs([['a','C'],['b','A'],['c','B'],['d','A']])),
  Q('Exercise 2.4 · Question 7','Copy and complete each expansion.'+subs([['a','(x + 2)<sup>2</sup> = (x + 2)(x + 2) = x<sup>2</sup> + 2x + □x + □ = x<sup>2</sup> + □x + □'],['b','(x − 3)<sup>2</sup> = (x − 3)(x − 3) = x<sup>2</sup> − 3x − □x + □ = x<sup>2</sup> − □x + □']]),subs([['a','x<sup>2</sup> + 2x + 2x + 4 = x<sup>2</sup> + 4x + 4'],['b','x<sup>2</sup> − 3x − 3x + 9 = x<sup>2</sup> − 6x + 9']])),
  Q('Exercise 2.4 · Question 8',subs([['a','Expand and simplify: &nbsp;i (y + 5)<sup>2</sup> &nbsp; ii (z + 1)<sup>2</sup> &nbsp; iii (m + 8)<sup>2</sup> &nbsp; iv (a − 2)<sup>2</sup> &nbsp; v (p − 4)<sup>2</sup> &nbsp; vi (n − 9)<sup>2</sup>'],['b','Complete the general expansion: (x + a)<sup>2</sup> = x<sup>2</sup> + □x + □'],['c','Activity 2.4: in a number grid with 5 numbers in each row, take a 2 by 2 block, for example 4, 5 on top and 9, 10 below. Multiply bottom left by top right (9 × 5), multiply top left by bottom right (4 × 10), and subtract. Try the blocks 11, 12 / 16, 17 and 28, 29 / 33, 34. Then use n for the top left number and explain the result.']]),subs([['a','i y<sup>2</sup> + 10y + 25 &nbsp; ii z<sup>2</sup> + 2z + 1 &nbsp; iii m<sup>2</sup> + 16m + 64 &nbsp; iv a<sup>2</sup> − 4a + 4 &nbsp; v p<sup>2</sup> − 8p + 16 &nbsp; vi n<sup>2</sup> − 18n + 81'],['b','x<sup>2</sup> + 2ax + a<sup>2</sup>'],['c','45 − 40 = 5, 192 − 187 = 5, 957 − 952 = 5. The block is n, n + 1 / n + 5, n + 6, and (n + 5)(n + 1) − n(n + 6) = n<sup>2</sup> + 6n + 5 − n<sup>2</sup> − 6n = 5. The answer is always 5.']])),
  Q('Exercise 2.4 · Question 9',subs([['a','Show that when you expand and simplify (x + 3)(x − 3) you get an expression with only two terms.'],['b','Expand and simplify: &nbsp;i (x + 2)(x − 2) &nbsp; ii (x − 5)(x + 5) &nbsp; iii (x + 7)(x − 7)'],['c','What do you notice about your answers to part b?'],['d','Write the simplified expansion of (x − 10)(x + 10).'],['e','Complete the general expansion: (x + a)(x − a) = x<sup>2</sup> − □']]),subs([['a','x<sup>2</sup> + 3x − 3x − 9 = x<sup>2</sup> − 9'],['b','i x<sup>2</sup> − 4 &nbsp; ii x<sup>2</sup> − 25 &nbsp; iii x<sup>2</sup> − 49'],['c','There is no x term, and the number term is a square number.'],['d','x<sup>2</sup> − 100'],['e','a<sup>2</sup>']]))
 ],
 checklist:['I can expand two brackets.','I can expand a perfect square like (x + a)².','I can recognise the difference of two squares.']},

{id:'2.5',title:'Simplifying algebraic fractions',src:'Section 2.5',
 goals:['simplify algebraic fractions'],
 hook:{q:`You know ${F(1,2)} + ${F(1,4)} = ${F(3,4)}. What do you think ${F('y',2)} + ${F('y',4)} is?`,a:`${F('3y',4)}. Algebraic fractions work exactly like normal fractions: make the bottoms the same, then add the tops.`},
 big:'Same bottom: add or subtract the tops. Different bottoms: make them the same first. Only cancel a number that divides the whole top.',
 steps:[
 {t:'Adding normal fractions: a reminder',refresh:true,body:`<p>You can only add fractions when the bottom numbers (the <b>denominators</b>) are the same.</p>
  <div class="ex"><span class="kicker">From the warm-up</span><p>${F(3,4)} + ${F(2,3)} = ${F(9,12)} + ${F(8,12)} = ${F(17,12)} = ${MX(1,5,12)}</p></div>
  <div class="plain"><span class="kicker">How</span><p>Find a number both bottoms go into (12), change each fraction, then add the tops.</p></div>`,
  vis:'fracbar',check:C(`What is ${F(1,2)} + ${F(1,4)}?`,[F(2,6),F(3,4),F(2,4),F(1,6)],1,`${F(1,2)} = ${F(2,4)}, and ${F(2,4)} + ${F(1,4)} = ${F(3,4)}.`)},
 {t:'Same bottoms: just add the tops',body:`<p>An <span class="kw">algebraic fraction</span> has a letter in it, like ${F('x',4)} or ${F(8,'z')}.</p>
  <p>${F('x',4)} means "x over 4", the same as ${F(1,4)} of x.</p>
  <div class="ex"><span class="kicker">Worked example 2.5a</span><p>${F('x',6)} + ${F('x',6)} = ${F('x + x',6)} = ${F('2x',6)} = ${F('x',3)}</p></div>
  <p>Always cancel to the simplest form at the end.</p>`,
  vis:'xfrac',check:C(`Simplify ${F('x',7)} + ${F('3x',7)}.`,[F('4x',14),F('4x',7),F('3x<sup>2</sup>',7),F('x',2)],1,'The bottoms match, so add the tops: x + 3x = 4x. The bottom stays 7.')},
 {t:'Different bottoms: make them match',body:`<p>Change one or both fractions so the bottoms are the same, then add the tops.</p>
  <div class="ex"><span class="kicker">Exercise 2.5, Question 3a</span><p>${F('a',2)} + ${F('a',5)} = ${F('5a',10)} + ${F('2a',10)} = ${F('7a',10)}</p></div>
  <p>Pick a pair to see each step.</p>`,
  vis:'afrac',check:C(`Simplify ${F('b',4)} + ${F('b',3)}.`,[F('2b',7),F('7b',12),F('b',7),F('2b',12)],1,`12 works for both: ${F('3b',12)} + ${F('4b',12)} = ${F('7b',12)}.`)},
 {t:'Letters on the bottom',body:`<p>The same method works when the letter is on the bottom.</p>
  <div class="ex"><span class="kicker">Worked example 2.5b</span><p>${F(4,'y')} − ${F(5,'2y')} = ${F(8,'2y')} − ${F(5,'2y')} = ${F(3,'2y')}</p></div>
  <div class="ex"><span class="kicker">Worked example 2.5c</span><p>${F('n',5)} + ${F(2,'3p')} = ${F('3np','15p')} + ${F(10,'15p')} = ${F('3np + 10','15p')}</p></div>`,
  check:C(`Simplify ${F(3,'x')} + ${F(5,'x')}.`,[F(8,'2x'),F(8,'x'),F(15,'x'),F(8,'x<sup>2</sup>')],1,'The bottoms are both x, so add the tops: 3 + 5 = 8.')},
 {t:'Cancelling: the whole top, or nothing',body:`<p>You can only cancel a number that divides <b>every</b> part of the top.</p>
  <div class="ex"><span class="kicker">Iain's homework (correct)</span><p>${F('6x + 2',2)} = ${F('2(3x + 1)',2)} = 3x + 1</p></div>
  <div class="ex"><span class="kicker">Arun's method (wrong)</span><p>He cancels just the 2s and gets 6x + 1. Test with x = 3: ${F('6 × 3 + 2',2)} = 10, but 6 × 3 + 1 = 19.</p></div>
  <div class="plain"><span class="kicker">Recipe</span><p>Factorise the top first, then cancel.</p></div>`,
  vis:'cancel',check:C(`Simplify ${F('5x + 10',5)}.`,['x + 10','x + 2','5x + 2','x + 5'],1,`Factorise: 5x + 10 = 5(x + 2). Then cancel the 5s: x + 2.`)}
 ],
 mistakes:[[`${F('x',2)} + ${F('y',6)} = ${F('3x + y',6)} = ${F('x + y',2)}`,`You can't cancel the 3 with the 6 unless 3 divides all of the top. The answer is ${F('3x + y',6)}.`],[`${F('6x + 2',2)} = 6x + 1`,`Divide every part of the top by 2: 3x + 1.`],[`${F('x',5)} + ${F('x',5)} = ${F('2x',10)}`,`Keep the bottom the same: ${F('2x',5)}.`]],
 bq:[
  Q('Exercise 2.5 · Question 1','Simplify these expressions.'+subs([['a',`${F('x',5)} + ${F('x',5)}`],['b',`${F('x',7)} + ${F('3x',7)}`],['c',`${F(3,'x')} + ${F(5,'x')}`],['d',`${F('2x',3)} + ${F('x',3)}`],['e',`${F('7x',15)} − ${F('x',15)}`],['f',`${F(11,'x')} − ${F(7,'x')}`]]),subs([['a',F('2x',5)],['b',F('4x',7)],['c',F(8,'x')],['d','x'],['e',F('2x',5)],['f',F(4,'x')]])),
  Q('Exercise 2.5 · Question 2','Simplify these expressions. The first two have been started for you.'+subs([['a',`${F('2y',5)} + ${F('3y',10)} = ${F('□y',10)} + ${F('3y',10)} = ${F('□y',10)}`],['b',`${F(2,'5y')} − ${F(1,'25y')} = ${F('□','25y')} − ${F(1,'25y')} = ${F('□','25y')}`],['c',`${F('y',2)} + ${F('y',4)}`],['d',`${F('y',2)} − ${F('y',8)}`],['e',`${F(2,'3y')} + ${F(5,'9y')}`],['f',`${F('4y',7)} − ${F('5y',14)}`]]),subs([['a',`${F('4y',10)} + ${F('3y',10)} = ${F('7y',10)}`],['b',`${F(10,'25y')} − ${F(1,'25y')} = ${F(9,'25y')}`],['c',F('3y',4)],['d',F('3y',8)],['e',F(11,'9y')],['f',F('3y',14)]])),
  Q('Exercise 2.5 · Question 3','Copy and complete these additions and subtractions.'+subs([['a',`${F('a',2)} + ${F('a',5)} = ${F('5a',10)} + ${F('□a',10)} = ${F('□a',10)}`],['b',`${F('b',4)} + ${F('b',3)} = ${F('3b',12)} + ${F('□b',12)} = ${F('□b',12)}`],['c',`${F(5,'7c')} + ${F(2,'5c')} = ${F(25,'35c')} + ${F('□','35c')} = ${F('□','35c')}`],['d',`${F('5d',6)} − ${F('3d',5)}`],['e',`${F('7e',8)} − ${F('2e',3)}`],['f',`${F(9,'10f')} − ${F(3,'4f')}`]]),subs([['a',F('7a',10)],['b',F('7b',12)],['c',`${F(25,'35c')} + ${F(14,'35c')} = ${F(39,'35c')}`],['d',`${F('25d',30)} − ${F('18d',30)} = ${F('7d',30)}`],['e',`${F('21e',24)} − ${F('16e',24)} = ${F('5e',24)}`],['f',`${F(18,'20f')} − ${F(15,'20f')} = ${F(3,'20f')}`]])),
  Q('Exercise 2.5 · Question 4',`Question cards: &nbsp;A ${F('9x',10)} − ${F('13x',20)} &nbsp; B ${F('x',6)} + ${F('x',3)} &nbsp; C ${F('2x',7)} + ${F('3x',14)} &nbsp; D ${F('11x',18)} − ${F('13x',36)} &nbsp; E ${F('7x',9)} − ${F('5x',18)} &nbsp; F ${F('x',12)} + ${F('x',6)} &nbsp; G ${F('x',30)} + ${F('3x',10)}<br>Answer cards: &nbsp;i ${F('x',4)} &nbsp; ii ${F('x',2)}`+subs([['a','Which question cards match answer card i? Show your working.'],['b','Which question cards match answer card ii?'],['c','Which question card matches neither? Work out its answer.']]),subs([['a','A, D and F'],['b','B, C and E'],['c',`G; the answer is ${F('x',3)}`]])),
  Q('Exercise 2.5 · Question 5 (Think like a mathematician)',`Su-Lin's homework: ${F('x',2)} + ${F('y',6)} = ${F('3x',6)} + ${F('y',6)} = ${F('3x + y',6)}, then she cancels the 3 with the 6 to get ${F('x + y',2)}.`+subs([['a',`Substitute x = 1 and y = 2 into ${F('x',2)} + ${F('y',6)}.`],['b',`Substitute x = 1 and y = 2 into ${F('x + y',2)}.`],['c','Use parts a and b to show Su-Lin\'s answer is incorrect.'],['d','Explain her mistake and write the correct answer.'],['f',`Correct or incorrect? If incorrect, give the correct answer. &nbsp;i ${F('2x',3)} + ${F('y',9)} = ${F('6x + y',9)} &nbsp; ii ${F('2x',5)} − ${F('y',10)} = ${F('2x − y',5)} &nbsp; iii ${F('11x',14)} − ${F(2,7)} = ${F('11x − 4',14)} &nbsp; iv ${F('9x',20)} − ${F(2,5)} = ${F('9x − 2',5)}`]]),subs([['a',`${F(1,2)} + ${F(2,6)} = ${F(5,6)}`],['b',`${F(3,2)} = ${MX(1,1,2)}`],['c',`${F(5,6)} ≠ ${MX(1,1,2)}`],['d',`She cannot cancel the 3 with the 6, because the whole of 3x + y is divided by 6, not just 3x. The answer is ${F('3x + y',6)}.`],['f',`i correct &nbsp; ii incorrect, ${F('4x − y',10)} &nbsp; iii correct &nbsp; iv incorrect, ${F('9x − 8',20)}`]])),
  Q('Exercise 2.5 · Question 6',subs([['a',`Simplify: &nbsp;i ${F('a',5)} + ${F('b',5)} &nbsp; ii ${F('5a',12)} + ${F('3b',4)} &nbsp; iii ${F('2a',15)} + ${F(3,5)} &nbsp; iv ${F('a',4)} + ${F(3,'b')} &nbsp; v ${F('3a',10)} + ${F(4,'b')} &nbsp; vi ${F('4a',9)} + ${F(3,'2b')}`],['b','Choose values for a and b, and check your answers give the same numbers.']]),subs([['a',`i ${F('a + b',5)} &nbsp; ii ${F('5a + 9b',12)} &nbsp; iii ${F('2a + 9',15)} &nbsp; iv ${F('ab + 12','4b')} &nbsp; v ${F('3ab + 40','10b')} &nbsp; vi ${F('8ab + 27','18b')}`],['b','Your own checks.']])),
  Q('Exercise 2.5 · Question 7 (Think like a mathematician)',`Iain's homework: ${F('6x + 2',2)} = ${F('2(3x + 1)',2)} = 3x + 1.<div class="speech" style="margin-top:10px">I use a much easier method. I just cancel the numbers that are the same, so ${F('6x + 2',2)} = 6x + 1.</div><div class="who">Arun</div>`+subs([['a',`Substitute x = 3 into ${F('6x + 2',2)}.`],['b','Substitute x = 3 into 3x + 1.'],['c','Show that Iain\'s answer is correct.'],['d','Explain why his method works.'],['e','Show that when x = 3 Arun\'s answer is incorrect. Explain why his method is wrong.']]),subs([['a',`${F(20,2)} = 10`],['b','9 + 1 = 10'],['c','10 = 10'],['d','He factorises to get 2 × bracket, then divides by 2. The × 2 and ÷ 2 cancel out, leaving the bracket.'],['e','6 × 3 + 1 = 19, and 19 ≠ 10. All of 6x + 2 must be divided by 2, but Arun only divided the 2.']])),
  Q('Exercise 2.5 · Question 8','Simplify. Factorise the numerator before you cancel.'+subs([['a',F('6x + 3',3)],['b',F('5x + 10',5)],['c',F('6x − 9',3)],['d',F('8x − 20',4)]]),subs([['a','2x + 1'],['b','x + 2'],['c','2x − 3'],['d','2x − 5']])),
  Q('Exercise 2.5 · Question 9',`Show that ${F('6x − 4',2)} + ${F('20x + 25',5)} simplifies to 7x + 3.`,`${F('2(3x − 2)',2)} + ${F('5(4x + 5)',5)} = 3x − 2 + 4x + 5 = 7x + 3`),
  Q('Exercise 2.5 · Question 10',`Shania: 6x + 18 = 6(x + 3), so ${F('6x + 18',3)} = ${F('6(x + 3)',3)} = 2(x + 3). Taylor: the denominator is 3, so 6x + 18 = 3(2x + 6), and ${F('3(2x + 6)',3)} = 2x + 6.`+subs([['a','Show that Shania\'s answer is equivalent to Taylor\'s.'],['b','Whose method do you prefer? Why?'],['c',`Simplify: &nbsp;i ${F('10x + 30',5)} &nbsp; ii ${F('12x + 24',6)} &nbsp; iii ${F('16x − 48',4)} &nbsp; iv ${F('6 − 18x',2)}`]]),subs([['a','2(x + 3) = 2x + 6'],['b','Your own answer.'],['c','i 2(x + 3) or 2x + 6 &nbsp; ii 2(x + 2) or 2x + 4 &nbsp; iii 4(x − 3) or 4x − 12 &nbsp; iv 3(1 − 3x) or 3 − 9x']]))
 ],
 checklist:['I can add and subtract algebraic fractions with the same denominator.','I can add and subtract algebraic fractions with different denominators.','I can factorise the top before cancelling.']},

{id:'2.6',title:'Deriving and using formulae',src:'Section 2.6',
 goals:['write and use formulae','change the subject of a formula'],
 hook:{q:'There are 60 seconds in a minute. Can you write a rule for the number of seconds, S, in M minutes?',a:'S = 60M. That rule is a formula. This is Exercise 2.6, Question 1a.'},
 big:'A formula is a rule that links letters. To change its subject, undo the operations one at a time, doing the same to both sides.',
 steps:[
 {t:'What a formula is',body:`<p>A <b>formula</b> is a rule that shows how two or more quantities are linked.</p>
  <p>In v = u + at, v is on its own on one side. v is the <span class="kw">subject of the formula</span>.</p>
  <div class="plain"><span class="kicker">Tip from the book</span><p>You usually write the subject on the left-hand side.</p></div>
  <p>Try the formula F = ma with the sliders.</p>`,
  vis:'formula',check:C('In the formula S = 60M, what is the subject?',['M','60','S','60M'],2,'S is on its own on one side, so S is the subject.')},
 {t:'Using a formula: substitute',body:`<p>Swap the letters for their numbers and work it out, just like in Topic 2.1.</p>
  <div class="ex"><span class="kicker">Worked example 2.6</span><p>Li's pay: P = W + HR (fixed wage W, plus H hours at R dollars an hour)</p><p>W = 60, H = 8.25, R = 4.80</p><p>P = 60 + 8.25 × 4.80 = 60 + 39.60 = $99.60</p></div>`,
  vis:'pay',check:C('Use F = ma to work out F when m = 12 and a = 5.',['17','60','7','125'],1,'ma means m × a: 12 × 5 = 60.')},
 {t:'Changing the subject: undo, step by step',body:`<p>To get a different letter on its own, <b>undo</b> what is being done to it. Do the same thing to both sides.</p>
  <div class="scrollx"><table class="dt"><tr><th>If you see…</th><th>undo it with…</th></tr><tr><td>+</td><td>−</td></tr><tr><td>−</td><td>+</td></tr><tr><td>×</td><td>÷</td></tr><tr><td>÷</td><td>×</td></tr><tr><td><sup>2</sup></td><td>√</td></tr></table></div>
  <div class="ex"><span class="kicker">From the book</span><p>v = u + at → subtract u → at = v − u → divide by a → t = ${F('v − u','a')}</p></div>`,
  vis:'rearr',check:C('Make m the subject of F = ma.',[`m = Fa`,`m = ${F('F','a')}`,`m = F − a`,`m = ${F('a','F')}`],1,'m is multiplied by a, so divide both sides by a: m = F ÷ a.')},
 {t:'Writing your own formula',body:`<p>Turn the words into algebra, then put the subject on the left.</p>
  <div class="ex"><span class="kicker">Exercise 2.6, Question 4</span><p>Amy is x. Ben is 2 years older: x + 2. Alice is 6 years younger: x − 6.</p><p>Total T = x + (x + 2) + (x − 6) = 3x − 4</p><p>Rearranged: x = ${F('T + 4',3)}</p></div>`,
  vis:'ages',check:C('Using T = 3x − 4, what is T when x = 19?',['53','57','45','61'],0,'3 × 19 = 57, then 57 − 4 = 53.')},
 {t:'Squares, roots and π in formulae',body:`<p>A square is undone with a square root, and a cube with a cube root.</p>
  <div class="ex"><span class="kicker">Exercise 2.6, Questions 10 to 12</span><p>A = a<sup>2</sup> + bc → A − bc = a<sup>2</sup> → a = ${SQ('A − bc')}</p><p>A = πr<sup>2</sup> → r = ${SQ(F('A','π'))}</p><p>V = l<sup>3</sup> → l = ${CR('V')}</p></div>`,
  vis:'circle',check:C('Make l the subject of V = l<sup>3</sup>.',[`l = ${F('V',3)}`,`l = ${CR('V')}`,`l = V<sup>3</sup>`,`l = ${SQ('V')}`],1,'A cube is undone by a cube root.')}
 ],
 mistakes:[['F = ma, so m = F × a','m is multiplied by a, so you divide: m = F ÷ a.'],['y = 2x + z, so x = (y + z) ÷ 2','Undo the + z by subtracting: x = (y − z) ÷ 2.'],['A = πr², so r = A ÷ π','Undo the square too: r = √(A ÷ π).']],
 bq:[
  Q('Exercise 2.6 · Question 1',subs([['a','Write a formula for the number of seconds, S, in any number of minutes, M.'],['b','Work out S when M = 15.'],['c','Rearrange your formula to make M the subject.'],['d','Work out M when S = 1350.']]),subs([['a','S = 60M'],['b','S = 900'],['c',`M = ${F('S',60)}`],['d','M = 22.5']])),
  Q('Exercise 2.6 · Question 2',subs([['a','Use F = ma to work out &nbsp;i F when m = 12 and a = 5 &nbsp; ii F when m = 26 and a = −3'],['b','Make m the subject. Work out m when F = 30 and a = 2.5.'],['c','Make a the subject. Work out a when F = −14 and m = 8.']]),subs([['a','i F = 60 &nbsp; ii F = −78'],['b',`m = ${F('F','a')}, m = 12`],['c',`a = ${F('F','m')}, a = −1.75`]])),
  Q('Exercise 2.6 · Question 3 (Think like a mathematician)',subs([['a','Copy and complete a table of the number of faces, vertices and edges for a cube, cuboid, triangular prism, triangular-based pyramid and square-based pyramid.'],['b','Write a formula that connects faces (F), vertices (V) and edges (E).'],['c','Make V the subject. Work out V when &nbsp;i E = 10 and F = 6 &nbsp; ii E = 12 and F = 7'],['d','Can you identify the shapes in part c?'],['e','Make F the subject. Work out F when E = 5 and V = 7. What does this tell you?']]),subs([['a','<div class="scrollx"><table class="dt"><tr><th>Shape</th><th>F</th><th>V</th><th>E</th></tr><tr><td>cube</td><td>6</td><td>8</td><td>12</td></tr><tr><td>cuboid</td><td>6</td><td>8</td><td>12</td></tr><tr><td>triangular prism</td><td>5</td><td>6</td><td>9</td></tr><tr><td>triangular-based pyramid</td><td>4</td><td>4</td><td>6</td></tr><tr><td>square-based pyramid</td><td>5</td><td>5</td><td>8</td></tr></table></div>'],['b','E = F + V − 2, or any equivalent version'],['c','i V = 6 &nbsp; ii V = 7'],['d','i a pentagonal-based pyramid &nbsp; ii a hexagonal-based pyramid'],['e','F = E − V + 2, F = 0. It is not possible to have a shape with five edges and seven vertices.']])),
  Q('Exercise 2.6 · Question 4','Amy is x years old. Ben is 2 years older than Amy. Alice is six years younger than Amy.'+subs([['a','Write expressions for Ben\'s age and Alice\'s age.'],['b','Write a formula for the total age, T.'],['c','Work out T when x = 19.'],['d','Make x the subject.'],['e','Work out x when T = 62.']]),subs([['a','Ben x + 2, Alice x − 6'],['b','T = 3x − 4'],['c','T = 53'],['d',`x = ${F('T + 4',3)}`],['e','x = 22']])),
  Q('Exercise 2.6 · Question 5','Use the formula v = u + at to work out'+subs([['a','v when u = 7, a = 10, t = 8'],['b','v when u = 0, a = 5, t = 25'],['c','u when v = 75, a = 4, t = 12'],['d','u when v = 97, a = 6, t = 8.5'],['e','t when v = 80, u = 20, a = 6'],['f','a when v = 72, u = 34, t = 19']]),subs([['a','87'],['b','125'],['c','27'],['d','46'],['e','10'],['f','2']])),
  Q('Exercise 2.6 · Question 6',`Adrian uses this formula: percentage profit = ${F('selling price − cost price','cost price')} × 100. Work out his percentage profit on each painting.`+subs([['a','cost $250, selling $300'],['b','cost $120, selling $192'],['c','cost $480, selling $1080']]),subs([['a','20%'],['b','60%'],['c','125%']])),
  Q('Exercise 2.6 · Question 7',`To change stones (S) and pounds (P) to kilograms (K): K = ${F('5(14S + P)',11)}. Work out the mass in kilograms of a person with a mass of`+subs([['a','10 stones and 3 pounds'],['b','7 stones and 10 pounds'],['c','15 stones and 1 pound'],['d','9 stones']]),subs([['a','65 kg'],['b','49.1 kg (1 d.p.)'],['c','95.9 kg (1 d.p.)'],['d','57.3 kg (1 d.p.)']])),
  Q('Exercise 2.6 · Question 8 (Think like a mathematician)','Make x the subject. Is A, B or C correct?'+subs([['i',`y = 2x + z: &nbsp;A x = ${F('y + z',2)} &nbsp; B x = ${F('y − z',2)} &nbsp; C x = ${F('y',2)} − z`],['ii',`y = ${F('5x',2)} − 3h: &nbsp;A x = ${F('2y + 3h',5)} &nbsp; B x = ${F('2y − 6h',5)} &nbsp; C x = ${F('2(y + 3h)',5)}`],['iii',`y = 6 + ${F('x','7k')}: &nbsp;A x = 7k(y − 6) &nbsp; B x = 7ky − 6 &nbsp; C x = 7k(y + 6)`],['iv',`y = ${F('x − m','3n')}: &nbsp;A x = 3ny − m &nbsp; B x = ${F('3ny','m')} &nbsp; C x = 3ny + m`],['v',`y = w − 7x: &nbsp;A x = ${F('w − y',7)} &nbsp; B x = ${F('y + w',7)} &nbsp; C x = ${F('y − w',7)}`]]),subs([['i','B'],['ii','C'],['iii','A'],['iv','C'],['v','A']])),
  Q('Exercise 2.6 · Question 9','Make t the subject of each formula.'+subs([['a','m = 7t + 9'],['b',`k = ${F('t',5)} − m`],['c',`p = ${F('h + t','v')}`],['d',`q = ${F('5t − w',9)}`]]),subs([['a',`t = ${F('m − 9',7)}`],['b','t = 5(k + m)'],['c','t = pv − h'],['d',`t = ${F('9q + w',5)}`]])),
  Q('Exercise 2.6 · Question 10','A shape is made from a square with side a and a rectangle b long and c high.'+subs([['a','Write a formula for the area, A.'],['b','Work out A when a = 6, b = 3 and c = 4.5.'],['c',`Show that you can rearrange your formula to give a = ${SQ('A − bc')}.`],['d','Work out a when A = 80, b = 8 and c = 2.']]),subs([['a','A = a<sup>2</sup> + bc'],['b','A = 49.5'],['c',`A − bc = a<sup>2</sup>, so a = ${SQ('A − bc')}`],['d','a = 8']])),
  Q('Exercise 2.6 · Question 11','The area of a circle is A = πr<sup>2</sup>.'+subs([['a','Work out the area of a circle with radius 5 cm, to 3 significant figures.'],['b','Make r the subject.'],['c','Work out the radius of a circle with area 122.7 cm<sup>2</sup>, to 3 significant figures.']]),subs([['a','78.5 cm<sup>2</sup>'],['b',`r = ${SQ(F('A','π'))}`],['c','6.25 cm']])),
  Q('Exercise 2.6 · Question 12','Simon uses V = l<sup>3</sup> for the volume of a cube.'+subs([['a','Make l the subject.'],['b','Two cubes have volumes 64 cm<sup>3</sup> and 216 cm<sup>3</sup>. Work out the difference in their side lengths.']]),subs([['a',`l = ${CR('V')}`],['b','2 cm']])),
  Q('Exercise 2.6 · Question 13','Sasha uses 5F = 9C + 160, where F is the temperature in °F and C is in °C. She thinks 30 °C is higher than 82 °F. Is she correct? Show your working.','Sasha is correct: 30 °C = 86 °F, and 86 °F > 82 °F (or 82 °F = 27.8 °C, and 27.8 °C < 30 °C).'),
  Q('Exercise 2.6 · Question 14',`A doctor uses BMI = ${F('m','h<sup>2</sup>')} (m in kg, h in metres). A BMI below 18.5 is underweight.`+subs([['a','Tina\'s mass is 48.8 kg and her height is 1.56 m. Is she underweight? Show your working.'],['b','Stephen is 1.80 m tall and 68.5 kg. He wants a BMI of 20. How many kilograms must he lose?']]),subs([['a','She is not underweight: her BMI is 20.05, which is more than 18.5.'],['b','3.7 kg']]))
 ],
 checklist:['I can write a formula from words.','I can use a formula by substituting values.','I can change the subject of a formula.']}
];

const KEYWORDS2=[
 {id:'k21',topic:'2.1',t:'counter-example',d:'One example that shows a statement is not true.'},
 {id:'k22',topic:'2.2',t:'in terms of',d:'Written using certain letters. "In terms of x" means the expression uses x.'},
 {id:'k23',topic:'2.4',t:'expand',d:'Multiply out the brackets.'},
 {id:'k24',topic:'2.4',t:'brackets',d:'The ( ) symbols. Whatever is inside is worked out, or multiplied, as one group.'},
 {id:'k25',topic:'2.4',t:'perfect square',d:'An expansion like (x + a)² = x² + 2ax + a².'},
 {id:'k26',topic:'2.4',t:'difference of two squares',d:'An expansion like (x + a)(x − a) = x² − a². The middle terms cancel.'},
 {id:'k27',topic:'2.5',t:'algebraic fraction',d:'A fraction with a letter in it, like x/4 or 5/(4b).'},
 {id:'k28',topic:'2.6',t:'subject of a formula',d:'The letter on its own on one side. In v = u + at, v is the subject.'},
 {id:'k29',topic:'2.6',t:'changing the subject',d:'Rearranging a formula so a different letter is on its own.'}
];

const CYP2=[
 {p:'1',q:'Work out the value of each expression when x = 3, y = 5 and z = −2.'+subs([['a','x(3y + z)'],['b','(2x)<sup>2</sup> + y<sup>3</sup>'],['c',`${F('(x + y)',4)} − 5z`]]),a:subs([['a','39'],['b','161'],['c','12']])},
 {p:'2',q:'A rectangle has sides 3x + 4 and 5x. Write an expression for its perimeter and its area, each in its simplest form.',a:'perimeter = 16x + 8, area = 5x(3x + 4) = 15x<sup>2</sup> + 20x'},
 {p:'3',q:'Simplify each expression.'+subs([['a','x<sup>2</sup> × x<sup>3</sup>'],['b','q<sup>8</sup> ÷ q<sup>2</sup>'],['c','(h<sup>2</sup>)<sup>5</sup>'],['d','3m<sup>7</sup> × 5m<sup>2</sup>'],['e',F('12u<sup>5</sup>','6u<sup>3</sup>')],['f','4p<sup>2</sup> − p<sup>2</sup>']]),a:subs([['a','x<sup>5</sup>'],['b','q<sup>6</sup>'],['c','h<sup>10</sup>'],['d','15m<sup>9</sup>'],['e','2u<sup>2</sup>'],['f','3p<sup>2</sup>']])},
 {p:'4',q:'Expand and simplify each expression.'+subs([['a','(x + 2)(x + 5)'],['b','(x − 3)(x + 4)'],['c','(x + 6)(x − 9)'],['d','(x − 10)(x − 4)'],['e','(x − 8)(x + 8)'],['f','(x − 6)<sup>2</sup>']]),a:subs([['a','x<sup>2</sup> + 7x + 10'],['b','x<sup>2</sup> + x − 12'],['c','x<sup>2</sup> − 3x − 54'],['d','x<sup>2</sup> − 14x + 40'],['e','x<sup>2</sup> − 64'],['f','x<sup>2</sup> − 12x + 36']])},
 {p:'5',q:'Simplify each expression.'+subs([['a',`${F('x',3)} + ${F('x',3)}`],['b',`${F('y',5)} − ${F('y',15)}`],['c',`${F('3x',5)} − ${F('y',20)}`],['d',F('9x − 15',3)]]),a:subs([['a',F('2x',3)],['b',F('2y',15)],['c',F('12x − y',20)],['d','3x − 5']])},
 {p:'6',q:subs([['a','Use x = y<sup>2</sup> + 5z to work out x when y = 4 and z = 3.'],['b','Make z the subject. Work out z when x = 55 and y = 5.'],['c','Make y the subject. Work out y when x = 46 and z = 2.']]),a:subs([['a','x = 31'],['b',`z = ${F('x − y<sup>2</sup>',5)}, z = 6`],['c',`y = ±${SQ('x − 5z')}, y = ±6`]])}
];

const QUIZ2=[
 C('Work out 5a − 6b when a = 4 and b = −3.',['2','38','−38','42'],1,'5 × 4 = 20, 6 × (−3) = −18, and 20 − (−18) = 38.'),
 C('What is (−3)<sup>2</sup>?',['−9','9','−6','6'],1,'(−3) × (−3) = 9.'),
 C('Work out d<sup>2</sup> + ab when a = −2, b = 3, d = 6.',['42','30','36','24'],1,'36 + (−2 × 3) = 36 − 6 = 30.'),
 C('Luis divides his number by 6, then subtracts 4. Which expression is right?',[`${F('x − 4',6)}`,`${F('x',6)} − 4`,'6x − 4',`${F(6,'x')} − 4`],1,'Divide first, then subtract: x/6 − 4.'),
 C('A rectangle is x + 5 long and 2x wide. What is its perimeter?',['3x + 5','6x + 10','2x<sup>2</sup> + 10x','4x + 10'],1,'x + 5 + 2x + x + 5 + 2x = 6x + 10.'),
 C('Simplify y<sup>2</sup> × y<sup>4</sup>.',['y<sup>8</sup>','y<sup>6</sup>','2y<sup>6</sup>','y<sup>2</sup>'],1,'Add the indices: 2 + 4 = 6.'),
 C('Simplify (g<sup>3</sup>)<sup>2</sup>.',['g<sup>5</sup>','g<sup>6</sup>','g<sup>9</sup>','2g<sup>3</sup>'],1,'Multiply the indices: 3 × 2 = 6.'),
 C('Simplify 6q<sup>10</sup> ÷ 2q<sup>6</sup>.',['3q<sup>4</sup>','4q<sup>4</sup>','3q<sup>16</sup>','12q<sup>4</sup>'],0,'6 ÷ 2 = 3 and 10 − 6 = 4.'),
 C('Simplify x<sup>5</sup> ÷ x<sup>5</sup>.',['0','x','1','x<sup>10</sup>'],2,'x⁰ = 1. Anything divided by itself is 1.'),
 C('Expand and simplify (x − 7)(x − 2).',['x<sup>2</sup> − 9x + 14','x<sup>2</sup> + 9x + 14','x<sup>2</sup> − 9x − 14','x<sup>2</sup> − 5x + 14'],0,'−2x − 7x = −9x and (−7) × (−2) = +14.'),
 C('Expand (x − 6)<sup>2</sup>.',['x<sup>2</sup> + 36','x<sup>2</sup> − 36','x<sup>2</sup> − 12x + 36','x<sup>2</sup> − 6x + 36'],2,'(x − 6)(x − 6) = x² − 6x − 6x + 36.'),
 C('Expand (x + 7)(x − 7).',['x<sup>2</sup> − 49','x<sup>2</sup> + 49','x<sup>2</sup> − 14x − 49','x<sup>2</sup> − 14'],0,'Difference of two squares: the middle terms cancel.'),
 C(`Simplify ${F('y',2)} + ${F('y',4)}.`,[F('2y',6),F('3y',4),F('y',6),F('2y',4)],1,`${F('2y',4)} + ${F('y',4)} = ${F('3y',4)}.`),
 C(`Simplify ${F('6x − 9',3)}.`,['2x − 9','6x − 3','2x − 3','x − 3'],2,'3(2x − 3) ÷ 3 = 2x − 3.'),
 C('Make t the subject of m = 7t + 9.',[`t = ${F('m + 9',7)}`,`t = ${F('m − 9',7)}`,'t = 7m − 9',`t = ${F('m',7)} − 9`],1,'Subtract 9, then divide by 7.'),
 C('Use v = u + at with u = 7, a = 10, t = 8.',['87','170','25','560'],0,'10 × 8 = 80, then 7 + 80 = 87.')
];

CHAPTERS_DATA[2]={title:'Expressions and formulae',topics:TOPICS2,kw:KEYWORDS2,cyp:CYP2,quiz:QUIZ2,cypNote:'The online course does not show marks for these questions.'};

/* =================== CHAPTER 3 CONTENT (Decimals, percentages and rounding) =================== */
const COURSE_PIC='<p class="tiny">This question uses a picture in the online course. Open the same question there to see it.</p>';
const TOPICS3=[
{id:'3.0',title:'Warm-up: Getting started',src:'Chapter 3 Introduction',
 goals:['remember how × 0.1 and ÷ 0.1 work','remember percentage increases and decreases'],
 hook:{q:'The fastest growing bamboo grows 0.9 m in a day. Is that more or less than 1 metre?',a:'Less: 0.9 is nine tenths of a metre. This chapter is about decimals like this, percentages and rounding.'},
 big:'Multiplying by 0.1 is the same as dividing by 10. Dividing by 0.1 is the same as multiplying by 10.',
 steps:[
 {t:'× 0.1 means ÷ 10',refresh:true,body:`<p>0.1 is one tenth. Taking one tenth of something is the same as dividing it by 10.</p>
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>80 × 0.1 = 8 &nbsp;&nbsp; 325 × 0.1 = 32.5</p><p>600 × 0.01 = 6 &nbsp;&nbsp; 85 × 0.01 = 0.85</p></div>
  <div class="plain"><span class="kicker">In plain words</span><p>× 0.1 → ÷ 10. &nbsp; × 0.01 → ÷ 100.</p></div>`,
  vis:'tenth',check:C('What is 85 × 0.01?',['8.5','0.85','850','0.085'],1,'× 0.01 is ÷ 100: the digits move two places right. 85 → 0.85.')},
 {t:'÷ 0.1 means × 10',refresh:true,body:`<p>How many tenths fit into 9? Ten in each whole, so 90. Dividing by 0.1 makes the number <b>bigger</b>.</p>
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>9 ÷ 0.1 = 90 &nbsp;&nbsp; 62.5 ÷ 0.1 = 625</p><p>7 ÷ 0.01 = 700 &nbsp;&nbsp; 0.32 ÷ 0.01 = 32</p></div>`,
  vis:'tenthdiv',check:C('What is 7 ÷ 0.01?',['0.07','70','700','0.7'],2,'÷ 0.01 is × 100: 7 → 700.')},
 {t:'Percentage changes with a multiplier',refresh:true,body:`<p>The whole amount is 100%.</p>
  <ul><li>Increase by 15%: you now have 115% = 1.15 of it. Multiply by <b>1.15</b>.</li><li>Decrease by 20%: you have 80% = 0.8 of it. Multiply by <b>0.8</b>.</li></ul>
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>Increase $300 by 15%: 300 × 1.15 = $345</p><p>Decrease $300 by 20%: 300 × 0.8 = $240</p></div>`,
  vis:'mult',check:C('What do you multiply by to increase an amount by 15%?',['0.15','1.5','1.15','0.85'],2,'100% + 15% = 115% = 1.15.')}
 ],
 mistakes:[['9 ÷ 0.1 = 0.9','Dividing by 0.1 makes it bigger: 9 ÷ 0.1 = 90.'],['Increase by 15%: multiply by 0.15','× 0.15 gives just the 15%. To get the new total, multiply by 1.15.']],
 bq:[
  Q('Getting started · Question 1','Work out'+subs([['a','80 × 0.1'],['b','325 × 0.1'],['c','600 × 0.01'],['d','85 × 0.01'],['e','9 ÷ 0.1'],['f','62.5 ÷ 0.1'],['g','7 ÷ 0.01'],['h','0.32 ÷ 0.01']]),subs([['a','8'],['b','32.5'],['c','6'],['d','0.85'],['e','90'],['f','625'],['g','700'],['h','32']])),
  Q('Getting started · Question 2','Which card, A 96, B 9.6, C 960 or D 0.096, gives the correct answer to 0.08 × 120? Show your working.','B (9.6)'),
  Q('Getting started · Question 3','Work out'+subs([['a','46.2 ÷ 3'],['b','128 ÷ 0.2']]),subs([['a','15.4'],['b','640']])),
  Q('Getting started · Question 4',subs([['a','Increase $300 by 15%'],['b','Decrease $300 by 20%']]),subs([['a','$345'],['b','$240']])),
  Q('Getting started · Question 5','Use a calculator to work out the area of a circle with radius 4.5 cm. Give your answer correct to three significant figures.','63.6 cm<sup>2</sup> (3 s.f.)')
 ],checklist:[]},

{id:'3.1',title:'Multiplying and dividing by powers of 10',src:'Section 3.1',
 goals:['multiply and divide numbers by 10 to the power of any positive or negative number'],
 hook:{q:'Is 3.2 × 10<sup>−2</sup> bigger or smaller than 3.2?',a:'Smaller. 10<sup>−2</sup> is one hundredth, so 3.2 × 10<sup>−2</sup> = 3.2 ÷ 100 = 0.032.'},
 big:'× 10 to a positive power makes a number bigger. × 10 to a negative power makes it smaller. Dividing does the opposite.',
 steps:[
 {t:'The powers of 10 ladder',body:`<p>Every place value column is a power of 10:</p>
  <div class="ex"><p>1000 = 10<sup>3</sup> &nbsp; 100 = 10<sup>2</sup> &nbsp; 10 = 10<sup>1</sup> &nbsp; 1 = 10<sup>0</sup></p><p>${F(1,10)} = 10<sup>${MI}1</sup> &nbsp; ${F(1,100)} = 10<sup>${MI}2</sup> &nbsp; ${F(1,1000)} = 10<sup>${MI}3</sup></p></div>
  <div class="plain"><span class="kicker">From the book</span><p>You can write 0.1 as ${F(1,10)} or 10<sup>${MI}1</sup>, and 0.01 as ${F(1,100)} or 10<sup>${MI}2</sup>.</p></div>`,
  vis:'ladder10',check:C('Which is the same as 0.001?',['10<sup>3</sup>','10<sup>−3</sup>','10<sup>−2</sup>','−1000'],1,`0.001 = ${F(1,1000)} = 10<sup>−3</sup>.`)},
 {t:'Multiplying by a power of 10',body:`<p>Multiplying by 10<sup>3</sup> is × 1000: digits move 3 places left.</p>
  <p>Multiplying by 10<sup>${MI}3</sup> is × ${F(1,1000)}, which is ÷ 1000: digits move 3 places right.</p>
  <div class="ex"><span class="kicker">Exercise 3.1, Question 2</span><p>3.2 × 10<sup>2</sup> = 3.2 × 100 = 320</p><p>3.2 × 10<sup>${MI}2</sup> = 3.2 ÷ 100 = 0.032</p></div>`,
  vis:'pow10',check:C('Work out 8.5 × 10<sup>−2</sup>.',['850','0.85','0.085','8.5'],2,'× 10⁻² is ÷ 100: 8.5 → 0.085.')},
 {t:'Dividing by a power of 10',body:`<p>Dividing by 10<sup>3</sup> is ÷ 1000: smaller.</p>
  <p>Dividing by 10<sup>${MI}2</sup> means dividing by ${F(1,100)}, which is the same as <b>× 100</b>: bigger.</p>
  <div class="ex"><span class="kicker">Exercise 3.1, Question 8</span><p>3.2 ÷ 10<sup>3</sup> = 3.2 ÷ 1000 = 0.0032</p><p>3.2 ÷ 10<sup>${MI}2</sup> = 3.2 × 100 = 320</p></div>
  <div class="plain"><span class="kicker">Shortcut</span><p>÷ 10<sup>${MI}2</sup> is the same as × 10<sup>2</sup>.</p></div>`,
  vis:'pow10div',check:C('Work out 0.07 ÷ 10<sup>−3</sup>.',['0.00007','70','7','0.7'],1,'÷ 10⁻³ is × 1000: 0.07 → 70.')},
 {t:'Worked example 3.1',body:`<p>Always start by writing the power of 10 as an ordinary number.</p>
  <div class="ex"><span class="kicker">Worked example 3.1</span><p>a 2.5 × 10<sup>3</sup>: 10<sup>3</sup> = 1000, so 2.5 × 1000 = 2500</p><p>b 12 × 10<sup>${MI}2</sup>: 10<sup>${MI}2</sup> = ${F(1,100)}, so 12 × ${F(1,100)} = 12 ÷ 100 = 0.12</p><p>c 365 ÷ 10<sup>4</sup>: 10<sup>4</sup> = 10 000, so 365 ÷ 10 000 = 0.0365</p><p>d 0.45 ÷ 10<sup>${MI}3</sup>: 10<sup>${MI}3</sup> = ${F(1,1000)}, so 0.45 ÷ ${F(1,1000)} = 0.45 × 1000 = 450</p></div>`,
  vis:'pow10',check:C('Work out 12 × 10<sup>−2</sup>.',['1200','0.12','−1200','1.2'],1,'10⁻² = 1/100, so 12 × 1/100 = 12 ÷ 100 = 0.12.')},
 {t:'Bigger or smaller?',body:`<p>Arun and Zara noticed these rules, and the book asks you to check them:</p>
  <div class="scrollx"><table class="dt"><tr><th></th><th>positive power</th><th>power 0</th><th>negative power</th></tr><tr><th>×</th><td>bigger</td><td>the same</td><td>smaller</td></tr><tr><th>÷</th><td>smaller</td><td>the same</td><td>bigger</td></tr></table></div>
  <p>Play the sorting game to practise.</p>`,
  vis:'bigsmall',check:C('Is 4.76 ÷ 10<sup>−4</sup> bigger or smaller than 4.76?',['Bigger','Smaller','The same'],0,'Dividing by a negative power makes it bigger: 4.76 ÷ 10⁻⁴ = 47 600.')},
 {t:'Many ways to make the same number',body:`<p>Different calculations can give the same answer. In the book's spider diagram, all of these equal 8:</p>
  <div class="ex"><p>0.8 × 10<sup>1</sup> &nbsp; 8 ÷ 10<sup>0</sup> &nbsp; 80 × 10<sup>${MI}1</sup> &nbsp; 0.08 ÷ 10<sup>${MI}2</sup> &nbsp; 0.008 × 10<sup>3</sup> &nbsp; 800 ÷ 10<sup>2</sup></p></div>
  <p>Find the missing powers yourself.</p>`,
  vis:'spider',check:C('0.32 × 10<sup>□</sup> = 0.32. What is the missing power?',['1','0','−1','2'],1,'10⁰ = 1, and multiplying by 1 changes nothing.')}
 ],
 mistakes:[['3.2 × 10⁻² = −320','A negative power doesn\'t make the answer negative. It makes it smaller: 0.032.'],['3.2 ÷ 10⁻² = 0.032','Dividing by a negative power makes it bigger: 320.']],
 bq:[
  Q('Exercise 3.1 · Question 1','Match each decimal with the correct fraction and power of 10. The first one has been done for you: a, D and ii.<br>Decimals: a 0.1 &nbsp; b 0.001 &nbsp; c 0.000 01 &nbsp; d 0.01 &nbsp; e 0.0001<br>Fractions: A '+F(1,1000)+' &nbsp; B '+F(1,'10 000')+' &nbsp; C '+F(1,100)+' &nbsp; D '+F(1,10)+' &nbsp; E '+F(1,'100 000')+'<br>Powers: i 10<sup>−2</sup> &nbsp; ii 10<sup>−1</sup> &nbsp; iii 10<sup>−4</sup> &nbsp; iv 10<sup>−5</sup> &nbsp; v 10<sup>−3</sup><p class="tiny">The decimals here are worked out from the course\'s answer.</p>','a, D and ii; b, A and v; c, E and iv; d, C and i; e, B and iii'),
  Q('Exercise 3.1 · Question 2','Copy and complete'+subs([['a','3.2 × 10<sup>3</sup> = 3.2 × 1000'],['b','3.2 × 10<sup>2</sup> = 3.2 × 100'],['c','3.2 × 10<sup>1</sup>'],['d','3.2 × 10<sup>0</sup> = 3.2 × 1'],['e','3.2 × 10<sup>−1</sup> = 3.2 ÷ 10'],['f','3.2 × 10<sup>−2</sup> = 3.2 ÷ 100'],['g','3.2 × 10<sup>−3</sup>'],['h','3.2 × 10<sup>−4</sup>']]),subs([['a','3200'],['b','320'],['c','3.2 × 10 = 32'],['d','3.2'],['e','0.32'],['f','0.032'],['g','3.2 ÷ 1000 = 0.0032'],['h','3.2 ÷ 10 000 = 0.000 32']])),
  Q('Exercise 3.1 · Question 3','Arun says: "When you multiply 3.2 by 10 to a negative power, the answer is always smaller than 3.2."'+subs([['a','Is Arun correct? Use specialising to explain.'],['b','Complete: i × 10 to a negative power → always ……… than the start &nbsp; ii × 10 to the power zero → always ……… as the start &nbsp; iii × 10 to a positive power → always ……… than the start']]),subs([['a','Yes. Your own explanation.'],['b','i smaller &nbsp; ii the same &nbsp; iii greater']])),
  Q('Exercise 3.1 · Question 4','Work out'+subs([['a','13 × 10<sup>2</sup>'],['b','7.8 × 10<sup>3</sup>'],['c','24 × 10'],['d','8.55 × 10<sup>4</sup>'],['e','6.5 × 10<sup>1</sup>'],['f','0.08 × 10<sup>5</sup>'],['g','17 × 10<sup>0</sup>'],['h','8 × 10<sup>−1</sup>'],['i','8.5 × 10<sup>−2</sup>'],['j','4500 × 10<sup>−4</sup>'],['k','32 × 10<sup>−3</sup>'],['l','125 × 10<sup>−2</sup>']]),subs([['a','1300'],['b','7800'],['c','240'],['d','85 500'],['e','65'],['f','8000'],['g','17'],['h','0.8'],['i','0.085'],['j','0.45'],['k','0.032'],['l','1.25']])),
  Q('Exercise 3.1 · Question 5','Copy and complete'+subs([['a','320 ÷ 10<sup>3</sup> = 320 ÷ 1000'],['b','320 ÷ 10<sup>2</sup> = 320 ÷ 100'],['c','320 ÷ 10<sup>1</sup>'],['d','320 ÷ 10<sup>0</sup> = 320 ÷ 1']]),subs([['a','0.32'],['b','3.2'],['c','320 ÷ 10 = 32'],['d','320']])),
  Q('Exercise 3.1 · Question 6','Work out'+subs([['a','27 ÷ 10'],['b','450 ÷ 10<sup>3</sup>'],['c','36 ÷ 10<sup>2</sup>'],['d','170 ÷ 10<sup>4</sup>'],['e','0.8 ÷ 10<sup>1</sup>'],['f','2480 ÷ 10<sup>5</sup>'],['g','9 ÷ 10<sup>0</sup>'],['h','0.25 ÷ 10<sup>2</sup>']]),subs([['a','2.7'],['b','0.45'],['c','0.36'],['d','0.017'],['e','0.08'],['f','0.0248'],['g','9'],['h','0.0025']])),
  Q('Exercise 3.1 · Question 7 (Think like a mathematician)',`Cesar and Domonique work out 2.6 ÷ 10<sup>−2</sup>.${work([`Cesar: 10<sup>−2</sup> = ${F(1,'10<sup>2</sup>')} = ${F(1,100)}, so 2.6 ÷ ${F(1,100)} = 2.6 × ${F(100,1)} = 2.6 × 100 = 260`,`Domonique: 2.6 = ${F(26,10)} = 26 × 10<sup>−1</sup>, so 26 × 10<sup>−1</sup> ÷ 10<sup>−2</sup> = 26 × 10<sup>−1 − −2</sup> = 26 × 10<sup>1</sup> = 260`])}`+subs([['b','Use both methods to work out &nbsp;i 6.8 ÷ 10<sup>−3</sup> &nbsp; ii 0.07 ÷ 10<sup>−4</sup>'],['c','Whose method do you prefer? Explain why.'],['d','Can you think of a better method to divide a decimal by 10 to a negative power?']]),subs([['b','i 6800 &nbsp; ii 700'],['c','Your own answer.'],['d','Your own answer. For example: ÷ 10<sup>−x</sup> is the same as × 10<sup>x</sup>, so 2.6 ÷ 10<sup>−2</sup> = 2.6 × 10<sup>2</sup>.']])),
  Q('Exercise 3.1 · Question 8','Copy and complete'+subs([['a','3.2 ÷ 10<sup>3</sup> = 3.2 ÷ 1000'],['b','3.2 ÷ 10<sup>2</sup> = 3.2 ÷ 100'],['c','3.2 ÷ 10<sup>1</sup>'],['d','3.2 ÷ 10<sup>0</sup> = 3.2 ÷ 1'],['e','3.2 ÷ 10<sup>−1</sup> = 3.2 × 10'],['f','3.2 ÷ 10<sup>−2</sup> = 3.2 × 100'],['g','3.2 ÷ 10<sup>−3</sup>'],['h','3.2 ÷ 10<sup>−4</sup>']]),subs([['a','0.0032'],['b','0.032'],['c','3.2 ÷ 10 = 0.32'],['d','3.2'],['e','32'],['f','320'],['g','3.2 × 1000 = 3200'],['h','3.2 × 10 000 = 32 000']])),
  Q('Exercise 3.1 · Question 9','Zara says: "When you divide 3.2 by 10 to a negative power, the answer is always greater than 3.2."'+subs([['a','Is Zara correct? Use specialising to explain.'],['b','Complete: i ÷ 10 to a negative power → always ……… &nbsp; ii ÷ 10 to the power zero → always ……… &nbsp; iii ÷ 10 to a positive power → always ………']]),subs([['a','Yes. Your own explanation.'],['b','i greater &nbsp; ii the same &nbsp; iii smaller']])),
  Q('Exercise 3.1 · Question 10','Work out'+subs([['a','0.25 ÷ 10<sup>−1</sup>'],['b','4.76 ÷ 10<sup>−4</sup>'],['c','0.07 ÷ 10<sup>−3</sup>'],['d','0.085 ÷ 10<sup>−2</sup>']]),subs([['a','2.5'],['b','47 600'],['c','70'],['d','8.5']])),
  Q('Exercise 3.1 · Question 11','Secret code. Work out each calculation, then write its letter above the matching number in the code table.<br>Code box: 0.6 × 10<sup>2</sup> = S &nbsp; 0.06 ÷ 10<sup>−1</sup> = A &nbsp; 60 × 10<sup>−3</sup> = H &nbsp; 0.33 × 10<sup>0</sup> = Y &nbsp; 300 ÷ 10<sup>4</sup> = C &nbsp; 0.3 ÷ 10<sup>−3</sup> = T &nbsp; 60 × 10<sup>−1</sup> = L &nbsp; 600 ÷ 10<sup>0</sup> = R &nbsp; 33 ÷ 10<sup>1</sup> = O &nbsp; 300 × 10<sup>−3</sup> = N &nbsp; 3300 × 10<sup>−2</sup> = E &nbsp; 300 ÷ 10<sup>2</sup> = D<br>Code table (words separated by |): <span class="m" style="white-space:normal">3 3.3 | 0.3 3.3 300 | 300 33 6 6 | 0.6 0.3 0.33 3.3 0.3 33 | 300 0.06 33 | 60 33 0.03 600 33 300 !</span>','The course does not print the message. Work out every calculation in the code box, then decode it yourself.'),
  Q('Exercise 3.1 · Question 12 (Think like a mathematician)',subs([['a','Work out &nbsp;i 4 × 10<sup>2</sup> &nbsp; ii 4 × 10<sup>1</sup> &nbsp; iii 4 × 10<sup>0</sup> &nbsp; iv 4 × 10<sup>−1</sup> &nbsp; v 4 × 10<sup>−2</sup> &nbsp; vi 4 × 10<sup>−3</sup>'],['b','When you multiply by 10<sup>−4</sup>, is the answer larger or smaller than when you multiply by 10<sup>−3</sup>?'],['c','Complete: When you multiply a number by 10<sup>x</sup>, the smaller the power, the ……… the answer.'],['d','Work out &nbsp;i 12 ÷ 10<sup>2</sup> &nbsp; ii 12 ÷ 10<sup>1</sup> &nbsp; iii 12 ÷ 10<sup>0</sup> &nbsp; iv 12 ÷ 10<sup>−1</sup> &nbsp; v 12 ÷ 10<sup>−2</sup> &nbsp; vi 12 ÷ 10<sup>−3</sup>'],['e','When you divide by 10<sup>−4</sup>, is the answer larger or smaller than when you divide by 10<sup>−3</sup>?'],['f','Complete: When you divide a number by 10<sup>x</sup>, the smaller the power, the ……… the answer.']]),subs([['a','i 400 &nbsp; ii 40 &nbsp; iii 4 &nbsp; iv 0.4 &nbsp; v 0.04 &nbsp; vi 0.004'],['b','Smaller'],['c','smaller'],['d','i 0.12 &nbsp; ii 1.2 &nbsp; iii 12 &nbsp; iv 120 &nbsp; v 1200 &nbsp; vi 12 000'],['e','Larger'],['f','larger']])),
  Q('Exercise 3.1 · Question 13','Find the missing power in each calculation. All the calculations in each part give the answer shown.'+subs([['a','Answer 8: &nbsp;0.8 × 10<sup>□</sup> &nbsp; 8 ÷ 10<sup>□</sup> &nbsp; 80 × 10<sup>□</sup> &nbsp; 0.08 ÷ 10<sup>□</sup> &nbsp; 0.008 × 10<sup>□</sup> &nbsp; 800 ÷ 10<sup>□</sup>'],['b','Answer 0.32: &nbsp;32 ÷ 10<sup>□</sup> &nbsp; 0.32 × 10<sup>□</sup> &nbsp; 3.2 ÷ 10<sup>□</sup> &nbsp; 320 ÷ 10<sup>□</sup> &nbsp; 32 × 10<sup>□</sup> &nbsp; 3.2 × 10<sup>□</sup>']]),subs([['a','0.8 × 10<sup>1</sup>, 8 ÷ 10<sup>0</sup>, 80 × 10<sup>−1</sup>, 0.08 ÷ 10<sup>−2</sup>, 0.008 × 10<sup>3</sup>, 800 ÷ 10<sup>2</sup>'],['b','32 ÷ 10<sup>2</sup>, 0.32 × 10<sup>0</sup>, 3.2 ÷ 10<sup>1</sup>, 320 ÷ 10<sup>3</sup>, 32 × 10<sup>−2</sup>, 3.2 × 10<sup>−1</sup>']]))
 ],checklist:['I can multiply by 10 to a positive or negative power.','I can divide by 10 to a positive or negative power.','I can say whether the answer will be bigger or smaller.']},

{id:'3.2',title:'Multiplying and dividing decimals',src:'Section 3.2',
 goals:['estimate, multiply and divide decimals by integers and decimals'],
 hook:{q:'Is 0.08 × 0.2 bigger or smaller than 0.08?',a:'Smaller. Multiplying by a number between 0 and 1 makes things smaller: 0.08 × 0.2 = 0.016.'},
 big:'Use place value to turn a decimal calculation into an easier whole-number one, then put the decimal point back.',
 steps:[
 {t:'Multiplying decimals: count the decimal places',body:`<p>Do the calculation without the decimal points, then put back as many decimal places as there were altogether.</p>
  <div class="ex"><span class="kicker">Exercise 3.2, Question 2</span><p>0.08 × 0.2: first 8 × 2 = 16</p><p>8 × 0.2 = 1.6</p><p>0.08 × 0.2 = 0.016 &nbsp;(2 + 1 = 3 decimal places)</p></div>`,
  vis:'dpcount',check:C('Work out 0.4 × 0.007.',['0.028','0.0028','2.8','0.28'],1,'4 × 7 = 28. There are 1 + 3 = 4 decimal places, so 0.0028.')},
 {t:'Worked example 3.2',body:`<div class="ex"><span class="kicker">Worked example 3.2</span><p>a 12 × 0.6: 12 × 6 = 72, and 72 is 10 times too big, so 7.2</p><p>b 0.3 × 0.15: 3 × 15 = 45 → 0.3 × 15 = 4.5 → 0.3 × 0.15 = 0.045</p><p>c −16 ÷ 0.4 = ${F('−16 × 10','0.4 × 10')} = ${F('−160',4)} = −40</p><p>d 9.6 ÷ −0.12 = ${F('9.6 × 100','−0.12 × 100')} = ${F(960,'−12')} = −80</p><p>e ${F('36 × 0.5','0.2 × 4.5')}: top ½ × 36 = 18, bottom 2 × 4.5 = 9 so 0.2 × 4.5 = 0.9, then ${F(18,0.9)} = ${F(180,9)} = 2</p></div>
  <div class="plain"><span class="kicker">In plain words</span><p>Write a division as a fraction, then multiply the top and bottom by 10 or 100 to get rid of the decimal. This makes an equivalent calculation.</p></div>`,
  vis:'eqdiv',check:C('Work out −16 ÷ 0.4.',['−4','−40','40','−0.4'],1,'× 10 top and bottom: −160 ÷ 4 = −40.')},
 {t:'Negative decimals: same sign rules',body:`<p>The sign rules from Foundations still work with decimals:</p>
  <div class="ex"><span class="kicker">Exercise 3.2, Question 1</span><p>8 × −0.7 = −5.6 &nbsp; (different signs)</p><p>−0.4 × −15 = 6 &nbsp; (same signs)</p></div>`,
  vis:'signs',check:C('Work out −0.6 × 9.',['5.4','−5.4','−54','0.54'],1,'6 × 9 = 54, so 0.6 × 9 = 5.4. Different signs, so −5.4.')},
 {t:'Dividing by a decimal: make it a whole number',body:`<p>Multiply <b>both</b> numbers by the same power of 10 until you are dividing by a whole number. This is an <span class="kw">equivalent calculation</span>: the answer doesn't change.</p>
  <div class="ex"><span class="kicker">Exercise 3.2, Question 5</span><p>0.81 ÷ 0.09 = ${F('0.81 × 100','0.09 × 100')} = ${F(81,9)} = 9</p><p>6.4 ÷ 0.004 = ${F('6.4 × 1000','0.004 × 1000')} = ${F(6400,4)} = 1600</p></div>`,
  vis:'eqdiv',check:C('Work out 4 ÷ 0.2.',['0.8','2','20','8'],2,'× 10 both: 40 ÷ 2 = 20.')},
 {t:'Bigger or smaller?',body:`<ul><li>Multiply by a number between 0 and 1 → the answer is <b>smaller</b>.</li><li>Divide by a number between 0 and 1 → the answer is <b>bigger</b>.</li></ul>
  <div class="ex"><span class="kicker">Exercise 3.2, Question 8</span><p>5.729 × 0.62 &gt; 5.729 is <b>false</b>. 4.332 ÷ 0.95 &gt; 4.332 is <b>true</b>.</p></div>`,
  vis:'scaler',check:C('Is 12.664 × 1.002 smaller than 12.664?',['Yes','No'],1,'1.002 is more than 1, so the answer is a little bigger. The statement is false.')},
 {t:'Fractions with decimals top and bottom',body:`<p>Work out the top and the bottom separately, then divide.</p>
  <div class="ex"><span class="kicker">Exercise 3.2, Question 9 (Hassan's mistake)</span><p>${F('24 × 0.25','0.2 × 0.6')}: top = ¼ of 24 = 6</p><p>Bottom: 0.2 × 0.6 = 0.12 (Hassan wrote 1.2, which is wrong)</p><p>6 ÷ 0.12 = 600 ÷ 12 = 50</p></div>`,
  vis:'fraccalc',check:C('What is 0.2 × 0.6?',['1.2','0.12','0.012','12'],1,'2 × 6 = 12, and there are two decimal places: 0.12.')},
 {t:'Estimate first',body:`<p>Round each number to one significant figure to get a quick estimate, so you can tell if your answer is sensible.</p>
  <div class="ex"><span class="kicker">Exercise 3.2, Question 14</span><p>4.35 × 27.5 ≈ 4 × 30 = 120. Accurate answer: 119.625</p><p>11.78 ÷ 0.19 ≈ 10 ÷ 0.2 = 50. Accurate answer: 62</p></div>`,
  vis:'estimate',check:C('Estimate 4.35 × 27.5.',['12','120','1200','30'],1,'4.35 ≈ 4 and 27.5 ≈ 30, so about 4 × 30 = 120.')}
 ],
 mistakes:[['0.08 × 0.2 = 0.16','Count the decimal places: 2 + 1 = 3, so 0.016.'],['4 ÷ 0.2 = 0.8','Dividing by a number less than 1 makes it bigger: 20.'],['0.2 × 0.6 = 1.2','0.2 × 0.6 = 0.12.']],
 bq:[
  Q('Exercise 3.2 · Question 1','Work out mentally'+subs([['a','8 × 0.2'],['b','8 × −0.7'],['c','−0.6 × 9'],['d','−0.4 × −15'],['e','6 × 0.05'],['f','−22 × 0.03'],['g','0.12 × 30'],['h','0.11 × −4']]),subs([['a','1.6'],['b','−5.6'],['c','−5.4'],['d','6'],['e','0.3'],['f','−0.66'],['g','3.6'],['h','−0.44']])),
  Q('Exercise 3.2 · Question 2','Copy and complete'+subs([['a','0.08 × 0.2: &nbsp;8 × 2 = … &nbsp; 8 × 0.2 = … &nbsp; 0.08 × 0.2 = …'],['b','0.4 × 0.007: &nbsp;4 × 7 = … &nbsp; 4 × 0.007 = … &nbsp; 0.4 × 0.007 = …']]),subs([['a','16, 1.6, 0.016'],['b','28, 0.028, 0.0028']])),
  Q('Exercise 3.2 · Question 3','Sort these cards into groups that have the same answer.<br>A 3 × 0.05 &nbsp; B 30 × 0.05 &nbsp; C 0.3 × 0.05 &nbsp; D 0.005 × 3 &nbsp; E 500 × 0.03 &nbsp; F 5 × 0.03 &nbsp; G 0.3 × 5 &nbsp; H 0.3 × 0.5 &nbsp; I 0.003 × 5 &nbsp; J 0.005 × 30 &nbsp; K 0.03 × 0.5 &nbsp; L 0.5 × 3','C, D, I, K (0.015); A, F, H, J (0.15); B, G, L (1.5); E (15)'),
  Q('Exercise 3.2 · Question 4','Work out mentally'+subs([['a','4 ÷ 0.2'],['b','−25 ÷ 0.5'],['c','12 ÷ −0.4'],['d','−60 ÷ −0.1'],['e','2 ÷ 0.05'],['f','28 ÷ −0.07'],['g','−24 ÷ −0.12'],['h','−45 ÷ 0.15']]),subs([['a','20'],['b','−50'],['c','−30'],['d','600'],['e','40'],['f','−400'],['g','200'],['h','−300']])),
  Q('Exercise 3.2 · Question 5','Copy and complete'+subs([['a',`0.81 ÷ 0.09 = ${F('0.81 × 100','0.09 × 100')} = ${F(81,'□')} = □`],['b',`6.4 ÷ 0.004 = ${F('6.4 × 1000','0.004 × 1000')} = ${F('□','□')} = □`]]),subs([['a',`${F(81,9)} = 9`],['b',`${F(6400,4)} = 1600`]])),
  Q('Exercise 3.2 · Question 6','Which answer is correct, A, B, C or D?'+subs([['a','0.8 ÷ 0.02 = &nbsp;A 0.04 &nbsp; B 0.4 &nbsp; C 4 &nbsp; D 40'],['b','4.5 ÷ 0.5 = &nbsp;A 0.9 &nbsp; B 9 &nbsp; C 90 &nbsp; D 900'],['c','0.09 ÷ 0.003 = &nbsp;A 0.3 &nbsp; B 3 &nbsp; C 30 &nbsp; D 300'],['d','3.6 ÷ 0.006 = &nbsp;A 0.6 &nbsp; B 6 &nbsp; C 60 &nbsp; D 600']]),subs([['a','D'],['b','B'],['c','C'],['d','D']])),
  Q('Exercise 3.2 · Question 7 (Think like a mathematician)',subs([['a','Work out mentally 8 × 0.1, 8 × 0.3, 8 × 0.5, 8 × 0.7, 8 × 0.9, 8 × 1.1'],['b','i Multiplying by 0.8: larger or smaller than multiplying by 0.7? &nbsp; ii Multiplying by a decimal between 0 and 1: larger or smaller than the start?'],['c','Work out mentally 12 ÷ 0.2, 12 ÷ 0.4, 12 ÷ 0.6, 12 ÷ 0.8, 12 ÷ 1.0, 12 ÷ 1.2'],['d','i Dividing by 0.7: larger or smaller than dividing by 0.6? &nbsp; ii Dividing by a decimal between 0 and 1: larger or smaller than the start?']]),subs([['a','0.8, 2.4, 4, 5.6, 7.2, 8.8'],['b','i Larger &nbsp; ii Smaller'],['c','60, 30, 20, 15, 12, 10'],['d','i Smaller &nbsp; ii Larger']])),
  Q('Exercise 3.2 · Question 8','Write True or False. Don\'t work them out: use Question 7.'+subs([['a','5.729 × 0.62 &gt; 5.729'],['b','4.332 ÷ 0.95 &gt; 4.332'],['c','12.664 × 1.002 &lt; 12.664'],['d','45.19 ÷ 1.45 &lt; 45.19']]),subs([['a','False'],['b','True'],['c','False'],['d','True']])),
  Q('Exercise 3.2 · Question 9',`Hassan's homework: work out ${F('24 × 0.25','0.2 × 0.6')}. He writes: numerator = ¼ of 24 = 6, denominator = 0.2 × 0.6 = 1.2, and 6 ÷ 1.2 = 60 ÷ 12 = 5. Is Hassan correct? Explain and show your working.`,'He has made a mistake. The denominator is 0.12, not 1.2: he wrote it with only one decimal place. The answer is 50.'),
  Q('Exercise 3.2 · Question 10','Work out'+subs([['a',F('48 × 0.5','0.04 × 3')],['b',F('120 × 0.3','0.2 × 1.5')],['c',F('84 × 0.25','35 × 0.002')],['d',F('120 × 0.4 × 0.1','0.8 × 0.15')]]),subs([['a','200'],['b','120'],['c','300'],['d','40']])),
  Q('Exercise 3.2 · Question 11',`Match each question card with an answer card.<br>A −6 × −8 × 0.5 &nbsp; B 0.3 × −4 × 20 &nbsp; C −6 × −2 × −0.02 &nbsp; D ${F('12 × 0.04','−0.2')} &nbsp; E ${F('1.44','20 × 0.3')} &nbsp; F ${F('−320 × 0.6','−80')}<br>Answers: i 2.4 &nbsp; ii 0.024 &nbsp; iii 0.24 &nbsp; iv 24 &nbsp; v −24 &nbsp; vi −0.24 &nbsp; vii −2.4`+subs([['b','There is one answer card left over. Write a question card for it.']]),subs([['a','A and iv, B and v, C and vi, D and vii, E and iii, F and i'],['b','Your own answer that gives 0.024, for example 0.03 × 400 × 0.002']])),
  Q('Exercise 3.2 · Question 12 (Think like a mathematician)','Here is a calculation: 28 × 0.57 = 15.96. What other calculations can you deduce from it?','Your own answers. For example: 28 × 0.057 = 1.596, 2.8 × 0.57 = 1.596, 28 × 5.7 = 159.6, 2.8 × 5.7 = 15.96, 15.96 ÷ 0.57 = 28, 159.6 ÷ 0.57 = 280, 15.96 ÷ 28 = 0.57, 15.96 ÷ 280 = 0.057'),
  Q('Exercise 3.2 · Question 13',subs([['a','Work out 123 × 57.'],['b','Use part a to write the answers: &nbsp;i 12.3 × 57 &nbsp; ii 123 × 5.7 &nbsp; iii 12.3 × 5.7 &nbsp; iv 1.23 × 5.7 &nbsp; v 12.3 × 0.57 &nbsp; vi 0.123 × 0.57']]),subs([['a','7011'],['b','i 701.1 &nbsp; ii 701.1 &nbsp; iii 70.11 &nbsp; iv 7.011 &nbsp; v 7.011 &nbsp; vi 0.070 11']])),
  Q('Exercise 3.2 · Question 14',`Hugo works out 0.23 × 37.8. Estimate: round 0.23 to 0.2 and 37.8 to 40, so 0.2 × 40 = 8. Answer: 378 × 20 = 7560, 378 × 3 = 1134, 7560 + 1134 = 8694, so 0.23 × 37.8 = 8694 ÷ 1000 = 8.694, which is close to 8.`+subs([['a','Critique Hugo\'s methods.'],['b','Can you improve them?'],['c',`Estimate and work out: &nbsp;i 4.35 × 27.5 &nbsp; ii 11.78 ÷ 0.19 &nbsp; iii ${F('64 × 3.6','0.012')}`]]),subs([['a','Your own answer.'],['b','Your own answer.'],['c',`i estimate 4 × 30 = 120, accurate 119.625 &nbsp; ii estimate 10 ÷ 0.2 = 50, accurate 62 &nbsp; iii estimate ${F('60 × 4','0.01')} = 24 000, accurate 19 200`]])),
  Q('Exercise 3.2 · Question 15','A rectangle has a width of 0.38 m and an area of 0.171 m<sup>2</sup>.'+subs([['a','Estimate the length of the rectangle.'],['b','Work out the length.'],['c','Compare parts a and b. Do you think part b is correct?']]),subs([['a','0.2 ÷ 0.4 = 0.5 m'],['b','0.45 m'],['c','Your own answer.']]))
 ],checklist:['I can multiply decimals by counting decimal places.','I can divide by a decimal using an equivalent calculation.','I can estimate to check my answers.']},

{id:'3.3',title:'Compound percentages',src:'Section 3.3',
 goals:['use and understand compound percentages'],
 hook:{q:'A $800 coin goes up 10%, then down 10%. Is it back to $800?',a:'No, it is worth $792. The 10% decrease is taken from the bigger amount, $880, so it takes away more than the increase added. Sofia was right.'},
 big:'Turn each percentage change into a multiplier, then multiply by them one after the other.',
 steps:[
 {t:'Every percentage change has a multiplier',body:`<ul><li>Increase: add the percentage to 100%. +20% → 120% → <b>× 1.2</b></li><li>Decrease: take it away from 100%. −20% → 80% → <b>× 0.8</b></li></ul>
  <div class="ex"><span class="kicker">From the book</span><p>$300 increased by 20%: 300 × 1.2 = $360</p><p>$300 decreased by 20%: 300 × 0.8 = $240</p></div>`,
  vis:'mult',check:C('What is the multiplier for a 15% decrease?',['1.15','0.15','0.85','0.75'],2,'100% − 15% = 85% = 0.85.')},
 {t:'Compound change: one after another',body:`<p>A <span class="kw">compound percentage</span> change is one change followed by another. Use the new amount for the second change.</p>
  <div class="ex"><span class="kicker">Exercise 3.3, Question 1</span><p>$200 increased by 10%, then by 15%:</p><p>200 × 1.1 = 220, then 220 × 1.15 = $253</p></div>`,
  vis:'compound',check:C('$200 decreased by 10%, then by 15%. What is the final amount?',['$150','$153','$170','$180'],1,'200 × 0.9 = 180, then 180 × 0.85 = 153.')},
 {t:'Worked example 3.3: a car loses value',body:`<div class="ex"><span class="kicker">Worked example 3.3</span><p>A new car is worth $12 000. It loses 20% in the first year and 15% in the second year.</p><p>Year 1: 100% − 20% = 80% = 0.8 → 12 000 × 0.8 = $9600</p><p>Year 2: 100% − 15% = 85% = 0.85 → 9600 × 0.85 = $8160</p></div>`,
  vis:'compound',check:C('In Worked example 3.3, which amount is the 15% taken from?',['$12 000','$9600','$8160'],1,'The second decrease is taken from the value at the end of the first year, $9600.')},
 {t:'Up then down is not the same',body:`<p>The second percentage is taken from a different amount, so the changes don't cancel out.</p>
  <div class="ex"><span class="kicker">Exercise 3.3, Question 2</span><p>$800 + 10% = $880, then $880 − 10% = $792</p><p>The order doesn't matter: $800 − 10% = $720, then + 10% = $792 too.</p></div>`,
  vis:'compound2',check:C('60 increased by 20%, then decreased by 20%. What do you get?',['60','57.6','62.4','48'],1,'60 × 1.2 = 72, then 72 × 0.8 = 57.6.')},
 {t:'Combine the multipliers',body:`<p>You can multiply the multipliers together first (Mari's method):</p>
  <div class="ex"><span class="kicker">Exercise 3.3, Question 4</span><p>Anil: 50 × 1.2 = 60, then 60 × 1.1 = 66</p><p>Raj: 50 × 1.2 × 1.1 = 66</p><p>Mari: 1.2 × 1.1 = 1.32, then 50 × 1.32 = 66</p></div>`,
  vis:'combine',check:C('A ticket goes up 7%, then 5%. What is the combined multiplier?',['1.12','1.1235','0.1235','1.035'],1,'1.07 × 1.05 = 1.1235. This is Exercise 3.3, Question 6.')},
 {t:'The same change every year',body:`<p>If the same percentage is added every year, use a power.</p>
  <div class="ex"><span class="kicker">Exercise 3.3, Question 10</span><p>$5000 earning 4% a year: after 2 years 5000 × 1.04 × 1.04 = 5000 × 1.04<sup>2</sup></p><p>After n years: 5000 × 1.04<sup>n</sup></p></div>
  <div class="ex"><span class="kicker">Exercise 3.3, Question 11</span><p>A town of 10 000 shrinking by 10% a year: after n years 10 000 × 0.9<sup>n</sup></p></div>`,
  vis:'growth',check:C('What does 10 000 × 0.9<sup>5</sup> represent?',['The population after 5 years','5 people leaving','A 5% decrease'],0,'Each year is × 0.9, so the power 5 means 5 years.')}
 ],
 mistakes:[['+10% then −10% gets you back to the start','The second change is taken from a different amount. $800 → $880 → $792.'],['+20% then +10% is +30%','Combine the multipliers: 1.2 × 1.1 = 1.32, which is +32%.'],['A 4% increase each year is 5000 × 1.04 × n','Use a power: 5000 × 1.04ⁿ.']],
 bq:[
  Q('Exercise 3.3 · Question 1','Copy and complete the workings.'+subs([['a','$200 increased by 10%, then increased by 15%: 200 × 1.1 = 220 → 220 × 1.15 = $…'],['b','$200 decreased by 10%, then decreased by 15%: 200 × 0.9 = … → … × … = $…'],['c','$200 increased by 20%, then decreased by 5%: 200 × … = … → … × … = $…']]),subs([['a','$253'],['b','200 × 0.9 = $180, 180 × 0.85 = $153'],['c','200 × 1.2 = $240, 240 × 0.95 = $228']])),
  Q('Exercise 3.3 · Question 2 (Think like a mathematician)','A gold coin is worth $800. Its value goes up 10%, then down 10%. Marcus: "I think the value will still be $800." Sofia: "I think it will be less than $800."'+subs([['a','Who do you think is correct?'],['b','Work out who is correct. Explain the other person\'s mistake.'],['c','If it goes down 10% first, then up 10%, will it be more or less than $800? Check by working it out.']]),subs([['a','Your own choice, with a reason.'],['b','Sofia is correct. 10% of $800 is $80, so it goes up to $880. 10% of $880 is $88, so it goes down to $792.'],['c','Less than $800: $800 − $80 = $720, then $720 + $72 = $792.']])),
  Q('Exercise 3.3 · Question 3',subs([['a','Work out: &nbsp;i 60 increased by 20%, then decreased by 20% &nbsp; ii 60 decreased by 20%, then increased by 20%'],['b','Which sign, &lt;, &gt; or =, goes between i and ii?'],['c','Without calculating, which sign goes in each? &nbsp;i 72 −15% then +15% □ 72 +15% then −15% &nbsp; ii 140 +8% then −8% □ 140 −8% then +8%']]),subs([['a','i 57.6 &nbsp; ii 57.6'],['b','='],['c','i = &nbsp; ii =']])),
  Q('Exercise 3.3 · Question 4 (Think like a mathematician)','Anil, Raj and Mari work out 50 increased by 20%, then by 10%. Anil: 50 × 1.2 = 60, then 60 × 1.1 = 66. Raj: 50 × 1.2 × 1.1 = 66. Mari: multiplier 1.2 × 1.1 = 1.32, then 50 × 1.32 = 66. Discuss the differences, and whose method is easiest with and without a calculator.','Answers will vary.'),
  Q('Exercise 3.3 · Question 5','Use a calculator.'+subs([['a','Use Raj\'s method: &nbsp;i 120 +25% then +30% &nbsp; ii 40 +15% then +40%'],['b','Use Mari\'s method: &nbsp;i 400 +50% then +5% &nbsp; ii 90 +12% then +8%']]),subs([['a','i 195 &nbsp; ii 64.4'],['b','i 630 &nbsp; ii 108.864']])),
  Q('Exercise 3.3 · Question 6','In 2018 GoRail increased the cost of a ticket by 7%. In 2019 it increased it by 5%.'+subs([['a','Work out the multiplier for the compound increase.'],['b','In 2017 Mari bought a ticket for $60. How much will it cost in 2019?']]),subs([['a','1.1235'],['b','$67.41']])),
  Q('Exercise 3.3 · Question 7',subs([['a','Use Raj\'s method: &nbsp;i 100 −10% then −20% &nbsp; ii 80 −25% then −12%'],['b','Use Mari\'s method: &nbsp;i 600 −50% then −5% &nbsp; ii 76 −30% then −9%']]),subs([['a','i 72 &nbsp; ii 52.8'],['b','i 285 &nbsp; ii 48.412']])),
  Q('Exercise 3.3 · Question 8','A motorbike loses 18% of its value in the first year and 12% in the second year.'+subs([['a','Work out the multiplier for the compound decrease.'],['b','Mari pays $6400. What is it worth after two years?']]),subs([['a','0.7216'],['b','$4618.24']])),
  Q('Exercise 3.3 · Question 9','Match each multiplier to a percentage change.<br>A 20% increase then 10% decrease &nbsp; B 18% increase then 30% decrease &nbsp; C 12% decrease then 20% increase &nbsp; D 40% decrease then 35% increase &nbsp; E 15% increase then 32% decrease &nbsp; F 5% decrease then 8% increase<br>Multipliers: i 1.056 &nbsp; ii 0.782 &nbsp; iii 1.08 &nbsp; iv 0.826 &nbsp; v 1.026'+subs([['b','Work out the multiplier for the card left over.']]),subs([['a','A and iii, B and iv, C and i, E and ii, F and v'],['b','D and 0.81']])),
  Q('Exercise 3.3 · Question 10','An investor puts $5000 in an account that adds 4% a year. Year 1: 5000 × 1.04 = $5200.00. Year 2: 5000 × 1.04 × 1.04 = $5408.00. Year 3: $5624.32. Year 4: $5849.29. Year 5: $6083.26. Zara says you could write 5000 × 1.04<sup>2</sup> instead of 5000 × 1.04 × 1.04.'+subs([['a','Is Zara correct?'],['b','What could the investor write for year 3?'],['c','For year 4?'],['d','5000 × 1.04<sup>8</sup>: how many years?'],['e','Write calculations for &nbsp;i 12 years &nbsp; ii 20 years &nbsp; iii n years'],['f','After how many years will they have more than $9000?']]),subs([['a','Yes: 1.04 × 1.04 = 1.04<sup>2</sup>'],['b','5000 × 1.04<sup>3</sup>'],['c','5000 × 1.04<sup>4</sup>'],['d','8 years: the power is the number of years'],['e','i 5000 × 1.04<sup>12</sup> &nbsp; ii 5000 × 1.04<sup>20</sup> &nbsp; iii 5000 × 1.04<sup>n</sup>'],['f','15 years']])),
  Q('Exercise 3.3 · Question 11','A town has 10 000 people. The population is predicted to fall by 10% a year.'+subs([['a','Write a calculation for the population after &nbsp;i 1 year &nbsp; ii 2 years &nbsp; iii 3 years'],['b','What does 10 000 × 0.9<sup>5</sup> represent?'],['c','What does 10 000 × 0.9<sup>10</sup> represent?'],['d','After how many years does it first fall below 6000?'],['e','Write a calculation for n years.']]),subs([['a','i 10 000 × 0.9 &nbsp; ii 10 000 × 0.9<sup>2</sup> &nbsp; iii 10 000 × 0.9<sup>3</sup>'],['b','The population after 5 years'],['c','The population after 10 years'],['d','Five years: 10 000 × 0.9<sup>4</sup> = 6561 and 10 000 × 0.9<sup>5</sup> = 5904.9'],['e','10 000 × 0.9<sup>n</sup>']]))
 ],checklist:['I can write a percentage change as a multiplier.','I can work out a compound percentage change.','I can use a power for the same change repeated many times.']},

{id:'3.4',title:'Understanding upper and lower bounds',src:'Section 3.4',
 goals:['work out upper and lower bounds'],
 hook:{q:'A stadium held 104 000 fans, to the nearest 1000. What is the smallest number it could really have been?',a:'103 500. That is the lower bound. The greatest whole number of fans that rounds to 104 000 is 104 499, the upper bound.'},
 big:'A rounded number could have been anything from half a step below to half a step above it.',
 steps:[
 {t:'Rounding: a quick reminder',refresh:true,body:`<p>To round to the nearest 10, look at the units digit: 5 or more rounds up, 4 or less rounds down.</p>
  <div class="ex"><p>34 → 30 &nbsp; 35 → 40 &nbsp; 25 → 30</p></div>
  <p>So the whole numbers that round to 30 are 25, 26, … , 34.</p>`,
  vis:'roundline',check:C('Which number does NOT round to 30 to the nearest 10?',['25','29','34','35'],3,'35 rounds up to 40.')},
 {t:'Lower and upper bounds',body:`<p>The <span class="kw">lower bound</span> is the smallest value that rounds to the number. The <span class="kw">upper bound</span> is the largest.</p>
  <div class="ex"><span class="kicker">Exercise 3.4, Question 1</span><p>Whole numbers rounded to the nearest 10 that give 90: 85, 86, … , 94</p><p>Lower bound 85, upper bound 94</p></div>`,
  vis:'bounds',check:C('Whole numbers round to 270 (nearest 10). What is the lower bound?',['260','265','269','275'],1,'265 is the smallest whole number that rounds to 270.')},
 {t:'Worked example 3.4',body:`<div class="ex"><span class="kicker">Worked example 3.4</span><p>A whole number is rounded to the nearest 10. The answer is 80.</p><p>It could be 75, 76, 77, 78, 79, 80, 81, 82, 83 or 84.</p><p>Lower bound 75: the smallest whole number that rounds up to 80.</p><p>Upper bound 84: the largest whole number that rounds down to 80.</p></div>`,
  vis:'bounds',check:C('A whole number rounds to 80 (nearest 10). Which number is NOT possible?',['75','79','84','85'],3,'85 rounds up to 90.')},
 {t:'Decimals: write the range as an inequality',body:`<p>When the number can be a decimal, there is no single "largest" value below the next step: 8.49, 8.499, 8.4999 all round to 8. So we write the range as an inequality:</p>
  <div class="bigm">7.5 ⩽ x &lt; 8.5</div>
  <p>7.5 is included (closed circle). 8.5 is not, because 8.5 rounds up to 9 (open circle).</p>`,
  vis:'bounds2',check:C('A decimal rounds to 12 (nearest whole number). Which inequality is right?',['11.5 ⩽ x < 12.5','11.5 < x ⩽ 12.5','11 ⩽ x < 13','11.5 ⩽ x ⩽ 12.4'],0,'Half a step below is 11.5 (included). Half a step above is 12.5 (not included).')},
 {t:'The rule: half the accuracy either side',body:`<p>Go <b>half of the rounding step</b> below and above:</p>
  <ul><li>nearest whole number → ± 0.5</li><li>nearest 10 → ± 5</li><li>nearest 100 → ± 50</li></ul>
  <div class="ex"><span class="kicker">Exercise 3.4, Question 8</span><p>Rounded to the nearest 100 gives 4700: 4650 ⩽ x &lt; 4750</p></div>`,
  vis:'bounds2',check:C('A number rounds to 6300 (nearest 10). What is the range?',['6250 ⩽ x < 6350','6295 ⩽ x < 6305','6299.5 ⩽ x < 6300.5','6200 ⩽ x < 6400'],1,'Nearest 10 means ± 5: 6295 ⩽ x < 6305.')},
 {t:'Bounds in real life',body:`<div class="ex"><span class="kicker">Exercise 3.4, Question 10</span><p>A pond's circumference is 1560 cm, to the nearest 10 cm.</p><p>Lower bound 1555 cm, upper bound 1565 cm: 1555 ⩽ x &lt; 1565</p></div>
  <div class="ex"><span class="kicker">Exercise 3.4, Question 11</span><p>A mean height of 172 cm, to the nearest cm: 171.5 ⩽ x &lt; 172.5</p></div>`,
  check:C('A pitch is 7200 m², to the nearest 100 m². What is the lower bound?',['7100 m²','7150 m²','7195 m²','7250 m²'],1,'Half of 100 is 50, so 7200 − 50 = 7150. This is Check your progress, Question 5.')}
 ],
 mistakes:[['Rounded to 8, the upper bound is 8.4','8.45 also rounds to 8. Write 7.5 ⩽ x < 8.5.'],['Rounded to the nearest 100, the bounds are ± 100','Use half the step: ± 50.']],
 bq:[
  Q('Exercise 3.4 · Question 1','These whole numbers have been rounded to the nearest 10. For each, write i the numbers that round to it, ii the lower bound, iii the upper bound.'+subs([['a','30'],['b','90'],['c','270'],['d','850']]),subs([['a','i 25 to 34 &nbsp; ii 25 &nbsp; iii 34'],['b','i 85 to 94 &nbsp; ii 85 &nbsp; iii 94'],['c','i 265 to 274 &nbsp; ii 265 &nbsp; iii 274'],['d','i 845 to 854 &nbsp; ii 845 &nbsp; iii 854']])),
  Q('Exercise 3.4 · Question 2','A number with one decimal place rounds to 12 (nearest whole number).'+subs([['a','List the one-decimal-place numbers that round to 12, starting 11.5, 11.6, 11.7, …'],['b','The lower bound is …'],['c','The upper bound is …']]),subs([['a','11.5, 11.6, 11.7, 11.8, 11.9, 12.0, 12.1, 12.2, 12.3, 12.4'],['b','11.5'],['c','12.4']])),
  Q('Exercise 3.4 · Question 3','Aashi\'s homework: "Increase $42 by ■%. Round your answer to the nearest whole number." Solution: 42 × ■ = ■ = $55. The number she rounded has one decimal place.'+subs([['a','Write &nbsp;i the one-decimal-place numbers that round to 55 &nbsp; ii the lower bound &nbsp; iii the upper bound'],['b','The question is "Increase $42 by 30%". What numbers are covered?']]),subs([['a','i 54.5 to 55.4 &nbsp; ii 54.5 &nbsp; iii 55.4'],['b','42 × 1.3 = 54.6 = $55']])),
  Q('Exercise 3.4 · Question 4 (Think like a mathematician)','A decimal number rounds to 8 (nearest whole number). Arun: "I think the lower bound is 7.5 and the upper bound is 8.4." Zara: "I agree with the lower bound, but disagree with the upper bound."'+subs([['a','Do you agree with the lower bound of 7.5?'],['b','What do you think the upper bound is?']]),'Answers will vary. (The next questions show how to write the range: 7.5 ⩽ x &lt; 8.5.)'),
  Q('Exercise 3.4 · Question 5 (Think like a mathematician)','Sofia: "I would write the range of values that round to 8 as 7.5 ⩽ x ⩽ 8.49999…" Marcus: "I would write it as 7.5 ⩽ x &lt; 8.5."'+subs([['a','Whose inequality do you prefer? Explain why.'],['b','Can you think of another way?']]),'Answers will vary. Question 6 uses Marcus\'s way, for example 3.5 ⩽ x &lt; 4.5.'),
  Q('Exercise 3.4 · Question 6','A decimal number is rounded to the nearest whole number. Write an inequality for the possible values when the answer is'+subs([['a','4'],['b','12'],['c','356'],['d','670']]),subs([['a','3.5 ⩽ x &lt; 4.5'],['b','11.5 ⩽ x &lt; 12.5'],['c','355.5 ⩽ x &lt; 356.5'],['d','669.5 ⩽ x &lt; 670.5']])),
  Q('Exercise 3.4 · Question 7','A decimal number is rounded to the nearest ten. Complete the inequality when the answer is'+subs([['a','20: 15 ⩽ x &lt; …'],['b','340: … ⩽ x &lt; 345'],['c','4750'],['d','6300']]),subs([['a','15 ⩽ x &lt; 25'],['b','335 ⩽ x &lt; 345'],['c','4745 ⩽ x &lt; 4755'],['d','6295 ⩽ x &lt; 6305']])),
  Q('Exercise 3.4 · Question 8','A decimal number is rounded to the nearest hundred. Complete the inequality when the answer is'+subs([['a','300: 250 ⩽ x &lt; …'],['b','1900: … ⩽ x &lt; 1950'],['c','4700'],['d','8000']]),subs([['a','250 ⩽ x &lt; 350'],['b','1850 ⩽ x &lt; 1950'],['c','4650 ⩽ x &lt; 4750'],['d','7950 ⩽ x &lt; 8050']])),
  Q('Exercise 3.4 · Question 9 (Think like a mathematician)',subs([['a','Complete: rounding to the nearest i whole number, ii ten, iii hundred, the bounds are … below and above the rounded number.'],['b','Describe a general rule for the bounds of a rounded number.']]),subs([['a','i 0.5 &nbsp; ii 5 &nbsp; iii 50'],['b','The bounds are always half of the degree of accuracy below and above.']])),
  Q('Exercise 3.4 · Question 10','Vihaan works out the circumference of a pond to be 1560 cm, to the nearest 10 cm.'+subs([['a','Write i the lower bound, ii the upper bound.'],['b','Write an inequality for the circumference.']]),subs([['a','i 1555 cm &nbsp; ii 1565 cm'],['b','1555 cm ⩽ x &lt; 1565 cm']])),
  Q('Exercise 3.4 · Question 11','Saarya works out the mean height of a netball team to be 172 cm, to the nearest centimetre.'+subs([['a','Write i the lower bound, ii the upper bound.'],['b','Write an inequality for the mean height.']]),subs([['a','i 171.5 cm &nbsp; ii 172.5 cm'],['b','171.5 cm ⩽ x &lt; 172.5 cm']])),
  Q('Exercise 3.4 · Question 12','Match each range card with a degree of accuracy and a rounded number.<br>Ranges: A 1550 ⩽ x &lt; 1650 &nbsp; B 550 ⩽ x &lt; 650 &nbsp; C 55 ⩽ x &lt; 65 &nbsp; D 15.5 ⩽ x &lt; 16.5 &nbsp; E 155 ⩽ x &lt; 165 &nbsp; F 164.5 ⩽ x &lt; 165.5<br>Accuracy: i nearest 100 &nbsp; ii nearest 10 &nbsp; iii nearest 1<br>Rounded numbers: a 16 &nbsp; b 60 &nbsp; c 160 &nbsp; d 165 &nbsp; e 1600 &nbsp; f 600','A, i and e; B, i and f; C, ii and b; D, iii and a; E, ii and c; F, iii and d')
 ],checklist:['I can find the lower and upper bounds of a rounded number.','I can write the range as an inequality.']}
];

const KEYWORDS3=[
 {id:'k31',topic:'3.2',t:'equivalent calculation',d:'A different calculation with the same answer, like 0.81 ÷ 0.09 = 81 ÷ 9.'},
 {id:'k32',topic:'3.3',t:'compound percentage',d:'One percentage change followed by another.'},
 {id:'k33',topic:'3.3',t:'multiplier',d:'The number you multiply by for a percentage change: +20% is × 1.2, −20% is × 0.8.'},
 {id:'k34',topic:'3.4',t:'lower bound',d:'The smallest value that rounds to a given number.'},
 {id:'k35',topic:'3.4',t:'upper bound',d:'The largest value that rounds to a given number. For decimals it is the value the range goes up to but does not include.'}
];
const CYP3=[
 {p:'1',q:'Work out'+subs([['a','7.45 × 10<sup>4</sup>'],['b','12 × 10<sup>0</sup>'],['c','46 × 10<sup>−3</sup>'],['d','5.9 × 10<sup>1</sup>'],['e','7280 ÷ 10<sup>5</sup>'],['f','0.5 ÷ 10<sup>−1</sup>'],['g','0.037 ÷ 10<sup>−3</sup>'],['h','18 ÷ 10<sup>0</sup>']]),a:subs([['a','74 500'],['b','12'],['c','0.046'],['d','59'],['e','0.0728'],['f','5'],['g','37'],['h','18']])},
 {p:'2',q:'Work out'+subs([['a','8 × −0.2'],['b','0.12 × 30'],['c','−0.4 × 0.007'],['d','−60 ÷ −0.1'],['e','6 ÷ 0.02'],['f','0.81 ÷ 0.09'],['g','−3 × −5 × 0.5'],['h',F('1.32','30 × 0.4')]]),a:subs([['a','−1.6'],['b','3.6'],['c','−0.0028'],['d','600'],['e','300'],['f','9'],['g','7.5'],['h','0.11']])},
 {p:'3',q:'Use your calculator to work out the final value after $240 is increased by 30%, then decreased by 15%.',a:'$265.20'},
 {p:'4',q:'A painting is worth $20 000. Its value is predicted to rise by 8% a year.'+subs([['a','Write a calculation for its value after i 1 year, ii 2 years, iii 3 years.'],['b','What does $20 000 × 1.08<sup>5</sup> represent?'],['c','What does $20 000 × 1.08<sup>20</sup> represent?'],['d','After how many years does it first go above $30 000?'],['e','Write a calculation for n years.']]),a:subs([['a','i 20 000 × 1.08 &nbsp; ii 20 000 × 1.08<sup>2</sup> &nbsp; iii 20 000 × 1.08<sup>3</sup>'],['b','Its value after 5 years'],['c','Its value after 20 years'],['d','6 years: 20 000 × 1.08<sup>5</sup> = 29 386.56… and 20 000 × 1.08<sup>6</sup> = 31 737.49…'],['e','20 000 × 1.08<sup>n</sup>']])},
 {p:'5',q:'Alexi works out the area of a soccer pitch to be 7200 m<sup>2</sup>, to the nearest 100 m<sup>2</sup>.'+subs([['a','Write i the lower bound, ii the upper bound.'],['b','Write the range of values the area could have.']]),a:subs([['a','i 7150 m<sup>2</sup> &nbsp; ii 7250 m<sup>2</sup>'],['b','7150 m<sup>2</sup> ⩽ x &lt; 7250 m<sup>2</sup>']])}
];
const QUIZ3=[
 C('Work out 3.2 × 10<sup>3</sup>.',['32','320','3200','0.0032'],2,'× 1000.'),
 C('Work out 3.2 × 10<sup>−1</sup>.',['32','0.32','−32','0.032'],1,'× 10⁻¹ is ÷ 10.'),
 C('Work out 320 ÷ 10<sup>2</sup>.',['3.2','32','0.32','32 000'],0,'÷ 100.'),
 C('Work out 3.2 ÷ 10<sup>−2</sup>.',['0.032','320','32','−320'],1,'÷ 10⁻² is × 100.'),
 C('Work out 0.08 × 0.2.',['0.16','0.016','1.6','0.0016'],1,'8 × 2 = 16, three decimal places.'),
 C('Work out −25 ÷ 0.5.',['−50','50','−12.5','12.5'],0,'25 ÷ 0.5 = 50, different signs.'),
 C('Work out 0.09 ÷ 0.003.',['3','30','0.3','300'],1,'× 1000 both: 90 ÷ 3 = 30.'),
 C('Is 4.332 ÷ 0.95 bigger than 4.332?',['Yes','No'],0,'Dividing by a number less than 1 makes it bigger.'),
 C('What is the multiplier for a 20% decrease?',['0.2','1.2','0.8','0.02'],2,'100% − 20% = 80%.'),
 C('$200 increased by 20%, then decreased by 5%. Final value?',['$230','$228','$240','$190'],1,'200 × 1.2 = 240, × 0.95 = 228.'),
 C('Combined multiplier for +20% then +10%?',['1.3','1.32','0.32','1.02'],1,'1.2 × 1.1 = 1.32.'),
 C('5000 × 1.04<sup>8</sup> means the money after how many years?',['4','8','5000','1.04'],1,'The power is the number of years.'),
 C('Whole numbers rounded to the nearest 10 give 850. Upper bound?',['855','854','860','849'],1,'845 to 854 round to 850.'),
 C('A decimal rounds to 356 (nearest whole number). Range?',['355 ⩽ x < 357','355.5 ⩽ x < 356.5','355.5 < x ⩽ 356.5','356 ⩽ x < 357'],1,'± 0.5, lower bound included.'),
 C('Rounded to the nearest 100, a number is 8000. Lower bound?',['7900','7950','7995','7999'],1,'Half of 100 is 50.')
];
CHAPTERS_DATA[3]={title:'Decimals, percentages and rounding',topics:TOPICS3,kw:KEYWORDS3,cyp:CYP3,quiz:QUIZ3,cypNote:'The online course does not show marks for these questions.'};

/* =================== CHAPTER 4 CONTENT (Equations and inequalities) =================== */
const TOPICS4=[
{id:'4.0',title:'Warm-up: Getting started',src:'Chapter 4 Introduction',
 goals:['remember how to solve a simple equation','remember what the inequality signs mean'],
 hook:{q:'The Rhind Papyrus was written in Egypt in 1650 BCE. It lists 84 practical problems and their solutions. Did the Ancient Egyptians use letters like x to solve them?',a:'No. Algebra was not known in Egypt then, so they wrote problems and solutions in words. In this chapter you use algebra, which makes them much easier to solve.'},
 big:'An equation is a balance. Do the same thing to both sides and it stays balanced.',
 steps:[
 {t:'Solve by undoing',refresh:true,body:`<p>Undo the operations in reverse order. Whatever you do to one side, do to the other.</p>
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>3x + 7 = 22</p><p>3x = 15 &nbsp;(take 7 from both sides)</p><p>x = 5 &nbsp;(divide both sides by 3)</p></div>`,
  vis:'balance',check:C('Solve 2x − 8 = 10.',['x = 1','x = 9','x = 18','x = 4'],1,'Add 8: 2x = 18. Divide by 2: x = 9.')},
 {t:'Letters on both sides',refresh:true,body:`<p>First get all the letters on one side.</p>
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>2y + 2 = y + 27</p><p>y + 2 = 27 &nbsp;(take y from both sides)</p><p>y = 25</p></div>`,
  vis:'balance2',check:C('Solve y ÷ 5 + 3 = 8.',['y = 1','y = 25','y = 55','y = 5'],1,'Take 3: y ÷ 5 = 5. Multiply by 5: y = 25.')},
 {t:'Inequality signs',refresh:true,body:`<div class="scrollx"><table class="dt"><tr><th>&lt;</th><td>less than</td></tr><tr><th>⩽</th><td>less than or equal to</td></tr><tr><th>&gt;</th><td>greater than</td></tr><tr><th>⩾</th><td>greater than or equal to</td></tr></table></div>
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>4 &lt; y ⩽ 7 with y a whole number: y can be 5, 6 or 7.</p><p>4 is not allowed (&lt;), but 7 is (⩽).</p></div>`,
  vis:'ineqline4',check:C('For 4 < y ⩽ 7, what is the smallest whole number y can be?',['4','5','6','7'],1,'y must be more than 4, so the smallest whole number is 5.')}
 ],
 mistakes:[['3x + 7 = 22, so 3x = 29','Undo + 7 by taking 7 away: 3x = 15.'],['4 < y means y can be 4','< means strictly less than, so 4 is not included.']],
 bq:[
  Q('Getting started · Question 1','Solve'+subs([['a','3x + 7 = 22'],['b','2x − 8 = 10'],['c',F('y',5)+' + 3 = 8'],['d','2y + 2 = y + 27']]),subs([['a','x = 5'],['b','x = 9'],['c','y = 25'],['d','y = 25']])),
  Q('Getting started · Question 2','y is an integer and 4 &lt; y ⩽ 7.'+subs([['a','What is the smallest value y can be?'],['b','What is the largest value y can be?'],['c','Write all the values y can be.']]),subs([['a','5'],['b','7'],['c','5, 6, 7']])),
  Q('Getting started · Question 3','Copy and complete these equivalent inequalities.'+subs([['a','x &gt; 5 is equivalent to 2x &gt; …'],['b','x &lt; 9 is equivalent to … x &lt; 36'],['c','y ⩾ 8 is equivalent to y + 5 ⩾ …'],['d','y ⩽ −6 is equivalent to y − 5 ⩽ …']]),subs([['a','2x &gt; 10'],['b','4x &lt; 36'],['c','y + 5 ⩾ 13'],['d','y − 5 ⩽ −11']]))
 ],checklist:[]},

{id:'4.1',title:'Constructing and solving equations',src:'Section 4.1',
 goals:['construct and solve equations, including ones with fractions and brackets'],
 hook:{q:'In 10 years\' time, Adeline will be twice as old as she was 6 years ago. How can an equation tell you her age?',a:'Call her age A. In 10 years she is A + 10. Six years ago she was A − 6. The book says A + 10 = 2(A − 6), which gives A = 22.'},
 big:'Turn the words into an equation, then solve it step by step, and check the answer in the original.',
 steps:[
 {t:'Expand brackets first',body:`<p>Multiply everything inside the bracket by the number outside.</p>
  <div class="ex"><span class="kicker">Exercise 4.1, Question 1</span><p>5(3 − 2x) = 9</p><p>15 − 10x = 9</p><p>−10x = −6</p><p>x = ${F(6,10)} = ${F(3,5)}</p></div>`,
  vis:'solver',check:C('Expand 2(x + 12).',['2x + 12','2x + 24','x + 24','2x + 14'],1,'2 × x = 2x and 2 × 12 = 24.')},
 {t:'Unknown on both sides',body:`<p>Move the smaller number of x's to the other side, so you don't get negatives.</p>
  <div class="ex"><span class="kicker">Exercise 4.1, Question 3</span><p>2(x + 12) = 4x − 6</p><p>2x + 24 = 4x − 6</p><p>24 = 2x − 6 &nbsp;(take 2x from both sides)</p><p>30 = 2x, so x = 15</p></div>`,
  vis:'solver2',check:C('Solve 10(x − 4) = 5x + 25.',['x = 13','x = 3','x = 6.5','x = 1.3'],0,'10x − 40 = 5x + 25, so 5x = 65 and x = 13. This is Exercise 4.1, Question 5.')},
 {t:'Spot the mistakes',body:`<p>Shen solved 2(x + 8) = 3(6 − x). The book shows three mistakes he made:</p>
  <ul><li>he didn't multiply the 8 by 2</li><li>−3x on one side should become +3x on the other</li><li>+8 should become −8 on the other side</li></ul>
  <div class="ex"><span class="kicker">Correct solution</span><p>2x + 16 = 18 − 3x</p><p>5x + 16 = 18</p><p>5x = 2, so x = 0.4</p><p>Check: 2(0.4 + 8) = 16.8 and 3(6 − 0.4) = 16.8 ✓</p></div>`,
  check:C('When a term moves to the other side of the equation, what happens to its sign?',['It stays the same','It changes','It becomes ×'],1,'Taking −3x to the other side means adding 3x to both sides, so it becomes +3x.')},
 {t:'The unknown on the bottom of a fraction',body:`<p>Multiply both sides by the bottom first, to get the unknown out of the fraction.</p>
  <div class="ex"><span class="kicker">Exercise 4.1, Question 6</span><p>${F(42,'c')} = 7</p><p>42 = 7c &nbsp;(multiply both sides by c)</p><p>c = 6</p></div>
  <div class="ex"><span class="kicker">Exercise 4.1, Question 6c</span><p>${F(21,'e + 2')} = 7 → 21 = 7(e + 2) → 21 = 7e + 14 → e = 1</p></div>`,
  vis:'fracsolve',check:C('Solve 12 ÷ d = 15.',['d = 3','d = 4/5','d = 5/4','d = 180'],1,'12 = 15d, so d = 12/15 = 4/5.')},
 {t:'Worked example 4.1: words into equations',body:`<p>Call the unknown number a letter, then follow the words one step at a time.</p>
  <div class="ex"><span class="kicker">Worked example 4.1a</span><p>Xavier thinks of a number. He doubles it, then adds 3. Then he doubles the result. The answer is 70.</p><p>Call the number x. Double it and add 3: 2x + 3</p><p>2(2x + 3) = 70</p><p>2x + 3 = 35 &nbsp;(divide both sides by 2)</p><p>2x = 32 &nbsp;(subtract 3)</p><p>x = 16</p></div>
  <div class="ex"><span class="kicker">Worked example 4.1b</span><p>120 sweets are shared between some children. Each child gets 8 sweets.</p><p>Call the number of children c: ${F(120,'c')} = 8</p><p>120 = 8c &nbsp;(multiply by c)</p><p>c = 15 &nbsp;(divide by 8)</p></div>`,
  check:C('Xavier: 2(2x + 3) = 70. What is the first step in the book?',['Subtract 3','Divide both sides by 2','Multiply by 2'],1,'Dividing by 2 gives 2x + 3 = 35.')},
 {t:'Build the equation from words or a shape',body:`<p>Write each length or amount using the letter, then use the fact you are given.</p>
  <div class="ex"><span class="kicker">Exercise 4.1, Question 10</span><p>A triangle has sides 2(x + 3), 7x − 5 and 5(7 − x). The perimeter is 48.</p><p>2x + 6 + 7x − 5 + 35 − 5x = 48</p><p>4x + 36 = 48, so x = 3</p><p>Sides: 12, 16 and 20</p></div>`,
  vis:'triangle4',check:C('A pie chart is split into equal sectors of 24°. Which equation finds the number of sectors x?',['360x = 24','24x = 360','x ÷ 360 = 24','24 ÷ x = 360'],1,'x sectors of 24° make 360°, so 24x = 360 and x = 15. (360 ÷ x = 24 also works.)')}
 ],
 mistakes:[['2(x + 8) = 2x + 8','Multiply both terms: 2x + 16.'],['42 ÷ c = 7, so c = 42 × 7','Multiply both sides by c: 42 = 7c, so c = 6.'],['Forgetting to check','Put your answer back into the original equation: both sides should match.']],
 bq:[
  Q('Exercise 4.1 · Question 1','Solve'+subs([['a','8x − 14 = −30'],['b','5(3 − 2x) = 9'],['c',F('2y',3)+' − 5 = 11'],['d','6y + 7 = 22 − 3y']]),subs([['a','x = −2'],['b','x = '+F(3,5)],['c','y = 24'],['d','y = '+MX(1,2,3)]])),
  Q('Exercise 4.1 · Question 2','Solve these equations.'+subs([['a','2x + 14 = −8'],['b','−2x + 8 = 14'],['c','12 − 2y = 4'],['d','−4 = 12 − 2y'],['e','a − 15 = 4a + 3'],['f','5 + 3a = −3 − 5a'],['g','3x + 6 = 20 − 4x'],['h','z + 11 = 35 − 5z']]),subs([['a','x = −11'],['b','x = −3'],['c','y = 4'],['d','y = 8'],['e','a = −6'],['f','a = −1'],['g','x = 2'],['h','z = 4']])),
  Q('Exercise 4.1 · Question 3','Solve 2(x + 12) = 4x − 6 using two different methods.','x = 15 with both methods'),
  Q('Exercise 4.1 · Question 4 (Think like a mathematician)','This is part of Shen\'s homework.'+work(['Solve the equation 2(x + 8) = 3(6 − x)','2x + 8 = 18 − 3x','−x + 8 = 18','x = 26'])+subs([['a','How can you use the answer to show that Shen\'s working is incorrect?'],['b','Work through Shen\'s solution. Explain all the mistakes he has made.'],['c','Work out the correct answer, and show how to check it.']]),subs([['a','He didn\'t multiply the 8 by 2. −3x should become +3x on the other side. +8 should become −8 on the other side.'],['b','2x + 16 = 18 − 3x, 5x = 2, x = 0.4'],['c','2(0.4 + 8) = 16.8 and 3(6 − 0.4) = 16.8']])),
  Q('Exercise 4.1 · Question 5','Solve 10(x − 4) = 5x + 25.','x = 13'),
  Q('Exercise 4.1 · Question 6','Solve'+subs([['a',F(42,'c')+' = 7'],['b',F(12,'d')+' = 15'],['c',F(21,'e + 2')+' = 7']]),subs([['a','c = 6'],['b','d = '+F(4,5)],['c','e = 1']])),
  Q('Exercise 4.1 · Question 7','Solve these equations. Check each answer by substituting it back into the equation.'+subs([['a',F(81,'a')+' = 3'],['b',F(9,'b')+' = 21'],['c',F(32,'c + 5')+' = 4'],['d',F(10,'d − 9')+' = 5']]),subs([['a','a = 27'],['b','b = '+F(3,7)],['c','c = 3'],['d','d = 11']])),
  Q('Exercise 4.1 · Question 8 (Think like a mathematician)','Steffan and Heidi solve '+F(17,'c + 2')+' = 3 in different ways.'+work(['Steffan: 17 = 3(c + 2) → '+F(17,3)+' = c + 2 → '+MX(5,2,3)+' = c + 2 → '+MX(5,2,3)+' − 2 = c → c = '+MX(3,2,3),'Heidi: 17 = 3(c + 2) → 17 = 3c + 6 → 17 − 6 = 3c → 11 = 3c → '+F(11,3)+' = c → c = '+MX(3,2,3)])+'Critique their methods, then use your favourite method to solve'+subs([['a',F(9,'x − 12')+' = 4'],['b',F(2,'7 − x')+' = 5'],['c',F(8,'x + 1')+' = 10']]),subs([['a','x = '+MX(14,1,4)],['b','x = '+MX(6,3,5)],['c','x = −'+F(1,5)]])),
  Q('Exercise 4.1 · Question 9','In 10 years\' time Adeline will be twice as old as she was 6 years ago. Call her age now A.'+subs([['a','Write expressions for her age in 10 years and 6 years ago.'],['b','Write an equation.'],['c','Solve it to find her age.']]),subs([['a','A + 10 and A − 6'],['b','A + 10 = 2(A − 6)'],['c','A = 22']])),
  Q('Exercise 4.1 · Question 10','A triangle has sides 2(x + 3), 7x − 5 and 5(7 − x). The perimeter is 48. Work out x and the length of each side.','4x + 36 = 48, so x = 3. The sides are 12, 16 and 20.'),
  Q('Exercise 4.1 · Question 11','An equilateral triangle has sides of 3a cm. A rectangle is (a + 7) cm by (a + 3) cm. They have equal perimeters.'+subs([['a','Write an equation to show this.'],['b','Solve the equation.'],['c','Find the lengths of the sides of the shapes.']]),'9a = 4a + 20, so a = 4. The triangle\'s sides are 12. The rectangle is 7 by 11.'),
  Q('Exercise 4.1 · Question 12','A pie chart is divided into equal sectors of 24°. x is the number of sectors.'+subs([['a','Which equations are correct? &nbsp;A 360x = 24 &nbsp; B '+F(360,'x')+' = 24 &nbsp; C '+F('x',360)+' = 24 &nbsp; D 24x = 360 &nbsp; E '+F(24,'x')+' = 360'],['b','Solve all five equations.'],['c','How many sectors are there?']]),subs([['a','B and D'],['b','A '+F(1,15)+' &nbsp; B 15 &nbsp; C 8640 &nbsp; D 15 &nbsp; E '+F(1,15)],['c','15']])),
  Q('Exercise 4.1 · Question 13','Show that '+F(85,'y')+' = 5 and '+F(152,'y + 2')+' = 8 have the same solution.','Both give y = 17.'),
  Q('Exercise 4.1 · Question 14','The two equal angles in an isosceles triangle are 54° and ('+F(270,'x − 4')+')°.'+subs([['a','Write an equation to represent the situation.'],['b','Solve it to find x.'],['c','Work out all three angles.']]),'54 = '+F(270,'x − 4')+', so x = 9. The angles are 54°, 54° and 72°.'),
  Q('Exercise 4.1 · Question 15',subs([['a','Write a problem to represent each equation. &nbsp;i x + 2(x + 1) + 3(x + 2) + 4(x + 3) = 80 &nbsp; ii 6(3a − 4) = 3(4a − 3) &nbsp; iii '+F(180,'x − 5')+' = 15'],['b','Solve the equations in part a.']]),subs([['a','Your own problems.'],['b','i x = 6 &nbsp; ii a = 2.5 &nbsp; iii x = 17']]))
 ],checklist:['I can expand brackets and solve.','I can solve with the unknown on both sides.','I can solve when the unknown is on the bottom of a fraction.','I can write an equation from a problem.']},

{id:'4.2',title:'Simultaneous equations',src:'Section 4.2',
 goals:['solve two equations with two unknowns using a graph, substitution or elimination'],
 hook:{q:'Two numbers add to 37. Their difference is 13. What are they?',a:'25 and 12. Two facts and two unknowns: these are simultaneous equations, x + y = 37 and x − y = 13.'},
 big:'Simultaneous equations are two equations that are both true at once. The answer is the one pair of values that fits both.',
 steps:[
 {t:'Where two lines cross',body:`<p>Every point on a straight line fits its equation. The point where two lines <b>cross</b> fits both, so it is the solution.</p>
  <div class="ex"><span class="kicker">Exercise 4.2, Question 5</span><p>y = 3x + 1 and y = x + 9 cross at (4, 13).</p><p>So x = 4, y = 13.</p></div>`,
  vis:'intersect',check:C('Two lines cross at (2, 6). What is the solution?',['x = 6, y = 2','x = 2, y = 6','x = 8','x = 2, y = 2'],1,'The point is (x, y), so x = 2 and y = 6.')},
 {t:'Substitution: when both say "y ="',body:`<p>If both equations start "y =", the right-hand sides must be equal.</p>
  <div class="ex"><span class="kicker">Worked example 4.2</span><p>y = 3x + 1 and y = x + 9</p><p>Step 1: 3x + 1 = x + 9, so 2x = 8 and x = 4</p><p>Step 2: y = 3 × 4 + 1 = 13</p><p>Step 3: check in the other equation: y = 4 + 9 = 13 ✓</p><p>Step 4: x = 4, y = 13</p></div>`,
  vis:'substep',check:C('y = 3x and y = x + 4. What is x?',['1','2','4','6'],1,'3x = x + 4, so 2x = 4 and x = 2. Then y = 6.')},
 {t:'Substitution: put one into the other',body:`<p>If only one equation is "y = …", swap that expression in for y in the other equation.</p>
  <div class="ex"><span class="kicker">Exercise 4.2, Question 10</span><p>y = 3(x + 5) and 2x + y = 0</p><p>2x + 3(x + 5) = 0</p><p>5x + 15 = 0, so x = −3</p><p>y = 3(−3 + 5) = 6</p></div>`,
  vis:'substep',check:C('y = 3x + 1 and 5x = y + 3. Put y = 3x + 1 into the second. What is x?',['1','2','7','4'],1,'5x = 3x + 1 + 3, so 2x = 4 and x = 2. Then y = 7.')},
 {t:'Elimination: add or subtract',body:`<p>Line the equations up. If one letter has the <b>same number</b> in front in both, add or subtract to make it disappear.</p>
  <ul><li>same signs → <b>subtract</b></li><li>opposite signs → <b>add</b></li></ul>
  <div class="ex"><span class="kicker">Exercise 4.2, Question 11</span><p>2x + y = 50 and x − y = 4</p><p>Add: 3x = 54, so x = 18</p><p>18 − y = 4, so y = 14</p></div>`,
  vis:'elim',check:C('x + 4y = 41 and x + 2y = 23. What do you do to remove x?',['Add','Subtract','Multiply'],1,'Both have +x (same signs), so subtract: 2y = 18, y = 9, then x = 5.')},
 {t:'Always check in both',body:`<p>Put your x and y into <b>both</b> original equations. If either one doesn't work, look for a mistake.</p>
  <div class="ex"><span class="kicker">Exercise 4.2, Question 10</span><p>Sofia's answer x = −3, y = 6: 6 = 3(−3 + 5) ✓ and 2(−3) + 6 = 0 ✓</p><p>Zara had the signs the wrong way round.</p></div>`,
  check:C('Does x = 3, y = 6 fit 2x + y = 0?',['Yes','No'],1,'2 × 3 + 6 = 12, not 0. (x = −3, y = 6 works.)')}
 ],
 mistakes:[['Finding x and stopping','You need both values: put x back in to find y.'],['Adding when the signs are the same','Same signs → subtract. Opposite signs → add.'],['Checking in only one equation','The pair must fit both equations.']],
 bq:[
  Q('Exercise 4.2 · Question 1','Solve y = 5x − 3 and y = 2x + 15. Check your answer.','x = 6, y = 27. Check: 5 × 6 − 3 = 27 and 2 × 6 + 15 = 27'),
  Q('Exercise 4.2 · Question 2','Solve the simultaneous equations y = 2x − 1 and y = x + 4.','x = 5, y = 9'),
  Q('Exercise 4.2 · Question 3','Solve the simultaneous equations y = x + 9 and y = 3x + 1.','x = 4, y = 13'),
  Q('Exercise 4.2 · Question 4','Solve the simultaneous equations y = 9 − 2x and y = x − 12.','x = 7, y = −5'),
  Q('Exercise 4.2 · Question 5','Complete the tables of values for x = 0, 3, 6, draw both graphs, and find where they cross.'+subs([['a','y = 3x + 1'],['b','y = x + 9']]),subs([['a','1, 10, 19'],['b','9, 12, 15'],['c','They cross at (4, 13), so x = 4, y = 13']])),
  Q('Exercise 4.2 · Question 6','Solve y = 3x and y = x + 4.','x = 2, y = 6'),
  Q('Exercise 4.2 · Question 7','Solve'+subs([['a','y = 3x + 1 and 5x = y + 3'],['b','x = 4y − 2 and y + x = 8']]),subs([['a','x = 2, y = 7'],['b','x = 6, y = 2']])),
  Q('Exercise 4.2 · Question 8','Sergio and Fausta both use substitution to solve x + 3y = 25 and 4x = 3y + 10.'+work(['Sergio: x = 25 − 3y, so 4(25 − 3y) = 3y + 10 → 100 − 12y = 3y + 10 → 90 = 15y → y = 6, then x = 25 − 18 = 7','Fausta: 3y = 25 − x, so 4x = 25 − x + 10 → 5x = 35 → x = 7, then 3y = 18 → y = 6','Both check: 4 × 7 = 3 × 6 + 10 → 28 = 28 ✓'])+'Use Sergio\'s method for a and b, and Fausta\'s method for c and d.'+subs([['a','x + 2y = 17 and 3x = 4y + 11'],['b','2x + y = 28 and 4y = x + 22'],['c','x + 2y = 8 and 5x = 2y + 4'],['d','3x + 2y = 28 and 3y = 3x + 12']]),subs([['a','x = 9, y = 4'],['b','x = 10, y = 8'],['c','x = 2, y = 3'],['d','x = 4, y = 8']])),
  Q('Exercise 4.2 · Question 9','Solve each pair. Use your favourite algebraic method.'+subs([['a','x + y = 7 and y = 2x − 8'],['b','y + x = 19 and x = 5y + 1'],['c','2x + y = 18 and y = 2x − 10'],['d','y = 2x and x = 2y − 9']]),subs([['a','x = 5, y = 2'],['b','x = 16, y = 3'],['c','x = 7, y = 4'],['d','x = 3, y = 6']])),
  Q('Exercise 4.2 · Question 10','Sofia and Zara solve y = 3(x + 5) and 2x + y = 0. Sofia gets x = −3, y = 6. Zara gets x = 3, y = −6. Who is correct?','Sofia is correct: x = −3, y = 6. Zara has the signs the wrong way round.'),
  Q('Exercise 4.2 · Question 11','Afua uses elimination to solve x + y = 37 and x − y = 13.'+work(['Step 1: add the equations: 2x + 0y = 50, so x = 25','Step 2: substitute into the first: 25 + y = 37, so y = 12','Step 3: check in the second: 25 − 12 = 13 ✓','Step 4: x = 25 and y = 12'])+'Use elimination to solve'+subs([['a','2x + y = 50 and x − y = 4 (add)'],['b','x + 4y = 41 and x + 2y = 23 (subtract)'],['c','3x + 2y = 38 and 3x − y = 26 (subtract: careful, 2y − −y = 3y)']]),subs([['a','x = 18, y = 14'],['b','2y = 18, so y = 9, and x = 5'],['c','y = 4, x = 10']])+'<p class="tiny">The course\'s template shows "□ ÷ 3" in part b. It should be 18 ÷ 2 = 9.</p>'),
  Q('Exercise 4.2 · Question 12 (Think like a mathematician)','Decide whether to add or subtract in each part. In one part you can do either: which one? Then describe a rule, and solve each pair.'+subs([['i','x + y = 15 and x − y = 3'],['ii','x + 6y = 9 and x + 2y = 1'],['iii','2x + y = 19 and 3x − y = 21'],['iv','3x + 2y = 37 and x + 2y = 19']]),subs([['i','Add or subtract, x = 9, y = 6'],['ii','Subtract, x = −3, y = 2'],['iii','Add, x = 8, y = 3'],['iv','Subtract, x = 9, y = 5'],['Rule','If the signs are the same, subtract. If they are different, add.']])),
  Q('Exercise 4.2 · Question 13','Solve using any method.'+subs([['a','2x + y = 22 and x − y = 5'],['b','y = 2x − 12 and x + y = 3'],['c','y = 2x and x + 3y = 14'],['d','6x + 7y = 49 and 3x − 7y = 14']]),subs([['a','x = 9, y = 4'],['b','x = 5, y = −2'],['c','x = 2, y = 4'],['d','x = 7, y = 1']])),
  Q('Exercise 4.2 · Question 14','Solve 3x + y = 8 and 4x + 2y = 12 by drawing graphs. Check your answer in both equations.','x = 2, y = 2. Check: 3 × 2 + 2 = 8 and 4 × 2 + 2 × 2 = 12')
 ],checklist:['I can solve simultaneous equations with a graph.','I can solve them by substitution.','I can solve them by elimination.','I check my answer in both equations.']},

{id:'4.3',title:'Inequalities',src:'Section 4.3',
 goals:['understand and use inequalities, show them on a number line and solve them'],
 hook:{q:'2x + 3 < 10. Is x = 4 allowed? Is x = 3?',a:'x = 4 gives 11, which is not less than 10, so no. x = 3 gives 9, so yes. Solving gives x < 3.5: every number below 3.5 works.'},
 big:'Solve an inequality just like an equation, but if you multiply or divide by a negative number, flip the sign.',
 steps:[
 {t:'Showing an inequality on a number line',body:`<ul><li><b>Open circle</b> ○: the number is not included (&lt; or &gt;)</li><li><b>Closed circle</b> ●: the number is included (⩽ or ⩾)</li></ul>
  <p>The arrow points the way the numbers go.</p>`,
  vis:'ineqline5',check:C('Which inequality has a closed circle at 2 and an arrow to the left?',['x < 2','x ⩽ 2','x > 2','x ⩾ 2'],1,'Closed means 2 is included, and left means smaller: x ⩽ 2.')},
 {t:'Two-sided inequalities',body:`<p>−2 ⩽ x &lt; 2 means x is between −2 and 2. −2 is included (closed circle) and 2 is not (open circle).</p>
  <div class="ex"><span class="kicker">From the book</span><p>If x is an integer and −2 ⩽ x &lt; 2, then x can be −2, −1, 0, 1.</p></div>`,
  vis:'ineqline2',check:C('List the integers with −2 ⩽ x < 2.',['−2, −1, 0, 1, 2','−1, 0, 1','−2, −1, 0, 1','−1, 0, 1, 2'],2,'−2 is included, 2 is not.')},
 {t:'Solve like an equation',body:`<div class="ex"><span class="kicker">Exercise 4.3, Question 6</span><p>4x + 5 &lt; 17</p><p>4x &lt; 12 &nbsp;(take 5 from both sides)</p><p>x &lt; 3 &nbsp;(divide both sides by 4)</p></div>
  <div class="ex"><span class="kicker">Exercise 4.3, Question 7 (Franco)</span><p>3(x + 2) ⩽ 2x − 5 → 3x + 6 ⩽ 2x − 5 → x ⩽ −11</p><p>Test x = −12: −30 ⩽ −29 ✓. &nbsp;x = −10: −24 ⩽ −25 ✗</p></div>`,
  vis:'ineqsolve',check:C('Solve 2x + 3 < 10.',['x < 6.5','x < 3.5','x > 3.5','x < 7'],1,'2x < 7, so x < 3.5.')},
 {t:'Worked example 4.3: a perimeter problem',body:`<p>A triangle has sides x, x + 2 and x + 3 (cm). Its perimeter is at least 50 cm.</p>
  <div class="ex"><span class="kicker">Worked example 4.3</span><p>Perimeter = x + x + 2 + x + 3 = 3x + 5</p><p>3x + 5 ⩾ 50 &nbsp;("at least 50" means 50 or more)</p><p>3x ⩾ 45 &nbsp;(subtract 5)</p><p>x ⩾ 15 &nbsp;(divide by 3)</p><p>On a number line: a closed circle at 15, because 15 is in the solution set, and an arrow to the right.</p></div>`,
  vis:'ineqline3',check:C('"Not more than 30" means which sign?',['<','⩽','>','⩾'],1,'Not more than 30 means 30 or less: ⩽ 30. This is Exercise 4.3, Question 10.')},
 {t:'Dividing by a negative flips the sign',body:`<p>Start with 2 &lt; 5, which is true. Multiply both by −1: −2 and −5. Now −2 is <b>bigger</b>, so the sign must flip: −2 &gt; −5.</p>
  <div class="ex"><span class="kicker">Exercise 4.3, Question 12</span><p>−3x &lt; 12</p><p>x &gt; −4 &nbsp;(divide by −3, flip the sign)</p></div>
  <div class="plain"><span class="kicker">Or avoid it</span><p>Move the x terms so they stay positive. Question 11: 2(x − 8) ⩾ 4x − 26 → −2x ⩾ −10 → 10 ⩾ 2x → 5 ⩾ x, so x ⩽ 5.</p></div>`,
  vis:'flip',check:C('Solve −4x ⩽ −20.',['x ⩽ 5','x ⩾ 5','x ⩾ −5','x ⩽ −5'],1,'Divide by −4 and flip: x ⩾ 5.')},
 {t:'Three-part inequalities',body:`<p>Do the same thing to <b>all three parts</b>.</p>
  <div class="ex"><span class="kicker">Exercise 4.3, Question 14 (Filipe)</span><p>−1 &lt; x + 5 ⩽ 4</p><p>−6 &lt; x ⩽ −1 &nbsp;(subtract 5 from every part)</p></div>
  <div class="ex"><span class="kicker">Exercise 4.3, Question 14c</span><p>6 &lt; 2n &lt; 18 → 3 &lt; n &lt; 9 &nbsp;(divide every part by 2)</p></div>`,
  check:C('Solve 3 < x + 1 ⩽ 6.',['2 < x ⩽ 5','4 < x ⩽ 7','3 < x ⩽ 5','2 ⩽ x < 5'],0,'Subtract 1 from every part: 2 < x ⩽ 5.')}
 ],
 mistakes:[['−3x < 12, so x < −4','Dividing by a negative flips the sign: x > −4.'],['Closed circle for <','< and > use an open circle. ⩽ and ⩾ use a closed circle.'],['In a three-part inequality, changing only the middle','Do the same to all three parts.']],
 bq:[
  Q('Exercise 4.3 · Question 1','Write an inequality to describe each of these solution sets.'+subs([['a','closed circle at 2, arrow to the left'],['b','open circle at −2, arrow to the right'],['c','closed circle at 10, arrow to the right'],['d','open circle at −20, arrow to the left'],['e','closed circle at −2, line to an open circle at 2'],['f','open circle at −10, line to a closed circle at 15']]),subs([['a','x ⩽ 2'],['b','x &gt; −2'],['c','x ⩾ 10'],['d','x &lt; −20'],['e','−2 ⩽ x &lt; 2'],['f','−10 &lt; x ⩽ 15']])),
  Q('Exercise 4.3 · Question 2','Draw a number line for each inequality.'+subs([['a','x &gt; 3'],['b','x ⩽ −3'],['c','x &lt; 0'],['d','x ⩾ −20'],['e','0 &lt; x ⩽ 7'],['f','−2 ⩽ x &lt; 5']]),'Your own drawings. Use an open circle for &lt; and &gt;, and a closed circle for ⩽ and ⩾. Try the number line on this page to check.'),
  Q('Exercise 4.3 · Question 3','N is an integer. Work out'+subs([['a','the smallest possible value of N when N ⩾ 6.5'],['b','the largest possible value of N when N &lt; −3'],['c','the possible values of N when −2 ⩽ N &lt; 2']]),subs([['a','7'],['b','−4'],['c','−2, −1, 0, 1']])),
  Q('Exercise 4.3 · Question 4','Solve these inequalities.'+subs([['a','5x &gt; 10'],['b','4x + 1 ⩽ 17'],['c','3x + 1 &lt; −8'],['d','3(x + 1) ⩾ −6']]),subs([['a','x &gt; 2'],['b','x ⩽ 4'],['c','x &lt; −3'],['d','x ⩾ −3']])),
  Q('Exercise 4.3 · Question 5','Show your answers to Question 4 on number lines.','Your own drawings.'),
  Q('Exercise 4.3 · Question 6','Solve 4x + 5 &lt; 17.','x &lt; 3'),
  Q('Exercise 4.3 · Question 7','This is part of Franco\'s homework. When he checks his answer in part b, he gets a false inequality, so he has made a mistake.'+work(['a Solve 3(x + 2) ⩽ 2x − 5','Expand brackets: 3x + 2 ⩽ 2x − 5','Collect like terms: 3x − 2x ⩽ −5 − 2','Simplify: x ⩽ −7','b When x = −7: 3(−7 + 2) ⩽ 2 × −7 − 5 → −15 ⩽ −19 (false)'])+subs([['a','Find his mistake. Show that the correct solution set is x ⩽ −11.'],['b','Substitute i x = −12, ii x = −11 and iii x = −10 into 3(x + 2) ⩽ 2x − 5. Explain how this shows x ⩽ −11 is correct.']]),'He expanded 3(x + 2) as 3x + 2 instead of 3x + 6. Correct: 3x + 6 ⩽ 2x − 5, so x ⩽ −11. x = −12: −30 ⩽ −29, true. x = −11: −27 ⩽ −27, true. x = −10: −24 ⩽ −25, false.'),
  Q('Exercise 4.3 · Question 8','Solve 4(2y + 3) − 5y &lt; 18 − y. Check by substituting y = 1, 1.5 and 2.','y &lt; 1.5. y = 1: 15 &lt; 17, true. y = 1.5: 16.5 &lt; 16.5, false. y = 2: 18 &lt; 16, false.'),
  Q('Exercise 4.3 · Question 9','Solve these inequalities. Check each solution set.'+subs([['a','2(a + 4) &lt; 15'],['b','3b − 4 ⩾ b + 18'],['c','c + 18 ⩽ 30 − c'],['d','3(d + 5) &gt; 2(d − 6)']]),subs([['a','a &lt; 3.5'],['b','b ⩾ 11'],['c','c ⩽ 6'],['d','d &gt; −27']])),
  Q('Exercise 4.3 · Question 10','A triangle has sides n cm, (2n + 2) cm and (2n + 3) cm. Its perimeter is not more than 30 cm.'+subs([['a','Write an inequality to show this.'],['b','Solve the inequality.'],['c','What are the largest possible lengths of the sides?']]),'5n + 5 ⩽ 30, so n ⩽ 5. The largest triangle has sides 5, 12 and 13.'),
  Q('Exercise 4.3 · Question 11 (Think like a mathematician)','Sergey and Natalia solve 2x + 1 &lt; 3x + 7.'+work(['Both: 2x − 3x &lt; 7 − 1 → −x &lt; 6','Sergey: −x − 6 &lt; 0 → −6 &lt; x → x &gt; −6','Natalia: divides both sides by −1 and flips the sign → x &gt; −6'])+subs([['a','Discuss the differences at the fourth line. Whose method do you prefer?'],['c','Show that the solution to 2(x − 8) ⩾ 4x − 26 is x ⩽ 5.']]),'2x − 16 ⩾ 4x − 26 → −2x ⩾ −10 → 10 ⩾ 2x → 5 ⩾ x, so x ⩽ 5'),
  Q('Exercise 4.3 · Question 12','Solve'+subs([['a','−3x &lt; 12'],['b','−4x ⩽ −20'],['c','−42 &gt; −7x'],['d','6 − x ⩾ 19'],['e','21 − 3x &gt; x + 5'],['f','4 − 10x ⩽ 20 − 2x']]),subs([['a','x &gt; −4'],['b','x ⩾ 5'],['c','x &gt; 6'],['d','x ⩽ −13'],['e','x &lt; 4'],['f','x ⩾ −2']])),
  Q('Exercise 4.3 · Question 13','In triangle ABC, AB = 3x − 7 and AC = 4x − 11. Side AB is less than side AC.'+subs([['a','Write an inequality to show this.'],['b','Solve it.'],['c','Check your solution is correct.']]),'x &gt; 4. Check: x = 5 gives 8 &lt; 9, true. x = 4 gives 5 &lt; 5, false.'),
  Q('Exercise 4.3 · Question 14','Filipe solves −1 &lt; x + 5 ⩽ 4 by subtracting 5 from all three parts, which keeps the inequality balanced. Solve these and show each answer on a number line.'+subs([['a','4 &lt; x + 2 ⩽ 7'],['b','−1 ⩽ y − 6 ⩽ 14'],['c','6 &lt; 2n &lt; 18'],['d','−15 &lt; 5m &lt; 30']]),subs([['a','2 &lt; x ⩽ 5'],['b','5 ⩽ y ⩽ 20'],['c','3 &lt; n &lt; 9'],['d','−3 &lt; m &lt; 6']]))
 ],checklist:['I can show an inequality on a number line.','I can solve an inequality.','I flip the sign when I multiply or divide by a negative.','I can solve a three-part inequality.']}
];

const KEYWORDS4=[
 {id:'k41',topic:'4.1',t:'construct',d:'Write an equation from information in words or a diagram.'},
 {id:'k42',topic:'4.1',t:'solve',d:'Find the value of the unknown that makes the equation true.'},
 {id:'k43',topic:'4.1',t:'sector',d:'A slice of a circle, like a piece of a pie chart.'},
 {id:'k44',topic:'4.2',t:'simultaneous equations',d:'Two equations with two unknowns that are both true at the same time.'},
 {id:'k45',topic:'4.2',t:'method of substitution',d:'Swapping an expression in for a letter in another equation.'},
 {id:'k46',topic:'4.2',t:'method of elimination',d:'Adding or subtracting the equations to get rid of one letter.'},
 {id:'k47',topic:'4.3',t:'inequality',d:'A statement using <, ⩽, > or ⩾.'},
 {id:'k48',topic:'4.3',t:'solution set',d:'All the values that make an inequality true.'}
];
const CYP4=[
 {p:'1',q:'Solve these equations. Check each answer by substituting it back in.'+subs([['a','5x + 14 = −6'],['b','a − 12 = 5a − 2'],['c','6(x + 2) = 4(9 − x)'],['d','0 = 12 − 2(y − 3)'],['e',F(64,'m')+' = 4'],['f',F(75,'n + 5')+' = 5']]),a:subs([['a','x = −4'],['b','a = −2.5'],['c','x = 2.4'],['d','y = 9'],['e','m = 16'],['f','n = 10']])},
 {p:'2',q:'Solve y = 4x − 1 and y = 2x + 9.',a:'x = 5, y = 19'},
 {p:'3',q:'Solve x + y = 26 and x − y = 12.',a:'x = 19, y = 7'},
 {p:'4',q:'Solve these inequalities. Check each solution set.'+subs([['a','2a + 6 &lt; 10'],['b','5b − 1 ⩾ b + 19'],['c','3(c + 5) &gt; 2(5 − c)'],['d','4d ⩽ 7d + 15']]),a:subs([['a','a &lt; 2'],['b','b ⩾ 5'],['c','c &gt; −1'],['d','d ⩾ −5']])},
 {p:'5',q:'Solve these inequalities. Show each answer on a number line.'+subs([['a','3 &lt; x + 4 ⩽ 6'],['b','−12 &lt; 3n &lt; 3']]),a:subs([['a','−1 &lt; x ⩽ 2'],['b','−4 &lt; n &lt; 1']])}
];
const QUIZ4=[
 C('Solve 3x + 7 = 22.',['x = 5','x = 29/3','x = 15','x = 3'],0,'3x = 15.'),
 C('Solve 8x − 14 = −30.',['x = 2','x = −2','x = −5.5','x = 5.5'],1,'8x = −16.'),
 C('Solve 2(x + 12) = 4x − 6.',['x = 9','x = 15','x = 3','x = 30'],1,'2x + 24 = 4x − 6, so 30 = 2x.'),
 C('Solve 42 ÷ c = 7.',['c = 294','c = 6','c = 35','c = 49'],1,'42 = 7c.'),
 C('Solve 21 ÷ (e + 2) = 7.',['e = 3','e = 1','e = 5','e = 147'],1,'21 = 7e + 14.'),
 C('Adeline: A + 10 = 2(A − 6). How old is she?',['16','22','26','12'],1,'A + 10 = 2A − 12, so A = 22.'),
 C('Solve y = 5x − 3 and y = 2x + 15.',['x = 6, y = 27','x = 4, y = 17','x = 6, y = 21','x = 3, y = 21'],0,'5x − 3 = 2x + 15.'),
 C('x + y = 37 and x − y = 13. What is x?',['12','25','24','50'],1,'Add: 2x = 50.'),
 C('2x + y = 50 and x − y = 4: add or subtract?',['Add','Subtract'],0,'+y and −y: opposite signs, so add.'),
 C('Two lines cross at (4, 13). What is y?',['4','13','17','9'],1,'The point is (x, y).'),
 C('Which needs an open circle?',['x ⩽ 3','x ⩾ 3','x < 3'],2,'< and > use open circles.'),
 C('Solve 4x + 5 < 17.',['x < 3','x < 5.5','x > 3','x ⩽ 3'],0,'4x < 12.'),
 C('Solve −3x < 12.',['x < −4','x > −4','x > 4','x < 4'],1,'Divide by −3 and flip.'),
 C('Solve 6 − x ⩾ 19.',['x ⩾ −13','x ⩽ −13','x ⩽ 13','x ⩾ 25'],1,'−x ⩾ 13, so x ⩽ −13.'),
 C('Solve −1 < x + 5 ⩽ 4.',['4 < x ⩽ 9','−6 < x ⩽ −1','−6 ⩽ x < −1','−1 < x ⩽ 4'],1,'Subtract 5 from every part.')
];
CHAPTERS_DATA[4]={title:'Equations and inequalities',topics:TOPICS4,kw:KEYWORDS4,cyp:CYP4,quiz:QUIZ4,cypNote:'The online course does not show marks for these questions.'};

/* =================== CHAPTER 5 CONTENT (Angles) =================== */
/* Small geometry drawing kit for static diagrams (redrawn from the book's figures). */
const GK={ink:'#3A2522',soft:'#8F7C78',arc:'#B78993',sage:'#779073',fill:'rgba(208,189,191,.35)'};
function gdAng(p){return Math.atan2(p[1],p[0]);}
function gdIx(a,b,c,d){const x1=a[0],y1=a[1],x2=b[0],y2=b[1],x3=c[0],y3=c[1],x4=d[0],y4=d[1];const den=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4);const t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/den;return [x1+t*(x2-x1),y1+t*(y2-y1)];}
// items: ['l',A,B,{w,dash,arrow:n}] line; ['p',[pts],fill] polygon; ['t',P,text,size]; ['a',V,A,B,label,r,lr] arc at V from VA to VB (short way);
// ['r',V,A,B] right-angle mark; ['k',A,B,n] tick marks; ['c',C,r] circle; ['d',P] dot
function GD(vb,items,label){let h='';const L=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);const Z=Math.max(1,(+vb.split(' ')[2])/330);
 for(const it of items){const k=it[0];
  if(k==='l'){const [,a,b,o={}]=it;h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${o.c||GK.ink}" stroke-width="${(o.w||2.2)*Z}" stroke-linecap="round"${o.dash?' stroke-dasharray="6 5"':''}/>`;
   if(o.arrow){for(let i=0;i<o.arrow;i++){const t=0.5+i*0.06,mx=a[0]+(b[0]-a[0])*t,my=a[1]+(b[1]-a[1])*t,an=Math.atan2(b[1]-a[1],b[0]-a[0]);const s=9;h+=`<path d="M${mx-s*Math.cos(an-0.45)} ${my-s*Math.sin(an-0.45)} L${mx} ${my} L${mx-s*Math.cos(an+0.45)} ${my-s*Math.sin(an+0.45)}" fill="none" stroke="${GK.ink}" stroke-width="2"/>`;}}}
  else if(k==='p'){const [,pts,f]=it;h+=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${f||GK.fill}" stroke="${GK.ink}" stroke-width="2.2" stroke-linejoin="round"/>`;}
  else if(k==='t'){const [,p,t,s=16,c]=it;h+=`<text x="${p[0]}" y="${p[1]}" text-anchor="middle" dominant-baseline="middle" font-size="${s*Z}" font-weight="700" fill="${c||GK.ink}" font-family="JetBrains Mono,monospace">${t}</text>`;}
  else if(k==='a'){const [,V,A,B,lab,r=26,lr]=it;let a1=Math.atan2(A[1]-V[1],A[0]-V[0]),a2=Math.atan2(B[1]-V[1],B[0]-V[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
   const sx=V[0]+r*Math.cos(a1),sy=V[1]+r*Math.sin(a1),ex=V[0]+r*Math.cos(a1+d),ey=V[1]+r*Math.sin(a1+d);h+=`<path d="M${sx} ${sy} A${r} ${r} 0 0 ${d>0?1:0} ${ex} ${ey}" fill="none" stroke="${GK.arc}" stroke-width="${2.4*Z}"/>`;
   if(lab){const m=a1+d/2,R=lr||r+16;h+=`<text x="${V[0]+R*Math.cos(m)}" y="${V[1]+R*Math.sin(m)}" text-anchor="middle" dominant-baseline="middle" font-size="${14*Z}" font-weight="800" fill="${GK.ink}" font-family="JetBrains Mono,monospace">${lab}</text>`;}}
  else if(k==='r'){const [,V,A,B,s=11]=it;const u=[(A[0]-V[0])/L(V,A),(A[1]-V[1])/L(V,A)],v=[(B[0]-V[0])/L(V,B),(B[1]-V[1])/L(V,B)];h+=`<path d="M${V[0]+u[0]*s} ${V[1]+u[1]*s} L${V[0]+(u[0]+v[0])*s} ${V[1]+(u[1]+v[1])*s} L${V[0]+v[0]*s} ${V[1]+v[1]*s}" fill="none" stroke="${GK.ink}" stroke-width="1.8"/>`;}
  else if(k==='k'){const [,A,B,n=1]=it;const an=Math.atan2(B[1]-A[1],B[0]-A[0]),nx=-Math.sin(an),ny=Math.cos(an);for(let i=0;i<n;i++){const t=0.5+(i-(n-1)/2)*0.05,mx=A[0]+(B[0]-A[0])*t,my=A[1]+(B[1]-A[1])*t;h+=`<line x1="${mx-nx*7}" y1="${my-ny*7}" x2="${mx+nx*7}" y2="${my+ny*7}" stroke="${GK.ink}" stroke-width="2"/>`;}}
  else if(k==='c'){const [,C,r]=it;h+=`<circle cx="${C[0]}" cy="${C[1]}" r="${r}" fill="none" stroke="${GK.ink}" stroke-width="2.2"/>`;}
  else if(k==='d'){const [,P]=it;h+=`<circle cx="${P[0]}" cy="${P[1]}" r="3.5" fill="${GK.ink}"/>`;}}
 return `<div class="gdw"><svg viewBox="${vb}" role="img" aria-label="${label||'Diagram'}" style="display:block;width:100%;max-width:360px;height:auto;margin:6px auto">${h}</svg></div>`;}
// right-angled triangle with labels: legs a (vertical) and b (horizontal), hypotenuse c
function RT(a,b,c,flip){const P=flip?[[230,20],[230,150],[30,150]]:[[30,20],[30,150],[230,150]];
 return GD('0 0 260 175',[['p',P],['r',P[1],P[0],P[2]],['t',[flip?250:12,85],a,15],['t',[130,166],b,15],['t',[flip?120:140,flip?70:72],c,15]],'Right-angled triangle');}

/* --- Diagrams from the book (redrawn) --- */
const D5={
 gs2:GD('0 0 620 320',[['l',[0,300],[610,300]],['l',[65,25],[210,300]],['l',[65,25],[605,300]],['a',[65,25],[210,300],[605,300],'35°',50,72],['a',[605,300],[65,25],[0,300],'27°',70,100],['a',[210,300],[0,300],[65,25],'x°',55,80]],'Triangle with angles 35° and 27° and an exterior angle x°'),
 gs3:(()=>{const A=[245,335],B=[565,588],C=[22,488],D=[343,740],T1=[0,610],T2=[520,400];const P=gdIx(A,B,T1,T2),Q=gdIx(C,D,T1,T2);
   return GD('0 320 580 430',[['l',A,B,{arrow:1}],['l',C,D,{arrow:1}],['l',T1,T2],['a',P,A,T2,'a',30,48],['a',P,T2,B,'b',30,48],['a',P,B,T1,'c',30,48],['a',Q,C,T2,'d',30,48],['a',Q,T2,D,'e',30,48],['a',Q,D,T1,'f',30,48]],'Two parallel lines cut by a transversal, angles a to f');})(),
 we51:GD('0 10 210 300',[['l',[27,30],[27,295],{arrow:1}],['l',[178,22],[178,295],{arrow:1}],['l',[27,43],[117,58]],['l',[117,58],[178,152]],['l',[178,152],[27,232]],['a',[27,43],[27,232],[117,58],'80°',22,38],['a',[117,58],[27,43],[178,152],'134°',20,36],['a',[178,152],[117,58],[178,22],'y°',24,38],['a',[27,232],[27,43],[178,152],'x°',20,34],['a',[27,232],[178,152],[27,295],'118°',22,40],['t',[12,40],'A',14],['t',[120,40],'B',14],['t',[195,155],'C',14],['t',[12,234],'D',14],['t',[192,24],'E',14],['t',[192,290],'F',14]],'Worked example 5.1 diagram'),
 q11:GD('0 300 480 140',[['l',[0,430],[475,430]],['p',[[95,430],[155,322],[380,430]]],['a',[95,430],[0,430],[155,322],'120°',32,54],['a',[380,430],[155,322],[475,430],'155°',36,58]],'Triangle on a straight line with exterior angles 120° and 155°'),
 q12:GD('0 460 320 270',[['l',[97,483],[25,705]],['l',[25,705],[162,705]],['l',[162,705],[97,483]],['l',[97,483],[292,515]],['l',[292,515],[162,705]],['k',[97,483],[25,705],1],['k',[97,483],[162,705],1],['k',[97,483],[292,515],1],['a',[97,483],[25,705],[162,705],'x°',48,66],['a',[97,483],[162,705],[292,515],'80°',36,56],['a',[25,705],[97,483],[162,705],'72°',34,52],['a',[292,515],[97,483],[162,705],'y°',30,48],['t',[90,470],'A',15],['t',[14,715],'B',15],['t',[172,718],'C',15],['t',[306,512],'D',15]],'AB = AC = AD; angles x°, 80°, 72° and y°'),
 q13:(()=>{const P=[135,70],u1=[83,40],u2=[114,14],u3=[165,18],d1=[386,215],d2=[190,220],d3=[50,217];const b1=gdIx(P,d1,[0,200],[420,200]),b2=gdIx(P,d2,[0,200],[420,200]),b3=gdIx(P,d3,[0,200],[420,200]);
   return GD('0 0 420 230',[['l',[0,70],[330,70],{arrow:1}],['l',[0,200],[420,200],{arrow:1}],['l',u1,d1],['l',u2,d2],['l',u3,d3],['a',P,[0,70],u1,'30°',30,52],['a',P,u1,u2,'40°',38,58],['a',P,u2,u3,'50°',46,64],['a',P,d2,d1,'a°',30,48],['a',b1,P,[0,200],'b°',34,52],['a',b2,P,[0,200],'c°',22,38],['a',b3,P,[0,200],'d°',22,38]],'Two parallel lines with angles 30°, 40°, 50° and a°, b°, c°, d°');})(),
 q15:GD('0 270 480 215',[['l',[0,295],[475,295],{arrow:1}],['l',[0,461],[475,461],{arrow:1}],['l',[68,461],[166,295]],['l',[232,295],[397,461]],['a',[68,461],[0,461],[166,295],'120°',30,52],['a',[397,461],[232,295],[475,461],'135°',30,54],['t',[166,282],'B',15],['t',[232,282],'C',15],['t',[66,478],'A',15],['t',[397,478],'D',15]],'BC parallel to AD, exterior angles 120° and 135°'),
 q16:GD('0 525 480 280',[['l',[0,612],[470,782]],['l',[107,652],[372,555]],['l',[372,555],[422,647]],['l',[422,647],[368,745]],['k',[107,652],[372,555],2],['k',[107,652],[368,745],2],['k',[372,555],[422,647],1],['k',[422,647],[368,745],1],['a',[107,652],[0,612],[372,555],'140°',34,56],['a',[368,745],[422,647],[470,782],'80°',30,50],['t',[100,675],'C',15],['t',[378,540],'D',15],['t',[440,647],'A',15],['t',[350,762],'B',15]],'Kite ABCD with exterior angles 140° and 80°'),
 q17:GD('0 15 270 265',[['c',[130,140],118],['l',[22,187],[242,92]],['l',[130,140],[145,258]],['l',[22,187],[145,258]],['l',[145,258],[242,92]],['a',[130,140],[22,187],[145,258],'72°',22,40],['d',[130,140]],['t',[124,124],'O',15],['t',[10,195],'A',15],['t',[148,272],'B',15],['t',[254,86],'C',15]],'Circle centre O with angle AOB = 72°'),
 q18:GD('0 300 320 290',[['l',[0,577],[268,517],{arrow:1}],['l',[105,553],[152,331],{arrow:2}],['l',[268,517],[308,311],{arrow:2}],['l',[152,331],[308,311],{arrow:1}],['l',[152,331],[268,517]],['a',[105,553],[0,577],[152,331],'115°',32,52],['a',[105,553],[152,331],[268,517],'x°',30,46],['a',[152,331],[308,311],[268,517],'70°',28,46],['a',[268,517],[152,331],[308,311],'y°',32,48]],'Parallelogram with angles 115°, 70°, x° and y°'),
 q19:(()=>{const A=[87,228],L=[65,490],R=[262,472],U1=[0,362],U2=[275,312],W1=[0,452],W2=[275,400];const pr=gdIx(A,R,U1,U2),pl=gdIx(A,L,W1,W2);
   return GD('0 215 290 290',[['l',U1,U2,{arrow:1}],['l',W1,W2,{arrow:1}],['l',A,L],['l',A,R],['a',A,L,R,'40°',34,52],['a',pr,U2,A,'115°',28,48],['a',pl,W2,L,'x°',26,42]],'Triangle crossing two parallel lines, angles 40°, 115° and x°');})(),
 q110:GD('0 510 290 265',[['l',[18,640],[155,525]],['l',[155,525],[178,660]],['l',[18,640],[275,680]],['l',[18,640],[103,758]],['l',[103,758],[178,660]],['a',[155,525],[18,640],[178,660],'65°',26,44],['a',[178,660],[155,525],[275,680],'110°',24,44],['a',[178,660],[275,680],[103,758],'123°',26,46],['a',[103,758],[18,640],[178,660],'72°',24,42],['t',[8,640],'A',15],['t',[160,514],'B',15],['t',[165,672],'C',15],['t',[282,688],'E',15],['t',[103,773],'D',15]],'ACE a straight line, angles 65°, 110°, 123° and 72°'),
 q21:GD('-5 10 235 250',[['p',[[28,52],[192,20],[215,185],[87,247],[0,130]]],['a',[28,52],[0,130],[192,20],'120°',22,40],['a',[192,20],[28,52],[215,185],'85°',22,40],['a',[87,247],[215,185],[0,130],'100°',24,44],['a',[0,130],[87,247],[28,52],'125°',22,44]],'Pentagon with angles 120°, 85°, 100°, 125° and one missing angle'),
 q24:GD('-5 265 310 250',[['p',[[218,275],[295,368],[268,502],[28,502],[0,380]]],['a',[218,275],[0,380],[295,368],'x°',24,40],['a',[295,368],[218,275],[268,502],'(x + 25)°',26,70],['a',[268,502],[295,368],[28,502],'x°',22,38],['a',[28,502],[268,502],[0,380],'x°',22,38],['a',[0,380],[28,502],[218,275],'x°',24,40]],'Pentagon with four angles x° and one angle (x + 25)°'),
 q27a:GD('-5 515 345 255',[['p',[[12,565],[270,528],[330,655],[228,758],[75,730],[0,632]]],['a',[270,528],[12,565],[330,655],'110°',24,44],['a',[330,655],[270,528],[228,758],'108°',24,44],['a',[228,758],[330,655],[75,730],'125°',22,42],['a',[75,730],[228,758],[0,632],'136°',22,42],['a',[0,632],[75,730],[12,565],'132°',22,42]],'Hexagon with five angles given'),
 q27b:GD('-5 95 320 250',[['p',[[5,148],[152,105],[302,145],[292,322],[115,333],[28,252]]],['r',[5,148],[152,105],[28,252],13],['a',[152,105],[5,148],[302,145],'150°',22,40],['a',[302,145],[152,105],[292,322],'x°',24,40],['a',[292,322],[302,145],[115,333],'x°',24,40],['a',[115,333],[292,322],[28,252],'130°',24,44],['a',[28,252],[115,333],[5,148],'150°',24,44]],'Hexagon with a right angle, 150°, x°, x°, 130° and 150°'),
 we56:GD('0 0 300 175',[['p',[[30,20],[270,20],[270,150],[30,150]],'rgba(208,189,191,.2)'],['l',[30,20],[270,150]],['t',[18,12],'A',14],['t',[282,12],'B',14],['t',[282,160],'C',14],['t',[18,160],'D',14],['t',[10,85],'7.5',14],['t',[150,166],'11.3',14],['r',[30,150],[30,20],[270,150]]],'Rectangle ABCD, 7.5 cm by 11.3 cm, with diagonal AC'),
 cyp1:(()=>{const T=[60,28],V=[208,77],W=[65,160],E=[25,16],P=[62.9,104.6],Q=[145.8,56.4];return GD('0 5 230 170',[['l',E,V],['l',T,W],['l',W,V,{arrow:1}],['l',P,Q,{arrow:1}],['a',T,E,W,'113°',20,36],['a',V,T,W,'48°',26,44],['a',P,T,Q,'a°',18,32]],'Triangle with exterior angle 113°, angle 48° and angle a°');})(),
 cyp6:GD('0 0 220 140',[['l',[20,70],[20,133]],['l',[20,133],[67,133]],['l',[20,70],[67,133]],['l',[20,70],[212,20]],['l',[67,133],[212,20]],['r',[20,133],[20,70],[67,133],9],['r',[67,133],[20,70],[212,20],9],['t',[10,102],'8',14],['t',[44,148],'6',14],['t',[33,100],'x',14],['t',[112,36],'26',14],['t',[150,90],'y',14]],'Two right-angled triangles with sides 8, 6, x, 26 and y')
};

const TOPICS5=[
{id:'5.0',title:'Warm-up: Getting started',src:'Chapter 5 Introduction',
 goals:['remember the angle facts you already know','remember the names of angle pairs on parallel lines'],
 hook:{q:'Islamic patterns are made from polygons. What shapes can you spot in a tiled pattern?',a:'Squares, hexagons, triangles, stars… In this chapter you learn the angle rules that make these patterns fit together perfectly.'},
 big:'Angles on a straight line add to 180°. Angles in a triangle add to 180°. Angles in a quadrilateral add to 360°.',
 steps:[
 {t:'Angle facts to remember',refresh:true,body:`<div class="scrollx"><table class="dt"><tr><th>Angles on a straight line</th><td>add to 180°</td></tr><tr><th>Angles around a point</th><td>add to 360°</td></tr><tr><th>Angles in a triangle</th><td>add to 180°</td></tr><tr><th>Angles in a quadrilateral</th><td>add to 360°</td></tr></table></div>
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>Two angles of a quadrilateral are 70° and one is 80°. The fourth is 360° − (70° + 70° + 80°) = 140°.</p></div>`,
  vis:'trisum',check:C('Three angles of a quadrilateral are 90°, 90° and 100°. What is the fourth?',['80°','90°','180°','100°'],0,'360 − 280 = 80°.')},
 {t:'The exterior angle of a triangle',refresh:true,body:`<p>The outside angle of a triangle equals the two inside angles opposite it added together.</p>${D5.gs2}
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>x = 35 + 27 = 62°</p></div>`,
  check:C('A triangle has angles 50° and 60°. What is the exterior angle at the third corner?',['70°','110°','130°','120°'],1,'50 + 60 = 110°. (The inside angle there is 70°, and 180 − 70 = 110.)')},
 {t:'Angles on parallel lines',refresh:true,body:`${D5.gs3}<ul><li><b>Corresponding</b> angles are equal (F shape): a and d, b and e, c and f.</li><li><b>Alternate</b> angles are equal (Z shape): c and d.</li><li><b>Vertically opposite</b> angles are equal (X shape): a and c, d and f.</li></ul>`,
  vis:'parallel',check:C('In the diagram, which angle is alternate to c?',['a','b','d','f'],2,'c and d make a Z shape, so they are alternate angles.')}
 ],
 mistakes:[['Adding quadrilateral angles to 180°','A quadrilateral\'s angles add to 360°.'],['Mixing up corresponding and alternate','Corresponding: F shape. Alternate: Z shape.']],
 bq:[
  Q('Getting started · Question 1','Two angles of a quadrilateral are 70° and one angle is 80°. Work out the fourth angle.','140°'),
  Q('Getting started · Question 2','Work out the value of x.'+D5.gs2,'62°'),
  Q('Getting started · Question 3','From this diagram, give an example of'+D5.gs3+subs([['a','two corresponding angles'],['b','two alternate angles'],['c','two vertically opposite angles']]),subs([['a','a and d, or b and e, or c and f'],['b','c and d'],['c','a and c, or d and f']])),
  Q('Getting started · Question 4','A triangle has angles a, b and c. A line through the top corner is parallel to the bottom side. Use this to explain why a + b + c = 180°.','The angle next to a equals c (alternate angles), and the third angle at that point equals b (corresponding angles). The three angles on a straight line add to 180°.'),
  Q('Getting started · Question 5',subs([['a','Use a protractor to draw an angle of 75°.'],['b','Use a ruler and compasses to bisect it.'],['c','Ask a partner to check your bisection.']]),subs([['a','Your own drawing.'],['b','Each angle should be 37.5°.'],['c','Your partner\'s check.']]))
 ],checklist:[]},

{id:'5.1',title:'Calculating angles',src:'Section 5.1',
 goals:['use the properties of parallel lines to calculate angles','use the properties of triangles and quadrilaterals','use several angle properties together'],
 hook:{q:'In a big diagram with lots of missing angles, where do you even start?',a:'Find one angle you can work out straight away, using one fact. Then use that answer to unlock the next angle.'},
 big:'Work out one angle at a time. Write the reason next to each step.',
 steps:[
 {t:'One step at a time',body:`<p>Look for an angle you can find with one fact: a straight line, a triangle, a quadrilateral or parallel lines.</p>${D5.q11}
  <div class="ex"><span class="kicker">Exercise 5.1, Question 1</span><p>180 − 120 = 60° (straight line)</p><p>180 − 155 = 25° (straight line)</p><p>180 − (60 + 25) = 95° (triangle)</p></div>`,
  check:C('The exterior angle at one corner of a triangle is 120°. What is the inside angle there?',['120°','60°','30°','240°'],1,'Angles on a straight line: 180 − 120 = 60°.')},
 {t:'Worked example 5.1',body:`${D5.we51}<div class="ex"><span class="kicker">Worked example 5.1</span><p>x = 180 − 118 = 62° (straight line)</p><p>Angle C of the quadrilateral = 360 − (62 + 80 + 134) = 84°</p><p>Angle DCF = x = 62° (alternate angles)</p><p>y = 180 − (84 + 62) = 34 (straight line at C)</p></div>`,
  check:C('In Worked example 5.1, why is angle DCF equal to x?',['Corresponding angles','Alternate angles','Vertically opposite'],1,'AD and EF are parallel, and DC makes a Z shape: alternate angles.')},
 {t:'Isosceles triangles hide equal angles',body:`<p>Two equal sides mean two equal angles. Look for the little tick marks.</p>${D5.q12}
  <div class="ex"><span class="kicker">Exercise 5.1, Question 2</span><p>AB = AC, so angle ACB = 72°. Then x = 180 − 72 − 72 = 36.</p><p>AC = AD, so the two base angles of triangle ACD are equal: y = (180 − 80) ÷ 2 = 50.</p></div>`,
  vis:'isos',check:C('An isosceles triangle has a top angle of 80°. What is each base angle?',['50°','100°','80°','40°'],0,'(180 − 80) ÷ 2 = 50°.')},
 {t:'Algebra with angles',body:`<div class="ex"><span class="kicker">Exercise 5.1, Question 4</span><p>A quadrilateral has angles x°, (x + 10)°, (x + 20)° and (x + 30)°.</p><p>4x + 60 = 360</p><p>4x = 300, so x = 75</p></div>`,
  check:C('Check: are 75, 85, 95 and 105 a correct set of quadrilateral angles?',['Yes, they add to 360','No'],0,'75 + 85 + 95 + 105 = 360.')},
 {t:'Circles: radii make isosceles triangles',body:`${D5.q17}<div class="ex"><span class="kicker">Exercise 5.1, Question 7</span><p>OA = OB (radii), so angle OAB = (180 − 72) ÷ 2 = 54°</p><p>Angle BOC = 180 − 72 = 108°, so angle OCB = (180 − 108) ÷ 2 = 36°</p><p>Angle ABC = 54 + 36 = 90°</p></div>`,
  check:C('Why is triangle AOB isosceles?',['OA and OB are both radii','It has a right angle','AB is a diameter'],0,'Every radius of a circle is the same length.')}
 ],
 mistakes:[['Forgetting to give reasons','Write the angle fact next to each step, for example "alternate angles".'],['Using 180° for a quadrilateral','Quadrilateral angles add to 360°.']],
 bq:[
  Q('Exercise 5.1 · Question 1','Work out the angles of this triangle.'+D5.q11,'60°, 25°, 95°'),
  Q('Exercise 5.1 · Question 2','In this diagram, AB = AC = AD.'+D5.q12+subs([['a','Calculate x and y.'],['b','Work out angle C of quadrilateral ABCD.'],['c','Show that the four angles of the quadrilateral add to 360°.']]),subs([['a','x = 36, y = 50'],['b','122°'],['c','116° + 72° + 122° + 50° = 360°']])),
  Q('Exercise 5.1 · Question 3','Calculate angles a, b, c and d.'+D5.q13,'a = 40°, b = 30°, c = 70°, d = 120°'),
  Q('Exercise 5.1 · Question 4','The angles of a quadrilateral are x°, (x + 10)°, (x + 20)° and (x + 30)°. Work out the value of x.','75'),
  Q('Exercise 5.1 · Question 5',D5.q15+subs([['a','What type of quadrilateral is ABCD? Give a reason.'],['b','Work out the angles of ABCD.']]),subs([['a','A trapezium: it has one pair of parallel sides.'],['b','A = 60°, B = 120°, C = 135°, D = 45°']])),
  Q('Exercise 5.1 · Question 6','ABCD is a kite. Work out the angles of ABCD.'+D5.q16,'C = 40°, B = D = 100°, A = 120°'),
  Q('Exercise 5.1 · Question 7','O is the centre of the circle. OA, OB and OC are radii. Angle AOB = 72°.'+D5.q17+'Work out, giving reasons:'+subs([['a','angle OAB'],['b','angle OCB'],['c','angle ABC']]),subs([['a','54° (triangle AOB is isosceles)'],['b','36° (angle BOC is 108° and triangle OBC is isosceles)'],['c','90° = 54° + 36°']])),
  Q('Exercise 5.1 · Question 8','Work out the values of x and y. Justify your answers.'+D5.q18,'x = 65° (angles on a straight line). y = 45°: 115° (corresponding angles) − 70° (alternate angles).'),
  Q('Exercise 5.1 · Question 9','Work out the value of x. Then discuss with a partner how you each solved it.'+D5.q19,'The course does not print a number for this question, only "Learner\'s own answer" for the discussion. Check your answer with your teacher.'),
  Q('Exercise 5.1 · Question 10','ACE is a straight line.'+D5.q110+subs([['a','Calculate angle BAD.'],['b','Show that the angles of ABCD add to 360°.']]),subs([['a','45° + 51° = 96°'],['b','96° + 65° + 127° + 72° = 360°']]))
 ],checklist:['I can find angles using parallel lines.','I can use triangle and quadrilateral angle sums.','I give a reason for each step.']},

{id:'5.2',title:'Interior angles of polygons',src:'Section 5.2',
 goals:['derive and use a formula for the sum of the interior angles of a polygon','work out the interior angles of regular polygons'],
 hook:{q:'A pentagon has five angles. Without measuring, can you find what they add up to?',a:'Yes! Split it into 3 triangles from one corner: 3 × 180° = 540°.'},
 big:'A polygon with n sides splits into (n − 2) triangles, so its angles add to (n − 2) × 180°.',
 steps:[
 {t:'Split it into triangles',body:`<p>From one corner, join to every other corner. A pentagon splits into 3 triangles.</p>
  <div class="ex"><span class="kicker">From the book</span><p>Sum of the pentagon's angles = 3 × 180° = 540°</p><p>This is true for <b>any</b> pentagon.</p></div>`,
  vis:'polysum',check:C('How many triangles does a hexagon split into from one corner?',['6','5','4','3'],2,'A hexagon has 6 sides: 6 − 2 = 4 triangles.')},
 {t:'The formula',body:`<div class="scrollx"><table class="dt"><tr><th>Polygon</th><th>Sides</th><th>Sum of angles</th></tr><tr><td>triangle</td><td>3</td><td>180°</td></tr><tr><td>quadrilateral</td><td>4</td><td>360°</td></tr><tr><td>pentagon</td><td>5</td><td>540°</td></tr><tr><td>hexagon</td><td>6</td><td>720°</td></tr><tr><td>octagon</td><td>8</td><td>1080°</td></tr><tr><td>decagon</td><td>10</td><td>1440°</td></tr></table></div>
  <div class="bigm">sum = (n − 2) × 180°</div><p class="tiny">From Exercise 5.2, Question 9.</p>`,
  vis:'polysum',check:C('What do the angles of a nonagon (9 sides) add up to?',['1080°','1260°','1440°','1620°'],1,'(9 − 2) × 180 = 7 × 180 = 1260°.')},
 {t:'Find a missing angle',body:`${D5.q21}<div class="ex"><span class="kicker">Exercise 5.2, Question 1</span><p>Pentagon: angles add to 540°</p><p>120 + 85 + 100 + 125 = 430</p><p>Missing angle = 540 − 430 = 110°</p></div>`,
  check:C('Four angles of a pentagon are 125° each. What is the fifth?',['40°','55°','125°','35°'],0,'540 − 4 × 125 = 540 − 500 = 40°. This is Question 2.')},
 {t:'Regular polygons',body:`<p>In a <span class="kw">regular polygon</span>, all the sides are equal and all the angles are equal. Divide the sum by the number of angles.</p>
  <div class="ex"><span class="kicker">From the book</span><p>Regular pentagon: 540 ÷ 5 = 108°</p></div>
  <div class="ex"><span class="kicker">Exercise 5.2, Questions 6, 10 and 11</span><p>Regular hexagon: 720 ÷ 6 = 120° &nbsp; Regular octagon: 1080 ÷ 8 = 135° &nbsp; Regular decagon: 1440 ÷ 10 = 144°</p></div>`,
  vis:'polysum',check:C('What is each angle of a regular octagon?',['120°','135°','144°','108°'],1,'1080 ÷ 8 = 135°.')},
 {t:'Shapes meeting at a point',body:`<p>Angles around a point add to 360°. Shapes fit together without gaps (a <b>tessellation</b>) only if their angles at each point add to 360°.</p>
  <div class="ex"><span class="kicker">Exercise 5.2, Questions 12 and 13</span><p>2 squares + 3 equilateral triangles: 90 + 90 + 60 + 60 + 60 = 360 ✓</p><p>Regular pentagons can't tessellate: 108° is not a factor of 360°.</p><p>Two octagons and a square: 135 + 135 + 90 = 360 ✓</p></div>`,
  vis:'tess',check:C('Can regular hexagons tessellate?',['Yes: 3 × 120° = 360°','No'],0,'Three hexagons meet at each point: 120 + 120 + 120 = 360.')}
 ],
 mistakes:[['Sum of angles = n × 180','It is (n − 2) × 180: a pentagon is 3 triangles, not 5.'],['Using the regular polygon angle for an irregular shape','Only a regular polygon has all its angles equal.']],
 bq:[
  Q('Exercise 5.2 · Question 1','Work out the missing interior angle of this pentagon.'+D5.q21,'110°'),
  Q('Exercise 5.2 · Question 2','Four angles of a pentagon are 125° each. Work out the fifth angle.','40°'),
  Q('Exercise 5.2 · Question 3','Two angles of a pentagon are 112° each and two are 90° each. Calculate the fifth angle.','136°'),
  Q('Exercise 5.2 · Question 4',D5.q24+subs([['a','Work out the value of x.'],['b','Work out the largest angle of the pentagon.']]),subs([['a','103'],['b','128°']])),
  Q('Exercise 5.2 · Question 5','The angles of a pentagon are y°, (y + 10)°, (y + 20)°, (y + 30)° and (y + 40)°.'+subs([['a','Work out y.'],['b','Work out the largest angle.']]),subs([['a','88'],['b','128°']])),
  Q('Exercise 5.2 · Question 6',subs([['a','Draw a hexagon.'],['b','By joining vertices, split it into triangles.'],['c','Show that its interior angles add to 720°.'],['d','How big is each angle of a regular hexagon?']]),subs([['a','Your own drawing.'],['b','A hexagon split into four triangles.'],['c','4 × 180° = 720°'],['d','120°']])),
  Q('Exercise 5.2 · Question 7',subs([['a','Calculate the missing angle of this hexagon.'+D5.q27a],['b','Calculate the value of x.'+D5.q27b]]),subs([['a','109°'],['b','100']])),
  Q('Exercise 5.2 · Question 8','Work out the sum of the interior angles of'+subs([['a','an octagon (8 sides)'],['b','a decagon (10 sides)']])+'Justify your answers.',subs([['a','Six triangles: 6 × 180° = 1080°'],['b','Eight triangles: 8 × 180° = 1440°']])),
  Q('Exercise 5.2 · Question 9',subs([['a','Complete the table for triangle (3), quadrilateral (4, 360°), pentagon, hexagon, octagon and decagon (10).'],['b','Derive a formula for the sum of the interior angles of a polygon with n sides.'],['c','A nonagon has 9 sides. Show your formula gives the correct answer.']]),subs([['a','180°, 360°, 540° (5 sides), 720° (6 sides), 1080° (8 sides), 1440°'],['b','Sum = (n − 2) × 180°'],['c','7 × 180° = 1260°, which is correct because there are seven triangles.']])),
  Q('Exercise 5.2 · Question 10',subs([['a','7 of the interior angles of an octagon are 140° each. Work out the eighth.'],['b','Work out the interior angle of a regular octagon.']]),subs([['a','100°'],['b','135°']])),
  Q('Exercise 5.2 · Question 11','How big is each interior angle of a regular decagon?','144°'),
  Q('Exercise 5.2 · Question 12',subs([['a','Show that 2 squares and 3 equilateral triangles can meet at one point.'],['b','Draw a different way for them to meet at one point (sides the same length).'],['c','Can you find a third way? Give a reason.']]),subs([['a, b','There are two ways: the two squares side by side with the three triangles together, or the squares separated by one triangle on one side and two on the other. Either can be drawn reflected.'],['c','No other way: either the squares are next to each other, or they have one triangle between them on one side and two on the other.']])),
  Q('Exercise 5.2 · Question 13 (Think like a mathematician)','A tessellation is an arrangement of shapes that completely covers a space.'+subs([['a','Draw a tessellation of equilateral triangles.'],['b','Draw a tessellation of regular hexagons.'],['c','Explain why regular pentagons cannot tessellate.'],['d','Draw a tessellation of squares and equilateral triangles. Is there more than one way?'],['e','Draw a tessellation using regular octagons and squares.'],['f','What other tessellations can you draw?'],['g','A pentagon can also be split into 5 triangles from a point inside it. Can you use this to find the sum of its angles?']]),subs([['a, b','Your own drawings.'],['c','108° is not a factor of 360°.'],['d','Yes: tessellations based on the two arrangements in Question 12.'],['e','Two octagons (135° each) and one square (90°) at every point.'],['f','Your own answer.'],['g','5 × 180 − 360 = 540°: subtract the 360° around the centre point. Same answer.']]))
 ],checklist:['I can use (n − 2) × 180° to find the sum of the angles.','I can find a missing angle in a polygon.','I can find each angle of a regular polygon.']},

{id:'5.3',title:'Exterior angles of polygons',src:'Section 5.3',
 goals:['learn the sum of the exterior angles of a polygon','work out and use the exterior angles of regular polygons'],
 hook:{q:'Walk all the way round a pentagon and end facing the way you started. How far have you turned?',a:'One full turn: 360°. Each corner turn is an exterior angle, so the exterior angles of any polygon add to 360°.'},
 big:'The exterior angles of any polygon add to 360°. For a regular polygon, each exterior angle is 360° ÷ n.',
 steps:[
 {t:'Walking round a polygon',body:`<p>An <span class="kw">exterior angle of a polygon</span> is the angle you turn through at a corner when you walk round the shape.</p>
  <div class="ex"><span class="kicker">From the book</span><p>Walk round pentagon ABCDE from P. You turn a° at A, b° at B, and so on. Back at P you have turned one whole turn.</p><p>a + b + c + d + e = 360°</p></div><p>There is nothing special about a pentagon: this works for every polygon.</p>`,
  vis:'extwalk',check:C('What do the exterior angles of a hexagon add up to?',['720°','360°','540°','180°'],1,'Any polygon: 360°.')},
 {t:'Interior + exterior = 180°',body:`<p>At each corner, the inside angle and the outside angle make a straight line.</p><div class="bigm">interior + exterior = 180°</div>
  <div class="ex"><span class="kicker">Exercise 5.3, Question 7</span><p>Exterior angle 40°, so interior angle 180 − 40 = 140°</p></div>`,
  vis:'extwalk',check:C('The exterior angle is 30°. What is the interior angle?',['60°','150°','330°','120°'],1,'180 − 30 = 150°.')},
 {t:'Regular polygons: 360 ÷ n',body:`<div class="bigm">exterior angle = 360° ÷ n</div>
  <div class="scrollx"><table class="dt"><tr><th>Regular polygon</th><th>Sides</th><th>Exterior angle</th></tr><tr><td>equilateral triangle</td><td>3</td><td>120°</td></tr><tr><td>square</td><td>4</td><td>90°</td></tr><tr><td>pentagon</td><td>5</td><td>72°</td></tr><tr><td>hexagon</td><td>6</td><td>60°</td></tr><tr><td>octagon</td><td>8</td><td>45°</td></tr><tr><td>decagon</td><td>10</td><td>36°</td></tr></table></div>`,
  vis:'extwalk',check:C('What is the exterior angle of a regular 12-sided polygon?',['30°','36°','15°','150°'],0,'360 ÷ 12 = 30°.')},
 {t:'Worked example 5.2: find the number of sides',body:`<div class="ex"><span class="kicker">Worked example 5.2</span><p>The exterior angle of a regular polygon is 36°. How many sides does it have?</p><p>All the exterior angles are 36° and they add to 360°.</p><p>Number of sides = 360 ÷ 36 = 10</p></div>`,
  check:C('A regular polygon has an exterior angle of 24°. How many sides?',['12','15','18','24'],1,'360 ÷ 24 = 15. This is Question 9.')},
 {t:'Missing exterior angles',body:`<div class="ex"><span class="kicker">Exercise 5.3, Question 2</span><p>A triangle has exterior angles 136°, 125° and a°.</p><p>a = 360 − (136 + 125) = 99°</p></div>
  <div class="ex"><span class="kicker">Exercise 5.3, Question 12</span><p>Three identical regular polygons meet round an equilateral triangle: interior angle = (360 − 60) ÷ 2 = 150°, exterior = 30°, sides = 360 ÷ 30 = 12</p></div>`,
  check:C('A quadrilateral has exterior angles 103°, 55° and 90°. What is the fourth?',['112°','122°','102°','68°'],0,'360 − 248 = 112°.')}
 ],
 mistakes:[['Exterior angles of a hexagon add to 720°','The exterior angles of every polygon add to 360°.'],['Number of sides = 360 ÷ interior angle','Use the exterior angle: 360 ÷ exterior.']],
 bq:[
  Q('Exercise 5.3 · Question 1',subs([['a','Draw a hexagon.'],['b','Draw its exterior angles.'],['c','Explain why they add to 360°.']]),'Your own drawing. Walking round the hexagon you turn through each exterior angle in turn, and the total is one full turn: 360°.'),
  Q('Exercise 5.3 · Question 2','Work out the lettered angles.'+subs([['a','A triangle with exterior angles 136°, 125° and a°'],['b','A quadrilateral with exterior angles 103°, 55°, 90° (a right angle) and b°'],['c','A pentagon with exterior angles 80°, 30°, 45°, 80° and c°']]),'a = 99°, b = 112°, c = 125°'),
  Q('Exercise 5.3 · Question 3',subs([['a','When two sides at a corner are both extended, there are two exterior angles at that corner. Are they equal? Give a reason.'],['b','In a quadrilateral, four exterior angles are drawn, but not all on the same side. Do they add to 360°? Give a reason.']]),subs([['a','Yes: vertically opposite angles.'],['b','Yes. The vertically opposite angles are the same as the ones you turn through walking round.']])),
  Q('Exercise 5.3 · Question 4','What are the exterior angles of'+subs([['a','an equilateral triangle'],['b','a square'],['c','a regular pentagon?']]),subs([['a','120°'],['b','90°'],['c','72°']])),
  Q('Exercise 5.3 · Question 5',subs([['a','What is the sum of the exterior angles of an octagon?'],['b','Work out the exterior angle of a regular octagon.']]),subs([['a','360°'],['b','360 ÷ 8 = 45°']])),
  Q('Exercise 5.3 · Question 6',subs([['a','Complete the table of exterior angles for regular polygons with 3, 4, 5, 6, 8 and 10 sides.'],['b','Derive a formula for the exterior angle of a regular polygon with n sides.'],['c','Use it for i 12 sides, ii 20 sides.']]),subs([['a','120°, 90°, 72°, 60°, 45°, 36°'],['b','360 ÷ n degrees'],['c','i 30° &nbsp; ii 18°']])),
  Q('Exercise 5.3 · Question 7','The exterior angle of a regular polygon is 40°.'+subs([['a','Work out the number of sides.'],['b','Write the interior angle.']]),subs([['a','9'],['b','140°']])),
  Q('Exercise 5.3 · Question 8',subs([['a','Work out the interior angle of a regular polygon when the exterior angle is i 30°, ii 20°, iii 10°.'],['b','Work out the number of sides of each.']]),subs([['a','i 150° &nbsp; ii 160° &nbsp; iii 170°'],['b','i 12 &nbsp; ii 18 &nbsp; iii 36']])),
  Q('Exercise 5.3 · Question 9','Part of a regular polygon is shown. Its exterior angle is 24°. How many sides does it have?','15 sides'),
  Q('Exercise 5.3 · Question 10','Work out the number of sides of a regular polygon when the exterior angle is'+subs([['a','45°'],['b','30°'],['c','18°'],['d','15°']]),subs([['a','8'],['b','12'],['c','20'],['d','24']])),
  Q('Exercise 5.3 · Question 11','Two regular octagons meet at corner B. A is a corner of one octagon and C is a corner of the other.'+subs([['a','Show that angle ABC is a right angle.'],['b','Draw four regular octagons arranged around a square.']]),subs([['a','360 − 2 × 135 = 90°'],['b','Your own drawing.']])),
  Q('Exercise 5.3 · Question 12','Three identical regular polygons are joined round an equilateral triangle. Work out the number of sides of each polygon. Show how you get your answer.','(360 − 60) ÷ 2 = 150° is the interior angle. The exterior angle is 180 − 150 = 30°. The number of sides is 360 ÷ 30 = 12.'),
  Q('Exercise 5.3 · Question 13 (Think like a mathematician)',subs([['a','Show that a regular polygon can have an interior angle of 168° or 170°, but not 169°.'],['b','Each interior angle is 180 − '+F(360,'n')+' (1). The sum is (n − 2) × 180, so each angle is (n − 2) × 180 ÷ n (2). Do formulae (1) and (2) give the same answers?']]),'The course says "Answers will vary", and its reflection notes that the formulae do agree: it is easier to see if you write (n − 2) × 180 ÷ n as (180n − 360) ÷ n.')
 ],checklist:['I know the exterior angles of a polygon add to 360°.','I can find the exterior angle of a regular polygon.','I can find the number of sides from the exterior angle.']},

{id:'5.4',title:'Constructions',src:'Section 5.4',
 goals:['construct angles of 60°, 45° and 30°','use a circle to draw a regular polygon'],
 hook:{q:'Can you draw a perfect 60° angle without a protractor?',a:'Yes, with just a ruler and compasses. Equal arcs make an equilateral triangle, and every angle in it is 60°.'},
 big:'Compasses copy lengths exactly. Equal lengths make equilateral triangles (60°), perpendicular bisectors make 90°, and bisecting halves any angle.',
 steps:[
 {t:'Constructing 60°',body:`<div class="ex"><span class="kicker">Worked example 5.5</span><p>Draw a line segment AB.</p><p>Open the compasses to the length of AB.</p><p>Draw arcs from A and from B. They cross at C.</p><p>Join A to C: angle CAB is 60°. Join B to C: angle CBA is 60°.</p></div>`,
  vis:'construct',check:C('Why is angle CAB exactly 60°?',['Triangle ABC is equilateral','AB is a diameter','It is a right angle'],0,'AC, BC and AB all have the same length, so all three angles are 60°.')},
 {t:'Constructing 45° and 30°',body:`<div class="ex"><span class="kicker">Worked example 5.4</span><p>Draw a line segment and its perpendicular bisector.</p><p>Bisect one of the right angles. This gives two angles of 45°.</p></div>
  <div class="plain"><span class="kicker">And 30°</span><p>Construct 60°, then bisect it (Exercise 5.4, Question 1).</p></div>`,
  vis:'construct2',check:C('How do you get 15°?',['Bisect 30°','Bisect 45°','Bisect 60°'],0,'15 is half of 30. This is Question 8b.')},
 {t:'Inscribe a square in a circle',body:`<p>To <span class="kw">inscribe</span> a shape means to draw it inside a circle with every corner on the circle.</p>
  <div class="ex"><span class="kicker">Worked example 5.3</span><p>Draw a circle and a diameter.</p><p>Construct the perpendicular bisector of the diameter. (Tip: put the compass point on the end of the diameter.)</p><p>The four points where the diameters meet the circle are the corners of a square.</p></div>`,
  vis:'inscribe',check:C('In a circle of radius 6 cm, how long is each side of the inscribed square?',['6 cm','8.5 cm','12 cm','4 cm'],1,'Check your progress, Question 4: each side should be 8.5 cm.')},
 {t:'Inscribe a hexagon and an octagon',body:`<div class="ex"><span class="kicker">Exercise 5.4, Question 9</span><p>Keep the compasses open at the radius. Step round the circle: you get 6 points. Join them to make a regular hexagon with sides equal to the radius.</p></div>
  <div class="ex"><span class="kicker">Exercise 5.4, Question 4</span><p>Draw two perpendicular diameters, then bisect the right angles to get four diameters. Join the 8 ends: a regular octagon.</p></div>`,
  vis:'inscribe2',check:C('Why do six radius-length steps fit exactly round a circle?',['Each step makes an equilateral triangle with the centre: 6 × 60° = 360°','Because 6 is even'],0,'Each side of the hexagon is a radius, so each triangle with the centre is equilateral.')}
 ],
 mistakes:[['Changing the compass width halfway through','Keep the compasses the same for arcs that must be equal.'],['Rubbing out construction arcs','Leave the arcs: they show your method.']],
 bq:[
  Q('Exercise 5.4 · Question 1',subs([['a','Construct an angle of 60°.'],['b','Bisect it to make 30°.'],['c','Check with a protractor.']]),'All the answers in this exercise are drawings. Check your accuracy by measuring, or ask a partner to measure.'),
  Q('Exercise 5.4 · Question 2','Construct an equilateral triangle with sides 6 cm. Check it with a ruler and protractor.','Your own drawing: every side 6 cm and every angle 60°.'),
  Q('Exercise 5.4 · Question 3','Draw a circle with radius 4 cm. Inscribe a square in it. Measure the sides of your square.','Your own drawing.'),
  Q('Exercise 5.4 · Question 4',subs([['a','Construct two perpendicular diameters in a circle.'],['b','Construct a diameter bisecting each of them.'],['c','Join the ends to form a regular octagon.'],['d','What is the interior angle of a regular octagon?'],['e','Ask a partner to check the sides and angles.']]),'Your own drawing. A regular octagon has interior angles of 135° (Section 5.2).'),
  Q('Exercise 5.4 · Question 5','Construct a triangle with angles 30°, 60° and 90°. Check: the longest side should be double the shortest side.','Your own drawing.'),
  Q('Exercise 5.4 · Question 6','Construct an equilateral triangle. Use it to construct a triangle with angles 30°, 30° and 120°.','Your own drawing.'),
  Q('Exercise 5.4 · Question 7','O is the centre of a circle. OAB and OCB are equilateral triangles, with A, B and C on the circle.'+subs([['a','Construct a copy.'],['b','Extend it to inscribe a regular hexagon.'],['c','What size are the angles of a regular hexagon?'],['d','Ask a partner to check.']]),'Your own drawing. A regular hexagon\'s angles are 120°.'),
  Q('Exercise 5.4 · Question 8','Use a ruler and compasses to construct angles of'+subs([['a','120°'],['b','15°']]),'Your own drawings.'),
  Q('Exercise 5.4 · Question 9','Draw a circle of radius 6 cm. Mark P on it. With the compass point on P, mark arcs of radius 6 cm on the circle, then keep going from each new point until you have six points. Join them. Check that the hexagon is regular with sides of 6 cm.','Your own drawing.'),
  Q('Exercise 5.4 · Question 10','Construct a copy of'+subs([['a','a large equilateral triangle split into four identical equilateral triangles (join the midpoints of its sides)'],['b','a right-angled triangle made of four identical triangles with angles 30°, 60° and 90°']]),'Your own drawings.'),
  Q('Exercise 5.4 · Question 11','Draw a large circle and inscribe a regular dodecagon (12 sides). What is each angle? Use this to check your drawing.','Your own drawing. Think about different ways to construct it and which is more accurate. Each angle is (12 − 2) × 180 ÷ 12 = 150°.'),
  Q('Exercise 5.4 · Question 12','Construct copies of these patterns. How did you do it? Is there a better way?'+subs([['a','A six-pointed star made of two overlapping equilateral triangles (rotational symmetry of order 6)'],['b','An octagon divided by two horizontal and two vertical lines (rotational symmetry of order 4)']]),'Your own drawings.'),
  Q('Exercise 5.4 · Question 13','Construct a copy of each rhombus: one with angles 60°, 120°, 60°, 120°, and one with angles 30°, 150°, 30°, 150°. Ask a partner to check.','Your own drawings.')
 ],checklist:['I can construct 60°, 30° and 45° angles.','I can inscribe a square and a hexagon in a circle.']},

{id:'5.5',title:'Pythagoras\' theorem',src:'Section 5.5',
 goals:['learn the relationship between the three sides of a right-angled triangle','use two sides to calculate the third side'],
 hook:{q:'How can a builder make a perfect right angle with just a tape measure?',a:'The 3-4-5 rule: mark a triangle with sides 3 m, 4 m and 5 m. The angle between the 3 m and 4 m sides is a right angle.'},
 big:'In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a² + b² = c².',
 steps:[
 {t:'The hypotenuse',body:`<p>The <span class="kw">hypotenuse</span> is the longest side of a right-angled triangle. It is always <b>opposite the right angle</b>.</p>${RT('a','b','c')}<p class="tiny">c is the hypotenuse.</p>`,
  check:C('Which side is the hypotenuse?',['The shortest side','The side opposite the right angle','The bottom side'],1,'The hypotenuse is opposite the right angle, and it is the longest side.')},
 {t:'The 3-4-5 triangle',body:`<div class="ex"><span class="kicker">From the book</span><p>3² = 9, 4² = 16 and 5² = 25</p><p>9 + 16 = 25, so 3² + 4² = 5²</p></div><div class="bigm">a² + b² = c²</div>
  <p>This is <span class="kw">Pythagoras' theorem</span>. Pythagoras was born on the Greek island of Samos and wrote a proof over 2500 years ago.</p>`,
  vis:'pyth',check:C('Is a triangle with sides 6, 8 and 10 right-angled?',['Yes: 36 + 64 = 100','No'],0,'6² + 8² = 100 = 10².')},
 {t:'Finding the hypotenuse: add',body:`${D5.we56}<div class="ex"><span class="kicker">Worked example 5.6</span><p>AC is the hypotenuse of triangle ADC. Call it x.</p><p>x² = 7.5² + 11.3² = 183.94</p><p>x = ${SQ('183.94')} = 13.6 cm to 1 d.p.</p></div><p class="tiny">${SQ('183.94')} is irrational, so round it.</p>`,
  vis:'pyth',check:C('Legs 5 cm and 12 cm. How long is the hypotenuse?',['17 cm','13 cm','7 cm','169 cm'],1,'25 + 144 = 169, and √169 = 13.')},
 {t:'Finding a shorter side: subtract',body:`${RT('3.5','a','6.0')}
  <div class="ex"><span class="kicker">Worked example 5.7</span><p>Ari says a² = 6.0² + 3.5² = 48.25, so a = 6.9. He is wrong: the hypotenuse is the 6.0 cm side.</p><p>a² + 3.5² = 6.0²</p><p>a² = 6.0² − 3.5² = 23.75</p><p>a = ${SQ('23.75')} = 4.9 cm to 1 d.p.</p></div>`,
  vis:'pythleg',check:C('Hypotenuse 15 cm, one side 9 cm. Find the other side.',['12 cm','17.5 cm','6 cm','24 cm'],0,'15² − 9² = 225 − 81 = 144, √144 = 12.')},
 {t:'Pythagoras in real life',body:`<div class="ex"><span class="kicker">Exercise 5.5, Question 7</span><p>A 3.50 m ladder, foot 0.91 m from the wall:</p><p>height = ${SQ('3.50² − 0.91²')} = 3.38 m</p></div>
  <div class="ex"><span class="kicker">Exercise 5.5, Question 6</span><p>A TV screen 70 cm wide and 39 cm high: diagonal = ${SQ('39² + 70²')} = 80 cm</p></div>`,
  check:C('A ladder leans on a wall. Which side is the hypotenuse?',['The wall','The ground','The ladder'],2,'The ladder is opposite the right angle between the wall and the ground.')}
 ],
 mistakes:[['Adding when the hypotenuse is given','If you know the hypotenuse, subtract: a² = c² − b².'],['Forgetting the square root','After c² = 169, take the square root: c = 13.']],
 bq:[
  Q('Exercise 5.5 · Question 1','Calculate the length of the hypotenuse.'+subs([['a','sides 6 cm and 8 cm'],['b','sides 5 cm and 12 cm'],['c','sides 8 cm and 15 cm']]),subs([['a','10 cm'],['b','13 cm'],['c','17 cm']])),
  Q('Exercise 5.5 · Question 2','Calculate the hypotenuse, to 1 decimal place.'+subs([['a','2.5 cm and 3.5 cm'],['b','7.4 cm and 9.6 cm'],['c','13.5 cm and 4.5 cm']]),subs([['a','4.3 cm'],['b','12.1 cm'],['c','14.2 cm']])),
  Q('Exercise 5.5 · Question 3','Calculate the missing side.'+subs([['a','one side 9 cm, hypotenuse 15 cm'],['b','one side 6.4 m, hypotenuse 8.0 m'],['c','one side 40 mm, hypotenuse 85 mm']]),subs([['a','12 cm'],['b','4.8 m'],['c','75 mm']])),
  Q('Exercise 5.5 · Question 4','Calculate the missing side, to 1 decimal place.'+subs([['a','one side 4.5 cm, hypotenuse 8.0 cm'],['b','one side 8.9 cm, hypotenuse 10.2 cm'],['c','the two sides next to the right angle are 12.6 m and 4.8 m']]),subs([['a','6.6 cm'],['b','5.0 cm'],['c','13.5 m']])),
  Q('Exercise 5.5 · Question 5','You can leave answers as square roots. In a spiral of right-angled triangles, AB = BC = CD = DE = 1 unit.'+subs([['a','Calculate AC.'],['b','Calculate AD.'],['c','Calculate AE.'],['d','Show how the pattern continues.'],['e','Will there be a line of length 3? Or 4?']]),subs([['a',SQ(2)],['b',SQ(3)],['c',SQ(4)+' = 2'],['d','Your own drawing continuing the spiral.'],['e','Yes: the 3rd hypotenuse is '+SQ(4)+' = 2, the 8th is '+SQ(9)+' = 3 and the 15th is '+SQ(16)+' = 4.']])),
  Q('Exercise 5.5 · Question 6','The size of a TV screen is the length of its diagonal.'+subs([['a','A screen is 70 cm wide and 39 cm high. Show it is an 80 cm screen.'],['b','Another is 105 cm wide and 58 cm high. Calculate its size.']]),subs([['a',SQ('39² + 70²')+' = 80 cm to the nearest cm'],['b',SQ('105² + 58²')+' = 120 cm to the nearest cm']])),
  Q('Exercise 5.5 · Question 7','A 3.50 m ladder leans against a wall. Its foot is 0.91 m from the wall. How far up the wall does it reach, to the nearest centimetre?',SQ('3.50² − 0.91²')+' = 3.38 m'),
  Q('Exercise 5.5 · Question 8',subs([['a','Construct a triangle with sides 5.1 cm, 6.8 cm and 8.5 cm.'],['b','Use a calculation to show it has a right angle.'],['c','Check your drawing.']]),subs([['a','Your own drawing.'],['b','5.1² + 6.8² = 72.25 = 8.5², so it is right-angled.'],['c','Your own check.']])),
  Q('Exercise 5.5 · Question 9','Two sides of a right-angled triangle are 15 cm and 20 cm. What could the third side be? Give reasons.','Either '+SQ('15² + 20²')+' = 25 cm (if 20 cm is not the hypotenuse), or '+SQ('20² − 15²')+' = 13.2 cm to 1 d.p. (if 20 cm is the hypotenuse).'),
  Q('Exercise 5.5 · Question 10','A soccer pitch is 90 m long and 40 m wide. Zena walks from corner A to the opposite corner B round the edge.'+subs([['a','How far does she walk?'],['b','How much shorter is the straight line from A to B?']]),subs([['a','90 + 40 = 130 m'],['b','130 − '+SQ('90² + 40²')+' = 31.5 m to 1 d.p.']])),
  Q('Exercise 5.5 · Question 11','A square has sides 25 mm. A rectangle is 20 mm by 30 mm.'+subs([['a','Show they have the same perimeter.'],['b','Calculate each diagonal.'],['c','Sketch another rectangle with the same perimeter and calculate its diagonal.'],['d','Sofia says: "When a square and a rectangle have the same perimeter, the square has a smaller diagonal than the rectangle." What evidence supports this?']]),subs([['a','Square: 4 × 25 = 100 mm. Rectangle: 2 × 20 + 2 × 30 = 100 mm.'],['b','Square 35.4 mm, rectangle 36.1 mm'],['c','Your own answer.'],['d','The values support Sofia\'s conjecture. The square has the smallest diagonal for a given perimeter, and this is true for any perimeter.']])),
  Q('Exercise 5.5 · Question 12','One side of a right-angled triangle is '+SQ(17)+' units. The other two sides are whole numbers. How long are they? Is there more than one answer?','Two answers: the shorter sides are 1 and 4 (1 + 16 = 17), or the hypotenuse is 9 and the other side is 8 (81 − 64 = 17).'),
  Q('Exercise 5.5 · Question 13 (Think like a mathematician)',subs([['a','A rectangle is 7.5 by 5.5 units. Show its diagonal is '+SQ('86.5')+' units.'],['b','A rectangle is x by 5.5 units. Show its diagonal is '+SQ('x² + 30.25')+'.'],['c','A rectangle is x by y. Find a formula for its diagonal d.']]),subs([['a','7.5² + 5.5² = 86.5, so the diagonal is '+SQ('86.5')],['b','x² + 5.5² = x² + 30.25'],['c','d = '+SQ('x² + y²')]])),
  Q('Exercise 5.5 · Question 14',subs([['a','A square has sides of 7 units. Show that i its diagonal is '+SQ(98)+', ii '+SQ(98)+' = 7'+SQ(2)+'.'],['b','A square has sides of x. Show its diagonal is x'+SQ(2)+'.']]),subs([['a','i 7² + 7² = 98 &nbsp; ii '+SQ(98)+' = '+SQ('49 × 2')+' = 7'+SQ(2)],['b',SQ('x² + x²')+' = '+SQ('2x²')+' = x'+SQ(2)]]))
 ],checklist:['I can spot the hypotenuse.','I can find the hypotenuse by adding squares.','I can find a shorter side by subtracting squares.']}
];

const KEYWORDS5=[
 {id:'k51',topic:'5.2',t:'regular polygon',d:'A polygon with all sides the same length and all angles the same size.'},
 {id:'k52',topic:'5.3',t:'exterior angle of a polygon',d:'The angle between one side and the next side extended: the angle you turn at a corner.'},
 {id:'k53',topic:'5.4',t:'inscribe',d:'Draw a shape inside a circle with all its corners on the circle.'},
 {id:'k54',topic:'5.4',t:'construct (geometry)',d:'Draw accurately using a ruler and compasses.'},
 {id:'k55',topic:'5.5',t:'hypotenuse',d:'The longest side of a right-angled triangle, opposite the right angle.'},
 {id:'k56',topic:'5.5',t:'Pythagoras\' theorem',d:'In a right-angled triangle, a² + b² = c², where c is the hypotenuse.'}
];
const CYP5=[
 {p:'1',q:'Work out the value of a. Justify your answer.'+D5.cyp1,a:'a = 65°. The reason can use corresponding angles and the exterior angle of a triangle: 113 − 48 = 65.'},
 {p:'2',q:'The angles of a pentagon are x°, x°, x°, x° and (x + 10)°. Work out the largest angle.',a:'116° (x = 106)'},
 {p:'3',q:'AB, BC and CD are three sides of a regular polygon. The exterior angle at C is 36°. How many sides does the polygon have?',a:'10 sides'},
 {p:'4',q:subs([['a','Construct a square inside a circle with radius 6 cm, using only a ruler and compasses.'],['b','Measure the side of the square.']]),a:subs([['a','Your own drawing.'],['b','Each side should be 8.5 cm.']])},
 {p:'5',q:'The side of a square is 25 m. How long is the diagonal?',a:'The course accepts 35 m, 35.3 m or 35.36 m. <span class="tiny">Note: '+SQ(1250)+' = 35.355…, so to 1 decimal place it is 35.4 m.</span>'},
 {p:'6',q:'Calculate the lengths x and y.'+D5.cyp6,a:'x = 10 and y = 24'}
];
const QUIZ5=[
 C('Angles in a quadrilateral add to',['180°','360°','540°','720°'],1,'Two triangles: 2 × 180.'),
 C('A triangle\'s exterior angle equals',['the angle next to it','the two opposite inside angles added','180°'],1,'Exterior angle of a triangle.'),
 C('Alternate angles make which shape?',['F','Z','X','C'],1,'Z for alternate.'),
 C('Corresponding angles make which shape?',['F','Z','X','U'],0,'F for corresponding.'),
 C('Sum of the angles of a pentagon?',['360°','540°','720°','900°'],1,'3 × 180.'),
 C('Sum of the angles of a decagon?',['1440°','1800°','1080°','1260°'],0,'8 × 180.'),
 C('Each angle of a regular hexagon?',['108°','120°','135°','144°'],1,'720 ÷ 6.'),
 C('Exterior angles of any polygon add to',['180°','360°','540°','depends on n'],1,'One full turn.'),
 C('Exterior angle of a regular octagon?',['45°','40°','36°','135°'],0,'360 ÷ 8.'),
 C('A regular polygon has an exterior angle of 40°. Sides?',['8','9','10','12'],1,'360 ÷ 40.'),
 C('Interior angle when the exterior angle is 20°?',['160°','340°','70°','140°'],0,'180 − 20.'),
 C('Which construction gives 60°?',['An equilateral triangle with compasses','A perpendicular bisector','Bisecting 90°'],0,'Equal arcs.'),
 C('Hypotenuse with sides 8 and 15?',['17','23','13','289'],0,'64 + 225 = 289.'),
 C('Hypotenuse 10, one side 6. The other side?',['8','4','11.7','16'],0,'100 − 36 = 64.'),
 C('Is 5.1, 6.8, 8.5 right-angled?',['Yes','No'],0,'26.01 + 46.24 = 72.25 = 8.5².')
];
CHAPTERS_DATA[5]={title:'Angles',topics:TOPICS5,kw:KEYWORDS5,cyp:CYP5,quiz:QUIZ5,cypNote:'The online course does not show marks for these questions. Diagrams are redrawn from the book.'};

/* =================== CHAPTER 6 CONTENT (Statistical investigations) =================== */
const TOPICS6=[
{id:'6.0',title:'Warm-up: Getting started',src:'Chapter 6 Introduction',
 goals:['remember the three types of data','remember what a representative sample is'],
 hook:{q:'"92% of people taking vitamin pills said the pills gave them more energy." Should you believe it?',a:'Not yet! First ask: who did the survey, how big was the sample, how was it chosen, and what does "more energy" actually mean?'},
 big:'Before you believe a survey result, check who did it, how, and with what sample.',
 steps:[
 {t:'Three types of data',refresh:true,body:`<div class="scrollx"><table class="dt"><tr><th>Continuous</th><td>measured, can be any value</td><td>length or width of a car</td></tr><tr><th>Discrete</th><td>counted, whole numbers</td><td>number of doors or passenger seats</td></tr><tr><th>Categorical</th><td>words or groups</td><td>colour or manufacturer</td></tr></table></div><p class="tiny">Examples from the book's car park survey.</p>`,
  vis:'datatype',check:C('Shoe size is which type of data?',['Continuous','Discrete','Categorical'],1,'The book calls shoe sizes discrete numerical data: they come in set steps.')},
 {t:'Choosing a random sample',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>To pick 50 people from 632: give each person a number from 1 to 632.</p><p>Use a calculator or computer to generate 50 random numbers between 1 and 632.</p><p>Ignore any number that repeats.</p></div>`,
  vis:'randpick',check:C('A random number repeats. What do you do?',['Choose that person twice','Ignore it and generate another','Stop'],1,'Each person can only be in the sample once.')},
 {t:'Is this survey reliable?',refresh:true,body:`<p>The book lists survey results found online, such as "The average reading age in Britain is 9 years." Before believing one, ask:</p>
  <ul><li>Who did the survey?</li><li>How was it carried out?</li><li>How big was the sample?</li><li>How was the sample chosen? Was it representative?</li></ul>
  <div class="plain"><span class="kicker">Also check</span><p>Is someone trying to persuade you, for example to sell a product? Is the subject clearly defined: what exactly is "reading age"?</p></div>`,
  check:C('A company selling vitamin pills did the survey. Why be careful?',['They might want to persuade you to buy','The sample is too big','Vitamins are healthy'],0,'People selling a product may not be neutral.')}
 ],
 mistakes:[['Trusting any percentage you see','Check the sample size, who asked and how.'],['Height is always continuous','It can be categorical if you group people as short, average or tall.']],
 bq:[
  Q('Getting started · Question 1','You are doing a statistical survey of cars in a car park. Give two examples of'+subs([['a','continuous data'],['b','discrete data'],['c','categorical data']]),'Your own answers. The book suggests: a length or width; b number of doors or passenger seats; c colour or manufacturer.'),
  Q('Getting started · Question 2','You want to test the hypothesis that older learners in your school do more homework than younger learners. Describe two ways to choose a representative sample of 20 learners.','Your own answer. For example: using random numbers for positions on the register, or choosing a set number from each year group.'),
  Q('Getting started · Question 3','Explain how you could use random numbers to pick a sample of 50 people from 632 people.','Give each person a number. Generate 50 numbers between 1 and 632. Ignore any number that repeats.')
 ],checklist:[]},

{id:'6.1',title:'Data collection and sampling',src:'Section 6.1',
 goals:['plan how to collect data to test predictions','use data to make inferences and generalisations','compare ways to choose a sample and pick the best'],
 hook:{q:'Are taller people\'s hands bigger? How would you find out?',a:'Ask a clear question, make a prediction, decide what to measure, choose a fair sample, try it out in a small trial, then collect the data.'},
 big:'Question → prediction → decide the data → choose a sample → small trial → collect → generalise.',
 steps:[
 {t:'Questions and predictions',body:`<p>Start with statistical questions, then turn them into predictions you can test.</p>
  <div class="ex"><span class="kicker">From the book</span><p>Question: Are height and shoe size connected?</p><p>Prediction: Taller boys have a larger shoe size than shorter boys.</p><p>Question: Do people with large hands also have large feet?</p><p>Prediction: Girls with large hands also have large feet.</p></div>`,
  vis:'plan',check:C('Which of these is a prediction you can test?',['Are arm length and leg length connected?','People with long arms also have long legs.'],1,'A prediction is a statement you can check with data. A question asks.')},
 {t:'Deciding what data to collect',body:`<p>The same thing can be measured in different ways.</p>
  <div class="ex"><span class="kicker">From the book</span><p>Height: continuous if you use a tape measure, or categorical if you group people as short, average or tall.</p><p>Shoe size: discrete numerical data.</p><p>Measuring arm or leg length might make people uncomfortable, so think carefully.</p></div>`,
  vis:'datatype',check:C('Height grouped as short, average or tall is',['continuous','discrete','categorical'],2,'Groups with names are categorical.')},
 {t:'Worked example 6.1',body:`<div class="ex"><span class="kicker">Worked example 6.1</span><p>Prediction: teenagers with small feet have small hands, and teenagers with large feet have large hands.</p><p>Feet: foot length is continuous and more accurate, but measuring feet might be embarrassing. Shoe size is easy to collect.</p><p>Hands: draw round the hand on squared paper and count squares, or measure the hand span or hand length (wrist to the end of the middle finger).</p><p>Measuring a length is easier than counting squares. Do a trial with both hand span and hand length to see which works better.</p></div>`,
  vis:'hand',check:C('Why might shoe size be better than foot length here?',['It is more accurate','It is less embarrassing and easy to collect','It is continuous'],1,'The book says measuring feet might be embarrassing, so shoe size is more appropriate.')},
 {t:'Choosing a sample and trialling',body:`<p>Ways to choose a sample include names from a hat, random numbers, or taking learners from different groups in the school.</p>
  <p>Test your method in a small <b>trial</b> first. You might change your design afterwards.</p>
  <p>Then use your results to make a <b>generalisation</b>, such as "Older learners are better at estimating."</p>`,
  vis:'randpick',check:C('Why do a small trial first?',['To finish faster','To find problems and improve the design','To avoid collecting data'],1,'The book says you might want to change your design after a trial.')}
 ],
 mistakes:[['Asking a question instead of making a prediction','A prediction is a statement: "Girls with large hands also have large feet."'],['Skipping the trial','A small trial shows problems before you collect lots of data.']],
 bq:[
  Q('Exercise 6.1 · Question 1','Investigate learners\' ability to estimate (a line\'s length, an angle, items in a jar, a length of time, or something else).'+subs([['a','Write some questions about estimation.'],['b','Write some predictions to test.'],['c','Describe different ways to choose a sample.'],['d','Which sample method is best? Why?'],['e','Carry out a small trial. How could you improve it?'],['f','Make a generalisation from your trial.']]),'Your own answers. The book suggests, for example: questions such as "Can boys estimate more accurately than girls?" or "Can learners accurately estimate how long one minute is?"; predictions such as "Learners tend to underestimate one minute of time."; samples from names in a hat, random numbers or different groups in the school; generalisations such as "Older learners are better at estimating."'),
  Q('Exercise 6.1 · Question 2','Investigate learners\' attitudes to the school day (lesson length, number of lessons, breaks, start and finish times).'+subs([['a','Write some questions.'],['b','Write some predictions.'],['c','Describe ways to choose a sample.'],['d','Which is best? Why?'],['e','Carry out a small trial. How could you improve it?'],['f','Make a generalisation.']]),'Your own answers. The book suggests, for example: "Are lessons too long?", "Should school start earlier?"; predictions such as "Learners want fewer lessons in a day." or "Learners would prefer to start school one hour later."; a generalisation such as "Learners think lessons should be longer."'),
  Q('Exercise 6.1 · Question 3','Investigate news articles (readability, length, vocabulary or other aspects).'+subs([['a–f','Questions, predictions, sampling, best method, trial and generalisation, as before.'],['g','What three pieces of advice would you give someone planning a statistical investigation?']]),'Your own answers, for example about word lengths, sentence lengths, article lengths or vocabulary. Reflection: your own advice about making predictions and choosing a sample to test them.')
 ],checklist:['I can write questions and predictions.','I can decide what data to collect.','I can choose a sample and plan a trial.']},

{id:'6.2',title:'Bias',src:'Section 6.2',
 goals:['learn about sources of bias','choose an unbiased sample','spot wrong or misleading information'],
 hook:{q:'"Do you prefer the new recipe?" 85% said yes. Is the new recipe really better?',a:'Maybe not. The question suggests the answer "yes". That is bias. A fairer question is "Which drink do you prefer?"'},
 big:'A sample that does not represent the whole population is biased, and biased data can give the wrong answer.',
 steps:[
 {t:'What is bias?',body:`<p>Results are only as good as the data. A sample that does not represent the whole population is <span class="kw">biased</span>.</p>
  <div class="ex"><span class="kicker">Worked example 6.2</span><p>A survey about a new library is done in a supermarket from 09:00 to 12:00 on a Wednesday and Thursday.</p><p>Biased: few people who work during the day are there, and it may include people who never use the library.</p><p>Better: survey in different places and at different times, for example at the library on different days and times.</p></div>`,
  vis:'biasspot',check:C('Why is a weekday-morning survey biased?',['People who work in the day are missed','The sample is too big','Mornings are quiet'],0,'People at work during the day are underrepresented.')},
 {t:'A representative sample: use proportions',body:`<div class="ex"><span class="kicker">Worked example 6.3</span><p>A company has 187 men and 362 women. Choose a sample of 40.</p><p>Total: 187 + 362 = 549</p><p>Men: ${F(187,549)} × 100% = 34.1%</p><p>34.1% of 40 = 0.341 × 40 = 14 (nearest whole number)</p><p>So 14 men and 26 women.</p></div><p>Other things to consider: age, job and salary.</p>`,
  vis:'propsample',check:C('200 girls and 150 boys. How many girls in a sample of 30?',['15','17','20','13'],1,'200 ÷ 350 × 30 = 17.1, so 17 girls and 13 boys. This is Question 1.')},
 {t:'Biased questions',body:`<p>A question can push people towards an answer.</p>
  <div class="ex"><span class="kicker">Exercise 6.2, Question 7</span><p>Biased: "Do you think entry to this exhibition should be free?" (people are likely to say yes)</p><p>Better: "What is a fair price for entry to this exhibition?"</p><p>Biased: "Do you agree that global warming is caused by humans?"</p><p>Better: "What do you think is the cause of global warming?"</p></div>`,
  vis:'biasq',check:C('Which question is fairer?',['Do you prefer the new recipe?','Which drink do you prefer?'],1,'It doesn\'t suggest an answer. This is Question 6.')},
 {t:'Who replies?',body:`<p>When only some people reply, the replies may not be representative.</p>
  <div class="ex"><span class="kicker">Exercise 6.2, Questions 5 and 8</span><p>350 questionnaires, 105 replies: 30%. The people who reply might all have a similar opinion.</p><p>A hotel's online survey: people are more likely to reply if they have a complaint.</p></div>`,
  check:C('105 replies out of 350. What percentage replied?',['30%','35%','10.5%','70%'],0,'105 ÷ 350 × 100 = 30%.')},
 {t:'Misleading graphs',body:`<p>A graph is <span class="kw">misleading</span> if it gives the wrong impression. A common trick: the vertical axis doesn't start at zero, so small differences look huge.</p>
  <div class="ex"><span class="kicker">Exercise 6.2, Question 10</span><p>Marcus's gym bar chart starts at 10. Men 18 and women 12 on Monday look very different. He also used only 30 visitors, which is too small a sample.</p></div>`,
  vis:'axis',check:C('How do you fix a misleading bar chart?',['Start the vertical axis at 0 with an even scale','Make the bars thinner','Use brighter colours'],0,'The book: the vertical axis should start at 0 with a uniform scale.')}
 ],
 mistakes:[['Any big sample is unbiased','A big sample from the wrong place or time is still biased.'],['Splitting a sample equally between groups','Use proportions: 34.1% men means 14 out of 40.']],
 bq:[
  Q('Exercise 6.2 · Question 1','A college has 200 girls and 150 boys. You want a representative sample of 30. How many girls and boys should you choose?','17 girls and 13 boys'),
  Q('Exercise 6.2 · Question 2','An advert says: "In a survey of 142 customers, 85% said Supremo Shampoo made their hair feel softer."'+subs([['a','What is the purpose of the advert?'],['b','List two possible sources of bias.']]),subs([['a','To encourage people to buy Supremo Shampoo.'],['b','For example: how the sample was chosen, a question that suggests an answer, people giving the answer they think the questioner wants.']])),
  Q('Exercise 6.2 · Question 3','You need the opinions of a large sample of people.'+subs([['a','Give two advantages of using social media.'],['b','Give two disadvantages.']]),subs([['a','For example: it is cheap, it is quick, it gives a large sample.'],['b','For example: many people don\'t use social media, many won\'t reply, and people who reply might have strong opinions.']])),
  Q('Exercise 6.2 · Question 4','The numbers of students in a college:<div class="scrollx"><table class="dt"><tr><th></th><th>Male</th><th>Female</th><th>Total</th></tr><tr><th>Age 16</th><td>50</td><td>75</td><td>125</td></tr><tr><th>Age 17</th><td>42</td><td>92</td><td>134</td></tr><tr><th>Total</th><td>92</td><td>167</td><td>259</td></tr></table></div>You want a representative sample of 40.'+subs([['a','How many should be 16-year-old males?'],['b','How many should be females?'],['c','A bar chart of the data has its vertical axis starting at 30. Why is it misleading?'],['d','Draw an improved graph.']]),subs([['a','8'],['b','26'],['c','For example: the vertical axis starts at 30, not 0.'],['d','Your own graph: start the vertical axis at 0 and use an even scale.']])),
  Q('Exercise 6.2 · Question 5','A statistician gives out 350 questionnaires about a new housing development and gets 105 replies.'+subs([['a','Work out the percentage of replies.'],['b','How might the low percentage cause bias?']]),subs([['a','30%'],['b','The people who reply might all have a similar opinion and not be representative.']])),
  Q('Exercise 6.2 · Question 6','People tasted the original and a new recipe of a drink and were asked, "Do you prefer the new recipe?" 85% said yes.'+subs([['a','Why might this be biased?'],['b','How could you arrange the tasting to avoid bias?']]),subs([['a','The question suggests the answer the questioner wants: "yes".'],['b','For example: don\'t say which is the new recipe, ask "Which drink do you prefer?", and give half the people the original first and half second.']])),
  Q('Exercise 6.2 · Question 7','For each question, i explain why it gives a biased result, ii rewrite it.'+subs([['a','Do you agree that global warming is caused by humans?'],['b','Do you think entry to this exhibition should be free?'],['c','Are you overweight?'],['d','Do you think you take enough exercise?']]),subs([['a','i People might agree just to avoid conflict. ii What do you think is the cause of global warming?'],['b','i People are likely to say yes. ii What is a fair price for entry to this exhibition?'],['c','i People won\'t want to admit it, and it is too personal. ii For example: "Do you weigh less than …?" with a particular value.'],['d','i People might not know what "enough" is. ii How many times a week do you exercise, such as walking for 30 minutes, cycling or going to a gym?']])),
  Q('Exercise 6.2 · Question 8','Hotel customers are asked to complete an online survey about service and value for money. How could the results be biased?','People are more likely to reply if they have a complaint.'),
  Q('Exercise 6.2 · Question 9','You will survey 120 customers in a supermarket on a Sunday: equal numbers of men and women, with 25% of the sample under 30. Describe how you will choose your sample and when you will do the survey.','Choose men and women of different ages in the correct proportions, at different times of day:<div class="scrollx"><table class="dt"><tr><th></th><th>Men</th><th>Women</th></tr><tr><th>Under 30</th><td>15</td><td>15</td></tr><tr><th>30 or more</th><td>45</td><td>45</td></tr></table></div>Ask about age first. When a group is full, don\'t ask any more people in that group.'),
  Q('Exercise 6.2 · Question 10','Marcus records the first 30 gym visitors on a Monday evening and on a Friday evening.<div class="scrollx"><table class="dt"><tr><th></th><th>Men</th><th>Women</th><th>Total</th></tr><tr><th>Monday</th><td>18</td><td>12</td><td>30</td></tr><tr><th>Friday</th><td>13</td><td>17</td><td>30</td></tr></table></div>His bar chart\'s vertical axis starts at 10. Marcus says: "More men than women use the gym on a Monday evening. More women than men use the gym on a Friday evening."'+subs([['a','Are his conclusions valid? Why?'],['b','Why is his diagram misleading?'],['c','Draw an improved diagram.']]),subs([['a','No. For example: the sample is too small to make a valid conclusion.'],['b','The scale doesn\'t start at zero, so the differences between men and women look bigger than they are.'],['c','Your own diagram: start the vertical axis at 0 and use an even scale.']]))
 ],checklist:['I can explain why a sample is biased.','I can work out a representative sample using proportions.','I can rewrite a biased question.','I can spot a misleading graph.']}
];

const KEYWORDS6=[
 {id:'k61',topic:'6.0',t:'continuous data',d:'Measured data that can take any value, like length.'},
 {id:'k62',topic:'6.0',t:'discrete data',d:'Counted data with set values, like the number of doors.'},
 {id:'k63',topic:'6.0',t:'categorical data',d:'Data in named groups, like colour.'},
 {id:'k64',topic:'6.0',t:'representative sample',d:'A sample that has the same mix of people as the whole population.'},
 {id:'k65',topic:'6.2',t:'bias',d:'When a sample or question doesn\'t fairly represent the whole population.'},
 {id:'k66',topic:'6.2',t:'misleading',d:'Giving the wrong impression, for example a graph whose axis doesn\'t start at zero.'}
];
const CYP6=[
 {p:'1',q:'You are finding out people\'s opinions about different types of cake.'+subs([['a','Give three examples of questions you could ask.'],['b','Write a prediction for each question.']]),a:subs([['a','For example: Which cake tastes best? Which cake looks most attractive? Do you dislike any of the cakes?'],['b','For example: People will prefer type A. Type A looks most attractive. Most people dislike type A.']])},
 {p:'2',q:'You want to survey the parents of learners in your school. Describe a good way to select a sample of 20 parents, and give a reason.',a:'Your own answer. For example: using random numbers, or using registers and a set number from each year.'},
 {p:'3',q:'A train company gives a questionnaire to 100 customers on the 08:00 train on a Monday morning.'+subs([['a','Describe how this sample will be biased.'],['b','Suggest a less biased sample.']]),a:subs([['a','It will be biased towards people travelling to work.'],['b','Choose people on trains on different days and at different times of day.']])}
];
const QUIZ6=[
 C('Colour of a car is',['continuous','discrete','categorical'],2,'Named groups.'),
 C('Number of passenger seats is',['continuous','discrete','categorical'],1,'Counted.'),
 C('Length of a car is',['continuous','discrete','categorical'],0,'Measured.'),
 C('Random numbers: one repeats. You',['ignore it','pick that person twice'],0,'Each person once.'),
 C('Which is a prediction?',['Do tall boys have big feet?','Taller boys have a larger shoe size than shorter boys.'],1,'A testable statement.'),
 C('A small trial helps you',['improve the design','avoid collecting data'],0,'Find problems early.'),
 C('A sample that does not represent the population is',['random','biased','discrete'],1,'Definition of bias.'),
 C('187 men, 362 women, sample 40. Men?',['14','20','19','26'],0,'187/549 × 40 ≈ 14.'),
 C('200 girls, 150 boys, sample 30. Boys?',['15','13','17','10'],1,'150/350 × 30 ≈ 13.'),
 C('"Do you prefer the new recipe?" is',['a fair question','a leading (biased) question'],1,'It suggests yes.'),
 C('Who is most likely to reply to a hotel survey?',['People with a complaint','Everyone equally'],0,'From Question 8.'),
 C('A bar chart\'s axis starts at 30. It is',['misleading','fine'],0,'Differences look bigger.'),
 C('A 08:00 Monday train sample is biased towards',['people travelling to work','tourists'],0,'Check your progress Q3.'),
 C('105 replies from 350 is',['30%','35%','40%','10%'],0,'105/350.'),
 C('Survey of 30 gym visitors is',['too small to be sure','perfect'],0,'Marcus\'s sample.')
];
CHAPTERS_DATA[6]={title:'Statistical investigations',topics:TOPICS6,kw:KEYWORDS6,cyp:CYP6,quiz:QUIZ6,cypNote:'The online course does not show marks for these questions. Many answers in this chapter are your own ideas: the book gives examples, not one right answer.'};

/* =================== CHAPTER 7 CONTENT (Shapes and measurements) =================== */
/* Simple SVG kit for curved shapes (circles, semicircles), redrawn from the course diagrams. */
const SV=(vb,inner,label,max=340)=>`<div class="gdw"><svg viewBox="${vb}" role="img" aria-label="${label}" style="display:block;width:100%;max-width:${max}px;height:auto;margin:6px auto">${inner}</svg></div>`;
const sT=(x,y,t,s=14,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" dominant-baseline="middle" font-size="${s}" font-weight="700" fill="${GK.ink}" font-family="JetBrains Mono,monospace">${t}</text>`;
const sA=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${GK.ink}" stroke-width="1.6" marker-start="url(#m7a)" marker-end="url(#m7a)"/>`;
const sDefs=`<defs><marker id="m7a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9z" fill="${GK.ink}"/></marker></defs>`;
const SH='rgba(183,137,147,.45)',SH2='rgba(119,144,115,.40)',SW=`stroke="${GK.ink}" stroke-width="2.2"`;
const D7={
 lshape:SV('0 0 300 190',sDefs+`<path d="M40 40 H250 V100 H90 V160 H40Z" fill="${SH}" ${SW}/>`+sA(40,22,250,22)+sT(145,12,'10 cm')+sA(22,40,22,160)+sT(10,100,'5',13)+sA(268,40,268,100)+sT(286,70,'3',13)+sA(40,176,90,176)+sT(65,186,'2 cm',12),'L-shape 10 cm by 5 cm with a 3 cm arm and 2 cm leg'),
 we2a:SV('0 0 300 200',sDefs+`<path d="M60 120 V150 H240 V120 A90 90 0 0 0 60 120Z" fill="${SH}" ${SW}/><line x1="60" y1="120" x2="240" y2="120" stroke="${GK.ink}" stroke-dasharray="6 5"/>`+sT(150,80,'B')+sT(150,136,'A')+sA(44,120,44,150)+sT(22,135,'3 cm',12)+sA(60,170,240,170)+sT(150,186,'9 cm',13),'Rectangle 9 cm by 3 cm with a semicircle on top'),
 we2b:SV('0 0 240 240',sDefs+`<circle cx="120" cy="120" r="100" fill="${SH}" ${SW}/><path d="M140 70 V150 H105Z" fill="#fff" ${SW}/><path d="M131 150 V141 H140" fill="none" stroke="${GK.ink}" stroke-width="1.6"/><circle cx="120" cy="120" r="3.5" fill="${GK.ink}"/>`+sA(20,104,118,104)+sT(66,92,'5 cm',13)+sA(156,70,156,150)+sT(182,110,'7 cm',13)+sA(105,166,140,166)+sT(122,182,'4 cm',12),'Circle of radius 5 cm with a right-angled triangle 4 cm by 7 cm cut out'),
 cyp3:SV('0 0 260 220',sDefs+`<path d="M110 20 A80 80 0 0 0 110 180 H180Z" fill="${SH2}" ${SW}/><line x1="110" y1="20" x2="110" y2="180" stroke="${GK.ink}" stroke-width="1.6"/><path d="M110 170 H120 V180" fill="none" stroke="${GK.ink}" stroke-width="1.6"/>`+sT(88,100,'8 cm',13)+sA(110,198,180,198)+sT(145,212,'6 cm',12),'Semicircle with diameter 8 cm joined to a right-angled triangle with base 6 cm'),
 cyp4:SV('0 0 320 150',sDefs+`<rect x="30" y="20" width="260" height="104" fill="${SH2}" ${SW}/><circle cx="160" cy="72" r="52" fill="#fff" ${SW}/>`+sA(14,20,14,124)+sT(14,138,'10 cm',12)+sA(30,140,290,140)+sT(240,132,'25 cm',12),'Rectangle 25 cm by 10 cm with a circle of diameter 10 cm cut out'),
 sq9:SV('0 0 200 200',`<rect x="20" y="20" width="160" height="160" fill="${SH}" ${SW}/><circle cx="100" cy="100" r="80" fill="#fff" ${SW}/><circle cx="100" cy="100" r="3" fill="${GK.ink}"/><line x1="100" y1="100" x2="180" y2="100" stroke="${GK.ink}" stroke-width="1.6"/>`+sT(140,90,'r',14),'Circle inside a square; the side of the square is the diameter'),
 semi10:SV('0 0 330 160',sDefs+`<path d="M20 110 A60 60 0 0 1 140 110Z" fill="${SH2}" ${SW}/>`+sA(20,128,140,128)+sT(80,144,'5.2 cm',12)+`<path d="M210 30 A100 100 0 0 1 310 130 H210Z" fill="rgba(178,168,167,.5)" ${SW}/>`+sA(196,30,196,130)+sT(176,80,'3.4',12),'Semicircle with diameter 5.2 cm and quarter circle with radius 3.4 cm')
};

const TOPICS7=[
{id:'7.0',title:'Warm-up: Getting started',src:'Chapter 7 Introduction',
 goals:['remember the area formulae you already know','remember the circumference formula','remember metric units'],
 hook:{q:'Here is a puzzle from the book. An 8 by 8 square (area 64) is cut into 4 pieces. The same pieces make a 5 by 13 rectangle (area 65). Where did the extra 1 come from?',a:'The book leaves this question open for you to investigate. Work out the area of each piece first: two triangles and two trapezia.'},
 big:'Rectangle A = bh. Triangle A = ½bh. Trapezium A = ½(a + b)h. Circumference C = πd.',
 steps:[
 {t:'Formulae you already know',refresh:true,body:`<div class="scrollx"><table class="dt"><tr><th>Rectangle</th><td>Area = base × height</td><td class="m">A = bh</td></tr><tr><th>Triangle</th><td>Area = ${F(1,2)} × base × height</td><td class="m">A = ${F(1,2)}bh</td></tr><tr><th>Trapezium</th><td>Area = ${F(1,2)} × (a + b) × h</td><td class="m">A = ${F(1,2)}(a + b)h</td></tr><tr><th>Circle</th><td>Circumference = π × diameter</td><td class="m">C = πd</td></tr></table></div>
  <p class="tiny">Trapezia is the plural of trapezium.</p>`,
  vis:'circ7',check:C('A circle has diameter 12 cm. Which calculation gives its circumference?',['π × 12','π × 6','12 ÷ π','π × 12²'],0,'C = πd = π × 12 = 37.70 cm (2 d.p.). This is Getting started, Question 1a.')},
 {t:'Area of a compound shape',refresh:true,body:`<p>Split the shape into rectangles, then add.</p>${D7.lshape}
  <div class="ex"><span class="kicker">From the book's warm-up</span><p>Top strip: 10 × 3 = 30</p><p>Leg: 2 × (5 − 3) = 2 × 2 = 4</p><p>Total: 30 + 4 = 34 cm²</p></div>`,
  check:C('A rectangle 8 m by 4 m has a triangle of height 3 m on top, along the 8 m side. What is the total area?',['32 m²','44 m²','56 m²','12 m²'],1,'8 × 4 = 32 and ½ × 8 × 3 = 12. 32 + 12 = 44 m². This is Question 3b.')},
 {t:'Metric units',refresh:true,body:`<div class="scrollx"><table class="dt"><tr><th>Length</th><td>millimetres, centimetres, metres, kilometres</td></tr><tr><th>Mass</th><td>grams, kilograms</td></tr><tr><th>Capacity</th><td>millilitres, litres</td></tr></table></div>
  <div class="ex"><span class="kicker">Multiplying and dividing by powers of 10</span><p>3.2 × 100 000 = 320 000</p><p>0.56 × 1 000 000 000 = 560 000 000</p><p>6820 ÷ 1000 = 6.82</p><p>4 500 000 ÷ 1 000 000 = 4.5</p></div>`,
  check:C('Which unit measures capacity?',['kilograms','millilitres','kilometres','grams'],1,'Capacity: millilitres and litres.')}
 ],
 mistakes:[['Using the radius in C = πd','C = πd uses the diameter. If you have the radius, double it first.'],['Adding every length to find an area','Split the shape into simple shapes and add their areas.']],
 bq:[
  Q('Getting started · Question 1','Work out the circumference of these circles. Use the π button. Round to 2 d.p.'+subs([['a','diameter = 12 cm'],['b','radius = 3.5 m']]),subs([['a','37.70 cm'],['b','21.99 m']])),
  Q('Getting started · Question 2','The circumference of a circle is 15 cm. Work out the diameter, correct to the nearest millimetre.','4.8 cm (48 mm)'),
  Q('Getting started · Question 3','Work out the area of each compound shape.'+subs([['a','The L-shape below.'+D7.lshape],['b','A rectangle 8 m by 4 m with a triangle of height 3 m on top of the 8 m side.']]),subs([['a','34 cm²'],['b','44 m²']])),
  Q('Getting started · Question 4','Sort these cards into units of length, mass and capacity: A metres, B grams, C litres, D centimetres, E millilitres, F kilograms, G millimetres, H kilometres.','Length: A, D, G, H. Mass: B, F. Capacity: C, E.'),
  Q('Getting started · Question 5','Work out'+subs([['a','3.2 × 100 000'],['b','0.56 × 1 000 000 000'],['c','6820 ÷ 1000'],['d','4 500 000 ÷ 1 000 000']]),subs([['a','320 000'],['b','560 000 000'],['c','6.82'],['d','4.5']]))
 ],checklist:[]},

{id:'7.1',title:'Circumference and area of a circle',src:'Section 7.1',
 goals:['know and use the formulae for the circumference and area of a circle'],
 hook:{q:'Ellie worked out the area of a circle with radius 1.7 m and got 28.5 m². Hans got 10.7 m². Who is right?',a:'Neither! Ellie multiplied by π and then squared. Hans doubled 1.7 instead of squaring it. The correct answer is 3.14 × 1.7² = 9.07 m².'},
 big:'C = πd uses the diameter. A = πr² uses the radius. Square the radius first, then multiply by π.',
 steps:[
 {t:'Two formulae',body:`<div class="plain"><span class="kicker">Circumference</span><p class="m">C = πd</p><p>d is the diameter.</p></div>
  <div class="plain"><span class="kicker">Area</span><p class="m">A = πr${'<sup>2</sup>'}</p><p>r is the radius.</p></div>
  <p>Notice: circumference uses the <b>diameter</b>, area uses the <b>radius</b>.</p><p class="tiny">diameter = radius × 2 &nbsp;·&nbsp; radius = diameter ÷ 2</p>`,
  vis:'circ7',check:C('Which formula gives the area of a circle?',['A = πd','A = πr²','A = 2πr','A = πd²'],1,'Area: π times the radius squared.')},
 {t:'Worked example 7.1',body:`<div class="ex"><span class="kicker">Worked example 7.1 (a): radius 4 cm</span><p>A = πr²</p><p>= π × 4²</p><p>= π × 16</p><p>= 50.3 cm² (3 s.f.)</p></div>
  <div class="ex"><span class="kicker">Worked example 7.1 (b): diameter 7 m</span><p>You are given the diameter, so find the radius first: r = 7 ÷ 2 = 3.5 m</p><p>A = π × 3.5² = π × 12.25 = 38.5 m² (3 s.f.)</p></div>`,
  check:C('A circle has diameter 16 cm. What do you square in A = πr²?',['16','8','32','4'],1,'Halve the diameter first: r = 8.')},
 {t:'Order matters: square, then × π',body:`<div class="ex"><span class="kicker">Exercise 7.1, Question 5</span><p>Area of a circle with radius 1.7 m, using π = 3.14:</p><p>Ellie: 3.14 × 1.7 = 5.338, then 5.338² = 28.49… ✗ (she multiplied by π first, then squared)</p><p>Hans: 1.7² = 3.4 ✗ (he multiplied by 2 instead of squaring)</p><p>Correct: 1.7² = 2.89, then 3.14 × 2.89 = 9.0746 = 9.07 m² (3 s.f.)</p></div>`,
  check:C('What is 1.7²?',['3.4','2.89','1.7','28.9'],1,'1.7 × 1.7 = 2.89. Squaring is not doubling.')},
 {t:'Which value of π?',body:`<div class="ex"><span class="kicker">Exercise 7.1, Question 3 (radius 7 cm)</span><div class="scrollx"><table class="dt"><tr><th>π used</th><th>Area (cm²)</th><th>% difference</th></tr><tr><td>π button</td><td>153.938</td><td>accurate</td></tr><tr><td>3.14</td><td>153.86</td><td>0.05%</td></tr><tr><td>3.142</td><td>153.958</td><td>0.01%</td></tr><tr><td>${F(22,7)}</td><td>154</td><td>0.04%</td></tr></table></div><p>percentage difference = difference ÷ accurate answer × 100</p></div>
  <p>Best: use the π button. If you must use an approximation, 3.142 gives the closest answer.</p>`,
  check:C('Which approximation of π gave the smallest percentage difference?',['3.14','3.142','22/7'],1,'3.142: only 0.01% away.')},
 {t:'Semicircles',body:`<p>A semicircle is half a circle.</p><div class="plain"><p class="m">Area = ${F(1,2)}πr${'<sup>2</sup>'}</p><p class="m">Perimeter = half the circumference + the diameter</p></div>
  <div class="ex"><span class="kicker">Exercise 7.1, Question 9a: radius 12.5 m</span><p>A = ½ × π × 12.5² = 245.4 m²</p><p>P = ½ × π × 25 + 25 = 64.3 m</p></div>`,
  vis:'semi7',check:C('The perimeter of a semicircle is',['half the circumference','half the circumference plus the diameter','the circumference plus the radius'],1,'Don\'t forget the straight edge: the diameter.')},
 {t:'Working backwards: find the radius',body:`<div class="ex"><span class="kicker">Exercise 7.1, Question 11 (area 12.6 cm²)</span><p>Dan makes r the subject first: r = √(A ÷ π) = √(12.6 ÷ π) = 2.0 cm</p><p>Abi substitutes first: 12.6 = π × r², so r² = 12.6 ÷ π = 4.0107…, r = 2.0 cm</p></div><p>Both methods give the same answer.</p>`,
  check:C('The area of a circle is 35 cm². What is the radius (1 d.p.)?',['3.3 cm','11.1 cm','5.9 cm','17.5 cm'],0,'√(35 ÷ π) = 3.3 cm. This is Question 11c i.')},
 {t:'Answers in terms of π',body:`<p>"In terms of π" means leave π in the answer. Don't multiply it out.</p>
  <div class="ex"><span class="kicker">From the book (diameter 18 cm)</span><p>C = πd = π × 18 = 18π cm</p><p>A = πr² = π × 9² = 81π cm²</p></div>`,
  check:C('A circle has radius 12 mm. Its area in terms of π is',['24π mm²','144π mm²','12π mm²','36π mm²'],1,'π × 12² = 144π mm². This is Question 15b ii.')}
 ],
 mistakes:[['Doubling instead of squaring','1.7² = 1.7 × 1.7 = 2.89, not 3.4.'],['Multiplying by π before squaring','Square the radius first, then multiply by π.'],['Using the diameter in A = πr²','Halve the diameter to get the radius first.']],
 bq:[
  Q('Exercise 7.1 · Question 1','Use π = 3.14. Work out the area of each circle (1 d.p.).'+subs([['a','radius = 2 cm'],['b','radius = 9 cm'],['c','radius = 4.2 m']]),subs([['a','3.14 × 4 = 12.6 cm²'],['b','3.14 × 81 = 254.3 cm²'],['c','3.14 × 17.64 = 55.4 m²']])),
  Q('Exercise 7.1 · Question 2','Use π = 3.142. Work out the area of each circle (2 d.p.).'+subs([['a','diameter = 16 cm'],['b','diameter = 9 cm'],['c','diameter = 2.6 m']]),subs([['a','r = 8, 3.142 × 64 = 201.09 cm²'],['b','r = 4.5, 3.142 × 20.25 = 63.63 cm²'],['c','r = 1.3, 3.142 × 1.69 = 5.31 m²']])),
  Q('Exercise 7.1 · Question 3','A circle has radius 7 cm.'+subs([['a','Use the π button to find the accurate area (3 d.p.).'],['b','Find the area using i 3.14, ii 3.142, iii 22/7.'],['c','Work out each percentage difference (2 d.p.).'],['d','Which value gives the smallest difference?'],['e','Which value of π is best to use?']]),subs([['a','153.938 cm²'],['b','i 153.86 cm², ii 153.958 cm², iii 154 cm²'],['c','i 0.05%, ii 0.01%, iii 0.04%'],['d','π = 3.142'],['e','Your own answer. The book suggests: the π button is most accurate; if you must approximate, 3.142 is closest.']])),
  Q('Exercise 7.1 · Question 4','Use the π button. Work out each area (3 s.f.).'+subs([['a','radius 6 cm'],['b','radius 4.25 m'],['c','diameter 23 cm'],['d','diameter 4.8 m']]),subs([['a','113 cm²'],['b','56.7 m²'],['c','415 cm²'],['d','18.1 m²']])),
  Q('Exercise 7.1 · Question 5','Ellie and Hans worked out the area of a circle with radius 1.7 m using π = 3.14. Ellie: 3.14 × 1.7 = 5.338, 5.338² = 28.494244, area 28.5 m². Hans: 1.7² = 3.4, 3.14 × 3.4 = 10.676, area 10.7 m².'+subs([['a','Critique their solutions.'],['b','Write a full correct solution.']]),subs([['a','Ellie multiplied the radius by π and then squared, instead of squaring first. Hans multiplied the radius by 2 instead of squaring it.'],['b','3.14 × 1.7² = 3.14 × 2.89 = 9.0746, area = 9.07 m² (3 s.f.)']])),
  Q('Exercise 7.1 · Question 6','Write a formula for the area of a circle that uses d (diameter) instead of r. Test it on Questions 4c and 4d.','A = π(d ÷ 2)², which simplifies to A = πd² ÷ 4.'),
  Q('Exercise 7.1 · Question 7','Work out i the area and ii the circumference (1 d.p.).'+subs([['a','radius 5.6 cm'],['b','diameter 32 mm']]),subs([['a','i 98.5 cm², ii 35.2 cm'],['b','i 804.2 mm², ii 100.5 mm']])),
  Q('Exercise 7.1 · Question 8','Pria estimates the area of a semicircle by rounding (d ≈ 12, r ≈ 6, π ≈ 3), then works out the accurate area. Use her method for a semicircle with'+subs([['a','radius 6.2 cm'],['b','radius 14.85 m'],['c','diameter 14.7 cm'],['d','diameter 19.28 m']]),subs([['a','estimate ½ × 3 × 6² = 54 cm²; accurate 60.38 cm²'],['b','estimate ½ × 3 × 15² = 337.5 m²; accurate 346.40 m²'],['c','r = 7.35: estimate ½ × 3 × 7² = 73.5 cm²; accurate 84.86 cm²'],['d','r = 9.64: estimate ½ × 3 × 10² = 150 m²; accurate 145.97 m²']])),
  Q('Exercise 7.1 · Question 9','Work out i the area and ii the perimeter of each semicircle (1 d.p.).'+subs([['a','radius 12.5 m'],['b','diameter 46 mm']]),subs([['a','i 245.4 m², ii 64.3 m'],['b','i 831.0 mm², ii 118.3 mm']])),
  Q('Exercise 7.1 · Question 10','A semicircle has diameter 5.2 cm. A quarter circle has radius 3.4 cm. Marcus thinks the semicircle has the greater area. Is he correct? Show working.'+D7.semi10,'Marcus is correct. (Working: semicircle ½ × π × 2.6² = 10.6 cm²; quarter circle ¼ × π × 3.4² = 9.1 cm².)'),
  Q('Exercise 7.1 · Question 11','Find the radius (1 d.p.) of a circle with area'+subs([['i','35 cm²'],['ii','18.25 m²'],['iii','254 mm²']]),subs([['i','3.3 cm'],['ii','2.4 m'],['iii','9.0 mm']])),
  Q('Exercise 7.1 · Question 12','Match each question card to an answer card. A: C when d = 15.21. B: A when d = 11.85. C: C when r = 9.5. D: A when r = 7.28. E: d when C = 87.2. F: r when A = 304.09. Answers: i 110.29, ii 9.84, iii 166.50, iv 27.8, v 47.78, vi 59.7.','A and v, B and i, C and vi, D and iii, E and iv, F and ii'),
  Q('Exercise 7.1 · Question 13','The area of a circular pond is 21.5 m². Work out its circumference to the nearest centimetre.','16.44 m'),
  Q('Exercise 7.1 · Question 14','The circumference of a circular lawn is 32.56 m. Work out its area to the nearest square metre.','84 m²'),
  Q('Exercise 7.1 · Question 15','Write your answers in terms of π.'+subs([['i','Circumference, diameter 25 mm'],['ii','Area, radius 12 mm'],['iii','Circumference, radius 22.5 cm'],['iv','Area, diameter 40 cm'],['c','A semicircle has diameter 24 m. Show that its area is 72π m² and its perimeter is 12π + 24 m.']]),subs([['i','25π mm'],['ii','144π mm²'],['iii','45π cm'],['iv','400π cm²'],['c','A = ½ × π × 12² = 72π m². P = ½ × π × 24 + 24 = 12π + 24 m.']]))
 ],checklist:['I can work out the circumference of a circle.','I can work out the area of a circle.','I can work out the area and perimeter of a semicircle.','I can find the radius from the area.']},

{id:'7.2',title:'Areas of compound shapes',src:'Section 7.2',
 goals:['estimate and calculate areas of compound 2D shapes'],
 hook:{q:'A window is a rectangle with a semicircle on top. How could you find how much glass it needs?',a:'Split it into a rectangle and a semicircle, find each area, then add them.'},
 big:'Divide the shape into simple shapes. Find each area. Add or subtract.',
 steps:[
 {t:'Divide, find, add or subtract',body:`<ol><li>Divide the compound shape into simple shapes.</li><li>Work out the area of each simple shape.</li><li>Add (or subtract) the areas.</li></ol>`,
  vis:'comp7',check:C('A shape is a circle with a triangle cut out. What do you do with the two areas?',['Add them','Subtract the triangle from the circle','Multiply them'],1,'A hole is taken away: subtract.')},
 {t:'Worked example 7.2 (a): add',body:`${D7.we2a}<div class="ex"><span class="kicker">Worked example 7.2 (a)</span><p>A is a rectangle: 3 × 9 = 27 cm²</p><p>B is a semicircle with r = 9 ÷ 2 = 4.5 cm: ½ × π × 4.5² = 31.8 cm²</p><p>Total = 27 + 31.8 = 58.8 cm²</p></div>`,
  check:C('In Worked example 7.2 (a), why is the radius 4.5 cm?',['It is half of 9 cm, the width of the rectangle','It is 3 + 1.5','It is given'],0,'The semicircle sits on the 9 cm side, so its diameter is 9 cm.')},
 {t:'Worked example 7.2 (b): subtract',body:`${D7.we2b}<div class="ex"><span class="kicker">Worked example 7.2 (b)</span><p>Circle: π × 5² = 78.5 cm²</p><p>Triangle: ½ × 4 × 7 = 14 cm²</p><p>Shaded area = 78.5 − 14 = 64.5 cm²</p></div>`,
  check:C('A rectangle 8 cm by 5 cm has a 3 cm by 2 cm hole. What is the shaded area?',['40 cm²','34 cm²','46 cm²','6 cm²'],1,'40 − 6 = 34 cm². This is Question 5a.')},
 {t:'Estimate first',body:`<p>Round every number to 1 significant figure (and π to 3) to estimate. Then calculate accurately and compare.</p>
  <div class="ex"><span class="kicker">Exercise 7.2, Question 3a</span><p>A shape 7.4 cm wide: a rectangle 3.9 cm high with a triangle 5.2 cm high on top.</p><p>Estimate: 7 × 4 + 0.5 × 7 × 5 = 45.5 cm²</p><p>Accurate: 48.1 cm² (1 d.p.)</p></div>`,
  check:C('Rounded to 1 significant figure, 5.2 is',['5','5.2','6','10'],0,'One significant figure: 5.')},
 {t:'Finding a pattern with algebra',body:`${D7.sq9}<div class="ex"><span class="kicker">Exercise 7.2, Question 9</span><p>Radius 4: square 8 × 8 = 64, circle π × 4² = 16π</p><p>Shaded = 64 − 16π = 16(4 − π) cm²</p><p>Radius 5: 25(4 − π). Radius 10: 100(4 − π).</p><p>In general: shaded area = r²(4 − π)</p></div>`,
  check:C('Using the pattern, the shaded area when the radius is 3 cm is',['3(4 − π)','9(4 − π)','6(4 − π)','12(4 − π)'],1,'r² = 9, so 9(4 − π) cm².')}
 ],
 mistakes:[['Using the full width as the radius of a semicircle','The width is the diameter. Halve it.'],['Adding a hole instead of subtracting it','Shaded area = whole shape − hole.']],
 bq:[
  Q('Exercise 7.2 · Question 1','Copy and complete the workings.'+subs([['a','An L-shape: A is 5 cm by 4 cm on top of B, which is 11 cm by 2 cm.'],['b','A triangle (base 12 cm, height 6 cm) on a rectangle 12 cm by 3 cm.'],['c','A rectangle 12 cm by 5 cm with a semicircle on the 12 cm side.'],['d','A circle of radius 3 cm with a 4 cm by 1.5 cm rectangle cut out.']]),subs([['a','20 + 22 = 42 cm²'],['b','36 + 36 = 72 cm²'],['c','60 + 56.55 = 116.55 cm²'],['d','28.27 − 6 = 22.27 cm²']])),
  Q('Exercise 7.2 · Question 2','For each shape, work out i the missing length(s) and ii the area. (The shapes are made of rectangles; see the course diagrams.)'+subs([['a','11 cm wide, 7 cm high; A is 8 cm wide; B is 4 cm high.'],['b','A T-shape: top 14 cm by 3 cm, total height 10 cm, with 3 cm either side of the stem.'],['c','Three rectangles: A 5 cm wide and 11 cm high, B 5 cm high, C 6 cm wide and 8 cm high, total width 18 cm.']]),subs([['a','i 3 cm, ii 68 cm²'],['b','i 7 cm and 8 cm, ii 98 cm²'],['c','i 7 cm, ii 138 cm²']])),
  Q('Exercise 7.2 · Question 3','Work out i an estimate and ii the area (1 d.p.).'+subs([['a','Width 7.4 cm: rectangle 3.9 cm high, triangle 5.2 cm high on top.'],['b','A square of side 2.68 m with a semicircle on one side.'],['c','A semicircle of radius 4.6 cm joined to a right-angled triangle with base 3.75 cm.'],['d','A semicircle of radius 28 mm joined to a smaller semicircle of radius 14 mm.']]),subs([['a','i 45.5 cm², ii 48.1 cm²'],['b','i 12.375 m², ii 10.0 m²'],['c','i 57.5 cm², ii 50.5 cm²'],['d','i 1687.5 mm², ii 1539.4 mm²']])),
  Q('Exercise 7.2 · Question 4','Kira found the area of a shape made from a 12 cm square and two semicircles: 56.5 + 144 + 56.5 = 257 cm². Critique her method and suggest an improvement.','Your own answer. The course prints no single answer. (One idea: the two semicircles make one whole circle, so π × 6² + 144 is quicker.)'),
  Q('Exercise 7.2 · Question 5','Work out each shaded area.'+subs([['a','A rectangle 8 cm by 5 cm with a 3 cm by 2 cm rectangle cut out.'],['b','A right-angled triangle 12 cm by 9 cm with a circle of diameter 5 cm cut out.'],['c','A circle of radius 8 mm with a triangle (base 9 mm, height 3 mm) cut out.']]),subs([['a','34 cm²'],['b','34.365 cm²'],['c','187.56 mm²']])),
  Q('Exercise 7.2 · Question 6','Sofia draws a 15.5 cm square with a 14 cm circle cut out, and a ring (inner radius 8 cm, ring width 6 cm). She thinks the shaded areas are about the same. Is she correct?','The course prints "Learner\'s own answers" only. Work out both areas and compare.'),
  Q('Exercise 7.2 · Question 7','An isosceles triangle sits in a semicircle (base = diameter, height = radius). For radius 8 cm the shaded area is 32π − 64 = 32(π − 2) cm².'+subs([['a','Find the shaded area for radius i 6 cm, ii 10 cm, iii 12 cm, iv 3 cm.'],['b','What do you notice?'],['c','Write a general expression for radius r.']]),subs([['a','i 18(π − 2), ii 50(π − 2), iii 72(π − 2), iv 4.5(π − 2) cm²'],['b','For example: always a number times (π − 2); the number is half the radius squared.'],['c','½r²(π − 2)']])),
  Q('Exercise 7.2 · Question 8','Shape A is a circle in a 10 cm square. Shape B is two semicircles in a 10 cm square. Arun thinks B has the greater shaded area. What do you think?','Your own answer. The book suggests: both are a 10 cm square minus a circle of radius 5 cm, so both are 21.46 cm².'),
  Q('Exercise 7.2 · Question 9','A circle sits inside a square; the side of the square is the diameter.'+D7.sq9+subs([['a','Show that for radius 4 cm the shaded area is 16(4 − π) cm².'],['b','Find the shaded area for radius i 5 cm, ii 3 cm, iii 6 cm, iv 10 cm.'],['d','Write a general expression for radius r.']]),subs([['a','Square 8 × 8 = 64, circle 16π, so 64 − 16π = 16(4 − π).'],['b','i 25(4 − π), ii 9(4 − π), iii 36(4 − π), iv 100(4 − π)'],['d','r²(4 − π)']]))
 ],checklist:['I can split a compound shape into simple shapes.','I can add or subtract areas.','I can estimate an area before calculating.']},

{id:'7.3',title:'Large and small units',src:'Section 7.3',
 goals:['know and recognise very small or very large units of length, capacity and mass'],
 hook:{q:'Light travels about 300 000 000 metres every second. How would you write the distance it travels in a year without a page of zeros?',a:'Use prefixes and powers of 10. The book shows a light year is about 9.47 × 10¹⁵ metres.'},
 big:'A prefix tells you what to multiply by: kilo × 1000, mega × 10⁶, giga × 10⁹, milli × 0.001, micro × 10⁻⁶, nano × 10⁻⁹.',
 steps:[
 {t:'Units you know',body:`<div class="scrollx"><table class="dt"><tr><th>Length</th><td>1 km = 1000 m · 1 m = 100 cm · 1 cm = 10 mm</td></tr><tr><th>Capacity</th><td>1 L = 1000 mL</td></tr><tr><th>Mass</th><td>1 kg = 1000 g</td></tr></table></div>
  <p>Another unit of mass is the <span class="kw">tonne</span>: <b>1 tonne (t) = 1000 kg</b>.</p>`,
  check:C('How many kilograms are in 1 tonne?',['100','1000','1 000 000','10'],1,'1 t = 1000 kg.')},
 {t:'The prefix table',body:`<p>A <span class="kw">prefix</span> goes at the start of a unit and tells you what to multiply by.</p>
  <div class="scrollx"><table class="dt"><tr><th>Prefix</th><th>Letter</th><th>Multiply by</th></tr><tr><td>tera</td><td>T</td><td>10${'<sup>12</sup>'}</td></tr><tr><td>giga</td><td>G</td><td>10${'<sup>9</sup>'}</td></tr><tr><td>mega</td><td>M</td><td>10${'<sup>6</sup>'}</td></tr><tr><td>kilo</td><td>k</td><td>1000</td></tr><tr><td>hecto</td><td>h</td><td>100</td></tr><tr><td>centi</td><td>c</td><td>0.01</td></tr><tr><td>milli</td><td>m</td><td>0.001</td></tr><tr><td>micro</td><td>μ</td><td>10${'<sup>−6</sup>'}</td></tr><tr><td>nano</td><td>n</td><td>10${'<sup>−9</sup>'}</td></tr></table></div>
  <p class="tiny">μ is the Greek letter "mew".</p>`,
  vis:'prefix7',check:C('What does "mega" mean?',['× 1000','× 1 000 000','× 0.001','× 100'],1,'mega = 10⁶ = one million.')},
 {t:'Worked example 7.3',body:`<div class="ex"><span class="kicker">Worked example 7.3: describe a microlitre</span><p>A microlitre is a very small measure of capacity, written μL.</p><p>1 μL = 0.000 001 L = 1 × 10${'<sup>−6</sup>'} L</p><p>There are one million microlitres in a litre: 1 microlitre is one millionth of a litre.</p></div>`,
  check:C('How many nanometres are in 1 metre?',['one thousand','one million','one billion'],2,'nano = 10⁻⁹, so 1 m = 1 000 000 000 nm.')},
 {t:'Converting: multiply or divide',body:`<div class="ex"><span class="kicker">Big unit → small unit: multiply</span><p>2.5 Mm = 2.5 × 1 000 000 = 2 500 000 m</p><p>13.2 hg = 13.2 × 100 = 1320 g</p></div>
  <div class="ex"><span class="kicker">Hania's method: small unit → big unit, divide</span><p>1 000 000 000 ng = 1 g</p><p>225 000 000 ng = 225 000 000 ÷ 1 000 000 000 = 0.225 g</p><p>364 cL = 364 ÷ 100 = 3.64 L</p></div>`,
  vis:'prefix7',check:C('Convert 12 000 mg to grams.',['12 g','120 g','1.2 g','12 000 000 g'],0,'1000 mg = 1 g, so 12 000 ÷ 1000 = 12 g.')},
 {t:'Huge and tiny in real life',body:`<div class="ex"><span class="kicker">Exercise 7.3, Question 7</span><p>Earth to Mars: 78 340 000 000 m = 78.34 Gm</p><p>Earth to Neptune: 4 350 000 000 000 m = 4.35 Tm</p></div>
  <div class="ex"><span class="kicker">Exercise 7.3, Question 8</span><p>A grain of rice: 0.03 g = 30 mg</p><p>A dust particle: 0.000 000 6 g = 600 ng</p></div>
  <div class="ex"><span class="kicker">Exercise 7.3, Question 10</span><p>Computer memory uses powers of 2: 1 KB = 2${'<sup>10</sup>'} = 1024 bytes; 1 GB = 2${'<sup>30</sup>'} bytes.</p></div>`,
  check:C('Which is the smallest?',['8 mm','8 μm','8 cm','8 m'],1,'micro (10⁻⁶) is smaller than milli (10⁻³).')}
 ],
 mistakes:[['Thinking 100 mL = 1 cL','1 L = 100 cL = 1000 mL, so 10 mL = 1 cL.'],['Multiplying when going to a bigger unit','Small → big unit: divide. Big → small unit: multiply.']],
 bq:[
  Q('Exercise 7.3 · Question 1','Copy and complete:'+subs([['a','A milligram is a very small measure of ……, written ……. 1 milligram = 0.001 ……, so 1 mg = 1 × 10⁻³ ……. There are …… milligrams in a gram.'],['b','A nanometre is a very small measure of ……, written ……. 1 nm = 1 × 10⁻⁹ ……. There are …… nanometres in a metre.']]),subs([['a','mass; mg; grams; g; one thousand (1 mg is one thousandth of a gram)'],['b','length; nm; m; one billion (1 nm is one billionth of a metre)']])),
  Q('Exercise 7.3 · Question 2','Copy and complete:'+subs([['a','A kilolitre is a very large measure of ……, written ……. 1 kL = 1 × 10^…… L.'],['b','A gigametre is a very …… measure of length, written ……. 1 Gm = 1 × 10^…… metres.']]),subs([['a','capacity; kL; 10³ (one thousand litres; 1 litre is one thousandth of a kilolitre)'],['b','large; Gm; 10⁹ (one billion metres; 1 metre is one billionth of a gigametre)']])),
  Q('Exercise 7.3 · Question 3','Write in order from smallest, then use letters: 8 centimetres, 8 gigametres, 8 micrometres, 8 millimetres, 8 metres, 8 kilometres.','8 μm, 8 mm, 8 cm, 8 m, 8 km, 8 Gm'),
  Q('Exercise 7.3 · Question 4','Marcus says 1 tonne = 1 megagram. Arun says 100 millilitres = 1 centilitre. Are they correct?','Marcus is correct: 1 Mg = 1 000 000 g = 1000 kg = 1 t. Arun is incorrect: 1 L = 1000 mL = 100 cL, so 10 mL = 1 cL.'),
  Q('Exercise 7.3 · Question 5','Convert'+subs([['a','2.5 Mm to m'],['b','0.75 GL to L'],['c','13.2 hg to g']]),subs([['a','2 500 000 m'],['b','750 000 000 L'],['c','1320 g']])),
  Q('Exercise 7.3 · Question 6','Use Hania\'s method (divide) to convert'+subs([['a','364 cL to L'],['b','12 000 mg to g'],['c','620 000 μm to m']]),subs([['a','3.64 L'],['b','12 g'],['c','0.62 m']])),
  Q('Exercise 7.3 · Question 7','Complete: Mars 78 340 000 000 m = 78.34 Gm; Jupiter 628 700 000 000 m = …… Gm; Saturn 1 280 000 000 000 m = …… Tm; Uranus 2 724 000 000 000 m = …… Tm; Neptune 4 350 000 000 000 m = …… Tm.','Jupiter 628.7 Gm, Saturn 1.28 Tm, Uranus 2.724 Tm, Neptune 4.35 Tm'),
  Q('Exercise 7.3 · Question 8','Match: A sugar 0.0006 g, B poppy seed 0.0003 g, C dust 0.000 000 6 g, D rice 0.03 g, E salt 0.000 06 g with i 600 ng, ii 60 μg, iii 30 mg, iv 300 μg, v 600 μg.','A and v, B and iv, C and i, D and iii, E and ii'),
  Q('Exercise 7.3 · Question 9','Light travels about 300 000 000 m per second; a year has 365.25 days.'+subs([['a','Sofia says a light year is about 9.47 × 10¹⁵ m. Is she correct?'],['b','Use 299 792 458 m/s for a more accurate value.'],['c','Write 9 460 730 472 580 800 to 3 s.f.'],['d','Barnard\'s Star is about 6 ly away. How far is that in metres?']]),subs([['a','Yes: 300 000 000 × 60 × 60 × 24 × 365.25 = 9.467 28 × 10¹⁵ ≈ 9.47 × 10¹⁵'],['b','9.460 730 473 × 10¹⁵ m'],['c','9 460 000 000 000 000'],['d','6 × 9 460 000 000 000 000 = 5.676 × 10¹⁶ m']])),
  Q('Exercise 7.3 · Question 10','1 KB = 2¹⁰ bytes, 1 MB = 2²⁰, 1 GB = 2³⁰ = 1 073 741 824, 1 TB = 2⁴⁰.'+subs([['a','Order: A laptop 1 TB, B phone 64 GB, C tablet 128 GB, D camera 512 MB.'],['b','How many bytes is 2 GB?'],['c','About 340 photos fit on 1 GB. How many on 32 GB?'],['d','About 233 films fit on 1 TB. How many on 8 TB?']]),subs([['a','D, B, C, A'],['b','2 147 483 648 bytes'],['c','10 880 photos'],['d','1864 films']])),
  Q('Exercise 7.3 · Question 11','Models A, B and C access memory in 40 ns, 10 ns and 60 ns. Magnar thinks C is the fastest. Is he correct?','The course prints no answer for this part. Think: is a bigger number of nanoseconds a longer or a shorter time?')
 ],checklist:['I know the prefixes from nano to tera.','I can convert between large and small units.','I know 1 tonne = 1000 kg.']}
];

const KEYWORDS7=[
 {id:'k71',topic:'7.1',t:'circumference',d:'The distance around a circle. C = πd.'},
 {id:'k72',topic:'7.1',t:'area of a circle',d:'A = πr²: square the radius, then multiply by π.'},
 {id:'k73',topic:'7.1',t:'semicircle',d:'Half a circle. Its perimeter is half the circumference plus the diameter.'},
 {id:'k74',topic:'7.1',t:'in terms of π',d:'Leave π in the answer, like 81π cm², instead of a rounded number.'},
 {id:'k75',topic:'7.2',t:'compound shape',d:'A shape made from simple shapes. Split it, find each area, then add or subtract.'},
 {id:'k76',topic:'7.3',t:'prefix',d:'Letters at the start of a unit that tell you what to multiply by, like kilo (× 1000) or micro (× 10⁻⁶).'},
 {id:'k77',topic:'7.3',t:'tonne',d:'A unit of mass: 1 tonne (t) = 1000 kg.'}
];
const CYP7=[
 {p:'1',q:'Work out the circumference (π button, 2 d.p.).'+subs([['a','diameter = 12.5 cm'],['b','radius = 3.4 m']]),a:subs([['a','39.27 cm'],['b','21.36 m']])},
 {p:'2',q:'Work out the area (π button, 3 s.f.).'+subs([['a','diameter = 12.5 cm'],['b','radius = 3.4 m']]),a:subs([['a','123 cm²'],['b','36.3 m²']])},
 {p:'3',q:'Work out the area of this compound shape (1 d.p.).'+D7.cyp3,a:'49.1 cm²'},
 {p:'4',q:'Work out the shaded area (2 s.f.).'+D7.cyp4,a:'170 cm²'},
 {p:'5',q:'Write in order from smallest, then with letters: 5 grams, 5 tonnes, 5 milligrams, 5 kilograms, 5 nanograms, 5 micrograms.',a:'5 ng, 5 μg, 5 mg, 5 g, 5 kg, 5 t'}
];
const QUIZ7=[
 C('C = πd uses the',['radius','diameter'],1,'Circumference: diameter.'),
 C('A = πr² uses the',['radius','diameter'],0,'Area: radius.'),
 C('Diameter 10 cm. Radius?',['5 cm','20 cm','10 cm'],0,'Halve it.'),
 C('Area of a circle with radius 4 cm (3 s.f.)',['50.3 cm²','25.1 cm²','12.6 cm²'],0,'π × 16.'),
 C('1.7² =',['3.4','2.89','17'],1,'1.7 × 1.7.'),
 C('Circumference of diameter 12 cm (2 d.p.)',['37.70 cm','18.85 cm','113.10 cm'],0,'π × 12.'),
 C('Perimeter of a semicircle =',['½ circumference + diameter','½ circumference'],0,'Include the straight edge.'),
 C('Radius 12 mm. Area in terms of π?',['144π mm²','24π mm²'],0,'12² = 144.'),
 C('Shape with a hole: you',['add the hole','subtract the hole'],1,'Take it away.'),
 C('8 × 5 rectangle with a 3 × 2 hole',['34 cm²','46 cm²','40 cm²'],0,'40 − 6.'),
 C('1 tonne =',['100 kg','1000 kg','10 000 kg'],1,'1 t = 1000 kg.'),
 C('giga means multiply by',['10⁶','10⁹','10¹²'],1,'giga = 10⁹.'),
 C('micro means multiply by',['10⁻³','10⁻⁶','10⁻⁹'],1,'micro = 10⁻⁶.'),
 C('364 cL =',['3.64 L','36.4 L','0.364 L'],0,'Divide by 100.'),
 C('2.5 Mm =',['2500 m','2 500 000 m','250 m'],1,'× 1 000 000.'),
 C('How many mL in 1 cL?',['10','100','1000'],0,'Arun\'s mistake was 100.'),
 C('Smallest mass?',['5 μg','5 ng','5 mg'],1,'nano is smallest.'),
 C('1 KB =',['1000 bytes','1024 bytes'],1,'2¹⁰ = 1024.')
];
CHAPTERS_DATA[7]={title:'Shapes and measurements',topics:TOPICS7,kw:KEYWORDS7,cyp:CYP7,quiz:QUIZ7,cypNote:'The online course does not show marks for these questions. Diagrams are redrawn from the book.'};

/* =================== CHAPTER 8 CONTENT (Fractions) =================== */
const RD=d=>`${d}&#775;`; // recurring dot over a digit
const STP=(sets,cap)=>W_('stp8',pickRow('sp',sets.map(s=>s.name))+`<div class="bigm" id="spQ"></div><div id="spLines" style="display:grid;gap:6px;max-width:460px;margin:0 auto;width:100%"></div><div class="readout" id="spWhy" style="font-size:15px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="spNext">Next step</button></div><span hidden class="spData">${encodeURIComponent(JSON.stringify(sets))}</span>`,cap);

const TOPICS8=[
{id:'8.0',title:'Warm-up: Getting started',src:'Chapter 8 Introduction',
 goals:['remember how to change a fraction into a decimal','remember how to add, subtract, multiply and divide fractions'],
 hook:{q:'A tangram is a square cut into 7 pieces (tans). If the whole square has area 1, what fraction is each piece?',a:`The book says each tan is ${F(1,4)}, ${F(1,8)} or ${F(1,16)} of the whole. You can find the area of a tangram shape by adding the pieces, or by subtracting from a bigger shape.`},
 big:'In this chapter you add, subtract, multiply and divide fractions, using written and mental methods, and learn to make calculations easier.',
 steps:[
 {t:'Fraction to decimal',refresh:true,body:`<p>Divide the numerator by the denominator.</p><div class="ex"><span class="kicker">From the book's warm-up</span><p>${F(5,8)} = 5 ÷ 8 = 0.625: it ends, so it is <b>terminating</b>.</p><p>${F(5,6)} = 5 ÷ 6 = 0.8${RD(3)}: the 3 repeats forever, so it is <b>recurring</b>.</p></div>`,
  vis:'term8',check:C('0.625 is',['terminating','recurring'],0,'It comes to an end.')},
 {t:'Adding and subtracting mixed numbers',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>${MX(3,1,9)} + ${MX(2,2,9)} = ${MX(5,3,9)} = ${MX(5,1,3)}</p><p>${MX(8,3,4)} − ${MX(2,1,3)} = ${MX(6,9,12)} − ${F(4,12)} = ${MX(6,5,12)}</p></div><p>Add (or subtract) the whole numbers, then the fractions with a common denominator. Simplify at the end.</p>`,
  check:C(`${MX(4,4,5)} + ${MX(1,7,10)} = ?`,[MX(5,11,10),MX(6,1,2),MX(5,1,2)],1,`${F(8,10)} + ${F(7,10)} = ${F(15,10)} = ${MX(1,1,2)}, so 5 + ${MX(1,1,2)} = ${MX(6,1,2)}.`)},
 {t:'Multiplying and dividing',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>${F(3,7)} × ${F(7,9)} = ${F(21,63)} = ${F(1,3)}</p><p>6 ÷ ${F(3,5)} = 6 × ${F(5,3)} = 10</p><p>4 ÷ ${F(2,5)} = 4 × ${F(5,2)} = 10</p><p>5 × (${F(3,5)} − ${F(1,2)}) = 5 × ${F(1,10)} = ${F(1,2)}</p></div>`,
  check:C(`6 ÷ ${F(3,5)} = ?`,['3.6','10',F(18,5)],1,`Turn ${F(3,5)} upside down and multiply: 6 × ${F(5,3)} = 10.`)}
 ],
 mistakes:[['Adding the denominators','Fractions need a common denominator; you add the numerators only.'],['Dividing by turning the first fraction upside down','Turn the fraction you are dividing BY upside down.']],
 bq:[
  Q('Getting started · Question 1','Use a written method to change to decimals. Say if each is terminating or recurring.'+subs([['a',F(5,8)],['b',F(5,6)]]),subs([['a','0.625, terminating'],['b','0.8'+RD(3)+', recurring']])),
  Q('Getting started · Question 2','Give each answer as a mixed number in its simplest form.'+subs([['a',`${MX(3,1,9)} + ${MX(2,2,9)}`],['b',`${MX(4,4,5)} + ${MX(1,7,10)}`],['c',`${MX(8,3,4)} − ${MX(2,1,3)}`]]),subs([['a',MX(5,1,3)],['b',MX(6,1,2)],['c',MX(6,5,12)]])),
  Q('Getting started · Question 3','Work out'+subs([['a',`${MX(5,2,3)} × 12`],['b',`6 ÷ ${F(3,5)}`]]),subs([['a','68'],['b','10']])),
  Q('Getting started · Question 4','Give each answer in its simplest form.'+subs([['a',`${F(3,7)} × ${F(7,9)}`],['b',`${F(4,5)} ÷ ${F(6,11)}`]]),subs([['a',F(1,3)],['b',MX(1,7,15)]])),
  Q('Getting started · Question 5','Work out mentally'+subs([['a',`${F(2,7)} + ${F(3,14)}`],['b',`${F(3,4)} − ${F(2,5)}`],['c',`4 ÷ ${F(2,5)}`],['d',`5 × (${F(3,5)} − ${F(1,2)})`]]),subs([['a',F(1,2)],['b',F(7,20)],['c','10'],['d',F(1,2)]]))
 ],checklist:[]},

{id:'8.1',title:'Fractions and recurring decimals',src:'Section 8.1',
 goals:['deduce whether fractions have recurring or terminating decimal equivalents'],
 hook:{q:'Marcus says 9/9 = 0.999… (following the pattern for ninths). Zara says 9/9 = 1. Who is right?',a:'Both! The book says their answers are not different: 0.9'+RD(9)+' = 1.'},
 big:'If you know one fraction is terminating (or recurring), you can often deduce what happens to related fractions.',
 steps:[
 {t:'Terminating or recurring?',body:`<p>A <span class="kw">terminating decimal</span> comes to an end: ${F(1,5)} = 0.2, ${F(13,25)} = 0.52.</p><p>A <span class="kw">recurring decimal</span> has digits that repeat forever: ${F(1,3)} = 0.${RD(3)} (the dot means the 3 repeats).</p><p>The decimal that is equal to a fraction is its <span class="kw">equivalent decimal</span>.</p>`,
  vis:'term8',check:C(`${F(1,9)} = 0.111… is`,['terminating','recurring'],1,'The 1 repeats forever.')},
 {t:'Worked example 8.1: deduce it',body:`<div class="ex"><span class="kicker">Worked example 8.1</span><p>${F(1,5)} = 0.2 (terminating). ${F(3,5)} = 3 × ${F(1,5)} = 3 × 0.2 = 0.6, so terminating.</p><p>${F(1,3)} = 0.${RD(3)} (recurring). ${F(2,3)} = 2 × ${F(1,3)} = 2 × 0.${RD(3)} = 0.${RD(6)}, so recurring.</p></div>`,
  check:C(`${F(1,8)} = 0.125. What is ${F(3,8)}?`,['0.375, terminating','0.3'+RD(7)+', recurring','0.125, terminating'],0,'3 × 0.125 = 0.375. This is Question 4.')},
 {t:'Simplify first!',body:`<p>Always check if the fraction can be simplified first.</p><div class="ex"><span class="kicker">Exercise 8.1, Questions 5 and 6</span><p>${F(1,6)} is recurring, but ${F(3,6)} = ${F(1,2)} = 0.5 is terminating.</p><p>${F(1,15)} is recurring, but ${F(3,15)} = ${F(1,5)} = 0.2 is terminating.</p></div><div class="plain"><span class="kicker">Exercise 8.1, Question 8</span><p>Sofia's rule only works if she adds: "<b>when it is written in its simplest form</b>". (Arun points out ${F(7,14)} = ${F(1,2)} and ${F(7,28)} = ${F(1,4)}.)</p></div>`,
  check:C(`Is ${F(3,12)} terminating or recurring?`,['terminating','recurring'],0,`${F(3,12)} = ${F(1,4)} = 0.25. This is from Question 6c.`)},
 {t:'Always, sometimes or never?',body:`<div class="scrollx"><table class="dt"><tr><th>Statement (proper fractions)</th><th>Answer</th></tr><tr><td>Denominator 7 → recurring</td><td>Always true</td></tr><tr><td>Denominator a multiple of 2 → recurring</td><td>Sometimes: ${F(1,6)} recurring, ${F(1,4)} terminating</td></tr><tr><td>Denominator a multiple of 10 → terminating</td><td>Sometimes: ${F(1,20)} terminating, ${F(1,30)} recurring</td></tr><tr><td>Denominator a power of 2 → recurring</td><td>Never: 0.5, 0.25, 0.125, 0.0625… all terminate</td></tr></table></div>`,
  check:C(`A fraction with denominator 16 is`,['always terminating','always recurring','sometimes recurring'],0,'16 is a power of 2. The book says these are never recurring.')},
 {t:'Fractions of an hour',body:`<div class="ex"><span class="kicker">Ed's method (Exercise 8.1, Question 9)</span><p>12 minutes = ${F(12,60)} = ${F(1,5)} of an hour = 0.2, so terminating.</p><p>20 minutes = ${F(20,60)} = ${F(1,3)}: recurring.</p><p>45 minutes = ${F(45,60)} = ${F(3,4)}: terminating.</p></div>`,
  check:C('55 minutes as a fraction of an hour is',[F(11,12)+', recurring',F(11,12)+', terminating',F(5,6)+', recurring'],0,`${F(55,60)} = ${F(11,12)}, which is recurring.`)}
 ],
 mistakes:[['Deciding before simplifying',`${F(3,6)} looks like sixths, but it is ${F(1,2)} = 0.5.`],['Thinking 0.999… is less than 1',`The book: ${F(9,9)} = 0.9${RD(9)} = 1.`]],
 bq:[
  Q('Exercise 8.1 · Question 1','Copy and complete: '+F(1,4)+' = 0.25 (terminating). '+F(2,4)+' = 2 × 0.25 = …; '+F(3,4)+' = 3 × 0.25 = …. Then the same for '+F(2,5)+' and '+F(4,5)+' using '+F(1,5)+' = 0.2.','0.5 and 0.75; 0.4 and 0.8. All terminating.'),
  Q('Exercise 8.1 · Question 2','Find the decimal for '+F(1,9)+'. Is it terminating or recurring? Then write '+F(2,9)+' to '+F(8,9)+' as decimals.','0.'+RD(1)+', recurring. '+F(2,9)+' = 0.'+RD(2)+', '+F(3,9)+' = 0.'+RD(3)+' … '+F(8,9)+' = 0.'+RD(8)+'. All recurring.'),
  Q('Exercise 8.1 · Question 3','Which other fractions give 0.'+RD(3)+' and 0.'+RD(6)+'? Marcus says '+F(9,9)+' = 0.'+RD(9)+'; Zara says '+F(9,9)+' = 1. Are their answers different?',F(3,9)+' = '+F(1,3)+' and '+F(6,9)+' = '+F(2,3)+'. Not different: 0.'+RD(9)+' = 1.'),
  Q('Exercise 8.1 · Question 4','Find '+F(1,8)+' as a decimal, then '+F(2,8)+' to '+F(7,8)+'.','0.125. Then 0.25, 0.375, 0.5, 0.625, 0.75, 0.875. All terminating. ('+F(2,8)+', '+F(4,8)+' and '+F(6,8)+' simplify to '+F(1,4)+', '+F(1,2)+' and '+F(3,4)+'.)'),
  Q('Exercise 8.1 · Question 5',subs([['a',F(1,6)+' is recurring. Are all proper fractions with denominator 6 recurring?'],['b',F(1,7)+' is recurring. Are all with denominator 7 recurring?']]),subs([['a','No: '+F(3,6)+' = '+F(1,2)+' = 0.5'],['b','Yes']])),
  Q('Exercise 8.1 · Question 6','Cards: '+[F(1,3),F(1,6),F(1,9),F(1,12),F(1,15)].join(', ')+'.'+subs([['a','Terminating or recurring?'],['b','The numerators all change to 2.'],['c','The numerators all change to 3.']]),subs([['a','Recurring (denominators are multiples of 3, numerators are 1).'],['b','Still recurring.'],['c',F(3,6)+' = '+F(1,2)+', '+F(3,12)+' = '+F(1,4)+', '+F(3,15)+' = '+F(1,5)+' are terminating. So a denominator with a factor of 3 is not always recurring.']])),
  Q('Exercise 8.1 · Question 7','Always, sometimes or never true?'+subs([['a','Denominator 7 → recurring'],['b','Denominator a multiple of 2 → recurring'],['c','Denominator a multiple of 10 → terminating'],['d','Denominator a power of 2 → recurring']]),subs([['a','Always'],['b','Sometimes'],['c','Sometimes'],['d','Never']])),
  Q('Exercise 8.1 · Question 8','Cards: '+[F(5,7),F(3,14),F(11,21),F(9,35),F(3,42)].join(', ')+'. Sofia: "Any fraction with a denominator that is a multiple of 7 is recurring." Arun: "Not true: '+F(7,14)+' = '+F(1,2)+'." What must Sofia add?','Recurring. E is not in simplest form ('+F(3,42)+' = '+F(1,14)+', still recurring). Sofia must add "when it is written in its simplest form".'),
  Q('Exercise 8.1 · Question 9','As a fraction of an hour, terminating or recurring?'+subs([['a','20 minutes'],['b','36 minutes'],['c','45 minutes'],['d','55 minutes'],['e','1 hour 8 minutes'],['f','3 hours 21 minutes']]),subs([['a',F(1,3)+' recurring'],['b',F(3,5)+' terminating'],['c',F(3,4)+' terminating'],['d',F(11,12)+' recurring'],['e',MX(1,2,15)+' recurring'],['f',MX(3,7,20)+' terminating']])),
  Q('Exercise 8.1 · Question 10','Without a calculator: terminating or recurring?'+subs([['a',F(8,3)],['b',F(21,5)],['c',F(28,9)],['d',F(39,12)]]),subs([['a','recurring'],['b','terminating'],['c','recurring'],['d','terminating']]))
 ],checklist:['I can tell if a fraction is terminating or recurring.','I simplify a fraction before deciding.']},

{id:'8.2',title:'Fractions and the order of operations',src:'Section 8.2',
 goals:['calculate with fractions and mixed numbers using the correct order of operations','estimate the answers to calculations'],
 hook:{q:`Is ${MX(2,1,3)} + ${F(4,9)} × ${F(1,2)} the same as (${MX(2,1,3)} + ${F(4,9)}) × ${F(1,2)}?`,a:'No. Without brackets, multiplication comes first. The first one is '+MX(2,5,9)+'.'},
 big:'Brackets, then indices, then × and ÷, then + and −. The same rules work for fractions.',
 steps:[
 {t:'Worked example 8.2',body:`<p>Use the correct order of operations.</p>`,
  vis:'ord8',check:C(`In ${MX(2,1,3)} + ${F(4,9)} × ${F(1,2)}, what do you do first?`,['the addition','the multiplication'],1,'× before +.')},
 {t:'Estimate first',body:`<p>Round each mixed number to the nearest whole number to estimate.</p><div class="ex"><span class="kicker">Exercise 8.2, Question 4a</span><p>${MX(8,9,10)} − (${MX(2,1,5)} + ${MX(3,5,8)})</p><p>Estimate: 9 − (2 + 4) = 3</p><p>Accurate: ${MX(3,3,40)}</p></div>`,
  check:C(`Estimate ${MX(5,1,9)} + ${MX(2,1,3)} × 16`,['37','112','23'],0,'5 + 2 × 16 = 37. The accurate answer is '+MX(42,4,9)+'.')},
 {t:'Squaring a mixed number',body:`<div class="ex"><span class="kicker">Exercise 8.2, Question 10</span><p>Marcus: ${MX(1,1,2)} = ${F(3,2)}, so (${F(3,2)})² = ${F(9,4)} = ${MX(2,1,4)} ✓</p><p>Arun: 1² + (${F(1,2)})² = ${MX(1,1,4)} ✗</p></div><div class="scrollx"><table class="dt"><tr><th>×</th><th>1</th><th>${F(1,2)}</th></tr><tr><th>1</th><td>1</td><td>${F(1,2)}</td></tr><tr><th>${F(1,2)}</th><td>${F(1,2)}</td><td>${F(1,4)}</td></tr></table></div><p>The box shows Arun misses the two halves. Rule: change to an improper fraction, square the top and the bottom, change back.</p>`,
  check:C(`(${MX(2,1,2)})² = ?`,[MX(4,1,4),MX(6,1,4),MX(5,1,2)],1,`${F(5,2)} squared = ${F(25,4)} = ${MX(6,1,4)}.`)},
 {t:'Problems in context',body:`<div class="ex"><span class="kicker">Exercise 8.2, Question 7</span><p>Bag 1: ${MX(2,4,5)} kg. Bag 2: twice bag 1 = ${MX(5,3,5)} kg. Total: ${MX(11,13,20)} kg.</p><p>Bag 3 = ${MX(11,13,20)} − (${MX(2,4,5)} + ${MX(5,3,5)}) = ${MX(3,1,4)} kg</p></div>`,
  check:C(`A triangle has perimeter 25 m and two sides ${MX(5,1,9)} m and ${MX(8,7,15)} m. Zara estimates the third side as ${MX(15,1,2)} m. Is that sensible?`,['Yes','No: it would be longer than the other two sides added together'],1,'The book says her estimate is too long. The third side is '+MX(11,19,45)+' m.')}
 ],
 mistakes:[['Working left to right without thinking','× and ÷ come before + and −.'],['Squaring the whole number and fraction separately','Change to an improper fraction first.']],
 bq:[
  Q('Exercise 8.2 · Question 1','Copy and complete.'+subs([['a',`${MX(5,2,3)} + (${F(3,5)} − ${F(1,2)})`],['b',`10 − ${F(5,6)} × ${F(7,10)}`],['c',`5 ÷ ${F(3,4)} + (${F(2,3)})²`]]),subs([['a',`${F(1,10)} in the brackets; ${MX(5,20,30)} + ${F(3,30)} = ${MX(5,23,30)}`],['b',`${F(35,60)} = ${F(7,12)}; ${MX(9,12,12)} − ${F(7,12)} = ${MX(9,5,12)}`],['c',`${F(4,9)}; ${F(20,3)}; ${F(60,9)} + ${F(4,9)} = ${F(64,9)} = ${MX(7,1,9)}`]])),
  Q('Exercise 8.2 · Question 2','Mixed number answers, simplest form.'+subs([['a',`${MX(2,1,8)} + ${F(1,4)} × ${F(3,4)}`],['b',`${F(9,10)} × ${F(1,2)} + ${MX(2,4,5)}`],['c',`${MX(4,1,3)} − (${MX(5,1,2)} − ${MX(3,1,6)})`],['d',`${F(2,3)} ÷ ${F(4,9)} + ${MX(2,1,4)}`]]),subs([['a',MX(2,5,16)],['b',MX(3,1,4)],['c','2'],['d',MX(3,3,4)]])),
  Q('Exercise 8.2 · Question 3',`Estimate, then work out: ${MX(6,4,5)} + ${MX(3,1,4)} − (${MX(5,2,3)} − ${MX(2,7,10)})`,'Estimate, for example: 7 + 3 − (6 − 3) = 7. Accurate: '+MX(7,1,12)+'.'),
  Q('Exercise 8.2 · Question 4','i Estimate, ii work out.'+subs([['a',`${MX(8,9,10)} − (${MX(2,1,5)} + ${MX(3,5,8)})`],['b',`${MX(7,2,3)} + (${MX(2,5,12)} − ${F(7,8)})`],['c',`${MX(5,1,9)} + ${MX(2,1,3)} × 16`],['d',`${MX(15,3,4)} − ${F(7,12)} × ${F(1,2)}`]]),subs([['a','i 3, ii '+MX(3,3,40)],['b','i 9, ii '+MX(9,5,24)],['c','i 37, ii '+MX(42,4,9)],['d','i '+MX(15,3,4)+', ii '+MX(15,11,24)]])),
  Q('Exercise 8.2 · Question 5',`Fiona changes everything to improper fractions: ${MX(5,2,3)} − (${MX(1,3,5)} + ${MX(2,5,6)}) = ${F(37,30)} = ${MX(1,7,30)}. Critique her method. Is there an easier one?`,'Your own answer. The book suggests: it might be easier to work with the whole numbers and the fractions separately.'),
  Q('Exercise 8.2 · Question 6',`A triangle has perimeter 25 m and sides ${MX(5,1,9)} m and ${MX(8,7,15)} m.`+subs([['a','Write the calculation for the third side.'],['b',`Zara estimates about ${MX(15,1,2)} m. Comment.`],['c','Work out the third side.']]),subs([['a',`25 − (${MX(5,1,9)} + ${MX(8,7,15)})`],['b','Too long: it is more than the other two sides added together, which is not possible.'],['c',MX(11,19,45)+' m']])),
  Q('Exercise 8.2 · Question 7',`Bag 1 is ${MX(2,4,5)} kg. Bag 2 is twice bag 1. The total of three bags is ${MX(11,13,20)} kg. Find bag 3.`,MX(3,1,4)+' kg'),
  Q('Exercise 8.2 · Question 8',`Complete: 6 ÷ ${F(4,5)} + ${MX(3,1,4)} × 5`,`${F(30,4)} + ${F(65,4)} = ${F(95,4)} = ${MX(23,3,4)}`),
  Q('Exercise 8.2 · Question 9','Find the area.'+subs([['a',`Parallelogram: base ${MX(1,2,3)} + ${F(5,6)} m, height ${F(3,4)} m`],['b',`Right-angled triangle: height ${F(10,3)} cm, base ${MX(4,7,8)} cm`],['c',`Circle: diameter ${F(7,11)} m, use π = ${F(22,7)}`]]),subs([['a',MX(1,7,8)+' m²'],['b',MX(8,1,8)+' cm²'],['c',MX(1,3,11)+' m² (the answer printed in the course)']])),
  Q('Exercise 8.2 · Question 10',`Marcus and Arun square ${MX(1,1,2)} in different ways. Whose method is correct?`,`Marcus (improper fraction, square top and bottom): ${MX(2,1,4)}. Arun squares 1 and ${F(1,2)} separately and misses the two halves.`),
  Q('Exercise 8.2 · Question 11','Work out'+subs([['a',`(${MX(2,1,2)})² − ${MX(2,1,2)}`],['b',`9 × ${MX(3,1,3)} − (${F(2,3)})²`],['c',`${MX(4,1,5)} + 10 × (${MX(1,1,5)})²`]]),subs([['a',MX(3,3,4)],['b',MX(29,5,9)],['c',MX(18,3,5)]])),
  Q('Exercise 8.2 · Question 12',`A square of side ${MX(2,1,3)} m is joined to a rectangle ${MX(2,1,3)} m by ${MX(5,1,2)} m. Write the calculation and find the area.`,`(${MX(2,1,3)})² + ${MX(2,1,3)} × ${MX(5,1,2)}, or ${MX(2,1,3)} × (${MX(2,1,3)} + ${MX(5,1,2)}). Area = ${MX(18,5,18)} m².`)
 ],checklist:['I use the correct order of operations with fractions.','I estimate before calculating.','I can square a mixed number.']},

{id:'8.3',title:'Multiplying fractions',src:'Section 8.3',
 goals:['cancel common factors before multiplying fractions','estimate the answers to calculations'],
 hook:{q:`Sofia worked out 16 × ${F(11,24)} by cancelling, but still had to simplify ${F(44,6)} at the end. Why?`,a:'She cancelled using 4. If she had used the highest common factor, 8, the answer would already be in its simplest form: 2 × '+F(11,3)+' = '+MX(7,1,3)+'.'},
 big:'Cancel common factors before you multiply. Use the highest common factor and your answer is already simplest.',
 steps:[
 {t:'Cancel, then multiply',body:`<p><span class="kw">Cancelling common factors</span> makes the numbers smaller before you multiply.</p>`,
  vis:'cancel8',check:C(`${F(3,4)} × 12 = ?`,['9','36','4'],0,'4 and 12 cancel by 4: 3 × 3 = 9.')},
 {t:'Mixed numbers: improper first',body:`<div class="ex"><span class="kicker">Worked example 8.3 (e)</span><p>${MX(2,1,5)} × ${F(15,22)} = ${F(11,5)} × ${F(15,22)}</p><p>5 cancels into 15 (→ 1 and 3). 11 cancels into 22 (→ 1 and 2).</p><p>= ${F(1,1)} × ${F(3,2)} = ${F(3,2)} = ${MX(1,1,2)}</p></div>`,
  check:C(`${F(2,7)} × ${F(14,15)} = ?`,[F(4,15),F(28,105),F(2,15)],0,'7 cancels into 14: '+F(2,1)+' × '+F(2,15)+' = '+F(4,15)+'.')},
 {t:'Fraction of what is left',body:`<div class="ex"><span class="kicker">Razi's method (Exercise 8.3, Question 6)</span><p>I eat ${F(1,4)} of a pizza. My brother eats ${F(2,3)} of what is left.</p><p>${F(3,4)} is left, so ${F(3,4)} × ${F(2,3)} = ${F(1,2)}.</p><p>Check by multiplying first: ${F(6,12)} = ${F(1,2)} ✓</p></div>`,
  check:C(`Guests eat ${F(5,8)} of a cake. Sam eats ${F(1,3)} of what is left. What fraction does Sam eat?`,[F(1,8),F(5,24),F(1,3)],0,`${F(3,8)} is left: ${F(3,8)} × ${F(1,3)} = ${F(1,8)}.`)},
 {t:'Bigger or smaller?',body:`<div class="plain"><p>× a <b>proper</b> fraction → the answer is <b>smaller</b> (8 × ${F(1,2)} = 4).</p><p>× an <b>improper</b> fraction or a <b>mixed number</b> → the answer is <b>greater</b>.</p></div><div class="ex"><span class="kicker">Exercise 8.3, Question 10</span><p>3 × ${F(3,4)}: smaller, ${MX(2,1,4)}</p><p>${MX(6,2,3)} × ${MX(1,1,4)}: bigger, ${MX(8,1,3)}</p></div>`,
  check:C(`Is ${F(4,3)} × ${F(9,8)} bigger or smaller than ${F(4,3)}?`,['bigger','smaller'],0,`${F(9,8)} is improper. The answer is ${MX(1,1,2)}.`)}
 ],
 mistakes:[['Cancelling two numerators together','Cancel a numerator with a denominator.'],['Leaving mixed numbers as they are','Change mixed numbers to improper fractions before multiplying.']],
 bq:[
  Q('Exercise 8.3 · Questions 1 and 4','Cancel, then multiply.'+subs([['a',`${F(3,4)} × 12`],['b',`${F(5,7)} × 28`],['c',`${F(4,5)} × 45`],['d',`${F(3,8)} × 72`],['e',`${F(7,11)} × 132`],['f',`${F(7,9)} × 180`],['g',`${F(1,12)} × 30`],['h',`${F(9,14)} × 35`]]),subs([['a','9'],['b','20'],['c','36'],['d','27'],['e','84'],['f','140'],['g',MX(2,1,2)],['h',MX(22,1,2)]])),
  Q('Exercise 8.3 · Question 2','Mixed numbers in simplest form.'+subs([['a',`${F(3,8)} × 36`],['b',`${F(4,9)} × 39`],['c',`${F(5,6)} × 8`],['d',`${F(7,10)} × 45`]]),subs([['a',MX(13,1,2)],['b',MX(17,1,3)],['c',MX(6,2,3)],['d',MX(31,1,2)]])),
  Q('Exercise 8.3 · Question 3',`Sofia: 16 × ${F(11,24)} = 4 × ${F(11,6)} = ${F(44,6)} = ${MX(7,2,6)} = ${MX(7,1,3)}. Why did she have to cancel at the end? Complete: "If you cancel using the ……, your answer will always be in its simplest form."`,`She cancelled by 4 instead of the highest common factor 8: 2 × ${F(11,3)} = ${F(22,3)} = ${MX(7,1,3)}. Missing words: highest common factor.`),
  Q('Exercise 8.3 · Question 5','Lowest terms.'+subs([['a',`${F(6,7)} × ${F(5,9)}`],['b',`${F(3,8)} × ${F(5,6)}`],['c',`${F(8,9)} × ${F(3,13)}`],['d',`${F(8,5)} × ${F(5,12)}`],['e',`${F(8,21)} × ${F(9,20)}`],['f',`${F(2,5)} × ${F(15,16)}`]]),subs([['a',F(10,21)],['b',F(5,16)],['c',F(8,39)],['d',F(2,3)],['e',F(6,35)],['f',F(3,8)]])),
  Q('Exercise 8.3 · Question 6','Use Razi\'s method.'+subs([['a',`Guests eat ${F(5,8)} of a cake. Sam eats ${F(1,3)} of what is left. What fraction does Sam eat?`],['b',`Guests eat ${F(7,10)} of the rolls. Ed eats ${F(5,6)} of what is left. What fraction does Ed eat?`]]),subs([['a',F(1,8)],['b',F(1,4)]])),
  Q('Exercise 8.3 · Question 7','distance = average speed × time. Lewis drives for 50 minutes at 220 km/h. He thinks he travels more than 180 km. Is he correct?',`Yes: ${F(50,60)} × 220 = ${MX(183,1,3)} km, which is more than 180 km.`),
  Q('Exercise 8.3 · Question 8',`Mia estimates by rounding one fraction to the nearest half and the other to the nearest whole number (${MX(2,1,2)} × ${MX(2,4,15)} ≈ ${MX(2,1,2)} × 2 = 5). Estimate and work out ${MX(1,1,2)} × ${MX(3,3,5)} and others.`,'The course says answers will vary for the estimates. Work out the accurate answers and compare.'),
  Q('Exercise 8.3 · Question 9','Marcus: "Multiplying a positive number by a proper fraction gives a smaller number." Complete: × an improper fraction → ……; × a mixed number → …….','Greater; greater. (Specialising: 8 × '+F(1,2)+' = 4 < 8.)'),
  Q('Exercise 8.3 · Question 10','Bigger or smaller than the first number? Then work out.'+subs([['a',`3 × ${F(3,4)}`],['b',`${MX(6,2,3)} × ${MX(1,1,4)}`],['c',`${F(4,3)} × ${F(9,8)}`]]),subs([['a','smaller, '+MX(2,1,4)],['b','bigger, '+MX(8,1,3)],['c','bigger, '+MX(1,1,2)]])),
  Q('Exercise 8.3 · Question 11','Work out each card.'+subs([['A',`(${F(2,3)} + ${F(3,4)}) × ${F(4,11)}`],['B',`(${MX(1,1,2)} − ${F(7,8)}) × ${F(26,15)}`],['C',`${MX(3,1,2)} × ${F(4,5)} × ${F(10,3)}`],['D',`(2 − ${F(1,3)}) × (1 − ${F(4,5)})`],['E',`(${F(5,4)})² − ${MX(1,3,8)} × ${F(2,11)}`],['F',`${MX(5,1,3)} − ${MX(5,3,4)} × ${F(8,9)}`]]),subs([['A',F(17,33)],['B',MX(1,1,12)],['C',MX(9,1,3)],['D',F(1,3)],['E',MX(1,5,16)],['F',F(2,9)]]))
 ],checklist:['I cancel common factors before multiplying.','I use the highest common factor.','I know when the answer will be bigger or smaller.']},

{id:'8.4',title:'Dividing fractions',src:'Section 8.4',
 goals:['cancel common factors before dividing fractions','estimate the answers to calculations'],
 hook:{q:`Is 7 ÷ ${F(3,4)} bigger or smaller than 7?`,a:'Bigger! Dividing by a proper fraction gives a bigger answer: 7 ÷ '+F(3,4)+' = '+MX(9,1,3)+'.'},
 big:'To divide by a fraction, turn it upside down and multiply (multiply by the reciprocal). Then cancel common factors.',
 steps:[
 {t:'Flip and multiply',body:`<p>Turn the fraction you are dividing by upside down, then multiply. This is <b>multiplying by the reciprocal</b>.</p>`,
  vis:'recip8',check:C(`18 ÷ ${F(2,3)} = ?`,['12','27',F(36,3)],1,`18 × ${F(3,2)}: 2 cancels into 18 → 9 × 3 = 27.`)},
 {t:'Mixed numbers',body:`<div class="ex"><span class="kicker">Worked example 8.4 (d)</span><p>${MX(2,4,5)} ÷ ${MX(1,3,25)} = ${F(14,5)} ÷ ${F(28,25)}</p><p>= ${F(14,5)} × ${F(25,28)}: 14 cancels into 28 (→ 1 and 2), 5 into 25 (→ 1 and 5)</p><p>= ${F(1,1)} × ${F(5,2)} = ${F(5,2)} = ${MX(2,1,2)}</p></div>`,
  check:C(`${F(1,7)} ÷ ${F(5,21)} = ?`,[F(3,5),F(5,147),F(5,3)],0,`${F(1,7)} × ${F(21,5)}: 7 cancels into 21 → ${F(3,5)}.`)},
 {t:'Check with the inverse',body:`<p>Helen checks a division by multiplying back.</p><div class="ex"><span class="kicker">Exercise 8.4, Question 9a</span><p>${F(2,5)} ÷ ${F(3,7)} = ${F(2,5)} × ${F(7,3)} = ${F(14,15)}</p><p>Check: ${F(14,15)} × ${F(3,7)} = ${F(2,5)} ✓</p></div>`,
  check:C(`${F(6,7)} ÷ ${F(3,4)} = ?`,[MX(1,1,7),F(18,28),F(9,14)],0,`${F(6,7)} × ${F(4,3)} = ${F(8,7)} = ${MX(1,1,7)}.`)},
 {t:'Bigger or smaller?',body:`<div class="plain"><p>÷ a <b>proper</b> fraction → <b>bigger</b> (3 ÷ ${F(1,2)} = 6).</p><p>÷ an <b>improper</b> fraction or a <b>mixed number</b> → <b>smaller</b>.</p></div><div class="ex"><span class="kicker">Exercise 8.4, Question 8</span><p>Arun thinks mixed ÷ mixed always gives a mixed number. Not true: ${MX(2,1,2)} ÷ ${MX(3,1,4)} = ${F(10,13)}.</p></div>`,
  check:C(`${MX(4,2,5)} ÷ ${MX(1,1,10)} is`,['bigger than 4 2/5','smaller than 4 2/5'],1,'Dividing by a mixed number gives a smaller answer: 4.')}
 ],
 mistakes:[['Flipping the first fraction','Flip the fraction you divide BY (the second one).'],['Forgetting to change mixed numbers','Make them improper fractions before flipping.']],
 bq:[
  Q('Exercise 8.4 · Question 1','Copy and complete.'+subs([['a',`16 ÷ ${F(4,7)}`],['b',`21 ÷ ${F(3,5)}`],['c',`14 ÷ ${F(2,9)}`],['d',`8 ÷ ${F(4,11)}`]]),subs([['a','28'],['b','35'],['c','63'],['d','22']])),
  Q('Exercise 8.4 · Question 2',`Match: A 25 ÷ ${F(5,8)}, B 22 ÷ ${F(2,3)}, C 6 ÷ ${F(4,9)}, D 32 ÷ ${F(6,13)}, E 42 ÷ ${F(4,7)} with i 33, ii ${MX(73,1,2)}, iii 40, iv ${MX(13,1,2)}, v ${MX(69,1,3)}.`,'A and iii, B and i, C and iv, D and v, E and ii'),
  Q('Exercise 8.4 · Question 3','Lowest terms.'+subs([['a',`${F(8,9)} ÷ ${F(4,7)}`],['b',`${F(7,9)} ÷ ${F(2,5)}`],['c',`${F(6,7)} ÷ ${F(3,14)}`],['d',`${F(5,6)} ÷ ${F(15,24)}`]]),subs([['a',MX(1,5,9)],['b',MX(1,17,18)],['c','4'],['d',MX(1,1,3)]])),
  Q('Exercise 8.4 · Question 4',`Order from smallest: A ${F(25,31)} ÷ ${F(5,8)}, B ${F(8,15)} ÷ ${F(12,25)}, C ${F(9,28)} ÷ ${F(15,42)}, D ${F(6,7)} ÷ ${F(9,10)}.`,`C ${F(9,10)}, D ${F(20,21)}, B ${MX(1,1,9)}, A ${MX(1,9,31)}`),
  Q('Exercise 8.4 · Question 5',`Jake estimates by rounding each mixed number to the nearest whole number. Estimate and work out ${MX(1,1,2)} ÷ ${MX(1,4,5)} and others.`,'The course says answers will vary for the estimates.'),
  Q('Exercise 8.4 · Question 6','Zara: "Dividing a positive number by a proper fraction gives a bigger number." Complete: ÷ an improper fraction → ……; ÷ a mixed number → …….','Smaller; smaller.'),
  Q('Exercise 8.4 · Question 7','Bigger or smaller? Then work out.'+subs([['a',`7 ÷ ${F(3,4)}`],['b',`${MX(4,2,5)} ÷ ${MX(1,1,10)}`],['c',`${MX(3,2,3)} ÷ ${F(7,4)}`]]),subs([['a','bigger, '+MX(9,1,3)],['b','smaller, 4'],['c','smaller, '+MX(2,2,21)]])),
  Q('Exercise 8.4 · Question 8','Arun: "A mixed number divided by a mixed number always gives a mixed number." True?',`Not true. Dividing by a larger mixed number gives a proper fraction: ${MX(2,1,2)} ÷ ${MX(3,1,4)} = ${F(10,13)}.`),
  Q('Exercise 8.4 · Question 9','Work out, then check with the inverse.'+subs([['a',`${F(2,5)} ÷ ${F(3,7)}`],['b',`${F(4,7)} ÷ ${F(1,5)}`],['c',`${F(6,7)} ÷ ${F(3,4)}`],['d',`${F(8,9)} ÷ ${F(4,5)}`],['e',`${F(2,9)} ÷ ${F(6,11)}`],['f',`${F(10,11)} ÷ ${F(5,6)}`]]),subs([['a',F(14,15)],['b',MX(2,6,7)],['c',MX(1,1,7)],['d',MX(1,1,9)],['e',F(11,27)],['f',MX(1,1,11)]])),
  Q('Exercise 8.4 · Question 10',`The circumference of a circle is ${MX(14,1,7)} cm. Sofia estimates the diameter is just under 5 cm. Explain her estimate and check it with π = ${F(22,7)}.`,`For example: π ≈ 3 and 15 ÷ 3 = 5. Accurate: ${F(99,7)} × ${F(7,22)} = ${F(9,2)} = ${MX(4,1,2)} cm.`),
  Q('Exercise 8.4 · Question 11','Work out'+subs([['a',`(1 − ${F(1,3)}) ÷ (1 − ${F(3,5)})`],['b',`(${F(2,5)} + ${F(3,10)}) ÷ ${F(7,15)}`],['c',`${MX(5,1,3)} − ${MX(1,3,7)} ÷ ${F(5,14)}`]]),subs([['a',MX(1,2,3)],['b',MX(1,1,2)],['c',MX(1,1,3)]])),
  Q('Exercise 8.4 · Question 12',`average speed = distance ÷ time. Sebastian travels ${MX(115,5,8)} km in ${MX(1,1,4)} hours. Find his average speed.`,MX(92,1,2)+' km/h'),
  Q('Exercise 8.4 · Question 13',`Which is greater: (${MX(2,1,2)} − ${F(4,5)}) ÷ ${F(34,15)} or (${F(2,3)})² + ${MX(1,5,6)} ÷ ${MX(5,1,2)}?`,`The second: the first is ${F(3,4)} = ${F(27,36)}, the second is ${F(7,9)} = ${F(28,36)}.`)
 ],checklist:['I divide by turning the fraction upside down and multiplying.','I cancel common factors.','I can check a division with multiplication.']},

{id:'8.5',title:'Making calculations easier',src:'Section 8.5',
 goals:['simplify calculations containing decimals and fractions'],
 hook:{q:'How can you work out 1.5 × 1.5 × 16 in your head?',a:'Write 1.5 as '+F(3,2)+'. Then '+F(3,2)+' × '+F(3,2)+' = '+F(9,4)+', and '+F(9,4)+' × 16 = 9 × 4 = 36.'},
 big:'Change between fractions and decimals to make a calculation easier. Always use the correct order of operations.',
 steps:[
 {t:'Choose a strategy',body:`<p>The book calls these choices <span class="kw">strategies</span>. Look for ways to get whole numbers.</p><div class="ex"><span class="kicker">Worked example 8.5 (a)</span><p>(${F(1,4)} + 2.75)² + 2</p><p>${F(1,4)} = 0.25, and 0.25 + 2.75 = 3</p><p>3² + 2 = 9 + 2 = 11</p></div>`,
  check:C(`(${F(1,2)} + 5.5)² − 1 = ?`,['35','36','30.25'],0,`${F(1,2)} + 5.5 = 6, 6² = 36, 36 − 1 = 35.`)},
 {t:'Decimals into fractions',body:`<div class="ex"><span class="kicker">Worked example 8.5 (b) and (c)</span><p>1.5 × 1.5 × 16 = ${F(3,2)} × ${F(3,2)} × 16 = ${F(9,4)} × 16 = 9 × 4 = 36</p><p>0.32 × 5² = ${F(32,100)} × 25 = 32 ÷ 4 = 8</p></div>`,
  vis:'cancel8',check:C('2.75 × 18 = ?',[MX(49,1,2),'49','45.5'],0,`2.75 = ${F(11,4)}: ${F(11,4)} × 18 = ${F(99,2)} = ${MX(49,1,2)}.`)},
 {t:'Formulas with fractions',body:`<div class="ex"><span class="kicker">Exercise 8.5, Question 12</span><p>K = ${F(1,2)}mv². When m = ${MX(2,1,4)} and v = ${MX(1,1,3)}: K = ${F(1,2)} × ${F(9,4)} × ${F(16,9)} = 2</p><p>Make v the subject: v = √(${F('2K','m')})</p><p>K = 18, m = 25: v = √(${F(36,25)}) = ${F(6,5)} = ${MX(1,1,5)}</p></div>`,
  check:C(`0.8² × ${MX(7,1,2)} = ?`,[MX(4,4,5),'6','4.8'],0,`(${F(4,5)})² × ${F(15,2)} = ${F(16,25)} × ${F(15,2)} = ${F(24,5)} = ${MX(4,4,5)}.`)}
 ],
 mistakes:[['Ignoring the order of operations','Brackets and powers first, then × and ÷, then + and −.'],['Keeping awkward decimals','Change 1.25, 2.75, 0.32… into fractions if it lets you cancel.']],
 bq:[
  Q('Exercise 8.5 · Questions 1 and 2','Work out'+subs([['a',`(${F(1,2)} + 5.5)² − 1`],['b',`(${MX(3,1,5)} − 0.2)³ + 23`],['c',`6² − (${MX(3,3,10)} + 0.7)`],['d',`6 × (3.25 + ${MX(4,3,4)})`],['e',`(2.1 + ${MX(4,9,10)})²`],['f',`4 × 3.2 − ${F(4,5)}`]]),subs([['a','35'],['b','50'],['c','32'],['d','48'],['e','49'],['f','12']])),
  Q('Exercise 8.5 · Questions 3 and 4','Work out'+subs([['a','1.5 × 2.5 × 40'],['b',`1.25 × ${MX(3,1,2)} × 56`],['c','2.75 × 18'],['d','1.5 × 3.5 × 24'],['e',`2.25 × ${MX(1,1,2)} × 32`],['f','3.75 × 28']]),subs([['a','150'],['b','245'],['c',MX(49,1,2)],['d','126'],['e','108'],['f','105']])),
  Q('Exercise 8.5 · Question 5','Akeno and Dae work out the volume of a cuboid in different ways (one with fractions, one step by step with decimals). Critique, and say whose method is easier if the length is 14 cm or 15 cm.','Your own answer. The book suggests: 14 cm suits Dae (14 × 2.5 is a whole number); 15 cm suits Akeno (15 does not divide exactly by 2).'),
  Q('Exercise 8.5 · Questions 6 and 7','Work out'+subs([['a','0.28 × 5²'],['b',`0.7 × ${MX(4,2,7)}`],['c','1.3 × (4³ − 4)'],['d',`1.6 × ${F(5,8)}`],['e',`0.81 × ${MX(1,1,9)}`],['f','0.328 × 5³']]),subs([['a','7'],['b','3'],['c','78'],['d','1'],['e',F(9,10)],['f','41']])),
  Q('Exercise 8.5 · Question 8',`A path is 3.2 m long and ${F(5,8)} m wide. What is its area?`,'2 m²'),
  Q('Exercise 8.5 · Question 9',`Choose a strategy and work out 0.8² × ${MX(7,1,2)}.`,`For example: (${F(4,5)})² × ${F(15,2)} = ${F(24,5)} = ${MX(4,4,5)}`),
  Q('Exercise 8.5 · Question 10',`A right-angled triangle has area ${MX(1,1,20)} m² and height 0.9 m. Find its length (base).`,MX(2,1,3)+' m'),
  Q('Exercise 8.5 · Question 11',`Use the best strategy to work out 4.25 × √(${MX(1,7,9)}).`,`${MX(4,1,4)} × √(${F(16,9)}) = ${F(17,4)} × ${F(4,3)} = ${F(17,3)} = ${MX(5,2,3)}`),
  Q('Exercise 8.5 · Question 12',`K = ${F(1,2)}mv².`+subs([['a',`Find K when m = ${MX(2,1,4)}, v = ${MX(1,1,3)}.`],['b','Hiromi rearranges to v = √(2K) ÷ m. Show this is wrong.'],['c','Make v the subject correctly.'],['d','Find v when K = 18 and m = 25, and check.']]),subs([['a','K = 2'],['b',`√(2 × 2) ÷ ${MX(2,1,4)} = ${F(8,9)}, but v = ${MX(1,1,3)}.`],['c',`v = √(${F('2K','m')})`],['d',`v = √(${F(36,25)}) = ${F(6,5)} = ${MX(1,1,5)}. Check: ${F(1,2)} × 25 × (${F(6,5)})² = 18.`]]))
 ],checklist:['I can change decimals to fractions to make a calculation easier.','I use the correct order of operations.']}
];

const KEYWORDS8=[
 {id:'k81',topic:'8.1',t:'terminating decimal',d:'A decimal that comes to an end, like 0.625.'},
 {id:'k82',topic:'8.1',t:'recurring decimal',d:'A decimal with digits that repeat forever, like 0.333…, written with a dot over the 3.'},
 {id:'k83',topic:'8.1',t:'equivalent decimal',d:'The decimal that is equal to a fraction, like 0.2 for 1/5.'},
 {id:'k84',topic:'8.3',t:'cancelling common factors',d:'Dividing a numerator and a denominator by the same number before you multiply.'},
 {id:'k85',topic:'8.4',t:'reciprocal',d:'A fraction turned upside down. Dividing by a fraction is the same as multiplying by its reciprocal.'},
 {id:'k86',topic:'8.5',t:'strategies',d:'Different ways of making a calculation easier, like changing a decimal into a fraction.'}
];
const CYP8=[
 {p:'1',q:'Terminating or recurring?'+subs([['a',F(4,9)],['b',F(3,16)],['c',F(8,15)],['d',MX(1,7,32)]]),a:subs([['a','recurring'],['b','terminating'],['c','recurring'],['d','terminating']])},
 {p:'2',q:'Mixed numbers, simplest form.'+subs([['a',`${MX(4,7,8)} + ${F(1,2)} × ${F(3,4)}`],['b',`${F(2,5)} ÷ ${F(3,10)} + ${MX(1,1,4)}`],['c',`${MX(5,1,2)} − (${MX(2,1,5)} − ${MX(1,2,3)})`]]),a:subs([['a',MX(5,1,4)],['b',MX(2,7,12)],['c',MX(4,29,30)]])},
 {p:'3',q:'Cancel common factors before multiplying.'+subs([['a',`${F(5,8)} × 20`],['b',`${F(7,9)} × ${F(12,35)}`]]),a:subs([['a',MX(12,1,2)],['b',F(4,15)]])},
 {p:'4',q:'Cancel common factors before multiplying.'+subs([['a',`40 ÷ ${F(5,6)}`],['b',`${F(9,52)} ÷ ${F(3,13)}`]]),a:subs([['a','48'],['b',F(3,4)]])},
 {p:'5',q:'Work out'+subs([['a',`8 × (6.25 + ${MX(3,3,4)})`],['b','1.25 × 2.5 × 16'],['c',`1.2 × ${F(5,18)}`]]),a:subs([['a','80'],['b','50'],['c',F(1,3)]])}
];
const QUIZ8=[
 C(`${F(5,8)} as a decimal is`,['0.625','0.58','0.85'],0,'5 ÷ 8.'),
 C(`${F(1,3)} = 0.333… is`,['terminating','recurring'],1,'Repeats forever.'),
 C(`${F(3,6)} is`,['terminating','recurring'],0,`= ${F(1,2)} = 0.5.`),
 C(`${F(9,9)} = 0.999… equals`,['1','less than 1'],0,'The book says they are the same.'),
 C('Denominator a power of 2 →',['always terminating','recurring'],0,'Never recurring.'),
 C('45 minutes as a fraction of an hour',[F(3,4),F(4,5),F(9,10)],0,'45/60.'),
 C(`${MX(2,1,3)} + ${F(4,9)} × ${F(1,2)} = ?`,[MX(2,5,9),MX(1,7,18)],0,'× first.'),
 C(`(${MX(1,1,2)})² =`,[MX(2,1,4),MX(1,1,4)],0,`${F(9,4)}.`),
 C(`${F(3,4)} × 12 =`,['9','16','3'],0,'Cancel by 4.'),
 C(`${F(2,3)} × 18 =`,['12','27','6'],0,'Cancel by 3.'),
 C('× a proper fraction makes the answer',['smaller','bigger'],0,'8 × ½ = 4.'),
 C(`To divide by ${F(3,4)}, multiply by`,[F(4,3),F(3,4)],0,'The reciprocal.'),
 C(`18 ÷ ${F(2,3)} =`,['27','12'],0,'18 × 3/2.'),
 C('÷ a proper fraction makes the answer',['bigger','smaller'],0,'3 ÷ ½ = 6.'),
 C(`${MX(2,1,2)} ÷ ${MX(3,1,4)} =`,[F(10,13),MX(1,3,10)],0,'A proper fraction.'),
 C('1.5 × 1.5 × 16 =',['36','24','32'],0,'9/4 × 16.'),
 C('0.32 × 5² =',['8','1.6','16'],0,'32/100 × 25.'),
 C('2.75 = ',[F(11,4),F(7,4),F(11,2)],0,'2 3/4.')
];
CHAPTERS_DATA[8]={title:'Fractions',topics:TOPICS8,kw:KEYWORDS8,cyp:CYP8,quiz:QUIZ8,cypNote:'The online course does not show marks for these questions.'};

/* =================== CHAPTER 9 CONTENT (Sequences and functions) =================== */
const FM=(steps,lab)=>`<div class="row" style="justify-content:center;gap:6px;font-family:var(--mono);font-weight:700;flex-wrap:wrap"><span>x</span>${steps.map(s=>`<span>→</span><span class="plain" style="display:inline-block;padding:6px 12px;border-radius:12px">${s}</span>`).join('')}<span>→</span><span>y</span></div>`;
const TOPICS9=[
{id:'9.0',title:'Warm-up: Getting started',src:'Chapter 9 Introduction',
 goals:['remember term-to-term and position-to-term rules','remember nth term rules and function machines'],
 hook:{q:'The word "algebra" comes from the title of a book. Which book?',a:'Hisab al-jabr w\'al-muqabala, written by the Persian mathematician Muhammad ibn Mūsā al-Khwārizmī in 820 CE. The book says it was the first book ever written about algebra.'},
 big:'A term-to-term rule takes you from one term to the next. The nth term rule takes you straight from the position number to the term.',
 steps:[
 {t:'Term-to-term rules',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>4, ${MX(4,2,5)}, ${MX(4,4,5)}, ${MX(5,1,5)}, …: add ${F(2,5)}. Next: ${MX(5,3,5)}, 6</p><p>8.5, 8.2, 7.9, 7.6, …: subtract 0.3. Next: 7.3, 7</p></div>`,
  vis:'seq9',check:C('What comes after 7.6 in 8.5, 8.2, 7.9, 7.6, …?',['7.3','7.4','7.9'],0,'Subtract 0.3.')},
 {t:'Position-to-term rule',refresh:true,body:`<p>Dot patterns: 5, 7, 9, … dots.</p><div class="scrollx"><table class="dt"><tr><th>position number</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>term</th><td>5</td><td>7</td><td>9</td><td>11</td></tr><tr><th>2 × position number</th><td>2</td><td>4</td><td>6</td><td>8</td></tr><tr><th>2 × position number + 3</th><td>5</td><td>7</td><td>9</td><td>11</td></tr></table></div><p>term = 2 × position number + 3</p>`,
  check:C('8, 11, 14, 17, … has nth term',['3n + 5','3n + 8','8n + 3'],0,'It goes up in 3s: 3n. 3 × 1 = 3, and 3 + 5 = 8.')},
 {t:'Function machines',refresh:true,body:`${FM(['÷ 2','+ 3'])}<p>y = ${F('x',2)} + 3</p><div class="ex"><span class="kicker">From the book's warm-up</span><p>x = 6 → 3 → 6. x = 11 → ${MX(5,1,2)} → ${MX(8,1,2)}.</p><p>Working backwards: y = 12 → 9 → x = 18.</p></div>`,
  check:C('The machine is x → − 1 → × 5 → y. What is the equation?',['y = 5(x − 1)','y = 5x − 1','y = x − 5'],0,'Subtract 1 first, then multiply the whole thing by 5.')}
 ],
 mistakes:[['Mixing up term-to-term and nth term','Term-to-term: from one term to the next. nth term: from the position number.']],
 bq:[
  Q('Getting started · Question 1','Write the term-to-term rule and the next two terms.'+subs([['a',`4, ${MX(4,2,5)}, ${MX(4,4,5)}, ${MX(5,1,5)}, …`],['b','8.5, 8.2, 7.9, 7.6, …']]),subs([['a',`add ${F(2,5)}; ${MX(5,3,5)}, 6`],['b','subtract 0.3; 7.3, 7']])),
  Q('Getting started · Question 2','Dot patterns have 5, 7, 9, … dots. Write the term-to-term rule and the position-to-term rule.','add 2; term = 2 × position number + 3'),
  Q('Getting started · Question 3','Find the first three terms and the 10th term.'+subs([['a',`${F(1,2)}n + 12`],['b','4n − 3.5']]),subs([['a',`${MX(12,1,2)}, 13, ${MX(13,1,2)}, …, 17`],['b','0.5, 4.5, 8.5, …, 36.5']])),
  Q('Getting started · Question 4','Find the nth term.'+subs([['a','8, 11, 14, 17, …'],['b','19, 14, 9, 4, …']]),subs([['a','3n + 5'],['b','24 − 5n']])),
  Q('Getting started · Question 5','Complete the tables, then the equations.'+subs([['a','x → ÷ 2 → + 3 → y; x = 6, 11, ?, ?; y = ?, ?, 12, '+MX(15,1,2)],['b','x → − 1 → × 5 → y; x = −2, '+MX(1,1,2)+', ?, ?; y = ?, ?, 35, '+MX(52,1,2)]]),subs([['a',`x 6, 11, 18, 25; y 6, ${MX(8,1,2)}, 12, ${MX(15,1,2)}; y = ${F('x',2)} + 3`],['b',`x −2, ${MX(1,1,2)}, 8, ${MX(11,1,2)}; y −15, ${MX(2,1,2)}, 35, ${MX(52,1,2)}; y = 5(x − 1)`]]))
 ],checklist:[]},

{id:'9.1',title:'Generating sequences',src:'Section 9.1',
 goals:['make sequences of numbers from a given term-to-term rule'],
 hook:{q:'Start with 3. The rule is "square and subtract 6". What happens?',a:'3² − 6 = 3, so you get 3, 3, 3, … forever. All the terms are the same!'},
 big:'Linear: the terms change by the same amount each time. Non-linear: they change by different amounts.',
 steps:[
 {t:'Linear or non-linear?',body:`<p>In a <span class="kw">linear sequence</span>, the terms go up (or down) by the <b>same</b> amount each time: 1, ${MX(3,1,2)}, 6, ${MX(8,1,2)}, 11 (add ${MX(2,1,2)}).</p><p>In a <span class="kw">non-linear sequence</span>, the amount <b>changes</b>: 3, 6, 11, 18, 27 (add 3, add 5, add 7, add 9).</p>`,
  vis:'diff9',check:C('8, 5, 1, −4, −10, … is',['linear','non-linear'],1,'It goes down by 3, 4, 5, 6: different amounts. Worked example 9.1.')},
 {t:'Two-step rules',body:`<div class="ex"><span class="kicker">From the book</span><p>First term 2, rule "multiply by 2, then add 0.5":</p><p>2 → 2 × 2 + 0.5 = 4.5 → 4.5 × 2 + 0.5 = 9.5 → 19.5</p></div><div class="ex"><span class="kicker">Worked example 9.1</span><p>First term 3, rule "square, then subtract 5": 3, 3² − 5 = 4, 4² − 5 = 11</p></div>`,
  vis:'seq9',check:C('First term 2, rule "square, then add 3". The second term is',['7','25','10'],0,'2² + 3 = 7. Exercise 9.1, Question 4b.')},
 {t:'Order matters',body:`<div class="ex"><span class="kicker">Exercise 9.1, Question 3 (first term 3)</span><p>square, then add one: 3, 10, 101</p><p>add one, then square: 3, 16, 289</p><p>square, then subtract one: 3, 8, 63</p><p>subtract one, then square: 3, 4, 9</p></div>`,
  check:C('First term 5, rule "subtract 2, then square". Second term?',['9','23','49'],0,'5 − 2 = 3, then 3² = 9.')},
 {t:'Working backwards',body:`<p>To find an earlier term, reverse the rule: do the inverse operations in the opposite order.</p><div class="ex"><span class="kicker">Exercise 9.1, Questions 11 and 12</span><p>6th term 486, rule "× 3": 5th = 486 ÷ 3 = 162, 4th = 54, 3rd = 18. (Tania halved 486: wrong.)</p><p>5th term 11.5, rule "÷ 2 and add 6": 4th = (11.5 − 6) × 2 = 11, 3rd = 10, 2nd = 8.</p></div>`,
  check:C('The rule is "÷ 2 then + 6". What is the reverse?',['− 6 then × 2','× 2 then − 6','+ 6 then × 2'],0,'Undo the last step first.')}
 ],
 mistakes:[['Doing a two-step rule in the wrong order','"Square, then add 1" and "add 1, then square" give different sequences.'],['Reversing the steps in the same order','Undo the last step first.']],
 bq:[
  Q('Exercise 9.1 · Question 1','Linear or non-linear?'+subs([['a','11, 15, 19, 23, 27'],['b','20, 30, 40, 50'],['c','4, 5, 7, 10, 14'],['d','20, 18, 15, 11, 6'],['e','100, 95, 90, 85'],['f','10, 7, 1, −8, −20'],['g','0.5, 1, 1.5, 2'],['h',`${MX(3,1,2)}, ${MX(5,1,2)}, ${MX(9,1,2)}, ${MX(17,1,2)}`],['i','20, 12, 4, −4, −12']]),'Linear: a, b, e, g, i. Non-linear: c, d, f, h.'),
  Q('Exercise 9.1 · Question 2','Write the first three terms.'+subs([['a','3.5, add 0.7'],['b',`2, add ${F(1,2)} then × 2`],['c',`${MX(4,1,3)}, subtract ${F(2,3)}`],['d','40, ÷ 2 then − 2'],['e','1.25, × 2 then + 0.75'],['f',`1, × 3 then − ${F(1,2)}`]]),subs([['a','3.5, 4.2, 4.9'],['b','2, 5, 11'],['c',`${MX(4,1,3)}, ${MX(3,2,3)}, 3`],['d','40, 18, 7'],['e','1.25, 3.25, 7.25'],['f',`1, ${MX(2,1,2)}, 7`]])),
  Q('Exercise 9.1 · Question 4','First three terms.'+subs([['a','4; square, then subtract 11'],['b','2; square, then add 3'],['c','5; subtract 2, then square'],['d','0; add 3, then square']]),subs([['a','4, 5, 14'],['b','2, 7, 52'],['c','5, 9, 49'],['d','0, 9, 144']])),
  Q('Exercise 9.1 · Question 5','First term 3, rule "square and subtract 6". What do you notice? Make two sequences of your own where all the terms are the same.','3, 3, 3, …: all the same. For example: first term 5, square and subtract 20; first term 16, subtract 12 and square.'),
  Q('Exercise 9.1 · Question 6','Fill in the missing terms (linear).'+subs([['a',`2, ${MX(3,2,7)}, □, ${MX(5,6,7)}, □, ${MX(8,3,7)}, ${MX(9,5,7)}`],['b',`90, ${MX(84,3,4)}, □, ${MX(74,1,4)}, □, ${MX(63,3,4)}, □`],['c','−4, □, □, −3.1, −2.8, □, □'],['d','□, □, 18.6, 12.4, □, □, −6.2']]),subs([['a',`${MX(4,4,7)}, ${MX(7,1,7)}`],['b',`${MX(79,1,2)}, 69, ${MX(58,1,2)}`],['c','−3.7, −3.4, −2.5, −2.2'],['d','31, 24.8, 6.2, 0']])),
  Q('Exercise 9.1 · Question 7','2, 10, 106, … Which rule: A cube and add 2, B multiply by 7 and subtract 4, C square and add 2? Which term is the first over one million?','C. The 5th term, 126 382 570 (the 4th is 11 242).'),
  Q('Exercise 9.1 · Question 8','First four terms.'+subs([['a','3; add 1, add 2, add 3, …'],['b','6; add 2, add 4, add 6, …'],['c','20; subtract 1, subtract 3, subtract 5, …'],['d','100; subtract 10, subtract 15, subtract 20, …']]),subs([['a','3, 4, 6, 9'],['b','6, 8, 12, 18'],['c','20, 19, 16, 11'],['d','100, 90, 75, 55']])),
  Q('Exercise 9.1 · Question 9','First term 3, rule "cube and subtract *". Zara says the only way to get negative numbers is if * is greater than 24. Is she correct?','Yes. Subtract 24: 3, 3, 3… Subtract less (e.g. 23): 3, 4, 41, 68 898… Subtract more (e.g. 25): 3, 2, −17, −4938…'),
  Q('Exercise 9.1 · Question 10','First three terms.'+subs([['a','4; subtract 2 and cube'],['b','−6; add 4 and cube'],['c','2; power 4 and subtract 12']]),subs([['a','4, 8, 216'],['b','−6, −8, −64'],['c','2, 4, 244']])),
  Q('Exercise 9.1 · Question 11','The 6th term is 486 and the rule is "multiply by 3". Tania says the 3rd term is 486 ÷ 2 = 243. Is she correct?','No. Reverse the rule: 5th = 162, 4th = 54, 3rd = 18.'),
  Q('Exercise 9.1 · Question 12','The 5th term is 11.5 and the rule is "divide by 2 and add 6". Show the 2nd term is 8.','4th = (11.5 − 6) × 2 = 11, 3rd = (11 − 6) × 2 = 10, 2nd = (10 − 6) × 2 = 8.'),
  Q('Exercise 9.1 · Question 13','The 4th term is 116 and the rule is "square and subtract 5". What is the first term?','The course prints no answer for this question. Reverse the rule: add 5, then square root.')
 ],checklist:['I can tell linear from non-linear sequences.','I can use a two-step term-to-term rule.','I can work backwards through a sequence.']},

{id:'9.2',title:'Using the nth term',src:'Section 9.2',
 goals:['use the nth term rule for a sequence','work out the nth term rule for a sequence'],
 hook:{q:'Is 263 a term in the sequence n² + 9?',a:'No. n² = 254 gives n = 15.93…, which is not a whole number.'},
 big:'Substitute n = 1, 2, 3… to get terms. If the second differences are the same, the sequence is quadratic and its rule contains n².',
 steps:[
 {t:'Using an nth term rule',body:`<div class="ex"><span class="kicker">Worked example 9.2</span><p>n² + 4: 1² + 4 = 5, 2² + 4 = 8, 3² + 4 = 13, 10th term = 10² + 4 = 104</p><p>${F('n',4)}: 5th term = ${F(5,4)} = ${MX(1,1,4)}, 8th term = ${F(8,4)} = 2</p></div><p>A <span class="kw">quadratic sequence</span> has n² as the highest power in its nth term rule.</p>`,
  vis:'nth9',check:C('nth term n² − 1. What is the 10th term?',['99','19','100'],0,'10² − 1 = 99.')},
 {t:'Second differences',body:`<p>First differences: between the terms. Second differences: between the first differences.</p><div class="ex"><span class="kicker">Exercise 9.2, Question 5</span><p>7, 8, 11, 16, 23, 32</p><p>First differences: 1, 3, 5, 7, 9</p><p>Second differences: 2, 2, 2, 2: all the same → quadratic</p></div>`,
  vis:'diff9',check:C('2, 4, 8, 16, 32, … is',['linear','quadratic','neither'],2,'The book says neither: the second differences are not the same.')},
 {t:"Serge's method: n² + something",body:`<div class="ex"><span class="kicker">Serge's method</span><p>2, 5, 10, 17, 26: second differences are all +2, so the rule contains n².</p><div class="scrollx"><table class="dt"><tr><th>n</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>term</th><td>2</td><td>5</td><td>10</td><td>17</td></tr><tr><th>n²</th><td>1</td><td>4</td><td>9</td><td>16</td></tr><tr><th>n² + 1</th><td>2</td><td>5</td><td>10</td><td>17</td></tr></table></div><p>nth term = n² + 1</p></div>`,
  check:C('4, 7, 12, 19, 28, … has nth term',['n² + 3','n² + 4','3n + 1'],0,'Each term is 3 more than n². Question 6a.')},
 {t:'Is it a term?',body:`<div class="ex"><span class="kicker">Exercise 9.2, Question 10</span><p>Miyo: n² + 9 = 263 → n² = 254 → n = 15.93… Not a whole number, so 263 is not a term.</p><p>Taki: list the terms: …, 234, 265, … 263 is between them, so it is not a term.</p></div>`,
  check:C('Is 93 a term of n² − 76?',['Yes, the 13th','No'],0,'13² − 76 = 169 − 76 = 93.')},
 {t:'Linear rules with fractions and decimals',body:`<div class="ex"><span class="kicker">Exercise 9.2, Questions 11 and 12</span><p>4, ${MX(3,1,2)}, 3, ${MX(2,1,2)}, …: Marcus says ${MX(4,1,2)} − ${F(1,2)}n ✓ (n = 1 gives 4). Arun's 4 − ${F(1,2)}n gives ${MX(3,1,2)} first ✗.</p><p>20, 19.8, 19.6, 19.4 → 20.2 − 0.2n</p></div>`,
  check:C('nth term of −5, −6.5, −8, −9.5, …',['−3.5 − 1.5n','−5 − 1.5n','−1.5n'],0,'Goes down 1.5 each time; −3.5 − 1.5 = −5 for n = 1.')}
 ],
 mistakes:[['Thinking any non-linear sequence is quadratic','Only if the second differences are all the same. 2, 4, 8, 16 is neither.'],['Accepting a decimal n','A term needs n to be a whole number.']],
 bq:[
  Q('Exercise 9.2 · Questions 1 and 2','Find the terms.'+subs([['a','4n − 5: first four'],['b','n² + 1: first four'],['c',F('n',3)+': first four'],['d','n³: first four'],['e','4n + 3: first three and 10th'],['f','2n − 5: first three and 10th'],['g',`${F(1,2)}n + 3: first three and 10th`],['h',F('n',5)+': first three and 10th'],['i','n² − 1: first three and 10th']]),subs([['a','−1, 3, 7, 11'],['b','2, 5, 10, 17'],['c',`${F(1,3)}, ${F(2,3)}, 1, ${MX(1,1,3)}`],['d','1, 8, 27, 64'],['e','7, 11, 15, …, 43'],['f','−3, −1, 1, …, 15'],['g',`${MX(3,1,2)}, 4, ${MX(4,1,2)}, …, 8`],['h',`${F(1,5)}, ${F(2,5)}, ${F(3,5)}, …, 2`],['i','0, 3, 8, …, 99']])),
  Q('Exercise 9.2 · Question 3',`Match: A 1, 4, 9, 16; B ${F(1,2)}, 1, ${F(3,2)}, 2; C 1, 8, 27, 64; D 1, 2, 3, 4 with i n³, ii n, iii ${F('n',2)}, iv n².`,'A and iv, B and iii, C and i, D and ii'),
  Q('Exercise 9.2 · Question 4',`Which is greater: A the 8th term of n² − 14, or B the 20th term of ${F(4,5)}n + 33?`,'A: 8² − 14 = 50. B: 16 + 33 = 49. A is greater.'),
  Q('Exercise 9.2 · Question 5','Linear, quadratic or neither?'+subs([['i','6, 10, 15, 21, 28, 36'],['ii','9, 12, 15, 18, 21, 24'],['iii','2, 4, 8, 16, 32, 64'],['iv','20, 18, 16, 14, 12, 10'],['v','60, 30, 15, 7.5, 3.75'],['vi','25, 24, 22, 19, 15, 10']]),subs([['i','quadratic'],['ii','linear'],['iii','neither'],['iv','linear'],['v','neither'],['vi','quadratic']])),
  Q('Exercise 9.2 · Question 6',"Use Serge's method."+subs([['a','4, 7, 12, 19, 28'],['b','11, 14, 19, 26'],['c','0, 3, 8, 15, 24'],['d','−8, −5, 0, 7, 16']]),subs([['a','n² + 3'],['b','n² + 10'],['c','n² − 1'],['d','n² − 9']])),
  Q('Exercise 9.2 · Question 7','Why can −1, 2, 7, 14, 23 not have the rule n² + 5?','n² is never negative, so n² + 5 is always positive, but the first term is −1.'),
  Q('Exercise 9.2 · Question 8','Find the nth term.'+subs([['i',`${F(1,7)}, ${F(2,7)}, ${F(3,7)}, …`],['ii',`${F(1,8)}, ${F(1,4)}, ${F(3,8)}, ${F(1,2)}, …`],['iii',`${F(1,6)}, ${F(1,3)}, ${F(1,2)}, ${F(2,3)}, …`]]),subs([['i',F('n',7)],['ii',F('n',8)],['iii',F('n',6)]])),
  Q('Exercise 9.2 · Question 9',`Work out and order: A the 12th term of ${F('n',15)}, B the 14th term of ${F('n',18)}, C the 9th term of ${F('n',12)}.`,`A ${F(4,5)}, B ${F(7,9)}, C ${F(3,4)}. Order: C, B, A.`),
  Q('Exercise 9.2 · Question 10','Is 93 a term of n² − 76? Is 4896 a term of n³?','Yes: 13² − 76 = 93 (13th term). No: the cube root of 4896 is 16.98…; 16³ = 4096 and 17³ = 4913.'),
  Q('Exercise 9.2 · Question 11',`4, ${MX(3,1,2)}, 3, ${MX(2,1,2)}, 2, … Arun: 4 − ${F(1,2)}n. Marcus: ${MX(4,1,2)} − ${F(1,2)}n. Who is correct?`,`Marcus: n = 1 gives ${MX(4,1,2)} − ${F(1,2)} = 4.`),
  Q('Exercise 9.2 · Question 12','Find the nth term.'+subs([['a',`${MX(9,1,4)}, 9, ${MX(8,3,4)}, ${MX(8,1,2)}, …`],['b','20, 19.8, 19.6, 19.4, …'],['c',`−${MX(1,1,2)}, −2, −${MX(2,1,2)}, −3, …`],['d','−5, −6.5, −8, −9.5, …']]),subs([['a',`${MX(9,1,2)} − ${F(1,4)}n`],['b','20.2 − 0.2n'],['c',`−1 − ${F(1,2)}n`],['d','−3.5 − 1.5n']]))
 ],checklist:['I can use an nth term rule.','I can find second differences.','I can find the nth term of n² + c sequences.','I can decide if a number is a term.']},

{id:'9.3',title:'Representing functions',src:'Section 9.3',
 goals:['work out outputs of function machines that use indices','work out inputs of function machines that use indices','write a function as an equation'],
 hook:{q:'Sofia says y = 4x². Zara says y = (2x)². The table is x = −2, 3, 5 → y = 16, 36, 100. Who is right?',a:'Both! (2x)² = 2x × 2x = 4x².'},
 big:'Follow the machine in order to get y. Reverse it (inverse operations, opposite order) to get x. A square root gives ± two answers.',
 steps:[
 {t:'Worked example 9.3',body:`${FM(['square','+ 1'])}<div class="scrollx"><table class="dt"><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>y</th><td>1</td><td>2</td><td>5</td><td>10</td></tr></table></div><p>Equation: y = x² + 1</p>`,
  vis:'fm9',check:C('x → square → × 2 → y. When x = −3, y =',['18','36','−18'],0,'(−3)² = 9, × 2 = 18. Question 3a.')},
 {t:'Order changes the equation',body:`<div class="ex"><span class="kicker">Exercise 9.3, Question 3</span><p>square, then × 2: y = 2x²</p><p>× 2, then square: y = (2x)²</p><p>+ 2, then cube: y = (x + 2)³</p></div><p class="tiny">In y = 4x², you square first, then multiply by 4 (Question 5).</p>`,
  check:C('x → + 5 → square → y. Equation?',['y = (x + 5)²','y = x² + 5','y = 5x²'],0,'Add 5 first, so it goes in brackets.')},
 {t:'Working backwards: ±',body:`<p>Reverse each step in the opposite order. The reverse of squaring is ± square root, so there are two answers.</p><div class="ex"><span class="kicker">Lara's method (Question 8)</span><p>${FM(['÷ 3','square'])}</p><p>y = (${F('x',3)})² · Reverse: x = ±3√y</p><p>Check: x = ±6 → ±2 → 4 ✓</p></div>`,
  check:C('y = 5x². When y = 20, x =',['2 or −2','4','2 only'],0,'20 ÷ 5 = 4, ±√4 = ±2. Question 6b.')},
 {t:'Positive x only',body:`<p>If the question says the x-values are all positive, you take only the + square root.</p><div class="ex"><span class="kicker">Exercise 9.3, Question 7</span><p>y = 2x²: y = 32 → x² = 16 → x = 4</p><p>y = (x − 3)²: y = 49 → x − 3 = 7 → x = 10</p></div>`,
  check:C('y = (x − 3)² and x is positive. y = 100 gives x =',['13','10','7'],0,'√100 = 10, + 3 = 13.')}
 ],
 mistakes:[['Forgetting the ± when you reverse a square','x² = 9 gives x = 3 or x = −3.'],['Writing (2x)² and 2x² as if they were the same','(2x)² = 4x², not 2x².']],
 bq:[
  Q('Exercise 9.3 · Questions 1 and 2','Complete and write the equation.'+subs([['a','x → square → y; x = 0, 1, 2, 3'],['b','x → cube → y; x = 0, 1, 2'],['c','x → square → + 3 → y; x = 2, 5, 9, 11'],['d','x → cube → − 3 → y; x = 1, 3, 5, 10']]),subs([['a','0, 1, 4, 9; y = x²'],['b','0, 1, 8; y = x³'],['c','7, 28, 84, 124; y = x² + 3'],['d','−2, 24, 122, 997; y = x³ − 3']])),
  Q('Exercise 9.3 · Question 3','Complete and write the equation.'+subs([['i',`square → × 2; x = −3, ${F(1,3)}, ${F(1,2)}`],['ii',`× 2 → square; x = −5, ${F(1,4)}, ${F(1,2)}`],['iii','+ 2 → cube; x = −4, 0, 3']]),subs([['i',`18, ${F(2,9)}, ${F(1,2)}; y = 2x²`],['ii',`100, ${F(1,4)}, 1; y = (2x)²`],['iii','−8, 8, 125; y = (x + 2)³']])),
  Q('Exercise 9.3 · Question 4','Complete and write the equation.'+subs([['i','+ 5 → square; x = −8, −4, 15'],['ii',`square → × 3; x = −2, ${F(1,3)}, ${F(1,2)}`],['iii',`cube → + ${F(1,2)}; x = −2, ${F(1,4)}, ${F(1,2)}`]]),subs([['i','9, 1, 400; y = (x + 5)²'],['ii',`12, ${F(1,3)}, ${F(3,4)}; y = 3x²`],['iii',`−${MX(7,1,2)}, ${F(33,64)}, ${F(5,8)}; y = x³ + ${F(1,2)}`]])),
  Q('Exercise 9.3 · Question 5',`Draw a machine for y = 4x² and find y for x = ${F(1,4)}, ${F(1,3)}, ${F(1,2)}, 1.`,`square, then × 4. y = ${F(1,4)}, ${F(4,9)}, 1, 4.`),
  Q('Exercise 9.3 · Question 6',subs([['a','y = x² for x = −4, −3, 3, 4. What do you notice?'],['b','y = 5x²: find x when y = 5, 20, 80, 500. What do you notice?']]),subs([['a','16, 9, 9, 16: x and −x give the same y.'],['b','x = ±1, ±2, ±4, ±10: two x-values for each y. You could say all x-values are positive.']])),
  Q('Exercise 9.3 · Question 7','The x-values are all positive. Complete.'+subs([['i','square → × 2; x = 2; y = 32, 50, 288'],['ii','− 3 → square; x = 7; y = 49, 64, 100']]),subs([['i','y = 8; x = 4, 5, 12; y = 2x²'],['ii','y = 16; x = 10, 11, 13; y = (x − 3)²']])),
  Q('Exercise 9.3 · Question 8',"Use Lara's method: i the equation, ii the reverse equation."+subs([['a','square'],['b','cube'],['c','÷ 2 → square'],['d','square → + 3'],['e','− 4 → square'],['f','× 2 → cube']]),subs([['a','y = x²; x = ±√y'],['b','y = x³; x = ∛y'],['c',`y = (${F('x',2)})²; x = ±2√y`],['d','y = x² + 3; x = ±√(y − 3)'],['e','y = (x − 4)²; x = ±√y + 4'],['f','y = (2x)³; x = ∛y ÷ 2']])),
  Q('Exercise 9.3 · Question 9',`Match: A y = x² − 6, B y = (${F('x',6)})², C y = ${F('x³',6)}, D y = 6x², E y = (x + 6)², F y = (6x)³ with i x = ±6√y, ii x = ∛y ÷ 6, iii x = ±√(y + 6), iv x = ±√y − 6, v x = ∛(6y), vi x = ±√(y ÷ 6).`,'A and iii, B and i, C and v, D and vi, E and iv, F and ii'),
  Q('Exercise 9.3 · Question 10','x = −2, 3, 5 gives y = 16, 36, 100. Sofia: y = 4x². Zara: y = (2x)². Who is correct?','Both: (2x)² = 2x × 2x = 4x².'),
  Q('Exercise 9.3 · Question 11',`x → square → × ? → y. x = ${F(1,4)} gives ${F(1,2)}. Complete for x = ${F(1,2)} and for y = 72.`,'The multiplier is 8 (y = 8x²). x = '+F(1,2)+' gives 2. y = 72 gives x = 3 or −3.')
 ],checklist:['I can use function machines with powers.','I can write a function as an equation.','I can reverse a function machine, using ± for square roots.']}
];
const KEYWORDS9=[
 {id:'k91',topic:'9.1',t:'linear sequence',d:'A sequence that goes up or down by the same amount each time.'},
 {id:'k92',topic:'9.1',t:'non-linear sequence',d:'A sequence that goes up or down by different amounts each time.'},
 {id:'k93',topic:'9.2',t:'quadratic sequence',d:'A sequence whose nth term rule has n² as the highest power. Its second differences are all the same.'},
 {id:'k94',topic:'9.2',t:'second differences',d:'The differences between the first differences of a sequence.'},
 {id:'k95',topic:'9.3',t:'function machine',d:'A diagram of steps that turns an input x into an output y.'}
];
const CYP9=[
 {p:'1',q:'First four terms.'+subs([['a','3; square, then subtract 5'],['b','−3; add 2 and square'],['c','5; add 1, add 3, add 5, …'],['d','40; subtract 2, subtract 4, subtract 6, …']]),a:subs([['a','3, 4, 11, 116'],['b','−3, 1, 9, 121'],['c','5, 6, 9, 14'],['d','40, 38, 34, 28']])},
 {p:'2',q:'First three terms and the 10th term.'+subs([['a',F('n',2)],['b','n² + 7']]),a:subs([['a',`${F(1,2)}, 1, ${F(3,2)}, …, 5`],['b','8, 11, 16, …, 107']])},
 {p:'3',q:'Find the nth term.'+subs([['a','1, 4, 9, 16, 25'],['b','−1, 2, 7, 14, 23'],['c',`${F(1,9)}, ${F(2,9)}, ${F(1,3)}, ${F(4,9)}, …`]]),a:subs([['a','n²'],['b','n² − 2'],['c',F('n',9)]])},
 {p:'4',q:'The nth term is n² + 32. Is 178 a term? Show your working.',a:'No: n² = 146, n = 12.08…, not a whole number.'},
 {p:'5',q:'The x-values are all positive. Complete and write the equations.'+subs([['i',`square → ÷ 2; x = −2, ?, 5, ?; y = ?, 8, ?, ${MX(40,1,2)}`],['ii',`+ 8 → square; x = −15, −${MX(8,1,2)}, ?, ?; y = ?, ?, 81, 144`]]),a:subs([['i',`x −2, 4, 5, 9; y 2, 8, ${MX(12,1,2)}, ${MX(40,1,2)}; y = ${F('x²',2)}`],['ii',`x −15, −${MX(8,1,2)}, 1, 4; y 49, ${F(1,4)}, 81, 144; y = (x + 8)²`]])}
];
const QUIZ9=[
 C('6, 4, 2, 0, −2 is',['linear','non-linear'],0,'Down 2 each time.'),
 C('3, 6, 11, 18, 27 is',['linear','non-linear'],1,'Add 3, 5, 7, 9.'),
 C('First term 4, × 2. Third term?',['16','8','12'],0,'4, 8, 16.'),
 C('First term 3, square then − 5. Third term?',['11','4','16'],0,'3, 4, 11.'),
 C('Add one then square, from 3:',['3, 16, 289','3, 10, 101'],0,'Order matters.'),
 C('nth term n² + 4. 10th term?',['104','24','14'],0,'100 + 4.'),
 C('Quadratic sequences have the same',['first differences','second differences'],1,'Definition.'),
 C('2, 5, 10, 17, 26 has nth term',['n² + 1','3n − 1'],0,"Serge's method."),
 C('Is 263 a term of n² + 9?',['No','Yes'],0,'n = 15.93…'),
 C('nth term of 20, 19.8, 19.6',['20.2 − 0.2n','20 − 0.2n'],0,'n = 1 gives 20.'),
 C('× 2 then square is',['y = (2x)²','y = 2x²'],0,'Square the whole 2x.'),
 C('y = x², y = 9 gives x =',['±3','3','81'],0,'Two answers.'),
 C('(2x)² equals',['4x²','2x²'],0,'2x × 2x.'),
 C('y = x³ − 3, x = 3 gives',['24','6','0'],0,'27 − 3.'),
 C('Reverse of "× 3 then square"',['± square root then ÷ 3','÷ 3 then square root'],0,'Undo the last step first.')
];
CHAPTERS_DATA[9]={title:'Sequences and functions',topics:TOPICS9,kw:KEYWORDS9,cyp:CYP9,quiz:QUIZ9,cypNote:'The online course does not show marks for these questions.'};

/* =================== CHAPTER 10 CONTENT (Graphs) =================== */
// Graph kit: GR({x:[min,max,step],y:[min,max,step],xl,yl,fns:[[f,colour]],pts:[[x,y]],lbl}) redraws graphs from the course
function GR(o){const W=320,H=230,L=46,B=34,T=12,R=12;const [x0,x1,xs]=o.x,[y0,y1,ys]=o.y;const X=v=>L+(v-x0)/(x1-x0)*(W-L-R),Y=v=>H-B-(v-y0)/(y1-y0)*(H-B-T);
 let h='';for(let v=x0;v<=x1+1e-9;v+=xs)h+=`<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${H-B}" stroke="#E4D9D6"/><text x="${X(v)}" y="${H-B+14}" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="#615756">${Math.round(v*100)/100}</text>`;
 for(let v=y0;v<=y1+1e-9;v+=ys)h+=`<line x1="${L}" y1="${Y(v)}" x2="${W-R}" y2="${Y(v)}" stroke="#E4D9D6"/><text x="${L-5}" y="${Y(v)+3}" text-anchor="end" font-size="10" font-family="JetBrains Mono" fill="#615756">${Math.round(v*100)/100}</text>`;
 const ax=Math.min(Math.max(0,y0),y1),ay=Math.min(Math.max(0,x0),x1);h+=`<line x1="${L}" y1="${Y(ax)}" x2="${W-R}" y2="${Y(ax)}" stroke="#3A2522" stroke-width="1.6"/><line x1="${X(ay)}" y1="${T}" x2="${X(ay)}" y2="${H-B}" stroke="#3A2522" stroke-width="1.6"/>`;
 (o.fns||[]).forEach(([f,c],i)=>{let d='',pen=false;for(let k=0;k<=200;k++){const v=x0+(x1-x0)*k/200,w=f(v);if(w<y0-1e-9||w>y1+1e-9||!isFinite(w)){pen=false;continue;}d+=(pen?'L':'M')+X(v).toFixed(1)+' '+Y(w).toFixed(1)+' ';pen=true;}h+=`<path d="${d}" fill="none" stroke="${c||'#B78993'}" stroke-width="2.8" stroke-linecap="round"/>`;});
 (o.pts||[]).forEach(([a,b])=>{h+=`<circle cx="${X(a)}" cy="${Y(b)}" r="4" fill="#3A2522"/>`;});
 (o.lbl||[]).forEach(([a,b,t])=>{h+=`<text x="${X(a)}" y="${Y(b)}" font-size="11" font-weight="700" font-family="JetBrains Mono" fill="#3A2522">${t}</text>`;});
 if(o.xl)h+=`<text x="${(L+W-R)/2}" y="${H-4}" text-anchor="middle" font-size="11" fill="#3A2522" font-family="Atkinson Hyperlegible">${o.xl}</text>`;
 if(o.yl)h+=`<text x="11" y="${(T+H-B)/2}" text-anchor="middle" font-size="11" fill="#3A2522" font-family="Atkinson Hyperlegible" transform="rotate(-90 11 ${(T+H-B)/2})">${o.yl}</text>`;
 return `<div class="gdw"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label||'Graph'}" style="display:block;width:100%;max-width:400px;height:auto;margin:6px auto">${h}</svg></div>`;}
const G10={
 coffee:GR({x:[0,25,5],y:[0,40,10],xl:'Time (minutes)',yl:'Temperature (°C)',fns:[[t=>12+28*Math.exp(-0.0847*t*1.06)]],label:'Temperature of a cup of coffee falling from 40 °C'}),
 car:GR({x:[0,25,5],y:[0,300,50],xl:'Time (s)',yl:'Distance (m)',fns:[[t=>12.5*t]],label:'Distance–time graph of a car, a straight line through the origin'}),
 hk:GR({x:[0,60,10],y:[0,500,100],xl:'US dollars',yl:'HK dollars',fns:[[x=>8*x]],label:'Exchange rate graph, US dollars to HK dollars'}),
 petrol:GR({x:[0,30,5],y:[0,40,10],xl:'Petrol (litres)',yl:'Cost (dollars)',fns:[[x=>1.4*x]],label:'Cost of petrol'}),
 bamboo:GR({x:[0,5,1],y:[0,2.5,0.5],xl:'Time (weeks)',yl:'Height (m)',fns:[[t=>0.2*t+1]],label:'Height of a bamboo plant'}),
 luca:GR({x:[0,30,5],y:[0,1500,500],xl:'Time (minutes)',yl:'Distance from home (m)',fns:[[t=>1500-50*t]],label:'Luca walking home'}),
 bar:GR({x:[0,50,10],y:[0,500,100],xl:'Time (minutes)',yl:'Temperature (°C)',fns:[[t=>500-4*t]],pts:[[0,500],[50,300]],label:'Temperature of a metal bar falling in a straight line from 500 °C to 300 °C in 50 minutes'}),
 we2:GR({x:[0,7,1],y:[0,5,1],fns:[[x=>4-2*x/3]],pts:[[0,4],[1.5,3],[3,2],[6,0]],lbl:[[0.2,4.4,'(0, 4)'],[5,0.5,'(6, 0)']],label:'Graph of 2x + 3y = 12'}),
 we3:GR({x:[-3,3,1],y:[-4,7,1],fns:[[x=>x*x-3]],pts:[[-3,6],[-2,1],[-1,-2],[0,-3],[1,-2],[2,1],[3,6]],label:'Graph of y = x² − 3'}),
 tree:GR({x:[0,10,2],y:[0,6,1],xl:'Time (years)',yl:'Height (m)',fns:[[x=>0.3*x+3]],label:'Height of a tree'})
};
const TOPICS10=[
{id:'10.0',title:'Warm-up: Getting started',src:'Chapter 10 Introduction',
 goals:['remember how to draw a graph from a table of values','remember gradient and y-intercept','read a graph'],
 hook:{q:'A graph shows the population of a country going up in a straight line. Will it always carry on like that?',a:'Not necessarily. The book says the population might increase more quickly, more slowly, or even decrease in future years.'},
 big:'Use an equation to make a table of values. Plot the points. A linear graph is a straight line.',
 steps:[
 {t:'From words to a function',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>Hiring a van costs $35 plus $20 per day.</p><p>6 days: 35 + 20 × 6 = $155</p><p>c dollars for d days: c = 20d + 35</p></div>`,
  check:C('A van costs $35 plus $20 per day. Which function?',['c = 20d + 35','c = 35d + 20','c = 55d'],0,'$20 for each day, plus the fixed $35.')},
 {t:'Gradient and y-intercept',refresh:true,body:`<div class="scrollx"><table class="dt"><tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>y = 2x − 1</th><td>−5</td><td>−3</td><td>−1</td><td>1</td><td>3</td><td>5</td></tr></table></div><p>Gradient 2 (y goes up 2 for each 1 across). y-intercept −1 (where it crosses the y-axis).</p>`,
  vis:'line10',check:C('y = 2x − 1 crosses the y-axis at',['−1','2','1'],0,'The y-intercept is −1.')},
 {t:'Reading a curve',refresh:true,body:`${G10.coffee}<div class="ex"><span class="kicker">From the book's warm-up</span><p>Initial temperature: 40 °C</p><p>After 10 minutes: 20 °C</p><p>Cooling most quickly: at the start (the curve is steepest there)</p></div>`,
  check:C('When is the coffee cooling most quickly?',['At the start','After 20 minutes','It is the same all the time'],0,'The graph is steepest at the start.')}
 ],
 mistakes:[['Thinking every graph is a straight line','Many graphs, like the coffee graph, are curves.']],
 bq:[
  Q('Getting started · Question 1','A van costs $35 plus $20 per day.'+subs([['a','Find the cost for 6 days.'],['b','It costs c dollars for d days. Write a function for c.']]),subs([['a','$155'],['b','c = 20d + 35']])),
  Q('Getting started · Question 2','y = 2x − 1.'+subs([['a','Complete the table for x = −2 to 3.'],['b','Draw the graph.'],['c','Write the gradient.'],['d','Write the y-intercept.']]),subs([['a','−5, −3, −1, 1, 3, 5'],['b','A straight line through (0, −1), (0.5, 0) and (3, 5).'],['c','2'],['d','−1']])),
  Q('Getting started · Question 3','This graph shows the temperature of a cup of coffee.'+G10.coffee+subs([['a','Find the initial temperature.'],['b','Find the temperature after 10 minutes.'],['c','When is the coffee cooling most quickly?']]),subs([['a','40 °C'],['b','20 °C'],['c','At the start']]))
 ],checklist:[]},

{id:'10.1',title:'Functions',src:'Section 10.1',
 goals:['describe situations in words or using functions','use functions of two different types'],
 hook:{q:'Ali and Bella have $37 between them. Ali has a dollars and Bella has b dollars. Can you write that as an equation?',a:'a + b = 37. For example, if Ali has $25, then b = 12.'},
 big:'A function can look like y = 3x + 10 (y is the subject) or like 2c + 6k = 30 (two letters on one side).',
 steps:[
 {t:'Type 1: y = …',body:`<div class="ex"><span class="kicker">Exercise 10.1, Question 1</span><p>A ladder costs a fixed $10 plus $3 per day.</p><p>One week (7 days): 10 + 3 × 7 = $31</p><p>y = 3x + 10 (x days, y dollars)</p></div>`,
  check:C('A chainsaw costs $15 plus $10 per day. Aran pays $45. How many days?',['3','4','6'],0,'45 − 15 = 30, 30 ÷ 10 = 3. Question 2a.')},
 {t:'Type 2: ax + by = total',body:`<div class="ex"><span class="kicker">Worked example 10.1</span><p>Pencils cost $2, pens cost $6. Fatima spends $30.</p><p>9 pencils and 2 pens: 9 × 2 + 2 × 6 = 18 + 12 = 30 ✓</p><p>c pencils and k pens: 2c + 6k = 30</p></div>`,
  vis:'pairs10',check:C('Large tables have 6 seats, small tables 4. There are 120 seats. Which function?',['6l + 4s = 120','l + s = 120','10(l + s) = 120'],0,'6 seats for each large table, 4 for each small one. Question 6b.')},
 {t:'Thinking about whole numbers',body:`<div class="ex"><span class="kicker">Exercise 10.1, Question 10</span><p>Triangles have 3 edges, squares 4. Total 100 edges: 3r + 4q = 100</p><p>20 triangles: 60 + 4q = 100, so q = 10</p><p>Equal numbers? Each pair has 7 edges, and 7 is not a factor of 100, so no.</p></div>`,
  check:C('Kasia has $5 and $10 notes making $90. What is the most $10 notes she could have?',['8','9','18'],0,'The course answer is 8. Reasoning: she has some $5 notes as well, so she cannot have nine $10 notes; 8 × 10 + 2 × 5 = 90. Question 5c.')}
 ],
 mistakes:[['Mixing up which letter is which','Write down what each letter stands for first.']],
 bq:[
  Q('Exercise 10.1 · Question 1','A ladder costs a fixed $10 plus $3 per day.'+subs([['a','Find the cost for one week.'],['b','Explain why y = 3x + 10.']]),subs([['a','$31'],['b','The number of days times 3, plus 10 for the fixed charge.']])),
  Q('Exercise 10.1 · Question 2','A chainsaw costs $15 plus $10 per day.'+subs([['a','Aran pays $45. How many days?'],['b','Write a function for t dollars and n days.']]),subs([['a','3 days'],['b','t = 10n + 15']])),
  Q('Exercise 10.1 · Question 3','A boy\'s mass is 3 kg less than twice his sister\'s mass.'+subs([['a','His sister is 15 kg. Find his mass.'],['b','Write a function for b and g.']]),subs([['a','27 kg'],['b','b = 2g − 3']])),
  Q('Exercise 10.1 · Question 4','Shen is s and his father is f. Their total age is 50. Write functions for now, after one year and after 5 years.','s + f = 50; s + f = 52; s + f = 60'),
  Q('Exercise 10.1 · Question 5','Kasia has $5 and $10 notes, $90 in total.'+subs([['a','Show she could have 6 of each.'],['b','Write a function for f $5 notes and t $10 notes.'],['c','What is the largest number of $10 notes she could have?']]),subs([['a','6 × 5 + 6 × 10 = 90'],['b','5f + 10t = 90'],['c','8']])),
  Q('Exercise 10.1 · Question 6','Large tables seat 6, small tables seat 4; 120 seats in total.'+subs([['a','Show there could be 12 of each.'],['b','Write a function for l and s.'],['c','There are twice as many small tables as large. Write a function.']]),subs([['a','72 + 48 = 120'],['b','6l + 4s = 120'],['c','s = 2l']])),
  Q('Exercise 10.1 · Question 7','Erin has a 2-cent coins and b 5-cent coins.'+subs([['a','She writes 2a + 5b = 80. What does it tell you?'],['b','After more 5-cent coins, 2a + 5b = 100. How many was she given?']]),subs([['a','The total value is 80 cents.'],['b','4']])),
  Q('Exercise 10.1 · Question 8','x sofas have 3 seats and y sofas have 2 seats; 50 seats in total.'+subs([['a','Write a function.'],['b','Explain why x cannot be 7.']]),subs([['a','3x + 2y = 50'],['b','If x = 7, 3x = 21 and 2y would have to be 29, which is impossible if y is a whole number.']])),
  Q('Exercise 10.1 · Question 10','Triangles (3 edges) and squares (4 edges).'+subs([['a','Edges of 4 triangles and 5 squares?'],['b','Write a function for 100 edges.'],['c','20 triangles: how many squares?'],['d','Largest possible number of triangles?'],['e','Can there be equal numbers?'],['f','Squares are 5 less than 3 times the triangles. Write a function.']]),subs([['a','32'],['b','3r + 4q = 100'],['c','10'],['d','32'],['e','No: each pair has 7 edges, and 7 is not a factor of 100.'],['f','q = 3r − 5']]))
 ],checklist:['I can write a function from words.','I can use functions like 2c + 6k = 30.']},

{id:'10.2',title:'Plotting graphs',src:'Section 10.2',
 goals:['use a function to complete a table of values','use a table to draw a graph','draw straight-line graphs and simple curves'],
 hook:{q:'Is it quicker to find two points or ten points to draw a straight line?',a:'Two points are enough for a straight line. The book suggests using x = 0 and y = 0, which also gives you where the line crosses the axes.'},
 big:'A linear function gives a straight line. Use x = 0 and y = 0 to find the intercepts. If the points curve, join them with a smooth curve.',
 steps:[
 {t:'Linear functions',body:`<p>y = 2x + 3 and 2x + 3y = 12 are <span class="kw">linear functions</span>: their graphs are straight lines.</p><div class="ex"><span class="kicker">Worked example 10.2: 2x + 3y = 12</span><p>x = 0: 3y = 12, y = 4</p><p>y = 3: 2x + 9 = 12, x = 1.5</p><p>x = 3: 3y = 6, y = 2</p><p>y = 0: 2x = 12, x = 6</p></div>${G10.we2}`,
  vis:'plot10',check:C('Where does 4x + y = 20 cross the x-axis?',['(5, 0)','(0, 20)','(20, 0)'],0,'Put y = 0: 4x = 20, x = 5. Question 3b.')},
 {t:'Curves',body:`<div class="ex"><span class="kicker">Worked example 10.3: y = x² − 3</span><p>x = −3: (−3)² − 3 = 9 − 3 = 6</p><div class="scrollx"><table class="dt"><tr><th>x</th><td>−3</td><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>y</th><td>6</td><td>1</td><td>−2</td><td>−3</td><td>−2</td><td>1</td><td>6</td></tr></table></div></div>${G10.we3}<p>The square of any negative number is positive.</p>`,
  vis:'plot10b',check:C('y = x² + 6. What is y when x = −2?',['10','2','−10'],0,'(−2)² + 6 = 4 + 6 = 10. Question 5.')},
 {t:'Families of graphs',body:`<div class="plain"><p>x + y = c: a straight line through c on each axis.</p><p>kx + y = 12: through 12 on the y-axis and ${F(12,'k')} on the x-axis.</p><p>y = x² + c: the y-axis is a line of symmetry and the lowest point is (0, c).</p></div>`,
  vis:'plot10c',check:C('Where is the lowest point of y = x² − 4?',['(0, −4)','(−4, 0)','(0, 4)'],0,'y = x² + c has its lowest point at (0, c). Question 12.')}
 ],
 mistakes:[['(−3)² = −9','The square of a negative number is positive: (−3)² = 9.'],['Joining curve points with straight lines','Join them with a smooth curve.']],
 bq:[
  Q('Exercise 10.2 · Questions 1 and 2',subs([['a','y = 10x + 15 for x = −1, 0, 1, 2, 3. Is (5, 65) on the graph?'],['b','y = 2x − 10 for x = −10, 0, 10, 20, 30. Where does it cross the y-axis? Is (23, 36) on it?']]),subs([['a','5, 15, 25, 35, 45. Yes: 10 × 5 + 15 = 65.'],['b','−30, −10, 10, 30, 50. (0, −10). Yes: 2 × 23 − 10 = 36.']])),
  Q('Exercise 10.2 · Questions 3 and 4',subs([['a','4x + y = 20: complete (0, ?), (1, ?), (?, 8), (?, 0), (6, ?). Where does it cross the axes?'],['b','2x + 5y = 60 for x = 0, 10, 20, 30, 40. Is (15, 6) on it?']]),subs([['a','(0, 20), (1, 16), (3, 8), (5, 0), (6, −4). (0, 20) and (5, 0).'],['b','12, 8, 4, 0, −4. Yes: 30 + 30 = 60.']])),
  Q('Exercise 10.2 · Question 5','y = x² + 6 for x = −2, 0, 2, 4, 6. Show (5, 31) is on the graph.','10, 6, 10, 22, 42. 5² + 6 = 31.'),
  Q('Exercise 10.2 · Questions 6 and 7',subs([['a','2x + 4y = 32: (0, ?), (2, ?), (?, 5), (10, ?), (?, 0). Where does it cross each axis?'],['b','3x + 2y = 18: (0, ?), (?, 7.5), (2, ?), (4, ?), (?, 0).']]),subs([['a','(0, 8), (2, 7), (6, 5), (10, 3), (16, 0). x-axis (16, 0), y-axis (0, 8).'],['b','(0, 9), (1, 7.5), (2, 6), (4, 3), (6, 0).']])),
  Q('Exercise 10.2 · Question 8','x + 5y = 15: find x for y = 0, 1, 2, 3.','15, 10, 5, 0. A straight line through (15, 0) and (0, 3).'),
  Q('Exercise 10.2 · Questions 9, 10 and 11','Describe the graphs of'+subs([['a','x + y = c'],['b','kx + y = 12 (k a positive integer)'],['c','x + 2y = n (n a positive integer)']]),subs([['a','A straight line through c on each axis. (x + y = 0 goes through the origin.)'],['b',`Through 12 on the y-axis and ${F(12,'k')} on the x-axis.`],['c',`Through (n, 0) and (0, ${F(1,2)}n).`]])),
  Q('Exercise 10.2 · Question 12','Complete tables for x = −3 to 3 and describe y = x² + c.'+subs([['a','y = x²'],['b','y = x² + 2'],['c','y = x² − 4']]),subs([['a','9, 4, 1, 0, 1, 4, 9'],['b','11, 6, 3, 2, 3, 6, 11'],['c','5, 0, −3, −4, −3, 0, 5. y = x² + c: the y-axis is a line of symmetry and the lowest point is (0, c).']])),
  Q('Exercise 10.2 · Question 13','Match graphs i to iv with A 2x + y = 8, B 2y + x = 8, C y = 2x, D x = 2y (see the course diagram).','A and iii, B and iv, C and i, D and ii'),
  Q('Exercise 10.2 · Question 14','y = x² − 9.'+subs([['a','Complete the table for x = −5 to 5.'],['c','Find the missing coordinates: (−10, ?), (8, ?), (20, ?), (?, 0), (?, 27).']]),subs([['a','16, 7, 0, −5, −8, −9, −8, −5, 0, 7, 16'],['c','91; 55; 391; −3 or 3; 6 or −6']]))
 ],checklist:['I can complete a table of values.','I can draw a straight-line graph.','I can draw a simple curve like y = x² + c.']},

{id:'10.3',title:'Gradient and intercepts',src:'Section 10.3',
 goals:['find the gradient and y-intercept from an equation','rearrange an equation to find them'],
 hook:{q:'2x + 3y = 12 slopes downwards. How steep is it?',a:'As x goes up by 3, y goes down by 2, so the gradient is −'+F(2,3)+'.'},
 big:'In y = mx + c, the gradient is m and the y-intercept is c. For ax + by = c, make y the subject first.',
 steps:[
 {t:'y = mx + c',body:`<p>y = 2x + 3: gradient 2, y-intercept 3.</p><div class="ex"><span class="kicker">Exercise 10.3, Questions 1 and 2</span><p>y = 4 − 6x: gradient −6, y-intercept 4</p><p>y = −x + 8: gradient −1, y-intercept 8</p><p>y = ${F(1,4)}x: gradient ${F(1,4)}, y-intercept 0</p></div>`,
  vis:'line10',check:C('y = 4x − 6 has gradient',['4','−6','6'],0,'The number in front of x.')},
 {t:'Rearrange first',body:`<div class="ex"><span class="kicker">Worked example 10.4</span><p>2x + 3y = 12</p><p>3y = 12 − 2x (subtract 2x)</p><p>y = 4 − ${F(2,3)}x (divide by 3)</p><p>gradient −${F(2,3)}, y-intercept 4</p></div>`,
  check:C('3x + y = 15 has gradient',['−3','3','15'],0,'y = 15 − 3x. Question 6.')},
 {t:'A pattern',body:`<div class="scrollx"><table class="dt"><tr><th>Line</th><th>Gradient</th><th>y-intercept</th></tr><tr><td>2x + y = 18</td><td>−2</td><td>18</td></tr><tr><td>x + 2y = 18</td><td>−${F(1,2)}</td><td>9</td></tr><tr><td>4x + 2y = 18</td><td>−2</td><td>9</td></tr><tr><td>3x + 6y = 18</td><td>−${F(1,2)}</td><td>3</td></tr></table></div><p>ax + by = 18: gradient −${F('a','b')}, y-intercept ${F(18,'b')}</p>`,
  check:C('3x + 4y = 24 has y-intercept',['6','8','24'],0,'y = 6 − ¾x. Question 7.')}
 ],
 mistakes:[['Reading the gradient straight from ax + by = c','Make y the subject first.'],['Forgetting the minus sign','A line sloping down from left to right has a negative gradient.']],
 bq:[
  Q('Exercise 10.3 · Questions 1 and 2','Write the gradient and y-intercept.'+subs([['a','y = 4x − 6'],['b','y = 6x + 4'],['c','y = 4 − 6x'],['d','y = 0.5x + 3'],['e','y = −x + 8'],['f',`y = ${F(1,4)}x`]]),subs([['a','4, −6'],['b','6, 4'],['c','−6, 4'],['d','0.5, 3'],['e','−1, 8'],['f',F(1,4)+', 0']])),
  Q('Exercise 10.3 · Questions 3 and 4','Find the gradients of the lines in the course diagrams (three through the origin sloping up; three sloping down).','Up: 3, 1, '+F(1,3)+'. Down: −'+F(1,2)+', −1, −4.'),
  Q('Exercise 10.3 · Question 5','x + 2y = 10.'+subs([['a','Complete the table for x = 0 to 10.'],['c','Make y the subject.'],['d','Find the gradient and y-intercept.']]),subs([['a','5, 4, 3, 2, 1, 0'],['c',`y = 5 − ${F(1,2)}x`],['d',`−${F(1,2)} and 5`]])),
  Q('Exercise 10.3 · Question 6','3x + y = 15: make y the subject, find the gradient and intercept, and complete (0, ?), (?, 0), (2, ?), (4, ?).','y = 15 − 3x; gradient −3, intercept 15; (0, 15), (5, 0), (2, 9), (4, 3).'),
  Q('Exercise 10.3 · Question 7','3x + 4y = 24: make y the subject and find the gradient and intercept.',`y = 6 − ${F(3,4)}x; gradient −${F(3,4)}, intercept 6; through (0, 6), (8, 0), (4, 3).`),
  Q('Exercise 10.3 · Question 8','Make y the subject and find the gradient and intercept: 2x + y = 18, x + 2y = 18, 4x + 2y = 18, 3x + 6y = 18. What is true for ax + by = 18?',`−2, 18; −${F(1,2)}, 9; −2, 9; −${F(1,2)}, 3. Gradient −${F('a','b')}, intercept ${F(18,'b')}.`),
  Q('Exercise 10.3 · Question 9','Rearrange y − 4x + 2 = 10 and describe the line.','y = 4x + 8: a straight line, gradient 4, y-intercept 8, through (0, 8) and (−2, 0).'),
  Q('Exercise 10.3 · Question 10','Two lines both cross the y-axis at 3: one rises 1 for every 2 across, one falls 1 for every 2 across. Write their equations.',`y = ${F(1,2)}x + 3 and y = −${F(1,2)}x + 3`)
 ],checklist:['I can read the gradient and y-intercept from y = mx + c.','I can rearrange ax + by = c.']},

{id:'10.4',title:'Interpreting graphs',src:'Section 10.4',
 goals:['read and interpret graphs'],
 hook:{q:'A runner\'s distance–time graph is a straight line through (100, 240). How fast are they running?',a:'240 ÷ 100 = 2.4 m/s. On a distance–time graph, the gradient is the speed.'},
 big:'A straight line means a constant rate. The gradient is the rate (speed, cost per litre, cooling per minute…). The y-intercept is the starting value.',
 steps:[
 {t:'Gradient = rate',body:`<p>A runner travels 240 m in 100 s: speed = 2.4 m/s. So d = 2.4t.</p><div class="ex"><span class="kicker">From the book</span><p>15 minutes = 900 s: d = 2.4 × 900 = 2160 m = 2.16 km</p><p>5 km = 5000 m: t = 5000 ÷ 2.4 = 2083 s, nearly 35 minutes</p></div>`,
  vis:'rate10',check:C('A car\'s graph goes through (20, 250). What is its speed?',['12.5 m/s','250 m/s','20 m/s'],0,'250 ÷ 20 = 12.5. Question 1c.')},
 {t:'Worked example 10.5: cooling',body:`${G10.bar}<div class="ex"><span class="kicker">Worked example 10.5</span><p>Straight line, so the rate of cooling is constant.</p><p>Gradient = (300 − 500) ÷ (50 − 0) = −200 ÷ 50 = −4</p><p>It cools 4 °C every minute. y = 500 − 4t</p><p>After ${MX(1,1,2)} hours (90 minutes): 500 − 4 × 90 = 140 °C</p></div>`,
  check:C('In y = 500 − 4t, what does 500 tell you?',['The starting temperature','The rate of cooling','The time'],0,'The y-intercept is the value at t = 0.')},
 {t:'Money and rates',body:`${G10.hk}<div class="ex"><span class="kicker">Exercise 10.4, Question 2</span><p>50 US dollars buy 400 HK dollars. Gradient 8: 8 HK dollars to 1 US dollar.</p><p>y = 8x. 115 US dollars → 920 HK dollars.</p></div>`,
  check:C('Petrol: 20 litres cost $28. Cost of 1 litre?',['$1.40','$0.71','$2.80'],0,'28 ÷ 20 = 1.4. Question 3c.')},
 {t:'Going down: negative gradient',body:`${G10.luca}<div class="ex"><span class="kicker">Exercise 10.4, Question 5</span><p>Luca starts 1500 m from home and walks 50 m every minute.</p><p>y = 1500 − 50x. He reaches home when y = 0: x = 30 minutes.</p></div>`,
  check:C('A tank has 100 L and loses 3.5 L each hour. Equation?',['y = 100 − 3.5h','y = 3.5h + 100','y = 100h − 3.5'],0,'Start at 100, go down 3.5 each hour. Question 9.')}
 ],
 mistakes:[['Forgetting the units of the rate','Distance in m and time in s give a speed in m/s.'],['Ignoring the starting value','The y-intercept is where the graph starts (like 1 m for the bamboo).']],
 bq:[
  Q('Exercise 10.4 · Question 1','A car\'s distance–time graph (a straight line through the origin).'+G10.car+subs([['a','Distance after 20 s?'],['b','Time to travel 200 m?'],['c','Speed in m/s?'],['d','Equation for d in terms of t?'],['e','Distance in 50 s?']]),subs([['a','250 m'],['b','16 s'],['c','12.5 m/s'],['d','d = 12.5t'],['e','625 m']])),
  Q('Exercise 10.4 · Question 2','Exchange rate graph.'+G10.hk+subs([['a','HK$ for US$50?'],['b','US$ for HK$160?'],['c','Gradient and meaning?'],['d','Equation?'],['e','HK$ for US$115?']]),subs([['a','400'],['b','20'],['c','8: there are 8 HK dollars to 1 US dollar.'],['d','y = 8x'],['e','920']])),
  Q('Exercise 10.4 · Question 3','Cost of petrol.'+G10.petrol+subs([['a','Cost of 20 litres?'],['b','Litres for $21?'],['c','Cost of 1 litre?'],['d','Equation?'],['e','Cost of 45.8 litres?'],['f','Hassan pays $51.10. How many litres?']]),subs([['a','$28'],['b','15'],['c','$1.40'],['d','y = 1.4x'],['e','$64.12'],['f','36.5 litres']])),
  Q('Exercise 10.4 · Question 4','Height of a bamboo plant.'+G10.bamboo+subs([['a','Initial height?'],['b','Table for weeks 0 to 5?'],['c','Increase each week?'],['d','Equation?'],['e','Height after 11 weeks?']]),subs([['a','1 m'],['b','1, 1.2, 1.4, 1.6, 1.8, 2'],['c','0.2 m'],['d','y = 0.2t + 1'],['e','3.2 m']])),
  Q('Exercise 10.4 · Question 5','Luca walking home.'+G10.luca+subs([['a','Starting distance?'],['b','Distance after 15 minutes?'],['c','Speed in m/minute?'],['d','Equation?'],['e','Distance after 23 minutes?'],['f','Time to get home?']]),subs([['a','1500 m'],['b','750 m'],['c','50 m/minute'],['d','y = 1500 − 50x'],['e','350 m'],['f','30 minutes']])),
  Q('Exercise 10.4 · Question 6','Ali buys 45 euros for 50 dollars. Draw the graph (dollars on x).'+subs([['b','Complete: dollars 50, 20, ?, ?; euros 45, ?, 27, 13.5'],['c','Gradient and meaning?'],['d','Equation?'],['e','Euros for $280?'],['f','Dollars for 153 euros?']]),subs([['b','20 → 18; 30 → 27; 15 → 13.5'],['c','0.9: 1 dollar buys 0.9 euros'],['d','y = 0.9x'],['e','252'],['f','170']])),
  Q('Exercise 10.4 · Question 7','25 kg of seed costs $40.'+subs([['b','Cost of 15 kg?'],['c','Gradient?'],['d','Cost per kg?'],['e','Formula?'],['f','Cost of 95 kg?'],['g','kg for $100?']]),subs([['b','$24'],['c','1.6'],['d','$1.60'],['e','y = 1.6x'],['f','$152'],['g','62.5 kg']])),
  Q('Exercise 10.4 · Question 8','Water starts at 20 °C and is 32 °C after 30 seconds, rising at a constant rate.'+subs([['b','Temperature after 10 s?'],['c','Rate of increase?'],['d','Equation?'],['e','After 1 minute?'],['f','When does it reach 100 °C?']]),subs([['b','24 °C'],['c','0.4 °C per second'],['d','y = 0.4t + 20'],['e','44 °C'],['f','200 seconds']])),
  Q('Exercise 10.4 · Question 9','A tank has 100 litres, and 72 litres after 8 hours, leaking at a constant rate.'+subs([['b','After 6 hours?'],['c','Rate of leaking?'],['d','Equation?']]),subs([['b','79 litres'],['c','3.5 litres/hour'],['d','y = 100 − 3.5h']])),
  Q('Exercise 10.4 · Questions 10 and 11',subs([['a','Euros to yen (see the course graph): yen for 40 euros? A computer costs 275 euros: cost in yen?'],['b','A town\'s population goes from 24 thousand to 32 thousand in 10 years in a straight line. Show p = 0.8t + 24. When is it 36 000?']]),subs([['a','4800 yen; 33 000 yen'],['b','Gradient (32 − 24) ÷ 10 = 0.8, intercept 24. 36 = 0.8t + 24, t = 15 years.']])),
  Q('Exercise 10.4 · Questions 12 and 13',subs([['a','Marcus and Arun\'s distance–time graphs (see the course). Who runs faster?'],['b','Water flows out of tanks A and B (see the course). Sofia says the rates are the same. Show she is wrong.']]),subs([['a','Marcus: 8 m/s. Arun: 5 m/s.'],['b','A: 2 cm/minute; B: 5 cm/minute.']])),
  Q('Exercise 10.4 · Question 14','A car travels 120 m in the first 10 s, is at 280 m after 20 s and 400 m after 25 s. Find the speed in each part.','12 m/s; (280 − 120) ÷ 10 = 16 m/s; (400 − 280) ÷ 5 = 24 m/s'),
  Q('Exercise 10.4 · Question 15','A diesel tank starts with 18 litres and goes down in a straight line (see the course graph).'+subs([['a','Describe the change.'],['b','Equation?'],['c','When does it run out?']]),subs([['a','Decreasing at 2 litres/hour'],['b','y = 18 − 2t'],['c','After 9 hours']]))
 ],checklist:['I know the gradient is the rate of change.','I can write the equation of a real-life straight-line graph.','I can use the equation to answer questions.']}
];
const KEYWORDS10=[
 {id:'k101',topic:'10.2',t:'linear function',d:'A function like y = 2x + 3 or 2x + 3y = 12. Its graph is a straight line.'},
 {id:'k102',topic:'10.3',t:'gradient',d:'How steep a line is: the change in y for each 1 across. In y = mx + c it is m.'},
 {id:'k103',topic:'10.3',t:'y-intercept',d:'Where a line crosses the y-axis. In y = mx + c it is c.'},
 {id:'k104',topic:'10.4',t:'rate',d:'How fast something changes, like a speed in m/s. On a straight-line graph it is the gradient.'}
];
const CYP10=[
 {p:'1',q:'Amin has x $5 bills and y $10 bills, $100 in total.'+subs([['a','Write an equation.'],['b',`Show it can be written as y = 10 − ${F(1,2)}x.`],['c','Write the gradient.']]),a:subs([['a','5x + 10y = 100'],['b','10y = 100 − 5x, then divide both sides by 10.'],['c','−'+F(1,2)]])},
 {p:'2',q:'3x + y = 15.'+subs([['a','Complete the table for x = 0 to 5.'],['b','Draw the graph.'],['c','Find the gradient.']]),a:subs([['a','15, 12, 9, 6, 3, 0'],['b','A straight line through (0, 15) and (5, 0).'],['c','−3']])},
 {p:'3',q:'Draw y = x² + 5 for x from −3 to 3. The point (a, 30) is on the graph: find a.',a:'A curve with its lowest point at (0, 5). a = 5 or −5.'},
 {p:'4',q:'The height of a tree (a straight line starting at 3 m).'+G10.tree+subs([['a','Height after 5 years?'],['b','Rate of growth?'],['c','Equation?'],['d','Height after 9 years?']]),a:subs([['a','4.5 m'],['b','0.3 m/year'],['c','y = 0.3x + 3'],['d','5.7 m']])}
];
const QUIZ10=[
 C('$35 plus $20 per day for d days:',['c = 20d + 35','c = 35d + 20'],0,'Fixed charge added.'),
 C('2c + 6k = 30: c = 9, k = ?',['2','3','1'],0,'18 + 12.'),
 C('y = 2x + 3 crosses the y-axis at',['3','2','−3'],0,'The constant.'),
 C('2x + 3y = 12: when x = 0, y =',['4','6','12'],0,'3y = 12.'),
 C('2x + 3y = 12: when y = 0, x =',['6','4','12'],0,'2x = 12.'),
 C('(−3)² − 3 =',['6','−12','0'],0,'9 − 3.'),
 C('A graph that is not straight: join points with',['a smooth curve','straight lines'],0,'From the book.'),
 C('y = x² + c has its lowest point at',['(0, c)','(c, 0)'],0,'Question 12.'),
 C('Gradient of y = 4 − 6x',['−6','4','6'],0,'Number with x.'),
 C('Gradient of 2x + 3y = 12',['−2/3','2','3'],0,'y = 4 − ⅔x.'),
 C('ax + by = 18 has y-intercept',['18/b','18/a','18'],0,'Question 8.'),
 C('On a distance–time graph the gradient is',['the speed','the distance'],0,'Rate of change.'),
 C('240 m in 100 s is',['2.4 m/s','24 m/s'],0,'240 ÷ 100.'),
 C('A metal bar: 500 °C to 300 °C in 50 min. Cooling rate?',['4 °C/min','10 °C/min','2 °C/min'],0,'200 ÷ 50.'),
 C('Luca: y = 1500 − 50x. Home after',['30 min','50 min','15 min'],0,'1500 ÷ 50.')
];
CHAPTERS_DATA[10]={title:'Graphs',topics:TOPICS10,kw:KEYWORDS10,cyp:CYP10,quiz:QUIZ10,cypNote:'The online course does not show marks for these questions. Graphs are redrawn from the course.'};

/* =================== CHAPTER 11 CONTENT (Ratio and proportion) =================== */
const TOPICS11=[
{id:'11.0',title:'Warm-up: Getting started',src:'Chapter 11 Introduction',
 goals:['simplify ratios','share in a ratio','use a ratio as a fraction'],
 hook:{q:'Musical notes have frequencies. G is 392.0 Hz and C is 261.6 Hz. What ratio is that?',a:'392.0 ÷ 261.6 = 1.50 = '+F(3,2)+', so G : C = 3 : 2. The book shows A : D is also 3 : 2, and A : E is 4 : 3.'},
 big:'Put both amounts in the same units before you simplify. To share in a ratio, find the value of one part first.',
 steps:[
 {t:'Simplifying ratios',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>8 cm : 4 mm = 80 mm : 4 mm = 20 : 1</p><p>15 seconds : 1 minute = 15 : 60 = 1 : 4</p><p>300 mL : 1.5 L = 300 : 1500 = 1 : 5</p></div><p class="tiny">Make sure both measurements are in the same units first.</p>`,
  check:C('Simplify 300 mL : 1.5 L',['1 : 5','300 : 1.5','2 : 1'],0,'1.5 L = 1500 mL, and 300 : 1500 = 1 : 5.')},
 {t:'Sharing in a ratio',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>Men : women : children = 5 : 6 : 4, with 270 members.</p><p>Total parts: 5 + 6 + 4 = 15. One part: 270 ÷ 15 = 18.</p><p>Men 5 × 18 = 90, women 6 × 18 = 108, children 4 × 18 = 72</p></div>`,
  vis:'bar11',check:C('Boys : girls = 3 : 4 in a club of 56. How many girls?',['32','24','28'],0,'7 parts = 56, 1 part = 8, girls = 4 × 8 = 32.')},
 {t:'Which paint is lighter?',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>Blue : white. Sky blue 1 : 3, so ${F(3,4)} is white. Ocean blue 2 : 5, so ${F(5,7)} is white.</p><p>Sky blue 1 : 3 = 2 : 6. Both have 2 parts blue, but sky blue has more white, so it is lighter.</p></div>`,
  check:C('Six packets cost $5.10. What do eight cost?',['$6.80','$6.10','$7.20'],0,'One packet costs 85 cents, so 8 × 0.85 = $6.80.')}
 ],
 mistakes:[['Simplifying with different units','Change 1.5 L to 1500 mL first.'],['Dividing by one number of the ratio instead of the total','Add all the parts first: 5 + 6 + 4 = 15.']],
 bq:[
  Q('Getting started · Question 1','Simplify'+subs([['a','8 cm : 4 mm'],['b','15 seconds : 1 minute'],['c','300 mL : 1.5 L']]),subs([['a','20 : 1'],['b','1 : 4'],['c','1 : 5']])),
  Q('Getting started · Question 2','Men, women and children are in the ratio 5 : 6 : 4. There are 270 members. How many of each?','Men 90, women 108, children 72'),
  Q('Getting started · Question 3','56 members, boys : girls = 3 : 4.'+subs([['a','What fraction are girls?'],['b','How many girls?']]),subs([['a',F(4,7)],['b','32']])),
  Q('Getting started · Question 4','Blue : white. Sky blue 1 : 3, ocean blue 2 : 5.'+subs([['a','What fraction of each is white?'],['b','Which is lighter? Justify.']]),subs([['a',`Sky blue ${F(3,4)}, ocean blue ${F(5,7)}`],['b','Sky blue: 1 : 3 = 2 : 6, so it has more white for the same amount of blue.']])),
  Q('Getting started · Question 5','Six packets of potato chips cost $5.10. Find the cost of eight packets.','$6.80')
 ],checklist:[]},

{id:'11.1',title:'Using ratios',src:'Section 11.1',
 goals:['use ratios in a range of contexts'],
 hook:{q:'A drink is orange juice and mango juice in the ratio 2 : 3. You know there are 500 mL of orange. Can you find the mango?',a:'2 parts = 500 mL, so 1 part = 250 mL. Mango is 3 parts = 750 mL.'},
 big:'Whatever you are given, find one part first. Then multiply to get any other amount.',
 steps:[
 {t:'Reverse the method',body:`<div class="ex"><span class="kicker">Worked example 11.1</span><p>Orange : mango = 2 : 3, orange = 500 mL</p><p>1 part = 500 ÷ 2 = 250 mL</p><p>Mango = 3 × 250 = 750 mL</p><p>Total = 500 + 750 = 1250 mL = 1.25 litres</p></div>`,
  vis:'bar11',check:C('Sultanas : cherries = 5 : 2, with 80 g of cherries. How much sultanas?',['200 g','32 g','400 g'],0,'1 part = 40 g, 5 parts = 200 g. Question 1.')},
 {t:'Three-part ratios',body:`<div class="ex"><span class="kicker">Exercise 11.1, Question 5</span><p>Cement : sand : gravel = 1 : 2 : 4. Jerry uses 15 kg of sand.</p><p>2 parts = 15 kg, so 1 part = 7.5 kg</p><p>Cement 7.5 kg, gravel 4 × 7.5 = 30 kg, total 52.5 kg</p></div>`,
  check:C('4 : 7 : 9 and the largest share is 54. What is one part?',['6','13.5','2.7'],0,'9 parts = 54, so 1 part = 6. The others get 24 and 42.')},
 {t:'Using the difference',body:`<div class="ex"><span class="kicker">Exercise 11.1, Question 10</span><p>Moira : Non = 3 : 7. Non gets $28 more.</p><p>Difference = 7 − 3 = 4 parts = $28, so 1 part = $7</p><p>Moira 3 × 7 = $21, Non 7 × 7 = $49, total $70</p></div>`,
  check:C('A ratio is 1 : 4 and the difference is 39 g. One part is',['13 g','9.75 g','39 g'],0,'4 − 1 = 3 parts = 39 g, so 1 part = 13 g. Question 9.')},
 {t:'Two possible answers',body:`<div class="ex"><span class="kicker">Exercise 11.1, Question 11</span><p>Two numbers are in the ratio 2 : 3 and one of them is 6.</p><p>If 6 is the first: 6 : 9. If 6 is the second: 4 : 6.</p><p>Check: 6 : 9 ÷ 3 = 2 : 3, and 4 : 6 ÷ 2 = 2 : 3.</p></div>`,
  check:C('Two numbers are in the ratio 8 : 3 and one is 0.48. The other could be',['0.18 or 1.28','0.18 only','1.28 only'],0,'Both are possible. Question 12.')},
 {t:'Making as much as you can',body:`<div class="ex"><span class="kicker">Exercise 11.1, Question 13</span><p>Syrup : butter : oats = 1 : 2 : 4. Sofia has 250 g of butter and 440 g of oats.</p><p>Butter gives 250 ÷ 2 = 125 g per part. Oats give 440 ÷ 4 = 110 g per part.</p><p>Use the smaller: 110 g. Syrup 110 g, butter 220 g, oats 440 g.</p></div>`,
  check:C('White gold is gold : palladium : nickel : zinc = 15 : 2 : 2 : 1. A ring has 9 g of gold. Its mass?',['12 g','20 g','10 g'],0,'15 parts = 9 g, 1 part = 0.6 g, 20 parts = 12 g. Question 14.')}
 ],
 mistakes:[['Dividing by the total when you know one share','If you know one share, divide by that share\'s number of parts.'],['Using the larger amount per part','Use the smallest amount per part, or you will run out of an ingredient.']],
 bq:[
  Q('Exercise 11.1 · Questions 1 and 2',subs([['a','Sultanas : cherries = 5 : 2, 80 g of cherries. Mass of sultanas? Total?'],['b','Raspberries : strawberries = 1 : 2, 400 g of strawberries. Raspberries? Total?']]),subs([['a','200 g; 280 g'],['b','200 g; 600 g']])),
  Q('Exercise 11.1 · Questions 3 and 4',subs([['a','Xavier : Alicia = 3 : 5. Xavier gets $75. Alicia? Total?'],['b','Kaya : Akiko = 3 : 4. Akiko pays $24. Kaya? Total?']]),subs([['a','$125; $200'],['b','$18; $42']])),
  Q('Exercise 11.1 · Question 5','Cement : sand : gravel = 1 : 2 : 4, with 15 kg of sand. Cement, gravel and total?','Cement 7.5 kg, gravel 30 kg, total 52.5 kg'),
  Q('Exercise 11.1 · Question 6','Sweets in the ratio 4 : 7 : 9. The child with the most gets 54. The others? The total?','24 and 42; 120'),
  Q('Exercise 11.1 · Question 8','Yellow : blue : white = 4 : 5 : 1, with 600 mL of yellow. How much blue? How much green paint in litres?','750 mL; 1.5 L'),
  Q('Exercise 11.1 · Question 9','A bracelet\'s two metals are in a ratio with 1 part and 4 parts. The difference in their masses is 39 g. Put Ahmad\'s steps in order.','1 Difference in parts = 4 − 1 = 3. 2 3 parts = 39 g. 3 1 part = 13 g. 4 4 parts = 52 g. 5 Total = 13 + 52 = 65 g.'),
  Q('Exercise 11.1 · Question 10','Moira : Non = 3 : 7 and Non gets $28 more. Total? Each share?','$70; Moira $21, Non $49'),
  Q('Exercise 11.1 · Questions 11 and 12',subs([['a','Two numbers are in the ratio 2 : 3. One is 6. The other?'],['b','Two numbers are in the ratio 8 : 3. One is 0.48. The other?']]),subs([['a','9 or 4'],['b','0.18 or 1.28']])),
  Q('Exercise 11.1 · Question 13','Syrup : butter : oats = 1 : 2 : 4. Sofia has 250 g butter and 440 g oats. How much of each does she use to make as many as she can?','110 g syrup, 220 g butter, 440 g oats'),
  Q('Exercise 11.1 · Question 14','Gold : palladium : nickel : zinc = 15 : 2 : 2 : 1. A ring has 9 g of gold. Find its mass.','12 g'),
  Q('Exercise 11.1 · Question 15','The largest angle of a triangle is 75°. The other two differ by 15°. Write the ratio of the angles, smallest first, in its simplest form.','3 : 4 : 5'),
  Q('Exercise 11.1 · Question 16','Child : staff ratios: up to 18 months 3 : 1 (10 children), 18 months to 3 years 4 : 1 (18), 3 to 5 years 8 : 1 (15), 5 to 7 years 14 : 1 (24). The ratios are maximums. Erin thinks 12 staff are needed. What do you think?','The course prints no answer for this question. Work out the staff needed in each room (rounding up), then add them and compare with 12.')
 ],checklist:['I can find one part from any share.','I can use three-part ratios.','I can use the difference between shares.']},

{id:'11.2',title:'Direct and inverse proportion',src:'Section 11.2',
 goals:['understand direct and inverse proportion'],
 hook:{q:'Two people wash a car in 20 minutes. How long would four people take?',a:'10 minutes. Twice as many people, half the time: that is inverse proportion.'},
 big:'Direct: both go up (or down) in the same ratio. Inverse: one goes up as the other goes down in the same ratio.',
 steps:[
 {t:'Direct or inverse?',body:`<p><b>Direct proportion</b>: more bottles of milk, more cost. The ratio stays the same.</p><p><span class="kw">Inverse proportion</span>: more people washing a car, less time.</p><div class="ex"><span class="kicker">Worked example 11.2</span><p>1 tin $0.65 → 5 tins $3.25 (direct)</p><p>2 people 20 minutes → 4 people 10 minutes (inverse: people doubled, time halved)</p></div>`,
  vis:'prop11',check:C('Time to paint a fence and the number of painters are in',['direct proportion','inverse proportion','neither'],1,'More painters, less time. Question 1f.')},
 {t:'Neither!',body:`<p>Some pairs are not in proportion at all.</p><div class="ex"><span class="kicker">Exercise 11.2, Question 1</span><p>The value of a house and its age: neither</p><p>Runs scored by a cricket team and the number of players: neither</p></div><div class="plain"><span class="kicker">Exercise 11.2, Question 10</span><p>A roller coaster ride takes 4 minutes with 36 people. With 18 people? Still 4 minutes: the number of people does not change the length of the ride.</p></div>`,
  check:C('The value of a car and its age are in',['direct proportion','inverse proportion','neither'],2,'The book says neither. Question 1g.')},
 {t:'Inverse: the product stays the same',body:`<div class="ex"><span class="kicker">Exercise 11.2, Questions 4 and 9</span><p>4 horses eat a bale in 2 days → 1 horse takes 8 days → 8 horses take 1 day.</p><p>6 people take 4 hours → 1 person takes 24 hours → 10 people take 2.4 hours = 2 hours 24 minutes.</p></div>`,
  check:C('Julia drives to work in 40 minutes at 60 km/h. At 120 km/h?',['20 minutes','80 minutes','30 minutes'],0,'Double the speed, half the time. Question 6.')},
 {t:'Direct proportion makes a straight line',body:`<div class="ex"><span class="kicker">Exercise 11.2, Question 11</span><div class="scrollx"><table class="dt"><tr><th>Drop (cm)</th><td>50</td><td>100</td><td>150</td><td>200</td><td>250</td></tr><tr><th>Bounce (cm)</th><td>40</td><td>80</td><td>120</td><td>160</td><td>200</td></tr></table></div><p>Bounce = 0.8 × drop, so they are in direct proportion. The points lie on a straight line.</p></div>`,
  check:C('The ball is dropped from 120 cm. How high does it bounce?',['96 cm','100 cm','150 cm'],0,'0.8 × 120 = 96.')}
 ],
 mistakes:[['Thinking every pair is in proportion','The book has examples of "neither", like the value of a car and its age.'],['Multiplying in an inverse problem','For inverse proportion, if one doubles the other halves.']],
 bq:[
  Q('Exercise 11.2 · Question 1','Direct, inverse or neither?'+subs([['a','Total cost of packets of chips and the number of packets'],['b','Value of a house and its age'],['c','Time to run a distance and the speed'],['d','Total mass of packets of sultanas and the number of packets'],['e','Runs scored by a cricket team and the number of players'],['f','Time to paint a fence and the number of painters'],['g','Value of a car and its age']]),subs([['a','direct'],['b','neither'],['c','inverse'],['d','direct'],['e','neither'],['f','inverse'],['g','neither']])),
  Q('Exercise 11.2 · Question 2','Two litres of juice cost $3.50. Find the cost of 4 L, 10 L, 1 L and 5 L.','$7, $17.50, $1.75, $8.75'),
  Q('Exercise 11.2 · Question 3','Rice pudding for 4 people: 100 g rice, 25 g sugar, 750 mL milk.'+subs([['a','Sugar for 8 people?'],['b','Rice for 6 people?'],['c','Milk for 10 people, in litres?']]),subs([['a','50 g'],['b','150 g'],['c','1.875 L']])),
  Q('Exercise 11.2 · Questions 4 and 5',subs([['a','Four horses eat a bale of hay in two days. One horse? Eight horses?'],['b','Dieter runs a distance in 36 s. At half speed? At three times the speed?']]),subs([['a','8 days; 1 day'],['b','72 seconds; 12 seconds']])),
  Q('Exercise 11.2 · Question 6','Julia takes 40 minutes at 60 km/h.'+subs([['a','At 120 km/h?'],['b','She takes 80 minutes. Her speed?']]),subs([['a','20 minutes'],['b','30 km/h']])),
  Q('Exercise 11.2 · Question 7','A villa costs a fixed amount. For 4 people it is €300 each. Complete for 12, 2, 1, 6, 10 and 5 people.','€100, €600, €1200, €200, €120, €240'),
  Q('Exercise 11.2 · Question 9','6 people take 4 hours to sort and pack eggs. How long for 10 people?','2 hours 24 minutes'),
  Q('Exercise 11.2 · Question 10','36 people ride a roller coaster and the ride takes 4 minutes. How long with 18 people?','4 minutes. Marcus is correct: the number of people does not change the length of the ride.'),
  Q('Exercise 11.2 · Question 11','Drop 50, 100, 150, 200, 250 cm; bounce 40, 80, 120, 160, 200 cm.'+subs([['a','Direct proportion?'],['b','Bounce from 120 cm?'],['c','Bounce of 180 cm: what drop height?']]),subs([['a','Yes: bounce = 0.8 × drop.'],['b','96 cm'],['c','225 cm']])),
  Q('Exercise 11.2 · Question 12','Mass 20, 30, 40, 50 g; increase in length 12, 18, 24, 30 mm.'+subs([['a','What type of proportion?'],['c','Increase for 45 g? Mass for an increase of 20 mm?'],['d','"Direct proportion gives a straight-line graph." True or false?']]),subs([['a','Direct: always 5 g : 3 mm.'],['c',`27 mm; about 33 to 34 g (accurate ${MX(33,1,3)} g)`],['d','True']]))
 ],checklist:['I can tell direct from inverse proportion.','I can solve direct proportion problems.','I can solve inverse proportion problems.']}
];
const KEYWORDS11=[
 {id:'k111',topic:'11.1',t:'ratio',d:'A way to compare amounts, like 2 : 3. Find one part first to solve ratio problems.'},
 {id:'k112',topic:'11.2',t:'direct proportion',d:'Two quantities that increase or decrease in the same ratio, like the number of tins and their cost.'},
 {id:'k113',topic:'11.2',t:'inverse proportion',d:'As one quantity increases, the other decreases in the same ratio, like more people washing a car and less time.'}
];
const CYP11=[
 {p:'1',q:'Blackcurrants : redcurrants = 5 : 2, with 300 g of redcurrants.'+subs([['a','Blackcurrants?'],['b','Total fruit?']]),a:subs([['a','750 g'],['b','1050 g (1.05 kg)']])},
 {p:'2',q:'Four children share strawberries in the ratio 6 : 8 : 10 : 14. The child with the fewest gets 18.'+subs([['a','How many do the others get?'],['b','Total?']]),a:subs([['a','24, 30 and 42'],['b','114']])},
 {p:'3',q:'Sugar : butter : flour = 1 : 2 : 8. Arun has 100 g sugar, 300 g butter, 400 g flour and makes as many scones as he can. How much of each does he use?',a:'Sugar 50 g, butter 100 g, flour 400 g'},
 {p:'4',q:'Lian is paid $12 for 400 leaflets. How much for 200, 600 and 150 leaflets?',a:'$6, $18, $4.50'},
 {p:'5',q:'3 people build a garage in 4 days.'+subs([['a','One person?'],['b','Four people?'],['c','How many people for 2 days?']]),a:subs([['a','12 days'],['b','3 days'],['c','6 people']])}
];
const QUIZ11=[
 C('8 cm : 4 mm =',['20 : 1','2 : 1'],0,'80 : 4.'),
 C('15 seconds : 1 minute =',['1 : 4','15 : 1'],0,'15 : 60.'),
 C('5 : 6 : 4 of 270. Women?',['108','90','72'],0,'18 per part.'),
 C('Orange : mango = 2 : 3, orange 500 mL. Mango?',['750 mL','333 mL','1250 mL'],0,'250 per part.'),
 C('3 : 7, difference $28. One part?',['$7','$4','$2.80'],0,'4 parts = 28.'),
 C('2 : 3 and one number is 6. Possible other number?',['9','6','12'],0,'Or 4.'),
 C('Use the smallest amount per part so you',['don\'t run out','make more'],0,'Sofia\'s biscuits.'),
 C('Tins and their total cost are in',['direct proportion','inverse proportion'],0,'More tins, more cost.'),
 C('2 people, 20 min. 4 people?',['10 min','40 min'],0,'Inverse.'),
 C('Value of a house and its age:',['neither','direct'],0,'From the book.'),
 C('4 horses, 2 days. 1 horse?',['8 days','0.5 days'],0,'Inverse.'),
 C('2 L cost $3.50. 5 L?',['$8.75','$7','$17.50'],0,'$1.75 per litre.'),
 C('Direct proportion graph is',['a straight line','a curve'],0,'Question 12d.'),
 C('3 people, 4 days. 2 days needs',['6 people','2 people'],0,'12 person-days.')
];
CHAPTERS_DATA[11]={title:'Ratio and proportion',topics:TOPICS11,kw:KEYWORDS11,cyp:CYP11,quiz:QUIZ11,cypNote:'The online course does not show marks for these questions.'};

/* =================== CHAPTER 12 CONTENT (Probability) =================== */
const TREE=(a,b,la,lb,lb2)=>{const A=[a,1-a],B=[b,1-b];const r=v=>Math.round(v*1000)/1000;const nm=[la,lb];let h=`<line x1="20" y1="110" x2="110" y2="55" stroke="#3A2522" stroke-width="2"/><line x1="20" y1="110" x2="110" y2="165" stroke="#3A2522" stroke-width="2"/>`;
 [55,165].forEach((y,i)=>{h+=`<text x="58" y="${y<110?72:156}" font-size="12" font-family="JetBrains Mono" fill="#B78993" font-weight="700">${r(A[i])}</text><text x="116" y="${y+4}" font-size="12" font-family="Atkinson Hyperlegible" fill="#3A2522" font-weight="700">${i?'not ':''}${la}</text>`;
  [y-28,y+28].forEach((y2,j)=>{h+=`<line x1="${170}" y1="${y}" x2="${250}" y2="${y2}" stroke="#3A2522" stroke-width="2"/><text x="${200}" y="${y2<y?y2+10:y2-4}" font-size="11" font-family="JetBrains Mono" fill="#779073" font-weight="700">${r(B[j])}</text><text x="256" y="${y2+4}" font-size="11" font-family="Atkinson Hyperlegible" fill="#3A2522">${j?'not ':''}${lb}</text><text x="${400}" y="${y2+4}" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="#3A2522" font-weight="700">${r(A[i]*B[j])}</text>`;});});
 return `<div class="gdw"><svg viewBox="0 0 410 220" role="img" aria-label="Tree diagram" style="display:block;width:100%;max-width:460px;height:auto;margin:6px auto">${h}</svg></div>`;};
const TOPICS12=[
{id:'12.0',title:'Warm-up: Getting started',src:'Chapter 12 Introduction',
 goals:['remember that probabilities add to 1','list outcomes in a table','compare experimental and theoretical probability'],
 hook:{q:'On 3 June 2012, a forecast gave an 80% chance of heavy rain for a boat pageant in London. What happened?',a:'The book says it was dry until about 16:00, then it rained steadily. A probability tells you how likely something is, not what will definitely happen.'},
 big:'P(not A) = 1 − P(A). Experimental probability comes from results; theoretical probability comes from equally likely outcomes.',
 steps:[
 {t:'Probabilities add to 1',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>P(rain tomorrow) = 0.15, so P(not rain) = 1 − 0.15 = 0.85</p></div>`,
  check:C('P(win) = 60% and P(draw) = 15%. P(lose)?',['25%','75%','45%'],0,'100 − 60 − 15 = 25%. Exercise 12.1, Question 1.')},
 {t:'Table of outcomes',refresh:true,body:`<div class="scrollx"><table class="dt"><tr><td>H 1</td><td>H 2</td><td>H 3</td><td>H 4</td><td>H 5</td><td>H 6</td></tr><tr><td>T 1</td><td>T 2</td><td>T 3</td><td>T 4</td><td>T 5</td><td>T 6</td></tr></table></div><p>12 equally likely outcomes. P(head and 6) = ${F(1,12)}. P(tail and odd) = ${F(3,12)} = ${F(1,4)}.</p>`,
  check:C('A coin and a dice. P(head and 6)?',[F(1,12),F(1,6),F(1,2)],0,'1 outcome out of 12.')},
 {t:'Experimental or theoretical?',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>A spinner with 5 colours lands on red 13 times in 50 spins.</p><p>Experimental probability: ${F(13,50)} = 0.26</p><p>Theoretical (if all colours are equally likely): ${F(1,5)} = 0.2</p></div>`,
  vis:'relf12',check:C(`${F(3,8)} × ${F(1,4)} = ?`,[F(3,32),F(5,8),F(4,12)],0,'Multiply tops and bottoms.')}
 ],
 mistakes:[['Thinking 80% chance means it will happen','It is likely, not certain.']],
 bq:[
  Q('Getting started · Question 1','P(rain tomorrow) = 0.15. Work out P(not rain).','0.85'),
  Q('Getting started · Question 2','A coin is flipped and a dice rolled.'+subs([['a','Complete the table of outcomes.'],['b','P(head and 6)?'],['c','P(tail and an odd number)?']]),subs([['a','H 1 … H 6 and T 1 … T 6'],['b',F(1,12)],['c',`${F(3,12)} = ${F(1,4)}`]])),
  Q('Getting started · Question 3','A spinner has 5 colours. In 50 spins it lands on red 13 times.'+subs([['a','Experimental probability of red?'],['b','Theoretical probability if all are equally likely?']]),subs([['a',`${F(13,50)} = 0.26`],['b',`${F(1,5)} = 0.2`]])),
  Q('Getting started · Question 4','Work out'+subs([['a',`${F(1,5)} + ${F(3,5)}`],['b',`${F(1,5)} × ${F(3,5)}`],['c',`${F(3,8)} + ${F(1,4)}`],['d',`${F(3,8)} × ${F(1,4)}`]]),subs([['a',F(4,5)],['b',F(3,25)],['c',F(5,8)],['d',F(3,32)]]))
 ],checklist:[]},

{id:'12.1',title:'Mutually exclusive events',src:'Section 12.1',
 goals:['use addition to find probabilities','use the fact that the probabilities of all mutually exclusive events add to 1'],
 hook:{q:'Balls numbered 1 to 25: can one ball be both a multiple of 5 and a multiple of 7?',a:'No (35 is not in the bag). Events that cannot happen together are mutually exclusive, so you can add their probabilities.'},
 big:'If events are mutually exclusive, P(A or B) = P(A) + P(B). All the mutually exclusive possibilities add up to 1.',
 steps:[
 {t:'Mutually exclusive',body:`<p>Events are <span class="kw">mutually exclusive</span> if only one of them can happen at one time.</p><div class="ex"><span class="kicker">From the book: balls 1 to 25</span><p>F: multiple of 5 (5, 10, 15, 20, 25): P(F) = ${F(5,25)} = ${F(1,5)}</p><p>S: multiple of 7 (7, 14, 21): P(S) = ${F(3,25)}</p><p>P(F or S) = ${F(5,25)} + ${F(3,25)} = ${F(8,25)}</p></div>`,
  vis:'balls12',check:C('N: multiple of 9 (9, 18). P(S or N)?',[F(5,25),F(6,25),F(3,25)],0,`${F(3,25)} + ${F(2,25)} = ${F(5,25)} = ${F(1,5)}.`)},
 {t:'Worked example 12.1',body:`<div class="ex"><span class="kicker">Worked example 12.1</span><p>P(red) = 0.35, P(blue) = 0.2, P(gold) = 0.1</p><p>P(red or blue) = 0.35 + 0.2 = 0.55</p><p>P(blue or gold) = 0.3, so P(neither blue nor gold) = 1 − 0.3 = 0.7</p></div>`,
  check:C('P(low) = 0.15, P(average) = 0.55, P(high) = 0.25. P(very high)?',['0.05','0.95','0.25'],0,'1 − (0.15 + 0.55 + 0.25) = 0.05. Question 6.')},
 {t:'Using the total of 1',body:`<div class="ex"><span class="kicker">Exercise 12.1, Question 10</span><p>P(A) is twice P(B), and P(B) is twice P(C).</p><p>So the ratio is A : B : C = 4 : 2 : 1, which is 7 parts.</p><p>P(A) = ${F(4,7)}, P(B) = ${F(2,7)}, P(C) = ${F(1,7)}</p></div>`,
  check:C(`P(black) = ${F(1,4)} and P(white) = ${F(2,3)}. P(yellow)?`,[F(1,12),F(1,7),F(5,12)],0,`1 − ${F(3,12)} − ${F(8,12)} = ${F(1,12)}. Question 13.`)}
 ],
 mistakes:[['Adding probabilities of events that can happen together','Only add when the events are mutually exclusive.']],
 bq:[
  Q('Exercise 12.1 · Questions 1 and 2',subs([['a','P(win) = 60%, P(draw) = 15%. P(lose)?'],['b','A fair dice: P(3), P(even), P(3 or even)?']]),subs([['a','25%'],['b',`${F(1,6)}, ${F(1,2)}, ${F(2,3)}`]])),
  Q('Exercise 12.1 · Question 3','Ten cards: 2, 2, 2, 2, 3, 3, 4, 5, 5, 5. One is chosen at random. P(2), P(5), P(2 or 5), P(neither)?',`${F(2,5)}, ${F(3,10)}, ${F(7,10)}, ${F(3,10)}`),
  Q('Exercise 12.1 · Question 4','P(yellow) = 0.1, P(green) = 0.25, P(brown) = 0.35, P(blue) = 0.05, and the rest are pink. Find P(green or blue), P(brown or yellow), P(yellow, green or brown), P(pink).','0.3, 0.45, 0.7, 0.25'),
  Q('Exercise 12.1 · Question 5','Two dice: P(total 2) = 0.028, P(total 3) = 0.056. P(2 or 3)? P(more than 3)?','0.084; 0.916'),
  Q('Exercise 12.1 · Question 7','50 people: 7 girls, 13 boys, 19 women, the rest men. P(child), P(female), P(adult), P(male)?','0.4, 0.52, 0.6, 0.48'),
  Q('Exercise 12.1 · Question 8','The letters of MUTUALLY are on cards. P(M), P(U), P(L), P(M, U or L), P(not M, U or L)?',`${F(1,8)}, ${F(1,4)}, ${F(1,4)}, ${F(5,8)}, ${F(3,8)}`),
  Q('Exercise 12.1 · Question 9','P(red) = 0.55; white, green and black are equally likely. P(not red)? P(red or white)?','0.45; 0.7'),
  Q('Exercise 12.1 · Question 10','P(A) is twice P(B) and P(B) is twice P(C). Find each.',`${F(4,7)}, ${F(2,7)}, ${F(1,7)}`),
  Q('Exercise 12.1 · Question 11','Gold 0.05, silver 0.15, bronze ?, white 0.55. P(gold or silver), P(not gold), P(silver or bronze)?','0.2, 0.95, 0.4'),
  Q('Exercise 12.1 · Question 12','A random number from 1 to 100. P(multiple of 10), P(multiple of 11), P(multiple of 10 or 11), P(neither)?','0.1, 0.09, 0.19, 0.81'),
  Q('Exercise 12.1 · Question 13',`P(black) = ${F(1,4)}, P(white) = ${F(2,3)}. Find P(yellow) and suitable numbers of counters.`,`${F(1,12)}. For example 3 black, 8 white, 1 yellow (or multiples of these).`)
 ],checklist:['I can tell if events are mutually exclusive.','I can add probabilities of mutually exclusive events.','I use the fact that the total is 1.']},

{id:'12.2',title:'Independent events',src:'Section 12.2',
 goals:['learn about independent events','use probabilities to show whether two events are independent'],
 hook:{q:'A fair coin lands on heads nine times in a row. Is a tail now more likely?',a:'No! The book says the coin has no memory. The probability of a head on the tenth flip is still '+F(1,2)+'.'},
 big:'A and B are independent if whether A happens or not does not change the probability of B.',
 steps:[
 {t:'Independent events',body:`<p>Flip a coin (A: head) and roll a dice (B: a 4). Whether A happens or not, P(4) = ${F(1,6)}. A and B are <span class="kw">independent events</span>.</p><div class="ex"><span class="kicker">From the book: balls 1 to 10</span><p>C: odd. D: less than 4.</p><p>If C happens (1, 3, 5, 7, 9): P(D) = ${F(2,5)}.</p><p>If C doesn't happen (2, 4, 6, 8, 10): P(D) = ${F(1,5)}.</p><p>Different, so C and D are <b>not</b> independent.</p></div>`,
  vis:'indep12',check:C('A coin is flipped twice. Is the second flip affected by the first?',['No: P(head) is always ½','Yes'],0,'Independent. Question 1.')},
 {t:'Worked example 12.2',body:`<div class="ex"><span class="kicker">Worked example 12.2: a fair dice</span><p>X: even. Y: more than 2. Z: prime.</p><p>X happens (2, 4, 6): P(Y) = ${F(2,3)}. X doesn't (1, 3, 5): P(Y) = ${F(2,3)}. Same, so independent.</p><p>X happens: P(Z) = ${F(1,3)} (only 2). X doesn't: P(Z) = ${F(2,3)} (3 and 5). Different, so not independent.</p></div>`,
  vis:'indep12',check:C('Are "even" and "multiple of 3" independent on a dice?',['Yes','No'],0,`P(multiple of 3) = ${F(1,3)} either way. Check your progress Q2.`)},
 {t:'With or without replacement',body:`<div class="ex"><span class="kicker">Exercise 12.2, Question 7</span><p>3 black and 7 white balls.</p><p>Replace the first ball: the second draw is exactly the same, so the events are independent.</p><p>Don't replace it: if the first is black, a second black is less likely, so they are not independent.</p></div>`,
  check:C('Fog at the airport and the flight leaving on time are',['independent','not independent'],1,'Fog makes a delay or cancellation more likely. Question 5.')}
 ],
 mistakes:[['Thinking a coin "remembers"','Each fair flip has P(head) = ½.']],
 bq:[
  Q('Exercise 12.2 · Questions 1 and 2',subs([['a','A coin is flipped twice. Why are "first is a head" and "second is a head" independent?'],['b','A dice: A is 2, 3 or 4; B is 1 or 2. Show A and B are independent.']]),subs([['a',`P(second head) is always ${F(1,2)}.`],['b',`If A: P(B) = ${F(1,3)}. If not A (1, 5, 6): P(B) = ${F(1,3)}. The same.`]])),
  Q('Exercise 12.2 · Questions 3 and 4',subs([['a','Three flips. X: first two are tails. Y: all three are tails. Independent?'],['b','Ten flips. A: first nine heads. B: tenth is a head. Independent?']]),subs([['a',`No: if X, P(Y) = ${F(1,2)}; if not X, P(Y) = 0.`],['b','Yes: the coin has no memory.']])),
  Q('Exercise 12.2 · Question 6','Red cards 1 to 6, black cards 1 to 4.'+subs([['a','R: red; E: even. Independent?'],['b','B: black; T: the number is 2. Independent?']]),subs([['a',`Yes: P(even) = ${F(1,2)} for red and for black.`],['b',`No: P(2) = ${F(1,4)} if black, ${F(1,6)} if red.`]])),
  Q('Exercise 12.2 · Question 7','3 black and 7 white balls. F: first is black; S: second is black.'+subs([['a','With replacement?'],['b','Without replacement?']]),subs([['a','Independent'],['b','Not independent']])),
  Q('Exercise 12.2 · Question 9','Cards A to E. X: the letter is in CARD. Y: the letter is in CODE. Independent?',`No: if X, P(Y) = ${F(2,3)}; if not X, P(Y) = ${F(1,2)}.`)
 ],checklist:['I know what independent events are.','I can show whether two events are independent.']},

{id:'12.3',title:'Combined events',src:'Section 12.3',
 goals:['calculate the probability that two independent events both happen','use a tree diagram'],
 hook:{q:'City wins with probability 0.8 and United with 0.6 (not playing each other). What is the chance both win?',a:'Multiply: 0.8 × 0.6 = 0.48.'},
 big:'For independent events, P(A and B) = P(A) × P(B). On a tree diagram, multiply along the branches; the outcomes add up to 1.',
 steps:[
 {t:'Multiply for "and"',body:`<p>Flip a coin and roll a dice.</p><p>P(head and more than 2) = ${F(1,2)} × ${F(2,3)} = ${F(1,3)}</p>`,
  vis:'tree12',check:C('A coin is flipped twice. P(2 heads)?',[F(1,4),F(1,2),F(2,4)],0,'½ × ½. Question 1.')},
 {t:'Worked example 12.3: a tree diagram',body:`<p>Spinner 1: numbers 1 to 5. Spinner 2: letters A to D.</p>${TREE(0.6,0.25,'odd','A')}<div class="ex"><span class="kicker">Worked example 12.3</span><p>P(odd and A) = ${F(3,5)} × ${F(1,4)} = ${F(3,20)}</p><p>P(even and not A) = ${F(2,5)} × ${F(3,4)} = ${F(6,20)} = ${F(3,10)}</p><p>All four: ${F(3,20)} + ${F(9,20)} + ${F(2,20)} + ${F(6,20)} = 1</p></div>`,
  check:C('P(red) = 0.3. Spun twice. P(red both times)?',['0.09','0.6','0.3'],0,'0.3 × 0.3. Question 4.')},
 {t:'"At least one"',body:`<div class="ex"><span class="kicker">Exercise 12.3, Question 9</span><p>Blackbird 0.9, robin 0.8.</p><p>Neither: 0.1 × 0.2 = 0.02</p><p>At least one: 1 − 0.02 = 0.98</p></div>`,
  vis:'tree12',check:C('City 0.8, United 0.6. P(neither wins)?',['0.08','0.48','0.12'],0,'0.2 × 0.4. Question 5d.')}
 ],
 mistakes:[['Adding instead of multiplying for "and"','Both happening: multiply. Either happening (mutually exclusive): add.']],
 bq:[
  Q('Exercise 12.3 · Questions 1 to 3',subs([['a','Coin twice: 2 heads, 2 tails, head then tail?'],['b','Dice twice: 5 then 3; even then 6; 2 then odd?'],['c','Dice twice: multiple of 3 then even; multiple of 3 both times; no 6 either time?']]),subs([['a',`${F(1,4)} each`],['b',`${F(1,36)}, ${F(1,12)}, ${F(1,12)}`],['c',`${F(1,6)}, ${F(1,9)}, ${F(25,36)}`]])),
  Q('Exercise 12.3 · Question 4','P(red) = 0.3, P(green) = 0.7, spun twice. RR, GG, RG, GR?','0.09, 0.49, 0.21, 0.21'),
  Q('Exercise 12.3 · Question 5','City 0.8, United 0.6. Both win; City only; United only; neither?','0.48, 0.32, 0.12, 0.08'),
  Q('Exercise 12.3 · Question 6','Arun late 0.1, Marcus late 0.15 (independent). Both; Arun only; Marcus only; neither? Why do they add to 1?','0.015, 0.085, 0.135, 0.765. They are mutually exclusive and one of them must happen.'),
  Q('Exercise 12.3 · Question 7',`P(total 5 with two dice) = ${F(1,9)}. Sofia does it twice. P(both), P(neither), P(first only), P(second only)? Most likely?`,`${F(1,81)}, ${F(64,81)}, ${F(8,81)}, ${F(8,81)}. Not getting a 5 either time.`),
  Q('Exercise 12.3 · Question 8','Traffic lights red with probability 0.3 and 0.6. Both red; neither; first only; second only?','0.18, 0.28, 0.12, 0.42'),
  Q('Exercise 12.3 · Question 9','Blackbird 0.9, robin 0.8. Both; neither; at least one?','0.72, 0.02, 0.98'),
  Q('Exercise 12.3 · Question 10',`Spinner 1: blue ${F(2,3)}, yellow ${F(1,3)}. Spinner 2: blue ${F(1,4)}, yellow ${F(3,4)}. Blue both; yellow both; blue then yellow; blue at least once; yellow at least once?`,`${F(1,6)}, ${F(1,4)}, ${F(1,2)}, ${F(3,4)}, ${F(5,6)}`),
  Q('Exercise 12.3 · Question 11','Zara scores with probability 0.4 the first time and 0.9 the second. Most likely outcome? P(at least one basket)?','Miss then score (0.6 × 0.9 = 0.54). At least one: 0.94.')
 ],checklist:['I multiply probabilities for independent events.','I can draw and use a tree diagram.','I can find "at least one".']},

{id:'12.4',title:'Chance experiments',src:'Section 12.4',
 goals:['carry out and analyse chance experiments','compare large and small samples','compare relative frequencies with probabilities'],
 hook:{q:'Zara rolls a dice 50 times and gets 11 sixes. Is the dice unfair?',a:'Not necessarily. 11 ÷ 50 = 0.22, and the probability is '+F(1,6)+' = 0.167. The relative frequency keeps changing; with more rolls it is expected to get closer.'},
 big:'Relative frequency = frequency ÷ number of trials. Bigger samples usually give relative frequencies closer to the probability.',
 steps:[
 {t:'Relative frequency',body:`<p><span class="kw">Relative frequency</span> = how many times it happened ÷ how many trials.</p><div class="scrollx"><table class="dt"><tr><th>Rolls</th><td>10</td><td>20</td><td>30</td><td>40</td><td>50</td></tr><tr><th>Sixes</th><td>2</td><td>5</td><td>7</td><td>10</td><td>11</td></tr><tr><th>Relative frequency</th><td>0.2</td><td>0.25</td><td>0.233</td><td>0.25</td><td>0.22</td></tr></table></div><p>The probability of a six is ${F(1,6)} = 0.167.</p>`,
  vis:'relf12',check:C('Two coins land on two tails 3 times in 25. Relative frequency?',['0.12','0.3','0.25'],0,'3 ÷ 25. Question 1.')},
 {t:'Bigger samples',body:`<div class="ex"><span class="kicker">Exercise 12.4, Question 7</span><p>Random digits: the probability of a 0 is 0.1.</p><p>Arun (100 digits) ended at 0.08. Marcus (100 digits) ended at 0.15. Sofia (500 digits) ended at 0.12.</p><p>Sofia has the closest final value: she has the largest sample.</p></div>`,
  vis:'relf12',check:C('Spinner with 3 equal colours: red 78, white 54, blue 68 in 200 spins. Which is closest to the probability?',['blue (0.34)','red (0.39)','white (0.27)'],0,'The probability is 0.333. Question 2.')}
 ],
 mistakes:[['Expecting the relative frequency to equal the probability exactly','It varies, especially with small samples.']],
 bq:[
  Q('Exercise 12.4 · Question 1','Two coins, 25 flips: two tails 3 times. Again: 7 times. Find each relative frequency and the combined one.','0.12; 0.28; 0.2'),
  Q('Exercise 12.4 · Question 2','200 spins: red 78, white 54, blue 68. Relative frequencies? Compare with the probability.','0.39, 0.27, 0.34. Each probability is 0.333: blue is closest, white is furthest.'),
  Q('Exercise 12.4 · Question 3','Sixes after 10, 20, … 100 rolls: 2, 4, 5, 8, 9, 10, 11, 16, 17, 18. Find the relative frequencies.','0.2, 0.2, 0.167, 0.2, 0.18, 0.167, 0.157, 0.2, 0.189, 0.18. The probability line is at 0.167.'),
  Q('Exercise 12.4 · Question 4','Heads after 20, 40, 60, 80, 100 flips: 8, 19, 30, 38, 44. Relative frequencies? Compare.','0.4, 0.475, 0.5, 0.475, 0.44. The probability is 0.5; the values are close, and below or equal to it.'),
  Q('Exercise 12.4 · Question 6','20 black and white balls, 200 draws with replacement. Black after every 20: 10, 14, 27, 36, 42, 50, 55, 62, 70, 79. Relative frequencies? Estimate the numbers of each colour.','0.5, 0.35, 0.45, 0.45, 0.42, 0.417, 0.393, 0.388, 0.389, 0.395. For example: 8 black and 12 white.'),
  Q('Exercise 12.4 · Question 7','Random digits, frequency of 0. Arun: 2, 5, 7, 7, 8 (per 20 to 100). Marcus: 2, 6, 8, 9, 15. Sofia: 11, 27, 40, 52, 60 (per 100 to 500). Relative frequencies? Compare with the probability.','Arun 0.1, 0.125, 0.117, 0.088, 0.08. Marcus 0.1, 0.15, 0.133, 0.113, 0.15. Sofia 0.11, 0.135, 0.133, 0.13, 0.12. The probability is 0.1; Sofia is closest (largest sample).')
 ],checklist:['I can work out relative frequency.','I know bigger samples are usually more reliable.']}
];
const KEYWORDS12=[
 {id:'k121',topic:'12.1',t:'mutually exclusive',d:'Events where only one can happen at a time. You can add their probabilities.'},
 {id:'k122',topic:'12.2',t:'independent events',d:'Events where one happening does not change the probability of the other.'},
 {id:'k123',topic:'12.3',t:'tree diagram',d:'A diagram of branches showing outcomes. Multiply along the branches.'},
 {id:'k124',topic:'12.4',t:'relative frequency',d:'Frequency ÷ number of trials. It is an estimate of the probability.'}
];
const CYP12=[
 {p:'1',q:'Two dice are rolled and added.'+subs([['a','Describe two mutually exclusive events.'],['b','Describe two events that are not mutually exclusive.']]),a:subs([['a','For example: rolling a total of 2 and rolling an odd total.'],['b','For example: a total of 2 and an even total.']])},
 {p:'2',q:'A fair dice. X: even; Y: multiple of 3; Z: less than 4.'+subs([['a','Show X and Y are independent.'],['b','Show X and Z are not.']]),a:subs([['a',`If X: P(Y) = ${F(1,3)}. If not X: P(Y) = ${F(1,3)}.`],['b',`If X: P(Z) = ${F(1,3)}. If not X: P(Z) = ${F(2,3)}.`]])},
 {p:'3',q:'10 balls, 6 green. A ball is chosen, replaced, and another chosen. P(both green)? P(neither green)?',a:'0.36; 0.16'},
 {p:'4',q:'A spinner has 5 equal sectors. Black 4 times in 20 spins, then 7 more times in 30 more spins.'+subs([['a','Relative frequency after 20?'],['b','After all 50?'],['c','Compare with the probability.']]),a:subs([['a','0.2'],['b','0.22'],['c','The probability is 0.2: the same or similar.']])}
];
const QUIZ12=[
 C('P(rain) = 0.15. P(no rain)?',['0.85','0.15','1.15'],0,'1 − 0.15.'),
 C('Mutually exclusive means',['they cannot happen together','they always happen together'],0,'Only one at a time.'),
 C('P(F) = 5/25, P(S) = 3/25. P(F or S)?',['8/25','15/625'],0,'Add.'),
 C('P(A) : P(B) : P(C) = 4 : 2 : 1. P(A)?',['4/7','4/6'],0,'7 parts.'),
 C('Independent: B\'s probability is',['the same whether A happens or not','always ½'],0,'Definition.'),
 C('Ten heads in a row. P(head next)?',['½','less than ½'],0,'No memory.'),
 C('Drawing without replacement makes the draws',['not independent','independent'],0,'Question 7b.'),
 C('P(A and B) for independent events',['P(A) × P(B)','P(A) + P(B)'],0,'Multiply.'),
 C('0.8 and 0.6 both happen:',['0.48','1.4','0.2'],0,'Multiply.'),
 C('Tree diagram outcomes add up to',['1','0','2'],0,'All possibilities.'),
 C('P(at least one) =',['1 − P(neither)','P(both)'],0,'Blackbird and robin.'),
 C('11 sixes in 50 rolls: relative frequency',['0.22','0.11','0.5'],0,'11 ÷ 50.'),
 C('Bigger samples give relative frequencies',['usually closer to the probability','further from it'],0,'Sofia\'s 500 digits.')
];
CHAPTERS_DATA[12]={title:'Probability',topics:TOPICS12,kw:KEYWORDS12,cyp:CYP12,quiz:QUIZ12,cypNote:'The online course does not show marks for these questions.'};

/* =================== CHAPTER 13 CONTENT (Position and transformation) =================== */
const CV=(a,b)=>`<span style="display:inline-flex;align-items:center;gap:1px;vertical-align:middle;font-family:var(--mono)">(<span style="display:inline-grid;text-align:center;line-height:1.05;font-size:.9em"><span>${a}</span><span>${b}</span></span>)</span>`;
const KEYWORDS13=[
 {id:'k131',topic:'13.1',t:'bearing',d:'The direction of one object from another: an angle measured clockwise from north, from 0° to 360°, always written with three figures.'},
 {id:'k132',topic:'13.1',t:'scale',d:'How lengths on a drawing compare with real lengths. It can be written "1 cm represents 100 cm", "1 to 100" or "1 : 100".'},
 {id:'k133',topic:'13.2',t:'line segment',d:'Part of a line between two end points. You can find points one third, one quarter… of the way along it.'},
 {id:'k134',topic:'13.3',t:'congruent',d:'Identical in shape and size. After reflections, rotations and translations, the object and image are congruent.'},
 {id:'k135',topic:'13.3',t:'column vector',d:'Describes a translation: the top number is the move right (+) or left (−), the bottom number the move up (+) or down (−).'},
 {id:'k136',topic:'13.4',t:'ray lines',d:'Lines drawn through matching vertices of an object and its enlargement. They meet at the centre of enlargement.'},
 {id:'k137',topic:'13.4',t:'scale factor',d:'How many times longer each side of the enlargement is than the original side.'}
];
const TOPICS13=[
{id:'13.0',title:'Warm-up: Getting started',src:'Chapter 13 Introduction',
 goals:['remember how to use a map scale','find a midpoint','describe translations, reflections and rotations'],
 hook:{q:'A wallpaper pattern repeats the same three flowers by reflecting, rotating and translating them. Do the flowers change shape or size?',a:'No. Reflection, rotation and translation only change the position, so the object and image are congruent (identical in shape and size). An enlargement changes the size, so it is not congruent.'},
 big:'Reflection, rotation and translation give congruent shapes. Enlargement does not.',
 steps:[
 {t:'Map scales',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>Scale 1 : 200 000 means 1 cm on the map is 200 000 cm = 2 km in real life.</p><p>8 cm on the map → 8 × 2 = 16 km</p><p>60 km in real life → 60 ÷ 2 = 30 cm on the map</p></div>`,
  check:C('Scale 1 : 200 000. Two places are 5 cm apart on the map. Real distance?',['10 km','1 km','40 km'],0,'1 cm is 2 km, so 5 cm is 10 km.')},
 {t:'Midpoints',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>Midpoint of (3, 10) and (7, 6): add and halve each coordinate.</p><p>x: (3 + 7) ÷ 2 = 5 &nbsp; y: (10 + 6) ÷ 2 = 8 → <b>(5, 8)</b></p></div>`,
  check:C('Midpoint of (4, 8) and (12, 8)?',['(8, 8)','(16, 16)','(4, 0)'],0,'(4 + 12) ÷ 2 = 8 and (8 + 8) ÷ 2 = 8.')},
 {t:'Congruent or not?',refresh:true,body:`<p>With reflection, rotation and translation, only the <b>position</b> changes. The object and its image are <span class="kw">congruent</span>.</p><p>An enlargement changes the <b>size</b>, so the object and image are <b>not</b> congruent.</p><p>A translation from A to B of ${CV(MI+'5',MI+'6')} is reversed by ${CV(5,6)}.</p>`,
  check:C('Which transformation gives an image that is NOT congruent?',['Enlargement','Rotation','Reflection'],0,'Enlargement changes the size.')}
 ],
 mistakes:[['Thinking a rotated shape is a different size','Rotation only moves the shape. It stays congruent.']],
 bq:[
  Q('Getting started · Question 2','A map has a scale of 1 : 200 000.'+subs([['a','On the map two villages are 8 cm apart. Real distance in km?'],['b','Two towns are 60 km apart. Distance on the map in cm?']]),subs([['a','16 km'],['b','30 cm']])),
  Q('Getting started · Question 3','Work out the midpoint of the line segments joining'+subs([['a','(4, 8) and (12, 8)'],['b','(3, 10) and (7, 6)']]),subs([['a','(8, 8)'],['b','(5, 8)']])),
  Q('Getting started · Question 4','Shapes A and B are on a grid (see the diagram in the course). Write the column vector that translates'+subs([['a','A to B'],['b','B to A']]),subs([['a',CV(MI+'5',MI+'6')],['b',CV(5,6)]])),
  Q('Getting started · Question 6','Describe the rotation that takes triangle P to triangle Q (see the diagram in the course).','Rotation 90° clockwise, centre (−1, 0).')
 ],checklist:[]},

{id:'13.1',title:'Bearings and scale drawings',src:'Section 13.1',
 goals:['use bearings and scaling to interpret position on maps and plans'],
 hook:{q:'A ship sails 80 km on a bearing of 120°, then 100 km on a bearing of 030°. How could you find how far it is from the harbour?',a:'Make an accurate scale drawing, then measure. The book\'s answer is about 128 km on a bearing of about 249°.'},
 big:'A bearing is measured clockwise from north and has three figures. Use the scale to change real distances into lengths on the drawing.',
 steps:[
 {t:'What a bearing is',body:`<p>A <span class="kw">bearing</span> gives the direction of one object from another.</p><ul><li>Measure from <b>north</b>.</li><li>Turn <b>clockwise</b>.</li><li>Any value from 0° to 360°.</li><li>Always <b>three figures</b>: 50° is written 050°.</li></ul>`,
  vis:'bear13',check:C('How do you write a bearing of 45°?',['045°','45°','450°'],0,'Bearings always have three figures.')},
 {t:'Scale drawing of one journey',body:`<div class="ex"><span class="kicker">Worked example 13.1 a</span><p>Tia cycles on a bearing of 280° for 20 km. Scale: 1 cm represents 5 km.</p><p>Distance on the drawing: 20 ÷ 5 = <b>4 cm</b></p><p>Draw a north arrow, measure 280° clockwise from north, then draw a 4 cm line.</p></div>`,
  check:C('Firash walks 800 m on a bearing of 050°. Scale 1 cm represents 100 m. Length on the drawing?',['8 cm','80 cm','0.8 cm'],0,'800 ÷ 100 = 8 cm. Exercise 13.1, Question 1.')},
 {t:'Two-part journeys',body:`<div class="ex"><span class="kicker">Worked example 13.1 b</span><p>A ship sails 120 km on 085°, then 90 km on 135°. Scale: 1 cm represents 10 km.</p><p>First leg: 120 ÷ 10 = 12 cm on 085°.</p><p>Draw a <b>new north arrow</b> at the end of the first line.</p><p>Second leg: 90 ÷ 10 = 9 cm on 135°.</p></div><p class="note">Build a two-leg journey and see the way back.</p>`,
  vis:'trip13',check:C('Why do you draw a new north arrow at the end of the first leg?',['Each bearing is measured from north at the point where you are','To make the drawing look nicer','Because the scale changes'],0,'Every bearing is measured from north at the starting point of that leg.')},
 {t:'Scale written as a ratio',body:`<p>Tip from the book: 1 : 2 000 000 means 1 cm on the diagram represents 2 000 000 cm on the ground.</p><div class="ex"><p>2 000 000 cm ÷ 100 = 20 000 m</p><p>20 000 m ÷ 1000 = <b>20 km</b></p><p>So 1 cm represents 20 km, and 160 km is 160 ÷ 20 = 8 cm.</p></div>`,
  check:C('Scale 1 : 1 000 000. What does 1 cm represent?',['10 km','1 km','100 km'],0,'1 000 000 cm = 10 000 m = 10 km.')}
 ],
 mistakes:[['Measuring the angle anticlockwise or from east','Always start at north and turn clockwise.'],['Writing 50° as a bearing','Use three figures: 050°.'],['Using the first north arrow for the second leg','Draw a new north arrow at the start of each leg.']],
 bq:[
  Q('Exercise 13.1 · Question 2','Jahia walks on a bearing of 140° for 50 m. Rafiki walks on a bearing of 230° for 70 m. Scale 1 cm represents 10 m. How far apart are they at the end?','Measured from the scale drawing: in the range 85 m to 88 m.'),
  Q('Exercise 13.1 · Question 3','A yacht is 70 km west of a speedboat. The yacht sails on 082°; the speedboat on 285°. Could they meet?','Yes, they could: the two lines cross. You can\'t be sure they meet without knowing their speeds, but if they do it will be at that point.'),
  Q('Exercise 13.1 · Question 6','A ship sails 80 km on 120°, then 100 km on 030°. Make a scale drawing. How far, and on what bearing, must it sail to return?','Measured: 125 km to 130 km (accurate 128 km), bearing 246° to 252° (accurate 249°).'),
  Q('Exercise 13.1 · Question 7','Mark walks 12 km on 045°, then 16 km on 275°. Scale 1 cm represents 2 km. Distance and bearing back to his tent?','Measured: 12 km to 13 km (accurate 12.4 km), bearing 140° to 145° (accurate 143°).'),
  Q('Exercise 13.1 · Question 9','A lighthouse is 75 km east of a port. A ship is on a bearing of 315° from the lighthouse and 052° from the port. Scale 1 : 1 000 000. How far is the ship from the lighthouse and from the port?','Measured: 46 km to 47 km from the lighthouse; 53 km to 54 km from the port.'),
  Q('Exercise 13.1 · Question 10','Alicia sails a total of 20 km and earns $56 for each kilometre. How much does she raise?','20 × 56 = $1120')
 ],checklist:['I can use bearings and scaling to interpret position on maps and plans.']},

{id:'13.2',title:'Points on a line segment',src:'Section 13.2',
 goals:['use coordinates to find points on a line segment'],
 hook:{q:'You can find the midpoint of a line. How could you find the point one third of the way along it?',a:'Find how far the line goes across and up, take one third of each, and add them to the starting point.'},
 big:'Point a fraction of the way from A to B = A + fraction × (change in x, change in y).',
 steps:[
 {t:'Horizontal and simple lines',body:`<div class="ex"><span class="kicker">Worked example 13.2</span><p>L is at x = 0 and M is at x = 6 on the horizontal line y = 5.</p><p>One third of the way: 6 ÷ 3 = 2 → <b>(2, 5)</b></p><p>P (0, 0) to Q (8, 4), one quarter of the way: 8 ÷ 4 = 2 and 4 ÷ 4 = 1 → <b>(2, 1)</b></p></div>`,
  vis:'seg13',check:C('C (4, 0) and D (4, 8). One quarter of the way along CD?',['(4, 2)','(1, 2)','(4, 6)'],0,'8 ÷ 4 = 2 up from (4, 0). Exercise 13.2, Question 1e.')},
 {t:'When A is not at (0, 0)',body:`<p>Work out the <b>difference</b> in the coordinates, take the fraction of it, then <b>add it to the start point</b>.</p><div class="ex"><span class="kicker">Exercise 13.2, Question 9</span><p>F (3, 4) to G (9, 13), two thirds of the way.</p><p>x difference: 9 − 3 = 6 → ${F(2,3)} × 6 = 4</p><p>y difference: 13 − 4 = 9 → ${F(2,3)} × 9 = 6</p><p>H = (3 + 4, 4 + 6) = <b>(7, 10)</b></p></div>`,
  check:C('J (1, 5) and K (13, 13). Three quarters of the way along JK?',['(10, 11)','(9, 9)','(12, 14)'],0,`12 × ${F(3,4)} = 9, 8 × ${F(3,4)} = 6. (1 + 9, 5 + 6) = (10, 11). Question 10.`)},
 {t:'Briana\'s mistake',body:`<p>Briana found the fraction of the differences, (1, 2), but forgot to add it to A (3, 2). The point (1, 2) is not even on the line.</p><div class="ex"><p>Correct: C = (3 + 1, 2 + 2) = <b>(4, 4)</b></p></div><p>The book shows that Chesa's method (adding to the start point) works wherever S is; Tefo's method (a fraction of T's coordinates) only works when S is at (0, 0).</p>`,
  check:C('O (0, 0), D (3, 7) and D is one quarter of the way along OE. Where is E?',['(12, 28)','(0.75, 1.75)','(9, 21)'],0,'E = 4 × (3, 7). Question 6.')}
 ],
 mistakes:[['Forgetting to add the start point','Point = start + fraction of the change.'],['Taking the fraction of the end point\'s coordinates','That only works when the line starts at (0, 0).']],
 bq:[
  Q('Exercise 13.2 · Question 4','O (0, 0), M (16, 12), N (10, 15). Find the point'+subs([['a',`${F(1,4)} of the way along OM`],['b',`${F(3,4)} along OM`],['c',`${F(1,5)} along ON`],['d',`${F(4,5)} along ON`]]),subs([['a','(4, 3)'],['b','(12, 9)'],['c','(2, 3)'],['d','(8, 12)']])),
  Q('Exercise 13.2 · Question 5','Ω (0, 0), A (2, 3). Points A, B, C… are equally spaced along the line. Find B, C, J (10th letter), P (16th) and the nth letter.','B (4, 6), C (6, 9), J (20, 30), P (32, 48), nth (2n, 3n)'),
  Q('Exercise 13.2 · Question 7','O (0, 0), T (20, 25). P, Q, R and S are equally spaced along OT. Find R.','R (12, 15)'),
  Q('Exercise 13.2 · Question 11','Kite A (1, 1), B (2, 5), C (5, 5), D (5, 2). The diagonals cross at E. Find E and show it is the midpoint of BD.',`E (3${F(1,2)}, 3${F(1,2)}). Midpoint of BD = ((2 + 5) ÷ 2, (5 + 2) ÷ 2) = (3${F(1,2)}, 3${F(1,2)}).`),
  Q('Exercise 13.2 · Question 12','F (5, 1), L (17, 19). G, H, I, J, K, L are equally spaced along FL. Which point has equal x and y coordinates?','Each step is (2, 3): G (7, 4), H (9, 7), I (11, 10), J (13, 13). J.')
 ],checklist:['I can use coordinates to find points on a line segment.']},

{id:'13.3',title:'Transformations',src:'Section 13.3',
 goals:['transform shapes by a combination of reflections, translations and rotations','identify and describe a transformation','explain that after a combination of transformations the object and the image are congruent'],
 hook:{q:'If you reflect a shape and then rotate it, will you get the same result as rotating it and then reflecting it?',a:'Often not. The book shows that a different order often gives a different finishing position.'},
 big:'Describe a reflection with its mirror line, a translation with a column vector, and a rotation with its centre, angle and direction.',
 steps:[
 {t:'Describing a transformation',body:`<table class="dt"><tr><th>Transformation</th><th>You must give</th></tr><tr><td>Reflection</td><td>the equation of the mirror line</td></tr><tr><td>Translation</td><td>the <span class="kw">column vector</span></td></tr><tr><td>Rotation</td><td>the centre, the angle and the direction (clockwise or anticlockwise)</td></tr></table><p>For a 180° rotation you don't need a direction: both ways give the same image.</p>`,
  check:C('What must you give to describe a translation?',['A column vector','A mirror line','A centre of rotation'],0,'For example (2, −1).')},
 {t:'Combining transformations',body:`<div class="ex"><span class="kicker">Worked example 13.3</span><p>Reflect triangle A in the y-axis, then rotate the result 90° clockwise about (−1, 1). Label it E.</p><p>A and E are identical in shape and size: <b>congruent</b>.</p></div><p class="note">Apply two transformations in either order and compare.</p>`,
  vis:'trf13',check:C('Does the order of two transformations matter?',['Yes, a different order often gives a different position','No, never','Only for translations'],0,'Exercise 13.3, Question 4.')},
 {t:'Naming the transformation',body:`<div class="ex"><span class="kicker">Worked example 13.3 b</span><p>A to B: reflection in the line y = 1.</p><p>B to C: rotation 90° anticlockwise, centre (1, −3).</p><p>C to D: two squares left and three up: translation ${CV(MI+'2',3)}.</p></div><p>Sometimes more than one answer is correct. The book shows one pair of shapes that can be matched by a 180° rotation, a reflection or a translation.</p>`,
  check:C('A shape moves 6 left and 4 down. Which column vector?',[CV(MI+'6',MI+'4'),CV(6,4),CV(MI+'4',MI+'6')],0,'Top: across (left is negative). Bottom: up or down (down is negative).')},
 {t:'What stays the same',body:`<p>After any single or combined reflection, rotation or translation:</p><ul><li>corresponding lengths are <b>equal</b></li><li>corresponding angles are <b>equal</b></li><li>the object and image are <b>congruent</b>.</li></ul>`,
  check:C('After a reflection and then a translation, the object and image are…',['congruent','enlargements','similar but bigger'],0,'Exercise 13.3, Question 11e.')}
 ],
 mistakes:[['Leaving out the direction of a 90° rotation','Give the centre, the angle and the direction.'],['Writing the column vector the wrong way up','Top = across, bottom = up or down.'],['Thinking the order of transformations never matters','It often changes the final position.']],
 bq:[
  Q('Exercise 13.3 · Question 6','Describe the translations (see the diagram in the course): L to M, M to N, N to P, P to Q, Q to M, P to M.',`${CV(2,MI+'1')}, ${CV(5,1)}, ${CV(MI+'6',MI+'4')}, ${CV(5,MI+'1')}, ${CV(MI+'4',4)}, ${CV(1,3)}`),
  Q('Exercise 13.3 · Question 7','Describe the rotations (see the diagram in the course): S to R, R to T, R to U, V to T, V to W.','90° clockwise, centre (3, 3); 90° anticlockwise, centre (3, 0); 180°, centre (3, 0); 90° clockwise, centre (−1, 0); 90° anticlockwise, centre (−1, −1)'),
  Q('Exercise 13.3 · Question 9','G has vertices (1, 3), (3, 3), (1, 4) and H has (−1, 1), (−3, 1), (−1, 2). Write two different combined transformations that take G to H. How many more are there?',`For example: reflection in x = 3, then translation ${CV(MI+'6',MI+'2')}; or translation ${CV(MI+'8',MI+'2')}, then reflection in x = −4. There are infinitely many: you can reflect in any line x = a number, then translate.`),
  Q('Exercise 13.3 · Question 10','Reflect shape A in x = 5 (image B), then rotate B 180° about (5, 5) (image C). Which single transformation takes A to C?','Reflection in the line y = 5.')
 ],checklist:['I can transform shapes by a combination of reflections, translations and rotations.','I can identify and describe a transformation.','I can explain that the object and image are congruent after a combination of transformations.']},

{id:'13.4',title:'Enlarging shapes',src:'Section 13.4',
 goals:['enlarge shapes using a positive whole number scale factor from a centre of enlargement','identify and describe enlargements','describe changes in perimeter and area of squares and rectangles when the side lengths are enlarged'],
 hook:{q:'A square is enlarged by scale factor 2. Its sides double. Does its area double too?',a:'No. The book shows the area is multiplied by 2² = 4.'},
 big:'To describe an enlargement give the scale factor and the centre. Perimeters multiply by the scale factor; areas multiply by the scale factor squared.',
 steps:[
 {t:'Enlarging from a centre',body:`<p>When you enlarge a shape, all side lengths increase in the same proportion and all angles stay the same.</p><div class="ex"><span class="kicker">Worked example 13.4 a</span><p>A vertex is 1 square left and 1 square down from the centre. With scale factor 2 the new vertex is 2 squares left and 2 squares down from the centre.</p></div><p class="note">Move the scale factor and centre. The centre can be inside the shape.</p>`,
  vis:'enl13',check:C('A vertex is 2 right and 1 up from the centre. Scale factor 3. Where is the new vertex?',['6 right and 3 up from the centre','5 right and 4 up','2 right and 1 up'],0,'Multiply both distances by 3.')},
 {t:'Finding the centre',body:`<div class="ex"><span class="kicker">Worked example 13.4 b</span><p>Matching sides: 2 squares in A, 4 squares in B. 4 ÷ 2 = 2, so the <b>scale factor is 2</b>.</p><p>Draw <span class="kw">ray lines</span> through matching vertices. They meet at the <b>centre</b>, (4, 3).</p></div>`,
  check:C('Rectangle X (1, −2), (1, −3), (3, −3), (3, −2) becomes Y (−5, 4), (−5, 1), (1, 1), (1, 4). Scale factor?',['3','2','6'],0,'X is 2 by 1; Y is 6 by 3. Exercise 13.4, Question 10 (centre (4, −5)).')},
 {t:'Perimeter and area',body:`<table class="dt"><tr><th>Squares</th><th>Scale factor</th><th>Lengths</th><th>Perimeters</th><th>Areas</th></tr><tr><td>A : B</td><td>2</td><td>1 : 2</td><td>1 : 2</td><td>1 : 4</td></tr><tr><td>A : C</td><td>3</td><td>1 : 3</td><td>1 : 3</td><td>1 : 9</td></tr><tr><td>A : D</td><td>4</td><td>1 : 4</td><td>1 : 4</td><td>1 : 16</td></tr></table><p>Ratio of perimeters = ratio of lengths. Ratio of areas = ratio of lengths <b>squared</b>. The book says this works for any scale factor and any shape.</p><div class="ex"><span class="kicker">Exercise 13.4, Question 6</span><p>Rectangle R: perimeter 14 cm, area 10 cm². Scale factor 3.</p><p>Perimeter: 14 × 3 = 42 cm. Area: 10 × 3² = 90 cm².</p></div>`,
  vis:'pa13',check:C('A triangle has perimeter 12 cm and area 6 cm². Scale factor 5. New area?',['150 cm²','30 cm²','60 cm²'],0,'6 × 5² = 150 cm². Question 7.')}
 ],
 mistakes:[['Using the centre as one of the vertices','Measure each vertex\'s distance from the centre and multiply it.'],['Multiplying the area by the scale factor','Multiply the area by the scale factor squared.']],
 bq:[
  Q('Exercise 13.4 · Question 3','Tasha enlarged a triangle (see the diagram in the course). Explain her mistake.','She used the centre of enlargement as one of the vertices instead of enlarging each vertex from the centre.'),
  Q('Exercise 13.4 · Question 4','Square A (see the course diagram). Enlarge it by scale factor 2, centre (7, 5); scale factor 3, centre (5, 6); scale factor 4, centre (5, 5).','B: (1, 7), (5, 7), (5, 3), (1, 3). C: (2, 6), (8, 6), (8, 0), (2, 0). D: (1, 9), (9, 9), (9, 1), (1, 1).'),
  Q('Exercise 13.4 · Question 5','Perimeters and areas of squares A, B, C and D from Question 4.','Perimeters 8, 16, 24, 32 cm; areas 4, 16, 36, 64 cm².'),
  Q('Exercise 13.4 · Question 9','Describe the enlargements from triangle A to B and from A to C (see the course diagram).','B: scale factor 2, centre (−5, 2). C: scale factor 4, centre (−6, −2).'),
  Q('Exercise 13.4 · Question 12','K (4, 7), (7, 7), (7, 4), (5, 5) is enlarged to L (0, 11), (9, 11), (9, 2), (3, 5). Describe the enlargement.','Scale factor 3, centre (6, 5).')
 ],checklist:['I can enlarge shapes using a whole number scale factor from a centre of enlargement.','I can identify and describe enlargements.','I can describe how the perimeter and area of squares and rectangles change when they are enlarged.']}
];
const CYP13=[
 {p:'1',q:'A ship sails 90 km on a bearing of 140°, then 120 km on 050°. Scale 1 cm represents 10 km.'+subs([['a','Make a scale drawing.'],['b','How far must it sail to return to the harbour?'],['c','On what bearing?']]),a:subs([['a','Lines of 9 cm on 140° and 12 cm on 050°.'],['b','148 km to 152 km (accurate 150 km).'],['c','264° to 270° (accurate 267°).']])},
 {p:'2',q:'O (0, 0), M (20, 12), N (9, 15). Find the point'+subs([['a',`${F(1,4)} of the way along OM`],['b',`${F(2,3)} of the way along ON`]]),a:subs([['a','(5, 3)'],['b','(6, 10)']])},
 {p:'3',q:`J (2, 7), K (12, 22). L is ${F(1,5)} of the way along JK. Find L.`,a:'L (4, 10)'},
 {p:'4',q:'Triangle A (see the course diagram).'+subs([['a',`Translation ${CV(2,MI+'2')} then reflection in y = 3 (image B). Rotation 90° clockwise, centre (3, 3), then translation ${CV(MI+'1',MI+'1')} (image C).`],['b','Describe the single transformation B to A and C to A.']]),a:subs([['a','B: (3, 3), (5, 3), (4, 4). C: (3, 3), (4, 2), (4, 4).'],['b','B to A: rotation 180°, centre (3, 4). C to A: rotation 90° anticlockwise, centre (2, 3).']])},
 {p:'6',q:'Trapezium T (7, 3), (12, 3), (10, 5), (8, 5) is enlarged to U (1, 1), (4, 7), (10, 7), (16, 1). Complete: scale factor □, centre (□, □).',a:'Scale factor 3, centre (10, 4).'},
 {p:'7',q:'Shape V has perimeter 18 cm and area 20 cm². It is enlarged by scale factor 3. Perimeter and area of the new shape?',a:'54 cm and 180 cm²'}
];
const QUIZ13=[
 C('Bearings are measured from',['north, clockwise','east, anticlockwise','north, anticlockwise'],0,'Always from north, clockwise.'),
 C('Write 75° as a bearing',['075°','75°','750°'],0,'Three figures.'),
 C('1 cm represents 5 km. 20 km on the drawing is',['4 cm','100 cm','25 cm'],0,'20 ÷ 5.'),
 C('1 : 200 000 means 1 cm represents',['2 km','20 km','200 m'],0,'200 000 cm = 2 km.'),
 C('Midpoint of (3, 10) and (7, 6)',['(5, 8)','(10, 16)','(4, 4)'],0,'Add and halve.'),
 C(`(0, 0) to (8, 4): ${F(1,4)} of the way`,['(2, 1)','(4, 2)','(6, 3)'],0,'8 ÷ 4 and 4 ÷ 4.'),
 C(`F (3, 4) to G (9, 13): ${F(2,3)} of the way`,['(7, 10)','(6, 9)','(4, 6)'],0,'Add (4, 6) to F.'),
 C('A rotation needs',['centre, angle, direction','mirror line','column vector'],0,'Three things.'),
 C('180° rotation needs a direction?',['No','Yes'],0,'Both ways give the same image.'),
 C('Reflection, rotation and translation give',['congruent shapes','bigger shapes'],0,'Only position changes.'),
 C('Enlargement scale factor 2: perimeter',['× 2','× 4'],0,'Same as lengths.'),
 C('Enlargement scale factor 3: area',['× 9','× 3','× 6'],0,'3² = 9.'),
 C('Ray lines meet at',['the centre of enlargement','the mirror line'],0,'Through matching vertices.')
];
CHAPTERS_DATA[13]={title:'Position and transformation',topics:TOPICS13,kw:KEYWORDS13,cyp:CYP13,quiz:QUIZ13,cypNote:'The online course does not show marks for these questions. Question 5 is a drawing on squared paper, so it is not included here.'};

/* =================== CHAPTER 14 CONTENT (Volume, surface area and symmetry) =================== */
const KEYWORDS14=[
 {id:'k141',topic:'14.1',t:'prism',d:'A 3D shape with the same cross-section all along its length. Volume = area of cross-section × length.'},
 {id:'k142',topic:'14.1',t:'cylinder',d:'A prism whose cross-section is a circle. Volume = πr²h.'},
 {id:'k143',topic:'14.2',t:'surface area',d:'The total area of all the faces of a 3D shape. Use a net to find it.'},
 {id:'k144',topic:'14.3',t:'plane of symmetry',d:'A flat surface that divides a 3D shape into two congruent halves, each a mirror image of the other.'},
 {id:'k145',topic:'14.3',t:'isometric paper',d:'Paper with a grid of dots or triangles, used to draw 3D shapes.'}
];
const TOPICS14=[
{id:'14.0',title:'Warm-up: Getting started',src:'Chapter 14 Introduction',
 goals:['find the circumference and area of a circle','find the volume and surface area of a cuboid','count lines of symmetry'],
 hook:{q:'Why might a sweet company pay attention to the shape of its boxes?',a:'The book says manufacturers think about how much card or tin a container needs, how much it holds, and which shape and size is most cost-effective, while keeping it attractive.'},
 big:'Circumference = πd, area of a circle = πr². Volume measures space inside; surface area measures the outside.',
 steps:[
 {t:'Circle facts',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>A circle has radius 4 cm. Circumference = π × d = π × 8 = <b>25.13 cm</b> (2 d.p.)</p><p>Area of a circle = π × r²</p></div>`,
  check:C('A circle has radius 4 cm. What is its diameter?',['8 cm','2 cm','16 cm'],0,'Diameter = 2 × radius.')},
 {t:'Volume and surface area of a cuboid',refresh:true,body:`<p><b>Volume</b> = length × width × height (cm³).</p><p><b>Surface area</b> = the total area of all six faces (cm²).</p><p>The book's warm-up cuboid has volume 120 cm³ and surface area 158 cm² (dimensions in the course diagram).</p>`,
  check:C('Which unit is used for volume?',['cm³','cm²','cm'],0,'Volume is three-dimensional.')},
 {t:'Lines of symmetry',refresh:true,body:`<p>A line of symmetry splits a 2D shape into two mirror-image halves. In this chapter you will find the 3D version: a <b>plane</b> of symmetry.</p>`,
  check:C('How many lines of symmetry does a regular hexagon have?',['6','3','12'],0,'The book\'s warm-up answer for the hexagon is 6.')}
 ],
 mistakes:[['Using the radius instead of the diameter for circumference','Circumference = π × diameter (or 2πr).']],
 bq:[
  Q('Getting started · Question 1','Work out the circumference of a circle with radius 4 cm. Use the π button. Give your answer to 2 d.p.','25.13 cm'),
  Q('Getting started · Questions 3 and 4','A cuboid and a triangular prism (see the diagrams in the course). Work out their volumes and surface areas.','Cuboid: volume 120 cm³, surface area 158 cm². Prism: volume 480 cm³, surface area 528 cm².')
 ],checklist:[]},

{id:'14.1',title:'Calculating the volume of prisms',src:'Section 14.1',
 goals:['derive and use the formulae for the volume of prisms and cylinders'],
 hook:{q:'Is a cylinder a prism?',a:'Yes. Its cross-section is a circle, the same all along its length (Exercise 14.1, Question 4).'},
 big:'Volume of a prism = area of cross-section × length. For a cylinder, V = πr²h.',
 steps:[
 {t:'The volume formula',body:`<p>A <span class="kw">prism</span> has the same cross-section along its whole length.</p><div class="ex"><span class="kicker">Worked example 14.1 a</span><p>Area of cross-section 12 cm², length 5 cm.</p><p>V = 12 × 5 = <b>60 cm³</b></p></div><p class="note">Change the shape and the sizes.</p>`,
  vis:'prism14',check:C('Area of cross-section 12 cm², length 10 cm. Volume?',['120 cm³','22 cm³','1200 cm³'],0,'12 × 10. Exercise 14.1, Question 2a.')},
 {t:'Working backwards',body:`<div class="ex"><span class="kicker">Worked example 14.1 b</span><p>V = 135 cm³ and the cross-section is 15 cm².</p><p>135 = 15 × length → length = 135 ÷ 15 = <b>9 cm</b></p></div>`,
  check:C('A prism has volume 204 cm³ and cross-section 24 cm². Length?',['8.5 cm','4896 cm','180 cm'],0,'204 ÷ 24 = 8.5. Question 2b.')},
 {t:'Choose the right cross-section',body:`<p>Yusaf used a side rectangle instead of the trapezium end. The cross-section is the face that is the <b>same all along</b> the prism.</p><div class="ex"><span class="kicker">Exercise 14.1, Question 3</span><p>Trapezium: ${F(1,2)} × (8 + 14) × 4 = 44 cm²</p><p>Volume = 44 × 20 = <b>880 cm³</b></p></div>`,
  check:C('The cross-section of a prism is…',['the face that is the same all along its length','any face','the largest face'],0,'That is what makes it a prism.')},
 {t:'Cylinders',body:`<p>A <span class="kw">cylinder</span> is a prism with a circular cross-section.</p><div class="ex"><p>V = area of circle × height = <b>πr²h</b></p></div><p>Use the same units: Sara mixed 5 mm and 2 cm. The answer is 1570 mm³ or 1.57 cm³ (3 s.f.).</p>`,
  check:C('A cylinder has radius 2.5 m and height 4.2 m. Volume (2 d.p.)?',['82.47 m³','32.99 m³','19.63 m³'],0,'π × 2.5² = 19.63; × 4.2 = 82.47. Question 7a.')}
 ],
 mistakes:[['Using a face that is not the cross-section','The cross-section is the same along the whole length.'],['Mixing mm and cm','Change to the same unit first.']],
 bq:[
  Q('Exercise 14.1 · Question 2','Complete: a cross-section 12 cm², length 10 cm, volume ?; b 24 cm², ? cm, 204 cm³; c ? m², 6.2 m, 114.7 m³.','a 120 cm³; b 8.5 cm; c 18.5 m²'),
  Q('Exercise 14.1 · Question 4','Is a cylinder a prism? Write a formula for its volume using r and h.','Yes, its cross-section is a circle. V = πr²h.'),
  Q('Exercise 14.1 · Question 7','Cylinders (2 d.p.): b radius 6 cm, volume 507 cm³: area of circle and height? c area of circle 20 m², height 2.5 m: radius and volume? d height 16 mm, volume 1044 mm³: area and radius?','b 113.10 cm², 4.48 cm; c 2.52 m, 50 m³; d 65.25 mm², 4.56 mm'),
  Q('Exercise 14.1 · Questions 6 and 8','Volumes of cylinders and missing lengths of prisms (see the diagrams in the course).','Question 6: 942.5 cm³, 353.4 cm³, 17 592.9 mm³. Question 8: 5.5 cm, 4.2 cm, 2.1 cm.')
 ],checklist:['I can derive and use the formulae for the volume of prisms and cylinders.']},

{id:'14.2',title:'Calculating the surface area of triangular prisms, pyramids and cylinders',src:'Section 14.2',
 goals:['calculate the surface area of triangular prisms, pyramids and cylinders'],
 hook:{q:'If you unroll the label of a tin, what shape is it?',a:'A rectangle. Its length is the circumference of the circle and its height is the height of the tin.'},
 big:'Surface area = total area of the net. A cylinder\'s net is two circles and a rectangle whose length is the circumference.',
 steps:[
 {t:'Net of a cylinder',body:`<div class="ex"><span class="kicker">Worked example 14.2</span><p>Radius 3 cm, height 8 cm.</p><p>Circle: π × 3² = 28.27 cm²</p><p>Circumference: π × 6 = 18.85 cm</p><p>Rectangle: 18.85 × 8 = 150.80 cm²</p><p>Total: 2 × 28.27 + 150.80 = <b>207.3 cm²</b></p></div><p class="note">Change the radius and height and watch the net.</p>`,
  vis:'cyl14',check:C('The rectangle in a cylinder\'s net is how long?',['the circumference of the circle','the radius','the height'],0,'It wraps once around the circle.')},
 {t:'A formula for cylinders',body:`<p>SA = πr² + πr² + 2πrh = <b>2πr(r + h)</b></p><p>The book shows a pattern: when h = 2r, SA = 6πr²; h = 3r gives 8πr²; h = 4r gives 10πr²; h = 5r gives 12πr².</p><p>So when h = 19r: (19 + 1) × 2 = 40, SA = 40πr².</p>`,
  check:C('Radius 3 cm and height 9 cm (three times the radius). Surface area (3 s.f.)?',['226 cm²','170 cm²','113 cm²'],0,'8πr² = 8 × π × 9 = 226. Question 5.')},
 {t:'Pyramids and triangular prisms',body:`<div class="ex"><span class="kicker">Exercise 14.2, Question 3</span><p>Square-based pyramid: base 6 cm, each triangle has height 8 cm.</p><p>4 × (${F(1,2)} × 6 × 8) + 6 × 6 = 96 + 36 = <b>132 cm²</b></p><p>Cylinder r 2 cm, h 8 cm: π × 2² × 2 + π × 4 × 8 = 125.66 cm². The pyramid is greater.</p></div><p>For a right-angled triangular prism, the hypotenuse is often missing: find it with Pythagoras' theorem.</p>`,
  check:C('A triangular prism is missing the hypotenuse of its cross-section. How do you find it?',["Pythagoras' theorem",'πr²','Divide by 2'],0,'Exercise 14.2, Question 6.')}
 ],
 mistakes:[['Forgetting one of the two circular ends','A closed cylinder has two circles.'],['Using the diameter as the rectangle\'s length','The rectangle\'s length is the circumference, πd.']],
 bq:[
  Q('Exercise 14.2 · Question 1','Surface area of a cylinder, radius 5 cm, height 12 cm (3 s.f.).','Circle 78.54 cm²; circumference 31.42 cm; rectangle 377.04 cm²; total 2 × 78.54 + 377.04 = 534 cm².'),
  Q('Exercise 14.2 · Question 4','Write a formula for the surface area of a cylinder and show it simplifies to 2πr(r + h). Simplify for h = 2r, 3r, 4r, 5r and 19r.','πr² + πr² + 2πrh = 2πr(r + h). 6πr², 8πr², 10πr², 12πr², 40πr².'),
  Q('Exercise 14.2 · Question 9','A tin label measures 23.6 cm by 10 cm. Labels are cut from paper 35 cm by 120 cm. Maximum number of labels?','120 ÷ 23.6 = 5 whole lengths, 35 ÷ 10 = 3, so 5 × 3 = 15 labels (the other way gives only 12).'),
  Q('Exercise 14.2 · Questions 2, 6, 7 and 8','Surface areas from the diagrams in the course.','Question 2: 477.5 cm², 322.0 cm², 4272.6 mm². Question 6: 408 cm². Question 7: 660 cm², 1188 mm², 23.3 m². Question 8: 754 cm².')
 ],checklist:['I can calculate the surface area of triangular prisms, pyramids and cylinders.']},

{id:'14.3',title:'Symmetry in three-dimensional shapes',src:'Section 14.3',
 goals:['identify reflective symmetry in 3D shapes'],
 hook:{q:'A chair can be symmetrical. Where would you put a mirror to see the other half?',a:'On a plane down the middle. In 3D, a plane of symmetry divides the solid into two congruent parts.'},
 big:'A plane of symmetry divides a 3D shape into two congruent halves that are mirror images.',
 steps:[
 {t:'Planes of symmetry',body:`<p>Instead of a line of symmetry, a 3D shape has a <span class="kw">plane of symmetry</span>. It divides the solid into two <b>congruent</b> parts, like a mirror.</p><div class="ex"><span class="kicker">Worked example 14.3</span><p>A cuboid has <b>three</b> planes of symmetry: two vertical and one horizontal.</p></div><p>3D shapes are often drawn on <span class="kw">isometric paper</span>.</p>`,
  vis:'cub14',check:C('How many planes of symmetry does a cube have?',['9','3','6'],0,'Exercise 14.3, Question 4c.')},
 {t:'Prisms of regular polygons',body:`<table class="dt"><tr><th>Polygon</th><th>Lines of symmetry</th><th>Prism</th><th>Planes of symmetry</th></tr><tr><td>Triangle</td><td>3</td><td>Triangular</td><td>4</td></tr><tr><td>Square</td><td>4</td><td>Square</td><td>5</td></tr><tr><td>Pentagon</td><td>5</td><td>Pentagonal</td><td>6</td></tr><tr><td>Hexagon</td><td>6</td><td>Hexagonal</td><td>7</td></tr><tr><td>Octagon</td><td>8</td><td>Octagonal</td><td>9</td></tr></table><p>Planes = lines + 1. Each line of symmetry of the end makes a plane along the length, and one extra plane cuts the prism halfway along.</p>`,
  vis:'poly14',check:C('How many planes of symmetry does a regular decagonal prism have?',['11','10','20'],0,'10 + 1. Question 6c.')},
 {t:'Cylinders',body:`<p>A circle has an infinite number of lines of symmetry, so a cylinder has an <b>infinite</b> number of planes of symmetry through its circular ends, plus one horizontal plane halfway up.</p>`,
  check:C('How many planes of symmetry does a cylinder have?',['Infinitely many','2','1'],0,'Question 7d.')}
 ],
 mistakes:[['Counting lines on one face instead of planes through the solid','A plane cuts the whole solid into two mirror halves.']],
 bq:[
  Q('Exercise 14.3 · Question 4','Draw a cube with a plane of symmetry through four edges but no vertices, and one through four vertices. How many planes of symmetry does a cube have?','Nine planes of symmetry.'),
  Q('Exercise 14.3 · Question 6','Complete the table of lines of symmetry and planes of symmetry for regular polygon prisms. What is the connection? Decagonal and dodecagonal prisms?','Triangle 3 → 4, square 4 → 5, pentagon 5 → 6, hexagon 6 → 7, octagon 8 → 9. Planes = lines + 1. Decagonal 11, dodecagonal 13.'),
  Q('Exercise 14.3 · Question 7','How many planes of symmetry does a cylinder have? Explain.','Infinitely many: like the lines of symmetry of a circle, plus one horizontal plane halfway up.')
 ],checklist:['I can identify reflective symmetry in 3D shapes.']}
];
const CYP14=[
 {p:'1',q:'Work out the volume of the prism (see the diagram in the course).',a:'120 cm³'},
 {p:'2',q:'A prism has a volume of 112 m³ and a length of 8 m. Area of the cross-section?',a:'112 ÷ 8 = 14 m²'},
 {p:'3',q:'A cylinder has height 9 cm and radius 4 cm. Volume to 3 s.f.?',a:'π × 4² × 9 = 452 cm³'},
 {p:'4',q:'A square-based pyramid and a cylinder (see the diagram in the course). Which has the greater surface area?',a:'The pyramid: 340 cm² > 320.44 cm².'},
 {p:'5',q:'Describe the planes of symmetry of the 3D shape (see the diagram in the course).',a:'Two vertical, one horizontal and two diagonal planes of symmetry.'}
];
const QUIZ14=[
 C('Volume of a prism =',['area of cross-section × length','perimeter × length'],0,'Formula.'),
 C('Cross-section 15 cm², volume 135 cm³. Length?',['9 cm','150 cm'],0,'135 ÷ 15.'),
 C('Volume of a cylinder',['πr²h','2πrh'],0,'Circle area × height.'),
 C('Is a cylinder a prism?',['Yes','No'],0,'Its cross-section is a circle.'),
 C('A cylinder net has',['two circles and a rectangle','one circle and a triangle'],0,'Unroll the curved surface.'),
 C('SA of a cylinder',['2πr(r + h)','πr²h'],0,'Simplified formula.'),
 C('h = 2r gives SA =',['6πr²','4πr²'],0,'2πr × 3r.'),
 C('Missing hypotenuse? Use',["Pythagoras' theorem",'the mean'],0,'Right-angled triangle.'),
 C('A cuboid has how many planes of symmetry?',['3','6','9'],0,'Worked example 14.3.'),
 C('Hexagonal prism planes of symmetry',['7','6','12'],0,'6 + 1.'),
 C('A plane of symmetry gives two halves that are',['congruent','different sizes'],0,'Mirror images.')
];
CHAPTERS_DATA[14]={title:'Volume, surface area and symmetry',topics:TOPICS14,kw:KEYWORDS14,cyp:CYP14,quiz:QUIZ14,cypNote:'The online course does not show marks for these questions. Questions 1, 4 and 5 use diagrams in the course.'};

/* =================== CHAPTER 15 CONTENT (Interpreting and discussing results) =================== */
const KEYWORDS15=[
 {id:'k151',topic:'15.1',t:'frequency polygon',d:'A graph made by plotting each frequency against the midpoint of its class and joining the points with straight lines.'},
 {id:'k152',topic:'15.1',t:'midpoint',d:'The middle value of a class interval, e.g. 65 for 60 ⩽ m < 70.'},
 {id:'k153',topic:'15.2',t:'scatter graph',d:'A graph of points that compares two sets of data.'},
 {id:'k154',topic:'15.2',t:'correlation',d:'A relationship between two sets of data: positive, negative or none; strong or weak.'},
 {id:'k155',topic:'15.2',t:'line of best fit',d:'A straight line through the middle of the points on a scatter graph, used to estimate values.'},
 {id:'k156',topic:'15.3',t:'back-to-back stem-and-leaf diagram',d:'Two sets of data sharing one stem: one set\'s leaves go to the right, the other set\'s to the left.'}
];
const TOPICS15=[
{id:'15.0',title:'Warm-up: Getting started',src:'Chapter 15 Introduction',
 goals:['group data in a frequency table','use a stem-and-leaf diagram','compare data with mean, median, mode and range'],
 hook:{q:'One year FC Barcelona won 28 games, Real Madrid 18 and Sevilla 14. Some students drew charts of the results. Why might one chart be better than another?',a:'The book says a chart is only useful if it shows the data effectively. In this chapter you choose and draw charts that do.'},
 big:'Averages (mean, median, mode) tell you which set is better on average. The range tells you which set is more consistent.',
 steps:[
 {t:'Grouping data',refresh:true,body:`<div class="ex"><span class="kicker">From the book's warm-up</span><p>Ages of 20 sailing club members, grouped:</p><table class="dt"><tr><th>Age, a</th><th>10 &lt; a ⩽ 15</th><th>15 &lt; a ⩽ 20</th><th>20 &lt; a ⩽ 25</th><th>25 &lt; a ⩽ 30</th></tr><tr><td>Frequency</td><td>3</td><td>6</td><td>7</td><td>4</td></tr></table></div>`,
  check:C('How many members are more than 20 years old?',['11','7','13'],0,'7 + 4 = 11.')},
 {t:'Comparing two groups',refresh:true,body:`<table class="dt"><tr><th></th><th>Mean</th><th>Median</th><th>Mode</th><th>Range</th></tr><tr><td>History</td><td>12.9</td><td>13</td><td>16</td><td>7</td></tr><tr><td>Chemistry</td><td>14</td><td>16</td><td>18</td><td>15</td></tr></table><p>Chemistry is better <b>on average</b> (its mean, median and mode are all greater). History is more <b>consistent</b> (its range is lower).</p>`,
  check:C('Which tells you how consistent a set of marks is?',['The range','The mode','The mean'],0,'A lower range means more consistent.')}
 ],
 mistakes:[['Saying the set with the bigger range is better','A bigger range means less consistent, not better.']],
 bq:[
  Q('Getting started · Question 2','Class 9P scores out of 40: 18, 12, 40, 22, 17, 39, 16, 27, 28, 30, 39, 26, 36, 40, 14, 23, 8, 24, 38, 31, 19, 39, 24, 3, 9.'+subs([['a','What percentage scored more than 30?'],['b','What fraction scored less than 15?'],['c','Below 60% is a fail. How many did not fail?']]),subs([['a','32%'],['b',F(1,5)],['c','14']])),
  Q('Getting started · Question 3','History: 12, 16, 14, 9, 10, 16, 12, 15, 16, 9. Chemistry: 15, 20, 8, 18, 5, 18, 11, 17. Find the mean, median, mode and range of each.','History 12.9, 13, 16, 7. Chemistry 14, 16, 18, 15.')
 ],checklist:[]},

{id:'15.1',title:'Frequency polygons',src:'Section 15.1',
 goals:['draw and interpret frequency polygons for discrete and continuous data'],
 hook:{q:'How could you show the pattern in grouped data with a single line?',a:'Plot each frequency at the midpoint of its class and join the points: a frequency polygon.'},
 big:'Plot frequency against the midpoint of each class, then join the points with straight lines.',
 steps:[
 {t:'Midpoints',body:`<p>The <span class="kw">midpoint</span> of a class is halfway between its ends: for 60 ⩽ m &lt; 70 it is (60 + 70) ÷ 2 = 65.</p><div class="ex"><span class="kicker">Worked example 15.1</span><table class="dt"><tr><th>Mass (kg)</th><th>Frequency</th><th>Midpoint</th></tr><tr><td>60 ⩽ m &lt; 70</td><td>4</td><td>65</td></tr><tr><td>70 ⩽ m &lt; 80</td><td>5</td><td>75</td></tr><tr><td>80 ⩽ m &lt; 90</td><td>9</td><td>85</td></tr><tr><td>90 ⩽ m &lt; 100</td><td>2</td><td>95</td></tr></table></div>`,
  check:C('Midpoint of 150 ⩽ h < 160?',['155','150','160'],0,'(150 + 160) ÷ 2.')},
 {t:'Drawing and comparing',body:`<p>Plot each frequency against its midpoint and join the points with straight lines to make a <span class="kw">frequency polygon</span>.</p><p>Two polygons on one grid make it easy to compare, as long as the groups are the same size. Liza surveyed 40 boys and 50 girls, so the book says that comparison is not fair.</p><p class="note">Switch between the book's data sets.</p>`,
  vis:'fpoly15',check:C('Oaklands: 25 people waited under 10 minutes; Birchfields: 8. What does this show?',['Over three times as many waited under 10 minutes at Oaklands','Birchfields is quicker','Nothing'],0,'Exercise 15.1, Question 5.')},
 {t:'Grouping changes the information',body:`<p>With the 40 sea turtles, six groups show more detail than three groups. Arun cannot split the groups into smaller ones (190–200, 200–210…) because he no longer has the original values.</p>`,
  check:C('Class 9T: 4, 12 and 8 students in three mass groups. What fraction weigh less than 60 kg?',[F(2,3),F(1,2),F(1,3)],0,'16 out of 24. Question 2d.')}
 ],
 mistakes:[['Plotting at the start of each class','Plot at the midpoint.'],['Comparing groups of different sizes directly','Make sure the totals are the same before comparing.']],
 bq:[
  Q('Exercise 15.1 · Question 2','Masses of class 9T: 40–50 kg: 4; 50–60: 12; 60–70: 8.'+subs([['a','Midpoints?'],['b','How many students?'],['c','Arun says the heaviest student is 70 kg. Is he correct?']]),subs([['a','45, 55, 65'],['b','24'],['c','No. You only know the heaviest mass is in the 60–70 kg group, not its exact value.']])),
  Q('Exercise 15.1 · Question 7','Greenhouse plants: 0–10 cm: 2; 10–20: 4; 20–30: 8; 30–40: 6. Compare with the outdoor plants (see the course diagram).','Points (5, 2), (15, 4), (25, 8), (35, 6). The greenhouse plants grew taller: 14 were over 20 cm, compared with 6 outdoors.'),
  Q('Exercise 15.1 · Question 9','40 sea turtles: 5, 8, 11, 7, 5, 4 in groups of 20 cm from 190 cm. Regroup into 190–230, 230–270, 270–310.','13, 18, 9. The first polygon gives better information because it has more groups.')
 ],checklist:['I can draw and interpret frequency polygons for discrete and continuous data.']},

{id:'15.2',title:'Scatter graphs',src:'Section 15.2',
 goals:['draw and interpret scatter graphs'],
 hook:{q:'Do students who spend more time on homework watch less TV?',a:'Hassan\'s survey in Exercise 15.2 shows strong negative correlation: more homework, less TV.'},
 big:'Positive: both go up. Negative: one up, one down. None: no relationship. Points close to the line of best fit mean strong correlation.',
 steps:[
 {t:'Types of correlation',body:`<ul><li><b>Positive</b>: as one value increases, the other increases (a car's age and the distance it has travelled).</li><li><b>Negative</b>: as one increases, the other decreases (a car's age and its value).</li><li><b>No correlation</b>: no relationship (adults' heights and ages).</li></ul><p class="note">Pick a data set from the book.</p>`,
  vis:'scat15',check:C('As a car gets older, its value falls. This is',['negative correlation','positive correlation','no correlation'],0,'One goes up, the other goes down.')},
 {t:'Line of best fit',body:`<p>Draw the <span class="kw">line of best fit</span> through the middle of the points. Use it to estimate values.</p><div class="ex"><span class="kicker">Worked example 15.2</span><p>Maths and science results of 12 students: <b>weak</b> positive correlation, because most points are not close to the line.</p><p>Maddie scored 7 in maths. Reading up to the line and across gives about 6.7, so her estimated science score is <b>7</b>.</p></div>`,
  check:C('Most points are far from the line of best fit. The correlation is',['weak','strong','none'],0,'Strong means most points are close to the line.')},
 {t:'Careful with predictions',body:`<p>Don't use the line of best fit outside the range of the data. The book says you can't estimate drinks sold at 44 °C from data between 25 °C and 34 °C, or fish numbers at 30 °C or more.</p><p>Correlation does not always mean one thing causes the other: foot length and maths scores may be correlated by coincidence.</p>`,
  check:C('Data covers 19 °C to 28 °C. Can you safely predict fish numbers at 35 °C?',['No, it is outside the range of the data','Yes, extend the line','Only if the correlation is strong'],0,'You don\'t know what happens beyond the data. Question 6d.')}
 ],
 mistakes:[['Extending the line of best fit far beyond the data','Only estimate inside the range of the data.'],['Thinking correlation proves one thing causes the other','It can be a coincidence (Question 7).']],
 bq:[
  Q('Exercise 15.2 · Question 1','Hassan\'s survey of homework hours and TV hours (15 students). Type and strength of correlation?','Strong negative correlation: the more homework, the less TV.'),
  Q('Exercise 15.2 · Question 2','Maximum temperature and cold drinks sold over 14 days. Type of correlation? Can you estimate sales at 44 °C?','Positive correlation. No: 44 °C is outside the data, and people might not go out in that heat.'),
  Q('Exercise 15.2 · Question 4','A taxi driver\'s 12 journeys: distance and time (see the course graph). Correlation? Which journey does not fit?','Strong positive correlation. 6 km in 16 minutes, perhaps delayed by traffic.'),
  Q('Exercise 15.2 · Question 6','Sea temperature and number of fish at 10 points in the Red Sea. Describe the correlation.','Weak negative correlation.')
 ],checklist:['I can draw and interpret scatter graphs.']},

{id:'15.3',title:'Back-to-back stem-and-leaf diagrams',src:'Section 15.3',
 goals:['draw and interpret back-to-back stem-and-leaf diagrams'],
 hook:{q:'How can one diagram show two sets of data side by side?',a:'Share the stem: one set\'s leaves go to the right, the other set\'s to the left.'},
 big:'In a back-to-back diagram both sets of leaves count out from the stem, smallest nearest the stem. Always write a key.',
 steps:[
 {t:'Building the diagram',body:`<p>In a <span class="kw">back-to-back stem-and-leaf diagram</span>, one set of leaves goes to the right of the stem and the other to the left, written "backwards" so both count out from the stem.</p><ul><li>Write the numbers in order, smallest nearest the stem.</li><li>Write a key.</li><li>Keep the numbers in line.</li></ul><p class="note">The ages of shoppers in two shops, from Exercise 15.3, Question 1.</p>`,
  vis:'stem15',check:C('In the left-hand leaves, where does the smallest leaf go?',['Nearest the stem','Furthest from the stem'],0,'Both sides count out from the stem.')},
 {t:'Comparing with averages',body:`<div class="ex"><span class="kicker">Worked example 15.3</span><table class="dt"><tr><th></th><th>Mode</th><th>Median</th><th>Range</th><th>Mean</th></tr><tr><td>9A</td><td>26</td><td>15</td><td>35</td><td>18.6</td></tr><tr><td>9B</td><td>21</td><td>18.5</td><td>26</td><td>19.05</td></tr></table><p>9B did better on average (higher median and mean). 9A had a higher mode and more variation (bigger range).</p></div>`,
  check:C('20 values in order. Where is the median?',['Halfway between the 10th and 11th values','The 10th value','The 20th value'],0,'(20 + 1) ÷ 2 = 10.5th value.')}
 ],
 mistakes:[['Writing the left leaves in the wrong order','Smallest nearest the stem on both sides.'],['Forgetting the key','Write a key for each side.']],
 bq:[
  Q('Exercise 15.3 · Question 1','Ages of shoppers. Shop A: 9, 30, 18, 12, 8, 29, 23, 16, 24, 14, 31, 17, 21, 17, 10, 19. Shop B: 36, 33, 29, 25, 8, 32, 35, 19, 24, 36, 30, 19, 31, 27, 32, 27. Which shop has younger shoppers?','Shop A has the younger shoppers; shop B the older ones. For example, shop A may sell clothes for younger people.'),
  Q('Exercise 15.3 · Question 2','Ice-creams sold over two weeks at a beach car park and a city car park. The vendor thinks sales are better in the city. Do you agree?','No. The beach had a higher median (57 compared with 46) and mode, and a smaller range, so sales there were better and more consistent, although the city had the single highest day (69).'),
  Q('Exercise 15.3 · Question 4','Hedgehogs at locations A and B (see the course diagram). Fraction under 400 g? Percentage over 415 g? Mean and median?',`Under 400 g: A ${F(1,4)}, B ${F(2,3)}. Over 415 g: A 25%, B 0%. A: mean 408.83 g, median 409 g. B: mean 395.6 g, median 395 g. Both ranges are 31 g.`),
  Q('Exercise 15.3 · Question 5','Daily hits on two websites over 21 days. Compare.','A: mode 145, median 147, range 31, mean 147.1. B: mode 145, median 148, range 41, mean 149.9. B slightly better on average; A more consistent.')
 ],checklist:['I can draw and interpret back-to-back stem-and-leaf diagrams.']},

{id:'15.4',title:'Comparing distributions',src:'Section 15.4',
 goals:['use mode, median, mean and range to compare sets of grouped data'],
 hook:{q:'If you only know how many people are in each group, can you find the exact mean?',a:'No. You can only estimate it, using the midpoint of each group.'},
 big:'For grouped data: give the modal class and the class containing the median, and estimate the mean (using midpoints) and the range.',
 steps:[
 {t:'Modal class and median class',body:`<div class="ex"><span class="kicker">Worked example 15.4</span><table class="dt"><tr><th>Mass (kg)</th><th>60–70</th><th>70–80</th><th>80–90</th><th>90–100</th></tr><tr><td>Frequency</td><td>4</td><td>7</td><td>6</td><td>3</td></tr></table><p>Modal class: 70 &lt; m ⩽ 80 (greatest frequency, 7).</p><p>20 values, so the median is between the 10th and 11th. Values 5 to 11 are in 70 &lt; m ⩽ 80, so the median is in that class.</p><p>Estimate of range: 100 − 60 = 40 kg.</p></div>`,
  check:C('Class 9R heights: 7, 13, 6, 2 students. Which class is modal?',['150 ⩽ h < 160','140 ⩽ h < 150','170 ⩽ h < 180'],0,'13 is the greatest frequency.')},
 {t:'Estimating the mean',body:`<p>Multiply each midpoint by its frequency, add, then divide by the total frequency.</p><div class="ex"><span class="kicker">Exercise 15.4, Question 1</span><p>145 × 7 + 155 × 13 + 165 × 6 + 175 × 2 = 1015 + 2015 + 990 + 350 = 4370</p><p>4370 ÷ 28 = <b>156 cm</b></p></div><p>It is only an estimate because the data is grouped and you don't know the individual values. Using midpoints is best: the smallest values would make the estimate too low, the highest too high.</p><p class="note">Try the book's tables.</p>`,
  vis:'gmean15',check:C('Why is a mean from grouped data an estimate?',['You don\'t know the individual values','The frequencies are wrong','Midpoints are always too big'],0,'Question 2c.')},
 {t:'Group size matters',body:`<p>Hank's spinner scores have an exact mean of 7.15. Grouping them in two ways gave estimates of 7.2 and 7.5. With the meerkats, smaller groups gave answers the book thinks are more accurate (798 g), and larger groups were quicker to work out (796 g).</p>`,
  check:C('Smaller class intervals usually give',['a more accurate estimate','a less accurate estimate'],0,'Values are nearer the midpoints in smaller groups.')}
 ],
 mistakes:[['Giving a single value for the mode of grouped data','Give the modal class interval.'],['Dividing by the number of groups instead of the total frequency','Divide by the total frequency.']],
 bq:[
  Q('Exercise 15.4 · Question 4','Waiting times at two hospitals (see the course tables). Modal class, median class and estimate of mean for each.','The Heath (40 people): 10–20, 10–20, 17.25 minutes. Moorlands (50 people): 0–10, 20–30, 19.4 minutes.'),
  Q('Exercise 15.4 · Question 5','Hank\'s 20 spinner scores: 10, 3, 13, 8, 3, 12, 7, 2, 9, 3, 9, 6, 2, 10, 6, 8, 3, 8, 11, 10. Mean, median, mode? Group them as 2–4, 5–7, 8–10, 11–13 and as 2–5, 6–9, 10–13.','Mean 7.15, median 8, mode 3. Table A: 6, 3, 8, 3 (modal and median class 8–10, mean estimate 7.2). Table B: 6, 8, 6 (modal and median class 6–9, mean estimate 7.5).'),
  Q('Exercise 15.4 · Question 6','Masses of 50 meerkats (see the course table). Modal class, median class, estimates of mean and range; then regrouped into 100 g groups.','750–800 g, 750–800 g, 798 g, 400 g. Regrouped 7, 19, 18, 6: 700–800 g, 700–800 g, 796 g, 400 g.')
 ],checklist:['I can use mode, median, mean and range to compare sets of grouped data.']},

{id:'15.5',title:'Representing data',src:'Section 15.5',
 goals:['choose how to represent data'],
 hook:{q:'Which chart would you use for the percentages of Australia\'s land use: 53% agriculture, 16% forest, 31% other?',a:'The book leaves the choice to you. Ask: is the data discrete or continuous, individual or grouped, and which chart shows it best?'},
 big:'Before drawing, decide whether the data is discrete or continuous and individual or grouped, then choose the chart that shows it best.',
 steps:[
 {t:'Questions to ask',body:`<ul><li>Is the data discrete or continuous?</li><li>Is it individual pieces of data or grouped data?</li><li>What type of chart or graph is suitable?</li><li>What type will <b>best</b> represent this data?</li></ul><p>Choices include Venn and Carroll diagrams, dual and compound bar charts, line graphs and time series graphs, scatter graphs, stem-and-leaf diagrams, tally charts and frequency tables, frequency polygons, two-way tables, infographics and pie charts.</p>`,
  vis:'choose15',check:C('Lengths and masses of 12 koalas: which graph shows whether they are related?',['A scatter graph','A pie chart','A tally chart'],0,'A scatter graph compares two sets of data.')}
 ],
 mistakes:[['Choosing a chart before looking at the data','Ask the four questions first.']],
 bq:[
  Q('Section 15.5 · Activity','Use the Australia facts (geography, population, energy, nature, tourism) to make your own charts. Choose the best chart for each set of data.','Answers will vary. The course does not give one right answer.')
 ],checklist:['I can choose how to represent data.']}
];
const CYP15=[
 {p:'1',q:'Travel times to work, 0–15, 15–30, 30–45, 45–60 minutes. Kabayan: 5, 8, 38, 9. Shoprite: 32, 13, 10, 5.'+subs([['a','How many people were surveyed at each?'],['b','Midpoints?'],['c','Compare the travelling times.']]),a:subs([['a','60'],['b','7.5, 22.5, 37.5, 52.5'],['c','For example: over six times as many Shoprite employees took less than 15 minutes; nearly four times as many Kabayan employees took 30–45 minutes.']])},
 {p:'2',q:'Ages and values of 10 cars: ages 8, 10, 2, 3, 15, 1, 12, 5, 9, 4; values $8500, 6000, 13 500, 12 500, 3500, 15 000, 4000, 10 000, 6500, 12 000. Describe the correlation.',a:'Negative correlation.'},
 {p:'3',q:'Students estimated 60 seconds (see the course stem-and-leaf diagram). Arun says the boys were better. Do you agree?',a:'No. The boys\' median and mean are further from 60 seconds than the girls\', so the boys were worse at estimating 60 seconds.'},
 {p:'4',q:'Homework hours for 9T: 4–6: 6; 6–8: 14; 8–10: 10. Modal class, median class, estimate of mean, estimate of range?',a:'6 ⩽ t < 8; 6 ⩽ t < 8; 7.2 with the 6 recurring, about 7.3 hours (7 hours 16 minutes); 6 hours'}
];
const QUIZ15=[
 C('Midpoint of 60 ⩽ m < 70',['65','60','70'],0,'Halfway.'),
 C('A frequency polygon plots frequency against',['midpoint','lower class boundary'],0,'Midpoints.'),
 C('One goes up as the other goes down',['negative correlation','positive correlation'],0,'Definition.'),
 C('Points close to the line of best fit',['strong correlation','weak correlation'],0,'Close = strong.'),
 C('Adults\' height and age',['no correlation','positive correlation'],0,'Book example.'),
 C('Back-to-back: left leaves are written',['backwards, smallest nearest the stem','in the same order as the right'],0,'Both count from the stem.'),
 C('Lower range means',['more consistent','better on average'],0,'Less spread.'),
 C('Grouped data: the mode is given as',['the modal class interval','one exact value'],0,'Individual values unknown.'),
 C('Estimated mean of grouped data uses',['midpoints','largest values'],0,'Midpoint × frequency.'),
 C('4370 ÷ 28 to the nearest cm',['156','155','160'],0,'156.07.')
];
CHAPTERS_DATA[15]={title:'Interpreting and discussing results',topics:TOPICS15,kw:KEYWORDS15,cyp:CYP15,quiz:QUIZ15,cypNote:'The online course does not show marks for these questions. Question 3 uses a stem-and-leaf diagram in the course.'};

/* =================== FOUNDATIONS (before Chapter 1): extra practice, not from the book =================== */
const TOPICS0=[
{id:'0.1',title:'Basic division',src:'Foundations',
 goals:['understand division as sharing and as grouping','use the times tables to divide','handle remainders','divide bigger numbers with short division'],
 hook:{q:'You have 12 cookies and 3 friends. How many cookies does each friend get if you share them fairly?',a:'4 each. 12 ÷ 3 = 4, because 3 × 4 = 12. Division is just sharing fairly, or multiplication done backwards.'},
 big:'Division means sharing equally. Every division fact is a times table fact read backwards.',
 steps:[
 {t:'Division means sharing equally',refresh:true,body:`<p>12 ÷ 3 means: share 12 things equally between 3 groups.</p>
  <p>Deal them out one at a time, like cards, until none are left. Each plate gets 4.</p>
  <div class="plain"><span class="kicker">Say it like this</span><p>"12 shared between 3 is 4."</p></div>`,
  vis:'share',check:C('Share 15 cookies equally between 5 plates. How many on each plate?',['3','5','10','20'],0,'Deal them out: each plate gets 3, because 5 × 3 = 15.')},
 {t:'Division also means grouping',refresh:true,body:`<p>12 ÷ 4 can also mean: how many groups of 4 can you make from 12?</p>
  <p>Circle groups of 4 until you run out. You make 3 groups.</p>
  <div class="plain"><span class="kicker">Two ways, same answer</span><p>Sharing: 12 between 4 people is 3 each. Grouping: 12 makes 3 groups of 4.</p></div>`,
  vis:'groups',check:C('How many groups of 6 can you make from 24?',['3','4','6','18'],1,'6, 12, 18, 24: that is 4 groups of 6.')},
 {t:'Division is multiplication backwards',refresh:true,body:`<p>Three numbers that belong together make a <b>fact family</b>:</p>
  <div class="ex"><p>3 × 4 = 12 &nbsp;&nbsp; 4 × 3 = 12</p><p>12 ÷ 3 = 4 &nbsp;&nbsp; 12 ÷ 4 = 3</p></div>
  <p>So if you know your times tables, you already know your division facts.</p>`,
  vis:'factfam',check:C('You know 7 × 8 = 56. What is 56 ÷ 8?',['6','7','8','48'],1,'Same fact family: 7 × 8 = 56, so 56 ÷ 8 = 7.')},
 {t:'Divide by counting up the times table',refresh:true,body:`<p>To work out 42 ÷ 6, count up in 6s until you reach 42, and count your jumps.</p>
  <div class="ex"><p>6, 12, 18, 24, 30, 36, 42 &nbsp;→&nbsp; 7 jumps, so 42 ÷ 6 = 7</p></div>
  <div class="plain"><span class="kicker">Tip</span><p>The Times table page (top bar) lets you practise any table and mark the facts you find tricky.</p></div>`,
  vis:'skip',check:C('What is 63 ÷ 9?',['6','7','8','9'],1,'9, 18, 27, 36, 45, 54, 63: that is 7 jumps.')},
 {t:'Remainders: what is left over',refresh:true,body:`<p>Sometimes the sharing doesn't come out exactly. What's left is the <b>remainder</b>.</p>
  <div class="ex"><p>14 ÷ 4: deal 14 cookies onto 4 plates. Each gets 3, and 2 are left over.</p><p>14 ÷ 4 = 3 remainder 2 (written 3 r 2)</p></div>
  <div class="plain"><span class="kicker">Check it</span><p>4 × 3 + 2 = 14 ✓. The remainder is always smaller than the number you divide by.</p></div>`,
  vis:'share2',check:C('What is 17 ÷ 5?',['3 r 2','3 r 5','2 r 7','4 r 3'],0,'5 × 3 = 15, and 17 − 15 = 2 left over. So 3 r 2.')},
 {t:'Handy rules',refresh:true,body:`<ul><li>Any number ÷ 1 = the same number: 9 ÷ 1 = 9</li><li>Any number ÷ itself = 1: 9 ÷ 9 = 1</li><li>0 ÷ any number = 0: 0 ÷ 9 = 0</li><li>You <b>can't</b> divide by 0. It has no answer.</li><li>÷ 10 moves the digits one place to the right: 70 ÷ 10 = 7</li></ul>`,
  vis:'rules',check:C('What is 8 ÷ 8?',['0','1','8','64'],1,'Any number divided by itself is 1.')},
 {t:'Bigger numbers: short division',refresh:true,body:`<p>For a number like 84 ÷ 3, divide one digit at a time, from the left. Carry any remainder to the next digit.</p>
  <div class="ex"><p>8 ÷ 3 = 2 remainder 2 → write 2, carry the 2 to make 24</p><p>24 ÷ 3 = 8 → write 8</p><p>So 84 ÷ 3 = 28</p></div>
  <p>Step through it in the "bus stop" below.</p>`,
  vis:'bus',check:C('What is 96 ÷ 4?',['22','24','26','34'],1,'9 ÷ 4 = 2 r 1, carry 1 to make 16. 16 ÷ 4 = 4. So 24.')}
 ],
 mistakes:[['12 ÷ 3 = 3 ÷ 12','Order matters in division. 12 ÷ 3 = 4, but 3 ÷ 12 is a fraction, ¼.'],['14 ÷ 4 = 3 r 6','The remainder must be smaller than 4. 4 × 3 = 12, so the remainder is 2.'],['5 ÷ 0 = 0','You can\'t divide by 0. There is no answer.']],
 bq:[],checklist:['I can explain division as sharing or as grouping.','I can use the times tables to divide.','I can find a remainder and check it.','I can use short division for bigger numbers.']},

{id:'0.2',title:'Multiplying negative numbers',src:'Foundations',
 goals:['picture negative numbers on a number line','multiply a positive by a negative','understand why a negative times a negative is positive','use the sign rules for multiplying and dividing'],
 hook:{q:'If you multiply two negative numbers, like −3 × −2, is the answer positive or negative?',a:'Positive: −3 × −2 = 6. It surprises a lot of people. This topic shows you why, with a pattern you can see.'},
 big:'Same signs give a positive answer. Different signs give a negative answer.',
 steps:[
 {t:'Negative numbers are below zero',refresh:true,body:`<p>Negative numbers are numbers less than 0, like temperatures below freezing.</p>
  <p>On a number line, they sit to the <b>left</b> of 0. The further left, the smaller: −8 is smaller than −3.</p>`,
  vis:'thermo',check:C('Which is smaller: −8 or −3?',['−8','−3','They are equal'],0,'−8 is further left on the number line, so it is smaller. (8 °C below zero is colder than 3 °C below.)')},
 {t:'Positive × negative: repeated jumps',refresh:true,body:`<p>3 × 4 means three jumps of 4. In the same way, 3 × (−2) means three jumps of −2:</p>
  <div class="ex"><p>3 × (−2) = (−2) + (−2) + (−2) = −6</p></div>
  <p>Each jump goes 2 to the left, so you end up at −6.</p>`,
  vis:'jumps',check:C('What is 4 × (−3)?',['12','−12','−7','1'],1,'Four jumps of −3: −3, −6, −9, −12.')},
 {t:'Negative × negative: follow the pattern',refresh:true,body:`<p>Look at this pattern. Each time the first number goes down by 1, the answer goes <b>up</b> by 2:</p>
  <div class="ex"><p>3 × (−2) = −6 &nbsp; 2 × (−2) = −4 &nbsp; 1 × (−2) = −2 &nbsp; 0 × (−2) = 0</p></div>
  <p>Keep the pattern going: (−1) × (−2) = <b>2</b>, (−2) × (−2) = <b>4</b>. The answers become positive.</p>
  <p>Press the button to continue the pattern yourself.</p>`,
  vis:'pattern',check:C('Continue the pattern: what is (−3) × (−2)?',['−6','6','−5','5'],1,'The answers go up by 2 each time: 2, 4, 6. So (−3) × (−2) = 6.')},
 {t:'The sign rules',refresh:true,body:`<div class="scrollx"><table class="dt"><tr><th>Signs</th><th>Answer</th><th>Example</th></tr><tr><td>+ × +</td><td>+</td><td>3 × 2 = 6</td></tr><tr><td>+ × −</td><td>−</td><td>3 × (−2) = −6</td></tr><tr><td>− × +</td><td>−</td><td>(−3) × 2 = −6</td></tr><tr><td>− × −</td><td>+</td><td>(−3) × (−2) = 6</td></tr></table></div>
  <div class="plain"><span class="kicker">Two steps every time</span><p>1. Multiply the numbers as if there were no signs. 2. Same signs → +, different signs → −.</p></div>`,
  vis:'signs',check:C('What is (−5) × (−4)?',['−20','20','−9','9'],1,'5 × 4 = 20. Both signs are the same, so the answer is +20.')},
 {t:'Dividing follows the same rules',refresh:true,body:`<p>Division is multiplication backwards, so the sign rules are the same:</p>
  <div class="ex"><p>12 ÷ (−3) = −4 &nbsp; (different signs)</p><p>(−12) ÷ (−3) = 4 &nbsp; (same signs)</p></div>
  <p>Check: (−3) × (−4) = 12 ✓ and (−3) × 4 = −12 ✓</p>`,
  vis:'signsdiv',check:C('What is (−18) ÷ 6?',['3','−3','−12','12'],1,'18 ÷ 6 = 3. The signs are different, so −3.')},
 {t:'Three or more negatives: count the minus signs',refresh:true,body:`<p>When you multiply several numbers, count the negative ones:</p>
  <ul><li>An <b>even</b> number of negatives (2, 4, …) → positive answer</li><li>An <b>odd</b> number of negatives (1, 3, …) → negative answer</li></ul>
  <div class="ex"><p>(−2) × (−3) × (−1) = −6 &nbsp; (three negatives, odd)</p></div>
  <div class="plain"><span class="kicker">Why this matters later</span><p>(−2)<sup>3</sup> = (−2) × (−2) × (−2) = −8, and (−3)<sup>2</sup> = 9. You'll use this in Chapters 1 and 2.</p></div>`,
  vis:'countneg',check:C('What is (−1) × (−2) × (−3) × (−1)?',['−6','6','−7','7'],1,'1 × 2 × 3 × 1 = 6. There are four negatives (even), so the answer is +6.')}
 ],
 mistakes:[['(−3) × (−2) = −6','Two negatives multiplied make a positive: +6.'],['3 × (−2) = 6','Different signs give a negative: −6.'],['(−2)³ = 8','Three negatives multiplied give a negative: −8.']],
 bq:[],checklist:['I can place negative numbers on a number line.','I can multiply a positive number by a negative number.','I know why a negative times a negative is positive.','I can use the sign rules to multiply and divide.']}
];

const KEYWORDS0=[
 {id:'k01',topic:'0.1',t:'divide',d:'Share equally, or find how many groups fit. 12 ÷ 3 = 4.'},
 {id:'k02',topic:'0.1',t:'remainder',d:'What is left over when a division doesn\'t come out exactly. 14 ÷ 4 = 3 r 2.'},
 {id:'k03',topic:'0.1',t:'fact family',d:'Facts that use the same three numbers: 3 × 4 = 12, 12 ÷ 3 = 4, 12 ÷ 4 = 3.'},
 {id:'k04',topic:'0.2',t:'negative number',d:'A number less than zero, like −5. It sits to the left of 0 on the number line.'},
 {id:'k05',topic:'0.2',t:'sign rules',d:'Multiplying or dividing: same signs give +, different signs give −.'}
];

const QUIZ0=[
 C('What is 36 ÷ 4?',['8','9','7','32'],1,'4 × 9 = 36.'),
 C('What is 72 ÷ 8?',['8','9','7','64'],1,'8 × 9 = 72.'),
 C('What is 23 ÷ 5?',['4 r 3','4 r 5','3 r 8','5 r 2'],0,'5 × 4 = 20, and 3 is left over.'),
 C('What is 0 ÷ 7?',['7','0','1','You can\'t do it'],1,'Zero shared between 7 is still 0.'),
 C('What is 75 ÷ 3?',['25','35','15','24'],0,'7 ÷ 3 = 2 r 1, carry 1 to make 15, 15 ÷ 3 = 5. So 25.'),
 C('What is 112 ÷ 4?',['28','38','27','18'],0,'11 ÷ 4 = 2 r 3, carry to make 32, 32 ÷ 4 = 8. So 28.'),
 C('What is 5 × (−3)?',['15','−15','−8','2'],1,'Different signs: −15.'),
 C('What is (−6) × (−7)?',['−42','42','−13','13'],1,'Same signs: +42.'),
 C('What is (−4) × 9?',['36','−36','5','−5'],1,'Different signs: −36.'),
 C('What is (−24) ÷ (−6)?',['−4','4','−18','18'],1,'Same signs: +4.'),
 C('What is 30 ÷ (−5)?',['6','−6','25','−25'],1,'Different signs: −6.'),
 C('What is (−2) × (−2) × (−2)?',['8','−8','−6','6'],1,'Three negatives (odd): −8.'),
 C('Which is the smallest?',['−2','−9','0','3'],1,'−9 is furthest left on the number line.'),
 C('What is (−1) × (−1)?',['−1','1','0','−2'],1,'Same signs: +1.')
];

CHAPTERS_DATA[0]={title:'Foundations: division and negative numbers',short:'Foundations',topics:TOPICS0,kw:KEYWORDS0,cyp:[],quiz:QUIZ0,cypNote:'',extra:true,
 sections:['games','cards','quiz'],lead:'Extra practice with the two skills that make the rest of the course easier. This part is not from the book: it is here to get you ready for Chapter 1.'};

/* =================== PAST PAPER DATA (Cambridge Lower Secondary Checkpoint Mathematics 0862) =================== */
/* Diagrams: PD() draws vector shapes taken from the official PDFs; PG() draws coordinate grids. */
function PD(o,label){const col=c=>c==='k'?'var(--ink)':c==='n'?'none':/^#[b-d][0-9a-f]{5}$/i.test(c)?'rgba(120,90,100,.32)':c;let h='';for(const [k,d] of o.g){const [f,s,w]=k.split('|');h+=`<path d="${d}" fill="${col(f)}" stroke="${col(s)}" stroke-width="${w||0}" stroke-linecap="round" stroke-linejoin="round"/>`;}
 for(const [x,y,fs,t] of o.t)h+=`<text x="${x}" y="${y}" font-size="${fs}" fill="var(--ink)" font-family="Times New Roman,serif">${t}</text>`;
 return `<div class="ppfig"><svg viewBox="${o.x0||0} 0 ${o.w-(o.x0||0)} ${o.h}" role="img" aria-label="${label||'Diagram from the paper'}" style="max-width:${Math.min(560,o.w*1.6)}px">${h}</svg></div>`;}
// grid: x/y ranges, extra items: ['poly',[[x,y],...]], ['line',[x1,y1],[x2,y2]], ['pt',[x,y],label]
function PG(xr,yr,items=[],opt={}){const u=opt.u||26,pad=28,[x0,x1]=xr,[y0,y1]=yr;const W=(x1-x0)*u+pad*2,H=(y1-y0)*u+pad*2;const X=x=>pad+(x-x0)*u,Y=y=>pad+(y1-y)*u;let h='';
 for(let x=x0;x<=x1;x++)h+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="var(--line)" stroke-width="1"/>`;for(let y=y0;y<=y1;y++)h+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="var(--line)" stroke-width="1"/>`;
 if(!opt.noax){ const ax=Math.min(Math.max(0,x0),x1),ay=Math.min(Math.max(0,y0),y1);h+=`<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)+12}" y2="${Y(ay)}" stroke="var(--ink)" stroke-width="1.8"/><line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)-12}" stroke="var(--ink)" stroke-width="1.8"/>`;
 for(let x=x0;x<=x1;x+=(opt.xs||1))if(x!==ax||opt.zero)h+=`<text x="${X(x)}" y="${Y(ay)+16}" text-anchor="middle" font-size="12" fill="var(--ink)">${x<0?'–'+(-x):x}</text>`;for(let y=y0;y<=y1;y+=(opt.ys||1))if(y!==ay)h+=`<text x="${X(ax)-6}" y="${Y(y)+4}" text-anchor="end" font-size="12" fill="var(--ink)">${y<0?'–'+(-y):y}</text>`;
 h+=`<text x="${X(ax)-5}" y="${x0<ax&&y0<ay?Y(ay)-5:Y(ay)+16}" text-anchor="end" font-size="12" fill="var(--ink)">0</text><text x="${X(x1)+16}" y="${Y(ay)+4}" font-size="13" font-style="italic" fill="var(--ink)">${opt.xl||'x'}</text><text x="${X(ax)+6}" y="${Y(y1)-14}" font-size="13" font-style="italic" fill="var(--ink)">${opt.yl||'y'}</text>`;}
 for(const it of items){if(it[0]==='poly')h+=`<polygon points="${it[1].map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="${it[2]||'rgba(183,137,147,.25)'}" stroke="var(--ink)" stroke-width="2"/>`;else if(it[0]==='line')h+=`<line x1="${X(it[1][0])}" y1="${Y(it[1][1])}" x2="${X(it[2][0])}" y2="${Y(it[2][1])}" stroke="var(--ink)" stroke-width="2.4"/>`;else if(it[0]==='txt')h+=`<text x="${X(it[1][0])}" y="${Y(it[1][1])+5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${it[2]}</text>`;else if(it[0]==='pt')h+=`<circle cx="${X(it[1][0])}" cy="${Y(it[1][1])}" r="3.5" fill="var(--ink)"/>${it[2]?`<text x="${X(it[1][0])+6}" y="${Y(it[1][1])-6}" font-size="13" fill="var(--ink)">${it[2]}</text>`:''}`;}
 return `<div class="ppfig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opt.label||'Coordinate grid'}" style="max-width:${Math.min(560,W*1.2)}px">${h}</svg></div>`;}
const NOMS='<b>No official mark scheme has been published for this paper</b>, so no answer is shown. Check your working with your teacher or a parent, then mark yourself honestly.';
const PPQ={};
const TK='☐';  // tick box
const PPURL='https://resources.pastpapersacademy.com/resources/';
const PAPERS=[];
// add a paper: meta + questions [n, marks, chapter, topic or '', question html, mark scheme html]
function addPaper(meta,qs){meta.qs=[];qs.forEach(([n,m,ch,tp,q,a])=>{const id=meta.id+'-'+n;PPQ[id]={id,paper:meta.id,n,m,ch,tp,q,a,src:`${meta.label} Paper ${meta.p}, Q${n}`};meta.qs.push(id);});meta.max=qs.reduce((s,x)=>s+x[1],0);PAPERS.push(meta);}

addPaper({id:'23J1',label:'April 2023',sess:'2023-04',p:1,calc:false,mins:60,noms:true,qp:'past-papers/cambridge/checkpoint/mathematics/2023/june/0862-mathematics-paper-1-april-2023.pdf'},[
[1,1,14,'',`A regular polygon has exactly 8 lines of symmetry. Is each fact true, false, or you cannot tell?<br>(1) The polygon has 16 sides.<br>(2) The polygon has rotational symmetry of order 8`,NOMS],
[2,1,12,'',`Carlos rolls a fair six-sided dice 60 times. Calculate how many times he should expect to roll a 3`,NOMS],
[3,1,1,'1.3',`Write the letter for each calculation in the correct column: equal to 7<sup>6</sup>, or not equal to 7<sup>6</sup>. One has been done for you: A is not equal to 7<sup>6</sup>.<p class="m">A: 7 × 6 &nbsp; B: 7<sup>5</sup> × 7 &nbsp; C: 7<sup>6</sup> ÷ 7<sup>0</sup> &nbsp; D: 7<sup>2</sup> × 7<sup>3</sup></p>`,NOMS],
[4,2,2,'2.4',`Expand and simplify. <p class="m">(<i>c</i> + 4)(<i>c</i> + 10)</p>`,NOMS],
[5,1,3,'3.1',`Match each calculation to its answer. One has been done for you.<p class="m">5 × 10<sup>–1</sup> &nbsp;&nbsp; 0.05 × 10<sup>4</sup> &nbsp;&nbsp; 5 ÷ 10<sup>–3</sup> &nbsp;&nbsp; 0.5 ÷ 10<sup>2</sup></p>Answers: 0.005 &nbsp; 0.5 &nbsp; 500 &nbsp; 5000`,NOMS],
[6,2,2,'2.1',`Work out the value of (10 – 2<i>x</i>)<sup>4</sup> when <i>x</i> = 4`,NOMS],
[7,2,7,'',`A pyramid has a square base with a side length of 10 cm and four congruent triangular faces, each with a height of 12 cm. Calculate the surface area of the pyramid.`,NOMS],
[8,1,1,'1.1',`The arrow points to a number.${PD({w:419.5,h:90,g:[["n|k|1","M14 62.2L383.8 62.2M27.3 57.1L27.3 67.2M114.1 59L114.1 65.3M201.2 57.1L201.2 67.2M288.2 59L288.2 65.3M375.3 57.1L375.3 67.2"],["k|n|0","M380.4 65.5L389.5 62.2L380.4 58.9L380.6 59.5C381 61.3 381 63.1 380.6 64.8L380.4 65.5M282.1 53.6L284.6 60.5L287.1 53.6L286.6 53.8C285.3 54.1 283.9 54.1 282.6 53.8L282.1 53.6"],["n|k|0.8","M284.6 16L284.6 56.2"]],t:[[24.3,78.3,13,"4"],[198.1,78.3,13,"5"],[372.3,78.3,13,"6"]]},'Number line from 4 to 6 with an arrow pointing to a number')}Draw a ring around the number the arrow points to.<p class="m">${SQ(11)} &nbsp;&nbsp; ${SQ(22)} &nbsp;&nbsp; ${SQ(30)} &nbsp;&nbsp; ${SQ(35)}</p>`,NOMS],
[9,1,6,'6.2',`Ahmed draws this graph to show how the number of visitors to his town has increased.${PD({w:290,h:225,g:[["n|k|1","M17.3 21.7L17.3 206L249.3 206"],["k|n|0","M14 25.1L17.3 16L20.6 25.1L20 24.9C18.2 24.5 16.4 24.5 14.7 24.9L14 25.1M245.9 209.3L255 206L245.9 202.7L246.1 203.4C246.5 205.1 246.5 206.9 246.1 208.6L245.9 209.3"],["n|k|2","M38.5 182.4L42.8 182L64.8 178.5L80.9 174.3L98.9 168.4L117.3 160.2L123 157.4L134.3 151.1L145.3 143.9L167.3 126.3L175.3 118.6L182.6 110.6L189.2 102.6L195.2 94.5L199.3 88.6L205.2 79.1L210.9 68.6L215.2 59.4L217.4 54.4"]],t:[[40,14,12,"Big increase in the number of visitors to the town"],[24,40,12,"Number of"],[24,54,12,"visitors"]]},'Graph titled Big increase in the number of visitors to the town, with a curve rising steeply')}Give <b>one</b> reason why the graph could be misleading.`,NOMS],
[10,1,8,'',`${F(1,'<i>n</i>')} is equivalent to a recurring decimal. <i>n</i> is a whole number. Safia says, ‘<i>n</i> must be greater than 5’. Complete: Safia is <b>not</b> correct because the value of <i>n</i> could be ……`,NOMS],
[11,2,1,'1.2',subs([['a','Write 70 000 in standard form. [1]'],['b','Write 7.5 × 10<sup>–3</sup> as an ordinary number. [1]']]),NOMS],
[12,1,5,'5.4',`Here is Eva’s method for drawing the perpendicular bisector of line <i>AB</i>: she draws an arc of radius 5 cm with centre <i>A</i>, an arc of radius 6 cm with centre <i>B</i>, and a line through the points where her arcs intersect. Explain why Eva’s method is <b>not</b> correct.`,NOMS],
[13,1,2,'2.6',`Here is a formula: <i>y</i> = ${SQ('<i>w</i> – 2')}. Draw a ring around the correct rearrangement.<p class="m"><i>w</i> = ${SQ('<i>y</i> + 2')} &nbsp; <i>w</i> = <i>y</i><sup>2</sup> + 2 &nbsp; <i>w</i> = (<i>y</i> + 2)<sup>2</sup> &nbsp; <i>w</i> = ${SQ('<i>y</i>')} + 2</p>`,NOMS],
[14,4,8,'',subs([['a','Write down the value of '+F(7,3)+' × 5 × '+F(3,7)+' [1]'],['b','Calculate '+F(9,10)+' ÷ 2'+F(2,5)+'. Give your answer as a fraction in its simplest form. [3]']]),NOMS],
[15,1,7,'',`The internal storage of three games consoles is 500 000 MB, 32 GB and 1 TB. Write these in order of size, starting with the smallest.`,NOMS],
[16,3,13,'',`The diagram shows triangle T.${PG([-6,6],[-6,6],[['poly',[[1,2],[2,4],[4,1]]],['txt',[2.3,2.4],'T']],{u:22,label:'Triangle T with vertices (1, 2), (2, 4) and (4, 1)'})}`+subs([['a','Triangle T is rotated by 180° about (0, 0). The new triangle is then rotated by 180° about (0, –3) to give triangle U. Draw triangle U. [2]'],['b','Draw a ring around the type of transformation that maps T onto U: translation &nbsp; reflection &nbsp; rotation &nbsp; enlargement [1]']]),NOMS],
[17,3,15,'',`The table shows the masses of 70 boxes.<div class="scrollx"><table class="dt"><tr><th>Mass, <i>x</i> (kg)</th><th>Frequency</th></tr><tr><td>14 ≤ <i>x</i> &lt; 16</td><td>10</td></tr><tr><td>16 ≤ <i>x</i> &lt; 18</td><td>7</td></tr><tr><td>18 ≤ <i>x</i> &lt; 20</td><td>13</td></tr><tr><td>20 ≤ <i>x</i> &lt; 22</td><td>20</td></tr><tr><td>22 ≤ <i>x</i> &lt; 24</td><td>20</td></tr></table></div>`+subs([['a','Draw a ring around the interval that contains the median. [1]'],['b','Draw a frequency polygon to show this information.'+PG([13,25],[0,24],[],{u:16,xs:2,ys:2,xl:'x',yl:'f',label:'Empty grid: mass from 13 to 25 kg, frequency from 0 to 24'})+'[2]']]),NOMS],
[18,2,9,'',subs([['a','The <i>n</i>th term of a sequence is <i>n</i><sup>2</sup> + 5. Find the 7th term. [1]'],['b','Here are the first five terms of a different sequence: 0, 3, 8, 15, 24. Find an expression for the <i>n</i>th term. [1]']]),NOMS],
[19,2,10,'',`Find the coordinates of two points on the line <i>y</i> = 5 – 3<i>x</i> which have a negative <i>x</i>-coordinate and a <i>y</i>-coordinate which is a multiple of 4`,NOMS],
[20,2,15,'',`Chen records the length, in mm, of 10 shells: 34, 46, 37, 55, 38, 52, 68, 40, 31, 47. He draws this stem-and-leaf diagram, but it contains some errors.<div class="scrollx"><table class="dt"><tr><td>6</td><td>8</td></tr><tr><td>4</td><td>0 6 7</td></tr><tr><td>3</td><td>1 4 7 8</td></tr><tr><td>5</td><td>2 5</td></tr></table></div>Draw a correct stem-and-leaf diagram for Chen’s data.`,NOMS],
[21,2,5,'5.1',`The diagram shows rectangle <i>ABCD</i>. <i>EF</i> is parallel to <i>AB</i>. <i>EG</i> is parallel to <i>HF</i>.${PD({w:312.9,h:290,g:[["n|k|1","M14 97.9L203.4 97.9M203.4 16.4L14 16.4L14 271.7L203.4 271.7ZM126 271.8L203.4 97.9M51 16L126 271.8M157.1 195.4L161.9 191.2L162.4 197.5M26.6 63.7L31.5 59.7L31.7 66.1M14 99.1L51 16"]],t:[[88.5,114.2,13,"x"],[182,162.8,13,"20°"],[250,25,13,"NOT TO"],[250,40.6,13,"SCALE"],[205.7,14.6,13,"B"],[5.8,15.3,13,"A"],[206.8,100.1,13,"F"],[1.2,100.8,13,"E"],[203.1,282.7,13,"C"],[120.6,283.7,13,"H"],[3.5,283.3,13,"D"],[46.3,12.6,13,"G"],[39.3,54.5,13,"46°"]]},'Rectangle ABCD with line EF across it, line EG and line HF, angles 46°, 20° and x')}Calculate the size of the angle marked <i>x</i>.`,NOMS],
[22,2,10,'',`Lily heats the water in her swimming pool. The graph shows the temperature for the first 50 minutes after 9 am.${PD({w:379.7,h:395,g:[["n|var(--line)|0.7","M102.1 36.5L102.1 348.4M158.8 36.5L158.8 348.4M215.5 36.5L215.5 348.4M272.2 36.5L272.2 348.4M45.4 235.1L328.8 235.1M45.4 178.4L328.8 178.4M45.4 121.7L328.8 121.7M45.4 65L328.8 65M130.4 36.5L130.4 348.4M187.1 36.5L187.1 348.4M243.8 36.5L243.8 348.4M300.5 36.5L300.5 348.4M328.8 36.5L328.8 348.4M73.8 36.5L73.8 348.4M45.4 263.4L328.8 263.4M45.4 206.7L328.8 206.7M45.4 150L328.8 150M45.4 93.4L328.8 93.4M45.4 36.7L328.8 36.7M45.4 291.7L328.8 291.7M45.4 320.1L328.8 320.1"],["n|k|1","M45.4 21.7L45.4 348.4L344 348.4"],["n|k|1.6","M45.3 291.8L328.8 79.2"]],t:[[26.9,323.6,13,"16"],[70.5,363.1,13,"5"],[42.2,363.1,13,"0"],[95.5,363.1,13,"10"],[123.9,363.1,13,"15"],[152.3,363.1,13,"20"],[180.6,363.1,13,"25"],[209,363.1,13,"30"],[237.3,363.1,13,"35"],[130,387.1,13,"Minutes after 9 am"],[265.6,363.1,13,"40"],[294,363.1,13,"45"],[322.3,363.1,13,"50"],[17.2,295.2,13,"16.1"],[17.2,266.9,13,"16.2"],[17.2,238.5,13,"16.3"],[17.2,210.2,13,"16.4"],[17.2,181.9,13,"16.5"],[17.2,153.5,13,"16.6"],[17.2,125.2,13,"16.7"],[17.2,96.8,13,"16.8"],[17.2,68.5,13,"16.9"],[26.9,40.2,13,"17"],[17.2,352.1,13,"15.9"]]},'Straight-line graph of water temperature in °C against minutes after 9 am')}<p class="tiny">Up: temperature (°C). The vertical axis starts at 15.9.</p>The temperature continues to increase at this constant rate. Find the temperature of the water at 11 am.`,NOMS],
[23,3,11,'',`Oliver’s jar has 42 counters, green : red = 3 : 4. Angelique’s jar has green : red = 5 : 2. Angelique has the same number of <b>red</b> counters as Oliver. Find the total number of counters in Angelique’s jar.`,NOMS],
[24,2,7,'',`The area of a trapezium is 24.5 cm<sup>2</sup>. Its parallel sides are <i>a</i> cm and <i>b</i> cm, and its height is <i>h</i> cm. <i>a</i>, <i>b</i> and <i>h</i> are integers greater than 1, and <i>a</i> &lt; <i>b</i>. Find a set of possible values for <i>a</i>, <i>b</i> and <i>h</i>.`,NOMS],
[25,3,4,'4.1',`Solve. <p class="m">${F(12,'5 – 2<i>x</i>')} = –3</p>`,NOMS],
[26,4,12,'',`A bag contains a large number of red, green, blue and yellow balls. A ball is picked at random.<div class="scrollx"><table class="dt"><tr><th>Colour</th><td>Red</td><td>Green</td><td>Blue</td><td>Yellow</td></tr><tr><th>Probability</th><td>0.3</td><td>0.1</td><td><i>x</i></td><td>1.5<i>x</i></td></tr></table></div>Calculate the probability that the ball picked is blue or green.`,NOMS]
]);

addPaper({id:'23J2',label:'April 2023',sess:'2023-04',p:2,calc:true,mins:60,noms:true,qp:'past-papers/cambridge/checkpoint/mathematics/2023/june/0862-mathematics-paper-2-april-2023.pdf'},[
[1,1,2,'2.2',`A square has a side length of <i>x</i> cm. Find an expression for the area of the square. Give your answer in its simplest form.`,NOMS],
[2,2,7,'',`A circle has a radius of 8.7 cm. Find the area of the circle.`,NOMS],
[3,1,11,'',`Naomi and Samira share some apples. Naomi receives less than half of the apples. Draw a ring around the possible value of the ratio of Naomi’s share to Samira’s share.<p class="m">1 : 5 &nbsp; 3 : 2 &nbsp; 1 : 1 &nbsp; 7 : 5</p>`,NOMS],
[4,1,1,'1.1',`Use the numbers in the box to complete the sentences.<p class="m">${SQ(19)} &nbsp;&nbsp; ${F(19,6)} &nbsp;&nbsp; 8<sup>2</sup> &nbsp;&nbsp; π</p>…… and …… are rational numbers.<br>…… and …… are irrational numbers.`,NOMS],
[5,2,13,'',`The diagram shows a square on a coordinate grid.${PG([-4,10],[-2,12],[['poly',[[4,2],[1,2],[1,5],[4,5]]]],{u:20,label:'Square with vertices (1, 2), (4, 2), (4, 5) and (1, 5)'})}Draw the image of the square after an enlargement, scale factor 3, centre (2, 3).`,NOMS],
[6,3,15,'',`The bar chart shows the number of small, medium and large potatoes in a sack.${PD({w:312.1,h:300,g:[["n|var(--line)|0.7","M19.4 237.2L282.1 237.2M19.4 217L282.1 217M19.4 196.8L282.1 196.8M19.4 176.6L282.1 176.6M19.4 156.4L282.1 156.4M19.4 136.2L282.1 136.2M19.4 116L282.1 116M19.4 95.8L282.1 95.8M19.4 75.6L282.1 75.6M19.4 55.4L282.1 55.4M19.4 35.3L282.1 35.3"],["#d8d9da|n|0","M59.8 257.4L100.2 257.4L100.2 136.2L59.8 136.2ZM140.6 257.4L181 257.4L181 55.4L140.6 55.4ZM221.4 257.4L261.9 257.4L261.9 95.8L221.4 95.8Z"],["n|k|1.5","M59.8 257.4L59.8 136.2L100.2 136.2L100.2 257.4M140.6 257.4L140.6 55.4L181 55.4L181 257.4M221.4 257.4L221.4 95.8L261.9 95.8L261.9 257.4"],["n|k|1","M19.4 257.4L282.1 257.4M19.4 257.4L19.4 24.8"]],t:[[64.8,272.6,13,"Small"],[138.8,272.6,13,"Medium"],[124.7,290.1,13,"Size of potato"],[226.6,272.6,13,"Large"],[6,261,11,"0"],[6,241,11,"1"],[6,221,11,"2"],[6,201,11,"3"],[6,181,11,"4"],[6,160,11,"5"],[6,140,11,"6"],[6,120,11,"7"],[6,100,11,"8"],[6,80,11,"9"],[1,59,11,"10"],[1,39,11,"11"]]},'Bar chart of frequency: small, medium and large potatoes')}Complete the pie chart to show this information. The pie chart already has the ‘Small’ sector drawn as a quarter of the circle.<p class="tiny">Use the printed paper and a protractor for the pie chart.</p>`,NOMS],
[7,1,5,'5.1',`The diagram shows two parallel lines and two transversals.${PD({w:373.6,h:323,g:[["n|k|1","M26.6 41L343.6 307M95.6 307L241.3 16M14 91.7L322 91.7M14 243.3L322 243.3M179 88.8L184.7 91.7L179 94.5M178.8 240.5L184.5 243.3L178.8 246.1"],["n|k|0.5","M133.3 91.7C133.3 103 129.3 113.4 122.5 121.4M222.5 53.6C236.4 60.6 246 75 246 91.7M148.2 201.9C163.4 209.5 173.8 225.2 173.8 243.3M106.8 284.7C91.6 277.1 81.2 261.4 81.2 243.3M243 222.5C248.9 215.4 257.8 211 267.8 211C285.6 211 300.1 225.4 300.1 243.3M92.8 243.3C92.8 224.1 108.3 208.6 127.5 208.6C133.1 208.6 138.4 209.9 143 212.3"]],t:[[300,14.3,13,"NOT TO"],[300,29.9,13,"SCALE"],[144.7,233.5,13,"70°"],[112.4,104.7,13,"c"],[116.4,234.3,13,"b"],[104.4,258.3,13,"a"],[270.4,233,13,"e"],[220.4,84.3,13,"d"]]},'Two parallel lines crossed by two transversals, with a 70° angle and angles a, b, c, d and e')}Draw a ring around all the angles that <b>must</b> be equal to 70°.<p class="m"><i>a</i> &nbsp; <i>b</i> &nbsp; <i>c</i> &nbsp; <i>d</i> &nbsp; <i>e</i></p>`,NOMS],
[8,1,15,'',`Here are three scatter diagrams.${PD({w:391.8,h:407.2,g:[["n|k|1","M112.5 388.3L257.3 388.3M112.5 388.3L112.5 243.5M127.1 284.7L130.3 287.8M127.1 287.8L130.3 284.7M143.6 283.1L146.8 286.2M143.6 286.2L146.8 283.1M172.6 274.2L175.8 277.3M172.6 277.3L175.8 274.2M188.3 265.4L191.4 268.6M188.3 268.6L191.4 265.4M202 269.7L205.2 272.9M202 272.9L205.2 269.7M240.5 271.5L243.7 274.6M240.5 274.6L243.7 271.5M239.2 310.5L242.4 313.7M239.2 313.7L242.4 310.5M214.1 294.7L217.3 297.9M214.1 297.9L217.3 294.7M183.8 296.6L187 299.7M183.8 299.7L187 296.6M191.6 314.4L194.7 317.5M191.6 317.5L194.7 314.4M219.4 322.6L222.6 325.7M219.4 325.7L222.6 322.6M224.1 357.3L227.3 360.5M224.1 360.5L227.3 357.3M201.6 363L204.8 366.2M201.6 366.2L204.8 363M185.5 351.1L188.7 354.3M185.5 354.3L188.7 351.1M172.5 327L175.6 330.2M172.5 330.2L175.6 327M153 320.1L156.1 323.3M153 323.3L156.1 320.1M158.8 342.5L162 345.7M158.8 345.7L162 342.5M137.5 362.8L140.6 365.9M137.5 365.9L140.6 362.8M16.9 169.7L161.7 169.7M16.9 169.7L16.9 24.8M44.7 65.1L47.9 68.3M44.7 68.3L47.9 65.1M73.9 65.1L77 68.3M73.9 68.3L77 65.1M73.9 50.1L77 53.2M73.9 53.2L77 50.1M62.7 87.4L65.9 90.6M62.7 90.6L65.9 87.4M59.3 108.9L62.5 112M59.3 112L62.5 108.9M88.4 94.2L91.6 97.4M88.4 97.4L91.6 94.2M88.4 108.9L91.6 112.1M88.4 112.1L91.6 108.9M111.4 105.4L114.6 108.6M111.4 108.6L114.6 105.4M103.5 79.6L106.7 82.7M103.5 82.7L106.7 79.6M132.8 94.2L136 97.4M132.8 97.4L136 94.2M132.8 123.8L135.9 127M132.8 127L135.9 123.8M88.5 124L91.6 127.1M88.5 127.1L91.6 124M88.5 138.5L91.7 141.6M88.5 141.6L91.7 138.5M118.1 138.5L121.3 141.6M118.1 141.6L121.3 138.5M132.7 138.5L135.9 141.6M132.7 141.6L135.9 138.5M154.3 142L157.5 145.2M154.3 145.2L157.5 142M44.7 79.6L47.9 82.8M44.7 82.8L47.9 79.6M70.2 79.6L73.3 82.8M70.2 82.8L73.3 79.6M208.1 169.7L352.9 169.7M208.1 169.7L208.1 24.8M236.4 142L239.6 145.1M236.4 145.1L239.6 142M242.3 134.6L245.4 137.8M242.3 137.8L245.4 134.6M250.7 126.4L253.8 129.5M250.7 129.5L253.8 126.4M257.8 126.4L261 129.5M257.8 129.5L261 126.4M260.6 119.1L263.7 122.2M260.6 122.2L263.7 119.1M264.7 114.9L267.8 118M264.7 118L267.8 114.9M271.7 115.4L274.8 118.5M271.7 118.5L274.8 115.4M275.9 101.3L279.1 104.5M275.9 104.5L279.1 101.3M283.4 98.9L286.6 102M283.4 102L286.6 98.9M291.9 95.7L295 98.9M291.9 98.9L295 95.7M288.7 92.1L291.9 95.2M288.7 95.2L291.9 92.1M297.4 86.6L300.5 89.8M297.4 89.8L300.5 86.6M310.1 78.6L313.3 81.7M310.1 81.7L313.3 78.6M315 72.1L318.2 75.2M315 75.2L318.2 72.1M322.9 64.9L326 68.1M322.9 68.1L326 64.9M332.4 58.9L335.5 62.1M332.4 62.1L335.5 58.9M341.9 50.8L345 54M341.9 54L345 50.8M352.9 38.6L356.1 41.7M352.9 41.7L356.1 38.6"],["k|n|0","M255.3 391.2L266.1 388.3L255.3 385.4L255.3 391.2M115.4 245.5L112.5 234.6L109.6 245.5L115.4 245.5M159.7 172.6L170.5 169.7L159.7 166.8L159.7 172.6M19.8 26.8L16.9 16L14 26.8L19.8 26.8M350.9 172.6L361.8 169.7L350.9 166.8L350.9 172.6M211 26.8L208.1 16L205.2 26.8L211 26.8"]],t:[[164.3,219.6,13,"Diagram C"],[109.6,231.8,13,"y"],[268.3,391.2,13,"x"],[69,10,13,"Diagram A"],[14,13.2,13,"y"],[172.7,172.6,13,"x"],[259.9,10,13,"Diagram B"],[205.2,13.2,13,"y"],[363.9,172.6,13,"x"]]},'Three scatter diagrams A, B and C')}Match each diagram to the best description of its correlation: strong positive, weak positive, no correlation, weak negative, strong negative.`,NOMS],
[9,3,12,'',`Ahmed has two bags each containing four balls. Bag A: 1, 3, 5, 6. Bag B: 2, 3, 4, 6. He picks a ball at random from each bag and adds the two numbers to get a total score. Show that P(total score is even) = P(total score is more than 8).<div class="scrollx"><table class="dt"><tr><th>+</th><th>1</th><th>3</th><th>5</th><th>6</th></tr><tr><th>2</th><td>3</td><td></td><td></td><td></td></tr><tr><th>3</th><td></td><td></td><td>8</td><td></td></tr><tr><th>4</th><td></td><td></td><td></td><td>10</td></tr><tr><th>6</th><td></td><td></td><td></td><td></td></tr></table></div><p class="tiny">Across: bag A. Down: bag B.</p>`,NOMS],
[10,2,5,'5.2',subs([['a','A = interior angle of an equilateral triangle; B = interior angle of a regular pentagon; C = exterior angle of a regular pentagon; D = exterior angle of a regular hexagon. Draw a ring around the <b>two</b> angles that add up to 180°. [1]'],['b','Find the sum of the interior angles of a 7-sided polygon. [1]']]),NOMS],
[11,2,3,'3.4',subs([['a','A number, <i>x</i>, rounded to the nearest 100 is 1500. Complete: …… ≤ <i>x</i> &lt; …… [1]'],['b','The time taken to run a race is 9.87 seconds correct to 3 significant figures. Write down the upper limit for the time. [1]']]),NOMS],
[12,2,6,'6.2',subs([['a','Yuri wants to investigate how exercise changes his heart rate. Method A: find his heart rate by placing two fingers on his wrist and counting the beats. Method B: use a digital heart rate monitor. Yuri decides to use method A. Give one reason why this may <b>not</b> be the better method. [1]'],['b','Yuri wants to compare his results with other people his age. He repeats his experiment on 40 members of a gym. Explain why this may <b>not</b> give him reliable data about the heart rates of other people his age. [1]']]),NOMS],
[13,3,4,'4.3',`Hassan thinks of a number, <i>n</i>. He multiplies it by 4. His answer is greater than –8 and less than or equal to 20.`+subs([['a','Write the correct inequality signs: –8 …… 4<i>n</i> …… 20 [1]'],['b','Solve the inequality to find the possible values of <i>n</i>. [2]']]),NOMS],
[14,2,3,'3.3',`In September a coat costs $62.50. In October the cost increases by 4% of the September cost. In November it increases by a further 14.6% of the October cost. Find the cost after both increases.`,NOMS],
[15,2,10,'',`Find the equation of the graph. Give your answer in the form <i>y</i> = <i>mx</i> + <i>c</i>.${PG([-2,5],[-2,7],[['line',[-0.5,7],[4,-2]]],{u:26,label:'A straight line on a grid with x from –2 to 5 and y from –2 to 7'})}`,NOMS],
[16,3,9,'',`The first term of a sequence is –0.7. The term-to-term rule is ‘multiply by –1 and then add 0.5’.`+subs([['a','Show that the sum of the first four terms is 1 [2]'],['b','Complete: The sum of the first 12 terms is ……. The sum of the first 400 terms is ……. [1]']]),NOMS],
[17,2,13,'',`A map shows a shop, <i>S</i>, and a library, <i>L</i>, on an island. The scale is 1 cm to 50 m. A restaurant, <i>R</i>, is built on the island on a bearing of 130° from the shop and 220 metres from the library. Mark the position of the restaurant on the map.<p class="tiny">This question needs the map in the printed paper, a protractor and compasses.</p>`,NOMS],
[18,4,10,'',`The graph of 2<i>y</i> = 11 – 8<i>x</i> is shown on the grid.${PG([-1,6],[-4,8],[['line',[-0.625,8],[2.375,-4]]],{u:22,label:'Grid with the line 2y = 11 – 8x drawn'})}`+subs([['a','Draw the graph of 2<i>x</i> – 5<i>y</i> = 10 on the grid. You may use a table with <i>x</i> = 0 and <i>y</i> = 0 to help you. [2]'],['b','Use your graph to solve the simultaneous equations 2<i>y</i> = 11 – 8<i>x</i> and 2<i>x</i> – 5<i>y</i> = 10 [2]']]),NOMS],
[19,1,14,'',`The cross-section of a prism is a regular polygon. The prism has exactly 6 planes of symmetry. Draw a ring around the shape of the cross-section.<p class="m">square &nbsp; pentagon &nbsp; hexagon &nbsp; octagon</p>`,NOMS],
[20,3,14,'',`A jug is a cylinder with a diameter of 14 cm. The height of the water in the jug is 31 cm. The capacity of a glass is 315 cm<sup>3</sup>. Find how many of these glasses can be completely filled using the water in the jug.`,NOMS],
[21,3,9,'',`Here are some inputs and outputs of a function: <i>x</i> → 5<i>x</i><sup>2</sup>, and <i>a</i> → 180. <i>a</i> is an integer. Find the <b>two</b> possible values of the output when the input is <i>a</i> + 1`,NOMS],
[22,4,5,'5.5',`<i>ABCD</i> is a rectangle measuring 4 cm by 10.5 cm (<i>AB</i> = <i>DC</i> = 10.5 cm, <i>BC</i> = <i>AD</i> = 4 cm). <i>E</i> is on <i>AB</i> and <i>F</i> is on <i>BC</i>. <i>EF</i> = 6.5 cm and <i>BF</i> = 1.6 cm. Calculate <i>DE</i>.`,NOMS],
[23,2,3,'',`<i>a</i> and <i>b</i> are positive integers. ${F('<i>a</i>','<i>b</i>')} = 0.37 correct to 2 significant figures. <i>b</i> is a cube number less than 200. Find a possible pair of values for <i>a</i> and <i>b</i>.`,NOMS]
]);

addPaper({id:'23O1',label:'October 2023',sess:'2023-10',p:1,calc:false,mins:60,noms:true,qp:'past-papers/cambridge/checkpoint/mathematics/2023/october/0862-mathematics-paper-1-october-2023.pdf'},[
[1,1,14,'',`The area of the cross-section of a prism is 10 cm<sup>2</sup>. The length of the prism is 4 cm. Calculate the volume of the prism.`,NOMS],
[2,1,15,'',`Draw a ring around the scatter graph that shows positive correlation.${PD({w:371.1,h:312.2,g:[["n|k|1","M119 118.6L16.9 118.6L16.9 24.8M31 70.5L36 65.6M36 70.5L31 65.6M41.1 70.5L46.1 65.6M46.1 70.5L41.1 65.6M56.9 70.5L61.8 65.6M61.8 70.5L56.9 65.6M67.4 70.5L72.4 65.6M72.4 70.5L67.4 65.6M79.4 70.5L84.3 65.6M84.3 70.5L79.4 65.6M105.6 70.5L110.6 65.6M110.6 70.5L105.6 65.6M332.3 118.6L230.2 118.6L230.2 24.8M241.9 104.8L246.8 99.9M246.8 104.8L241.9 99.9M255.3 92.8L260.2 87.8M260.2 92.8L255.3 87.8M266.2 81.4L271.2 76.4M271.2 81.4L266.2 76.4M285.4 65.7L290.4 60.7M290.4 65.7L285.4 60.7M302.6 50.3L307.6 45.3M307.6 50.3L302.6 45.3M318.9 32L323.9 27.1M323.9 32L318.9 27.1M119 293.3L16.9 293.3L16.9 199.5M30.5 207.1L35.5 202.1M35.5 207.1L30.5 202.1M48.2 216.3L53.1 211.3M53.1 216.3L48.2 211.3M59 234L64 229.1M64 234L59 229.1M86.4 259.9L91.4 254.9M91.4 259.9L86.4 254.9M79.9 244L84.9 239M84.9 244L79.9 239M105.6 271.4L110.6 266.5M110.6 271.4L105.6 266.5M332.3 293.3L230.2 293.3L230.2 199.5M240.2 206.5L245.2 201.6M245.2 206.5L240.2 201.6M241.7 279.8L246.7 274.8M246.7 279.8L241.7 274.8M279.9 226.6L284.9 221.6M284.9 226.6L279.9 221.6M280.4 258.4L285.3 253.5M285.3 258.4L280.4 253.5M319.1 277.4L324 272.5M324 277.4L319.1 272.5M319.3 206.4L324.2 201.4M324.2 206.4L319.3 201.4"],["k|n|0","M117 115.7L127.8 118.6L117 121.5L117 115.7M19.8 26.8L16.9 16L14 26.8L19.8 26.8M330.3 115.7L341.1 118.6L330.3 121.5L330.3 115.7M233.1 26.8L230.2 16L227.3 26.8L233.1 26.8M117 290.4L127.8 293.3L117 296.2L117 290.4M19.8 201.5L16.9 190.7L14 201.5L19.8 201.5M330.3 290.4L341.1 293.3L330.3 296.2L330.3 290.4M233.1 201.5L230.2 190.7L227.3 201.5L233.1 201.5"]],t:[[14,12.5,13,"y"],[130.1,121.2,13,"x"],[227.3,12.5,13,"y"],[343.4,121.2,13,"x"],[14,187.2,13,"y"],[130.1,295.9,13,"x"],[227.3,187.2,13,"y"],[343.4,295.9,13,"x"],[60,140,12,"Graph 1"],[270,140,12,"Graph 2"],[60,312,12,"Graph 3"],[270,312,12,"Graph 4"]]},'Four scatter graphs')}<p class="tiny">The graph numbers are added here to help you answer.</p>`,NOMS],
[3,1,1,'1.3',`Write each expression in the correct column: equivalent to a natural number, or not equivalent to a natural number. One has been done for you: 4<sup>3</sup> is equivalent to a natural number.<p class="m">(–2)<sup>3</sup> &nbsp;&nbsp; <sup>3</sup>${SQ('–8')} &nbsp;&nbsp; (–5)<sup>2</sup></p>`,NOMS],
[4,1,8,'',`Complete each statement using &lt; or &gt;. One has been done for you: 20 ÷ 1${F(1,2)} &lt; 20<p class="m">20 × ${F(3,4)} …… 20<br>20 × 2${F(1,5)} …… 20<br>20 ÷ ${F(1,5)} …… 20</p>`,NOMS],
[5,1,4,'4.1',`Solve. <p class="m">${F(36,'<i>t</i>')} = 4</p>`,NOMS],
[6,2,8,'',`Calculate. <p class="m">1 – (${F(9,8)} – ${F(1,2)})</p>`,NOMS],
[7,1,1,'1.1',`Draw a ring around the statement that is true.<p class="m">3 &lt; ${SQ(7)} &lt; 4 &nbsp;&nbsp; 4 &lt; ${SQ(18)} &lt; 5 &nbsp;&nbsp; 5 &lt; ${SQ(36)} &lt; 6 &nbsp;&nbsp; 6 &lt; ${SQ(50)} &lt; 7</p>`,NOMS],
[8,1,3,'',`Jamila works out an estimate of 104.37 × 0.615. Her estimate is 100 × 1 = 100. Complete the statement to show a better estimate: 104.37 × 0.615 is approximately …… × …… = ……`,NOMS],
[9,1,12,'',`A team can win, lose or draw a game of softball.<div class="scrollx"><table class="dt"><tr><th>Outcome</th><td>Win</td><td>Lose</td><td>Draw</td></tr><tr><th>Probability</th><td>0.5</td><td>0.4</td><td>……</td></tr></table></div>Complete the table.`,NOMS],
[10,1,5,'5.1',`Each diagram shows a pair of angles on parallel lines.${PD({w:430,h:270,g:[["#d8d9da|n|0","M350.6 95.6C350.6 89.5 347.4 84.3 342.7 81.6L335.8 95.7L350.6 95.6M139.7 95.6C139.7 89.5 136.3 84.3 131.2 81.6L123.8 95.7L139.7 95.6M382.9 175.5C382.9 169.4 379.6 164.2 374.7 161.5L367.5 175.6L382.9 175.5M351.1 235.9C351 229.8 347.7 224.5 342.8 221.9L335.7 235.9L351.1 235.9M171.3 35.3C171.3 43.7 164.5 50.5 156.1 50.5C153.6 50.5 151.1 49.8 149 48.7L156.1 35.3L171.3 35.3M139.2 235.9C139.2 244.3 132.4 251.1 124 251.1C121.5 251.1 119 250.5 116.9 249.3L124 235.9L139.2 235.9M171.3 175.6C171.3 183.9 164.5 190.7 156.1 190.7C153.6 190.7 151.1 190.1 149 189L156.1 175.6L171.3 175.6M351.2 35.6C351.2 41.7 354.6 47 359.6 49.6L367 35.6L351.2 35.6"],["n|k|0.5","M350.6 95.6C350.6 89.5 347.4 84.3 342.7 81.6L335.8 95.7L350.6 95.6ZM139.7 95.6C139.7 89.5 136.3 84.3 131.2 81.6L123.8 95.7L139.7 95.6ZM382.9 175.5C382.9 169.4 379.6 164.2 374.7 161.5L367.5 175.6L382.9 175.5ZM351.1 235.9C351 229.8 347.7 224.5 342.8 221.9L335.7 235.9L351.1 235.9ZM171.3 35.3C171.3 43.7 164.5 50.5 156.1 50.5C153.6 50.5 151.1 49.8 149 48.7M139.2 235.9C139.2 244.3 132.4 251.1 124 251.1C121.5 251.1 119 250.5 116.9 249.3M171.3 175.6C171.3 183.9 164.5 190.7 156.1 190.7C153.6 190.7 151.1 190.1 149 189M351.2 35.6C351.2 41.7 354.6 47 359.6 49.6L367 35.6L351.2 35.6Z"],["n|k|1","M111.9 35.3L198.5 35.3M111.9 95.7L198.5 95.7M109.7 122.2L166.1 16M109.4 175.6L198.5 175.6M107.8 235.9L198.5 235.9M109.7 262.5L166.1 156.3M323.8 35.8L410.1 35.3M319.7 95.7L410.1 95.7M321.3 122.2L377.6 16M319.7 175.6L410.1 175.6M319.7 235.9L410.1 235.9M321.3 262.5L377.6 156.3M297.5 35.7L323.7 36M295.2 95.5L321.4 95.9M298.3 175.5L319.1 175.8M296.2 235.7L319.8 236M90 35.1L112 35.4M86.1 95.4L112.3 95.8M85.9 175.4L112 175.7M82.6 235.6L108.8 236"],["k|n|0","M320.3 40.1L319.6 39.3L323.3 36L319.7 32.6L320.4 31.9L324.8 36.1L320.3 40.1M318 99.9L317.3 99.2L321 95.9L317.4 92.4L318.1 91.7L322.4 95.9L318 99.9M315.8 179.8L315.1 179.1L318.7 175.8L315.2 172.4L315.9 171.7L320.2 175.8L315.8 179.8M316.4 240.1L315.7 239.3L319.4 236L315.8 232.6L316.5 231.9L320.8 236L316.4 240.1M108.6 39.4L107.9 38.7L111.6 35.4L108 32L108.7 31.3L113 35.4L108.6 39.4M108.9 99.8L108.3 99.1L111.9 95.8L108.3 92.3L109 91.6L113.4 95.8L108.9 99.8M108.7 179.8L108 179L111.7 175.7L108.1 172.3L108.8 171.6L113.1 175.8L108.7 179.8M105.4 240L104.7 239.3L108.4 236L104.8 232.6L105.5 231.9L109.9 236L105.4 240"]],t:[[72.2,68.9,13,"Diagram A"],[281.5,68.9,13,"Diagram B"],[71.5,209.4,13,"Diagram C"],[280.8,209.4,13,"Diagram D"]]},'Four diagrams, each with two parallel lines, a crossing line and a pair of shaded angles')}Does each diagram show a pair of corresponding angles or not? One has been done for you: A is <b>not</b> corresponding angles. Decide for B, C and D.`,NOMS],
[11,2,1,'1.2',subs([['a','Write 7 000 000 in standard form. [1]'],['b','Write these numbers in order of size, starting with the smallest: 5.5 × 10<sup>4</sup> &nbsp; 6.4 × 10<sup>–1</sup> &nbsp; 5.5 × 10<sup>–1</sup> [1]']]),NOMS],
[12,1,13,'',`Five quadrilaterals are shown on the grid.${PG([-4,6],[-4,6],[['poly',[[-1,3],[-3,3],[-3,5],[-2,5]]],['txt',[-2.3,3.9],'P'],['poly',[[2,5],[2,3],[4,3],[4,4]],'none'],['txt',[2.8,3.7],'W'],['poly',[[-2,-3],[-2,-1],[-4,-1],[-4,-2]],'none'],['txt',[-2.8,-1.7],'X'],['poly',[[1,-3],[4,-3],[4,-1],[2,-1]],'none'],['txt',[2.9,-2.1],'Y'],['poly',[[3,2],[1,2],[1,0],[2,0]],'none'],['txt',[1.6,1.2],'Z']],{u:26,label:'Shaded quadrilateral P and four unshaded quadrilaterals W, X, Y and Z'})}<p class="tiny">The letters W, X, Y and Z are added here to help you answer.</p>Quadrilateral P is transformed by a reflection followed by a translation. Which unshaded quadrilateral is <b>not</b> a possible image of P?`,NOMS],
[13,2,8,'',subs([['a','Which of these fractions are equivalent to a <b>recurring</b> decimal? '+F(1,6)+' &nbsp; '+F(6,8)+' &nbsp; '+F(4,12)+' [1]'],['b','<i>n</i> is an integer where 0 &lt; <i>n</i> &lt; 15, and '+F('<i>n</i>',15)+' is equivalent to a <b>terminating</b> decimal. Draw a ring around the number of possible values of <i>n</i>: 0 &nbsp; 1 &nbsp; 2 &nbsp; 4 [1]']]),NOMS],
[14,2,1,'1.3',`The table shows some powers of 7 and their final digit.<div class="scrollx"><table class="dt"><tr><th>Power</th><td>7<sup>1</sup></td><td>7<sup>2</sup></td><td>7<sup>3</sup></td><td>7<sup>4</sup></td><td>7<sup>5</sup></td><td>7<sup>6</sup></td><td>7<sup>7</sup></td></tr><tr><th>Value</th><td>7</td><td>49</td><td>343</td><td>2401</td><td>16 807</td><td>117 649</td><td>823 543</td></tr><tr><th>Final digit</th><td>7</td><td>9</td><td>3</td><td>1</td><td>7</td><td>9</td><td>3</td></tr></table></div>`+subs([['a','The final digit of 7<sup><i>n</i></sup> is 1. Write down a possible value of <i>n</i> if <i>n</i> &gt; 7 [1]'],['b','Use patterns in the table to find the final digit of 7<sup>22</sup> [1]']]),NOMS],
[15,2,3,'3.2',`Calculate. <p class="m">${F('6 × –1.8','–0.2')}</p>`,NOMS],
[16,2,5,'5.4',`Construct an angle of 30°. The construction has been started for you.<p class="tiny">Use the printed paper, a ruler and compasses.</p>`,NOMS],
[17,4,9,'',`A function is defined by this function machine: input → <b>× 2</b> → <b>cube</b> → output.`+subs([['a','Complete the table: input 5 → output ……; input '+F(3,2)+' → output …… [2]'],['b','Calculate the <b>input</b> when the output is –64 [2]']]),NOMS],
[18,1,12,'',`Pierre spins a fair spinner with three equal sections numbered 1, 2 and 3, twice. He adds his two numbers to get a total. True or false?<br>(1) The possible totals are 2, 3, 4, 5 and 6<br>(2) P(total is 3) = ${F(1,5)}`,NOMS],
[19,3,4,'4.2',`Solve. <p class="m">2<i>x</i> – <i>y</i> = 17<br><i>x</i> + 3<i>y</i> = –2</p>`,NOMS],
[20,3,10,'',`Draw the graph of <i>y</i> = <i>x</i><sup>2</sup> + 2 for values of <i>x</i> between –3 and 3. You may use a table of values for <i>x</i> = –3, –2, –1, 0, 1, 2, 3 to help you.${PG([-3,3],[0,12],[],{u:22,label:'Empty grid, x from –3 to 3 and y from 0 to 12'})}`,NOMS],
[21,2,13,'',`A quadrilateral has an area of 5 cm<sup>2</sup>. It is enlarged by scale factor 4. Calculate the area of the enlarged quadrilateral.`,NOMS],
[22,3,15,'',`There are 20 children in Class A and 20 in Class B. The back-to-back stem-and-leaf diagram shows their test marks. The highest mark for Class B is <b>not</b> included.<div class="scrollx"><table class="dt"><tr><th>Class A</th><th></th><th>Class B</th></tr><tr><td></td><td>0</td><td>8 9</td></tr><tr><td>7 6 4</td><td>1</td><td>0 3 6 7 8 9</td></tr><tr><td>9 7 3 3 1</td><td>2</td><td>2 4 4 9</td></tr><tr><td>8 6 2 0 0 0</td><td>3</td><td>1 3 5 7 8</td></tr><tr><td>7 7 5 2</td><td>4</td><td>2 7</td></tr><tr><td>6 1</td><td>5</td><td></td></tr></table></div><p class="tiny">Key: 4 | 1 | 0 represents a mark of 14 in Class A and 10 in Class B</p>`+subs([['a','The range for Class A is the same as the range for Class B. Complete the diagram for Class B by writing in the highest mark. [2]'],['b','True or false?<br>(1) A total of 5 students in the two classes scored less than 15 marks.<br>(2) The modal mark for Class A is greater than the modal mark for Class B. [1]']]),NOMS],
[23,3,11,'',`Rectangle A and rectangle B each have a perimeter of 56 cm. For rectangle A, length : width = 5 : 2. The length of rectangle B is 2.5 cm <b>less</b> than the length of rectangle A. Calculate the ratio length : width for rectangle B. Give your answer in its simplest form.`,NOMS],
[24,3,9,'',`The term-to-term rule of a sequence is ‘multiply by 2’. The first term is <i>a</i>. The sum of the first term and the third term is 35. Work out the sum of the first <b>two</b> terms.`,NOMS],
[25,2,3,'3.1',`0.45 × 10<sup><i>p</i></sup> = 4500 and 5070 × 10<sup><i>q</i></sup> = 0.0507. Find the value of 0.038 ÷ 10<sup><i>p</i> + 2<i>q</i></sup>`,NOMS],
[26,3,5,'5.2',`A polygon has 7 sides. The mean of the 6 smallest angles is 115°. Calculate the size of the largest angle.`,NOMS],
[27,1,4,'4.1',`The solution, <i>x</i>, to the equation 4<i>x</i> = 12 – <i>px</i> is an integer. <i>p</i> is a positive integer. Find a possible value of <i>p</i>.`,NOMS]
]);

addPaper({id:'23O2',label:'October 2023',sess:'2023-10',p:2,calc:true,mins:60,noms:true,qp:'past-papers/cambridge/checkpoint/mathematics/2023/october/0862-mathematics-paper-2-october-2023.pdf'},[
[1,1,5,'5.3',`Draw a ring around the sum of the exterior angles of an equilateral triangle.<p class="m">120° &nbsp; 180° &nbsp; 360° &nbsp; 900°</p>`,NOMS],
[2,1,7,'',`Draw a ring around the unit that would be most suitable for measuring the mass of a ship.<p class="m">light year &nbsp; megabyte &nbsp; microgram &nbsp; tonne</p>`,NOMS],
[3,1,2,'2.2',`Mia says, ‘<i>y</i> is 3 more than <i>x</i> squared’. Write down a formula for <i>y</i> in terms of <i>x</i>.`,NOMS],
[4,2,9,'',`Here are the first five terms of a sequence: 11, 14, 19, 26, 35. Find the next two terms.`,NOMS],
[5,1,14,'',`Here is the net of a triangular prism, made from three rectangles and two right-angled triangles. The triangles have sides 5 cm, 12 cm and 13 cm, and the prism is 6 cm long. True or false?<br>(1) Three faces have the same area.<br>(2) The area of the largest face is 72 cm<sup>2</sup>.`,NOMS],
[6,2,13,'',`Point <i>A</i> has coordinates (1, 2). It is translated by the vector (3, 1) to give point <i>B</i>. Point <i>B</i> is then translated by the vector (0, –5) to give point <i>C</i>. Find the coordinates of <i>C</i>.<p class="tiny">In the paper the vectors are written in columns: 3 over 1, and 0 over –5.</p>`,NOMS],
[7,1,2,'2.2',`Small packets have 3 pencils and large packets have 5 pencils. Mike buys <i>m</i> small packets and <i>n</i> large packets. Altogether he buys 86 pencils. Draw a ring around the equation for this situation.<p class="m">3<i>m</i> + 5<i>n</i> = 86 &nbsp; <i>m</i> + <i>n</i> = 86 &nbsp; 8(<i>m</i> + <i>n</i>) = 86 &nbsp; 5<i>m</i> + 3<i>n</i> = 86</p>`,NOMS],
[8,2,10,'',`The graphs show the costs of different masses of strawberries and raspberries.${PD({x0:-6,w:447.3,h:240,g:[["n|k|1","M20.1 24.8L20.1 215.5L166.8 215.5M261.7 24.8L261.7 215.5L408.4 215.5M20.1 215.5L146.6 25.8M261.7 215.5L406.2 71.1M14 170.2L20.1 170.2M14 124.9L20.1 124.9M65.4 215.5L65.4 221.6M110.8 215.5L110.8 221.6M156.1 215.5L156.1 221.6M307 215.5L307 221.6M352.4 215.5L352.4 221.6M397.7 215.5L397.7 221.6M14 79.6L20.1 79.6M14 34.2L20.1 34.2M254.7 170.2L260.9 170.2M254.7 124.9L260.9 124.9M254.7 79.6L260.9 79.6M254.7 34.2L260.9 34.2"],["n|var(--line)|0.6","M20.1 170.2L166 170.2M20.1 124.9L166 124.9M20.1 79.6L166 79.6M20.1 34.2L166 34.2M65.4 215.5L65.4 24.8M110.8 215.5L110.8 24.8M156.1 215.5L156.1 24.8M261.7 170.2L408 170.2M261.7 124.9L408 124.9M261.7 79.6L408 79.6M261.7 34.2L408 34.2M307 215.5L307 24.8M352.4 215.5L352.4 24.8M397.7 215.5L397.7 24.8"],["k|n|0","M17.2 26.8L20.1 16L23 26.8L17.2 26.8M164.9 218.4L175.7 215.5L164.9 212.6L164.9 218.4M258.8 26.8L261.7 16L264.6 26.8L258.8 26.8M406.5 218.4L417.3 215.5L406.5 212.6L406.5 218.4"]],t:[[-1.9,83.8,13,"12"],[-1.9,38.5,13,"16"],[4.6,128.8,13,"8"],[4.6,174.2,13,"4"],[62.2,233.8,13,"1"],[107.5,233.8,13,"2"],[55.5,16,13,"Strawberries"],[152.8,233.8,13,"3"],[232.4,83.8,13,"150"],[232.4,38.5,13,"200"],[232.4,128.8,13,"100"],[238.9,174.2,13,"50"],[10.6,222.7,13,"0"],[252.4,222.7,13,"0"],[303.8,234.6,13,"5"],[345.9,234.6,13,"10"],[299.2,16,13,"Raspberries"],[391.2,234.6,13,"15"]]},'Two straight-line graphs of cost in dollars against mass in kg, for strawberries and for raspberries')}<p class="tiny">Across: mass (kg). Up: cost ($).</p>Find how much more 1 kg of raspberries costs than 1 kg of strawberries.`,NOMS],
[9,1,11,'',`It will take 5 workers 12 days to harvest some apples. Calculate how many workers are needed to harvest these apples in 4 days.`,NOMS],
[10,3,2,'2.3',`Complete each statement to make it true. <p class="m">${F(8,'4<i>x</i>')} = ${F('<i>x</i>','□')}<br><i>y</i><sup>11</sup> × □ = <i>y</i><sup>12</sup><br>(□)<sup>2</sup> = <i>w</i><sup>10</sup></p>`,NOMS],
[11,1,12,'',`A train company says the probability that a train arrives at a station on time is 0.85. Ahmed selects a random sample of 80 trains. Calculate the expected number of these trains that will arrive on time.`,NOMS],
[12,3,4,'4.3',subs([['a','Match the equivalent inequalities: <i>x</i> – 1 &gt; 2, &nbsp; 2<i>x</i> &gt; 2, &nbsp; '+F('<i>x</i>',2)+' &gt; 1 &nbsp; with &nbsp; <i>x</i> &gt; 1, &nbsp; <i>x</i> &gt; 2, &nbsp; <i>x</i> &gt; 3 [1]'],['b','Solve the inequality 11 – 2<i>x</i> ≤ 20 [2]']]),NOMS],
[13,1,10,'',`Here are four points: <i>A</i>(4, –6), <i>B</i>(–4, 5), <i>C</i>(–3, –2), <i>D</i>(–3, 2). Is the midpoint of each line segment above, on, or below the <i>x</i>-axis?<br>(1) <i>AB</i> &nbsp; (2) <i>CD</i>`,NOMS],
[14,1,3,'3.3',`When 80 is increased by <i>a</i>% the result is between 105 and 110. <i>a</i> is a multiple of 4. Find a possible value of <i>a</i>.`,NOMS],
[15,4,13,'',`The grid shows triangle P and triangle Q.${PG([0,12],[0,12],[['poly',[[7,8],[10,11],[10,8]]],['txt',[9.1,9],'P'],['poly',[[4,9],[1,12],[4,12]]],['txt',[3.1,11.1],'Q']],{u:24,label:'Triangle P with vertices (7, 8), (10, 11), (10, 8) and triangle Q with vertices (4, 9), (1, 12), (4, 12)'})}`+subs([['a','Describe fully the <b>single</b> transformation that maps triangle P onto triangle Q. [3]'],['b','Triangle R is congruent to triangle P. Triangle R maps onto itself when it is reflected in the line <i>y</i> = <i>x</i>. Draw a possible position for triangle R. [1]']]),NOMS],
[16,2,7,'',`The diagram shows two circles, each with centre <i>O</i>.${PD({w:213.2,h:201.2,g:[["n|k|1","M154.3 100.6C154.3 131.3 129.3 156.2 98.6 156.2C67.9 156.2 42.9 131.3 42.9 100.6C42.9 69.9 67.9 45 98.6 45C129.3 45 154.3 69.9 154.3 100.6ZM183.2 100.6C183.2 147.3 145.3 185.2 98.6 185.2C51.9 185.2 14 147.3 14 100.6C14 53.9 51.9 16 98.6 16C145.3 16 183.2 53.9 183.2 100.6Z"],["k|n|0","M100.3 100.6C100.3 101.5 99.6 102.3 98.6 102.3C97.6 102.3 96.9 101.5 96.9 100.6C96.9 99.6 97.6 98.9 98.6 98.9C99.6 98.9 100.3 99.6 100.3 100.6M105 102.2L100.3 100.6L104.1 97.3L105 102.2M149.6 93.9L153.4 90.7L148.7 89L149.6 93.9M159 92.4L154.3 90.7L158.1 87.5L159 92.4M178.7 88.8L182.5 85.6L177.8 83.9L178.7 88.8"],["n|k|0.5","M103.9 99.9L149.9 91.4M157.8 90.1L179 86.2"]],t:[[107.8,89.4,13,"11 cm"],[86.5,108.1,13,"O"],[151.3,80.6,13,"7 cm"]]},'Two circles with centre O: 11 cm from O to the smaller circle, and a further 7 cm out to the larger circle')}<p class="tiny">NOT TO SCALE</p>Show that the circumference of the larger circle is approximately 44 cm more than the circumference of the smaller circle.`,NOMS],
[17,3,15,'',`The table shows the ages of 100 runners.<div class="scrollx"><table class="dt"><tr><th>Age (<i>A</i>, years)</th><th>Frequency</th></tr><tr><td>20 ≤ <i>A</i> &lt; 30</td><td>34</td></tr><tr><td>30 ≤ <i>A</i> &lt; 40</td><td>18</td></tr><tr><td>40 ≤ <i>A</i> &lt; 50</td><td>28</td></tr><tr><td>50 ≤ <i>A</i> &lt; 60</td><td>20</td></tr></table></div>Calculate an estimate of the mean age of these runners.`,NOMS],
[18,1,10,'',`A teacher asks three students for the equations of two lines with a <b>positive</b> gradient. Is each student's answer correct?<br>Chen: <i>y</i> = <i>x</i> + 8 and <i>y</i> = 2<i>x</i> – 3<br>Eva: <i>y</i> = 4 – <i>x</i> and <i>y</i> = 7 – 2<i>x</i><br>Lily: <i>y</i> = 3<i>x</i> and <i>y</i> = ${F(1,2)}<i>x</i>`,NOMS],
[19,5,5,'5.5',`A shape is formed from a right-angled triangle <i>ABC</i> and a semicircle with diameter <i>CB</i>. <i>AC</i> = <i>CB</i> = 6 cm, and the right angle is at <i>C</i>.`+subs([['a','Find the area of the whole shape. [3]'],['b','Calculate the length of <i>AB</i>. [2]']]),NOMS],
[20,2,15,'',`Anastasia asks the audience of a film if they liked it or did not like it. The compound bar chart shows her results.${PD({x0:-8,w:400,h:330,g:[["#d8d9da|n|0","M49.9 307.5L104.5 307.5L104.5 48.4L49.9 48.4ZM159 307.5L213.6 307.5L213.6 157.5L159 157.5ZM280.4 103.2L306.7 103.2L306.7 76.9L280.4 76.9Z"],["k|n|0","M49.9 130.2L104.5 130.2L104.5 48.4L49.9 48.4ZM159 198.4L213.6 198.4L213.6 157.5L159 157.5ZM25.6 26.9L22.7 16L19.8 26.9L25.6 26.9M280.4 62.5L306.7 62.5L306.7 36.2L280.4 36.2Z"],["n|k|1","M104.5 48.4L49.9 48.4L49.9 307.5L104.5 307.5ZM213.6 157.5L159 157.5L159 307.5L213.6 307.5ZM240.8 307.5L22.7 307.5L22.7 24.9M14 34.7L22.7 34.7M14 62L22.7 62M14 89.3L22.7 89.3M14 116.6L22.7 116.6M14 143.8L22.7 143.8M14 171.1L22.7 171.1M14 198.4L22.7 198.4M14 225.7L22.7 225.7M14 252.9L22.7 252.9M14 280.2L22.7 280.2M306.7 62.5L280.4 62.5L280.4 36.2L306.7 36.2ZM306.7 103.2L280.4 103.2L280.4 76.9L306.7 76.9Z"]],t:[[-1.1,284.4,13,"10"],[-1.1,257.1,13,"20"],[-1.1,229.9,13,"30"],[-1.1,202.6,13,"40"],[-1.1,175.4,13,"50"],[-1.1,148.1,13,"60"],[-1.1,120.9,13,"70"],[-1.1,93.7,13,"80"],[-1.1,66.4,13,"90"],[-1.1,39,13,"100"],[5.4,310.4,13,"0"],[280.4,26.5,13,"Key:"],[312,52.8,13,"did not like"],[312,93.7,13,"liked"],[55,324,13,"Adults"],[160,324,13,"Children"]]},'Compound bar chart of frequency for adults and children, split into liked and did not like')}Show that 30% of people in the audience did <b>not</b> like the film.`,NOMS],
[21,2,3,'3.4',subs([['a','The distance between two cities is 17 000 km correct to the nearest 1000 km. Complete: 16 500 km ≤ distance &lt; …… km [1]'],['b','The mass of a bag is 1.00 kg correct to 2 decimal places. Find the lower limit of the mass. [1]']]),NOMS],
[22,3,14,'',`A solid cylinder has a height of 18 cm. Its curved surface area is 845 cm<sup>2</sup>. Find the area of the top of the cylinder.`,NOMS],
[23,3,2,'2.4',`Find the values of the integers <i>a</i> and <i>b</i> when <p class="m">(<i>x</i> – 5)(<i>x</i> + 5) + <i>ax</i> = (<i>x</i> – 3)(<i>x</i> + 12) + <i>b</i></p>`,NOMS],
[24,4,12,'',`Rajiv and Safia each have a bag containing only red and blue counters. They each take one counter at random from their own bag. The probability that Rajiv picks red is 0.6. The probability that they <b>both</b> pick red is 0.18. Find the probability that they both pick a <b>blue</b> counter. You may draw a tree diagram to help you.`,NOMS]
]);

const PAT24=(()=>{const C=(x,y)=>`M${x+5.3} ${y}A5.3 5.3 0 1 0 ${x-5.3} ${y}A5.3 5.3 0 1 0 ${x+5.3} ${y}Z`;let w='',b='';
 const grid=(xs,ys,bx,by)=>{for(const x of xs)for(const y of ys){if(x===bx&&y===by)b+=C(x,y);else w+=C(x,y);}};
 grid([272.5,284.7,296.9,309],[67,54.9,42.7,30.5],309,30.5);b+=C(318.3,21.3);
 grid([189.8,202,214.1],[67,54.9,42.7],214.1,42.7);b+=C(223.4,33.5);
 grid([97.8,110],[67.8,55.7],110,55.7);b+=C(119.2,46.4);
 b+=C(19.2,67.6)+C(28.4,58.4);
 return PD({w:340,h:100,g:[["#ffffff|k|1",w],["k|k|1",b]],t:[[2,92,12,"Pattern 1"],[84,92,12,"Pattern 2"],[180,92,12,"Pattern 3"],[268,92,12,"Pattern 4"]]},'Patterns 1 to 4 of white and black counters');})();
addPaper({id:'24J1',label:'April 2024',sess:'2024-04',p:1,calc:false,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2024/june/04_0862_01_8RP_AFP_tcm143-712734.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2024/june/04_0862_01_MS_6RP_AFP_tcm143-712732.pdf'},[
[1,1,4,'4.3',`Youssef thinks of a number, <i>n</i>. He adds 3. His answer is greater than or equal to –5 and less than 17. Write the correct inequality signs.<p class="m">–5 …… <i>n</i> + 3 …… 17</p>`,`–5 ≤ <i>n</i> + 3 &lt; 17`],
[2,1,1,'1.3',`Write the value of <i>w</i>. <p class="m">${F(1,'200<sup><i>w</i></sup>')} = 200<sup>–3</sup></p>`,`<i>w</i> = 3`],
[3,2,4,'4.2',`Solve the simultaneous equations. <p class="m"><i>x</i> – 2<i>y</i> = 2<br>5<i>x</i> + 2<i>y</i> = 58</p>`,`<i>x</i> = 10, <i>y</i> = 4. 1 mark for one correct value or a correct method to eliminate one variable`],
[4,1,5,'5.3',`Find the exterior angle of a regular 10-sided polygon.`,`36°`],
[5,1,9,'',`Here is a sequence of calculations.<p class="m">1 × 7 – 2 × 1 = 5<br>3 × 8 – 4 × 2 = 16<br>5 × 9 – 6 × 3 = 27<br>7 × 10 – 8 × 4 = 38<br>9 × 11 – 10 × 5 = 49</p>Complete the next calculation: 11 × 12 – …… × …… = ……`,`11 × 12 – 12 × 6 = 60`],
[6,1,14,'',`A regular polygon has <i>k</i> lines of symmetry. Tick the correct statement about its order of rotational symmetry.<br>(1) The order is 1<br>(2) The order is clockwise<br>(3) The order is <i>k</i><br>(4) The order is <i>k</i> + 1`,`(3) The order of rotational symmetry is <i>k</i>`],
[7,3,10,'',subs([['a','Mike and Pierre each write the equations of two lines that have a positive <i>y</i>-intercept. Is each student correct?<br>Mike: <i>y</i> = –<i>x</i> + 3 and <i>y</i> = 2 – <i>x</i><br>Pierre: <i>y</i> = <i>x</i> + 0.5 and <i>y</i> = 7 – 5<i>x</i> [1]'],['b','The equation of a line is 7 = 3<i>x</i> + <i>y</i>. Find the gradient and the <i>y</i>-intercept. [2]']]),subs([['a','Mike: correct. Pierre: correct. (Both for the mark.)'],['b','Gradient –3, <i>y</i>-intercept 7 (1 mark each)']])],
[8,1,7,'',`Is each conversion correct or not correct?<br>(1) 60 nm = 6 mm<br>(2) 2000 GB = 2 MB`,`(1) not correct, (2) not correct (both for the mark)`],
[9,1,4,'4.3',`Represent –2 &lt; <i>x</i> ≤ 4 on a number line from –5 to 6.`,`An open (empty) circle at –2, a filled circle at 4, and a line joining them`],
[10,4,5,'5.0',`The diagram shows a shape made with three identical rhombuses.${PD({w:183.6,h:193,g:[["n|k|1","M107 116.4L153.6 96.6L107.1 76.8L60.6 96.5L107 116.4ZM20.1 126.9L14 177L54.4 146.7L60.6 96.5L20.1 126.9ZM54.5 46.4L14.1 16L20.2 66.1L60.6 96.5L54.5 46.4Z"],["n|k|0.5","M42.8 155.2C40.5 152.5 39.2 149 39.2 145.2C39.2 136.4 46.3 129.3 55.1 129.3C55.4 129.3 55.8 129.3 56.2 129.3"],["n|k|0.7","M57.3 69.2C58.4 69.1 59.5 69 60.6 69C72 69 81.8 75.9 86 85.8M38.6 113C35.1 108.4 33.1 102.7 33.1 96.5C33.1 90.4 35.1 84.7 38.6 80.1M86 107.3C81.8 117.1 72 124.1 60.6 124.1C59.5 124.1 58.3 124 57.2 123.9"]],t:[[60.6,85.1,13,"70°"],[61,116.9,13,"70°"],[42.4,145.4,13,"x°"],[34.7,102,13,"70°"]]},'Three identical rhombuses meeting at a point, with three angles of 70° between them and angle x° inside one rhombus')}<p class="tiny">NOT TO SCALE</p>Find the value of <i>x</i>.`,`<i>x</i> = 130. 2 marks for (360 – 3 × 70) ÷ 3 = 50; 1 mark for 360 – 3 × 70 = 150; and 1 mark for 180 – 50`],
[11,4,15,'',`Gabriella measures the heights of 11 indoor plants and 12 outdoor plants. For the outdoor plants: modal height 39 cm, minimum height 17 cm, range 26 cm.<div class="scrollx"><table class="dt"><tr><th>Indoor</th><th></th><th>Outdoor</th></tr><tr><td>9 8 7</td><td>0</td><td></td></tr><tr><td>9 9 5 4</td><td>1</td><td></td></tr><tr><td>9 8 6</td><td>2</td><td>3 7 7</td></tr><tr><td>0</td><td>3</td><td>4 5 8 9</td></tr><tr><td></td><td>4</td><td>1</td></tr></table></div><p class="tiny">Key: 6 | 2 | 3 represents an indoor height of 26 cm and an outdoor height of 23 cm.</p>`+subs([['a','Use the information to complete the outdoor side of the stem-and-leaf diagram. [3]'],['b','Calculate the range of heights for the indoor plants. [1]']]),subs([['a','Add exactly four values: 7 in the 1 row (17), two more 9s in the 3 row (39 and 39), and 3 in the 4 row (43). 1 mark for 17 as the minimum, 1 mark for a highest value 26 more than the lowest, 1 mark for the two 39s'],['b','23 cm']])],
[12,2,2,'2.1',`Work out the value of <p class="m">${F('<i>n</i><sup>4</sup> + 29','<i>n</i> + 7')}</p> when <i>n</i> = 3`,`11. 1 mark for 81 or 110`],
[13,2,1,'1.2',subs([['a','Write 62 000 in standard form. [1]'],['b','Write 8.1 × 10<sup>–3</sup> as an ordinary number. [1]']]),subs([['a','6.2 × 10<sup>4</sup>'],['b','0.0081']])],
[14,1,7,'',`The diagram shows a shape made from 6 congruent equilateral triangles and a regular hexagon.${PD({w:160.2,h:132.7,g:[["#c4c5c7|n|0","M101.2 83.2L130.2 66.4L101.2 49.6M72.1 32.8L43.1 16L43.1 49.6M72.1 32.8L101.2 16L101.2 49.6"],["n|k|1","M44.3 48.9L43.1 49.6L43.1 51M43.1 53.8L43.1 80.3M43.1 81.7L43.1 83.2L44.3 83.9M46.7 85.3L69.7 98.5M70.9 99.2L72.1 99.9L73.3 99.2M75.8 97.8L98.7 84.6M99.9 83.9L101.2 83.2L101.2 81.7M101.2 78.9L101.2 52.4M101.2 51L101.2 49.6L99.9 48.9M97.5 47.5L74.6 34.2M73.3 33.5L72.1 32.8L70.9 33.5M68.5 34.9L45.5 48.2M101.2 83.2L130.2 66.4L101.2 49.6M72.1 32.8L43.1 16L43.1 49.6M43.1 83.2L43.1 116.7L72.1 99.9M43.1 83.2L14 66.4L43.1 49.6M72.1 32.8L101.2 16L101.2 49.6M101.2 83.2L101.2 116.7L72.1 99.9"]],t:[]},'A regular hexagon with six equilateral triangles around it; three of the triangles are shaded')}The regular hexagon has an area of 140 cm<sup>2</sup>. Calculate the shaded area.`,`70 cm<sup>2</sup>`],
[15,4,15,'',`The table shows the mass of each of 23 boxes.<div class="scrollx"><table class="dt"><tr><th>Mass (<i>m</i> kg)</th><td>4 ≤ <i>m</i> &lt; 8</td><td>8 ≤ <i>m</i> &lt; 12</td><td>12 ≤ <i>m</i> &lt; 16</td><td>16 ≤ <i>m</i> &lt; 20</td><td>20 ≤ <i>m</i> &lt; 24</td></tr><tr><th>Frequency</th><td>8</td><td>7</td><td>3</td><td>2</td><td>3</td></tr></table></div>`+subs([['a','Draw a frequency polygon to show this information.'+PG([4,24],[0,10],[],{u:14,xs:4,xl:'m',yl:'f',label:'Empty grid: mass from 4 to 24 kg, frequency from 0 to 10'})+'[3]'],['b','Draw a ring around the interval that contains the median mass: 4 ≤ <i>m</i> &lt; 8 &nbsp; 8 ≤ <i>m</i> &lt; 12 &nbsp; 12 ≤ <i>m</i> &lt; 16 &nbsp; 16 ≤ <i>m</i> &lt; 20 &nbsp; 20 ≤ <i>m</i> &lt; 24 [1]']]),subs([['a','Straight lines joining (6, 8), (10, 7), (14, 3), (18, 2) and (22, 3). 1 mark for four points at the correct masses (midpoints), 1 mark for four at the correct heights'],['b','8 ≤ <i>m</i> &lt; 12']])],
[16,2,8,'',`${F(1,9)} = 0.1̇. Use this fact to convert ${F(7,9)} to a decimal. Give your answer correct to 3 decimal places.`,`0.778. 1 mark for 0.7̇ (0.777…) seen`],
[17,4,9,'',`Jamila makes this sequence of patterns using white and black counters.${PAT24}`+subs([['a','Complete: The number of white counters in pattern 4 is 15. The number in pattern 5 is ……. The number in pattern 100 is ……. [2]'],['b','Write an expression, in terms of <i>n</i>, for the <b>total</b> number of counters in pattern <i>n</i>. [2]']]),subs([['a','24 and 9999 (1 mark each)'],['b','<i>n</i><sup>2</sup> + 1. 1 mark for any quadratic expression']])],
[18,2,1,'1.2',`Is each calculation equivalent to 37 × 10<sup>–3</sup> or not?<br>(1) 3.7 × 0.01<br>(2) 3.7 × 10<sup>–2</sup><br>(3) 3.7 × 10<sup>–4</sup><br>(4) 37 ÷ 10<sup>3</sup>`,`(1) equivalent, (2) equivalent, (3) not equivalent, (4) equivalent. 1 mark for three correct`],
[19,2,10,'',`Point <i>A</i> lies on the <i>y</i>-axis and point <i>B</i> lies on the <i>x</i>-axis.${PD({w:228.7,h:143,g:[["n|k|1","M17.3 21.7L17.3 123.7L193 123.7M17.3 48.4L168.5 123.7M89.1 81.1L84.8 85.3M89.1 85.3L84.8 81.1M19.4 46.3L15.1 50.5M19.4 50.5L15.1 46.3M129.6 101.2L125.3 105.5M129.6 105.5L125.3 101.2M170.6 121.5L166.3 125.8M170.6 125.8L166.3 121.5"],["k|n|0","M14 25.1L17.3 16L20.6 25.1L19.9 24.9C18.2 24.4 16.4 24.4 14.6 24.9L14 25.1M189.6 127L198.7 123.7L189.6 120.4L189.7 121C190.2 122.8 190.2 124.6 189.7 126.3L189.6 127"]],t:[[9.3,15.7,13,"y"],[195.1,134.2,13,"x"],[82.2,78.4,13,"M"],[9.8,133.6,13,"0"],[128.1,98,13,"P = (60, 11)"],[168.5,136.5,13,"B"],[5.7,48.4,13,"A"]]},'A line from A on the y-axis to B on the x-axis, with midpoint M and point P = (60, 11)')}<p class="tiny">NOT TO SCALE</p><i>M</i> is the midpoint of <i>AB</i>. <i>P</i> is the midpoint of <i>MB</i>. Find the coordinates of <i>A</i> and of <i>B</i>.`,`<i>A</i> = (0, 44), <i>B</i> = (80, 0). 1 mark for <i>A</i> or <i>B</i> correct, or <i>M</i> = (40, 22)`],
[20,2,1,'1.1',`<i>x</i> is an integer and 1 &lt; <sup>3</sup>${SQ('<i>x</i>')} &lt; 2. Complete: One possible value of <i>x</i> is ……. There is a total of …… possible values of <i>x</i>.`,`Any one of 2, 3, 4, 5, 6 or 7; and 6 (1 mark each)`],
[21,2,10,'',`Point <i>P</i> lies on the line <i>y</i> = 5 – 2<i>x</i>. The <i>x</i>-coordinate of <i>P</i> is a negative integer. The <i>y</i>-coordinate of <i>P</i> is a prime number. Find a possible pair of coordinates for <i>P</i>.`,`For example (–1, 7), (–3, 11), (–4, 13) or (–6, 17). 1 mark for a point on the line meeting one of the other conditions, such as (–2, 9) or (1, 3)`],
[22,4,8,'',`Work out. Give your answer as a mixed number in its simplest form. <p class="m">${F(8,9)} + 1${F(1,3)} ÷ 4${F(4,5)}</p>`,`1${F(1,6)}. 1 mark for ${F(4,3)} or ${F(24,5)}; 1 mark for ${F(4,3)} × ${F(5,24)}; 1 mark for a correct common denominator such as ${F(16,18)} + ${F(5,18)}. (${F(25,54)} from working left to right scores 2.)`],
[23,3,13,'',`A square has a side length of <i>x</i> cm. Mia enlarges it by increasing each side length by 200%.`+subs([['a','The side length of her enlarged square is <i>kx</i> cm. Draw a ring around the value of <i>k</i>: 2 &nbsp; 3 &nbsp; 4 &nbsp; 200 &nbsp; 300 [1]'],['b','Find the percentage increase in the area of the square. [2]']]),subs([['a','3'],['b','800%. 1 mark for 9<i>x</i><sup>2</sup>']])]
]);

addPaper({id:'24J2',label:'April 2024',sess:'2024-04',p:2,calc:true,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2024/june/04_0862_02_8RP_AFP_tcm143-712735.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2024/june/04_0862_02_MS_7RP_AFP_tcm143-712733.pdf'},[
[1,1,11,'',`It will take 7 workers 6 days to pick some mangoes. Calculate how many workers are needed to pick these mangoes in 3 days.`,`14`],
[2,1,1,'1.1',`Calculate ${SQ('54 ÷ 6')}`,`3`],
[3,2,3,'3.3',`The mass of a baby is 4 kg. Each month the mass increases by 15% of its mass from the previous month. Find the mass of the baby after 2 months.`,`5.29 kg. 1 mark for 4 × 1.15<sup>2</sup> or 4.6 seen`],
[4,1,12,'',`In a game Oliver can lose, draw or win. The probability he loses is 50%. The probability he draws is 20%. Work out the probability he wins.`,`30%`],
[5,1,12,'',`Anastasia has four fair spinners, A, B, C and D.${PD({w:448.4,h:122,g:[["n|k|1","M91.7 59.2C91.7 80.6 74.3 98 52.8 98C31.4 98 14 80.6 14 59.2C14 37.7 31.4 20.4 52.8 20.4C74.3 20.4 91.7 37.7 91.7 59.2ZM200.7 59C200.7 80.4 183.3 97.8 161.9 97.8C140.4 97.8 123 80.4 123 59C123 37.6 140.4 20.2 161.9 20.2C183.3 20.2 200.7 37.6 200.7 59ZM280.9 96.5C260.2 102.1 238.9 89.9 233.2 69.2C227.6 48.6 239.8 27.2 260.5 21.6C281.2 16 302.5 28.1 308.2 48.8C313.8 69.5 301.6 90.8 280.9 96.5ZM418.4 59C418.4 80.4 401 97.8 379.5 97.8C358.1 97.8 340.7 80.4 340.7 59C340.7 37.6 358.1 20.2 379.5 20.2C401 20.2 418.4 37.6 418.4 59ZM14 59.2L91.7 59.2M52.8 20.4L52.8 98M123 59L161.9 59M340.7 59L379.5 59M181.7 25.6L161.9 59M180.6 93L161.9 59M260.5 21.6L270.7 59M308.2 69.3L270.7 59M242.8 86L270.7 59M369.3 21.6L379.5 59M411.5 37L379.5 59M411.7 80.8L379.5 59M368.7 96.3L379.5 59"]],t:[[35.1,47.1,13,"1"],[64.9,47.1,13,"2"],[147.9,46.2,13,"2"],[244.9,56.8,13,"2"],[148.9,80.7,13,"1"],[385.5,41.4,13,"1"],[401.6,63.4,13,"2"],[384.6,85.8,13,"3"],[356.8,77.7,13,"4"],[356,47.8,13,"5"],[273,83.4,13,"4"],[180.1,62.3,13,"3"],[276.6,45,13,"3"],[35.1,79.1,13,"4"],[64.9,79.1,13,"3"],[48.5,117.5,13,"A"],[157.5,117.5,13,"B"],[266.4,117.5,13,"C"],[374.8,117.5,13,"D"]]},'Four spinners A, B, C and D, each divided into numbered sections')}She spins one of the spinners 1200 times and gets an even number 486 times. Write down the letter of the spinner she is most likely to have used.`,`D`],
[6,3,9,'',`Here is a mapping diagram for the function <i>y</i> = 4<i>x</i><sup>2</sup>. Complete it with three different values: <i>x</i> = 10 → <i>y</i> = ……; <i>x</i> = …… → <i>y</i> = 100; <i>x</i> = …… → <i>y</i> = 100`,`400; 5 and –5 (1 mark each; 5 and –5 in either order)`],
[7,2,8,'',`Here is a calculation. <p class="m">1.5 × 1.5 × 28 = ${F('<i>a</i>',2)} × ${F('<i>a</i>',2)} × 28 = <i>a</i> × <i>a</i> × <i>b</i></p>Find the value of <i>a</i> and the value of <i>b</i>.`,`<i>a</i> = 3 (or –3), <i>b</i> = 7 (1 mark each)`],
[8,1,6,'6.0',`Carlos sells previously owned clothes. He will ask customers one question.<br>A: On a scale of 1 to 10, what number would you choose to represent the condition of the clothes?<br>B: Which word(s) would you choose: very poor, average or excellent?<br>Carlos wants to work out a <b>mean</b> value. Which question should he ask, and why?<br>(1) Question A because it asks for quantitative data<br>(2) Question A because it asks for qualitative data<br>(3) Question B because it asks for quantitative data<br>(4) Question B because it asks for qualitative data`,`(1) Question A, because it asks for quantitative data`],
[9,1,13,'',`Yuri enlarges square <i>ABCD</i> by a scale factor of 2.${PG([0,5],[0,5],[['poly',[[2,2],[2,4],[4,4],[4,2]]],['pt',[2,2],'A'],['pt',[2,4],'B'],['pt',[4,4],'C'],['pt',[4,2],'D']],{u:28,label:'Square with A(2, 2), B(2, 4), C(4, 4), D(4, 2)'})}Point <i>A</i> does <b>not</b> move when the square is enlarged. Draw a ring around the centre of enlargement.<p class="m">(0, 0) &nbsp; (2, 2) &nbsp; (2, 4) &nbsp; (4, 2) &nbsp; (4, 4)</p>`,`(2, 2)`],
[10,3,14,'',`A solid metal cylinder has a radius of 4.1 cm and a height of 7 cm. It is melted and the metal is made into cubes with a side length of 2 cm. Calculate the number of <b>whole</b> cubes that are made.`,`46. 2 marks for π × 4.1<sup>2</sup> × 7 ÷ 2<sup>3</sup>; 1 mark for π × 4.1<sup>2</sup> × 7 (369 to 370) or 2<sup>3</sup> = 8`],
[11,2,15,'',`A pie chart shows the types of pizza sold in a restaurant: meat 40°, cheese 60°, vegetable 110°, tomato 150°. A total of 324 pizzas are sold. Mia says, ‘20 more cheese pizzas are sold than meat pizzas.’ Is Mia correct? Show your working.`,`Not correct, with working, for example: cheese ${F(60,360)} × 324 = 54 and meat ${F(40,360)} × 324 = 36, so 18 more. (Or: 324 pizzas is not 360, so 1° is not 1 pizza.) 1 mark for ${F(324,360)} (0.9 pizzas per degree) or similar`],
[12,1,2,'2.2',`A right-angled triangle has its two shorter sides both <i>y</i> cm. Find an expression, in terms of <i>y</i>, for the area of the triangle.`,`${F('<i>y</i><sup>2</sup>',2)} cm<sup>2</sup> (accept 0.5<i>y</i><sup>2</sup>)`],
[13,2,5,'5.2',`A polygon has 7 sides. The 6 largest interior angles add up to 855°. Calculate the size of the smallest interior angle.`,`45°. 1 mark for (7 – 2) × 180 = 900`],
[14,2,4,'4.1',`Solve. <p class="m">${F(56,'<i>y</i> + 1')} = 8</p>`,`<i>y</i> = 6. 1 mark for 56 = 8(<i>y</i> + 1) or 7 = <i>y</i> + 1`],
[15,2,10,'',`A straight-line graph shows the exchange rate between US dollars and Japanese yen. It starts at 0 and passes through (25, 3300). Angelique changes $40 into Japanese yen. Calculate how many yen she receives.`,`¥5280. 1 mark for $1 = ¥132, or ${F(3300,25)}`],
[16,2,13,'',`Triangle <i>ABC</i> is translated by the vector (2, 1) to make triangle <i>DEF</i>. Then triangle <i>DEF</i> is translated by the vector (–3, 7) to make triangle <i>GHI</i>. Describe fully the <b>single</b> transformation that maps <i>ABC</i> onto <i>GHI</i>.<p class="tiny">In the paper the vectors are written in columns: 2 over 1, and –3 over 7.</p>`,`Translation by the vector (–1, 8), that is 1 left and 8 up. 1 mark for translation or for the vector`],
[17,1,5,'5.4',`Rajiv bisects an angle, but arcs are missing from his construction. Construct the missing arcs accurately.<p class="tiny">Use the printed paper and compasses.</p>`,`Two intersecting arcs of the same radius, drawn from the points where the first arc crosses the arms, meeting on the bisector`],
[18,2,11,'',`The ratio of the angles in a triangle is 5 : 8 : 3. Is the triangle right-angled or not right-angled? Show your working.`,`Right-angled: 180 ÷ (5 + 8 + 3) × 8 = 90 (the angles are 56.25°, 90° and 33.75°). 1 mark for ${F(180,16)} = 11.25 or similar`],
[19,3,10,'',`Complete the table of values for 3<i>y</i> + 5<i>x</i> = 60, then draw the graph.<div class="scrollx"><table class="dt"><tr><th><i>x</i></th><td>0</td><td>6</td><td>……</td></tr><tr><th><i>y</i></th><td>……</td><td>……</td><td>0</td></tr></table></div>${PG([0,16],[0,22],[],{u:12,xs:2,ys:2,label:'Empty grid, x from 0 to 16 and y from 0 to 22'})}`,`Table: <i>y</i> = 20, <i>y</i> = 10, <i>x</i> = 12. A ruled line from (0, 20) to (12, 0). 2 marks for the table (1 mark for one value) and 1 mark for the line`],
[20,1,7,'',`A semicircle has a radius of 3 cm. Tick the area of the semicircle correct to the nearest cm<sup>2</sup>.<p class="m">14 cm<sup>2</sup> &nbsp; 19 cm<sup>2</sup> &nbsp; 28 cm<sup>2</sup> &nbsp; 57 cm<sup>2</sup></p>`,`14 cm<sup>2</sup>`],
[21,1,10,'',`Here is a table of values for points that all lie on the same straight line.<div class="scrollx"><table class="dt"><tr><th><i>x</i></th><td>5</td><td>6</td><td>7</td><td>11</td><td>14</td></tr><tr><th><i>y</i></th><td>27</td><td>32</td><td>37</td><td>57</td><td>……</td></tr></table></div>Complete the table.`,`72`],
[22,2,4,'4.3',`Solve the inequality. <p class="m">2<i>x</i> + 20 ≤ 16</p>`,`<i>x</i> ≤ –2. 1 mark for 2<i>x</i> ≤ 16 – 20 or better (the answer –2 or <i>x</i> = –2 scores 1)`],
[23,3,2,'2.4',`Expand and simplify. <p class="m"><i>x</i>(<i>x</i> + 4) + (<i>x</i> – 3)(<i>x</i> + 5)</p>`,`2<i>x</i><sup>2</sup> + 6<i>x</i> – 15. 1 mark for <i>x</i><sup>2</sup> + 4<i>x</i>, and 1 mark for three correct terms out of <i>x</i><sup>2</sup>, –3<i>x</i>, 5<i>x</i>, –15`],
[24,3,4,'4.1',`The formula <i>f</i> = ${F('9<i>c</i>',5)} + 32 converts <i>c</i> °C to <i>f</i> °F. The approximate formula <i>f</i> = 2<i>c</i> + 30 is also used. Mike says, ‘There is a value of <i>c</i> where these two formulae give an equal value of <i>f</i>.’ Find the value of <i>c</i> to show that Mike is correct.`,`<i>c</i> = 10. 1 mark for ${F('9<i>c</i>',5)} + 32 = 2<i>c</i> + 30, and 1 mark for a correct first step such as 9<i>c</i> + 160 = 10<i>c</i> + 150`],
[25,3,12,'',`Safia has two bags, each containing red and green sweets only. She takes one sweet at random from each bag. P(red from the first bag) = 0.3. P(red from both bags) = 0.12. Complete the five missing probabilities on the tree diagram.<div class="scrollx"><table class="dt"><tr><th>First bag</th><th>Second bag</th></tr><tr><td>red 0.3</td><td>red …… / green ……</td></tr><tr><td>green ……</td><td>red …… / green ……</td></tr></table></div>`,`First bag green 0.7. After red: red 0.4, green 0.6. After green: red 0.4, green 0.6. 1 mark for either 0.4, and 1 mark for any pair of branches adding to 1`],
[26,4,5,'5.5',`The diagram shows a garden in the shape of a hexagon.${PD({w:208.6,h:155.7,g:[["n|k|0.5","M27.2 29.6L14 29.6L14 16.3L27.2 16.3ZM27.2 139.6L14 139.6L14 126.4L27.2 126.4ZM117.1 139.7L103.9 139.7L103.9 126.4L117.1 126.4ZM130.5 111.6L117.2 111.6L117.2 98.4L130.5 98.4Z"],["n|k|1","M178.6 98.4L116.8 16L14 16L14 139.6L117.3 139.6L117.3 98.4L178.6 98.4Z"]],t:[[122.3,125,12,"8 m"],[18,80,12,"20 m"],[54.8,11.5,12,"16 m"],[53.9,151.2,12,"16 m"],[144.4,112,12,"9 m"],[150,30,12,"NOT TO"],[150,44,12,"SCALE"]]},'Hexagon-shaped garden with sides 16 m, 20 m, 16 m, 8 m, 9 m and one sloping side')}Eva builds a fence along all 6 sides. The fence costs $23 per metre. Calculate the total cost.`,`$1932. 2 marks for the sloping side 15 m (or a perimeter of 84 m); 1 mark for 9<sup>2</sup> + (20 – 8)<sup>2</sup>; and 1 mark for your perimeter × 23`]
]);

addPaper({id:'24O1',label:'October 2024',sess:'2024-10',p:1,calc:false,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2024/october/10_0862_01_7RP_AFP_tcm143-725669.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2024/october/10_0862_01_MS_6RP_AFP_tcm143-725667.pdf'},[
[1,1,2,'2.2',`Safia has this rule: start with the number <i>n</i>, then cube the number, then multiply by 7. Write down an algebraic expression for the rule in terms of <i>n</i>.`,`7<i>n</i><sup>3</sup>`],
[2,2,1,'1.3',`Write the correct index in each box. <p class="m">${F(1,'5<sup>3</sup>')} = 5<sup>□</sup> &nbsp;&nbsp;&nbsp; 6<sup>5</sup> × 6<sup>–3</sup> = 6<sup>□</sup></p>`,`–3 and 2 (1 mark each)`],
[3,2,5,'5.3',`A polygon has 5 sides. It has 4 exterior angles each measuring 75°. Work out the size of the 5th exterior angle.`,`60°. 1 mark for 4 × 75 = 300`],
[4,2,13,'',`The diagram shows a quadrilateral on a coordinate grid.${PG([-8,14],[-5,10],[['poly',[[4,5],[8,5],[8,2],[2,3]]]],{u:15,label:'Quadrilateral with vertices (4, 5), (8, 5), (8, 2) and (2, 3)'})}Draw the image of the quadrilateral after an enlargement, scale factor 3, centre (5, 4).`,`The image has vertices (2, 7), (11, 7), (11, –2) and (–4, 1). 1 mark for two or three correct vertices, or the correct size and shape in the wrong place`],
[5,2,9,'',`The first term of a sequence is 3. The term-to-term rule is ‘square then subtract 5’. Find the 3rd term.`,`11. 1 mark for the 2nd term = 4 (3<sup>2</sup> – 5)`],
[6,1,10,'',`A distance–time graph for a journey is a straight line from 0 km at 08:00 to 60 km at 11:00. Calculate the speed for this journey in km/h.`,`20 km/h`],
[7,2,14,'',`A prism has a cross-section that is a regular pentagon.`+subs([['a','Find the number of planes of symmetry of this prism. [1]'],['b','The prism has a length of 15 cm. The area of the cross-section is 10 cm<sup>2</sup>. Calculate the volume of the prism. [1]']]),subs([['a','6'],['b','150 cm<sup>3</sup>']])],
[8,1,7,'',`Write these lengths in order of size, starting with the smallest.<p class="m">70 cm &nbsp;&nbsp; 500 nm &nbsp;&nbsp; 0.4 m</p>`,`500 nm, 0.4 m, 70 cm`],
[9,2,7,'',`The diagram shows a shape made by joining a semicircle to a right-angled triangle. The diameter of the semicircle is 22 cm. The perpendicular sides of the triangle are 22 cm and 31 cm.${PD({w:307.2,h:165,g:[["n|k|0.5","M134.2 51.9L134.2 59.6L141.9 59.6M75 49.3L136.7 49.3M148.4 149.8L148.4 56.4"],["k|n|0","M75.9 50.7L70.5 49.3L75.9 47.8L75.9 50.7M135.7 50.7L141.1 49.3L135.7 47.8L135.7 50.7M149.9 148.8L148.4 154.2L147 148.8L149.9 148.8M149.9 57.4L148.4 51.9L147 57.4L149.9 57.4M107.2 51.9C107.2 52.7 106.5 53.4 105.7 53.4C105 53.4 104.3 52.7 104.3 51.9C104.3 51.2 105 50.5 105.7 50.5C106.5 50.5 107.2 51.2 107.2 51.9"],["n|k|1","M70.1 51.9C70.1 32.1 86.2 16 106 16C125.9 16 141.9 32.1 141.9 51.9L141.9 154.2M70.1 51.9L141.9 154.2"],["n|k|0.8","M70.1 51.9L139.5 51.9"]],t:[[216,67.9,13,"NOT TO"],[216,83.5,13,"SCALE"],[89.1,46.5,13,"22 cm"],[152.5,106.4,13,"31 cm"]]},'Semicircle of diameter 22 cm on top of a right-angled triangle with sides 22 cm and 31 cm')}Complete the calculation for the total area of the shape.<p class="m">${F(1,2)} × 22 × □ + □ × π × □<sup>2</sup></p>`,`${F(1,2)} × 22 × 31 + ${F(1,2)} × π × 11<sup>2</sup>. 1 mark for two correct boxes`],
[10,5,15,'',`Angelique records resting heart rates (bpm) before and after a fitness programme. Six values are missing from this back-to-back stem-and-leaf diagram.<div class="scrollx"><table class="dt"><tr><th>Before</th><th></th><th>After</th></tr><tr><td></td><td>4</td><td>8 9</td></tr><tr><td>2 1</td><td>5</td><td>1 5 8 8 8</td></tr><tr><td>5 5 5 4</td><td>6</td><td>2 4 7 7 8</td></tr><tr><td>8 3</td><td>7</td><td>5 6 7 8</td></tr><tr><td>9 7 6 5</td><td>8</td><td>2 5</td></tr><tr><td>5 4 3</td><td>9</td><td>1</td></tr></table></div><p class="tiny">Key: 4 | 6 | 2 represents 64 bpm before and 62 bpm after.</p>Before (five values missing): the minimum value is 49, the modal value is 78, the maximum value is 97.<br>After (one value missing): the range is 45, and no person has a resting heart rate less than 48.`+subs([['a','Complete the diagram with the <b>six</b> missing values. [4]'],['b','Angelique says, ‘There is a greater spread of resting heart rates before the programme compared to after.’ Draw a ring around the measure that shows she is correct: mean &nbsp; median &nbsp; mode &nbsp; range [1]']]),subs([['a','Before: 49 (leaf 9 in the 40s row), three more 8s in the 70s row (so 78 is the mode), and 97 (leaf 7 in the 90s row). After: 93 (leaf 3 in the 90s row). 1 mark for each of the four parts'],['b','range']])],
[11,1,3,'3.4',`The time Pierre takes to solve a puzzle is 12.7 seconds correct to 3 significant figures. Write down the lower limit for the time.`,`12.65 s`],
[12,1,2,'2.1',`Rajiv substitutes <i>x</i> = 3 into the expression 2<i>x</i><sup>2</sup> and gets the answer 36. Is Rajiv correct? Explain why.`,`Not correct, for example: he should square first and then multiply by 2; the correct answer is 18; he has found (2<i>x</i>)<sup>2</sup>`],
[13,2,8,'',`Four students each start a calculation with fractions. Is each statement true or false?<br>(1) 7 ÷ ${F(1,8)} = 7 × 8<br>(2) 15 ÷ ${F(3,4)} = ${F(1,15)} × ${F(4,3)}<br>(3) 27 × 2${F(5,8)} = 27 × 2 + 27 × ${F(5,8)}<br>(4) 3${F(5,7)} × 6 = 3 × 6 × ${F(5,7)} × 6`,`(1) true, (2) false, (3) true, (4) false. 1 mark for three correct`],
[14,2,2,'2.1',`Work out the value of <p class="m">${F('<i>p</i><sup>5</sup> + 10','3 + 2<i>p</i>')}</p> when <i>p</i> = 2`,`6. 1 mark for 32 (+ 10) or 42 seen`],
[15,1,6,'6.1',`Youssef draws this table to record leaf lengths, <i>l</i> cm, but he made mistakes in the class intervals: <i>l</i> &lt; 10, 10 &lt; <i>l</i> &lt; 20, 20 &lt; <i>l</i> &lt; 30, <i>l</i> &gt; 30. Write down class intervals that allow him to record every leaf length. The first is <i>l</i> &lt; 10 and the last is <i>l</i> ≥ 30. Write the two middle intervals.`,`10 ≤ <i>l</i> &lt; 20 and 20 ≤ <i>l</i> &lt; 30 (any non-overlapping intervals that cover every length)`],
[16,5,8,'',subs([['a','Work out 1 – '+F(7,10)+' ÷ 7. Give your answer as a fraction in its simplest form. [2]'],['b','Work out 1'+F(3,5)+' × 4'+F(1,8)+'. Give your answer as a mixed number in its simplest form. [3]']]),subs([['a',F(9,10)+'. 1 mark for '+F(1,10)+' (or 0.1 or '+F(7,70)+'), or an equivalent of '+F(9,10)],['b','6'+F(3,5)+'. 2 marks for an equivalent of 6'+F(3,5)+' (for example '+F(33,5)+' or 6.6); 1 mark for '+F(8,5)+' or '+F(33,8)]])],
[17,3,4,'4.2',`Solve the simultaneous equations. <p class="m">3<i>x</i> + <i>y</i> = 14<br>5<i>x</i> + 2<i>y</i> = 25</p>`,`<i>x</i> = 3, <i>y</i> = 5. 2 marks for one correct value; 1 mark for a correct method to eliminate one variable`],
[18,1,5,'5.0',`The diagram shows triangle <i>ABC</i>. <i>ABD</i> is a straight line.${PD({w:159.4,h:122.8,g:[["n|k|1","M129.4 16L105.1 106.8L14 106.8L121.7 44.7"],["n|k|0.5","M47.3 106.8C47.3 100.7 45.6 95.1 42.8 90.2M112.5 79.2C110.1 78.6 107.6 78.2 105.1 78.2C89.3 78.2 76.5 91 76.5 106.8M126.1 28.3C124.7 27.9 123.2 27.7 121.7 27.7C112.3 27.7 104.7 35.3 104.7 44.7C104.7 47.7 105.6 50.6 107 53.1"]],t:[[80.4,100.5,13,"100°"],[35.2,103.6,13,"x"],[113.2,42.6,13,"y"],[131.1,19.2,13,"D"],[123.3,50.8,13,"B"],[106.7,114.8,13,"A"],[0.6,111.4,13,"C"]]},'Triangle ABC with angle 100° at A, angle x at C and exterior angle y at B')}<p class="tiny">NOT TO SCALE</p>Angle <i>x</i> is acute and angle <i>y</i> is obtuse. Find <b>one</b> possible pair of values for angle <i>x</i> and angle <i>y</i>.`,`Any pair with 0 &lt; <i>x</i> &lt; 80 and <i>y</i> = <i>x</i> + 100, for example <i>x</i> = 30°, <i>y</i> = 130°`],
[19,2,13,'',`The diagram shows shape A and shape B.${PG([-8,8],[-6,6],[['poly',[[4,1],[0,4],[0,0],[4,0]]],['txt',[2.2,1.4],'A'],['poly',[[-3,-4],[-6,0],[-2,0],[-2,-4]],'rgba(120,120,120,.2)'],['txt',[-3.3,-1.7],'B']],{u:20,label:'Shape A with vertices (4, 1), (0, 4), (0, 0), (4, 0); shape B with vertices (–3, –4), (–6, 0), (–2, 0), (–2, –4)'})}Shape A is transformed onto shape B by a combination of <b>two</b> transformations. The first is a rotation of 90° clockwise about (0, 0). Describe fully the <b>second</b> transformation.`,`Reflection in the line <i>x</i> = –1. 1 mark for reflection and 1 mark for <i>x</i> = –1`],
[20,2,1,'1.3',`Put each calculation in the correct region: ‘Less than 8<sup>6</sup>’, ‘Greater than 8<sup>6</sup>’, ‘Equal to 1’, or outside all of them. A is done for you (Less than 8<sup>6</sup>).<p class="m">A: 8<sup>2</sup> × 8<sup>2</sup> &nbsp; B: 8<sup>2</sup> × 8<sup>3</sup> &nbsp; C: 8<sup>15</sup> ÷ 8<sup>5</sup> &nbsp; D: 8<sup>0</sup> &nbsp; E: 8 × 8<sup>5</sup> × 8 &nbsp; F: (8<sup>2</sup>)<sup>3</sup></p>`,`B: less than 8<sup>6</sup>. C and E: greater than 8<sup>6</sup>. D: equal to 1. F (= 8<sup>6</sup>): outside the circles. 1 mark for three or four correct`],
[21,1,8,'',`True or false?<br>(1) Fractions with an even denominator will <b>always</b> be equivalent to a terminating decimal.<br>(2) Fractions with a denominator which is a multiple of 9 will <b>always</b> be equivalent to a recurring decimal.`,`(1) false, (2) false (both for the mark)`],
[22,3,12,'',subs([['a','Naomi has a bag of 5 counters, each with a different number, and a bag of 10 counters, each with a different letter. She picks one counter at random from each bag. One outcome is 3F. Find the total number of possible outcomes. [1]'],['b','Naomi has 5 white cards numbered 1, 2, 3, 4, 5 and 3 grey cards numbered 2, 3, 4. She picks one white card and one grey card at random. Calculate the probability that both cards show a number greater than 3 [2]']]),subs([['a','50'],['b',F(2,15)+'. 1 mark for '+F(2,5)+' × '+F(1,3)+', or a correct sample space of 15 outcomes with 2 marked']])],
[23,3,3,'3.1',`It is given that 0.71 × 10<sup><i>n</i></sup> = 71 and 2.3 × 10<sup><i>p</i></sup> = 0.000 23. Find the value of 0.067 ÷ 10<sup><i>n</i> + <i>p</i></sup>`,`6.7. 1 mark for <i>n</i> = 2 and 1 mark for <i>p</i> = –4`],
[24,3,2,'2.4',`Here is an algebraic statement. <p class="m">(<i>x</i> + 3)<sup>2</sup> + <i>c</i> = (<i>x</i> – 3)(<i>x</i> + 5) + 4<i>x</i></p>Find the value of <i>c</i>.`,`<i>c</i> = –24. 2 marks for both expansions correct (<i>x</i><sup>2</sup> + 6<i>x</i> + 9 and <i>x</i><sup>2</sup> + 2<i>x</i> – 15); 1 mark for three correct terms in one expansion`]
]);

addPaper({id:'24O2',label:'October 2024',sess:'2024-10',p:2,calc:true,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2024/october/10_0862_02_7RP_AFP_tcm143-725670.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2024/october/10_0862_02_MS_6RP_AFP_tcm143-725668.pdf'},[
[1,1,9,'',`The <i>n</i>th term of a sequence is <i>n</i><sup>3</sup>. Find the value of the 5th term.`,`125`],
[2,1,1,'1.2',`Draw a ring around the number that is 0.058 written in standard form.<p class="m">5.8 × 10<sup>2</sup> &nbsp; 0.58 × 10<sup>–1</sup> &nbsp; 5.8 × 10<sup>–2</sup> &nbsp; 58 × 10<sup>–3</sup></p>`,`5.8 × 10<sup>–2</sup>`],
[3,1,11,'',`It will take 3 teachers 4 hours to mark some exam papers. Find how many teachers are needed to mark these exam papers in 2 hours.`,`6`],
[4,2,5,'5.2',`Calculate the size of the interior angle of a regular octagon.`,`135°. 1 mark for 180 – (360 ÷ 8) or (8 – 2) × 180 (÷ 8)`],
[5,1,1,'',`Calculate. <p class="m">15.66 – (${F(1,4)} + 3.15)<sup>2</sup></p>`,`4.1`],
[6,2,10,'',subs([['a','Write down the equations of <b>two</b> different lines that are parallel to the line <i>y</i> = 5<i>x</i> + 2 [1]'],['b','A line has the equation 11<i>x</i> – <i>y</i> = 3. Find the <i>y</i>-intercept of this line. [1]']]),subs([['a','Any two lines <i>y</i> = 5<i>x</i> + <i>c</i> where <i>c</i> ≠ 2, for example <i>y</i> = 5<i>x</i> and <i>y</i> = 5<i>x</i> – 1'],['b','–3 (accept (0, –3))']])],
[7,1,14,'',`The diagram shows a triangular prism.${PD({w:200,h:120,g:[["n|k|1","M14 43.3L14 98.4L54 98.4M62.1 16L62.1 17.4M62.1 20.2L62.1 68.3M62.1 69.6L62.1 71.1L63.5 71.1M66.4 71.1L99.3 71.1M100.7 71.1L102.1 71.1M54 98.4L14 43.3M54 98.4L102.1 71.1L62.1 16L14 43.3M14 98.4L15.3 97.7M17.7 96.3L59.7 72.4M60.9 71.8L62.1 71.1"],["n|k|0.5","M22 90.4L14 90.4L14 98.4L22 98.4Z"]],t:[[78.2,98.4,13,"10 cm"],[84.6,41.2,13,"10 cm"],[162.8,19.5,13,"NOT TO"],[162.8,35.1,13,"SCALE"],[22,111.4,13,"6 cm"]]},'Triangular prism with a right-angled triangle cross-section')}<p class="tiny">The triangle has sides 6 cm, 8 cm (the vertical side) and 10 cm. The prism is 10 cm long.</p>True or false?<br>(1) The largest face has an area of 100 cm<sup>2</sup>.<br>(2) The total area of the two triangular faces is 96 cm<sup>2</sup>.`,`(1) true, (2) false (both for the mark)`],
[8,3,14,'',`A cylinder has a radius of 2.3 cm and a length of 6.4 cm. Calculate the volume. Give your answer correct to 3 significant figures.`,`106 cm<sup>3</sup>. 2 marks for 106.3 to 106.4; 1 mark for π × 2.3<sup>2</sup> (× 6.4), or 16.6 seen`],
[9,1,7,'',`Here are four parallelograms.${PD({w:395.9,h:248.6,g:[["n|k|0.5","M247.8 88.3L333.2 88.3M298 73L298 71.6M298 68.7L298 23.9M298 22.5L298 21M253.4 20.6L228.9 73.4M83.9 78.9L17.4 19.8M76.6 227.3L122.2 227.3M352.2 154.7L266.8 154.7M246.3 169L226.9 214.1M92.9 65.5L94 64.6M96.2 62.9L126.2 38.9M127.4 38L128.5 37.1M298 169.4L298 170.8M298 173.5L298 210.9M298 212.3L298 213.7M175.2 136.2L175.2 214.3M129.4 218.7L130.8 218.7M133.4 218.7L164 218.7M165.3 218.7L166.7 218.7L166.7 217.3M166.7 214.4L166.7 134.7M166.7 133.2L166.7 131.8M160 218.7L160 212L166.7 212M309 77.4L309 66.4L298 66.4M309 218.2L309 207.1L298 207.1M139 40.1L132 47.1L125 40.1"],["n|k|1","M356.6 164.9L262.4 164.9L239.4 218.2L333.7 218.2L356.6 164.9ZM365.9 16.6L271.7 16.6L243.3 77.4L337.6 77.4L365.9 16.6ZM165.5 131.8L128.8 218.6L71.4 218.6L108.1 131.8L165.5 131.8ZM187.4 82.6L111.6 16L28.7 16L104.5 82.6L187.4 82.6Z"]],t:[[46.3,59.1,13,"7 cm"],[99.1,54.5,13,"5 cm"],[280.1,100,13,"7 cm"],[227.4,45.7,13,"5 cm"],[302,44,13,"4 cm"],[86.6,241,13,"4 cm"],[180,180.1,13,"7 cm"],[294.9,150,13,"7 cm"],[210,191.5,13,"4 cm"],[302,196.2,13,"3 cm"],[300,112,13,"NOT TO"],[300,127,13,"SCALE"]]},'Four parallelograms with marked side lengths and perpendicular heights')}Draw rings around the <b>two</b> parallelograms that have the same area.`,`The parallelogram with base 7 cm and height 4 cm (top right) and the one with base 4 cm and height 7 cm (bottom left). Both have area 28 cm<sup>2</sup>.`],
[10,1,2,'2.2',`Hiring a car costs a $40 fixed charge plus $12 per day. Mike writes a function using <i>C</i> for the total cost, in dollars, for <i>d</i> days. True or false?<br>(1) The total cost to hire the car for 7 days is $124<br>(2) The correct function is <i>C</i> = 40<i>d</i> + 12`,`(1) true, (2) false (both for the mark)`],
[11,4,15,'',`The table gives information about the masses of 20 sheep.<div class="scrollx"><table class="dt"><tr><th>Mass (<i>m</i> kg)</th><th>Frequency</th></tr><tr><td>40 ≤ <i>m</i> &lt; 60</td><td>4</td></tr><tr><td>60 ≤ <i>m</i> &lt; 80</td><td>6</td></tr><tr><td>80 ≤ <i>m</i> &lt; 100</td><td>8</td></tr><tr><td>100 ≤ <i>m</i> &lt; 120</td><td>2</td></tr></table></div>`+subs([['a','Calculate an estimate of the mean mass of these sheep. [3]'],['b','Give a reason why it is only possible to calculate an <b>estimate</b> of the mean mass. [1]']]),subs([['a','78 kg. 2 marks for 4 × 50 + 6 × 70 + 8 × 90 + 2 × 110 (= 1560); 1 mark for three correct midpoints'],['b','For example: the data is grouped, we don’t know the exact values, or midpoints are used.']])],
[12,2,2,'2.5',`Simplify these algebraic fractions. <p class="m">${F('8<i>x</i><sup>2</sup>','<i>x</i>')} &nbsp;&nbsp;&nbsp; ${F('12<i>y</i> + 8',4)}</p>`,`8<i>x</i> and 3<i>y</i> + 2 (1 mark each)`],
[13,3,4,'4.3',`Solve these inequalities. <p class="m">4 &lt; <i>x</i> – 1 &lt; 9 &nbsp;&nbsp;&nbsp; 3<i>n</i> + 12 ≤ 18</p>`,`5 &lt; <i>x</i> &lt; 10 [1]; <i>n</i> ≤ 2 [2] (1 mark for 3<i>n</i> ≤ 18 – 12 or better)`],
[14,2,12,'',`A bag contains sweets of four colours.<div class="scrollx"><table class="dt"><tr><th>Colour</th><td>Red</td><td>Yellow</td><td>Pink</td><td>Green</td></tr><tr><th>Probability</th><td>0.25</td><td>0.1</td><td>……</td><td>……</td></tr></table></div>The probability of picking a yellow sweet or a pink sweet is 0.4. Complete the table.`,`Pink 0.3, green 0.35. 1 mark for one of them`],
[15,2,3,'3.3',`A bike has a value of $8000. It decreases in value by 5% each year. Calculate the value at the end of 3 years.`,`$6859. 1 mark for 8000 × 0.95<sup>3</sup> or 7220 seen (decreasing by 15% to 6800 scores 0)`],
[16,3,9,'',`Here is a mapping diagram for the function <i>y</i> = (1 + <i>x</i>)<sup>2</sup>. Complete it with three different values: <i>x</i> = –2 → <i>y</i> = ……; <i>x</i> = …… → <i>y</i> = 64; <i>x</i> = …… → <i>y</i> = 64`,`1; 7 and –9 (1 mark each; 7 and –9 in either order)`],
[17,2,11,'',`Chen has a box of coloured pencils in the ratio blue : red : green = 11 : 8 : 3. There are more than 70 pencils in the box. Find the smallest possible number of <b>red</b> pencils.`,`32. 1 mark for a total of 88, or ${F(8,22)} × a total of at least 70 that is a multiple of 22`],
[18,2,13,'',`The scale drawing shows the positions of town A and town B.${PD({w:323.6,h:121.1,g:[["n|k|1","M16.9 43.4L16.9 103.4M290.7 24.9L290.7 84.9"],["k|n|0","M14 45.3L16.9 34.5L19.8 45.3L14 45.3M18.6 103.4C18.6 104.3 17.8 105.1 16.9 105.1C15.9 105.1 15.2 104.3 15.2 103.4C15.2 102.4 15.9 101.7 16.9 101.7C17.8 101.7 18.6 102.4 18.6 103.4M287.8 26.8L290.7 16L293.6 26.8L287.8 26.8M292.4 84.9C292.4 85.8 291.7 86.6 290.7 86.6C289.8 86.6 289 85.8 289 84.9C289 83.9 289.8 83.2 290.7 83.2C291.7 83.2 292.4 83.9 292.4 84.9"]],t:[[12.5,117.5,13,"A"],[1.7,31,13,"North"],[286.4,99,13,"B"],[275.6,12.5,13,"North"]]},'Town A and town B, each with a North arrow')}<p class="tiny">Use the printed paper and a protractor.</p>Town C is on a bearing of 040° from town A and on a bearing of 305° from town B. Mark the position of town C.`,`C is where the 040° line from A crosses the 305° line from B (±2°). 1 mark for one correct bearing line`],
[19,1,2,'2.6',`Here is a formula: <i>t</i> = ${SQ('<i>p</i> + 3')}. Draw a ring around the correct rearrangement.<p class="m"><i>p</i> = ${SQ('<i>t</i> + 3')} &nbsp; <i>p</i> = ${SQ('<i>t</i>')} – 3 &nbsp; <i>p</i> = <i>t</i><sup>2</sup> – 3 &nbsp; <i>p</i> = (<i>t</i> – 3)<sup>2</sup></p>`,`<i>p</i> = <i>t</i><sup>2</sup> – 3`],
[20,2,12,'',`Lily spins a fair spinner with three equal sections numbered 1, 2 and 3, once every day for 135 days. If she spins a 1 she saves $10, a 2 she saves $20, and a 3 she saves $30. Calculate the total amount Lily should expect to save over the 135 days.`,`$2700. 1 mark for ${F(1,3)} × 135 × 10, 20, 30 or 60 (for example 45 × 60)`],
[21,2,13,'',`Triangle <i>PQR</i> has vertices <i>P</i> = (3, 5), <i>Q</i> = (3, 2) and <i>R</i> = (5, 2). It is translated to triangle <i>P′Q′R′</i>.`+subs([['a','Find <i>R′</i> when <i>P′</i> = (4, 5) and <i>Q′</i> = (4, 2). [1]'],['b','Find <i>R′</i> when <i>P′</i> = (1, 10) and <i>Q′</i> = (1, 7). [1]']]),subs([['a','(6, 2)'],['b','(3, 7)']])],
[22,1,13,'',`A rectangle has an area of 7.5 cm<sup>2</sup>. When it is enlarged the image has an area of 270 cm<sup>2</sup>. Calculate the scale factor of the enlargement.`,`6`],
[23,4,10,'',`By completing the table of values, draw the graph of <i>y</i> = <i>x</i><sup>2</sup> – 1 for values of <i>x</i> between –3 and 3.<div class="scrollx"><table class="dt"><tr><th><i>x</i></th><td>–3</td><td>–2</td><td>–1</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th><i>y</i></th><td>8</td><td>……</td><td>0</td><td>–1</td><td>0</td><td>……</td><td>……</td></tr></table></div>${PG([-4,4],[-3,10],[],{u:22,label:'Empty grid, x from –4 to 4 and y from –3 to 10'})}`,`Table: 3, 3 and 8. A smooth curve through (–3, 8), (–2, 3), (–1, 0), (0, –1), (1, 0), (2, 3), (3, 8). 2 marks for the table (1 mark for two values), and 2 marks for the curve (1 mark for at least five points plotted correctly)`],
[24,2,2,'2.4',`A right-angled triangle has a base of (2<i>x</i> + 5) cm. Its area is (4<i>x</i><sup>2</sup> + 10<i>x</i>) cm<sup>2</sup>. Mia thinks the perpendicular height is <i>kx</i>, where <i>k</i> is a whole number. Show that Mia is correct by finding <i>k</i>.`,`<i>k</i> = 4, because ${F(1,2)} × 4<i>x</i> × (2<i>x</i> + 5) = 4<i>x</i><sup>2</sup> + 10<i>x</i>. 1 mark for ${F(1,2)}<i>kx</i>(2<i>x</i> + 5), or 2<i>x</i>(2<i>x</i> + 5)`],
[25,4,5,'5.5',`A cake board is a rhombus with diagonals of 25.5 cm and 34 cm.${PD({w:229.1,h:166.4,g:[["n|k|0.5","M36.3 140.8L194.7 140.8M18.4 121.3L18.4 20.4M126.8 70.8L126.8 59.6L115.5 59.6"],["k|n|0","M37.3 142.3L31.9 140.8L37.3 139.4L37.3 142.3M193.7 142.3L199.1 140.8L193.7 139.4L193.7 142.3M19.9 120.3L18.4 125.7L17 120.3L19.9 120.3M19.9 21.4L18.4 16L17 21.4L19.9 21.4"],["n|k|1","M31.9 70.8L115.5 16L199.1 70.8L115.5 125.7L31.9 70.8ZM115.5 125.7L115.5 16M31.9 70.8L199.1 70.8"]],t:[[100.2,158,13,"34 cm"],[22,38,12,"25.5 cm"]]},'Rhombus with diagonals 25.5 cm and 34 cm')}Eva wraps ribbon around the perimeter. The ribbon does not overlap. Ribbon costs 60 cents per metre. Calculate the total cost of the ribbon.`,`51 cents. 3 marks for 5100; 2 marks for 4 × ${SQ('12.75<sup>2</sup> + 17<sup>2</sup>')} (= 85 cm); 1 mark for ${SQ('12.75<sup>2</sup> + 17<sup>2</sup>')} (= 21.25), and 1 mark for ${F('your perimeter',100)} × 60`]
]);

addPaper({id:'25J1',label:'April 2025',sess:'2025-04',p:1,calc:false,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2025/june/04_0862_01_4RP_AFP_tcm143-736389.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2025/june/04_0862_01_MS_4RP_AFP_tcm143-736387.pdf'},[
[1,2,9,'',`The table gives some information about sequence A and sequence B.<div class="scrollx"><table class="dt"><tr><th></th><th>First five terms</th><th>Next term</th><th><i>n</i>th term</th></tr><tr><th>Sequence A</th><td>1, 4, 9, 16, 25</td><td>36</td><td><i>n</i><sup>2</sup></td></tr><tr><th>Sequence B</th><td>2, 5, 10, 17, 26</td><td>……</td><td>……</td></tr></table></div>`+subs([['a','Complete the table with the next term in sequence B. [1]'],['b','Complete the table with the <i>n</i>th term of sequence B. [1]']]),subs([['a','37'],['b','<i>n</i><sup>2</sup> + 1']])],
[2,1,6,'6.0',`Is each piece of data quantitative or qualitative?<br>(1) The name of the country where a person is born.<br>(2) The number of books a person owns.`,`(1) qualitative, (2) quantitative (both for the mark)`],
[3,1,7,'',`Draw a ring around the most appropriate unit for measuring the volume of water in a raindrop.<p class="m">microlitre &nbsp; tonne &nbsp; milligram &nbsp; micrometre</p>`,`microlitre`],
[4,1,2,'2.2',`Mia buys some sweets. Toffees cost 9 cents each. Chocolates cost 11 cents each. Mia buys <i>t</i> toffees and <i>c</i> chocolates. The total cost is 129 cents. Draw a ring around the equation that represents this information.<p class="m">129 = (9 – <i>t</i>) + (11 – <i>c</i>) &nbsp;&nbsp; 129 = 9<i>t</i> + 11<i>c</i> &nbsp;&nbsp; 129 = ${F(9,'<i>t</i>')} + ${F(11,'<i>c</i>')} &nbsp;&nbsp; 129 = <i>t</i> + 9 + <i>c</i> + 11</p>`,`129 = 9<i>t</i> + 11<i>c</i>`],
[5,1,2,'2.6',`Make <i>m</i> the subject of the formula <i>h</i> = <i>m</i><sup>3</sup>`,`<i>m</i> = <sup>3</sup>${SQ('<i>h</i>')} (the cube root of <i>h</i>)`],
[6,2,10,'',`Chen starts to draw the graph of <i>y</i> = <i>x</i><sup>2</sup> + 1. He has plotted these points.${PG([-3,3],[-1,11],[['pt',[-3,10],''],['pt',[-2,5],''],['pt',[-1,2],''],['pt',[0,1],''],['pt',[1,2],'']],{u:24,label:'Grid with the points (–3, 10), (–2, 5), (–1, 2), (0, 1) and (1, 2) plotted'})}<div class="scrollx"><table class="dt"><tr><th><i>x</i></th><td>–3</td><td>–2</td><td>–1</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th><i>y</i></th><td>10</td><td>5</td><td>2</td><td>1</td><td>2</td><td>……</td><td>……</td></tr></table></div>Complete the graph of <i>y</i> = <i>x</i><sup>2</sup> + 1 for values of <i>x</i> between –3 and 3.`,`A smooth curve through (–3, 10), (–2, 5), (–1, 2), (0, 1), (1, 2), (2, 5) and (3, 10). No straight line segments between <i>x</i> = –2 and 2. 1 mark for 5 and 10 in the table (or the points (2, 5) and (3, 10)), or for a correct curve between (–3, 10) and (1, 2)`],
[7,1,13,'',`Safia draws triangle P on a coordinate grid. She rotates triangle P by 90° anticlockwise about centre (0, –3) to make triangle Q. She then translates triangle Q by the vector (3, 7) to make triangle R. Is each pair congruent, not congruent, or you cannot tell?<br>(1) Triangle P and triangle Q<br>(2) Triangle P and triangle R`,`(1) congruent, (2) congruent (both for the mark)`],
[8,3,8,'',`Work out. Give your answer as a fraction in its simplest form.<p class="m">(1 + ${F(1,5)}) ÷ (2 – ${F(1,2)})</p>`,`${F(4,5)}. 2 marks for ${F(12,10)} ÷ ${F(15,10)}, or ${F(6,5)} × ${F(2,3)}, or an equivalent of ${F(4,5)} such as ${F(12,15)}; 1 mark for ${F(6,5)} and ${F(3,2)} seen, or 1.2 and 1.5 seen`],
[9,1,1,'1.1',`The diagram shows a number line with ${SQ(68)} marked on it. Complete the boxes with the two closest <b>whole</b> numbers to ${SQ(68)}.<p class="m">□ &lt; ${SQ(68)} &lt; □</p>`,`8 and 9 (not 64 and 81)`],
[10,2,6,'6.2',`Lily wants to find the average height of the 1000 students in her school. The students are aged between 4 and 18 years old. Her plan: choose one class of 18-year-old students, then choose 5 students randomly from this class. Give <b>two</b> different reasons why her sampling method is biased.`,`One reason about sample size, for example: the sample is small, she has only chosen 5 students. One reason about age, for example: she only chose 18-year-olds, 18-year-olds are likely to be taller than average, she has only chosen one class. (1 mark each)`],
[11,3,1,'1.3',`Here is an equation: <i>a</i><sup><i>b</i></sup> = 16. Find <b>three</b> different pairs of values for <i>a</i> and <i>b</i>.`,`Any three correct pairs, for example <i>a</i> = 4, <i>b</i> = 2; <i>a</i> = 2, <i>b</i> = 4; <i>a</i> = 16, <i>b</i> = 1; <i>a</i> = –4, <i>b</i> = 2; <i>a</i> = –2, <i>b</i> = 4; <i>a</i> = ${F(1,16)}, <i>b</i> = –1; <i>a</i> = 256, <i>b</i> = 0.5. 1 mark for each correct pair`],
[12,2,7,'',`Here is a trapezium.${PD({w:300,h:105,g:[["n|k|1","M143 84.8L14 84.8L14 16L85 16L143 84.8Z"],["n|k|0.5","M22.3 76.4L14 76.4L14 84.8L22.3 84.8Z"]],t:[[32.8,12.4,13,"18 cm"],[59.5,97,13,"30 cm"],[114.7,45,13,"20 cm"],[257.3,29.2,13,"NOT TO"],[257.3,44.8,13,"SCALE"]]},'Right-angled trapezium with parallel sides 18 cm and 30 cm and slanted side 20 cm')}<p class="tiny">The vertical side (at the right angle) is 16 cm.</p>`+subs([['a','Is each calculation of the area correct or not correct?<br>First student: 16 + 18 + 20 + 30<br>Second student: 16 × 18 + ½ × 12 × 16 [1]'],['b','A third student calculates ½ × (18 + 30) × 20. Draw a ring around the number that is <b>not</b> correct in this calculation. [1]']]),subs([['a','First student: not correct. Second student: correct. (Both for the mark.)'],['b','20']])],
[13,3,13,'',`The diagram shows triangle L drawn on a grid.${PG([-3,10],[-8,9],[['poly',[[4,5],[6,4],[8,7]]],['txt',[6,5.3],'L']],{u:20,label:'Triangle L with vertices (4, 5), (6, 4) and (8, 7)'})}Triangle L is reflected in the line <i>y</i> = 2 to make triangle M. Triangle M is then translated by the vector (0, –3) to give triangle N.`+subs([['a','Draw the position of triangle N on the grid. [2]'],['b','Complete the sentence with a translation, a reflection, a rotation or an enlargement: The <b>single</b> transformation that maps triangle L onto triangle N is …… [1]']]),subs([['a','Triangle N at (4, –4), (6, –3), (8, –6). 1 mark for triangle M at (4, –1), (6, 0), (8, –3), or for translating your M by (0, –3)'],['b','a reflection']])],
[14,2,5,'5.1',`The diagram shows two parallel lines and two other straight lines.${PD({w:223.2,h:148,g:[["n|k|1","M14 18.8L193.2 18.8M14 129.1L193.2 129.1M93.8 129.1L157 81.6L60.2 18.8"],["n|k|0.7","M167.6 16L173.2 18.9L167.5 21.6M167.6 126.3L173.2 129.2L167.5 132"],["n|k|0.5","M135 67.4C132.4 71.5 130.8 76.3 130.8 81.6C130.8 87.5 132.8 93 136.1 97.3M137 129.1C137 119.6 133.8 110.8 128.5 103.7M35.9 18.8C35.9 32.2 46.7 43.1 60.2 43.1C68.7 43.1 76.2 38.7 80.6 32"]],t:[[43.8,35.1,13,"145°"],[113.1,125.2,13,"43°"],[137.1,86.4,13,"x°"]]},'Two parallel lines joined by two lines meeting at angle x°, with angles 145° and 43°')}<p class="tiny">NOT TO SCALE</p>Find the value of <i>x</i>.`,`<i>x</i> = 78. 1 mark for an angle of 35 or 137 correctly marked, or for a correct calculation such as 180 – 145 + 43`],
[15,2,2,'2.1',`Work out the value of <p class="m">(${F('55 – 8<i>x</i>','<i>x</i>')})<sup>4</sup></p> when <i>x</i> = 5`,`81. 1 mark for a numerator of 15, or ${F(15,5)}, or 3<sup>4</sup>`],
[16,3,4,'4.2',`Solve the simultaneous equations. <p class="m"><i>x</i> – 3<i>y</i> = 21<br>2<i>x</i> + <i>y</i> = 7</p>`,`<i>x</i> = 6, <i>y</i> = –5. 2 marks for one correct value; 1 mark for a correct method to eliminate one variable`],
[17,2,1,'',`Work out. <p class="m">6<sup>2</sup> + (5.3 – ${F(3,10)})<sup>2</sup></p>`,`61. 1 mark for 25`],
[18,1,1,'',`Naomi thinks of two integers. <i>n</i> is a <b>negative</b> integer. <i>p</i> is a <b>positive</b> integer. For Naomi’s integers <i>n</i><sup>2</sup> &gt; <i>p</i><sup>2</sup>. Write down a possible value of <i>n</i> and a possible value of <i>p</i>.`,`Any negative <i>n</i> and positive <i>p</i> with <i>n</i> + <i>p</i> &lt; 0, for example <i>n</i> = –3 and <i>p</i> = 2`],
[19,1,5,'5.5',`Tick the triangle where <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = <i>c</i><sup>2</sup>${PD({w:331.4,h:334.9,g:[["n|k|1","M301.4 124L179.8 124L217.8 67.6L301.4 124ZM14 251.2L133.9 278.6L146.1 225.1L146.1 225.2L14 251.2ZM221.3 286.9L274.4 261L221.3 187.9L221.3 286.9ZM99 16L52.4 120.7L52.5 120.3L99 131.9L99 16Z"],["n|k|0.5","M249 168.7L232.6 168.7L232.6 152.3L249 152.3ZM89.7 168.7L73.3 168.7L73.3 152.3L89.7 152.3ZM250.9 318.9L234.5 318.9L234.5 302.5L250.9 302.5ZM89.7 318.9L73.3 318.9L73.3 302.5L89.7 302.5ZM99 103.3C85.6 103.3 74.3 112.5 71.2 125M75.7 67C82.8 70.2 90.7 72.1 99 72.1M212.1 124C212.1 112.8 206.5 103 197.9 97.2M268.8 102C264.7 108.1 262.3 115.5 262.3 123.4C262.3 123.6 262.3 123.8 262.3 124M247.9 274.3C243.2 264.3 233.1 257.4 221.3 257.4M221.3 233.9C231.4 233.9 240.8 230.7 248.4 225.1M114.1 231.5C116.6 244.1 126.4 254.1 138.9 256.9M60.4 261.8C61.2 258.4 61.6 254.9 61.6 251.2C61.6 248.1 61.3 245 60.7 242"]],t:[[62.5,76.6,13,"a"],[187.7,95.8,13,"a"],[76.8,234.1,13,"a"],[71,138.6,13,"b"],[102.3,86.5,13,"c"],[74.9,276.3,13,"c"],[235.8,133.5,13,"c"],[142.7,257.4,13,"b"],[260.7,93.2,13,"b"],[211.8,245.7,13,"c"],[254.2,229.4,13,"a"],[248,285.5,13,"b"],[222.9,275.9,13,"64°"],[122.1,243.5,13,"66°"],[41.4,255.9,13,"24°"],[224,226.8,13,"36°"],[265.8,121.4,13,"34°"],[188.8,120.2,13,"56°"],[80.6,66.5,13,"24°"],[79.3,122.9,13,"76°"]]},'Four triangles with sides a, b, c: angles 24° and 76°; 56° and 34°; 24° and 66°; 36° and 64°')}`,`The triangle with angles 56° and 34° (its third angle is 90°, and <i>c</i> is opposite it)`],
[20,3,4,'4.1',`Oliver has two boxes of pencils. The first box contains (5<i>x</i> + 11) pencils. The second box contains (7<i>x</i> – 3) pencils. The number of pencils in each box is the same. Oliver says, ‘There are more than 40 pencils in the first box.’ Show that Oliver is correct.`,`5<i>x</i> + 11 = 7<i>x</i> – 3, so 14 = 2<i>x</i>, <i>x</i> = 7, and 5 × 7 + 11 = 46, which is more than 40. 2 marks for 11 + 3 = 7<i>x</i> – 5<i>x</i> or better; 1 mark for 5<i>x</i> + 11 = 7<i>x</i> – 3, plus 1 mark for 5 × your <i>x</i> + 11. 46 with no working scores 2`],
[21,4,12,'',`Yuri has two fair 7-sided spinners, each numbered 1 to 7. One spinner is white and the other is grey.`+subs([['a','Yuri spins each spinner once. Event A: spinning an even number on the white spinner. Event B: spinning a 3 on the grey spinner. Draw a ring around the best description of events A and B: dependent &nbsp; mutually exclusive &nbsp; independent &nbsp; complementary [1]'],['b','Yuri spins the white spinner 140 times. Calculate how many times he should expect to spin a number less than 3 [1]'],['c','Yuri spins each spinner once. Calculate the probability that both spinners show an odd number. [2]']]),subs([['a','independent'],['b','40'],['c',F(16,49)+'. 1 mark for '+F(4,7)+' × '+F(4,7)+', or a fully correct sample space diagram']])],
[22,1,8,'',`Rajiv says, ‘All fractions with an odd denominator will be equivalent to a recurring decimal, for example ${F(2,9)} = 0.2̇.’ Find a fraction with an odd denominator to show that Rajiv is <b>not</b> correct.`,`Any fraction with an odd denominator that does not give a recurring decimal, for example ${F(1,5)} (also ${F(3,15)} or ${F(5,5)})`],
[23,2,1,'1.3',`Find the value of <i>x</i> and the value of <i>y</i>. <p class="m">(19<sup>3</sup>)<sup>5</sup> × 19<sup>–4</sup> = 19<sup><i>x</i></sup><br>7 × 7<sup><i>y</i></sup> ÷ 7<sup>–4</sup> = 7<sup>13</sup></p>`,`<i>x</i> = 11, <i>y</i> = 8 (1 mark each)`],
[24,1,13,'',`A rectangle has an area of 2 m<sup>2</sup>. When the rectangle is enlarged the image has an area of 72 m<sup>2</sup>. Find the scale factor of the enlargement.`,`6 (not 36)`],
[25,2,2,'2.5',`Simplify. <p class="m">${F('6<i>tw</i> + 9<i>t</i>','3<i>t</i>')}</p>`,`2<i>w</i> + 3. 1 mark for ${F('3<i>t</i>(2<i>w</i> + 3)','3<i>t</i>')} or ${F('6<i>w</i> + 9',3)}, or 2<i>w</i> or 3 correct in a two-term answer`],
[26,3,3,'3.2',`The diagram shows a rectangle split into two parts.${PD({w:317.6,h:139,g:[["n|k|1","M287.6 113.8L23.9 113.8L23.9 25.2L287.6 25.2Z"],["n|k|0.5","M188.9 25.2L188.9 26.7M188.9 28.6L188.9 111.3M188.9 112.3L188.9 113.8M28.3 17.4L283.2 17.4M193.4 121.5L283.2 121.5M28.3 121.5L184.5 121.5M15.5 29.6L15.5 109.4"],["k|n|0","M29.3 18.9L23.9 17.4L29.3 16L29.3 18.9M282.2 18.9L287.6 17.4L282.2 16L282.2 18.9M194.3 123L188.9 121.5L194.3 120.1L194.3 123M282.2 123L287.6 121.5L282.2 120.1L282.2 123M29.3 123L23.9 121.5L29.3 120.1L29.3 123M183.5 123L188.9 121.5L183.5 120.1L183.5 123M14 30.6L15.5 25.2L16.9 30.6L14 30.6M14 108.4L15.5 113.8L16.9 108.4L14 108.4"]],t:[[221,134.5,13,"0.15 m"],[147,13.3,13,"x m"],[97.6,134.5,13,"y m"]]},'Rectangle of length x m and height 0.12 m, with the bottom split into y m and 0.15 m')}<p class="tiny">The height of the rectangle is 0.12 m. NOT TO SCALE</p>The total area of the rectangle is 0.084 m<sup>2</sup>. Work out the value of <i>x</i> and the value of <i>y</i>.`,`<i>x</i> = 0.7, <i>y</i> = 0.55. 2 marks for one correct value; 1 mark for ${F('0.084','0.12')}, or 0.018 seen`]
]);

addPaper({id:'25J2',label:'April 2025',sess:'2025-04',p:2,calc:true,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2025/june/04_0862_02_6RP_AFP_tcm143-736390.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2025/june/04_0862_02_MS_4RP_AFP_tcm143-736388.pdf'},[
[1,1,11,'',`On Wednesday Carlos takes 16 minutes to cycle home from work. On Thursday he does the same journey at half the speed. Work out how many minutes his journey takes on Thursday.`,`32 minutes`],
[2,1,1,'1.1',`Calculate ${SQ('7 × 28')}`,`14 (accept ±14)`],
[3,1,2,'2.2',`Jamila thinks of a number <i>n</i>. She adds 7 to the number. Then she squares the result. Write down an algebraic expression, in terms of <i>n</i>, for the number Jamila finishes with.`,`(<i>n</i> + 7)<sup>2</sup> (accept (<i>n</i> + 7)(<i>n</i> + 7) or <i>n</i><sup>2</sup> + 14<i>n</i> + 49)`],
[4,1,14,'',`Here is a prism made from five identical cubes.${PD({w:125,h:137.3,g:[["#d0d1d2|n|0","M54.4 38.6C48.1 35.1 41.9 31.5 35.6 27.9C41.9 24.2 48.3 20.5 54.6 16.9C60.8 20.4 67.1 24 73.3 27.6C67 31.3 60.7 35 54.4 38.6M35.3 74.3C28.7 70.4 22.1 66.5 15.5 62.6C21.9 59 28.4 55.4 34.8 51.8M74.6 97.1C68.4 93.6 62.1 90 55.9 86.4C62.2 82.7 68.5 79 74.8 75.4C81.1 78.9 87.3 82.5 93.6 86.1C87.3 89.8 80.9 93.5 74.6 97.1"],["n|k|1.5","M54.5 109.6L34.2 97.9L34.2 74.5L54.5 86.2L54.5 109.6ZM74.7 74.5L74.7 75.7M74.7 78L74.7 95.7M74.7 96.8L74.7 97.9M54.5 86.2L34.2 74.5L34.2 51.1L54.5 62.8L54.5 86.2ZM34.2 97.9L14 86.2L14 62.8L34.2 74.5L34.2 97.9ZM74.7 74.5L54.5 86.2M74.7 51.1L54.5 62.8M74.7 27.7L74.7 74.5M34.2 51.1L14 62.8M54.5 86.2L53.5 86.8M51.5 88L36.2 96.8M35.2 97.4L34.2 97.9M74.7 97.9L73.8 98.5M71.7 99.7L56.5 108.5M55.5 109.1L54.5 109.6M54.5 62.8L55.5 63.4M57.5 64.6L72.7 73.4M73.8 74L74.7 74.5M54.5 39.4L55.5 40M57.5 41.2L72.7 50M73.8 50.6L74.7 51.1M54.5 39.4L53.5 40M51.5 41.2L36.2 50M35.2 50.6L34.2 51.1M54.5 16L54.5 17.2M54.5 19.5L54.5 37.2M54.5 38.3L54.5 39.4M74.7 97.9L75.7 98.5M77.7 99.7L93 108.5M94 109.1L95 109.6M54.5 62.8L34.2 51.1L34.2 27.7L54.5 39.4L54.5 62.8ZM74.7 27.7L54.5 39.4M54.5 16L74.7 27.7M54.5 16L34.2 27.7M54.5 62.8L53.5 63.4M51.5 64.6L16 85.1M15 85.7L14 86.2M74.7 121.3L54.5 109.6L54.5 86.2L74.7 97.9L74.7 121.3ZM74.7 121.3L95 109.6L95 86.2L74.7 97.9M74.7 74.5L95 86.2"]],t:[]},'A prism made from five cubes')}Draw a ring around the number of planes of symmetry this prism has.<p class="m">0 &nbsp; 1 &nbsp; 2 &nbsp; 3</p>`,`2`],
[5,2,14,'',`A cylinder has a radius of 4.1 cm and a length of 6.5 cm. Calculate the volume of the cylinder.`,`343 cm<sup>3</sup> (343.0 to 343.4). 1 mark for π × 4.1<sup>2</sup> (× 6.5), or 52.7 to 52.8 seen`],
[6,2,9,'',`Here is a function machine: input → <b>cube</b> → <b>+ 2</b> → output. Complete the mapping diagram: input 4 → output ……; input …… → output 29`,`66 and 3 (1 mark each)`],
[7,2,15,'',`The compound bar chart shows the favourite types of pizza chosen by a group of children and adults. Each person chooses either meat or vegetarian.${PD({w:400,h:195,g:[["n|var(--line)|0.5","M63.9 158.3L259.2 158.3M63.9 149L259.2 149M63.9 139.7L259.2 139.7M63.9 130.4L259.2 130.4M63.9 121.1L259.2 121.1M63.9 111.8L259.2 111.8M63.9 102.5L259.2 102.5M63.9 93.2L259.2 93.2M63.9 83.9L259.2 83.9M63.9 74.6L259.2 74.6M63.9 65.3L259.2 65.3M63.9 56L259.2 56M63.9 46.7L259.2 46.7M63.9 37.4L259.2 37.4"],["#ffffff|k|1","M92.7 167.6L134.9 167.6L134.9 149L92.7 149ZM192.3 167.6L234.4 167.6L234.4 139.7L192.3 139.7ZM271.5 94.7L284 94.7L284 82.3L271.5 82.3Z"],["#707176|k|1","M92.7 149L134.9 149L134.9 83.9L92.7 83.9ZM192.3 139.7L234.4 139.7L234.4 111.8L192.3 111.8ZM271.5 110L284 110L284 97.6L271.5 97.6Z"],["#d8d9da|k|1","M92.7 83.9L134.9 83.9L134.9 56L92.7 56ZM192.3 111.8L234.4 111.8L234.4 65.3L192.3 65.3ZM271.5 125.3L284 125.3L284 112.8L271.5 112.8Z"],["n|k|1","M63.9 24.9L63.9 167.6L259.2 167.6M63.9 167.6L60 167.6M63.9 149L60 149M63.9 130.4L60 130.4M63.9 111.8L60 111.8M63.9 93.2L60 93.2M63.9 74.6L60 74.6M63.9 56L60 56M63.9 37.4L60 37.4"]],t:[[44.8,41,13,"14"],[44.8,60,13,"12"],[44.8,78.5,13,"10"],[51.3,96.4,13,"8"],[51.3,116.1,13,"6"],[51.3,134.1,13,"4"],[51.3,153.3,13,"2"],[51.3,171.1,13,"0"],[100.5,184,13,"Meat"],[185.6,184,13,"Vegetarian"],[271.5,77,13,"Key"],[288,93.2,11,"Children under 10"],[288,108.8,11,"Children 10 to 17"],[288,124.4,11,"Adults"],[2,20,12,"Number of people"]]},'Compound bar chart: meat and vegetarian bars split into children under 10, children 10 to 17, and adults')}Mike draws this table, but he has made some mistakes.<div class="scrollx"><table class="dt"><tr><th></th><th>Meat</th><th>Vegetarian</th></tr><tr><th>Children aged under 10</th><td>2</td><td>3</td></tr><tr><th>Children aged 10 to 17</th><td>9</td><td>6</td></tr><tr><th>Adults</th><td>12</td><td>11</td></tr></table></div>Complete the table correctly (the first row is correct).`,`Children 10 to 17: meat 7, vegetarian 3. Adults: meat 3, vegetarian 5. 1 mark for two correct values`],
[8,1,10,'',`A straight-line graph shows the exchange rate between US dollars (across) and Chinese yuan (up). It starts at 0 and passes through the point (100, 720). Calculate the exchange rate in yuan per dollar.`,`7.2 yuan per dollar`],
[9,1,10,'',`A line has the equation 4<i>y</i> = 5<i>x</i> + 16. Find the coordinates of the <i>y</i>-intercept of this line.`,`(0, 4)`],
[10,5,15,'',`Seven students each solve two maths questions. This back-to-back stem-and-leaf diagram shows the times for question 2.<div class="scrollx"><table class="dt"><tr><th>Question 1</th><th></th><th>Question 2</th></tr><tr><td></td><td>3</td><td>6 6</td></tr><tr><td></td><td>4</td><td>1 3</td></tr><tr><td></td><td>5</td><td>0 2 9</td></tr></table></div><p class="tiny">Key: 4 | 3 | 6 represents 34 seconds for question 1 and 36 seconds for question 2</p>The times, in seconds, for question 1 are: 34, 50, 41, 51, 47, 46, 41`+subs([['a','Complete the back-to-back stem-and-leaf diagram. [2]'],['b','Complete the table.<div class="scrollx"><table class="dt"><tr><th></th><th>Question 1</th><th>Question 2</th></tr><tr><th>Median</th><td>46</td><td>……</td></tr><tr><th>Mode</th><td>41</td><td>……</td></tr><tr><th>Range</th><td>17</td><td>23</td></tr></table></div>[2]'],['c','Eva says, ‘The times for question 1 are <b>less</b> consistent than the times for question 2.’ Complete the sentence, using median, mode or range, and higher or lower, to explain how you know Eva is <b>not</b> correct: The …… for question 1 is …… than for question 2 [1]']]),subs([['a','Question 1 leaves, read outwards from the stem: stem 3: 4; stem 4: 1 1 6 7 (written 7 6 1 1 on the left); stem 5: 0 1 (written 1 0 on the left). 1 mark for all rows correct but not in order, or in order with one error'],['b','Median 43, mode 36 (1 mark each)'],['c','range, lower']])],
[11,2,5,'5.2',`A regular polygon has 10 sides. Calculate one interior angle of the polygon.`,`144°. 1 mark for (10 – 2) × 180 (÷ 10), or 180 – ${F(360,10)}`],
[12,2,3,'3.4',subs([['a','A number, <i>n</i>, rounded to the nearest 10 is 380. Complete: …… ≤ <i>n</i> &lt; 385 [1]'],['b','The mass of a baby is 3.62 kg correct to 2 decimal places. Find the upper bound of the mass. [1]']]),subs([['a','375'],['b','3.625 kg']])],
[13,2,11,'',`In a sports club the ratio of adults to children is 11 : 6. There are 750 <b>more</b> adults than children. Calculate the number of children in the sports club.`,`900. 1 mark for 750 ÷ (11 – 6) = 150`],
[14,1,10,'',`<i>M</i> is the midpoint of the line <i>AB</i>. <i>M</i> is the point (5, 8). Could each statement be correct, or is it not correct?<br>(1) <i>A</i> is (–2, 8) and <i>B</i> is (12, 8).<br>(2) <i>A</i> is (–2, 4) and <i>B</i> is (8, 12).`,`(1) could be correct, (2) not correct (both for the mark)`],
[15,1,3,'3.3',`A painting costs $17 400. It increases in value by 4% each year. The calculation to find its value after 5 years is 17 400 × <i>x</i><sup>5</sup>. Find the value of <i>x</i>.`,`<i>x</i> = 1.04`],
[16,2,9,'',`In this question <i>x</i> is always positive. True or false?<br>(1) <i>y</i> = <i>x</i> + 3: as <i>x</i> increases, <i>y</i> increases<br>(2) <i>v</i> = 5<i>x</i>: as <i>x</i> increases, <i>v</i> increases<br>(3) <i>w</i> = 50 – <i>x</i>: as <i>x</i> increases, <i>w</i> increases<br>(4) <i>z</i> = ${F('<i>x</i>',5)}: as <i>x</i> increases, <i>z</i> increases`,`(1) true, (2) true, (3) false, (4) true. 1 mark for three correct`],
[17,3,12,'',`Hassan picks a letter at random from a book. The letters are vowels (A, E, I, O, U) or consonants.<div class="scrollx"><table class="dt"><tr><th>Letter</th><td>A</td><td>E</td><td>I</td><td>O</td><td>U</td></tr><tr><th>Probability</th><td>0.06</td><td></td><td>0.07</td><td>0.1</td><td>0.04</td></tr></table></div>There are twice as many of the letter E as of the letter I. Find the probability of picking a consonant.`,`0.59. 1 mark for P(E) = 0.07 × 2 = 0.14, and 1 mark for 1 – (0.06 + 0.14 + 0.07 + 0.1 + 0.04)`],
[18,2,4,'4.3',`Solve the inequality. <p class="m">11<i>x</i> &gt; 6<i>x</i> + 32</p>`,`<i>x</i> &gt; 6.4. 1 mark for 11<i>x</i> – 6<i>x</i> &gt; 32 or 5<i>x</i> &gt; 32 (the answer 6.4 or <i>x</i> = 6.4 scores 1)`],
[19,2,13,'',`The diagram shows shape <i>ABCD</i> on a grid.${PG([-6,9],[-6,8],[['poly',[[1,4],[4,4],[3,3],[2,1]]],['pt',[1,4],'A'],['pt',[4,4],'B'],['pt',[3,3],'C'],['pt',[2,1],'D']],{u:18,label:'Shape ABCD with A(1, 4), B(4, 4), C(3, 3), D(2, 1)'})}<i>ABCD</i> is enlarged by scale factor 2, centre (5, 7), to <i>A′B′C′D′</i>. Complete the table to show where each vertex goes. One has been done for you.<div class="scrollx"><table class="dt"><tr><th></th><th>positive <i>y</i>-coordinate</th><th>negative <i>y</i>-coordinate</th></tr><tr><th>positive <i>x</i>-coordinate</th><td><i>B′</i></td><td></td></tr><tr><th>negative <i>x</i>-coordinate</th><td></td><td></td></tr></table></div>`,`Positive <i>x</i>, negative <i>y</i>: <i>C′</i>. Negative <i>x</i>, positive <i>y</i>: <i>A′</i>. Negative <i>x</i>, negative <i>y</i>: <i>D′</i>. (The image is <i>A′</i>(–3, 1), <i>B′</i>(3, 1), <i>C′</i>(1, –1), <i>D′</i>(–1, –5).) 1 mark for two correct`],
[20,3,13,'',`The map shows a shop, <i>S</i>, and a pond, <i>P</i>. The scale is 1 cm to 50 m.${PD({w:384.4,h:216.4,g:[["n|k|1","M16.9 130.4L16.9 28.8M14.7 132.6L19.1 128.2M14.7 128.2L19.1 132.6M203.4 198.2L203.4 96.6M201.2 200.4L205.6 196M201.2 196L205.6 200.4M354.4 41.5L235.3 41.5L235.3 16L354.4 16Z"],["k|n|0","M19.8 30.8L16.9 20L14 30.8L19.8 30.8M206.3 98.6L203.4 87.8L200.5 98.6L206.3 98.6"]],t:[[1.8,16,13,"North"],[13.7,144.5,13,"S"],[188.2,83.7,13,"North"],[243.6,32.7,13,"Scale: 1 cm to 50 m"],[197.9,212.3,13,"P"]]},'Map with shop S and pond P, each with a North arrow')}<p class="tiny">Use the printed paper, a ruler, a protractor and compasses. This picture is not to scale.</p>A restaurant, <i>R</i>, is on a bearing of 135° from the shop. The restaurant is 175 metres from the pond. Mark the <b>two</b> possible positions of the restaurant.`,`Draw the 135° bearing line from <i>S</i> and an arc of radius 3.5 cm around <i>P</i>; <i>R</i> is at the two places where they cross (±2°, ±2 mm). 2 marks for one correct point; otherwise 1 mark for the 135° bearing and 1 mark for 3.5 cm`],
[21,2,2,'2.4',`Expand and simplify. <p class="m">(<i>x</i> + 3)<sup>2</sup></p>`,`<i>x</i><sup>2</sup> + 6<i>x</i> + 9. 1 mark for three correct terms out of <i>x</i><sup>2</sup>, 3<i>x</i>, 3<i>x</i>, 9`],
[22,2,5,'5.5',`The diagram shows a triangular prism. The cross-section is a right-angled triangle.${PD({w:213.5,h:117.3,g:[["#d8d9da|n|0","M110.3 16L183.5 55.1L87.2 101.3L14 62.2L110.3 16"],["n|k|1","M14 62.2L14 101.3L87.2 101.3L14 62.2ZM183.5 55.1L110.3 16L110.3 17.5M110.3 20.2L110.3 52.3M110.3 53.7L110.3 55.1L111.7 55.1M114.5 55.1L180.7 55.1M182.1 55.1L183.5 55.1M87.2 101.3L183.5 55.1M14 101.3L15.3 100.6M17.8 99.4L107.7 56.3M109 55.7L110.3 55.1M14 62.2L110.3 16"],["n|k|0.5","M22.4 92.9L14 92.9L14 101.3L22.4 101.3Z"],["n|k|0.8","M110.3 47.8L117.6 47.8L117.6 55.1"]],t:[[35.4,113.4,13,"30 cm"],[139.5,88.8,13,"51 cm"],[199.8,49.6,13,"NOT TO"],[199.8,65.2,13,"SCALE"]]},'Triangular prism with the sloping face shaded')}<p class="tiny">The vertical side of the triangle is 16 cm.</p>Calculate the area of the <b>shaded</b> face of the prism.`,`1734 cm<sup>2</sup>. 1 mark for 16<sup>2</sup> + 30<sup>2</sup> (= 1156, so the slope is 34 cm), or 34 × 51`],
[23,3,4,'4.1',`Solve. <p class="m">${F(27,'4<i>x</i> – 3')} = 5</p>`,`<i>x</i> = 2.1. 2 marks for 27 = 20<i>x</i> – 15 or ${F(27,5)} = 4<i>x</i> – 3; 1 mark for 27 = 5(4<i>x</i> – 3)`],
[24,2,2,'2.6',`Anastasia thinks of two numbers <i>t</i> and <i>y</i>. (<i>t</i> – <i>y</i>) is a third of (<i>t</i> + <i>y</i>). Write <i>t</i> in terms of <i>y</i>.`,`<i>t</i> = 2<i>y</i>. 1 mark for <i>t</i> – <i>y</i> = ${F('<i>t</i> + <i>y</i>',3)} or 3(<i>t</i> – <i>y</i>) = <i>t</i> + <i>y</i>, or for <i>t</i> = –2<i>y</i>`],
[25,4,7,'',`Here is a shape made from two semicircles.${PD({w:219.1,h:234.5,g:[["n|k|1","M115.3 16C156 16 189.1 49 189.1 89.8C189.1 130.5 156 163.5 115.3 163.5L115.3 218.5C59.3 218.5 14 173.2 14 117.3C14 61.4 59.3 16 115.3 16M115.3 163.5L115.3 162.1M115.3 159.2L115.3 18.9M115.3 17.5L115.3 16"]],t:[[121.8,94.2,13,"20 cm"],[121.8,194.2,13,"8 cm"],[114.8,230.8,13,"C"],[111.8,11.3,13,"A"],[103.3,167.6,13,"B"]]},'Shape made from a large semicircle on AC and a small semicircle on AB')}<p class="tiny">NOT TO SCALE</p>The larger semicircle has diameter <i>AC</i>. The smaller semicircle has diameter <i>AB</i>. <i>ABC</i> is a straight line with <i>AB</i> = 20 cm and <i>BC</i> = 8 cm. Calculate the <b>perimeter</b> of the shape. Give your answer correct to 1 decimal place.`,`83.4 cm. 3 marks for 83, 83.3 to 83.43, 75.4, or 24π + 8; 2 marks for ${F('π × 20',2)} + ${F('π × (20 + 8)',2)}; 1 mark for either semicircle arc (10π or 14π)`]
]);

addPaper({id:'25O1',label:'October 2025',sess:'2025-10',p:1,calc:false,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2025/october/10_0862_01_4RP_AFP_tcm143-747537.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2025/october/10_0862_01_MS_4RP_AFP_tcm143-747535.pdf'},[
[1,1,3,'3.1',`Work out 35.8 × 10<sup>3</sup>`,`35 800`],
[2,1,1,'',`Draw a ring around the <b>two</b> calculations that will give a positive answer.<p class="m">–5 × 3 &nbsp;&nbsp; (–4)<sup>2</sup> &nbsp;&nbsp; –4 × –2 &nbsp;&nbsp; 16 ÷ –2</p>`,`(–4)<sup>2</sup> and –4 × –2 (both for the mark)`],
[3,1,5,'5.0',`The diagram shows two intersecting lines.${PD({w:140.4,h:109.1,g:[["n|k|1","M14 54.4L110.4 54.4M38.8 93.1L86.5 16"],["n|k|0.5","M36 54.4C36 64 41.1 72.4 48.7 77.1M76.9 31.6C84.5 36.3 89.6 44.8 89.6 54.4"]],t:[[44.4,65.8,13,"a"],[75.3,49.6,13,"b"]]},'Two intersecting lines with angles a and b opposite each other')}Angelique says, ‘Angle <i>a</i> and angle <i>b</i> are corresponding angles.’ She is <b>not</b> correct. Complete: Angle <i>a</i> and angle <i>b</i> are …… angles.`,`vertically opposite`],
[4,1,6,'6.0',`Ahmed wants to find out the amount of money students of different ages spend on lunch and which food is the most popular. Give <b>one</b> example of quantitative data he should collect.`,`For example: the amount of money spent, the student's age, or the number of students in each age group.`],
[5,2,3,'3.2',`Write the correct numbers in the boxes. <p class="m">0.84 ÷ 0.12 = □ ÷ 12 = □</p>`,`84 ÷ 12 = 7. 1 mark for 84 or 7 (in the correct order)`],
[6,2,5,'5.4',`Use compasses and a ruler to construct a triangle with all three interior angles of 60°. The base (65 mm) has been drawn for you. Do not rub out your construction arcs.<p class="tiny">Use the printed paper for this question.</p>`,`An accurate equilateral triangle with sides 65 mm and intersecting arcs shown (±2 mm, ±2°). 1 mark for an accurate triangle without arcs, or arcs drawn but a triangle of the wrong size`],
[7,1,2,'2.2',`Hiring a car costs $50 per day plus a fixed cost of $80. A car is hired for <i>n</i> days. Draw a ring around the formula for the total cost, $<i>C</i>.<p class="m"><i>C</i> = 50 + 80<i>n</i> &nbsp; <i>C</i> = 50<i>n</i> × 80 &nbsp; <i>C</i> = (50 + 80)<i>n</i> &nbsp; <i>C</i> = 50<i>n</i> + 80</p>`,`<i>C</i> = 50<i>n</i> + 80`],
[8,3,10,'',`Draw the graph of 4<i>x</i> + 5<i>y</i> = 40 on a grid from 0 to 10 on both axes. You may use a table with <i>x</i> = 0 and <i>y</i> = 0 to help you.`,`A ruled line from (0, 8) to (10, 0). 2 marks for two correct points plotted; 1 mark for one correct value`],
[9,3,5,'5.1',`The diagram shows an isosceles triangle with its vertices on two parallel lines.${PD({w:251.8,h:201,g:[["n|k|1","M14 90L153.7 16M46.9 72.6L184.6 92.1M18.6 185L221.8 71.4M53.7 165.3L46.9 72.6M90.6 46.3L96.9 46.1L93.3 51.3M141.4 113L147.7 112.8L144.1 117.9M113.9 126.8L118.1 134.3M108.7 77L107.5 85.4"],["n|k|0.5","M77.6 56.3C80.6 61.8 82.2 68.1 82.2 74.8C82.2 75.8 82.2 76.7 82.1 77.6M29.1 179.1C26.6 174.7 25.2 169.7 25.2 164.3C25.2 149 36.6 136.3 51.4 134.3"]],t:[[64.9,72.7,13,"a°"],[27.2,163.5,13,"110°"],[200,32.4,13,"NOT TO SCALE"]]},'Isosceles triangle between two parallel lines with angles a° and 110°')}Find the value of <i>a</i>.`,`<i>a</i> = 40. 1 mark for a base angle of 70, and 1 mark for the alternate angle 110 or co-interior angle 70; or 2 marks for the apex angle 40 or a full correct method such as 110 – (180 – 110)`],
[10,1,3,'3.3',`Draw a ring around the correct calculation to <b>increase</b> 88 by 13%.<p class="m">88 × 0.13 &nbsp; 13 × 0.88 &nbsp; 13 × 1.88 &nbsp; 88 × 1.13 &nbsp; 88 ÷ 0.13</p>`,`88 × 1.13`],
[11,1,14,'',`A prism has a cross-section that is a <b>regular</b> polygon. The prism has 4 planes of symmetry. Write down the mathematical name for the shape of the cross-section.`,`Equilateral triangle (accept regular triangle; not isosceles triangle or triangular prism)`],
[12,3,2,'2.3',subs([['a','Simplify <i>x</i><sup>4</sup> × <i>x</i><sup>5</sup> [1]'],['b','Write an integer in each box: □<i>y</i><sup>15</sup> ÷ 3<i>y</i><sup>□</sup> = 6<i>y</i><sup>8</sup> [2]']]),subs([['a','<i>x</i><sup>9</sup>'],['b','18 and 7 (1 mark for one of them, in the correct order)']])],
[13,2,7,'',`Use one of the symbols &gt;, &lt; or = to complete each statement.<br>1 000 000 micrometres …… 1 metre<br>100 nanometres …… 1 micrometre<br>1 000 000 kilometres …… 1 light year`,`=, &lt;, &lt;. 1 mark for two correct`],
[14,2,11,'',`Eva walks the length of her garden. She takes 20 seconds walking at a speed of 4 km/h. Find the number of seconds she takes at a speed of 5 km/h.`,`16 seconds. 1 mark for 4 × 20 (= 80) or ${F(4,5)} × 20`],
[15,2,2,'2.1',`Find the value of 5(<i>x</i> + 2)<sup>2</sup> – 7 when <i>x</i> = –3`,`–2. 1 mark for (–3 + 2)<sup>2</sup> = 1 or 5 × 1`],
[16,2,15,'',`The table shows the heights of children in class A and class B.<div class="scrollx"><table class="dt"><tr><th></th><th>Class A</th><th>Class B</th></tr><tr><th>Mean</th><td>1.40 m</td><td>1.42 m</td></tr><tr><th>Range</th><td>0.15 m</td><td>0.12 m</td></tr></table></div>Is each statement true, false, or you cannot tell?<br>(1) Children in class A are generally taller because the range for class A is larger.<br>(2) Children in class B are generally taller because the mean for class B is larger.<br>(3) The tallest child is in class B.`,`(1) false, (2) true, (3) cannot tell. 1 mark for two correct`],
[17,3,4,'4.1',`Solve. <p class="m">${F(40,'<i>x</i>')} = 20 &nbsp;&nbsp;&nbsp; ${F(8,'<i>y</i> – 3')} = 2</p>`,`<i>x</i> = 2 [1]; <i>y</i> = 7 [2] (1 mark for 8 = 2(<i>y</i> – 3))`],
[18,2,4,'4.3',`For this question, <i>x</i> can be an integer or a decimal. True or false?<br>(1) <i>x</i> &lt; –2 is equivalent to –2 &lt; <i>x</i><br>(2) 5 &gt; <i>x</i> is equivalent to 12<i>x</i> &lt; 60<br>(3) <i>x</i> ≥ 3 is equivalent to <i>x</i> &gt; 2<br>(4) 4<i>x</i> ≥ 12 is equivalent to <i>x</i> &gt; 3`,`(1) false, (2) true, (3) false, (4) false. 1 mark for three correct`],
[19,5,15,'',`The table shows the times taken for some athletes to complete a race.<div class="scrollx"><table class="dt"><tr><th>Time (<i>t</i> seconds)</th><th>Frequency</th></tr><tr><td>20 &lt; <i>t</i> ≤ 21</td><td>5</td></tr><tr><td>21 &lt; <i>t</i> ≤ 22</td><td>12</td></tr><tr><td>22 &lt; <i>t</i> ≤ 23</td><td>17</td></tr><tr><td>23 &lt; <i>t</i> ≤ 24</td><td>22</td></tr><tr><td>24 &lt; <i>t</i> ≤ 25</td><td>2</td></tr></table></div>`+subs([['a','Draw a frequency polygon (time 20 to 25 across, frequency 0 to 24 up). [3]'],['b','The slowest time was 24.1 seconds. Draw a ring around each possible value for the range of the times: 5 &nbsp; 4.2 &nbsp; 4 &nbsp; 3.1 &nbsp; 3 [2]']]),subs([['a','Points (20.5, 5), (21.5, 12), (22.5, 17), (23.5, 22), (24.5, 2) joined with straight lines. 2 marks for a correct shape shifted sideways; or 1 mark for four or five correct midpoints and 1 mark for four or five correct heights.'],['b','4 and 3.1. 1 mark for two correct and one wrong, or one correct and none wrong']])],
[20,4,9,'',`A sequence has a first term of 22. The term-to-term rule is to subtract 2${F(1,2)}.`+subs([['a','Show that the 10th term in this sequence is negative. [2]'],['b','Draw a ring around each value that is a term in this sequence: –8 &nbsp; –12 &nbsp; –23 &nbsp; –47 &nbsp; –88 [2]']]),subs([['a','For example, the 10th term is 22 – 9 × 2.5 = –0.5. 1 mark for 9 × 2.5 = 22.5 or the terms 19.5, 17, 14.5, …'],['b','–8, –23 and –88. 1 mark for three correct and one wrong, or two correct and none wrong']])],
[21,2,3,'3.2',`Here is a number fact: 102 292 ÷ 428 = 239. Use it to complete:<br>4.28 × 23.9 = ……<br>1022.92 ÷ 0.0239 = ……`,`102.292 and 42 800 (1 mark each)`],
[22,3,8,'',`Work out. <p class="m">2${F(7,25)} × (9.5 + ${F(1,2)})<sup>3</sup></p>`,`2280. 2 marks for 2.28 × 1000, or ${F(57,25)} × 1000; 1 mark for (9.5 + ½)<sup>3</sup> = 1000 or ${F(57,25)}`],
[23,3,11,'',`Point <i>A</i> is (–9, –4) and point <i>C</i> is (21, 11). Point <i>B</i> lies on the line <i>AC</i> with <i>AB</i> : <i>BC</i> = 2 : 3. Find the coordinates of point <i>B</i>.`,`(3, 2). 2 marks for one coordinate correct; 1 mark for (21 – –9) ÷ 5 or (11 – –4) ÷ 5 used`]
]);

addPaper({id:'25O2',label:'October 2025',sess:'2025-10',p:2,calc:true,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2025/october/10_0862_02_4RP_AFP_tcm143-747538.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2025/october/10_0862_02_MS_5RP_AFP_tcm143-747536.pdf'},[
[1,2,1,'1.1',subs([['a','Draw a ring around the irrational number in this list: '+F(4,5)+' &nbsp; 0.12 &nbsp; 2π &nbsp; –4.5 [1]'],['b','Calculate '+SQ(2)+' × '+SQ(32)+' [1]']]),subs([['a','2π'],['b','8 (accept ±8)']])],
[2,1,1,'1.2',`Write 30 000 in standard form.`,`3 × 10<sup>4</sup>`],
[3,1,2,'2.4',`Chen tries to factorise four expressions. Tick the <b>two</b> he has factorised correctly.<div class="scrollx"><table class="dt"><tr><th>Expression</th><td>3<i>x</i><sup>2</sup> + 6<i>x</i></td><td>8<i>a</i><sup>2</sup> + 24<i>a</i></td><td>6<i>y</i><sup>2</sup> + 9<i>y</i></td><td>14<i>b</i><sup>2</sup> – 21<i>b</i></td></tr><tr><th>Answer</th><td>3<i>x</i>(<i>x</i> + 2)</td><td>4<i>a</i>(2<i>a</i> + 8)</td><td>6<i>y</i>(<i>y</i> + 3)</td><td>7<i>b</i>(2<i>b</i> – 3)</td></tr></table></div>`,`3<i>x</i>(<i>x</i> + 2) and 7<i>b</i>(2<i>b</i> – 3) (both for the mark)`],
[4,1,7,'',`True or false?<br>(1) All squares are also rectangles.<br>(2) All parallelograms are also rhombuses.`,`(1) true, (2) false (both for the mark)`],
[5,1,1,'1.3',`Write a number in the box to make this statement correct. <p class="m">${F(1,'8<sup>4</sup>')} = 8<sup>□</sup></p>`,`–4`],
[6,1,1,'',`Insert <b>one</b> pair of brackets to make this statement true. <p class="m">14 + 36 ÷ 2 = 10</p>`,`(14 + 36) ÷ 2 = 10`],
[7,1,13,'',`Triangle A is reflected in the line <i>x</i> = –3 to give triangle B. Samira says, ‘Triangle B must be reflected in the line <i>y</i> = –3 to give triangle A.’ She is <b>not</b> correct. Complete: Triangle B is reflected in the line …… to give triangle A.`,`<i>x</i> = –3`],
[8,1,2,'2.2',`Mike thinks of a number, <i>n</i>. He adds 3 to his number. He then squares the result. Write an expression for the number Mike finishes with.`,`(<i>n</i> + 3)<sup>2</sup> (accept <i>n</i><sup>2</sup> + 6<i>n</i> + 9)`],
[9,2,2,'2.4',`Write a number in each box. <p class="m">(<i>k</i> + 5)(<i>k</i> + 9) = <i>k</i><sup>2</sup> + □<i>k</i> + 45<br>(<i>p</i> + 6)<sup>2</sup> = <i>p</i><sup>2</sup> + 12<i>p</i> + □</p>`,`14 and 36 (1 mark each)`],
[10,1,1,'1.1',`Write a <b>whole number</b> in the box. <p class="m">4 &lt; ${SQ('□')} &lt; 4.5</p>`,`17, 18, 19 or 20`],
[11,2,9,'',subs([['a','The <i>n</i>th term of a sequence is '+F('<i>n</i>',2)+'. Find the 12th term. [1]'],['b','Here are the first five terms of a different sequence: 1, 8, 27, 64, 125. Find the <i>n</i>th term. [1]']]),subs([['a','6'],['b','<i>n</i><sup>3</sup>']])],
[12,2,13,'',`On a scale drawing, 1 cm represents 10 km. A boat is 85 km from lighthouse <i>L</i> on a bearing of 110°. Mark the position of the boat.<p class="tiny">Use the printed paper and a protractor.</p>`,`A cross 8.5 cm from <i>L</i> on a bearing of 110° (±2°, ±2 mm). 1 mark for the bearing or the distance`],
[13,3,5,'5.3',subs([['a','Find the size of an exterior angle of a regular pentagon. [1]'],['b','A regular polygon has an interior angle of 170°. Work out the number of sides. [2]']]),subs([['a','72°'],['b','36. 1 mark for (180 – 170) × <i>n</i> = 360']])],
[14,3,12,'',`Lily records the colours of cars passing her window and writes the relative frequencies as probabilities.<div class="scrollx"><table class="dt"><tr><th>Colour</th><td>Red</td><td>Blue</td><td>Grey</td><td>Other</td></tr><tr><th>Probability</th><td>……</td><td>0.2</td><td>0.18</td><td>0.45</td></tr></table></div>`+subs([['a','Complete the table. [1]'],['b','On Tuesday 600 cars pass. Calculate the expected number that are blue or grey. [2]']]),subs([['a','Red: 0.17'],['b','228. 1 mark for 0.2 + 0.18 (= 0.38), or 120 or 108']])],
[15,1,7,'',`Is each polygon regular or not regular?<br>(1) 4 sides, 2 lines of symmetry and rotational symmetry of order 2<br>(2) 4 sides, 4 lines of symmetry and rotational symmetry of order 4<br>(3) 10 sides, 10 lines of symmetry and rotational symmetry of order 5`,`(1) not regular, (2) regular, (3) not regular (all three for the mark)`],
[16,2,3,'3.4',`The length, <i>L</i> metres, of a car is 3.2 metres correct to one decimal place. Complete: …… ≤ <i>L</i> &lt; ……`,`3.15 ≤ <i>L</i> &lt; 3.25. 1 mark for one correct`],
[17,2,13,'',`A triangle is drawn on the grid.${PG([0,10],[0,10],[['poly',[[6,6],[3,5],[4,3]]],['pt',[4,4],'C']],{u:22,noax:true,label:'Triangle and centre C on a grid'})}Draw the enlargement of the triangle by scale factor 2 from centre <i>C</i>.`,`Each vertex moves twice as far from <i>C</i>: with <i>C</i> as shown, the image vertices are 4 squares right and 4 up, 2 left and 2 up, and 2 down from <i>C</i>. 1 mark for two correct vertices or the correct size in the wrong place`],
[18,3,4,'4.2',`Solve these simultaneous equations. <p class="m">3<i>x</i> + 8<i>y</i> = 28<br><i>x</i> + 4<i>y</i> = 16</p>`,`<i>x</i> = –4, <i>y</i> = 5. 2 marks for one correct value; 1 mark for a correct method to eliminate one variable`],
[19,2,14,'',`A cylinder has a radius of 4.5 cm and a height of 20 cm. Calculate its volume.`,`1270 cm<sup>3</sup> (1271 to 1273; accept 405π). 1 mark for π × 4.5<sup>2</sup>`],
[20,3,2,'2.6',`Rearrange <i>y</i> = 6<i>x</i><sup>2</sup> – <i>a</i> to make <i>x</i> the subject.`,`<i>x</i> = ±${SQ(F('<i>y</i> + <i>a</i>',6))}. 1 mark each for isolating 6<i>x</i><sup>2</sup>, isolating <i>x</i><sup>2</sup>, and square rooting`],
[21,2,1,'',`Jamila rounds two numbers to 3 significant figures, but her answers are wrong. Write the correct answers.<br>207 499 (Jamila: 207 500) &nbsp; 0.034 78 (Jamila: 0.03)`,`207 000 and 0.0348 (1 mark each)`],
[22,3,9,'',`This mapping diagram is for the function <i>y</i> = 4<i>x</i><sup>2</sup>. Complete it with <b>three</b> different values: <i>x</i> = 5 → <i>y</i> = ……; <i>x</i> = …… → <i>y</i> = 36; <i>x</i> = …… → <i>y</i> = 36`,`100; 3 and –3 (1 mark each, 3 and –3 in either order)`],
[23,2,10,'',`Line L is drawn on the grid.${PG([-3,4],[-4,4],[['line',[-2,4],[10/3,-4]]],{u:28,label:'Line L through (–2, 4) and (2, –2)'})}Find the equation of line L. Give your answer in the form <i>y</i> = <i>mx</i> + <i>c</i>`,`<i>y</i> = –${F(3,2)}<i>x</i> + 1. 1 mark for gradient –${F(3,2)} or <i>c</i> = 1`],
[24,4,7,'',`A shape is formed by a semicircle with diameter <i>AB</i> joined to a right-angled triangle <i>ABC</i> (right angle at <i>A</i>). <i>AB</i> = 12 cm and <i>BC</i> = 15 cm. Calculate the total area of the shape.`,`111 cm<sup>2</sup> (110.5 to 110.6; accept 18π + 54). 3 marks for ½ × π × 6<sup>2</sup> + ½ × 12 × ${SQ('15<sup>2</sup> – 12<sup>2</sup>')}; 2 marks for the semicircle (18π) or <i>AC</i> = 9; 1 mark for π × 6<sup>2</sup> or <i>x</i><sup>2</sup> + 12<sup>2</sup> = 15<sup>2</sup>`],
[25,4,15,'',`A frequency diagram shows the masses of 34 melons: 1.2 to 1.4 kg: 7; 1.4 to 1.6 kg: 10; 1.6 to 1.8 kg: 14; 1.8 to 2.0 kg: 3.<p class="tiny">These frequencies are read from the graph in the paper.</p>Calculate an estimate of the mean mass of these melons.`,`1.58 kg (1.576…). 3 marks for (7 × 1.3 + 10 × 1.5 + 14 × 1.7 + 3 × 1.9) ÷ 34; 2 marks for the total 53.6; 1 mark for three correct midpoints or frequencies`]
]);

addPaper({id:'26J1',label:'May 2026',sess:'2026-05',p:1,calc:false,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2026/june/0862-Mathematics-May-2026-Checkpoint-Question-Paper-1.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2026/june/0862-Mathematics-May-2026-Checkpoint-Mark-Scheme-1.pdf'},[
[1,1,7,'',`Complete the sentence using a word from the box: nanometre, kilometre, millimetre, micrometre.<br>The most suitable unit for measuring the length of a river is the ……`,`kilometre`],
[2,1,2,'2.1',`Work out the value of ${F('<i>n</i><sup>4</sup>',2)} when <i>n</i> = 2`,`8`],
[3,1,7,'',`A circle has a radius of 5 cm. Use a value of 3 for π to calculate the approximate area of the circle.`,`75 cm<sup>2</sup>`],
[4,1,2,'2.6',`Make <i>h</i> the subject of the formula <i>h</i><sup>2</sup> = <i>w</i>`,`<i>h</i> = ±${SQ('<i>w</i>')} (accept <i>w</i><sup>½</sup>)`],
[5,2,8,'',`Calculate. <p class="m">(1 – ${F(5,9)}) × (1 – ${F(5,8)})</p>Give your answer as a fraction in its simplest form.`,`${F(1,6)}. 1 mark for ${F(4,9)} × ${F(3,8)} or better (must be fractions)`],
[6,1,13,'',`Here are two combinations of transformations: a translation followed by a reflection; a rotation followed by a reflection. How many of the two combinations result in a final shape that is congruent to the original shape?<br>none &nbsp; only one &nbsp; both &nbsp; not possible to say`,`both`],
[7,1,8,'',`Draw a ring around the conversion that is correct.<p class="m">${F(1,3)} = 0.3 &nbsp;&nbsp; ${F(2,3)} = 0.2̇ &nbsp;&nbsp; ${F(4,9)} = 4.9 &nbsp;&nbsp; ${F(5,9)} = 0.5̇</p><p class="tiny">A dot above a digit means it recurs.</p>`,`${F(5,9)} = 0.5̇ (0.555…)`],
[8,3,13,'',`The scale drawing shows the positions of towns <i>A</i>, <i>B</i> and <i>C</i>. Scale: 1 cm represents 10 km.${PD({w:207.3,h:164,g:[["n|k|1","M119.8 88.1L119.8 18.6M119.8 88.1L17.6 106.2M173.7 148L17.6 106.1M173.7 148L119.8 88.1M173.7 148L173.7 78.4M17.6 106.2L17.6 36.6"],["k|n|0","M116.2 22.3L119.8 16L123.4 22.3L116.2 22.3M170.1 82.2L173.7 75.8L177.3 82.2L170.1 82.2M14 40.3L17.6 34L21.2 40.3L14 40.3"],["n|k|0.5","M17.6 80C30.5 80 41.2 89.3 43.3 101.6M68.8 97.1C69.3 100.1 69.6 103.1 69.6 106.2C69.6 110.8 68.9 115.3 67.8 119.6M119.8 56.4C102.3 56.4 88.1 70.6 88.1 88.1C88.1 90 88.2 91.9 88.5 93.6M173.7 106.2C163 106.2 153.1 110.2 145.7 116.9"]],t:[[20.1,100.3,13,"80°"],[48.4,112.1,13,"25°"],[153.4,123.5,13,"42°"],[92.9,82.5,13,"100°"],[7.2,112.5,13,"A"],[111.5,101.9,13,"B"],[173.5,156.8,13,"C"],[158.5,70.2,13,"North"],[104.7,10.4,13,"North"],[2.4,28.4,13,"North"]]},'Towns A, B and C with north lines and angles 80°, 25°, 100° and 42°')}<p class="tiny">This picture is not at the real size. Measure distances on the printed paper.</p>`+subs([['a','Rajiv says, ‘The bearing of <i>B</i> from <i>C</i> is 042°.’ Explain why Rajiv is <b>not</b> correct. [1]'],['b','The bearing of town <i>C</i> from town <i>A</i> is ……°. In real life, the distance from town <i>A</i> to town <i>C</i> is …… km. [2]']]),subs([['a','For example: he has not measured clockwise from north; it should be 318°; the bearing should be bigger than 180° (a reflex angle).'],['b','105°; and a distance from 55 to 59 km (measured on the printed paper). 1 mark each']])],
[9,1,1,'1.1',`Match each calculation to the closest estimate of the answer: ${SQ('24.89')}, (–6.12)<sup>2</sup>, ${SQ('144.2')} with the estimates 12, 5, 36.`,`${SQ('24.89')} → 5; (–6.12)<sup>2</sup> → 36; ${SQ('144.2')} → 12 (all three for the mark)`],
[10,1,2,'2.2',`Chen says, ‘I think of a number, <i>n</i>. I add 5. Then I square.’ Write an expression for the number Chen finishes with.`,`(<i>n</i> + 5)<sup>2</sup> (accept <i>n</i><sup>2</sup> + 10<i>n</i> + 25, but not <i>n</i><sup>2</sup> + 25)`],
[11,1,3,'3.3',`Coat A originally costs $60 and coat B $70. The cost of coat A increases by 10%. The cost of coat B decreases by 5%. Tick to show if each statement is correct or not correct.<br>(1) The new cost of coat A is greater than $70.<br>(2) The new cost of coat B is $66.50`,`(1) not correct (it is $66); (2) correct. Both for the mark.`],
[12,2,15,'',`Mia asks men, women and children if they like four activities. Her compound bar chart shows these numbers:<div class="scrollx"><table class="dt"><tr><th></th><th>meet friends</th><th>play sport</th><th>watch a movie</th><th>go for a walk</th></tr><tr><th>men</th><td>7</td><td>14</td><td>6</td><td>3</td></tr><tr><th>women</th><td>11</td><td>5</td><td>10</td><td>12</td></tr><tr><th>children</th><td>13</td><td>17</td><td>8</td><td>2</td></tr></table></div><p class="tiny">These values are read from the bar chart in the paper.</p>Tick to show if each statement is true or false.<br>(1) 12 men said they like to play sport.<br>(2) A total of 17 people said they like to go for a walk.<br>(3) 13 children said they like to meet friends.<br>(4) 16 women said they like to watch a movie.`,`(1) false (14 men), (2) true, (3) true, (4) false (10 women). 1 mark for three correct.`],
[13,2,11,'',`The ratio of the distance Lily drives to the distance Samira drives is 2 : 5. Samira drives 210 km <b>more</b> than Lily. Calculate the distance Lily drives.`,`140 km. 1 mark for 210 ÷ (5 – 2) (= 70)`],
[14,1,13,'',`A rectangle has a perimeter of <i>k</i> cm. It is enlarged by a scale factor of 20. The enlarged rectangle has a perimeter of 260 cm. Find the value of <i>k</i>.`,`<i>k</i> = 13`],
[15,2,3,'3.2',`Calculate. <p class="m">${F('–1.2 × 5','–0.4')}</p>`,`15. 1 mark for an answer with digits 15 (e.g. –15, 1.5), or a correct step such as 1.2 × 5 = 6, 5 ÷ 0.4 = 12.5 or 1.2 ÷ 0.4 = 3`],
[16,5,15,'',`Oliver records the number of passengers on some buses. This back-to-back stem-and-leaf diagram shows the passengers on eight buses in the town centre.<div class="scrollx"><table class="dt"><tr><th>countryside</th><th></th><th>town centre</th></tr><tr><td></td><th>2</th><td></td></tr><tr><td></td><th>3</th><td>8</td></tr><tr><td></td><th>4</th><td>0 3 7 9</td></tr><tr><td></td><th>5</th><td>3 4 4</td></tr></table></div><p class="tiny">Key: 2 | 3 | 8 represents …… passengers on a bus in the countryside and …… passengers on a bus in the town centre.</p>The passengers on the eight buses in the countryside: 48, 32, 27, 32, 50, 41, 23, 27`+subs([['a','Complete the back-to-back stem-and-leaf diagram (including the key). [3]'],['b','Complete the table: countryside median 32, range 27; town centre median ……, range …… [2]']]),subs([['a','Countryside leaves (reading out from the stem): 2 | 3 7 7; 3 | 2 2; 4 | 1 8; 5 | 0. Key: 32 (countryside) and 38 (town). 2 marks for a correct ordered diagram (1 mark for two correctly ordered rows) and 1 mark for the key.'],['b','Town centre median 48, range 16']])],
[17,4,12,'',subs([['a','Carlos has two biased dice. The probability of rolling an even number on dice C is 0.6, and on dice D is 0.45. Complete the tree diagram (dice C: even 0.6, odd ……; then dice D after each: even 0.45 / odd ……, even …… / odd ……). [2]'],['b','Spinner E has sides 1 to 5 and spinner F has sides 1 to 9 (both fair). Carlos says, ‘There are 14 numbers in total and 6 of them are even, so the probability of spinning an even number on both spinners is '+F(6,14)+'.’ He is not correct. Find the correct probability of spinning an even number on both spinners. [2]']]),subs([['a','Dice C odd 0.4; dice D: odd 0.55 on both branches, even 0.45 on the second branch. 1 mark for 0.4 or 0.55 in a correct place'],['b',F(8,45)+'. 1 mark for identifying the eight outcomes, or '+F(2,5)+' × '+F(4,9)]])],
[18,2,10,'',`The diagram shows the graph of a straight line.${PG([0,8],[0,7],[['line',[0,3],[8,7]]],{label:'Line through (0, 3) and (8, 7)'})}Find the equation of the line. Give your answer in the form <i>y</i> = <i>mx</i> + <i>c</i>`,`<i>y</i> = ${F(1,2)}<i>x</i> + 3. 1 mark for gradient ${F(1,2)} or <i>c</i> = 3`],
[19,2,5,'5.3',`The interior angle of a regular polygon is 150°. Find the number of sides of the polygon.`,`12. 1 mark for 360 ÷ (180 – 150)`],
[20,1,3,'3.1',`Work out 12.3 × 10<sup>–4</sup>`,`0.00123`],
[21,1,2,'2.2',`Narrow ribbon costs 25 cents per metre. Wide ribbon costs 40 cents per metre. Eva sells <i>n</i> metres of narrow ribbon and <i>w</i> metres of wide ribbon for $7.75 in total. Tick each function that correctly represents this.<br>(1) 775 = 25<i>n</i> + 40<i>w</i> &nbsp; (2) 7.75 = 25<i>n</i> + 40<i>w</i> &nbsp; (3) 7.75 = 0.25<i>n</i> + 0.40<i>w</i>`,`(1) and (3). Both ticks for the mark.`],
[22,1,1,'1.1',`Write a <b>whole number</b> in the box to make this statement true. <p class="m">3 &lt; ${SQ('□')} &lt; 4</p>`,`Any of 10, 11, 12, 13, 14 or 15`],
[23,2,13,'',`The diagram shows shape P drawn on a grid.${PG([-6,9],[-6,9],[['poly',[[2,2],[2,4],[6,3],[4,2]]]],{u:20,label:'Shape P with vertices (2, 2), (2, 4), (6, 3) and (4, 2)'})}Shape P is reflected in the line <i>y</i> = 1 to make shape Q. Shape Q is then translated by (1 over –3) to make shape R. Draw shape R on the grid.`,`Shape R has vertices (3, –3), (5, –3), (3, –5) and (7, –4). 1 mark for shape Q correct, or for the correct translation of your shape Q`],
[24,2,10,'',`Tick to show if each fact about the line <i>y</i> = 1 – 5<i>x</i> is true or false.<br>(1) The line passes through the point (–2, 11).<br>(2) The line is parallel to <i>y</i> = 5<i>x</i> – 1<br>(3) The line intersects the <i>x</i>-axis at the point (–5, 0).<br>(4) When <i>x</i> increases by 1, <i>y</i> decreases by 5`,`(1) true, (2) false, (3) false, (4) true. 1 mark for three correct.`],
[25,2,3,'3.4',`The mass of a suitcase is 11.30 kg correct to 2 decimal places. Find the lower bound and the upper bound of the mass.`,`Lower bound 11.295 kg, upper bound 11.305 kg (1 mark each)`],
[26,4,10,'',`Draw the graph of <i>y</i> = <i>x</i><sup>2</sup> + 1 for values of <i>x</i> between –3 and 3. You may use the table to help you.<div class="scrollx"><table class="dt"><tr><th><i>x</i></th><td>–3</td><td>–2</td><td>–1</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th><i>y</i></th><td>10</td><td>5</td><td></td><td></td><td></td><td></td><td></td></tr></table></div><p class="tiny">The grid runs from <i>x</i> = –3 to 3 and <i>y</i> = –4 to 12.</p>`,`Table: 10, 5, 2, 1, 2, 5, 10, and a smooth curve through the points. 2 marks for the completed table (1 mark for three correct values) and 1 mark for five points plotted correctly. A ruled (straight-line) graph scores 3.`],
[27,3,2,'2.4',`The diagram shows a rectangle with a smaller rectangle cut out of it. All measurements are in centimetres.${PD({w:300,h:150,g:[["#d8d9da|n|0","M73.2 75.5L193.8 75.5L193.8 33.6L268.1 33.6L268.1 123.1L73.2 123.1L73.2 75.5"],["n|k|1","M73.2 75.5L193.8 75.5L193.8 33.6L268.1 33.6L268.1 123.1L73.2 123.1L73.2 75.5Z"],["n|k|0.5","M73.2 75.5L73.2 33.6L193.8 33.6M189.4 22.9L77.6 22.9M263.7 135.4L77.6 135.4M280.5 118.6L280.5 38M49.1 71.1L49.1 38"],["k|n|0","M188.4 21.5L193.8 22.9L188.4 24.4ZM78.6 21.5L73.2 22.9L78.6 24.4ZM262.7 133.9L268.1 135.4L262.7 136.8ZM78.6 133.9L73.2 135.4L78.6 136.8ZM281.9 117.6L280.5 123.1L279 117.6ZM281.9 39L280.5 33.6L279 39ZM50.6 39L49.1 33.6L47.7 39ZM50.6 70.1L49.1 75.5L47.7 70.1Z"]],t:[[119.9,19,13,"x + 5"],[18,58.8,13,"x – 2"],[285,81.7,13,"12"],[164.1,148,13,"20"]]},'A 20 by 12 rectangle with an (x + 5) by (x – 2) rectangle cut from one corner')}<p class="tiny">Not to scale.</p>Write an expression for the <b>shaded</b> area. Give your answer in its simplest form.`,`250 – <i>x</i><sup>2</sup> – 3<i>x</i> cm<sup>2</sup>. 1 mark for 20 × 12 – (<i>x</i> – 2)(<i>x</i> + 5), and 1 mark for four correct terms in the expansion (<i>x</i><sup>2</sup> + 5<i>x</i> – 2<i>x</i> – 10)`]
]);

addPaper({id:'26J2',label:'May 2026',sess:'2026-05',p:2,calc:true,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2026/june/0862-Mathematics-May-2026-Checkpoint-Question-Paper-2.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2026/june/0862-Mathematics-May-2026-Checkpoint-Mark-Scheme-2.pdf'},[
[1,1,5,'5.3',`Find the exterior angle of a regular 15-sided polygon.`,`24°`],
[2,1,1,'1.1',`Calculate. <p class="m">${SQ('216 × 24')}</p>`,`72 (accept ±72)`],
[3,1,4,'4.1',`Solve. <p class="m">${F(145,'<i>p</i>')} = 5</p>`,`<i>p</i> = 29`],
[4,1,1,'1.2',`Write 70 000 in standard form.`,`7 × 10<sup>4</sup>`],
[5,1,2,'2.3',`Write the correct power in the box. <p class="m">(<i>x</i><sup>7</sup>)<sup>2</sup> = <i>x</i><sup>□</sup></p>`,`14`],
[6,1,6,'6.0',`Mike collects some data from each student in his class. Draw a ring around the data that is quantitative.<br>name &nbsp; hair colour &nbsp; height in cm &nbsp; favourite food`,`height in cm`],
[7,2,1,'1.0',`Here is a function machine: input → <b>cube</b> → output. Complete the table: input 4, output ……; input ……, output 343.`,`64; 7 (1 mark each; not 7<sup>3</sup>)`],
[8,1,12,'',`A bag contains 10 coloured counters: 6 pink, 3 white and 1 brown. Angelique picks a counter at random. Find the probability that it is pink or white.`,`${F(9,10)} or equivalent`],
[9,2,4,'4.2',`Solve the simultaneous equations. <p class="m">5<i>x</i> – 4<i>y</i> = 18<br>2<i>x</i> + 4<i>y</i> = 24</p>`,`<i>x</i> = 6, <i>y</i> = 3. 1 mark for one correct value`],
[10,1,1,'',`Write each of –8, 7 and 0.3 in the correct place in the table.<div class="scrollx"><table class="dt"><tr><th></th><th>an integer</th><th>not an integer</th></tr><tr><th>a natural number</th><td></td><td></td></tr><tr><th>not a natural number</th><td></td><td></td></tr></table></div>`,`7: integer and natural. –8: integer, not natural. 0.3: not an integer, not natural. (All three for the mark.)`],
[11,1,10,'',`The distance–time graph for a car journey goes from 0 km at 8 am to 100 km at 10 am, then to 200 km at 11 am.Calculate the speed of the car between 8 am and 10 am. Give your answer in km/h.`,`50 km/h`],
[12,2,14,'',`A prism has a cross-section that is a regular octagon.`+subs([['a','The area of the cross-section is 25 cm<sup>2</sup>. The length of the prism is 14 cm. Find the volume. [1]'],['b','Draw a ring around the number of planes of symmetry of this prism: 1 &nbsp; 4 &nbsp; 5 &nbsp; 8 &nbsp; 9 [1]']]),subs([['a','350 cm<sup>3</sup>'],['b','9']])],
[13,2,10,'',`Point <i>A</i> has coordinates (0, 3) and point <i>B</i> has coordinates (16, 23). Point <i>Q</i> lies ${F(1,4)} of the way along the line <i>AB</i> from <i>A</i>. Find the coordinates of point <i>Q</i>.`,`<i>Q</i> = (4, 8). 1 mark for each coordinate`],
[14,1,6,'6.2',`Naomi wants to find the average height of plants in her garden. Her plan: at random, pick a part of the garden with an area of 1 m<sup>2</sup>, then measure the heights of the five tallest plants in this part. Give a reason why her sampling method may be biased.`,`Any correct reason, for example: she only uses 1 m<sup>2</sup> of her garden; her sample is small (only five plants); she only measures the five tallest; she hasn't picked the plants at random.`],
[15,2,9,'',`A sequence has a term-to-term rule ‘multiply by <i>h</i>’ where <i>h</i> is a constant. The 3rd term is 7. The 6th term is 56. Find the 5th term.`,`28. 1 mark for ${F(56,7)}, <i>h</i><sup>3</sup> = 8 or <i>h</i> = 2`],
[16,1,10,'',`Equations of straight lines have been placed in a Venn diagram. The two circles are ‘parallel lines’ and ‘lines with the same <i>y</i>-intercept’.<br>Only in ‘parallel lines’: <i>y</i> = 7<i>x</i> – 2 and <i>y</i> = 7 + 7<i>x</i><br>In both circles: <i>y</i> = 7<i>x</i> + 4<br>Only in ‘same <i>y</i>-intercept’: <i>y</i> = 4 – 7<i>x</i> and <i>y</i> = 4 + 4<i>x</i><br>Where should <i>y</i> = 4<i>x</i> + 7 go?`,`Inside the box but outside both circles.`],
[17,2,1,'1.3',`Find the value of <i>t</i> and the value of <i>w</i>. <p class="m">13<sup>10</sup> × 13<sup>–6</sup> = 13<sup><i>t</i></sup> &nbsp;&nbsp; 17 × 17<sup>3</sup> × 17<sup>–2</sup> = 17<sup><i>w</i></sup></p>`,`<i>t</i> = 4, <i>w</i> = 2 (1 mark each)`],
[18,3,9,'',`The table shows five linear sequences. Complete it.<div class="scrollx"><table class="dt"><tr><th>sequence</th><th>first four terms</th><th>how it relates to sequence A</th><th><i>n</i>th term</th></tr><tr><td>A</td><td>5, 7, 9, 11</td><td></td><td>2<i>n</i> + 3</td></tr><tr><td>B</td><td>7, 9, 11, 13</td><td>Add 2 to each term in sequence A</td><td>2<i>n</i> + 5</td></tr><tr><td>C</td><td>……</td><td>……</td><td>2<i>n</i> – 7</td></tr><tr><td>D</td><td>……</td><td>Multiply each term in sequence A by 3</td><td>……</td></tr><tr><td>E</td><td>–5, –7, –9, –11</td><td>……</td><td>……</td></tr></table></div>`,`C: –5, –3, –1, 1; subtract 10. D: 15, 21, 27, 33; 6<i>n</i> + 9. E: multiply by –1; –2<i>n</i> – 3. 2 marks for four correct boxes, 1 mark for two.`],
[19,2,3,'3.3',`In 2024 a bike costs $1200. In 2025 the cost decreases by 5% of its cost in 2024. In 2026 the cost decreases by 10% of its cost in 2025. Find the final cost after both decreases.`,`$1026. 1 mark for 1200 × 0.95 × 0.9 (decreasing by 15% to 1020 scores 0)`],
[20,3,7,'',`A shape is made by joining a semicircle with diameter <i>AB</i> to square <i>ABCD</i>. The square has a side length of 26 mm. Find the area of the shape.`,`941 to 942 mm<sup>2</sup>. 2 marks for 26<sup>2</sup> + π × 13<sup>2</sup> ÷ 2; 1 mark for π × 13<sup>2</sup> (530.6 to 531.1) or π × 13<sup>2</sup> ÷ 2 (265 to 266)`],
[21,4,4,'4.3',`Yuri has two boxes. Box C contains 7<i>k</i> – 6 counters and box D contains 50 counters. Box C contains fewer counters than box D. <i>k</i> is an integer. By writing and solving an inequality in terms of <i>k</i>, find the <b>greatest</b> possible number of counters in box C.`,`43, with a correct inequality such as 7<i>k</i> – 6 &lt; 50. 3 marks for 43 without the inequality; 2 marks for <i>k</i> &lt; 8 or <i>k</i> = 7; 1 mark for 7<i>k</i> – 6 &lt; 50`],
[22,3,13,'',`The diagram shows two triangles, <i>ABC</i> and <i>DEF</i>.${PG([-2,12],[-4,6],[['poly',[[2,2],[3,0],[5,1]]],['poly',[[-1,5],[3,-3],[11,1]]],['pt',[2,2],'A'],['pt',[3,0],'B'],['pt',[5,1],'C'],['pt',[-1,5],'D'],['pt',[3,-3],'E'],['pt',[11,1],'F']],{u:22,label:'Triangle ABC with A(2, 2), B(3, 0), C(5, 1) and triangle DEF with D(–1, 5), E(3, –3), F(11, 1)'})}Describe fully the <b>single</b> transformation that maps triangle <i>ABC</i> onto triangle <i>DEF</i>.`,`Enlargement, scale factor 4, centre (3, 1). 1 mark for each part`],
[23,3,15,'',`The table shows the heights of 20 horses.<div class="scrollx"><table class="dt"><tr><th>height, <i>h</i> cm</th><th>frequency</th></tr><tr><td>140 ≤ <i>h</i> &lt; 150</td><td>2</td></tr><tr><td>150 ≤ <i>h</i> &lt; 160</td><td>5</td></tr><tr><td>160 ≤ <i>h</i> &lt; 170</td><td>10</td></tr><tr><td>170 ≤ <i>h</i> &lt; 180</td><td>3</td></tr></table></div>Calculate an estimate of the mean height of the horses.`,`162 cm. 2 marks for 2 × 145 + 5 × 155 + 10 × 165 + 3 × 175 (= 3240); 1 mark for three correct midpoints`],
[24,4,7,'',`A wheel on Safia’s car has a radius of 304 mm. The wheel makes 28 complete revolutions as she drives in a straight line. Show that Safia drives less than 60 metres.`,`2 × π × 304 × 28 ÷ 1000 = 53.45 to 53.5 m, which is less than 60 m. 3 marks for the full method; 2 marks for 2 × π × 304 × 28; 1 mark for 2 × π × 304`],
[25,2,9,'',`Here are the first five terms of a sequence: 4, 7, 12, 19, 28. Find the <i>n</i>th term.`,`<i>n</i><sup>2</sup> + 3. 1 mark for any quadratic <i>n</i>th term or a second difference of 2`],
[26,3,5,'5.5',`The diagram shows a triangular prism. The cross-section is a right-angled triangle with sides 10 cm and <i>x</i> cm next to the right angle. The prism is 40 cm long. The area of the <b>largest</b> face of the prism is 1040 cm<sup>2</sup>. Find the value of <i>x</i>.`,`<i>x</i> = 24. 1 mark for 1040 ÷ 40 (= 26) and 1 mark for 10<sup>2</sup> + <i>x</i><sup>2</sup> = 26<sup>2</sup>`]
]);

addPaper({id:'26M1',label:'March 2026',sess:'2026-03',p:1,calc:false,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2026/february/0862-Mathematics-March-2026-Checkpoint-Question-Paper-1.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2026/february/0862-Mathematics-March-2026-Checkpoint-Mark-Scheme-1.pdf'},[
[1,1,2,'2.1',`Work out the value of 10(<i>n</i> + 1)<sup>4</sup> when <i>n</i> = 1`,`160`],
[2,1,6,'6.0',`Tick (✓) to show if each piece of data is qualitative or quantitative.<div class="scrollx"><table class="dt"><tr><th></th><th>qualitative</th><th>quantitative</th></tr><tr><td>The number of people in a room.</td><td>${TK}</td><td>${TK}</td></tr><tr><td>The hair colour of a person.</td><td>${TK}</td><td>${TK}</td></tr></table></div>`,`Number of people: quantitative. Hair colour: qualitative. (Both ticks correct for the mark.)`],
[3,3,1,'1.3',`Eva writes these incorrect statements.<p class="m">6<sup>0</sup> = 0 &nbsp;&nbsp; 15<sup>2</sup> × 15<sup>7</sup> = 15<sup>14</sup> &nbsp;&nbsp; 27<sup>12</sup> ÷ 27<sup>3</sup> = 1<sup>4</sup></p>Write a number in each box to make Eva’s statements correct.<p class="m">6<sup>0</sup> = □ &nbsp;&nbsp; 15<sup>2</sup> × 15<sup>7</sup> = 15<sup>□</sup> &nbsp;&nbsp; 27<sup>12</sup> ÷ 27<sup>3</sup> = □<sup>□</sup></p>`,`6<sup>0</sup> = 1; 15<sup>2</sup> × 15<sup>7</sup> = 15<sup>9</sup>; 27<sup>12</sup> ÷ 27<sup>3</sup> = 27<sup>9</sup>. 1 mark for each correct statement (27 and 9 must both be correct).`],
[4,1,13,'',`A square has a perimeter of 8 cm. The square is enlarged so that the image has a perimeter of 88 cm. Find the scale factor of the enlargement.`,`11 (not as a ratio such as 1 : 11)`],
[5,2,13,'',`The diagram shows the position of tree <i>T</i> and pond <i>P</i>.${PD({w:178.1,h:174.9,g:[["n|k|0.7","M16.2 157.5L16.2 86.7M145.9 93.4L145.9 22.7"],["k|n|0","M18.3 88.2L16.2 80.1L14 88.2L18.3 88.2M17.6 157.5C17.6 158.3 16.9 158.9 16.2 158.9C15.4 158.9 14.7 158.3 14.7 157.5C14.7 156.7 15.4 156.1 16.2 156.1C16.9 156.1 17.6 156.7 17.6 157.5M148.1 24.2L145.9 16L143.7 24.2L148.1 24.2M147.3 93.4C147.3 94.2 146.7 94.9 145.9 94.9C145.1 94.9 144.5 94.2 144.5 93.4C144.5 92.7 145.1 92 145.9 92C146.7 92 147.3 92.7 147.3 93.4"]],t:[[1,77.3,13,"North"],[12.7,171.7,13,"T"],[130.7,13.2,13,"North"],[142,107.6,13,"P"]]},'Tree T and pond P with north lines')}A bench, <i>B</i>, is on a bearing of 080° from <i>T</i> and on a bearing of 140° from <i>P</i>. Mark the position of <i>B</i> on the diagram.<p class="tiny">To do this accurately, use the printed paper and a protractor.</p>`,`<i>B</i> is where the line on a bearing of 080° from <i>T</i> crosses the line on a bearing of 140° from <i>P</i> (tolerance ±2°). 1 mark for one correct bearing drawn.`],
[6,2,1,'',`Work out. <p class="m">2<sup>3</sup> + (2${F(1,2)} + 1.5)<sup>2</sup></p>`,`24. 1 mark for (2½ + 1.5)<sup>2</sup> = 16`],
[7,1,15,'',`Here are the marks scored by two boys in their last six science exam papers.<div class="scrollx"><table class="dt"><tr><th>Pierre</th><td>58%</td><td>62%</td><td>64%</td><td>67%</td><td>75%</td><td>77%</td></tr><tr><th>Yuri</th><td>74%</td><td>75%</td><td>77%</td><td>81%</td><td>83%</td><td>84%</td></tr></table></div>Tick the correct words to complete each statement.<br>You cannot use the &nbsp;mean / median / mode&nbsp; to compare the average mark for each boy.<br>This is because &nbsp;it is too high / it is too low / it does not exist.`,`mode, and it does not exist (both ticks correct for the mark)`],
[8,1,1,'1.3',`${F(1,'15<sup>8</sup>')} = 15<sup><i>p</i></sup> &nbsp; Find the value of <i>p</i>.`,`<i>p</i> = –8 (do not accept 15<sup>–8</sup>)`],
[9,1,10,'',`<i>A</i> is the point (0, 0) and <i>C</i> is the point (12, 4). <i>ABC</i> is a straight line. <i>B</i> is the point (<i>x</i>, 1). Find the value of <i>x</i>.`,`<i>x</i> = 3`],
[10,1,9,'',`A sequence has an <i>n</i>th term of ${F('<i>n</i>',4)}. Find the 40th term in this sequence.`,`10`],
[11,3,12,'',`Safia rolls a fair dice. She then spins a fair spinner with sides labelled 1 to 7. She records if her results are odd or even. She starts to draw this tree diagram.<div class="scrollx"><table class="dt"><tr><th>dice</th><th>spinner</th></tr><tr><td rowspan="2">odd: ${F(1,2)}</td><td>odd: ${F(4,7)}</td></tr><tr><td>even: ……</td></tr><tr><td rowspan="2">even: ……</td><td>odd: ……</td></tr><tr><td>even: ……</td></tr></table></div>`+subs([['a','Write the four missing probabilities on the tree diagram. [2]'],['b',`A different spinner has a probability of ${F(2,5)} of landing on a red section. This spinner is spun 1500 times. Work out the number of times this spinner is expected to land on a red section. [1]`]]),subs([['a',`Dice even ${F(1,2)}; after odd, spinner even ${F(3,7)}; after even, spinner odd ${F(4,7)} and even ${F(3,7)}. 1 mark for two or three correct.`],['b','600 (accept "600 out of 1500" but not '+F(600,1500)+')']])],
[12,1,13,'',`Tick to show if each combination of transformations results in a final image that is congruent or <b>not</b> congruent to the original object.<br>(1) A reflection in the line <i>x</i> = 2 followed by a translation of (–3 over 2).<br>(2) A rotation of 90° clockwise about (1, 2) followed by a reflection in the line <i>y</i> = <i>x</i>`,`Both are congruent (both ticks correct for the mark).`],
[13,3,8,'',`Calculate. <p class="m">${F(4,7)} ÷ 2${F(2,3)}</p>Give your answer as a fraction in its simplest form.`,`${F(3,14)}. 2 marks for ${F(4,7)} × ${F(3,8)} or ${F(12,21)} ÷ ${F(56,21)}; 1 mark for ${F(8,3)} or ${F(3,8)}`],
[14,1,8,'',`A fraction, <i>f</i>, lies in this interval: ${F(27,56)} &lt; <i>f</i> &lt; ${F(27,53)}. Write a possible value of <i>f</i>.`,`Any fraction in the interval, for example ${F(27,54)}, ${F(27,55)}, ${F(1,2)}, ${F(28,56)}`],
[15,2,14,'',`The diagram shows a prism with a height of <i>h</i> cm.${PD({w:132.1,h:107.7,g:[["n|k|0.5","M14 79L15.4 77.6M16.7 76.3L28.4 64.5M28.4 64.5L29.8 63.1L31.8 63.1M33.8 63.1L76.3 63.1L100.3 76M100.3 76L102.1 76.9M29.8 63.1L29.8 61.1M29.8 59.1L29.8 18M29.8 18L29.8 16M76.3 16L76.3 18M76.3 20L76.3 61.1M76.3 61.1L76.3 63.1"],["n|k|1","M102.1 76.9L83.4 91.7L36.9 91.7L14 79L14 32L29.8 16L76.3 16L102.1 29.9L102.1 76.9Z"],["n|k|0.7","M14 32L36.9 44.6L83.4 44.6L102.1 29.9M83.4 44.6L83.4 91.7M36.9 44.6L36.9 91.7"]],t:[[106.1,57.4,13,"h"],[114.3,57.4,13,"cm"]]},'Hexagonal prism of height h cm')}<p class="tiny">Not to scale.</p>`+subs([['a','The cross-section of the prism is a regular hexagon. Write the number of planes of symmetry of this prism. [1]'],['b','The cross-section has an area of 50 cm<sup>2</sup>. The volume of the prism is 250 cm<sup>3</sup>. Calculate the value of <i>h</i>. [1]']]),subs([['a','7'],['b','<i>h</i> = 5']])],
[16,1,3,'3.2',`For the calculation <i>w</i> ÷ <i>d</i> = 20, <i>w</i> is a whole number and <i>d</i> is a decimal smaller than 1. Write a possible value for <i>w</i> and a possible value for <i>d</i>.`,`Any values that fit all three conditions, for example <i>w</i> = 10, <i>d</i> = 0.5; or <i>w</i> = 2, <i>d</i> = 0.1; or <i>w</i> = 5, <i>d</i> = 0.25`],
[17,2,4,'4.3',`Solve. <p class="m">5<i>x</i> + 2 ≥ 2<i>x</i> + 8</p>`,`<i>x</i> ≥ 2. 1 mark for 5<i>x</i> – 2<i>x</i> ≥ 8 – 2 (an answer of <i>x</i> = 2 scores 1 mark only)`],
[18,1,13,'',`The diagram shows a parallelogram on a grid.${PG([0,10],[0,7],[['poly',[[4,4],[6,4],[5,3],[3,3]]]],{label:'Parallelogram with vertices (4, 4), (6, 4), (5, 3) and (3, 3)'})}The parallelogram is translated by (3 over –1). Draw a ring around each of the coordinates that are vertices of the parallelogram after this translation.<p class="m">(6, 2) &nbsp; (3, 7) &nbsp; (9, 5) &nbsp; (9, 3) &nbsp; (4, 6)</p>`,`(6, 2) and (9, 3) (both for the mark)`],
[19,2,4,'4.2',`Solve the simultaneous equations. <p class="m"><i>x</i> – 3<i>y</i> = –17<br>–2<i>x</i> + 3<i>y</i> = 19</p>`,`<i>x</i> = –2, <i>y</i> = 5. 1 mark for one correct value`],
[20,1,1,'1.1',`Draw a ring around the value that is <b>closest</b> to ${CR(60)}. <p class="m">3 &nbsp; 4 &nbsp; 8 &nbsp; 20</p>`,`4`],
[21,1,9,'',`Complete the table.<div class="scrollx"><table class="dt"><tr><th></th><th>first five terms</th><th><i>n</i>th term</th></tr><tr><th>sequence A</th><td>3, 6, 11, 18, 27</td><td><i>n</i><sup>2</sup> + 2</td></tr><tr><th>sequence B</th><td>4, 7, 12, 19, 28</td><td>……</td></tr></table></div>`,`<i>n</i><sup>2</sup> + 3 (accept equivalents)`],
[22,1,3,'3.1',`Work out 40.5 × 10<sup>–3</sup>. Give your answer as a decimal.`,`0.0405`],
[23,1,5,'5.2',`Polygons A, B and C are all regular polygons. Tick to show which will tessellate and which will not. One has been done for you.<div class="scrollx"><table class="dt"><tr><th>polygon</th><th>interior angle</th><th>will tessellate</th><th>will not tessellate</th></tr><tr><td>A</td><td>60°</td><td>✓</td><td></td></tr><tr><td>B</td><td>108°</td><td>${TK}</td><td>${TK}</td></tr><tr><td>C</td><td>120°</td><td>${TK}</td><td>${TK}</td></tr></table></div>`,`B will not tessellate; C will tessellate (both for the mark)`],
[24,2,2,'2.4',`Expand and simplify. <p class="m">(<i>x</i> + 10)(<i>x</i> – 3)</p>`,`<i>x</i><sup>2</sup> + 7<i>x</i> – 30. 1 mark for three correct terms from <i>x</i><sup>2</sup> + 10<i>x</i> – 3<i>x</i> – 30`],
[25,2,2,'2.6',`Make <i>m</i> the subject of <i>m</i><sup>2</sup> – <i>y</i> = <i>a</i><sup>2</sup>`,`<i>m</i> = ±${SQ('<i>a</i><sup>2</sup> + <i>y</i>')}. 1 mark for <i>m</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>y</i>`],
[26,4,5,'5.1',`The diagram shows a triangle and a kite drawn between two parallel lines, <i>AB</i> and <i>CD</i>.${PD({w:388.2,h:129.7,g:[["n|k|0.8","M14 18.9L358.2 18.9M114.2 109.5L254.9 18.9M114.2 109.5L55.8 18.9M114.2 109.5L282 109.5M170.5 18.9L92.8 18.9M164.9 16L170.5 18.9L164.8 21.7M179.4 106.6L185 109.5L179.4 112.3M200.5 48.7L205.1 55.9M202.7 57.4L198.1 50.3M216.8 105.2L216.8 113.7M214 113.7L214 105.2M254.4 18.9L341.6 42.1M296.9 34.6L299.1 26.4M281.8 109.6L341.6 42.1M314.8 78.6L308.5 73"],["n|k|0.5","M109.6 102.3L116.7 97.7L121.4 104.8M148.4 87.6C152.9 93.8 155.5 101.3 155.5 109.5M324.5 18.9C324.5 25.2 323.7 31.3 322.1 37.2M71.5 43.5C66.9 46.4 61.5 48.2 55.6 48.2C39.4 48.2 26.3 35 26.3 18.9M319.2 67.3C312.2 61.1 307.8 52.1 307.8 42.1C307.8 39.1 308.2 36.2 308.9 33.4"]],t:[[36.5,38.4,13,"130°"],[312.3,53.1,13,"80°"],[138.6,105.1,13,"x°"],[311.7,29.1,13,"y°"],[3.5,23.1,13,"A"],[105.4,120.5,13,"C"],[279.9,120.5,13,"D"],[361,23.1,13,"B"]]},'Triangle and kite between parallel lines AB and CD, with angles 130°, 80°, x° and y°')}<p class="tiny">Not to scale.</p>Find the value of <i>x</i> and the value of <i>y</i>.`,`<i>x</i> = 40, <i>y</i> = 20. For <i>x</i>: 1 mark for the 50° angle or 130 – 90. For <i>y</i>: 1 mark for the 120° angles in the kite, or 2 × 120 + <i>x</i> + 80 = 360`],
[27,3,15,'',`The table shows the heights of some children.<div class="scrollx"><table class="dt"><tr><th>height (<i>h</i>, cm)</th><th>frequency</th></tr><tr><td>100 ≤ <i>h</i> &lt; 110</td><td>5</td></tr><tr><td>110 ≤ <i>h</i> &lt; 120</td><td>8</td></tr><tr><td>120 ≤ <i>h</i> &lt; 130</td><td>4</td></tr><tr><td>130 ≤ <i>h</i> &lt; 140</td><td>2</td></tr><tr><td>140 ≤ <i>h</i> &lt; 150</td><td>3</td></tr></table></div>On a grid (height 100 to 150 across, frequency 0 to 10 up), draw a frequency polygon to show this information.`,`Points plotted at the midpoints (105, 5), (115, 8), (125, 4), (135, 2), (145, 3), joined with straight lines. 2 marks for a correct shape shifted sideways; or 1 mark for four or five correct midpoints and 1 mark for four or five correct heights.`],
[28,2,10,'',`The diagram shows a line drawn on a grid.${PG([-4,6],[-1,7],[['line',[-4,7],[6,2]]],{label:'Line through (–4, 7) and (6, 2)'})}Find the equation of the line. Give your answer in the form <i>y</i> = <i>mx</i> + <i>c</i>`,`<i>y</i> = –0.5<i>x</i> + 5. 1 mark for gradient –${F(1,2)} or <i>y</i> = <i>mx</i> + 5`],
[29,3,9,'',`Here is a mapping diagram for a linear function. Complete it.<div class="scrollx"><table class="dt"><tr><th>input</th><th>output</th></tr><tr><td>1</td><td>5</td></tr><tr><td>2</td><td>7</td></tr><tr><td>7</td><td>17</td></tr><tr><td>10</td><td>……</td></tr><tr><td>……</td><td>203</td></tr><tr><td><i>n</i></td><td>……</td></tr></table></div>`,`10 → 23; 100 → 203; <i>n</i> → 2<i>n</i> + 3 (1 mark each)`]
]);

addPaper({id:'26M2',label:'March 2026',sess:'2026-03',p:2,calc:true,mins:60,qp:'past-papers/cambridge/checkpoint/mathematics/2026/february/0862-Mathematics-March-2026-Checkpoint-Question-Paper-2.pdf',ms:'mark-schemes/cambridge/checkpoint/mathematics/2026/february/0862-Mathematics-March-2026-Checkpoint-Mark-Scheme-2.pdf'},[
[1,1,1,'1.2',`Write 60 000 in standard form.`,`6 × 10<sup>4</sup>`],
[2,1,4,'4.3',`Represent –4 ≤ <i>x</i> &lt; 2 on the number line (marked from –6 to 6).`,`A closed (filled) circle at –4, an open circle at 2, and a line joining them.`],
[3,1,10,'',`The graph shows the cost of different masses of lemons.${PG([0,5],[0,16],[['line',[0,0],[5,15]]],{u:26,ys:2,xl:'mass (kg)',yl:'cost ($)',label:'Straight line from (0, 0) to 5 kg costing $15'}).replace(/<line x1="[^"]*" y1="[^"]*" x2="[^"]*" y2="[^"]*" stroke="var\(--line\)" stroke-width="1"\/>/g,(m,i)=>m)}Work out the cost of 6 kg of lemons.`,`$18`],
[4,2,1,'1.0',`Here is a function machine: input → <b>cube</b> → output. Complete these sentences.<br>When the input is 3 the output is ……<br>When the output is 64 the input is ……`,`27; 4 (1 mark each, in this order)`],
[5,1,15,'',`The table shows the number of visitors to a holiday resort during six months.<div class="scrollx"><table class="dt"><tr><th>month</th><td>Apr</td><td>May</td><td>Jun</td><td>Jul</td><td>Aug</td><td>Sep</td></tr><tr><th>visitors (thousands)</th><td>140</td><td>175</td><td>190</td><td>220</td><td>305</td><td>180</td></tr></table></div>Oliver draws a time series graph. He plots these points: Apr 140, May 175, Jun 190, Jul 220, Aug 315, Sep 180. Oliver has made a mistake plotting the point for one of the months. Which point has he plotted incorrectly?`,`The point for August (he plotted 315 instead of 305).`],
[6,2,10,'',`Tick to show if each statement is true or false.<br>(1) (0, 0) is on the line <i>y</i> = 2<i>x</i> + 1<br>(2) (0, 7) is on the line <i>y</i> = 8<i>x</i> + 7<br>(3) The line <i>y</i> = 5<i>x</i> – 2 crosses the <i>y</i>-axis at (0, 5).<br>(4) The line <i>y</i> = 2<i>x</i> + 6 crosses the <i>x</i>-axis at (–3, 0).`,`(1) false, (2) true, (3) false, (4) true. 1 mark for three correct.`],
[7,1,1,'1.1',`Calculate. <p class="m">${SQ(108)} ÷ ${SQ(12)}</p>`,`3`],
[8,1,12,'',`Lily spins two fair spinners. Spinner 1 is numbered 1 to 5 and spinner 2 is numbered 1 to 4, as shown on her possibility diagram (spinner 1: 1 to 5, spinner 2: 1 to 4). Lily says, ‘The probability of spinning the same number on both spinners is ${F(4,25)}.’ Lily is <b>not</b> correct. Write the correct probability.`,`${F(4,20)} or equivalent, for example 0.2, 20%, ${F(1,5)}`],
[9,2,13,'',`The diagram shows a rectangle drawn on a grid.${PG([-2,15],[-2,10],[['poly',[[5,3],[9,3],[9,5],[5,5]]]],{u:22,label:'Rectangle with corners (5, 3), (9, 3), (9, 5) and (5, 5)'})}Draw the image of the rectangle after an enlargement, scale factor 3, centre (7, 4).`,`Image with corners (1, 1), (13, 1), (13, 7) and (1, 7). 1 mark for two correct vertices, or the right size and orientation in the wrong place, or the correct centre with scale factor 2 or 4.`],
[10,1,12,'',`The probability it will rain tomorrow is 0.7. Mia writes these statements. Tick to show if each is correct or not correct.<br>(1) P(it will rain tomorrow) + P(it will not rain tomorrow) = 100%<br>(2) P(it will not rain tomorrow) = 30%`,`Both are correct (both ticks for the mark).`],
[11,3,7,'',subs([['a','A circle has a radius of 11.4 cm. Calculate the area of the circle. [1]'],['b','A semicircle has a diameter of 143 mm. Calculate the perimeter of the semicircle. [2]']]),subs([['a','408 cm<sup>2</sup> (408.0 to 408.4…; accept answers in terms of π, e.g. 129.96π)'],['b','368 mm (367.5 to 367.7…). 1 mark for ½ × π × 143 (= 224.6…)']])],
[12,2,3,'3.4',`The time taken to run a race is 15 seconds, correct to the nearest second. Complete the inequality to show the bounds: …… s ≤ time &lt; …… s`,`14.5 s ≤ time &lt; 15.5 s. 1 mark for one correct bound (not 15.49)`],
[13,2,9,'',subs([['a','Here are the first five terms of a sequence: 2, 5, 10, 17, 26. Find the next term. [1]'],['b','A different sequence has the term-to-term rule ‘square then subtract 3’. The 4th term is 1. Find the 5th term. [1]']]),subs([['a','37'],['b','–2']])],
[14,2,11,'',`It takes 3 electricians 40 hours to rewire a building. Work out the time it would take 5 electricians to do this work.`,`24 hours. 1 mark for 3 × 40 (= 120)`],
[15,3,15,'',`Ten students each take a maths test and a science test. Their results are shown in this back-to-back stem-and-leaf diagram.<div class="scrollx"><table class="dt"><tr><th>maths test</th><th></th><th>science test</th></tr><tr><td style="text-align:right">1</td><th>5</th><td>0 7</td></tr><tr><td style="text-align:right">7 5</td><th>6</th><td>2 2 8 9</td></tr><tr><td style="text-align:right">9 8 8</td><th>7</th><td>1 6 7</td></tr><tr><td style="text-align:right">7 5 4 2</td><th>8</th><td>5</td></tr></table></div><p class="tiny">Key: 2 | 8 | 5 represents 82 in the maths test and 85 in the science test.</p>`+subs([['a','Complete: The lowest score in the science test is …… The highest score in the maths test is …… [2]'],['b','Calculate the <b>difference</b> between the modal maths score and the modal science score. [1]']]),subs([['a','50; 87'],['b','16']])],
[16,1,2,'2.2',`Chen says, ‘I think of a number, <i>n</i>. Then I add 3. Then I square the result.’ Write an algebraic expression for this rule.`,`(<i>n</i> + 3)<sup>2</sup> (accept <i>n</i><sup>2</sup> + 6<i>n</i> + 9)`],
[17,2,3,'3.3',`In 2022 a house costs $240 000. In 2023 the cost increases by 3%. In 2024 the cost increases by 2% of its cost in 2023. Find the cost of the house after <b>both</b> increases.`,`$252 144. 1 mark for 247 200, or 240 000 × 1.03 × 1.02 (increasing by 5% to 252 000 scores 0)`],
[18,2,2,'2.4',`Show that 3<i>x</i>(3 – 6<i>x</i>) + 2<i>x</i>(1 + 9<i>x</i>) simplifies to 11<i>x</i>`,`9<i>x</i> – 18<i>x</i><sup>2</sup> + 2<i>x</i> + 18<i>x</i><sup>2</sup> = 11<i>x</i>, with no errors. 1 mark for one bracket expanded correctly`],
[19,2,5,'5.3',`The interior angle of a regular polygon is 150°. Find the number of sides of the polygon.`,`12. 1 mark for 360 ÷ (180 – 150)`],
[20,2,10,'',`The line <i>AB</i> has a midpoint of (1, 2). Write possible coordinates for <i>A</i> and <i>B</i>.`,`Any pair where the <i>x</i>-coordinates add to 2 and the <i>y</i>-coordinates add to 4, for example (0, 0) and (2, 4), or (–1, –2) and (3, 6). Neither point can be (1, 2). 1 mark for only one of these conditions`],
[21,5,14,'',`Here are two triangular prisms, A and B. The cross-section of each prism is a right-angled triangle. One rectangular face on each prism is shaded.${PD({w:477,h:130,g:[["#d8d9da|n|0","M63.4 93.9L14.2 53.3L14.2 19.4L63.4 60L63.4 93.9M248.5 73.9L222.6 93.9L222.6 48.7L248.5 28.7L248.5 73.9"],["n|#85878b|0.5","M63.4 62.8L65.3 63.1M68.1 63.7L92.3 68.3M93.7 68.6L95.6 69M87.3 67.4L82.7 71L91 72.5M222.6 68.9L224.6 69.3M227.3 69.8L245.1 73.3M246.5 73.5L248.5 73.9M240.2 72.3L235.5 75.9L243.9 77.5M14.2 53.3L16.2 53.7M19.2 54.2L59.9 62.1M61.4 62.4L63.4 62.8"],["n|k|0.7","M180.3 60.8L222.6 93.9L222.6 48.7L180.3 15.6L180.3 60.8ZM180.3 15.6L248.5 28.7M95.6 69L63.4 93.9L63.4 60L95.6 35L95.6 69ZM14.2 19.4L95.6 35M248.5 73.9L222.6 93.9L222.6 48.7L248.5 28.7L248.5 73.9ZM14.2 53.3L63.4 93.9L63.4 60L14.2 19.4L14.2 53.3Z"],["n|k|0.5","M180.3 60.8L182.3 61.2M185.3 61.7L219.1 68.3M220.7 68.6L222.6 68.9M240.2 27.1L235.5 30.7L243.9 32.3M87.3 33.5L82.7 37L91 38.6"]],t:[[253.8,55.9,13,"4.5 cm"],[239.9,93.9,13,"4 cm"],[208.5,17.3,13,"6 cm"],[318.1,37.7,13,"not to scale"],[43,115.9,13,"prism A"],[201.9,115.9,13,"prism B"],[99.3,54.3,13,"3.5 cm"],[83.4,89.8,13,"5 cm"],[45.5,21.9,13,"7 cm"]]},'Two triangular prisms with one shaded face each')}`+subs([['a','For each prism, is the volume less than, equal to, or greater than 54 cm<sup>3</sup>? [1]'],['b','Calculate the <b>difference</b> between the area of the shaded face of prism A and the area of the shaded face of prism B. Give your answer correct to one decimal place. [4]']]),subs([['a','Prism A: greater than 54 cm<sup>3</sup>. Prism B: equal to 54 cm<sup>3</sup>. (Both for the mark.)'],['b','12.1 cm<sup>2</sup>. 3 marks for '+SQ('7<sup>2</sup> + 5<sup>2</sup>')+' × 3.5 – 4 × 4.5; 2 marks for '+SQ('7<sup>2</sup> + 5<sup>2</sup>')+' × 3.5, or for 7<sup>2</sup> + 5<sup>2</sup> and 4 × 4.5; 1 mark for 7<sup>2</sup> + 5<sup>2</sup> or 4 × 4.5']])],
[22,4,15,'',`The table shows the masses of 50 chicks.<div class="scrollx"><table class="dt"><tr><th>mass, <i>m</i> (g)</th><th>frequency</th></tr><tr><td>30 ≤ <i>m</i> &lt; 40</td><td>24</td></tr><tr><td>40 ≤ <i>m</i> &lt; 50</td><td>12</td></tr><tr><td>50 ≤ <i>m</i> &lt; 60</td><td>9</td></tr><tr><td>60 ≤ <i>m</i> &lt; 70</td><td>5</td></tr></table></div>`+subs([['a','Write the modal class interval. [1]'],['b','Calculate an estimate of the mean mass of the chicks. [3]']]),subs([['a','30 ≤ <i>m</i> &lt; 40'],['b','44 g. 2 marks for 35 × 24 + 45 × 12 + 55 × 9 + 65 × 5 (= 2200); 1 mark for three correct midpoints']])],
[23,3,4,'4.1',`Solve these equations. <p class="m">${F(135,'<i>x</i>')} = 5 &nbsp;&nbsp;&nbsp; ${F(8,'<i>y</i> – 1')} = 16</p>`,`<i>x</i> = 27 [1]; <i>y</i> = 1.5 [2] (1 mark for 8 = 16(<i>y</i> – 1))`],
[24,2,11,'',`Two numbers are in the ratio 3 : 5. One of the numbers is 4.5. Find the <b>two</b> possible values for the other number.`,`7.5 and 2.7. 1 mark for one correct answer`],
[25,2,2,'2.5',`Simplify. <p class="m">${F('6<i>y</i> + 15<i>xy</i>','3<i>y</i>')}</p>`,`2 + 5<i>x</i>. 1 mark for 3(2<i>y</i> + 5<i>xy</i>) or <i>y</i>(6 + 15<i>x</i>)`]
]);

/* =================== VISUALS (redrawn, interactive) =================== */
const COL={snow:'#EFEDEE',mist:'#B2A8A7',stone:'#7D746F',blush:'#D0BDBF',rose:'#B78993',taupe:'#8F7C78',cocoa:'#615756',moss:'#67695E',sage:'#779073',espresso:'#3A2522'};
const W_=(name,inner,cap)=>`<div class="vis" data-w="${name}">${inner}${cap?`<p class="cap">${cap}</p>`:''}</div>`;
const slider=(id,min,max,val,label)=>`<label class="ctl"><span class="tiny">${label}</span><input type="range" id="${id}" min="${min}" max="${max}" value="${val}" step="1"></label>`;
const isqrt=n=>{let r=Math.floor(Math.sqrt(n));while(r*r>n)r--;while((r+1)*(r+1)<=n)r++;return r;};
const icbrt=n=>{let r=Math.floor(Math.cbrt(n));while(r*r*r>n)r--;while((r+1)**3<=n)r++;return r;};
const grp=s=>{const [i,d]=String(s).split('.');const gi=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return d!=null?gi+'.'+d.replace(/(\d{3})(?=\d)/g,'$1 '):gi;};
const sup=n=>String(n).replace('-',MI);

const VIS={
 squares:()=>W_('squares',`<svg viewBox="0 0 300 220" id="sqSvg" role="img" aria-label="A square made of tiles"></svg><div class="readout" id="sqOut"></div>${slider('sqN',1,12,4,'Side length')}`,'Slide to build a bigger square. The number of tiles is a square number.'),
 cubes:()=>W_('cubes',`<svg viewBox="0 0 300 230" id="cuSvg" role="img" aria-label="A cube made of small blocks"></svg><div class="readout" id="cuOut"></div>${slider('cuN',1,6,4,'Edge length')}`,'Each edge has the same number of blocks.'),
 closer:()=>W_('closer',`<div id="clRows" style="display:grid;gap:10px"></div><div class="row" style="justify-content:center"><button class="btn" id="clNext">Try the next fraction</button></div>`,'Each fraction gets closer to 2, but never lands exactly on it.'),
 sets:()=>W_('sets',`<svg viewBox="0 0 340 210" id="setSvg" role="img" aria-label="Rational numbers contain the integers; irrational numbers are separate"></svg><div class="row" id="setBtns" style="justify-content:center"></div><div class="readout" id="setOut"><small>Tap a number to see where it belongs.</small></div>`),
 tape:()=>W_('tape',`<div id="tapes" style="display:grid;gap:14px"></div><div class="row" style="justify-content:center"><button class="btn" id="tapeGo">Play again</button></div>`,'Stops, repeats, or never repeats.'),
 sorter:()=>W_('sorter',`<div class="row" id="sortBtns" style="justify-content:center"></div><div class="readout" id="sortOut"><small>Tap a card to sort it.</small></div>`),
 sqtest:()=>W_('sqtest',`<svg viewBox="0 0 300 200" id="stSvg" role="img" aria-label="Tiles arranged into the biggest square possible"></svg><div class="readout" id="stOut"></div>${slider('stN',1,120,19,'Number of tiles')}`,'Can all the tiles make one perfect square?'),
 sqline:()=>W_('sqline',`<svg viewBox="0 0 340 120" id="slSvg" role="img" aria-label="Number line of square numbers"></svg><div class="readout" id="slOut"></div><div class="ctl"><span class="tiny">Pick a number</span><input class="field" id="slN" type="number" min="1" max="400" value="90" inputmode="numeric"></div>`),
 crline:()=>W_('crline',`<svg viewBox="0 0 340 120" id="clSvg" role="img" aria-label="Number line of cube numbers"></svg><div class="readout" id="crOut"></div><div class="ctl"><span class="tiny">Pick a number</span><input class="field" id="crN" type="number" min="1" max="1000" value="90" inputmode="numeric"></div>`),
 pv:()=>W_('pv',`<div id="pvBox" style="position:relative;height:118px;max-width:560px;margin:0 auto;width:100%"></div><div class="readout" id="pvOut"></div><div class="row" style="justify-content:center"><button class="btn" id="pvDiv">÷ 10</button><button class="btn primary" id="pvMul">× 10</button><button class="btn" id="pvReset">Start again</button></div>`,'Watch the digits slide. The decimal point stays still.'),
 tens:()=>W_('tens',`<div class="bigm" id="tnBig"></div><div class="readout" id="tnOut"></div>${slider('tnN',0,9,6,'Power of 10')}`),
 anatomy:()=>W_('anatomy',`<svg viewBox="0 0 340 190" role="img" aria-label="The parts of a number in standard form"><rect x="40" y="62" width="64" height="54" rx="12" fill="${COL.blush}"/><text x="72" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="26" font-weight="700" fill="${COL.cocoa}">6.5</text><text x="130" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="24" fill="${COL.cocoa}">×</text><rect x="150" y="62" width="80" height="54" rx="12" fill="${COL.snow}" stroke="${COL.mist}" stroke-width="2"/><text x="182" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="26" font-weight="700" fill="${COL.cocoa}">10</text><rect x="206" y="40" width="30" height="34" rx="9" fill="${COL.rose}"/><text x="221" y="64" text-anchor="middle" font-family="JetBrains Mono" font-size="20" font-weight="700" fill="#fff">5</text>
   <path d="M72 120 V150" stroke="${COL.taupe}" stroke-width="2" stroke-dasharray="4 4"/><text x="72" y="170" text-anchor="middle" font-size="14" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">1 ⩽ this &lt; 10</text>
   <path d="M221 38 V18 H270" stroke="${COL.taupe}" stroke-width="2" stroke-dasharray="4 4" fill="none"/><text x="274" y="22" font-size="14" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">integer</text>
   <path d="M190 120 V150" stroke="${COL.taupe}" stroke-width="2" stroke-dasharray="4 4"/><text x="190" y="170" text-anchor="middle" font-size="14" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">always 10</text></svg>`,'6.5 × 10⁵ = 650 000'),
 hopper:()=>W_('hopper',`<div class="ctl"><span class="tiny">Type a number</span><input class="field" id="hpIn" value="256000000" inputmode="decimal" style="width:190px"><button class="btn primary" id="hpGo">Hop</button></div><div id="hpRow" style="display:flex;justify-content:center;gap:2px;flex-wrap:nowrap;overflow-x:auto;padding:28px 4px 8px;font-family:var(--mono);font-size:22px;font-weight:700"></div><div class="readout" id="hpOut"></div>`,'Try 149600000 (the Sun) or 0.0000256.'),
 tenstair:()=>W_('tenstair',`<div class="bigm" id="tsBig"></div><div class="readout" id="tsOut"></div>${slider('tsN',-6,6,-2,'Power of 10')}`,'Negative powers make the number smaller, not negative.'),
 compare:()=>W_('compare',`<svg viewBox="0 0 340 110" id="cpSvg" role="img" aria-label="Two numbers on a ladder of powers of 10"></svg><div class="row" style="justify-content:center;gap:16px"><span class="m">A = <input class="field" id="cpA1" value="3" style="width:64px"> × 10^<input class="field" id="cpA2" value="5" style="width:56px"></span><span class="m">B = <input class="field" id="cpB1" value="9" style="width:64px"> × 10^<input class="field" id="cpB2" value="4" style="width:56px"></span></div><div class="readout" id="cpOut"></div>`,'Each rung is 10 times bigger than the one below.'),
 chips:()=>W_('chips',`<div id="chRow" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:56px"></div><div class="readout" id="chOut"></div><div class="row" style="justify-content:center">${slider('chB',2,5,3,'Base')}${slider('chN',1,6,4,'Index')}</div>`),
 stair3:()=>W_('stair3',`<div class="scrollx"><table class="dt" id="s3T" style="margin:0 auto"></table></div><div class="readout" id="s3Out"></div>${slider('s3N',-4,6,2,'Index')}`,'Left = ÷ 3. Right = × 3.'),
 negflip:()=>W_('negflip',`<div class="bigm" id="nfBig"></div><div class="readout" id="nfOut"></div><div class="row" style="justify-content:center">${slider('nfA',2,10,5,'Number')}${slider('nfN',1,4,2,'Negative index')}</div>`),
 mul:()=>W_('mul',`<div id="muBox" style="display:grid;gap:8px"></div><div class="readout" id="muOut"></div><div class="row" style="justify-content:center">${slider('muA',-3,5,2,'First index')}${slider('muB',-3,5,3,'Second index')}</div>`,'Top row: 3s being multiplied. Bottom row: 3s being divided. A 3 on top and a 3 below cancel out.'),
 div:()=>W_('div',`<div id="dvBox" style="display:grid;gap:8px"></div><div class="readout" id="dvOut"></div><div class="row" style="justify-content:center">${slider('dvA',0,7,5,'Top index')}${slider('dvB',0,7,3,'Bottom index')}</div>`,'Matching 2s on top and bottom cancel out.'),
 base:()=>W_('base',`<div class="row" id="bsBtns" style="justify-content:center"></div><div id="bsBox" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:60px"></div><div class="readout" id="bsOut"></div>`)
};

const chip=(t,c,extra='')=>`<span class="fadein" style="display:inline-grid;place-items:center;min-width:42px;height:42px;padding:0 8px;border-radius:50%;background:${c};color:${c===COL.cocoa||c===COL.moss||c===COL.taupe?'#fff':COL.cocoa};font-family:var(--mono);font-weight:700;box-shadow:3px 3px 7px rgba(143,124,120,.35),-3px -3px 7px #fff;${extra}">${t}</span>`;

const INIT={
 squares(el){const s=$('#sqN',el),svg=$('#sqSvg',el),out=$('#sqOut',el);const f=()=>{const n=+s.value,sz=Math.min(200/n,34),x0=150-n*sz/2,y0=110-n*sz/2;let h='';
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)h+=`<rect x="${x0+j*sz+1}" y="${y0+i*sz+1}" width="${sz-2}" height="${sz-2}" rx="${Math.min(6,sz/5)}" fill="${(i+j)%2?COL.blush:COL.rose}" style="animation:rise .4s ${((i+j)*.03).toFixed(2)}s both"/>`;
   h+=`<text x="${x0-8}" y="110" text-anchor="end" font-family="JetBrains Mono" font-size="15" fill="${COL.cocoa}">${n}</text><text x="150" y="${y0-8}" text-anchor="middle" font-family="JetBrains Mono" font-size="15" fill="${COL.cocoa}">${n}</text>`;
   svg.innerHTML=h;out.innerHTML=`${n} × ${n} = ${n*n} tiles<small>So ${n*n} is a square number, and ${SQ(n*n)} = ${n}</small>`;};s.oninput=f;f();},
 cubes(el){const s=$('#cuN',el),svg=$('#cuSvg',el),out=$('#cuOut',el);const f=()=>{const n=+s.value,a=150/n*0.62;const cx=150,cy=40;const cos=Math.cos(Math.PI/6),sin=.5;
   const P=(x,y,z)=>[cx+(x-y)*a*cos,cy+(x+y)*a*sin+ (n-z)*a];let h='';
   const poly=(pts,fill)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${fill}" stroke="${COL.snow}" stroke-width="1.4"/>`;
   for(let x=0;x<n;x++)for(let y=0;y<n;y++)h+=poly([P(x,y,n),P(x+1,y,n),P(x+1,y+1,n),P(x,y+1,n)],COL.blush);
   for(let x=0;x<n;x++)for(let z=0;z<n;z++)h+=poly([P(x,n,z),P(x+1,n,z),P(x+1,n,z+1),P(x,n,z+1)],COL.rose);
   for(let y=0;y<n;y++)for(let z=0;z<n;z++)h+=poly([P(n,y,z),P(n,y+1,z),P(n,y+1,z+1),P(n,y,z+1)],COL.taupe);
   svg.innerHTML=h;out.innerHTML=`${n} × ${n} × ${n} = ${n**3} blocks<small>So ${PW(n,3)} = ${n**3}, and ${CR(n**3)} = ${n}</small>`;};s.oninput=f;f();},
 closer(el){const rows=$('#clRows',el);const D=[[MX(1,1,2),MX(2,1,4),F(1,4),.25],[MX(1,5,12),MX(2,1,144),F(1,144),1/144],[MX(1,169,408),MX(2,1,166464),F(1,166464),1/166464]];let k=0;
   const f=()=>{rows.innerHTML=D.slice(0,k+1).map(d=>{const w=Math.max(1.5,100*(1+Math.log10(d[3])/6));return `<div class="fadein" style="display:grid;gap:4px"><div class="m">(${d[0]})<sup>2</sup> = ${d[1]}</div><div style="display:flex;align-items:center;gap:10px"><span style="height:12px;border-radius:12px;background:${COL.rose};width:${w}%;transition:width .6s"></span><span class="tiny" style="white-space:nowrap">${d[2]} too big</span></div></div>`}).join('');$('#clNext',el).textContent=k<2?'Try the next fraction':'Start again';};
   $('#clNext',el).onclick=()=>{k=k<2?k+1:0;f();};f();},
 sets(el){const svg=$('#setSvg',el);svg.innerHTML=`<rect x="6" y="10" width="208" height="190" rx="40" fill="${COL.blush}" opacity=".55"/><text x="110" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">Rational numbers</text><rect x="36" y="90" width="148" height="96" rx="30" fill="${COL.snow}" stroke="${COL.rose}" stroke-width="2"/><text x="110" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">Integers</text><rect x="224" y="10" width="110" height="190" rx="36" fill="${COL.mist}" opacity=".5"/><text x="279" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">Irrational</text><g id="setDots"></g>`;
   const N=[['13',110,150,'Integer (and so rational too)'],[MI+'26',150,165,'Integer (and so rational too)'],['9¾',60,62,'Rational: 9¾ = 9.75, the decimal stops'],['18 5/11',150,62,'Rational: 18.4545…, the decimal repeats'],['√7',279,80,'Irrational: 2.645751…, never stops, never repeats. It is a surd.'],['π',279,130,'Irrational, but not a root, so not a surd'],['√9',70,160,'√9 = 3, so it is an integer']];
   $('#setBtns',el).innerHTML=N.map((n,i)=>`<button class="btn" data-sn="${i}">${n[0]}</button>`).join('');
   el.addEventListener('click',e=>{const b=e.target.closest('[data-sn]');if(!b)return;const n=N[+b.dataset.sn];$('#setDots',el).insertAdjacentHTML('beforeend',`<g class="fadein"><circle cx="${n[1]}" cy="${n[2]}" r="17" fill="${COL.cocoa}"/><text x="${n[1]}" y="${n[2]+5}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="JetBrains Mono">${n[0].replace(' 5/11','…')}</text></g>`);$('#setOut',el).innerHTML=`${n[0]}<small>${n[3]}</small>`;});},
 tape(el){const box=$('#tapes',el);let timers=[];const root7=Math.sqrt(7).toFixed(14);
   const T=[['9¾',['9','.','7','5'],'stop','It stops. Rational.'],['18 5/11',['1','8','.','4','5','4','5','4','5','4','5','4','5'],'rep','4 and 5 repeat forever. Rational.'],['√7',root7.split(''),'none','Never stops, never repeats. Irrational.']];
   const go=()=>{timers.forEach(clearTimeout);timers=[];box.innerHTML=T.map((t,i)=>`<div style="display:grid;gap:4px"><div class="tiny"><b>${t[0]}</b> = </div><div id="tp${i}" style="display:flex;flex-wrap:wrap;gap:3px;font-family:var(--mono);font-size:19px;font-weight:700;min-height:34px"></div><div class="tiny" id="tq${i}" style="opacity:0;transition:opacity .4s">${t[3]}</div></div>`).join('');
    T.forEach((t,i)=>{t[1].forEach((d,j)=>{timers.push(setTimeout(()=>{const s=document.createElement('span');s.textContent=d;s.className='fadein';s.style.cssText=`padding:2px 4px;border-radius:7px;${t[2]==='rep'&&j>2?`background:${(j-3)%2?COL.blush:COL.rose};color:${(j-3)%2?COL.cocoa:'#fff'}`:''}`;$('#tp'+i,el).appendChild(s);},reduceMotion?0:(i*700+j*110)));});
     timers.push(setTimeout(()=>{const p=$('#tp'+i,el);const e=document.createElement('span');e.className='fadein';e.style.cssText='padding:2px 6px;border-radius:7px;font-size:14px;align-self:center;color:'+COL.taupe;e.textContent=t[2]==='stop'?'■ end':'…forever';p.appendChild(e);$('#tq'+i,el).style.opacity=1;},reduceMotion?0:(i*700+t[1].length*110+150)));});};
   $('#tapeGo',el).onclick=go;go();},
 sorter(el){const N=[[SQ(9),'Integer: √9 = 3'],[SQ(7),'Surd: an irrational square root'],['π','Irrational, but not a surd (it is not a root)'],[F(1,3),'Rational: it is a fraction'],[SQ(23),'Surd: 23 is not a square number'],[CR(10),'Surd: an irrational cube root'],[CR(8),'Integer: ∛8 = 2']];
   $('#sortBtns',el).innerHTML=N.map((n,i)=>`<button class="btn" data-so="${i}" style="font-size:19px;min-width:62px;justify-content:center">${n[0]}</button>`).join('');
   el.addEventListener('click',e=>{const b=e.target.closest('[data-so]');if(!b)return;$$('[data-so]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));$('#sortOut',el).innerHTML=`<span class="fadein">${N[+b.dataset.so][0]}</span><small>${N[+b.dataset.so][1]}</small>`;});},
 sqtest(el){const s=$('#stN',el),svg=$('#stSvg',el),out=$('#stOut',el);const f=()=>{const n=+s.value,k=isqrt(n),left=n-k*k,cols=Math.max(k+1,Math.ceil(Math.sqrt(n))+1),sz=Math.min(18,170/Math.max(k+1,4));let h='';const x0=150-(k*sz)/2-(left?sz:0),y0=100-(k*sz)/2;
   for(let i=0;i<k;i++)for(let j=0;j<k;j++)h+=`<rect x="${x0+j*sz+.8}" y="${y0+i*sz+.8}" width="${sz-1.6}" height="${sz-1.6}" rx="3" fill="${COL.rose}"/>`;
   for(let i=0;i<left;i++){const col=k+1+Math.floor(i/Math.max(k,1)),row=i%Math.max(k,1);h+=`<rect x="${x0+col*sz+.8}" y="${y0+row*sz+.8}" width="${sz-1.6}" height="${sz-1.6}" rx="3" fill="${COL.mist}"/>`;}
   svg.innerHTML=h;out.innerHTML=left?`${SQ(n)} is irrational<small>The biggest square uses ${k*k} tiles (${k} × ${k}), with ${left} left over. ${n} is not a square number.</small>`:`${SQ(n)} = ${k}, an integer<small>All ${n} tiles make a perfect ${k} × ${k} square.</small>`;};s.oninput=f;f();},
 sqline(el){lineWidget(el,'#slSvg','#slOut','#slN',2,400);},
 crline(el){lineWidget(el,'#clSvg','#crOut','#crN',3,1000);},
 pv(el){const box=$('#pvBox',el),out=$('#pvOut',el);const cols=['1000s','100s','10s','1s','.','10ths','100ths','1000ths','10 000ths'];const n=cols.length;
   box.innerHTML=cols.map((c,i)=>`<div style="position:absolute;left:${i/n*100}%;width:${100/n}%;top:0;text-align:center;font-size:11px;color:${COL.taupe}">${c==='.'?'':c}</div>${c==='.'?`<div style="position:absolute;left:${(i+.5)/n*100}%;top:52px;transform:translateX(-50%);font-size:34px;font-weight:800;color:${COL.cocoa}">.</div>`:`<div style="position:absolute;left:${(i/n*100)+.6}%;width:${100/n-1.2}%;top:24px;height:62px;border-radius:12px;box-shadow:var(--press)"></div>`}`).join('')+`<div id="pvDig"></div>`;
   const base=['4','6','7'];let shift=0;// shift: + means moved left (×10)
   const pos=k=>{// k: digit index 0.. ; digit 0 sits in 1s column (index 3) when shift=0
     let col=3+k-shift;if(col>=4)col++;return col;};
   const dig=$('#pvDig',box);dig.innerHTML=base.map((d,k)=>`<div class="pvd" style="position:absolute;top:30px;width:${100/n}%;text-align:center;font-family:var(--mono);font-size:30px;font-weight:700;transition:left .6s cubic-bezier(.2,.8,.2,1)">${d}</div>`).join('')+`<div id="pvZ"></div>`;
   const f=()=>{$$('.pvd',dig).forEach((e,k)=>{e.style.left=(pos(k)/n*100)+'%';});
     // placeholder zeros between last digit and the point, and before the point
     let z='';const last=pos(2),first=pos(0);if(last<4){for(let c=last+1;c<4;c++)z+=`<div class="fadein" style="position:absolute;left:${c/n*100}%;top:30px;width:${100/n}%;text-align:center;font-family:var(--mono);font-size:30px;font-weight:700;color:${COL.taupe}">0</div>`;}
     if(first>4){for(let c=3;c<first;c++){if(c===4)continue;z+=`<div class="fadein" style="position:absolute;left:${c/n*100}%;top:30px;width:${100/n}%;text-align:center;font-family:var(--mono);font-size:30px;font-weight:700;color:${COL.taupe}">0</div>`;}}
     $('#pvZ',dig).innerHTML=z;
     const val=(467*10**shift)/100;const txt=shift>=0?String(467*10**shift/100):(467/10**(2-shift)).toFixed(2-shift);
     out.innerHTML=`4.67 ${shift>0?'× '+(10**shift):shift<0?'÷ '+(10**-shift):''} = ${shift>0?grp(String(val)):txt}<small>${shift===0?'Start here.':shift>0?`The digits moved ${shift} place${shift>1?'s':''} to the left.`:`The digits moved ${-shift} place${shift<-1?'s':''} to the right.`}</small>`;
     $('#pvMul',el).disabled=shift>=3;$('#pvDiv',el).disabled=shift<=-2;};
   $('#pvMul',el).onclick=()=>{shift++;f();};$('#pvDiv',el).onclick=()=>{shift--;f();};$('#pvReset',el).onclick=()=>{shift=0;f();};f();},
 tens(el){const s=$('#tnN',el);const words=['one','ten','one hundred','one thousand','ten thousand','one hundred thousand','one million','ten million','one hundred million','one billion'];
   const f=()=>{const n=+s.value;const num='1'+'0'.repeat(n);$('#tnBig',el).innerHTML=`10<sup>${n}</sup> = <span style="color:${COL.taupe}">${grp(num)}</span>`;$('#tnOut',el).innerHTML=`${n} zero${n===1?'':'s'}<small>${words[n]}${n?` · ${Array(n).fill('10').join(' × ')}`:' · anything to the power 0 is 1'}</small>`;};s.oninput=f;f();},
 hopper(el){const inp=$('#hpIn',el),row=$('#hpRow',el),out=$('#hpOut',el);let tm=null;
   const go=()=>{clearInterval(tm);let v=inp.value.replace(/[\s,]/g,'');if(!/^\d*\.?\d*$/.test(v)||!/[1-9]/.test(v)){out.innerHTML='<small>Type a positive number, like 256000000 or 0.0000256.</small>';row.innerHTML='';return;}
     if(v.startsWith('.'))v='0'+v;v=v.replace(/^0+(?=\d)/,'');if(v.endsWith('.'))v=v.slice(0,-1);
     const p=v.includes('.')?v.indexOf('.'):v.length;const digs=v.replace('.','');if(digs.length>18){out.innerHTML='<small>That is a lot of digits. Try a shorter number.</small>';return;}
     const f1=digs.search(/[1-9]/);const target=f1+1;const n=p-target;let cur=p;
     const rest=digs.slice(f1+1).replace(/0+$/,'');const a=digs[f1]+(rest?'.'+rest:'');
     const draw=()=>{let h='';for(let i=0;i<=digs.length;i++){if(i===cur)h+=`<span style="color:${COL.rose};font-size:30px;line-height:1;align-self:flex-end;margin:0 1px">●</span>`;if(i<digs.length){const lead=i<f1;h+=`<span style="display:inline-grid;place-items:center;width:26px;height:40px;border-radius:9px;box-shadow:${i===f1?'var(--press)':'none'};color:${lead?COL.mist:COL.cocoa}">${digs[i]}</span>`;}}row.innerHTML=h;};
     draw();let hops=0;const total=Math.abs(n);out.innerHTML=`<small>The point starts after the last whole-number digit…</small>`;
     const finish=()=>{out.innerHTML=`${grp(v)} = ${a} × 10<sup>${sup(n)}</sup><small>The point hopped ${total} place${total===1?'':'s'} ${n>0?'left, so the power is +'+n:n<0?'right, so the power is '+sup(n):'(no hops), so the power is 0'}.</small>`;};
     if(!total||reduceMotion){cur=target;draw();finish();return;}
     tm=setInterval(()=>{cur+=n>0?-1:1;hops++;draw();out.innerHTML=`<small>Hop ${hops}…</small>`;if(hops>=total){clearInterval(tm);finish();}},420);};
   $('#hpGo',el).onclick=go;inp.addEventListener('keydown',e=>{if(e.key==='Enter')go();});go();},
 tenstair(el){const s=$('#tsN',el);const f=()=>{const n=+s.value;// 4.67 × 10^n as exact decimal string
   let str;if(n>=0){const z=n-2;str=z>=0?'467'+'0'.repeat(z):('467'.slice(0,3+z)+'.'+'467'.slice(3+z)).replace(/\.$/,'');}else{str='0.'+'0'.repeat(-n-1)+'467';}
   $('#tsBig',el).innerHTML=`4.67 × 10<sup>${sup(n)}</sup> = <span style="color:${COL.taupe}">${grp(str)}</span>`;
   $('#tsOut',el).innerHTML=n<0?`the same as 4.67 ÷ ${grp('1'+'0'.repeat(-n))}<small>The point moves ${-n} place${n<-1?'s':''} to the right in standard form.</small>`:n===0?`10<sup>0</sup> = 1, so nothing changes`:`the same as 4.67 × ${grp('1'+'0'.repeat(n))}`;};s.oninput=f;f();},
 compare(el){const ids=['#cpA1','#cpA2','#cpB1','#cpB2'];const f=()=>{const [a1,a2,b1,b2]=ids.map(i=>parseFloat($(i,el).value));const svg=$('#cpSvg',el);
   if([a1,a2,b1,b2].some(isNaN)||a1<1||a1>=10||b1<1||b1>=10||!Number.isInteger(a2)||!Number.isInteger(b2)){$('#cpOut',el).innerHTML='<small>Use front numbers from 1 up to (not including) 10, and whole-number powers.</small>';return;}
   const lo=Math.min(a2,b2)-1,hi=Math.max(a2,b2)+2,X=v=>20+(v-lo)/(hi-lo)*300;let h=`<line x1="20" y1="60" x2="320" y2="60" stroke="${COL.mist}" stroke-width="4" stroke-linecap="round"/>`;
   for(let k=lo;k<=hi;k++)h+=`<line x1="${X(k)}" y1="50" x2="${X(k)}" y2="70" stroke="${COL.taupe}" stroke-width="2"/><text x="${X(k)}" y="92" text-anchor="middle" font-size="12" fill="${COL.cocoa}" font-family="JetBrains Mono">10<tspan dy="-6" font-size="9">${sup(k)}</tspan></text>`;
   const pa=X(a2+Math.log10(a1)),pb=X(b2+Math.log10(b1));h+=`<circle cx="${pa}" cy="60" r="12" fill="${COL.rose}"/><text x="${pa}" y="65" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">A</text><circle cx="${pb}" cy="60" r="12" fill="${COL.cocoa}"/><text x="${pb}" y="65" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">B</text>`;svg.innerHTML=h;
   const va=a2+Math.log10(a1),vb=b2+Math.log10(b1);$('#cpOut',el).innerHTML=a2!==b2?`${a2>b2?'A':'B'} is bigger<small>Its power of 10 is bigger (${sup(Math.max(a2,b2))} beats ${sup(Math.min(a2,b2))}), so the front numbers don't matter.</small>`:(a1===b1?'They are equal':`${a1>b1?'A':'B'} is bigger<small>The powers are the same, so compare the front numbers: ${Math.max(a1,b1)} &gt; ${Math.min(a1,b1)}.</small>`);};
   ids.forEach(i=>$(i,el).addEventListener('input',f));f();},
 chips(el){const b=$('#chB',el),n=$('#chN',el);const f=()=>{const B=+b.value,N=+n.value;$('#chRow',el).innerHTML=Array.from({length:N},(_,i)=>chip(B,i%2?COL.blush:COL.rose,`animation-delay:${i*.06}s`)).join(`<span style="align-self:center;font-weight:700">×</span>`);
   let run=1,steps=[];for(let i=0;i<N;i++){run*=B;steps.push(run);}$('#chOut',el).innerHTML=`${PW(B,N)} = ${Array(N).fill(B).join(' × ')} = ${run}<small>Running total: ${steps.join(' → ')}</small>`;};b.oninput=n.oninput=f;f();},
 stair3(el){const s=$('#s3N',el);const V=k=>k>=0?String(3**k):F(1,3**-k);const f=()=>{const n=+s.value;let h='<tr>';for(let k=-4;k<=6;k++)h+=`<th style="${k===n?`background:${COL.rose};color:#fff;border-radius:10px`:''}">3<sup>${sup(k)}</sup></th>`;h+='</tr><tr>';for(let k=-4;k<=6;k++)h+=`<td style="${k===n?`box-shadow:var(--press);border-radius:10px;font-weight:700`:''}">${V(k)}</td>`;$('#s3T',el).innerHTML=h+'</tr>';
   $('#s3Out',el).innerHTML=`3<sup>${sup(n)}</sup> = ${V(n)}<small>${n>0?`${Array(n).fill(3).join(' × ')}`:n===0?'3 ÷ 3 = 1. It fits the pattern.':`1 ÷ 3, ${-n} time${n<-1?'s':''}, which is 1 over 3<sup>${-n}</sup>`}</small>`;};s.oninput=f;f();},
 negflip(el){const a=$('#nfA',el),n=$('#nfN',el);const f=()=>{const A=+a.value,N=+n.value;$('#nfBig',el).innerHTML=`<span class="fadein" style="display:inline-block">${A}<sup>${MI}${N}</sup> = ${F(1,PW(A,N))} = ${F(1,grp(String(A**N)))}</span>`;$('#nfOut',el).innerHTML=`a tiny positive number<small>The minus in the index flips the power into "1 over". It does not make the answer negative.</small>`;};a.oninput=n.oninput=f;f();},
 mul(el){chipCancel(el,'#muBox','#muOut','#muA','#muB',3,false);},
 div(el){chipCancel(el,'#dvBox','#dvOut','#dvA','#dvB',2,true);},
 base(el){const E=[[8,2,2,3],[27,2,3,3],[9,2,3,2],[4,3,2,2],[25,2,5,2]];$('#bsBtns',el).innerHTML=E.map((e,i)=>`<button class="btn" data-bs="${i}"><span>${PW(e[0],e[1])}</span></button>`).join('');
   const f=i=>{const [N,p,b,k]=E[i];$$('[data-bs]',el).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.bs===i));
    $('#bsBox',el).innerHTML=Array.from({length:p},(_,g)=>`<span class="fadein" style="display:inline-flex;gap:4px;padding:6px 8px;border-radius:16px;box-shadow:var(--press);animation-delay:${g*.15}s"><span class="tiny" style="align-self:center;margin-right:4px">${N} =</span>${Array.from({length:k},()=>chip(b,g%2?COL.blush:COL.rose,'min-width:34px;height:34px')).join('')}</span>`).join('<span style="align-self:center;font-weight:700">×</span>');
    $('#bsOut',el).innerHTML=`${PW(N,p)} = ${Array(p).fill(PW(b,k)).join(' × ')} = ${PW(b,k*p)}<small>${N} = ${PW(b,k)}, and there are ${k*p} ${b}s altogether.</small>`;};
   el.addEventListener('click',e=>{const x=e.target.closest('[data-bs]');if(x)f(+x.dataset.bs);});f(0);}
};
function lineWidget(el,svgSel,outSel,inSel,pow,max){const inp=$(inSel,el);const f=()=>{let N=Math.round(+inp.value);const svg=$(svgSel,el),out=$(outSel,el);
  if(!(N>=1&&N<=max)){out.innerHTML=`<small>Pick a whole number from 1 to ${max}.</small>`;svg.innerHTML='';return;}
  const k=pow===2?isqrt(N):icbrt(N);const lo=k**pow,hi=(k+1)**pow,exact=lo===N;const sym=pow===2?SQ:CR;
  const a=Math.max(0,k-1),b=k+2,X=v=>20+(v-a**pow)/((b**pow)-(a**pow))*300;let h=`<line x1="20" y1="60" x2="320" y2="60" stroke="${COL.mist}" stroke-width="4" stroke-linecap="round"/>`;
  for(let m=a;m<=b;m++){const x=X(m**pow);h+=`<line x1="${x}" y1="48" x2="${x}" y2="72" stroke="${m===k||m===k+1?COL.rose:COL.taupe}" stroke-width="${m===k||m===k+1?3:2}"/><text x="${x}" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="${COL.cocoa}" font-family="JetBrains Mono">${m**pow}</text><text x="${x}" y="92" text-anchor="middle" font-size="12" fill="${COL.taupe}" font-family="JetBrains Mono">${m}${pow===2?'²':'³'}</text>`;}
  if(!exact)h+=`<rect x="${X(lo)}" y="54" width="${X(hi)-X(lo)}" height="12" rx="6" fill="${COL.blush}"/>`;
  h+=`<g class="fadein"><circle cx="${X(N)}" cy="60" r="9" fill="${COL.cocoa}"/><text x="${X(N)}" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="${COL.cocoa}" font-family="JetBrains Mono">${N}</text></g>`;svg.innerHTML=h;
  if(exact){out.innerHTML=`${sym(N)} = ${k} exactly<small>${N} = ${k}${pow===2?'²':'³'}, so its root is a whole number.</small>`;return;}
  // nearest whole number: compare N with (k + 0.5)^pow
  const mid=(k+.5)**pow,near=N<mid?k:k+1;
  out.innerHTML=`${k} &lt; ${sym(N)} &lt; ${k+1}<small>${lo} &lt; ${N} &lt; ${hi}. To the nearest whole number, ${sym(N)} ≈ ${near}.</small>`;};
 inp.addEventListener('input',f);f();}
function chipCancel(el,boxSel,outSel,aSel,bSel,base,divide){const A=$(aSel,el),B=$(bSel,el);const f=()=>{const a=+A.value,b=+B.value;const e2=divide?-b:b;
  // numerator copies from positive indices, denominator copies from negative ones
  const top=[],bot=[];const add=(e,c)=>{for(let i=0;i<Math.abs(e);i++)(e>0?top:bot).push(c);};add(a,COL.rose);add(e2,COL.taupe);
  const cancel=Math.min(top.length,bot.length);const r=a+e2;
  const rowH=(arr,label)=>`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-height:46px"><span class="tiny" style="width:64px">${label}</span>${arr.length?arr.map((c,i)=>chip(base,c,i<cancel?'opacity:.35;text-decoration:line-through;':'')).join(''):'<span class="tiny">(nothing)</span>'}</div>`;
  $(boxSel,el).innerHTML=rowH(top,'Multiply')+`<div style="height:2px;background:${COL.mist};border-radius:2px"></div>`+rowH(bot,'Divide');
  const opTxt=divide?`${base}<sup>${sup(a)}</sup> ÷ ${base}<sup>${sup(b)}</sup>`:`${base}<sup>${sup(a)}</sup> × ${base}<sup>${sup(b)}</sup>`;
  $(outSel,el).innerHTML=`${opTxt} = ${base}<sup>${sup(r)}</sup><small>${divide?`${sup(a)} ${MI} ${sup(b)} = ${sup(r)}`:`${sup(a)} + ${b<0?'('+sup(b)+')':b} = ${sup(r)}`}${cancel?` · ${cancel} pair${cancel>1?'s':''} cancelled`:''}${r<0?` · ${base}<sup>${sup(r)}</sup> = ${F(1,PW(base,-r))}`:r===0?' · anything to the power 0 is 1':''}</small>`;};A.oninput=B.oninput=f;f();}
/* =================== CHAPTER 7 VISUALS =================== */
Object.assign(VIS,{
 circ7:()=>W_('circ7',`<svg viewBox="0 0 340 190" id="c7Svg" role="img" aria-label="A circle with its radius and diameter, and its circumference unrolled"></svg><div class="readout" id="c7Out"></div><div class="row" style="justify-content:center">${sl('c7R',1,10,4,'Radius (cm)')}<button class="btn primary" id="c7Go">Unroll the circumference</button></div>`,'C = πd uses the diameter; A = πr² uses the radius.'),
 semi7:()=>W_('semi7',`<svg viewBox="0 0 340 170" id="s7Svg" role="img" aria-label="A semicircle with its curved edge and diameter"></svg><div class="readout" id="s7Out"></div>${sl('s7R',2,15,6,'Radius (m)',0.5)}`,'Perimeter = half the circumference + the diameter.'),
 comp7:()=>W_('comp7',pickRow('cp',['Add: rectangle + semicircle','Subtract: circle − triangle','Subtract: square − circle'])+`<svg viewBox="0 0 320 200" id="cpSvg" role="img" aria-label="Compound shape split into simple shapes"></svg><div class="readout" id="cpOut"></div><div class="row" style="justify-content:center"><button class="btn primary" id="cpNext">Next step</button></div>`,'Shapes from Worked example 7.2 and Exercise 7.2.'),
 prefix7:()=>W_('prefix7',`<div id="pxLad" style="display:grid;gap:4px;max-width:420px;margin:0 auto;width:100%"></div><div class="row" style="justify-content:center"><label class="ctl"><span class="tiny">Amount</span><input class="field" id="pxV" type="number" value="2.5" step="any" style="width:100px"></label><label class="ctl"><span class="tiny">Unit</span><select class="field" id="pxU"><option>m</option><option>g</option><option>L</option></select></label></div><div class="readout" id="pxOut"></div>`,'Tap a prefix to convert the amount into the basic unit.')
});
Object.assign(INIT,{
 circ7(el){const R=$('#c7R',el);let t0=null,raf=0;const draw=k=>{const r=+R.value,s=10,cx=90,cy=85,pr=r*s*0.55+20;const C=Math.PI*2*r,A=Math.PI*r*r;
   let h=`<circle cx="${cx}" cy="${cy}" r="${pr}" fill="${COL.blush}" fill-opacity=".45" stroke="${COL.espresso}" stroke-width="${k>0?1:2.5}" ${k>0?'stroke-dasharray="4 4"':''}/>`;
   h+=`<line x1="${cx-pr}" y1="${cy}" x2="${cx+pr}" y2="${cy}" stroke="${COL.sage}" stroke-width="2.5"/><line x1="${cx}" y1="${cy}" x2="${cx+pr}" y2="${cy}" stroke="${COL.rose}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="${COL.espresso}"/>`;
   h+=`<text x="${cx+pr/2}" y="${cy-8}" text-anchor="middle" font-size="12" font-family="JetBrains Mono" fill="${COL.espresso}" font-weight="700">r = ${r}</text><text x="${cx}" y="${cy+20}" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="${COL.moss}">d = ${2*r}</text>`;
   if(k>0){const L=Math.min(150,2*Math.PI*pr*0.32)*k;h+=`<line x1="${185}" y1="${cy+pr}" x2="${185+L}" y2="${cy+pr}" stroke="${COL.espresso}" stroke-width="3" stroke-linecap="round"/><text x="${185+L/2}" y="${cy+pr-10}" text-anchor="middle" font-size="12" font-family="JetBrains Mono" fill="${COL.espresso}" font-weight="700">${k>=1?'C = π × '+2*r:''}</text>`;
    if(k>=1)h+=`<text x="260" y="30" text-anchor="middle" font-size="11" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">a little more than 3 diameters</text>`;}
   $('#c7Svg',el).innerHTML=h;$('#c7Out',el).innerHTML=`C = π × ${2*r} = ${r2(C)} cm · A = π × ${r}² = ${r2(A)} cm²<small>Circumference uses d = ${2*r}. Area uses r = ${r}: ${r}² = ${r*r}, then × π.</small>`;};
  const go=()=>{cancelAnimationFrame(raf);if(reduceMotion){draw(1);return;}t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/1400);draw(k);if(k<1)raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);};
  R.oninput=()=>{cancelAnimationFrame(raf);draw(0);};$('#c7Go',el).onclick=go;draw(0);},
 semi7(el){const R=$('#s7R',el);const f=()=>{const r=+R.value,px=Math.min(140,r*9+20);const cx=170,cy=140;const A=0.5*Math.PI*r*r,P=0.5*Math.PI*2*r+2*r;
   $('#s7Svg',el).innerHTML=`<path d="M${cx-px} ${cy} A${px} ${px} 0 0 1 ${cx+px} ${cy}Z" fill="${COL.sage}" fill-opacity=".35"/><path d="M${cx-px} ${cy} A${px} ${px} 0 0 1 ${cx+px} ${cy}" fill="none" stroke="${COL.rose}" stroke-width="4"/><line x1="${cx-px}" y1="${cy}" x2="${cx+px}" y2="${cy}" stroke="${COL.espresso}" stroke-width="4"/><text x="${cx}" y="${cy+20}" text-anchor="middle" font-size="12" font-family="JetBrains Mono" fill="${COL.espresso}" font-weight="700">diameter ${2*r} m</text><text x="${cx}" y="${Math.max(14,cy-px-6)}" text-anchor="middle" font-size="12" font-family="JetBrains Mono" fill="${COL.rose}" font-weight="700">½ × π × ${2*r}</text>`;
   $('#s7Out',el).innerHTML=`A = ½ × π × ${r}² = ${r2(A)} m² · P = ${r2(Math.PI*r)} + ${2*r} = ${r2(P)} m<small>Pink: the curved edge (half the circumference). Dark: the straight edge (the diameter).</small>`;};R.oninput=f;f();},
 comp7(el){let k=0,st=0;const SH=[
   {steps:['Rectangle A: 3 × 9 = 27 cm²','Semicircle B: r = 9 ÷ 2 = 4.5, ½ × π × 4.5² = 31.8 cm²','Total: 27 + 31.8 = 58.8 cm²'],draw:s=>`<rect x="60" y="120" width="200" height="60" fill="${s>=1?COL.blush:COL.snow}" stroke="${COL.espresso}" stroke-width="2"/><path d="M60 120 A100 100 0 0 1 260 120Z" fill="${s>=2?COL.sage:COL.snow}" fill-opacity="${s>=2?.5:1}" stroke="${COL.espresso}" stroke-width="2"/>${s>=1?'<text x="160" y="155" text-anchor="middle" font-size="16" font-weight="700" font-family="JetBrains Mono">A</text>':''}${s>=2?'<text x="160" y="85" text-anchor="middle" font-size="16" font-weight="700" font-family="JetBrains Mono">B</text>':''}<text x="160" y="196" text-anchor="middle" font-size="12" font-family="JetBrains Mono">9 cm</text><text x="45" y="154" text-anchor="middle" font-size="12" font-family="JetBrains Mono">3</text>`},
   {steps:['Circle: π × 5² = 78.5 cm²','Triangle: ½ × 4 × 7 = 14 cm²','Shaded: 78.5 − 14 = 64.5 cm²'],draw:s=>`<circle cx="160" cy="100" r="90" fill="${s>=1?COL.blush:COL.snow}" stroke="${COL.espresso}" stroke-width="2"/><path d="M180 55 V135 H145Z" fill="${s>=2?'#fff':COL.snow}" stroke="${s>=2?COL.rose:COL.espresso}" stroke-width="${s>=2?3:2}"/><text x="198" y="100" font-size="12" font-family="JetBrains Mono">7</text><text x="160" y="150" font-size="12" font-family="JetBrains Mono">4</text><text x="110" y="92" font-size="12" font-family="JetBrains Mono">r = 5</text><line x1="160" y1="100" x2="70" y2="100" stroke="${COL.espresso}"/>`},
   {steps:['Square: 8 × 8 = 64 cm² (side = diameter = 8)','Circle: π × 4² = 16π cm²','Shaded: 64 − 16π = 16(4 − π) = 13.7 cm²'],draw:s=>`<rect x="80" y="20" width="160" height="160" fill="${s>=1?COL.blush:COL.snow}" stroke="${COL.espresso}" stroke-width="2"/><circle cx="160" cy="100" r="80" fill="${s>=2?'#fff':COL.snow}" stroke="${s>=2?COL.rose:COL.espresso}" stroke-width="${s>=2?3:2}"/><line x1="160" y1="100" x2="240" y2="100" stroke="${COL.espresso}"/><text x="200" y="92" text-anchor="middle" font-size="12" font-family="JetBrains Mono">r = 4</text>`}];
  const f=()=>{const S=SH[k];$('#cpSvg',el).innerHTML=S.draw(st);$('#cpOut',el).innerHTML=st===0?'Split the shape into simple shapes.<small>Press Next step.</small>':S.steps.slice(0,st).map((t,i)=>i===st-1?`<span class="fadein">${t}</span>`:`<small>${t}</small>`).join('');$('#cpNext',el).textContent=st>=3?'Start again':'Next step';$$('[data-cp]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cp===k));};
  $('#cpNext',el).onclick=()=>{st=st>=3?0:st+1;f();};el.addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b){k=+b.dataset.cp;st=0;f();}});f();},
 prefix7(el){const P=[['tera','T',12],['giga','G',9],['mega','M',6],['kilo','k',3],['hecto','h',2],['(none)','',0],['centi','c',-2],['milli','m',-3],['micro','μ',-6],['nano','n',-9]];let k=3;
  const fmt=x=>{if(x===0)return '0';const a=Math.abs(x);if(a>=1e15||a<1e-6){const e=Math.floor(Math.log10(a));return `${r2(x/Math.pow(10,e))} × 10<sup>${e}</sup>`;}return Number(x.toPrecision(10)).toLocaleString('en-US',{maximumFractionDigits:12}).replace(/,/g,' ');};
  const f=()=>{const u=$('#pxU',el).value,v=+$('#pxV',el).value||0;
   $('#pxLad',el).innerHTML=P.map(([n,l,e],i)=>`<button class="btn" data-px="${i}" aria-pressed="${i===k}" style="display:grid;grid-template-columns:1fr auto auto;gap:10px;text-align:left"><span>${n}</span><span class="m">${l}${u}</span><span class="m">× 10<sup>${e}</sup></span></button>`).join('');
   const [n,l,e]=P[k];$('#pxOut',el).innerHTML=e===0?`${fmt(v)} ${u}<small>No prefix: this is the basic unit.</small>`:`${fmt(v)} ${l}${u} = ${fmt(v)} × 10<sup>${e}</sup> = ${fmt(v*Math.pow(10,e))} ${u}<small>${e>0?`${n} is bigger than the basic unit, so multiply.`:`${n} is smaller than the basic unit, so the answer is a smaller number of ${u}.`}</small>`;};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-px]');if(b){k=+b.dataset.px;f();}});$('#pxV',el).oninput=f;$('#pxU',el).onchange=f;f();}
});

/* =================== CHAPTER 8 VISUALS =================== */
const fq=(a,b)=>F(a,b);
Object.assign(VIS,{
 term8:()=>W_('term8',`<div class="row" style="justify-content:center;gap:10px"><label class="ctl"><span class="tiny">Numerator</span><input class="field" id="t8N" type="number" min="1" max="99" value="5" style="width:70px"></label><span class="m" style="font-size:26px">/</span><label class="ctl"><span class="tiny">Denominator</span><input class="field" id="t8D" type="number" min="2" max="99" value="8" style="width:70px"></label></div><div class="readout" id="t8Out"></div><div id="t8Div" style="font-family:var(--mono);font-size:14px;max-width:420px;margin:0 auto;display:grid;gap:2px"></div>`,'Short division, one digit at a time. Watch the remainders: if one comes back, the digits repeat.'),
 ord8:()=>STP([
  {name:'Worked example 8.2 (a)',q:`${MX(3,1,2)} − (${F(3,4)} + ${F(4,5)})`,s:[[`Brackets: ${F(3,4)} + ${F(4,5)} = ${F(15,20)} + ${F(16,20)} = ${F(31,20)}`,'Work out the brackets first.'],[`${MX(3,1,2)} = ${F(7,2)} = ${F(70,20)}`,'Write it as an improper fraction with denominator 20.'],[`${F(70,20)} − ${F(31,20)} = ${F(39,20)} = ${MX(1,19,20)}`,'Subtract, then write as a mixed number.']]},
  {name:'Worked example 8.2 (b)',q:`${MX(2,1,3)} + ${F(4,9)} × ${F(1,2)}`,s:[[`${F(4,9)} × ${F(1,2)} = ${F(4,18)} = ${F(2,9)}`,'Multiplication first.'],[`${MX(2,1,3)} = ${MX(2,3,9)}`,'Write with denominator 9.'],[`${MX(2,3,9)} + ${F(2,9)} = ${MX(2,5,9)}`,'Finally the addition.']]}],'From Worked example 8.2.'),
 cancel8:()=>STP([
  {name:`${F(2,3)} × 18`,q:`${F(2,3)} × 18`,s:[['3 and 18 share the factor 3: 3 → 1, 18 → 6','Cancel a denominator with a whole number.'],[`${F(2,1)} × 6 = 2 × 6`,''],['= 12','']]},
  {name:`${F(3,4)} × 26`,q:`${F(3,4)} × 26`,s:[['4 and 26 share the factor 2: 4 → 2, 26 → 13','4 does not divide into 26, but 2 does.'],[`${F(3,2)} × 13 = ${F(39,2)}`,''],[`= ${MX(19,1,2)}`,'Change to a mixed number.']]},
  {name:`${F(5,7)} × ${F(4,9)}`,q:`${F(5,7)} × ${F(4,9)}`,s:[['No common factors to cancel.','Check 5 with 9, and 4 with 7.'],[`${F('5 × 4','7 × 9')} = ${F(20,63)}`,'Multiply straight across.']]},
  {name:'1.5 × 1.5 × 16',q:'1.5 × 1.5 × 16',s:[[`1.5 = ${F(3,2)}`,'Write the decimal as a fraction.'],[`${F(3,2)} × ${F(3,2)} = ${F(9,4)}`,''],['4 and 16: 4 → 1, 16 → 4','Cancel.'],['9 × 4 = 36','From Worked example 8.5.']]}],'Examples from Worked examples 8.3 and 8.5.'),
 recip8:()=>STP([
  {name:`18 ÷ ${F(2,3)}`,q:`18 ÷ ${F(2,3)}`,s:[[`18 × ${F(3,2)}`,'Turn the fraction upside down and multiply.'],['2 and 18: 2 → 1, 18 → 9','Cancel.'],['9 × 3 = 27','']]},
  {name:`26 ÷ ${F(3,4)}`,q:`26 ÷ ${F(3,4)}`,s:[[`26 × ${F(4,3)}`,'Flip and multiply.'],[`${F(104,3)}`,'No common factors: 26 × 4 = 104.'],[`= ${MX(34,2,3)}`,'']]},
  {name:`${MX(2,4,5)} ÷ ${MX(1,3,25)}`,q:`${MX(2,4,5)} ÷ ${MX(1,3,25)}`,s:[[`${F(14,5)} ÷ ${F(28,25)}`,'Mixed numbers to improper fractions.'],[`${F(14,5)} × ${F(25,28)}`,'Flip and multiply.'],['14 → 1, 28 → 2; 5 → 1, 25 → 5','Cancel.'],[`${F(5,2)} = ${MX(2,1,2)}`,'']]}],'Examples from Worked example 8.4.')
});
Object.assign(INIT,{
 term8(el){const f=()=>{let n=Math.round(+$('#t8N',el).value),d=Math.round(+$('#t8D',el).value);if(!(n>0)||!(d>1)){$('#t8Out',el).textContent='Choose a numerator and denominator.';$('#t8Div',el).innerHTML='';return;}
   const w=Math.floor(n/d);let r=n%d;const seen={},digs=[],rows=[];let rep=-1;
   for(let i=0;i<14&&r!==0;i++){if(seen[r]!==undefined){rep=seen[r];break;}seen[r]=i;const q=Math.floor(r*10/d),nr=(r*10)%d;rows.push(`${r*10} ÷ ${d} = ${q} remainder ${nr}`);digs.push(q);r=nr;}
   let dec=String(w);if(digs.length)dec+='.'+(rep<0?digs.join(''):digs.slice(0,rep).join('')+digs.slice(rep).map((x,i,a)=>(i===0||i===a.length-1)?`${x}&#775;`:x).join(''));
   const term=r===0;$('#t8Out',el).innerHTML=`${F(n,d)} = ${dec}<small>${term?'The remainder reached 0, so the decimal ends: <b>terminating</b>.':rep>=0?'A remainder came back, so the digits repeat forever: <b>recurring</b>. The dots mark the first and last repeating digit.':'Still going…'}</small>`;
   $('#t8Div',el).innerHTML=rows.slice(0,8).map((t,i)=>`<div class="plain fadein" style="padding:4px 10px;animation-delay:${i*.06}s">${t}</div>`).join('');};
  $('#t8N',el).oninput=$('#t8D',el).oninput=f;f();},
 stp8(el){const sets=JSON.parse(decodeURIComponent($('.spData',el).textContent));let k=0,st=0;
  const f=()=>{const S=sets[k];$('#spQ',el).innerHTML=S.q;$('#spLines',el).innerHTML=S.s.slice(0,st).map(([l],i)=>`<div class="plain ${i===st-1?'fadein':''}" style="display:block;padding:6px 12px;font-family:var(--mono)">${l}</div>`).join('');
   $('#spWhy',el).innerHTML=st===0?'<small>Press Next step.</small>':(S.s[st-1][1]?`<small>${S.s[st-1][1]}</small>`:'');$('#spNext',el).textContent=st>=S.s.length?'Start again':'Next step';$$('[data-sp]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sp===k));};
  $('#spNext',el).onclick=()=>{st=st>=sets[k].s.length?0:st+1;f();};el.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(b){k=+b.dataset.sp;st=0;f();}});f();}
});

/* =================== CHAPTER 9 VISUALS =================== */
const R9=[['add 2½',x=>x+2.5],['× 2 then + 0.5',x=>x*2+0.5],['square then − 5',x=>x*x-5],['square then + 1',x=>x*x+1],['+ 1 then square',x=>(x+1)**2],['square then − 6',x=>x*x-6],['subtract 0.3',x=>x-0.3]];
const FN9=[['square, then + 1','x² + 1',x=>x*x+1],['square, then × 2','2x²',x=>2*x*x],['× 2, then square','(2x)²',x=>(2*x)**2],['+ 2, then cube','(x + 2)³',x=>(x+2)**3],['+ 5, then square','(x + 5)²',x=>(x+5)**2],['cube, then − 3','x³ − 3',x=>x**3-3]];
const fmt9=v=>{const r=Math.round(v*1000)/1000;return (r<0?MI+(-r):String(r));};
Object.assign(VIS,{
 seq9:()=>W_('seq9',pickRow('sq',R9.map(r=>r[0]))+`<div class="row" style="justify-content:center"><label class="ctl"><span class="tiny">First term</span><input class="field" id="sqA" type="number" step="any" value="3" style="width:90px"></label></div><div id="sqRow" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;min-height:52px"></div><div class="readout" id="sqOut"></div>`,'Rules from Chapter 9. Change the first term and see what happens.'),
 diff9:()=>W_('diff9',pickRow('df',['7, 8, 11, 16, 23, 32','6, 10, 15, 21, 28, 36','9, 12, 15, 18, 21, 24','2, 4, 8, 16, 32, 64','25, 24, 22, 19, 15, 10'])+`<div class="row" style="justify-content:center"><input class="field" id="dfIn" value="7, 8, 11, 16, 23, 32" style="flex:1;max-width:340px"></div><div id="dfOut" style="font-family:var(--mono);display:grid;gap:6px;max-width:520px;margin:0 auto;width:100%"></div><div class="readout" id="dfRes"></div>`,'Sequences from Exercise 9.2, Question 5. Or type your own.'),
 nth9:()=>W_('nth9',pickRow('nt',['n² + 4','n/4','4n − 5','n³','½n + 3'])+`<div id="ntRow" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:480px;margin:0 auto;width:100%"></div><div class="readout" id="ntOut"></div>${sl('ntN',1,20,10,'Position n')}`,'Substitute the position number n into the rule.'),
 fm9:()=>W_('fm9',pickRow('fm',FN9.map(f=>f[0]))+`<div id="fmM"></div>${sl('fmX',-5,5,2,'Input x',0.5)}<div class="readout" id="fmOut"></div>`,'Function machines from Section 9.3.')
});
Object.assign(INIT,{
 seq9(el){let k=2;const f=()=>{const a=+$('#sqA',el).value;const t=[a];for(let i=0;i<4;i++){const v=R9[k][1](t[t.length-1]);if(!isFinite(v)||Math.abs(v)>1e12)break;t.push(v);}
   $('#sqRow',el).innerHTML=t.map((v,i)=>`${i?`<span class="tiny" style="color:var(--ink2)">${R9[k][0]} →</span>`:''}<span class="plain fadein" style="display:inline-block;padding:6px 12px;font-family:var(--mono);font-weight:700;animation-delay:${i*.12}s">${fmt9(v)}</span>`).join('');
   const d=t.slice(1).map((v,i)=>Math.round((v-t[i])*1000)/1000);const lin=d.length>1&&d.every(x=>x===d[0]);$('#sqOut',el).innerHTML=`${lin?'Linear':'Non-linear'}<small>${lin?'The terms change by the same amount each time.':'The terms change by different amounts.'}</small>`;$$('[data-sq]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sq===k));};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-sq]');if(b){k=+b.dataset.sq;f();}});$('#sqA',el).oninput=f;f();},
 diff9(el){const f=()=>{const t=$('#dfIn',el).value.split(/[,\s]+/).filter(s=>s!=='').map(Number).filter(x=>!isNaN(x));if(t.length<3){$('#dfOut',el).innerHTML='';$('#dfRes',el).innerHTML='<small>Type at least 3 numbers.</small>';return;}
   const d1=t.slice(1).map((v,i)=>Math.round((v-t[i])*1000)/1000),d2=d1.slice(1).map((v,i)=>Math.round((v-d1[i])*1000)/1000);
   const row=(lab,a,c)=>`<div style="display:grid;grid-template-columns:110px 1fr;align-items:center;gap:6px"><span class="tiny">${lab}</span><div style="display:flex;gap:6px;flex-wrap:wrap">${a.map((v,i)=>`<span class="plain fadein" style="display:inline-block;padding:4px 10px;animation-delay:${i*.06}s;${c?`background:color-mix(in srgb,${c} 30%,transparent)`:''}">${fmt9(v)}</span>`).join('')}</div></div>`;
   $('#dfOut',el).innerHTML=row('sequence',t)+row('1st differences',d1,COL.rose)+(d2.length?row('2nd differences',d2,COL.sage):'');
   const lin=d1.every(x=>x===d1[0]),quad=!lin&&d2.length>0&&d2.every(x=>x===d2[0]);$('#dfRes',el).innerHTML=lin?'Linear<small>The first differences are all the same.</small>':quad?'Quadratic<small>The second differences are all the same.</small>':'Neither<small>Neither the first nor the second differences are all the same.</small>';};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-df]');if(b){$('#dfIn',el).value=b.textContent;$$('[data-df]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));f();}});$('#dfIn',el).oninput=f;f();},
 nth9(el){const R=[['n² + 4',n=>n*n+4,n=>`${n}² + 4`],['n/4',n=>n/4,n=>`${n} ÷ 4`],['4n − 5',n=>4*n-5,n=>`4 × ${n} − 5`],['n³',n=>n**3,n=>`${n}³`],['½n + 3',n=>n/2+3,n=>`½ × ${n} + 3`]];let k=0;
  const f=()=>{const n=+$('#ntN',el).value,[lab,fn,w]=R[k];$('#ntRow',el).innerHTML=[1,2,3,4,5].map(i=>`<div class="plain" style="text-align:center;padding:6px"><span class="tiny">n = ${i}</span><b class="m">${fmt9(fn(i))}</b></div>`).join('');
   $('#ntOut',el).innerHTML=`${n}${n===1?'st':n===2?'nd':n===3?'rd':'th'} term = ${w(n)} = ${fmt9(fn(n))}<small>Rule: ${lab}</small>`;$$('[data-nt]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.nt===k));};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-nt]');if(b){k=+b.dataset.nt;f();}});$('#ntN',el).oninput=f;f();},
 fm9(el){let k=0;const f=()=>{const x=+$('#fmX',el).value,[lab,eq,fn]=FN9[k];const [s1,s2]=lab.split(', then ');
   const mid=s1==='square'?x*x:s1==='cube'?x**3:s1.startsWith('×')?x*2:s1.startsWith('+ 2')?x+2:s1.startsWith('+ 5')?x+5:x;
   $('#fmM',el).innerHTML=FM([s1,s2]);$('#fmOut',el).innerHTML=`x = ${fmt9(x)} → ${fmt9(mid)} → y = ${fmt9(fn(x))}<small>Equation: y = ${eq}</small>`;$$('[data-fm]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.fm===k));};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-fm]');if(b){k=+b.dataset.fm;f();}});$('#fmX',el).oninput=f;f();}
});

/* =================== CHAPTER 10 VISUALS =================== */
Object.assign(VIS,{
 line10:()=>W_('line10',`<div id="l10G"></div><div class="readout" id="l10Out"></div><div class="row" style="justify-content:center">${sl('l10M',-3,3,2,'Gradient m',0.5)}${sl('l10C',-4,4,-1,'y-intercept c',1)}</div>`,'y = mx + c: m is the gradient, c is the y-intercept.'),
 plot10:()=>W_('plot10',pickRow('p10',['y = 2x + 3','2x + 3y = 12','y = x² − 3','x + y = 4'])+`<div id="p10G"></div><div class="row" style="justify-content:center"><button class="btn primary" id="p10Go">Plot the next point</button><button class="btn" id="p10R">Start again</button></div><div class="readout" id="p10Out"></div>`,'Tables of values from Section 10.2.'),
 rate10:()=>W_('rate10',pickRow('r10',['Runner 2.4 m/s','Metal bar','Bamboo','Luca'])+`<div id="r10G"></div>${sl('r10T',0,100,50,'Time',1)}<div class="readout" id="r10Out"></div>`,'Move the time and read the value from the line.')
});
Object.assign(INIT,{
 line10(el){const f=()=>{const m=+$('#l10M',el).value,c=+$('#l10C',el).value;$('#l10G',el).innerHTML=GR({x:[-4,4,1],y:[-6,6,2],fns:[[x=>m*x+c]],pts:[[0,c],[1,m+c]],label:'Straight line y = mx + c'});
   $('#l10Out',el).innerHTML=`y = ${m===0?'':m===1?'':m===-1?MI:ns(m)}${m!==0?'x':''}${m===0?ns(c):c?` ${c<0?MI:'+'} ${Math.abs(c)}`:''}<small>${m>0?'Slopes up':m<0?'Slopes down':'Flat'}: as x goes up 1, y ${m>=0?'goes up':'goes down'} ${Math.abs(m)}. It crosses the y-axis at (0, ${ns(c)}).</small>`;};$('#l10M',el).oninput=$('#l10C',el).oninput=f;f();},
 plot10(el){const D=[[[[-2,-1],[-1,1],[0,3],[1,5],[2,7],[3,9]],x=>2*x+3,{x:[-2,3,1],y:[-2,10,2]},'Straight line: join with a ruler.'],[[[0,4],[1.5,3],[3,2],[6,0]],x=>4-2*x/3,{x:[0,7,1],y:[0,5,1]},'Straight line through the intercepts (0, 4) and (6, 0).'],[[[-3,6],[-2,1],[-1,-2],[0,-3],[1,-2],[2,1],[3,6]],x=>x*x-3,{x:[-3,3,1],y:[-4,7,1]},'Not a straight line: join with a smooth curve.'],[[[-1,5],[0,4],[1,3],[2,2],[3,1],[4,0],[5,-1]],x=>4-x,{x:[-1,5,1],y:[-2,6,1]},'x + y = 4 goes through 4 on each axis.']];let k=+(el.dataset.k||0),n=0;
  const f=()=>{const [P,fn,ax,msg]=D[k];$('#p10G',el).innerHTML=GR(Object.assign({},ax,{pts:P.slice(0,n),fns:n>=P.length?[[fn]]:[],label:'Plotting points'}));
   $('#p10Out',el).innerHTML=n===0?'<small>Press the button to plot the points from the table.</small>':n<P.length?`(${P[n-1].map(ns).join(', ')})<small>${n} of ${P.length} points plotted.</small>`:`All points plotted<small>${msg}</small>`;$('#p10Go',el).disabled=n>=P.length;$$('[data-p10]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p10===k));};
  $('#p10Go',el).onclick=()=>{n++;f();};$('#p10R',el).onclick=()=>{n=0;f();};el.addEventListener('click',e=>{const b=e.target.closest('[data-p10]');if(b){k=+b.dataset.p10;n=0;f();}});f();},
 rate10(el){const D=[[t=>2.4*t,{x:[0,100,20],y:[0,250,50]},'s','m','distance',100,'2.4 m every second'],[t=>500-4*t,{x:[0,50,10],y:[0,500,100]},'minutes','°C','temperature',50,'4 °C cooler every minute'],[t=>0.2*t+1,{x:[0,5,1],y:[0,2.5,0.5]},'weeks','m','height',5,'0.2 m taller every week'],[t=>1500-50*t,{x:[0,30,5],y:[0,1500,500]},'minutes','m from home','distance',30,'50 m closer every minute']];let k=0;
  const f=()=>{const [fn,ax,tu,yu,nm,mx,rate]=D[k];const T=$('#r10T',el);T.max=mx;T.step=mx/50;if(+T.value>mx)T.value=mx/2;const t=+T.value,y=r2(fn(t));
   $('#r10G',el).innerHTML=GR(Object.assign({},ax,{fns:[[fn]],pts:[[t,fn(t)]],label:'Real-life straight-line graph'}));$('#r10Out',el).innerHTML=`After ${r2(t)} ${tu}: ${nm} = ${y} ${yu}<small>Constant rate: ${rate}.</small>`;$$('[data-r10]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r10===k));};
  $('#r10T',el).oninput=f;el.addEventListener('click',e=>{const b=e.target.closest('[data-r10]');if(b){k=+b.dataset.r10;$('#r10T',el).value=D[k][5]/2;f();}});f();},
 pairs10(el){}
});
VIS.plot10b=()=>VIS.plot10().replace('data-w="plot10"','data-w="plot10" data-k="2"');VIS.plot10c=()=>VIS.plot10().replace('data-w="plot10"','data-w="plot10" data-k="3"');
Object.assign(VIS,{pairs10:()=>W_('pairs10',`<div class="row" style="justify-content:center">${sl('pcC',0,15,9,'Pencils ($2 each)')}${sl('pcK',0,5,2,'Pens ($6 each)')}</div><div class="readout" id="pcOut"></div>`,'Worked example 10.1: find all the ways Fatima can spend exactly $30.')});
INIT.pairs10=function(el){const f=()=>{const c=+$('#pcC',el).value,k=+$('#pcK',el).value,s=2*c+6*k;$('#pcOut',el).innerHTML=`2 × ${c} + 6 × ${k} = ${s}<small>${s===30?'Exactly $30 ✓ This pair fits 2c + 6k = 30.':s<30?`$${30-s} short of $30.`:`$${s-30} too much.`}</small>`;};$('#pcC',el).oninput=$('#pcK',el).oninput=f;f();};

/* =================== CHAPTER 11 VISUALS =================== */
const B11=[{n:'Orange : mango',r:[2,3],lab:['orange','mango'],k:0,v:500,u:'mL'},{n:'Sultanas : cherries',r:[5,2],lab:['sultanas','cherries'],k:1,v:80,u:'g'},{n:'Cement : sand : gravel',r:[1,2,4],lab:['cement','sand','gravel'],k:1,v:15,u:'kg'},{n:'Men : women : children (total 270)',r:[5,6,4],lab:['men','women','children'],k:-1,v:270,u:''}];
Object.assign(VIS,{
 bar11:()=>W_('bar11',pickRow('b11',B11.map(b=>b.n))+`<div id="b11Bars" style="display:grid;gap:8px;max-width:520px;margin:0 auto;width:100%"></div><div class="readout" id="b11Out"></div><div class="row" style="justify-content:center"><button class="btn primary" id="b11Next">Next step</button></div>`,'Bar models: each box is one part. Problems from Chapter 11.'),
 prop11:()=>W_('prop11',pickRow('p11',['Direct: tins of tomatoes','Inverse: washing a car'])+`<div id="p11V" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:70px;align-items:center"></div>${sl('p11N',1,8,2,'How many?')}<div class="readout" id="p11Out"></div>`,'From Worked example 11.2.')
});
Object.assign(INIT,{
 bar11(el){let k=0,st=0;const f=()=>{const B=B11[k],tot=B.r.reduce((a,b)=>a+b,0),unit=B.k<0?B.v/tot:B.v/B.r[B.k];const C=[COL.rose,COL.sage,COL.taupe];
   $('#b11Bars',el).innerHTML=B.r.map((p,i)=>`<div style="display:grid;grid-template-columns:90px 1fr auto;gap:8px;align-items:center"><span class="tiny">${B.lab[i]}</span><div style="display:flex;gap:3px">${Array.from({length:p},()=>`<span style="flex:0 0 34px;height:30px;border-radius:8px;background:${C[i]};display:grid;place-items:center;color:#fff;font:700 11px var(--mono)">${st>=2?r2(unit):''}</span>`).join('')}</div><b class="m" style="font-size:14px">${(st>=3||(st>=1&&i===B.k))?r2(p*unit)+' '+B.u:''}</b></div>`).join('');
   const S=[B.k<0?`Total ${B.v}. How much is each share?`:`We know: ${B.lab[B.k]} = ${B.v} ${B.u}.`,B.k<0?`Total parts: ${B.r.join(' + ')} = ${tot}`:`${B.lab[B.k]} is ${B.r[B.k]} part${B.r[B.k]>1?'s':''}.`,B.k<0?`1 part = ${B.v} ÷ ${tot} = ${r2(unit)}`:`1 part = ${B.v} ÷ ${B.r[B.k]} = ${r2(unit)} ${B.u}`,`Multiply: ${B.r.map((p,i)=>`${B.lab[i]} ${p} × ${r2(unit)} = ${r2(p*unit)}`).join(', ')}`];
   $('#b11Out',el).innerHTML=`<small>${S[st]}</small>`;$('#b11Next',el).textContent=st>=3?'Start again':'Next step';$$('[data-b11]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.b11===k));};
  $('#b11Next',el).onclick=()=>{st=st>=3?0:st+1;f();};el.addEventListener('click',e=>{const b=e.target.closest('[data-b11]');if(b){k=+b.dataset.b11;st=0;f();}});f();},
 prop11(el){let k=0;const f=()=>{const n=+$('#p11N',el).value;
   if(k===0){$('#p11V',el).innerHTML=Array.from({length:n},()=>`<span style="width:30px;height:38px;border-radius:6px;background:${COL.rose};display:inline-block"></span>`).join('');$('#p11Out',el).innerHTML=`${n} tin${n>1?'s':''} cost ${n} × $0.65 = $${(n*0.65).toFixed(2)}<small>Direct proportion: ${n} times as many tins, ${n} times the cost.</small>`;}
   else{const t=40/n;$('#p11V',el).innerHTML=Array.from({length:n},()=>`<span style="width:26px;height:26px;border-radius:50%;background:${COL.sage};display:inline-block"></span>`).join('')+`<span class="m" style="margin-left:10px;font-size:20px">⏱ ${r2(t)} min</span>`;$('#p11Out',el).innerHTML=`${n} ${n>1?'people take':'person takes'} ${r2(t)} minutes<small>Inverse proportion: 2 people take 20 minutes, so 1 person takes 40. Divide 40 by the number of people.</small>`;}
   $$('[data-p11]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p11===k));};
  $('#p11N',el).oninput=f;el.addEventListener('click',e=>{const b=e.target.closest('[data-p11]');if(b){k=+b.dataset.p11;f();}});f();}
});

/* =================== CHAPTER 12 VISUALS =================== */
Object.assign(VIS,{
 balls12:()=>W_('balls12',pickRow('bl',['F: multiple of 5','S: multiple of 7','N: multiple of 9','F or S','F or S or N'])+`<div id="blBox" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:300px;margin:0 auto"></div><div class="readout" id="blOut"></div>`,'Balls 1 to 25 from the start of Section 12.1.'),
 indep12:()=>W_('indep12',pickRow('ip',['Dice: X even, Y more than 2','Dice: X even, Z prime','Balls 1–10: C odd, D less than 4'])+`<div class="calcgrid"><div class="plain" id="ipA"></div><div class="plain" id="ipB"></div></div><div class="readout" id="ipOut"></div>`,'Compare P(second event) when the first happens and when it does not.'),
 tree12:()=>W_('tree12',`<div id="trG"></div><div class="row" style="justify-content:center">${sl('trA',0,1,0.8,'P(first)',0.05)}${sl('trB',0,1,0.6,'P(second)',0.05)}</div><div class="readout" id="trOut"></div>`,'Start: City 0.8 and United 0.6 (Exercise 12.3, Question 5). Multiply along each branch.'),
 relf12:()=>W_('relf12',`<div id="rfG"></div><div class="row" style="justify-content:center"><button class="btn primary" id="rf10">Roll 10 more</button><button class="btn" id="rf100">Roll 100 more</button><button class="btn" id="rfR">Start again</button></div><div class="readout" id="rfOut"></div>`,'A virtual dice looking for sixes. The dashed line is the probability, 1/6.')
});
Object.assign(INIT,{
 balls12(el){const E=[n=>n%5===0,n=>n%7===0,n=>n%9===0,n=>n%5===0||n%7===0,n=>n%5===0||n%7===0||n%9===0];const L=[F(5,25),F(3,25),F(2,25),`${F(5,25)} + ${F(3,25)} = ${F(8,25)}`,`${F(5,25)} + ${F(3,25)} + ${F(2,25)} = ${F(10,25)} = ${F(2,5)}`];let k=0;
  const f=()=>{let c=0;$('#blBox',el).innerHTML=Array.from({length:25},(_,i)=>{const n=i+1,on=E[k](n);if(on)c++;const col=n%5===0?COL.rose:n%7===0?COL.sage:n%9===0?COL.taupe:COL.mist;return `<span style="aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font:700 13px var(--mono);background:${on?col:'transparent'};color:${on?'#fff':'var(--ink)'};border:2px solid ${col}">${n}</span>`;}).join('');
   $('#blOut',el).innerHTML=`P = ${L[k]}<small>${c} ball${c>1?'s':''} out of 25. ${k>=3?'No ball is in two groups, so you can add.':''}</small>`;$$('[data-bl]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.bl===k));};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-bl]');if(b){k=+b.dataset.bl;f();}});f();},
 indep12(el){const D=[[[1,2,3,4,5,6],n=>n%2===0,n=>n>2,'even','more than 2'],[[1,2,3,4,5,6],n=>n%2===0,n=>[2,3,5].includes(n),'even','prime'],[[1,2,3,4,5,6,7,8,9,10],n=>n%2===1,n=>n<4,'odd','less than 4']];let k=0;
  const f=()=>{const [S,A,B,la,lb]=D[k];const yes=S.filter(A),no=S.filter(n=>!A(n));const p=a=>{const c=a.filter(B).length;return [c,a.length];};const [c1,t1]=p(yes),[c2,t2]=p(no);
   const show=(a,t,c,tt)=>`<span class="kicker">${t}</span><div style="display:flex;gap:4px;flex-wrap:wrap">${a.map(n=>`<span style="width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font:700 13px var(--mono);background:${B(n)?COL.sage:'transparent'};color:${B(n)?'#fff':'var(--ink)'};border:2px solid ${COL.sage}">${n}</span>`).join('')}</div><p class="m">P(${lb}) = ${F(c,tt)}</p>`;
   $('#ipA',el).innerHTML=show(yes,`If the number is ${la}`,c1,t1);$('#ipB',el).innerHTML=show(no,`If it is not ${la}`,c2,t2);
   const same=c1*t2===c2*t1;$('#ipOut',el).innerHTML=same?'Independent<small>The probability is the same either way.</small>':'Not independent<small>The probability changes depending on the first event.</small>';$$('[data-ip]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ip===k));};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-ip]');if(b){k=+b.dataset.ip;f();}});f();},
 tree12(el){const f=()=>{const a=+$('#trA',el).value,b=+$('#trB',el).value;$('#trG',el).innerHTML=TREE(a,b,'A','B');const r=v=>Math.round(v*10000)/10000;
   $('#trOut',el).innerHTML=`Both: ${r(a)} × ${r(b)} = ${r(a*b)} · Neither: ${r(1-a)} × ${r(1-b)} = ${r((1-a)*(1-b))}<small>At least one = 1 − ${r((1-a)*(1-b))} = ${r(1-(1-a)*(1-b))}. The four outcomes add to 1.</small>`;};$('#trA',el).oninput=$('#trB',el).oninput=f;f();},
 relf12(el){let n=0,s=0,pts=[];const f=()=>{const mx=Math.max(50,Math.ceil(n/50)*50);
   $('#rfG',el).innerHTML=GR({x:[0,mx,mx/5],y:[0,0.5,0.1],xl:'Rolls',yl:'Relative frequency',fns:[[x=>1/6,'#779073']],pts:pts.slice(-60),label:'Relative frequency of a six'});
   $('#rfOut',el).innerHTML=n?`${s} sixes in ${n} rolls: ${s} ÷ ${n} = ${(s/n).toFixed(3)}<small>Probability: 1 ÷ 6 = 0.167. ${n>=200?'With more rolls the relative frequency usually settles near the probability.':'Keep rolling…'}</small>`:'<small>Press a button to roll.</small>';};
  const roll=m=>{for(let i=0;i<m;i++){n++;if(Math.floor(Math.random()*6)===5)s++;if(n%10===0)pts.push([n,s/n]);}f();};
  $('#rf10',el).onclick=()=>roll(10);$('#rf100',el).onclick=()=>roll(100);$('#rfR',el).onclick=()=>{n=0;s=0;pts=[];f();};f();}
});

/* =================== CHAPTER 13 VISUALS =================== */
// square grid in SVG: x from a..b, y from c..d, s px per unit
const GRD=(a,b,c,d,s,inner,label)=>{const W=(b-a)*s+40,H=(d-c)*s+30;const X=v=>20+(v-a)*s,Y=v=>10+(d-v)*s;let h='';
 for(let v=a;v<=b;v++)h+=`<line x1="${X(v)}" y1="${Y(c)}" x2="${X(v)}" y2="${Y(d)}" stroke="#E4D9D6"/>`;
 for(let v=c;v<=d;v++)h+=`<line x1="${X(a)}" y1="${Y(v)}" x2="${X(b)}" y2="${Y(v)}" stroke="#E4D9D6"/>`;
 if(a<=0&&b>=0)h+=`<line x1="${X(0)}" y1="${Y(c)}" x2="${X(0)}" y2="${Y(d)}" stroke="#3A2522" stroke-width="1.5"/>`;
 if(c<=0&&d>=0)h+=`<line x1="${X(a)}" y1="${Y(0)}" x2="${X(b)}" y2="${Y(0)}" stroke="#3A2522" stroke-width="1.5"/>`;
 for(let v=a;v<=b;v+=2)h+=`<text x="${X(v)}" y="${Y(Math.max(c,Math.min(0,d)))+12}" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="#615756">${v}</text>`;
 for(let v=c;v<=d;v+=2)if(v)h+=`<text x="${X(Math.max(a,Math.min(0,b)))-4}" y="${Y(v)+3}" text-anchor="end" font-size="9" font-family="JetBrains Mono" fill="#615756">${v}</text>`;
 return `<div class="gdw"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" style="display:block;width:100%;max-width:420px;height:auto;margin:6px auto">${h}${inner(X,Y)}</svg></div>`;};
const POLY=(pts,X,Y,fill,stroke,lab)=>`<polygon points="${pts.map(([x,y])=>X(x)+','+Y(y)).join(' ')}" fill="${fill}" fill-opacity=".55" stroke="${stroke}" stroke-width="2"/>${lab?`<text x="${X(pts.reduce((s,p)=>s+p[0],0)/pts.length)}" y="${Y(pts.reduce((s,p)=>s+p[1],0)/pts.length)+4}" text-anchor="middle" font-size="12" font-weight="700" font-family="Atkinson Hyperlegible" fill="#3A2522">${lab}</text>`:''}`;
Object.assign(VIS,{
 bear13:()=>W_('bear13',`<div id="brG"></div><div class="row" style="justify-content:center">${sl('brA',0,359,60,'Bearing')}</div><div class="readout" id="brOut"></div>`,'Turn clockwise from north. The book\'s warm-up uses 060°, 155°, 220° and 305°.'),
 trip13:()=>W_('trip13',`<div id="tpG"></div><div class="row" style="justify-content:center">${sl('tp1',0,359,120,'1st bearing')}${sl('tp1d',10,150,80,'1st distance (km)',10)}</div><div class="row" style="justify-content:center">${sl('tp2',0,359,30,'2nd bearing')}${sl('tp2d',10,150,100,'2nd distance (km)',10)}</div><div class="readout" id="tpOut"></div>`,'Starts as Exercise 13.1, Question 6 (80 km on 120°, then 100 km on 030°). Scale: 1 cm represents 10 km. The way back is calculated exactly, so a ruler-and-protractor answer will be close to it.'),
 seg13:()=>W_('seg13',pickRow('sg',['O (0, 0) to M (16, 12)','F (3, 4) to G (9, 13)','J (1, 5) to K (13, 13)'])+`<div id="sgG"></div><div class="row" style="justify-content:center">${pickRow('sf',['1/5','1/4','1/3','1/2','2/3','3/4','4/5'])}</div><div class="readout" id="sgOut"></div>`,'Line segments from Exercise 13.2, Questions 4, 9 and 10.'),
 trf13:()=>W_('trf13',`<div class="row" style="justify-content:center"><label class="ctl"><span class="tiny">First</span><select id="tf1"></select></label><label class="ctl"><span class="tiny">Then</span><select id="tf2"></select></label></div><div id="tfG"></div><div class="readout" id="tfOut"></div>`,'Grey: the object. Pink: first one order. Green: the other order. These transformations are examples for practice.'),
 enl13:()=>W_('enl13',`<div id="enG"></div><div class="row" style="justify-content:center">${sl('enK',1,4,2,'Scale factor')}${sl('enX',0,10,7,'Centre x')}${sl('enY',0,10,5,'Centre y')}</div><div class="readout" id="enOut"></div>`,'Starts as Exercise 13.4, Question 4a: square A, scale factor 2, centre (7, 5).'),
 pa13:()=>W_('pa13',`<div class="row" style="justify-content:center">${sl('paK',1,5,3,'Scale factor')}</div><div class="calcgrid"><div class="plain"><span class="kicker">Rectangle R</span><p class="m">Perimeter 14 cm</p><p class="m">Area 10 cm²</p></div><div class="plain" id="paT"></div></div><div class="readout" id="paOut"></div>`,'Rectangle R is from Exercise 13.4, Question 6.')
});
Object.assign(INIT,{
 bear13(el){const f=()=>{const a=+$('#brA',el).value,r=a*Math.PI/180,cx=150,cy=120,R=90;const x=cx+R*Math.sin(r),y=cy-R*Math.cos(r);const large=a>180?1:0;const ax=cx+40*Math.sin(r),ay=cy-40*Math.cos(r);
  $('#brG',el).innerHTML=`<div class="gdw"><svg viewBox="0 0 300 240" role="img" aria-label="Bearing" style="display:block;width:100%;max-width:360px;margin:6px auto"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-R-10}" stroke="#3A2522" stroke-width="2"/><path d="M${cx-6} ${cy-R}L${cx} ${cy-R-14}L${cx+6} ${cy-R}Z" fill="#3A2522"/><text x="${cx+8}" y="${cy-R-2}" font-size="13" font-weight="700" fill="#3A2522">N</text>${a>0?`<path d="M${cx} ${cy-40}A40 40 0 ${large} 1 ${ax} ${ay}" fill="none" stroke="#B78993" stroke-width="3"/>`:''}<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#779073" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4" fill="#3A2522"/><text x="${cx-14}" y="${cy+16}" font-size="13" font-weight="700" fill="#3A2522">A</text><circle cx="${x}" cy="${y}" r="5" fill="#779073"/><text x="${x+8}" y="${y+4}" font-size="13" font-weight="700" fill="#3A2522">B</text></svg></div>`;
  $('#brOut',el).innerHTML=`Bearing of B from A: ${String(a).padStart(3,'0')}°<small>Start at north and turn ${a}° clockwise.</small>`;};$('#brA',el).oninput=f;f();},
 trip13(el){const f=()=>{const b1=+$('#tp1',el).value,d1=+$('#tp1d',el).value,b2=+$('#tp2',el).value,d2=+$('#tp2d',el).value;const rd=v=>v*Math.PI/180;
  const p1=[d1*Math.sin(rd(b1)),d1*Math.cos(rd(b1))],p2=[p1[0]+d2*Math.sin(rd(b2)),p1[1]+d2*Math.cos(rd(b2))];const dist=Math.hypot(p2[0],p2[1]);let back=Math.atan2(-p2[0],-p2[1])*180/Math.PI;if(back<0)back+=360;
  const xs=[0,p1[0],p2[0]],ys=[0,p1[1],p2[1]];const mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys);const sc=200/Math.max(mxx-mnx,mxy-mny,1);const X=v=>40+(v-mnx)*sc,Y=v=>250-(v-mny)*sc;
  const N=(x,y)=>`<line x1="${X(x)}" y1="${Y(y)}" x2="${X(x)}" y2="${Y(y)-30}" stroke="#615756" stroke-dasharray="3 3"/><text x="${X(x)+3}" y="${Y(y)-32}" font-size="10" fill="#615756">N</text>`;
  $('#tpG',el).innerHTML=`<div class="gdw"><svg viewBox="0 0 290 280" role="img" aria-label="Two-part journey" style="display:block;width:100%;max-width:380px;margin:6px auto">${N(0,0)}${N(p1[0],p1[1])}<line x1="${X(0)}" y1="${Y(0)}" x2="${X(p1[0])}" y2="${Y(p1[1])}" stroke="#B78993" stroke-width="3"/><line x1="${X(p1[0])}" y1="${Y(p1[1])}" x2="${X(p2[0])}" y2="${Y(p2[1])}" stroke="#779073" stroke-width="3"/><line x1="${X(p2[0])}" y1="${Y(p2[1])}" x2="${X(0)}" y2="${Y(0)}" stroke="#3A2522" stroke-width="2" stroke-dasharray="6 4"/><circle cx="${X(0)}" cy="${Y(0)}" r="5" fill="#3A2522"/><text x="${X(0)+7}" y="${Y(0)+14}" font-size="11" fill="#3A2522">harbour</text></svg></div>`;
  $('#tpOut',el).innerHTML=`Way back: ${dist.toFixed(0)} km on ${String(Math.round(back)%360).padStart(3,'0')}°<small>On the drawing: ${d1/10} cm, then ${d2/10} cm, and the way back measures about ${(dist/10).toFixed(1)} cm.</small>`;};
  ['#tp1','#tp1d','#tp2','#tp2d'].forEach(s=>$(s,el).oninput=f);f();},
 seg13(el){const S=[[[0,0],[16,12]],[[3,4],[9,13]],[[1,5],[13,13]]];const FR=[[1,5],[1,4],[1,3],[1,2],[2,3],[3,4],[4,5]];let k=0,j=1;
  const f=()=>{const [A,B]=S[k],[n,d]=FR[j];const dx=B[0]-A[0],dy=B[1]-A[1];const px=A[0]+dx*n/d,py=A[1]+dy*n/d;const r=v=>Math.round(v*100)/100;
   $('#sgG',el).innerHTML=GRD(0,16,0,15,17,(X,Y)=>`<line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(B[0])}" y2="${Y(B[1])}" stroke="#3A2522" stroke-width="2.5"/><line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(px)}" y2="${Y(A[1])}" stroke="#B78993" stroke-width="2" stroke-dasharray="4 3"/><line x1="${X(px)}" y1="${Y(A[1])}" x2="${X(px)}" y2="${Y(py)}" stroke="#779073" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${X(A[0])}" cy="${Y(A[1])}" r="4" fill="#3A2522"/><circle cx="${X(B[0])}" cy="${Y(B[1])}" r="4" fill="#3A2522"/><circle cx="${X(px)}" cy="${Y(py)}" r="6" fill="#B78993" stroke="#3A2522"/>`,'Point on a line segment');
   const fr=`${n}/${d}`;$('#sgOut',el).innerHTML=`(${A[0]} + ${r(dx*n/d)}, ${A[1]} + ${r(dy*n/d)}) = (${r(px)}, ${r(py)})<small>Change: (${dx}, ${dy}). ${fr} × ${dx} = ${r(dx*n/d)} and ${fr} × ${dy} = ${r(dy*n/d)}. Add these to the start point.</small>`;
   $$('[data-sg]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sg===k));$$('[data-sf]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sf===j));};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-sg]'),c=e.target.closest('[data-sf]');if(b)k=+b.dataset.sg;if(c)j=+c.dataset.sf;if(b||c)f();});f();},
 trf13(el){const O=[[1,1],[3,1],[1,2]];const T=[['Reflection in the y-axis',([x,y])=>[-x,y]],['Reflection in the x-axis',([x,y])=>[x,-y]],['Reflection in the line y = 1',([x,y])=>[x,2-y]],['Translation (2, −3)',([x,y])=>[x+2,y-3]],['Rotation 90° clockwise, centre (0, 0)',([x,y])=>[y,-x]],['Rotation 90° anticlockwise, centre (0, 0)',([x,y])=>[-y,x]],['Rotation 180°, centre (0, 0)',([x,y])=>[-x,-y]]];
  const s1=$('#tf1',el),s2=$('#tf2',el);[s1,s2].forEach((s,i)=>{s.innerHTML=T.map((t,k)=>`<option value="${k}">${t[0]}</option>`).join('');s.value=i?4:0;s.style.cssText='padding:6px;border-radius:10px;font:inherit';});
  const f=()=>{const a=T[+s1.value],b=T[+s2.value];const ab=O.map(p=>b[1](a[1](p))),ba=O.map(p=>a[1](b[1](p)));const same=ab.every((p,i)=>p[0]===ba[i][0]&&p[1]===ba[i][1]);
   $('#tfG',el).innerHTML=GRD(-6,6,-6,6,22,(X,Y)=>POLY(O,X,Y,'#B2A8A7','#615756','A')+POLY(ab,X,Y,'#B78993','#3A2522','1')+POLY(ba,X,Y,'#779073','#3A2522','2'),'Combined transformations');
   $('#tfOut',el).innerHTML=same?'Same image both ways<small>For this pair the order does not matter.</small>':'Different images<small>Pink (1): first then second. Green (2): second then first. Both images are congruent to A.</small>';};
  s1.onchange=s2.onchange=f;f();},
 enl13(el){const A=[[4,4],[6,4],[6,6],[4,6]];const f=()=>{const k=+$('#enK',el).value,cx=+$('#enX',el).value,cy=+$('#enY',el).value;const B=A.map(([x,y])=>[cx+k*(x-cx),cy+k*(y-cy)]);
   const all=[...A,...B,[cx,cy]];const lo=Math.min(-1,...all.map(p=>Math.min(p[0],p[1])))-1,hi=Math.max(11,...all.map(p=>Math.max(p[0],p[1])))+1;
   $('#enG',el).innerHTML=GRD(lo,hi,lo,hi,Math.max(9,Math.floor(300/(hi-lo))),(X,Y)=>B.map(p=>`<line x1="${X(cx)}" y1="${Y(cy)}" x2="${X(p[0])}" y2="${Y(p[1])}" stroke="#779073" stroke-dasharray="4 3"/>`).join('')+POLY(A,X,Y,'#B2A8A7','#615756','A')+POLY(B,X,Y,'#B78993','#3A2522','')+`<circle cx="${X(cx)}" cy="${Y(cy)}" r="5" fill="#3A2522"/>`,'Enlargement');
   $('#enOut',el).innerHTML=`Image: ${B.map(p=>`(${p[0]}, ${p[1]})`).join(', ')}<small>Each vertex is ${k} times as far from the centre (${cx}, ${cy}). Side 2 → ${2*k}. Green dashes are the ray lines.</small>`;};['#enK','#enX','#enY'].forEach(s=>$(s,el).oninput=f);f();},
 pa13(el){const f=()=>{const k=+$('#paK',el).value;$('#paT',el).innerHTML=`<span class="kicker">Enlarged, scale factor ${k}</span><p class="m">Perimeter 14 × ${k} = ${14*k} cm</p><p class="m">Area 10 × ${k}² = ${10*k*k} cm²</p>`;$('#paOut',el).innerHTML=`Perimeters 1 : ${k} · Areas 1 : ${k*k}<small>Areas multiply by the scale factor squared.</small>`;};$('#paK',el).oninput=f;f();}
});

/* =================== CHAPTER 14 VISUALS =================== */
Object.assign(VIS,{
 prism14:()=>W_('prism14',pickRow('pr',['Cuboid','Triangular prism','Cylinder'])+`<div id="prG"></div><div class="row" style="justify-content:center">${sl('prA',1,10,4,'Size A (cm)')}${sl('prB',1,10,3,'Size B (cm)')}${sl('prL',1,12,5,'Length (cm)')}</div><div class="readout" id="prOut"></div>`,'Cuboid: A × B end. Triangle: base A, height B. Cylinder: radius A (size B not used). The shaded end is the cross-section.'),
 cyl14:()=>W_('cyl14',`<div id="cyG"></div><div class="row" style="justify-content:center">${sl('cyR',1,8,3,'Radius (cm)')}${sl('cyH',1,15,8,'Height (cm)')}</div><div class="readout" id="cyOut"></div>`,'Starts as Worked example 14.2: radius 3 cm, height 8 cm.'),
 cub14:()=>W_('cub14',pickRow('cb',['Vertical plane 1','Vertical plane 2','Horizontal plane'])+`<div id="cbG"></div><div class="readout" id="cbOut"></div>`,'The cuboid from Worked example 14.3 has three planes of symmetry.'),
 poly14:()=>W_('poly14',`<div class="row" style="justify-content:center">${sl('pyN',3,12,6,'Number of sides')}</div><div id="pyG"></div><div class="readout" id="pyOut"></div>`,'A regular polygon and its prism (Exercise 14.3, Question 6).')
});
Object.assign(INIT,{
 prism14(el){let k=0;const f=()=>{const a=+$('#prA',el).value,b=+$('#prB',el).value,L=+$('#prL',el).value;const s=14,ox=40,oy=180,dx=L*s*.6,dy=-L*s*.35;let end='',area=0,lab='';
   if(k===0){const w=a*s,h=b*s;end=`M${ox} ${oy}h${w}v${-h}h${-w}Z`;area=a*b;lab=`${a} × ${b} = ${area} cm²`;}
   if(k===1){const w=a*s,h=b*s;end=`M${ox} ${oy}h${w}L${ox} ${oy-h}Z`;area=a*b/2;lab=`½ × ${a} × ${b} = ${area} cm²`;}
   if(k===2){area=Math.PI*a*a;lab=`π × ${a}² = ${area.toFixed(2)} cm²`;}
   let svg='';if(k<2){const P=end.match(/[-\d.]+/g);svg=`<path d="${end}" transform="translate(${dx} ${dy})" fill="none" stroke="#615756" stroke-dasharray="4 3"/><line x1="${ox}" y1="${oy}" x2="${ox+dx}" y2="${oy+dy}" stroke="#615756"/><line x1="${ox+a*s}" y1="${oy}" x2="${ox+a*s+dx}" y2="${oy+dy}" stroke="#615756"/><line x1="${ox}" y1="${oy-b*s}" x2="${ox+dx}" y2="${oy-b*s+dy}" stroke="#615756"/>${k===0?`<line x1="${ox+a*s}" y1="${oy-b*s}" x2="${ox+a*s+dx}" y2="${oy-b*s+dy}" stroke="#615756"/>`:''}<path d="${end}" fill="#B78993" fill-opacity=".6" stroke="#3A2522" stroke-width="2"/>`;}
   else{const r=Math.min(a*9,80);svg=`<ellipse cx="${ox+r+dx}" cy="${oy-r+dy}" rx="${r*.45}" ry="${r}" fill="none" stroke="#615756" stroke-dasharray="4 3"/><line x1="${ox+r}" y1="${oy-2*r}" x2="${ox+r+dx}" y2="${oy-2*r+dy}" stroke="#615756"/><line x1="${ox+r}" y1="${oy}" x2="${ox+r+dx}" y2="${oy+dy}" stroke="#615756"/><ellipse cx="${ox+r}" cy="${oy-r}" rx="${r*.45}" ry="${r}" fill="#B78993" fill-opacity=".6" stroke="#3A2522" stroke-width="2"/>`;}
   $('#prG',el).innerHTML=`<div class="gdw"><svg viewBox="0 0 330 200" role="img" aria-label="Prism" style="display:block;width:100%;max-width:400px;margin:6px auto">${svg}</svg></div>`;
   const V=area*L;$('#prOut',el).innerHTML=`V = ${k===2?area.toFixed(2):area} × ${L} = ${k===2?V.toFixed(2):V} cm³<small>Cross-section: ${lab}. Volume = area of cross-section × length.</small>`;$$('[data-pr]',el).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.pr===k));};
  el.addEventListener('click',e=>{const x=e.target.closest('[data-pr]');if(x){k=+x.dataset.pr;f();}});['#prA','#prB','#prL'].forEach(s=>$(s,el).oninput=f);f();},
 cyl14(el){const f=()=>{const r=+$('#cyR',el).value,h=+$('#cyH',el).value;const C=Math.PI*2*r,ca=Math.PI*r*r,ra=C*h,t=2*ca+ra;const s=Math.min(6,300/(C+2),130/(h+4*r));
   const W=C*s,H=h*s,x0=(340-W)/2,y0=10+2*r*s;
   $('#cyG',el).innerHTML=`<div class="gdw"><svg viewBox="0 0 340 ${y0+H+2*r*s+14}" role="img" aria-label="Net of a cylinder" style="display:block;width:100%;max-width:400px;margin:6px auto"><rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#B78993" fill-opacity=".5" stroke="#3A2522" stroke-width="2"/><circle cx="${x0+W/2}" cy="${y0-r*s}" r="${r*s}" fill="#779073" fill-opacity=".5" stroke="#3A2522" stroke-width="2"/><circle cx="${x0+W/2}" cy="${y0+H+r*s}" r="${r*s}" fill="#779073" fill-opacity=".5" stroke="#3A2522" stroke-width="2"/><text x="${x0+W/2}" y="${y0+H/2+4}" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="#3A2522">${C.toFixed(2)} cm × ${h} cm</text></svg></div>`;
   $('#cyOut',el).innerHTML=`SA = 2 × ${ca.toFixed(2)} + ${ra.toFixed(2)} = ${t.toFixed(1)} cm²<small>Circle: π × ${r}² = ${ca.toFixed(2)}. Circumference: π × ${2*r} = ${C.toFixed(2)}. Rectangle: ${C.toFixed(2)} × ${h} = ${ra.toFixed(2)}. Volume πr²h = ${(ca*h).toFixed(1)} cm³.</small>`;};['#cyR','#cyH'].forEach(s=>$(s,el).oninput=f);f();},
 cub14(el){let k=0;const f=()=>{const A=[40,150],w=150,h=80,dx=70,dy=-45;const P=(x,y)=>`${x},${y}`;
   const pl=[[`${P(A[0]+w/2,A[1])} ${P(A[0]+w/2+dx,A[1]+dy)} ${P(A[0]+w/2+dx,A[1]-h+dy)} ${P(A[0]+w/2,A[1]-h)}`],[`${P(A[0]+dx/2,A[1]+dy/2)} ${P(A[0]+w+dx/2,A[1]+dy/2)} ${P(A[0]+w+dx/2,A[1]-h+dy/2)} ${P(A[0]+dx/2,A[1]-h+dy/2)}`],[`${P(A[0],A[1]-h/2)} ${P(A[0]+w,A[1]-h/2)} ${P(A[0]+w+dx,A[1]-h/2+dy)} ${P(A[0]+dx,A[1]-h/2+dy)}`]];
   $('#cbG',el).innerHTML=`<div class="gdw"><svg viewBox="0 0 300 170" role="img" aria-label="Cuboid with a plane of symmetry" style="display:block;width:100%;max-width:380px;margin:6px auto"><path d="M${A[0]} ${A[1]}h${w}v${-h}h${-w}Z M${A[0]+w} ${A[1]}l${dx} ${dy}v${-h}l${-dx} ${-dy} M${A[0]} ${A[1]-h}l${dx} ${dy}h${w}" fill="none" stroke="#3A2522" stroke-width="2"/><polygon points="${pl[k]}" fill="#B78993" fill-opacity=".55" stroke="#B78993" stroke-width="2"/></svg></div>`;
   $('#cbOut',el).innerHTML=`${['Vertical','Vertical','Horizontal'][k]} plane ${k+1} of 3<small>Each plane cuts the cuboid into two congruent halves.</small>`;$$('[data-cb]',el).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.cb===k));};
  el.addEventListener('click',e=>{const x=e.target.closest('[data-cb]');if(x){k=+x.dataset.cb;f();}});f();},
 poly14(el){const f=()=>{const n=+$('#pyN',el).value,cx=100,cy=95,R=70;const pts=Array.from({length:n},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+R*Math.cos(a),cy+R*Math.sin(a)];});
   let ln='';for(let i=0;i<n;i++){const a=-Math.PI/2+i*Math.PI/n;ln+=`<line x1="${cx-85*Math.cos(a)}" y1="${cy-85*Math.sin(a)}" x2="${cx+85*Math.cos(a)}" y2="${cy+85*Math.sin(a)}" stroke="#779073" stroke-dasharray="4 3"/>`;}
   $('#pyG',el).innerHTML=`<div class="gdw"><svg viewBox="0 0 200 190" role="img" aria-label="Regular polygon with lines of symmetry" style="display:block;width:100%;max-width:260px;margin:6px auto"><polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="#B78993" fill-opacity=".5" stroke="#3A2522" stroke-width="2"/>${ln}</svg></div>`;
   $('#pyOut',el).innerHTML=`${n} lines of symmetry → ${n+1} planes of symmetry<small>The prism has a plane along each line of symmetry, plus one plane halfway along its length.</small>`;};$('#pyN',el).oninput=f;f();}
});

/* =================== CHAPTER 15 VISUALS =================== */
Object.assign(VIS,{
 fpoly15:()=>W_('fpoly15',pickRow('fp',['Teachers\' masses','Two surgeries','Greenhouse plants','Sea turtles'])+`<div id="fpG"></div><div class="readout" id="fpOut"></div>`,'Data from Worked example 15.1 and Exercise 15.1, Questions 5, 7a and 9.'),
 scat15:()=>W_('scat15',pickRow('sc',['Homework and TV','Temperature and drinks','Sea temperature and fish','Maths and science'])+`<div id="scG"></div><div class="row" style="justify-content:center"><button class="btn" id="scL">Show a line of best fit</button></div><div class="readout" id="scOut"></div>`,'Data from Exercise 15.2, Questions 1, 2 and 6, and Worked example 15.2. The line drawn here is calculated to pass through the middle of the points.'),
 stem15:()=>W_('stem15',`<div id="stG" style="font-family:var(--mono);font-size:16px;display:grid;gap:4px;width:100%;max-width:420px;margin:0 auto"></div><div class="row" style="justify-content:center"><button class="btn primary" id="stOrd">Put in order</button></div><div class="readout" id="stOut"></div>`,'Key: 8 | 1 | 2 means 18 years in shop A and 12 years in shop B.'),
 gmean15:()=>W_('gmean15',pickRow('gm',['Teachers (WE 15.4)','Class 9R heights','Meerkats'])+`<div id="gmT"></div><div class="readout" id="gmOut"></div>`,'Tables from Worked example 15.4 and Exercise 15.4, Questions 1 and 6.'),
 choose15:()=>W_('choose15',`<div class="sort" id="chS"></div>`,'Suggested matches, reasoning from the questions in Section 15.5. Other charts can work too.')
});
Object.assign(INIT,{
 fpoly15(el){const D=[{x:[60,100,10],y:[0,10,2],xl:'Mass (kg)',s:[[[65,4],[75,5],[85,9],[95,2]]],t:'Midpoints 65, 75, 85, 95'},{x:[0,40,10],y:[0,30,5],xl:'Waiting time (minutes)',s:[[[5,25],[15,10],[25,12],[35,3]],[[5,8],[15,14],[25,17],[35,11]]],t:'Pink: Oaklands. Green: Birchfields. 50 people each.'},{x:[0,40,10],y:[0,10,2],xl:'Height (cm)',s:[[[5,2],[15,4],[25,8],[35,6]]],t:'14 greenhouse plants were over 20 cm.'},{x:[190,310,20],y:[0,12,2],xl:'Length (cm)',s:[[[200,5],[220,8],[240,11],[260,7],[280,5],[300,4]],[[210,13],[250,18],[290,9]]],t:'Pink: six groups. Green: regrouped into three (13, 18, 9), which shows less detail.'}];let k=0;
  const f=()=>{const d=D[k];const y=k===3?[0,20,4]:d.y;let g=GR({x:d.x,y,xl:d.xl,yl:'Frequency',label:'Frequency polygon'});const cols=['#B78993','#779073'];
   g=g.replace('</svg>',d.s.map((s,i)=>{const W=320,H=230,L=46,B=34,T=12,R=12;const X=v=>L+(v-d.x[0])/(d.x[1]-d.x[0])*(W-L-R),Y=v=>H-B-(v-y[0])/(y[1]-y[0])*(H-B-T);return `<polyline points="${s.map(([a,b])=>X(a)+','+Y(b)).join(' ')}" fill="none" stroke="${cols[i]}" stroke-width="2.8"/>`+s.map(([a,b])=>`<circle cx="${X(a)}" cy="${Y(b)}" r="4" fill="${cols[i]}" stroke="#3A2522"/>`).join('');}).join('')+'</svg>');
   $('#fpG',el).innerHTML=g;$('#fpOut',el).innerHTML=`<small>${d.t}</small>`;$$('[data-fp]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.fp===k));};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-fp]');if(b){k=+b.dataset.fp;f();}});f();},
 scat15(el){const D=[{x:[14,11,19,6,10,3,9,4,12,8,6,15,18,7,12],y:[7,12,4,15,11,18,15,17,8,14,16,7,5,16,10],xr:[0,20,5],yr:[0,20,5],xl:'Hours doing homework',yl:'Hours watching TV',c:'Strong negative correlation (the book\'s answer).'},{x:[28,26,30,31,34,32,27,25,26,28,29,30,33,27],y:[25,22,26,28,29,27,24,23,24,27,26,29,31,23],xr:[24,36,2],yr:[20,32,2],xl:'Max temperature (°C)',yl:'Cold drinks sold',c:'Positive correlation (the book\'s answer).'},{x:[25,26,21,20,22,24,28,23,21,19],y:[102,75,122,129,120,92,75,95,138,146],xr:[18,30,2],yr:[60,160,20],xl:'Sea temperature (°C)',yl:'Number of fish',c:'Weak negative correlation (the book\'s answer).'},{x:[8,5,2,10,5,8,9,3,6,6,7,3],y:[7,4,3,9,6,8,8,4,5,4,8,2],xr:[0,10,2],yr:[0,10,2],xl:'Maths result',yl:'Science result',c:'Weak positive correlation (the book\'s answer).'}];let k=0,line=false;
  const f=()=>{const d=D[k];const n=d.x.length,mx=d.x.reduce((a,b)=>a+b)/n,my=d.y.reduce((a,b)=>a+b)/n;let sxy=0,sxx=0;d.x.forEach((v,i)=>{sxy+=(v-mx)*(d.y[i]-my);sxx+=(v-mx)**2;});const m=sxy/sxx,c=my-m*mx;
   $('#scG',el).innerHTML=GR({x:d.xr,y:d.yr,xl:d.xl,yl:d.yl,pts:d.x.map((v,i)=>[v,d.y[i]]),fns:line?[[x=>(x>=Math.min(...d.x)&&x<=Math.max(...d.x))?m*x+c:NaN,'#779073']]:[],label:'Scatter graph'});
   $('#scOut',el).innerHTML=`<small>${d.c} ${line?'Only use the line between the smallest and largest values in the data.':''}</small>`;$$('[data-sc]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sc===k));$('#scL',el).textContent=line?'Hide the line':'Show a line of best fit';};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(b){k=+b.dataset.sc;f();}});$('#scL',el).onclick=()=>{line=!line;f();};f();},
 stem15(el){const A=[9,30,18,12,8,29,23,16,24,14,31,17,21,17,10,19],B=[36,33,29,25,8,32,35,19,24,36,30,19,31,27,32,27];let ord=false;
  const f=()=>{const rows=[0,1,2,3].map(s=>{let a=A.filter(v=>Math.floor(v/10)===s).map(v=>v%10),b=B.filter(v=>Math.floor(v/10)===s).map(v=>v%10);if(ord){a.sort((x,y)=>y-x);b.sort((x,y)=>x-y);}else a.reverse();return `<div style="display:grid;grid-template-columns:1fr 30px 1fr;gap:6px;align-items:center"><span style="text-align:right;letter-spacing:2px;white-space:nowrap">${a.join(' ')}</span><b style="text-align:center;border-left:2px solid var(--ink);border-right:2px solid var(--ink)">${s}</b><span style="letter-spacing:2px;white-space:nowrap">${b.join(' ')}</span></div>`;});
   $('#stG',el).innerHTML=`<div style="display:grid;grid-template-columns:1fr 30px 1fr;gap:6px;font-family:var(--body);font-size:13px"><b style="text-align:right">Shop A</b><span></span><b>Shop B</b></div>`+rows.join('');
   $('#stOut',el).innerHTML=ord?'<small>Ordered. Most of shop A\'s ages are in the 10s; most of shop B\'s are in the 20s and 30s, so shop A has the younger shoppers.</small>':'<small>Unordered: leaves in the order the data was given. Press the button to order them.</small>';$('#stOrd',el).textContent=ord?'Show unordered':'Put in order';};
  $('#stOrd',el).onclick=()=>{ord=!ord;f();};f();},
 gmean15(el){const D=[{h:'Mass (kg)',c:[[60,70,4],[70,80,7],[80,90,6],[90,100,3]]},{h:'Height (cm)',c:[[140,150,7],[150,160,13],[160,170,6],[170,180,2]]},{h:'Mass (g)',c:[[600,650,2],[650,700,5],[700,750,7],[750,800,12],[800,850,10],[850,900,8],[900,950,4],[950,1000,2]]}];let k=0;
  const f=()=>{const d=D[k];const n=d.c.reduce((s,r)=>s+r[2],0),tot=d.c.reduce((s,r)=>s+(r[0]+r[1])/2*r[2],0);const mf=Math.max(...d.c.map(r=>r[2]));const modal=d.c.find(r=>r[2]===mf);let cum=0,med=null;const pos=(n+1)/2;for(const r of d.c){cum+=r[2];if(cum>=Math.ceil(pos)&&!med)med=r;}
   $('#gmT',el).innerHTML=`<div class="scrollx"><table class="dt"><tr><th>${d.h}</th><th>Frequency</th><th>Midpoint</th><th>Midpoint × frequency</th></tr>${d.c.map(r=>`<tr${r===modal?' style="font-weight:700"':''}><td>${r[0]}–${r[1]}</td><td>${r[2]}</td><td>${(r[0]+r[1])/2}</td><td>${(r[0]+r[1])/2*r[2]}</td></tr>`).join('')}<tr><td>Totals</td><td>${n}</td><td></td><td>${tot}</td></tr></table></div>`;
   $('#gmOut',el).innerHTML=`Mean ≈ ${tot} ÷ ${n} = ${(tot/n).toFixed(2)}<small>Modal class ${modal[0]}–${modal[1]} (bold). The median (value ${pos}) is in ${med[0]}–${med[1]}. Range ≈ ${d.c[d.c.length-1][1]} − ${d.c[0][0]} = ${d.c[d.c.length-1][1]-d.c[0][0]}.</small>`;$$('[data-gm]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.gm===k));};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-gm]');if(b){k=+b.dataset.gm;f();}});f();},
 choose15(el){const S=[['Lengths and masses of 12 koalas','s'],['Land use: 53% agriculture, 16% forest, 31% other','p'],['International visitors each month of 2018','l'],['Grouped waiting times at two surgeries','f']];
  $('#chS',el).innerHTML=S.map(([t,a])=>`<div class="srow" data-a="${a}"><span class="lbl">${t}</span><span class="seg"><button class="btn" data-v="s">Scatter graph</button><button class="btn" data-v="p">Pie chart</button><button class="btn" data-v="l">Line graph</button><button class="btn" data-v="f">Frequency polygons</button></span></div>`).join('');
  $$('.srow',el).forEach(r=>r.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const ok=b.dataset.v===r.dataset.a;$$('[data-v]',r).forEach(x=>x.setAttribute('aria-pressed',x===b));r.classList.toggle('ok',ok);r.classList.toggle('no',!ok);}));}
});

function initVisuals(root){$$('.vis[data-w]',root).forEach(el=>{if(el.dataset.ready)return;el.dataset.ready=1;const f=INIT[el.dataset.w];if(f)try{f(el);}catch(err){console.error('visual',el.dataset.w,err);}});}

/* =================== CHAPTER 2 VISUALS =================== */
const nb=n=>n<0?`(${MI}${-n})`:String(n);           // number in brackets if negative
const ns=n=>n<0?`${MI}${-n}`:String(n);             // signed number with real minus
const r2=v=>Math.round(v*100)/100;
// a term with a sign: first term has no leading +
function term(c,v,first){if(c===0)return '';const sg=c<0?(first?MI:` ${MI} `):(first?'':' + ');const a=Math.abs(c);return sg+(v?(a===1?'':a)+v:a);}
function poly(parts){let out='',first=true;for(const [c,v] of parts){const t=term(c,v,first);if(t){out+=t;first=false;}}return out||'0';}
const sl=(id,min,max,val,label,step=1)=>`<label class="ctl"><span class="tiny">${label}</span><input type="range" id="${id}" min="${min}" max="${max}" value="${val}" step="${step}"></label>`;
const pickRow=(name,items)=>`<div class="row" style="justify-content:center">${items.map((t,i)=>`<button class="btn" data-${name}="${i}" aria-pressed="${i===0}">${t}</button>`).join('')}</div>`;
// a step-through player: lines appear one at a time
function stepPlayer(el,boxSel,lines,btnSel){const box=$(boxSel,el),btn=$(btnSel,el);let k=0;
 const f=()=>{box.innerHTML=lines.slice(0,k+1).map((l,i)=>`<div class="${i===k?'fadein':''}" style="display:grid;gap:2px;padding:8px 12px;border-radius:12px;${i===k?'box-shadow:var(--press)':''}"><span class="m" style="white-space:normal;font-size:17px">${l[0]}</span>${l[1]?`<span class="tiny">${l[1]}</span>`:''}</div>`).join('');btn.textContent=k<lines.length-1?'Next step':'Start again';};
 btn.onclick=()=>{k=k<lines.length-1?k+1:0;f();};f();return {set:L=>{lines=L;k=0;f();}};}

Object.assign(VIS,{
 letterbox:()=>W_('letterbox',`<div class="readout" id="lbX"></div><div id="lbCards" style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))"></div>${sl('lbN',-5,10,4,'Value of x')}`,'Slide to change x. Every card updates.'),
 order:()=>W_('order',pickRow('ord',['2 + 3 × 4','(2 + 3) × 4','20 − 2 × 3²','18 ÷ (4 − 1) + 2'])+`<div id="ordBox" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="ordNext">Next step</button></div>`,'Brackets, then powers, then × and ÷, then + and −.'),
 negline:()=>W_('negline',pickRow('nl',['20 − (−18)','5 − 8','−4 − (−6)','−3 + 7'])+`<svg viewBox="0 0 340 110" id="nlSvg" role="img" aria-label="Number line showing the calculation"></svg><div class="readout" id="nlOut"></div><div class="scrollx"><table class="dt" style="margin:0 auto"><tr><th>×  or  ÷</th><th>+</th><th>${MI}</th></tr><tr><th>+</th><td>+</td><td>${MI}</td></tr><tr><th>${MI}</th><td>${MI}</td><td>+</td></tr></table></div>`,'Same signs give +. Different signs give −.'),
 subst:()=>W_('subst',`<div class="bigm">5a − 6b</div><div class="row" style="justify-content:center">${sl('sbA',-6,9,4,'a')}${sl('sbB',-6,9,-3,'b')}</div><div id="sbBox" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="sbNext">Next step</button></div>`,'Start with the book\'s numbers, a = 4 and b = −3, then try your own.'),
 subst2:()=>W_('subst2',`<div class="bigm">3x² − 2y³</div><div class="row" style="justify-content:center">${sl('s2X',-6,6,-5,'x')}${sl('s2Y',-4,4,2,'y')}</div><div id="s2Box" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="s2Next">Next step</button></div>`,'Powers are worked out before anything else.'),
 subst3:()=>W_('subst3',`<div class="bigm">p(5 − ${F('4q','p')})</div><div id="s3Box" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="s3Next">Next step</button></div>`,'Worked example 2.1c with p = 2 and q = −3.'),
 negsq:()=>W_('negsq',`<div style="display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))"><div class="plain" id="nqA"></div><div class="plain" id="nqB"></div></div><div class="row" style="justify-content:center">${sl('nqN',1,6,3,'Number')}${sl('nqP',2,3,2,'Power')}</div>`,'The bracket decides whether the minus sign is included.'),
 counter:()=>W_('counter',pickRow('ct',['2x² = (2x)²','3x² = (3x)²','(−x)⁴ = −x⁴'])+`<svg viewBox="0 0 320 150" id="ctSvg" role="img" aria-label="Bars comparing the two sides"></svg><div class="readout" id="ctOut"></div>${sl('ctX',-5,5,3,'Value of x')}`,'One value that makes the two sides different is enough.'),
 machine:()=>W_('machine',`<div class="row" style="justify-content:center;gap:8px">${['+ 5','− 5','× 5','÷ 5','square it','√ it','take it from 5'].map((t,i)=>`<button class="btn" data-mop="${i}">${t}</button>`).join('')}</div><div class="bigm" id="mcExpr">n</div><div class="readout" id="mcOut"></div><div class="row" style="justify-content:center"><span class="tiny">Test with n =</span><input class="field" id="mcN" type="number" value="10" style="width:80px"><button class="btn" id="mcReset">Start again</button></div>`,'Tap up to four instructions. Brackets appear when they are needed.'),
 machine2:()=>W_('machine',`<div class="row" style="justify-content:center;gap:8px">${['+ 3','− 6','× 4','÷ 3','square it','√ it','halve it'].map((t,i)=>`<button class="btn" data-mop="${i}">${t}</button>`).join('')}</div><div class="bigm" id="mcExpr">n</div><div class="readout" id="mcOut"></div><div class="row" style="justify-content:center"><span class="tiny">Test with n =</span><input class="field" id="mcN" type="number" value="9" style="width:80px"><button class="btn" id="mcReset">Start again</button></div>`,'Try "+ 3" then "× 4", and then "× 4" then "+ 3". Compare.').replace('data-w="machine"','data-w="machine" data-set="2"'),
 machine3:()=>W_('machine',`<div class="row" style="justify-content:center;gap:8px">${['× 3','× 2','square it','cube it','+ 7','− 100','√ it'].map((t,i)=>`<button class="btn" data-mop="${i}">${t}</button>`).join('')}</div><div class="bigm" id="mcExpr">x</div><div class="readout" id="mcOut"></div><div class="row" style="justify-content:center"><span class="tiny">Test with x =</span><input class="field" id="mcN" type="number" value="2" style="width:80px"><button class="btn" id="mcReset">Start again</button></div>`,'Try × 3, then square it, then + 7.').replace('data-w="machine"','data-w="machine" data-set="3"'),
 rect:()=>W_('rect',pickRow('rc',['x + 5 by 2x','x + 2 by 3','x by x + 4','x² by 4x'])+`<svg viewBox="0 0 320 190" id="rcSvg" role="img" aria-label="Rectangle with algebraic side lengths"></svg><div class="readout" id="rcOut"></div>${sl('rcX',1,10,3,'Value of x')}`,'Check: the numbers from the picture match the numbers from the expression.'),
 rect2:()=>VIS.rect(),
 xmul:()=>W_('xmul',`<div id="xmBox" style="display:grid;gap:8px"></div><div class="readout" id="xmOut"></div><div class="row" style="justify-content:center">${sl('xmA',0,6,2,'First index')}${sl('xmB',0,6,3,'Second index')}</div>`,'Count all the x\'s: that total is the new index.'),
 xdiv:()=>W_('xdiv',`<div id="xdBox" style="display:grid;gap:8px"></div><div class="readout" id="xdOut"></div><div class="row" style="justify-content:center">${sl('xdA',0,7,7,'Top index')}${sl('xdB',0,7,4,'Bottom index')}</div>`,'An x on top and an x on the bottom cancel out.'),
 powpow:()=>W_('powpow',`<div id="ppBox" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:60px"></div><div class="readout" id="ppOut"></div><div class="row" style="justify-content:center">${sl('ppA',1,5,3,'Inside index')}${sl('ppB',1,5,4,'Outside index')}</div>`,'(z³)⁴ is four copies of z³.'),
 coef:()=>W_('coef',pickRow('cf',['6x² × 3x⁴','6x⁵ ÷ 3x²','(3x²)³','6w⁴ + 2w⁴'])+`<div id="cfBox" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="cfNext">Next step</button></div>`,'Numbers with numbers, letters with letters.'),
 grid1:()=>W_('grid1',`<svg viewBox="0 0 320 170" id="g1Svg" role="img" aria-label="Area model for one bracket"></svg><div class="readout" id="g1Out"></div><div class="row" style="justify-content:center">${sl('g1K',1,6,3,'Number outside')}${sl('g1C',-6,6,5,'Number inside')}</div>`,'The outside number multiplies both parts.'),
 grid2:()=>W_('grid2',`<svg viewBox="0 0 330 290" id="g2Svg" role="img" aria-label="Area model for two brackets"></svg><div class="readout" id="g2Out"></div><div class="row" style="justify-content:center">${sl('g2A',-9,9,2,'First number')}${sl('g2B',-9,9,3,'Second number')}</div>`,'Four pieces, four multiplications. Pink pieces are negative.'),
 grid2sq:()=>W_('grid2',`<svg viewBox="0 0 330 290" id="g2Svg" role="img" aria-label="Area model for a perfect square"></svg><div class="readout" id="g2Out"></div><div class="row" style="justify-content:center">${sl('g2A',-9,9,2,'Number in the bracket')}</div>`,'The two middle pieces are the same, so they double up.').replace('data-w="grid2"','data-w="grid2" data-mode="sq"'),
 grid2dots:()=>W_('grid2',`<svg viewBox="0 0 330 290" id="g2Svg" role="img" aria-label="Area model for the difference of two squares"></svg><div class="readout" id="g2Out"></div><div class="row" style="justify-content:center">${sl('g2A',1,10,3,'Number')}</div>`,'One middle piece is positive and one is negative, so they cancel.').replace('data-w="grid2"','data-w="grid2" data-mode="dots"'),
 foil:()=>W_('foil',pickRow('fl',['(y + 8)(y − 4)','(x + 5)(x − 3)','(x − 7)(x − 2)'])+`<svg viewBox="0 0 330 120" id="flSvg" role="img" aria-label="Arrows joining each pair of terms"></svg><div id="flBox" style="display:grid;gap:6px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="flNext">Next arrow</button></div>`),
 fracbar:()=>W_('fracbar',pickRow('fb',['½ + ¼','¾ + ⅔','⅓ + ⅙'])+`<div id="fbBox" style="display:grid;gap:10px"></div><div class="readout" id="fbOut"></div>`,'Cut both bars into the same number of pieces, then count.'),
 xfrac:()=>W_('xfrac',`<div id="xfBox" style="display:grid;gap:10px"></div><div class="readout" id="xfOut"></div><div class="row" style="justify-content:center">${sl('xfD',2,9,7,'Bottom number')}${sl('xfP',1,8,1,'First top')}${sl('xfQ',1,8,3,'Second top')}</div>`,'Each bar is a whole x cut into equal pieces.'),
 afrac:()=>W_('afrac',pickRow('af',['a/2 + a/5','b/4 + b/3','y/2 + y/4','5d/6 − 3d/5'])+`<div id="afBox" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="afNext">Next step</button></div>`),
 cancel:()=>W_('cancel',pickRow('cn',['(6x + 2) ÷ 2','(5x + 10) ÷ 5'])+`<div id="cnBox" style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"></div>${sl('cnX',-5,10,3,'Test with x =')}`,'If a shortcut gives a different number, the shortcut is wrong.'),
 formula:()=>W_('formula',`<div class="bigm">F = ma</div><div class="readout" id="fmOut"></div><div class="row" style="justify-content:center">${sl('fmM',1,30,12,'m')}${sl('fmA',-5,10,5,'a',0.5)}</div>`,'F is the subject: it is on its own on the left.'),
 pay:()=>W_('pay',`<div class="bigm">P = W + HR</div><div class="readout" id="pyOut"></div><div class="row" style="justify-content:center">${sl('pyW',40,100,60,'Fixed wage W ($)',5)}${sl('pyH',0,12,8.25,'Hours H',0.25)}${sl('pyR',3,10,4.8,'Rate R ($/hour)',0.1)}</div>`,'Start values are from Worked example 2.6.'),
 rearr:()=>W_('rearr',pickRow('ra',['v = u + at → t','v = u + at → u','F = ma → m','T = 3x − 4 → x','A = a² + bc → a'])+`<div id="raBox" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="raNext">Next step</button></div>`,'Whatever you do to one side, do to the other.'),
 ages:()=>W_('ages',`<svg viewBox="0 0 320 170" id="agSvg" role="img" aria-label="Bars for Amy, Ben and Alice's ages"></svg><div class="readout" id="agOut"></div>${sl('agX',7,40,19,'Amy\'s age, x')}`,'Ben is x + 2 and Alice is x − 6.'),
 circle:()=>W_('circle',`<svg viewBox="0 0 320 180" id="ciSvg" role="img" aria-label="Circle with its radius"></svg><div class="readout" id="ciOut"></div>${sl('ciR',1,10,5,'Radius r (cm)',0.5)}`,'Forwards: A = πr². Backwards: r = √(A ÷ π).')
});

Object.assign(INIT,{
 letterbox(el){const s=$('#lbN',el);const f=()=>{const x=+s.value;$('#lbX',el).innerHTML=`x = ${ns(x)}`;
   const C_=[['3x',`3 × ${nb(x)}`,3*x],['x + 5',`${ns(x)} + 5`,x+5],['x²',`${nb(x)} × ${nb(x)}`,x*x],['2x + 1',`2 × ${nb(x)} + 1`,2*x+1]];
   $('#lbCards',el).innerHTML=C_.map(c=>`<div class="plain" style="text-align:center"><span class="kicker nocase" style="font-size:16px">${c[0]}</span><span class="m">${c[1]}</span><b class="m" style="font-size:22px">= ${ns(c[2])}</b></div>`).join('');};s.oninput=f;f();},
 order(el){const D=[[['2 + 3 × 4',''],['2 + 12','Multiply first: 3 × 4 = 12'],['14','Then add']],[['(2 + 3) × 4',''],['5 × 4','Brackets first: 2 + 3 = 5'],['20','Then multiply']],[['20 − 2 × 3²',''],['20 − 2 × 9','Power first: 3² = 9'],['20 − 18','Then multiply: 2 × 9 = 18'],['2','Subtract last']],[['18 ÷ (4 − 1) + 2',''],['18 ÷ 3 + 2','Brackets first: 4 − 1 = 3'],['6 + 2','Then divide: 18 ÷ 3 = 6'],['8','Add last']]];
   const P_=stepPlayer(el,'#ordBox',D[0],'#ordNext');el.addEventListener('click',e=>{const b=e.target.closest('[data-ord]');if(!b)return;$$('[data-ord]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));P_.set(D[+b.dataset.ord]);});},
 negline(el){const D=[[20,18,'20 − (−18) = 20 + 18 = 38','Taking away a negative is the same as adding.'],[5,-8,'5 − 8 = −3','Start at 5 and move 8 to the left.'],[-4,2,'−4 − (−6) = −4 + 6 = 2','Taking away −6 means adding 6.'],[-3,7,'−3 + 7 = 4','Start at −3 and move 7 to the right.']];
   const f=i=>{const [s0,mv,txt,why]=D[i];const end=s0+mv;const lo=Math.min(s0,end,0)-3,hi=Math.max(s0,end,0)+3,X=v=>20+(v-lo)/(hi-lo)*300;
    let h=`<line x1="20" y1="70" x2="320" y2="70" stroke="${COL.mist}" stroke-width="3"/>`;const step=Math.max(1,Math.ceil((hi-lo)/12));
    for(let v=Math.ceil(lo/step)*step;v<=hi;v+=step)h+=`<line x1="${X(v)}" y1="64" x2="${X(v)}" y2="76" stroke="${COL.taupe}" stroke-width="1.5"/><text x="${X(v)}" y="96" text-anchor="middle" font-size="11" fill="${COL.cocoa}" font-family="JetBrains Mono">${ns(v)}</text>`;
    h+=`<path class="fadein" d="M${X(s0)} 62 Q ${(X(s0)+X(end))/2} ${mv>0?18:18} ${X(end)} 62" fill="none" stroke="${mv>0?COL.sage:COL.rose}" stroke-width="3" marker-end="url(#nlA)"/><defs><marker id="nlA" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="${mv>0?COL.sage:COL.rose}"/></marker></defs><circle cx="${X(s0)}" cy="70" r="6" fill="${COL.cocoa}"/><circle cx="${X(end)}" cy="70" r="7" fill="${COL.espresso||'#3A2522'}"/>`;
    $('#nlSvg',el).innerHTML=h;$('#nlOut',el).innerHTML=`${txt}<small>${why}</small>`;$$('[data-nl]',el).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.nl===i));};
   el.addEventListener('click',e=>{const b=e.target.closest('[data-nl]');if(b)f(+b.dataset.nl);});f(0);},
 subst(el){const A=$('#sbA',el),B=$('#sbB',el);let P_=null;const L=()=>{const a=+A.value,b=+B.value,p=5*a,q=6*b;return [[`5a − 6b`,`a = ${ns(a)}, b = ${ns(b)}`],[`5 × ${nb(a)} − 6 × ${nb(b)}`,'Swap each letter for its number. Negatives go in brackets.'],[`${ns(p)} − ${nb(q)}`,`Multiply first: 5 × ${nb(a)} = ${ns(p)} and 6 × ${nb(b)} = ${ns(q)}`],...(q<0?[[`${ns(p)} + ${-q}`,`Subtracting ${ns(q)} is the same as adding ${-q}`]]:[]),[`${ns(p-q)}`,'Done']];};
   P_=stepPlayer(el,'#sbBox',L(),'#sbNext');A.oninput=B.oninput=()=>P_.set(L());},
 subst2(el){const X=$('#s2X',el),Y=$('#s2Y',el);let P_=null;const L=()=>{const x=+X.value,y=+Y.value,x2=x*x,y3=y**3;return [['3x² − 2y³',`x = ${ns(x)}, y = ${ns(y)}`],[`3 × ${nb(x)}² − 2 × ${nb(y)}³`,'Swap the letters. Keep negatives in brackets.'],[`3 × ${x2} − 2 × ${nb(y3)}`,`Powers first: ${nb(x)}² = ${x2} and ${nb(y)}³ = ${ns(y3)}`],[`${3*x2} − ${nb(2*y3)}`,'Then multiply'],[`${ns(3*x2-2*y3)}`,'Subtract last']];};
   P_=stepPlayer(el,'#s2Box',L(),'#s2Next');X.oninput=Y.oninput=()=>P_.set(L());},
 subst3(el){stepPlayer(el,'#s3Box',[[`p(5 − ${F('4q','p')})`,'p = 2 and q = −3'],[`2(5 − ${F('4 × (−3)',2)})`,'Swap the letters for numbers'],[`2(5 − ${F('−12',2)})`,'Inside the bracket, start with the fraction: 4 × (−3) = −12'],['2(5 − (−6))','−12 ÷ 2 = −6'],['2(5 + 6) = 2 × 11','Subtracting −6 is the same as adding 6'],['22','Finally multiply by 2']],'#s3Next');},
 negsq(el){const N=$('#nqN',el),Pw=$('#nqP',el);const f=()=>{const n=+N.value,p=+Pw.value;const pos=(-n)**p;
   $('#nqA',el).innerHTML=`<span class="kicker">With brackets</span><span class="m" style="font-size:20px">(${MI}${n})<sup>${p}</sup></span><span class="m">${Array(p).fill(`(${MI}${n})`).join(' × ')}</span><b class="m" style="font-size:22px">= ${ns(pos)}</b><span class="tiny">The minus sign is included in the power.</span>`;
   $('#nqB',el).innerHTML=`<span class="kicker">Without brackets</span><span class="m" style="font-size:20px">${MI}${n}<sup>${p}</sup></span><span class="m">${MI}(${Array(p).fill(n).join(' × ')})</span><b class="m" style="font-size:22px">= ${ns(-(n**p))}</b><span class="tiny">Only the ${n} is powered. The minus is added at the end.</span>`;};N.oninput=Pw.oninput=f;f();},
 counter(el){const S_=[['2x²','(2x)²',x=>2*x*x,x=>(2*x)**2,x=>`2 × ${nb(x)}² = 2 × ${x*x}`,x=>`(2 × ${nb(x)})² = ${nb(2*x)}²`],['3x²','(3x)²',x=>3*x*x,x=>(3*x)**2,x=>`3 × ${nb(x)}² = 3 × ${x*x}`,x=>`(3 × ${nb(x)})² = ${nb(3*x)}²`],['(−x)⁴','−x⁴',x=>x**4,x=>-(x**4),x=>`(${MI}${nb(x)})⁴`,x=>`${MI}(${nb(x)}⁴)`]];let k=0;const s=$('#ctX',el);
   const f=()=>{let x=+s.value;if(x===0){$('#ctOut',el).innerHTML='<small>The book says x ≠ 0. Pick another value.</small>';$('#ctSvg',el).innerHTML='';return;}const d=S_[k],L=d[2](x),R=d[3](x),m=Math.max(Math.abs(L),Math.abs(R),1);
    const bar=(y,v,lab,c)=>`<text x="10" y="${y+17}" font-size="14" font-family="JetBrains Mono" fill="${COL.cocoa}">${lab}</text><rect x="${v<0?160-Math.abs(v)/m*140:160}" y="${y}" width="${Math.abs(v)/m*140}" height="26" rx="8" fill="${c}"/><text x="${v<0?150-Math.abs(v)/m*140:168+Math.abs(v)/m*140}" y="${y+18}" text-anchor="${v<0?'end':'start'}" font-size="13" font-weight="700" font-family="JetBrains Mono" fill="${COL.cocoa}">${ns(v)}</text>`;
    $('#ctSvg',el).innerHTML=`<line x1="160" y1="20" x2="160" y2="140" stroke="${COL.mist}" stroke-width="2"/>`+bar(35,L,d[0],COL.rose)+bar(90,R,d[1],COL.sage);
    $('#ctOut',el).innerHTML=`${ns(L)} ${L===R?'=':'≠'} ${ns(R)}<small>${d[4](x)} = ${ns(L)} &nbsp;and&nbsp; ${d[5](x)} = ${ns(R)}. ${L===R?'These match, so this x is not a counter-example.':'They are different, so this x is a counter-example: the statement is not true.'}</small>`;
    $$('[data-ct]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ct===k));};
   s.oninput=f;el.addEventListener('click',e=>{const b=e.target.closest('[data-ct]');if(b){k=+b.dataset.ct;f();}});f();},
 machine(el){const set=el.dataset.set||'1';const v=set==='3'?'x':'n';
   const OPS={'1':[['add',5],['sub',5],['mul',5],['div',5],['sq'],['rt'],['from',5]],'2':[['add',3],['sub',6],['mul',4],['div',3],['sq'],['rt'],['div',2]],'3':[['mul',3],['mul',2],['sq'],['cube'],['add',7],['sub',100],['rt']]}[set];
   let ex=v,lev='atom',hist=[],trail=[];
   const wrap=()=>lev==='atom'||lev==='func'||lev==='pow'?ex:`(${ex})`;
   const apply=o=>{const [k,c]=o;
    if(k==='add'){ex=`${ex} + ${c}`;lev='sum';}
    else if(k==='sub'){ex=`${ex} ${MI} ${c}`;lev='sum';}
    else if(k==='mul'){if(lev==='atom'&&ex===v)ex=`${c}${v}`;else if(lev==='prod'&&/^\d/.test(ex)){const m=ex.match(/^(\d+)(.*)$/);ex=`${+m[1]*c}${m[2]}`;}else ex=`${c}${wrap()}`;lev=lev==='sum'||lev==='frac'?'prod':'prod';}
    else if(k==='div'){ex=F(ex,c);lev='frac';}
    else if(k==='sq'){ex=`${wrap()}<sup>2</sup>`;lev='pow';}
    else if(k==='cube'){ex=`${wrap()}<sup>3</sup>`;lev='pow';}
    else if(k==='rt'){ex=SQ(ex);lev='func';}
    else if(k==='from'){ex=`${c} ${MI} ${lev==='sum'?`(${ex})`:ex}`;lev='sum';}};
   const num=(x,o)=>{const [k,c]=o;return k==='add'?x+c:k==='sub'?x-c:k==='mul'?x*c:k==='div'?x/c:k==='sq'?x*x:k==='cube'?x**3:k==='rt'?Math.sqrt(x):c-x;};
   const show=()=>{$('#mcExpr',el).innerHTML=`<span class="fadein" style="display:inline-block">${ex}</span>`;const n0=+$('#mcN',el).value;let x=n0;const tr=[ns(n0)];hist.forEach(o=>{x=num(x,o);tr.push(isFinite(x)?ns(r2(x)):'not a real number');});
    $('#mcOut',el).innerHTML=hist.length?`${tr.join(' → ')}<small>Putting ${v} = ${ns(n0)} into the expression gives the same answer.</small>`:'<small>Tap an instruction.</small>';};
   el.addEventListener('click',e=>{const b=e.target.closest('[data-mop]');if(b){if(hist.length>=4){toast('That\'s four steps. Tap "Start again" to build a new one.');return;}const o=OPS[+b.dataset.mop];hist.push(o);apply(o);show();}
    if(e.target.closest('#mcReset')){ex=v;lev='atom';hist=[];show();}});
   $('#mcN',el).addEventListener('input',show);show();},
 rect(el){const D=[[x=>x+5,x=>2*x,'x + 5','2x','6x + 10','2x² + 10x',x=>6*x+10,x=>2*x*x+10*x],[x=>x+2,x=>3,'x + 2','3','2x + 10','3x + 6',x=>2*x+10,x=>3*x+6],[x=>x,x=>x+4,'x','x + 4','4x + 8','x² + 4x',x=>4*x+8,x=>x*x+4*x],[x=>x*x,x=>4*x,'x²','4x','2x² + 8x','4x³',x=>2*x*x+8*x,x=>4*x**3]];let k=0;const s=$('#rcX',el);
   const f=()=>{const x=+s.value,d=D[k],L=d[0](x),Wd=d[1](x);const m=Math.max(L,Wd),w=Math.max(30,220*L/m),h=Math.max(24,120*Wd/m),x0=160-w/2,y0=90-h/2;
    $('#rcSvg',el).innerHTML=`<rect class="fadein" x="${x0}" y="${y0}" width="${w}" height="${h}" rx="10" fill="${COL.blush}" stroke="${COL.rose}" stroke-width="2"/><text x="160" y="${y0-10}" text-anchor="middle" font-size="15" font-family="JetBrains Mono" fill="${COL.cocoa}">${d[2]} = ${L}</text><text x="${x0+w+8}" y="94" font-size="15" font-family="JetBrains Mono" fill="${COL.cocoa}">${d[3]} = ${Wd}</text>`;
    $('#rcOut',el).innerHTML=`Perimeter = ${d[4]} &nbsp;·&nbsp; Area = ${d[5]}<small>With x = ${x}: from the picture, P = 2 × ${L} + 2 × ${Wd} = ${2*L+2*Wd} and A = ${L} × ${Wd} = ${L*Wd}. From the expressions, P = ${d[6](x)} and A = ${d[7](x)}. ${2*L+2*Wd===d[6](x)&&L*Wd===d[7](x)?'They match ✓':''}</small>`;
    $$('[data-rc]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.rc===k));};s.oninput=f;el.addEventListener('click',e=>{const b=e.target.closest('[data-rc]');if(b){k=+b.dataset.rc;f();}});f();},
 xmul(el){chipCancel(el,'#xmBox','#xmOut','#xmA','#xmB','x',false);},
 xdiv(el){chipCancel(el,'#xdBox','#xdOut','#xdA','#xdB','x',true);},
 powpow(el){const A=$('#ppA',el),B=$('#ppB',el);const f=()=>{const a=+A.value,b=+B.value;$('#ppBox',el).innerHTML=Array.from({length:b},(_,g)=>`<span class="fadein" style="display:inline-flex;gap:4px;padding:6px 8px;border-radius:16px;box-shadow:var(--press);animation-delay:${g*.08}s">${Array.from({length:a},()=>chip('z',g%2?COL.blush:COL.rose,'min-width:32px;height:32px')).join('')}</span>`).join('');
   $('#ppOut',el).innerHTML=`(z<sup>${a}</sup>)<sup>${b}</sup> = ${Array(b).fill(`z<sup>${a}</sup>`).join(' × ')} = z<sup>${a*b}</sup><small>${b} groups of ${a} z's is ${a} × ${b} = ${a*b} z's.</small>`;};A.oninput=B.oninput=f;f();},
 coef(el){const D=[[['6x² × 3x⁴',''],['6 × 3 × x² × x⁴','Put the numbers together and the letters together'],['18 × x<sup>2+4</sup>','6 × 3 = 18, and add the indices'],['18x⁶','Kai\'s answer']],[['6x⁵ ÷ 3x²',''],[F('6x<sup>5</sup>','3x<sup>2</sup>'),'Write it as a fraction'],['2 × x<sup>5−2</sup>','6 ÷ 3 = 2, and subtract the indices'],['2x³','Sasha\'s answer']],[['(3x²)³',''],['3³ × (x²)³','Everything inside is cubed, the 3 as well'],['27 × x⁶','3³ = 27, and 2 × 3 = 6'],['27x⁶','Arun was right, not Marcus']],[['6w⁴ + 2w⁴',''],['(6 + 2)w⁴','These are like terms: the same letter and index'],['8w⁴','Adding keeps the index the same']]];
   const P_=stepPlayer(el,'#cfBox',D[0],'#cfNext');el.addEventListener('click',e=>{const b=e.target.closest('[data-cf]');if(!b)return;$$('[data-cf]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));P_.set(D[+b.dataset.cf]);});},
 grid1(el){const K=$('#g1K',el),Cc=$('#g1C',el);const f=()=>{const k=+K.value,c=+Cc.value;const wx=150,wc=Math.max(20,Math.abs(c)*14),h=80,x0=160-(wx+wc)/2;
   $('#g1Svg',el).innerHTML=`<text x="${x0-8}" y="${55+h/2}" text-anchor="end" font-size="15" font-family="JetBrains Mono" fill="${COL.cocoa}">${k}</text><text x="${x0+wx/2}" y="40" text-anchor="middle" font-size="15" font-family="JetBrains Mono" fill="${COL.cocoa}">x</text><text x="${x0+wx+wc/2}" y="40" text-anchor="middle" font-size="15" font-family="JetBrains Mono" fill="${COL.cocoa}">${ns(c)}</text><rect x="${x0}" y="50" width="${wx}" height="${h}" rx="8" fill="${COL.blush}" stroke="${COL.snow}" stroke-width="3"/><rect x="${x0+wx}" y="50" width="${wc}" height="${h}" rx="8" fill="${c<0?COL.rose:COL.sage}" stroke="${COL.snow}" stroke-width="3"/><text x="${x0+wx/2}" y="${55+h/2}" text-anchor="middle" font-size="17" font-weight="700" font-family="JetBrains Mono" fill="${COL.cocoa}">${k===1?'':k}x</text><text x="${x0+wx+wc/2}" y="${55+h/2}" text-anchor="middle" font-size="15" font-weight="700" font-family="JetBrains Mono" fill="#fff">${ns(k*c)}</text>`;
   $('#g1Out',el).innerHTML=`${k}(x ${c<0?MI:'+'} ${Math.abs(c)}) = ${poly([[k,'x'],[k*c,'']])}<small>${k} × x = ${k===1?'':k}x and ${k} × ${nb(c)} = ${ns(k*c)}</small>`;};K.oninput=Cc.oninput=f;f();},
 grid2(el){const mode=el.dataset.mode||'';const A=$('#g2A',el),B=$('#g2B',el);
   const f=()=>{let a=+A.value,b=mode==='sq'?a:mode==='dots'?-a:+B.value;
    const X=140,ua=Math.max(38,Math.abs(a)*11),ub=Math.max(38,Math.abs(b)*11),x0=60,y0=40;
    const cell=(x,y,w,h,lab,neg,base)=>`<rect class="fadein" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${base?COL.blush:neg?COL.rose:COL.sage}" stroke="${COL.snow}" stroke-width="3"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" font-size="${Math.max(11,Math.min(16,w/3.4))}" font-weight="700" font-family="JetBrains Mono" fill="${base?COL.cocoa:'#fff'}">${lab}</text>`;
    const T=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="15" font-family="JetBrains Mono" fill="${COL.cocoa}">${t}</text>`;
    let h=T(x0+X/2,y0-12,'x')+T(x0+X+ub/2,y0-12,ns(b))+T(x0-22,y0+X/2+5,'x')+T(x0-22,y0+X+ua/2+5,ns(a));
    h+=cell(x0,y0,X,X,'x²',false,true)+cell(x0+X,y0,ub,X,poly([[b,'x']]),b<0)+cell(x0,y0+X,X,ua,poly([[a,'x']]),a<0)+cell(x0+X,y0+X,ub,ua,ns(a*b),a*b<0);
    $('#g2Svg',el).innerHTML=h;
    const br=(c)=>`(x ${c<0?MI:'+'} ${Math.abs(c)})`;
    $('#g2Out',el).innerHTML=`${mode==='sq'?br(a)+'<sup>2</sup>':br(a)+br(b)} = ${poly([[1,'x²'],[a+b,'x'],[a*b,'']])}<small>x² ${term(b,'x')} ${term(a,'x')} ${term(a*b,'')} &nbsp;→&nbsp; collect ${poly([[b,'x']])} and ${poly([[a,'x']])} to get ${a+b===0?'0, so the x terms disappear':poly([[a+b,'x']])}</small>`;};
   A.oninput=f;if(B)B.oninput=f;f();},
 foil(el){const D=[['y',8,-4],['x',5,-3],['x',-7,-2]];let k=0,step=0;
   const f=()=>{const [v,a,b]=D[k];const parts=[[v,v,`${v}²`],[v,ns(b),poly([[b,v]])],[ns(a),v,poly([[a,v]])],[ns(a),ns(b),ns(a*b)]];
    const pos={v1:62,a1:112,v2:180,b2:232};const P_=[[pos.v1,pos.v2],[pos.v1,pos.b2],[pos.a1,pos.v2],[pos.a1,pos.b2]];
    let h=`<text x="40" y="90" font-size="24" font-family="JetBrains Mono" fill="${COL.cocoa}">(</text><text x="${pos.v1}" y="90" text-anchor="middle" font-size="24" font-family="JetBrains Mono" fill="${COL.cocoa}">${v}</text><text x="${(pos.v1+pos.a1)/2}" y="90" text-anchor="middle" font-size="22" font-family="JetBrains Mono" fill="${COL.cocoa}">${a<0?MI:'+'}</text><text x="${pos.a1}" y="90" text-anchor="middle" font-size="24" font-family="JetBrains Mono" fill="${COL.cocoa}">${Math.abs(a)}</text><text x="132" y="90" font-size="24" font-family="JetBrains Mono" fill="${COL.cocoa}">)(</text><text x="${pos.v2}" y="90" text-anchor="middle" font-size="24" font-family="JetBrains Mono" fill="${COL.cocoa}">${v}</text><text x="${(pos.v2+pos.b2)/2}" y="90" text-anchor="middle" font-size="22" font-family="JetBrains Mono" fill="${COL.cocoa}">${b<0?MI:'+'}</text><text x="${pos.b2}" y="90" text-anchor="middle" font-size="24" font-family="JetBrains Mono" fill="${COL.cocoa}">${Math.abs(b)}</text><text x="250" y="90" font-size="24" font-family="JetBrains Mono" fill="${COL.cocoa}">)</text>`;
    const cols=[COL.rose,COL.sage,COL.taupe,'#3A2522'];
    for(let i=0;i<step;i++){const [p,q]=P_[i];const hgt=i%2?18:38;h+=`<path class="fadein" d="M${p} 66 C ${p} ${66-hgt}, ${q} ${66-hgt}, ${q} 66" fill="none" stroke="${cols[i]}" stroke-width="2.6"/>`;}
    $('#flSvg',el).innerHTML=h;
    $('#flBox',el).innerHTML=parts.slice(0,step).map((p,i)=>`<div class="fadein m" style="color:${cols[i]};font-weight:700">${i+1}. ${p[0]} × ${p[1]} = ${p[2]}</div>`).join('')+(step===4?`<div class="fadein readout">= ${poly([[1,v+'²'],[b,v],[a,v],[a*b,'']])}<br>= ${poly([[1,v+'²'],[a+b,v],[a*b,'']])}<small>Collect the two ${v} terms.</small></div>`:'');
    $('#flNext',el).textContent=step<4?'Next arrow':'Start again';$$('[data-fl]',el).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.fl===k));};
   $('#flNext',el).onclick=()=>{step=step<4?step+1:0;f();};el.addEventListener('click',e=>{const b=e.target.closest('[data-fl]');if(b){k=+b.dataset.fl;step=0;f();}});f();},
 fracbar(el){const D=[[1,2,1,4],[3,4,2,3],[1,3,1,6]];const g=(a,b)=>b?g(b,a%b):a;
   const f=i=>{const [a,b,c,d]=D[i];const L=b*d/g(b,d),A=a*L/b,Cn=c*L/d,sum=A+Cn,gg=g(sum,L);
    const bar=(fill,col,lab)=>`<div style="display:grid;gap:3px"><span class="tiny">${lab}</span><div style="display:grid;grid-template-columns:repeat(${L},1fr);gap:3px">${Array.from({length:L},(_,j)=>`<span class="fadein" style="height:30px;border-radius:7px;background:${j<fill?col:'transparent'};box-shadow:${j<fill?'none':'var(--press)'};animation-delay:${j*.03}s"></span>`).join('')}</div></div>`;
    $('#fbBox',el).innerHTML=bar(A,COL.rose,`${F(a,b)} = ${F(A,L)}`)+bar(Cn,COL.sage,`${F(c,d)} = ${F(Cn,L)}`)+bar(sum,'#3A2522',`together: ${F(sum,L)}`);
    $('#fbOut',el).innerHTML=`${F(a,b)} + ${F(c,d)} = ${F(A,L)} + ${F(Cn,L)} = ${F(sum,L)}${gg>1?` = ${F(sum/gg,L/gg)}`:''}${sum/gg>L/gg?` = ${MX(Math.floor(sum/L),sum%L,L)}`:''}<small>Both bars are cut into ${L} equal pieces.</small>`;$$('[data-fb]',el).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.fb===i));};
   el.addEventListener('click',e=>{const b=e.target.closest('[data-fb]');if(b)f(+b.dataset.fb);});f(0);},
 xfrac(el){const Dd=$('#xfD',el),Pp=$('#xfP',el),Qq=$('#xfQ',el);const g=(a,b)=>b?g(b,a%b):a;
   const f=()=>{const d=+Dd.value;Pp.max=d;Qq.max=d;const p=Math.min(+Pp.value,d),q=Math.min(+Qq.value,d),s=p+q,gg=g(s,d);
    const bar=(n,col,lab)=>`<div style="display:grid;gap:3px"><span class="tiny">${lab}</span><div style="display:grid;grid-template-columns:repeat(${d},1fr);gap:3px">${Array.from({length:d},(_,j)=>`<span style="height:28px;border-radius:7px;display:grid;place-items:center;font-size:11px;font-family:var(--mono);color:#fff;background:${j<n?col:'transparent'};box-shadow:${j<n?'none':'var(--press)'}">${j<n?F('x',d):''}</span>`).join('')}</div></div>`;
    $('#xfBox',el).innerHTML=bar(p,COL.rose,F((p===1?'':p)+'x',d))+bar(q,COL.sage,F((q===1?'':q)+'x',d));
    const top=s===1?'x':s+'x';const simp=gg>1?(s/gg===d/gg?` = ${s/gg===1?'x':s/gg+'x'}`:` = ${F((s/gg===1?'':s/gg)+'x',d/gg)}`):'';
    $('#xfOut',el).innerHTML=`${F((p===1?'':p)+'x',d)} + ${F((q===1?'':q)+'x',d)} = ${F(top,d)}${d/gg===1?` = ${s/gg===1?'x':s/gg+'x'}`:simp}<small>The bottoms match, so add the tops: ${p} + ${q} = ${s} pieces.</small>`;};Dd.oninput=Pp.oninput=Qq.oninput=f;f();},
 afrac(el){const D=[[[`${F('a',2)} + ${F('a',5)}`,''],[`${F('5a',10)} + ${F('2a',10)}`,'10 works for both: × 5 on the first, × 2 on the second'],[F('5a + 2a',10),'The bottoms match, so add the tops'],[F('7a',10),'Done']],[[`${F('b',4)} + ${F('b',3)}`,''],[`${F('3b',12)} + ${F('4b',12)}`,'12 works for both'],[F('3b + 4b',12),'Add the tops'],[F('7b',12),'Done']],[[`${F('y',2)} + ${F('y',4)}`,''],[`${F('2y',4)} + ${F('y',4)}`,'4 works: change only the first fraction'],[F('3y',4),'Add the tops']],[[`${F('5d',6)} − ${F('3d',5)}`,''],[`${F('25d',30)} − ${F('18d',30)}`,'30 works for both'],[F('25d − 18d',30),'Subtract the tops'],[F('7d',30),'Done']]];
   const P_=stepPlayer(el,'#afBox',D[0],'#afNext');el.addEventListener('click',e=>{const b=e.target.closest('[data-af]');if(!b)return;$$('[data-af]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));P_.set(D[+b.dataset.af]);});},
 cancel(el){const D=[[`${F('6x + 2',2)}`,x=>(6*x+2)/2,'3x + 1',x=>3*x+1,'6x + 1',x=>6*x+1,'Arun cancelled only the 2s'],[`${F('5x + 10',5)}`,x=>(5*x+10)/5,'x + 2',x=>x+2,'x + 10',x=>x+10,'Cancelling only the 5s']];let k=0;const s=$('#cnX',el);
   const f=()=>{const x=+s.value,d=D[k],v0=d[1](x),v1=d[3](x),v2=d[5](x);const card=(t,eq,v,ok,note)=>`<div class="plain" style="text-align:center;${ok===false?`background:var(--bad-soft)`:ok?`background:var(--good-soft)`:''}"><span class="kicker">${t}</span><span class="m" style="font-size:19px">${eq}</span><b class="m" style="font-size:22px">= ${ns(r2(v))}</b>${note?`<span class="tiny">${note}</span>`:''}</div>`;
    $('#cnBox',el).innerHTML=card('The question',d[0],v0)+card('Factorise, then cancel',d[2],v1,v1===v0,v1===v0?'Matches ✓':'')+card('The shortcut',d[4],v2,v2===v0,v2===v0?'Matches for this x only':d[6]+' ✗');
    $$('[data-cn]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cn===k));};s.oninput=f;el.addEventListener('click',e=>{const b=e.target.closest('[data-cn]');if(b){k=+b.dataset.cn;f();}});f();},
 formula(el){const M=$('#fmM',el),A=$('#fmA',el);const f=()=>{const m=+M.value,a=+A.value;$('#fmOut',el).innerHTML=`F = ${m} × ${nb(a)} = ${ns(r2(m*a))}<small>m = ${m}, a = ${ns(a)}. Change m or a and F changes, because F depends on them.</small>`;};M.oninput=A.oninput=f;f();},
 pay(el){const W=$('#pyW',el),H=$('#pyH',el),R=$('#pyR',el);const f=()=>{const w=+W.value,h=+H.value,r=+R.value;$('#pyOut',el).innerHTML=`P = ${w} + ${h} × ${r.toFixed(2)} = ${w} + ${(h*r).toFixed(2)} = $${(w+h*r).toFixed(2)}<small>Multiply H × R first, then add the fixed wage.</small>`;};W.oninput=H.oninput=R.oninput=f;f();},
 rearr(el){const D=[[['v = u + at','Goal: get t on its own'],['u + at = v','Swap sides so the t side is on the left'],['at = v − u','Subtract u from both sides'],[`t = ${F('v − u','a')}`,'Divide both sides by a']],[['v = u + at','Goal: get u on its own'],['u + at = v','Swap sides'],['u = v − at','Subtract at from both sides']],[['F = ma','Goal: get m on its own'],[`${F('F','a')} = m`,'m is multiplied by a, so divide both sides by a'],[`m = ${F('F','a')}`,'Write the subject on the left']],[['T = 3x − 4','Goal: get x on its own'],['T + 4 = 3x','Add 4 to both sides'],[`${F('T + 4',3)} = x`,'Divide both sides by 3'],[`x = ${F('T + 4',3)}`,'Write the subject on the left']],[['A = a² + bc','Goal: get a on its own'],['A − bc = a²','Subtract bc from both sides'],[`${SQ('A − bc')} = a`,'Square root both sides to undo the square'],[`a = ${SQ('A − bc')}`,'Write the subject on the left']]];
   const P_=stepPlayer(el,'#raBox',D[0],'#raNext');el.addEventListener('click',e=>{const b=e.target.closest('[data-ra]');if(!b)return;$$('[data-ra]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));P_.set(D[+b.dataset.ra]);});},
 ages(el){const s=$('#agX',el);const f=()=>{const x=+s.value,P_=[['Amy','x',x,COL.rose],['Ben','x + 2',x+2,COL.sage],['Alice','x − 6',x-6,COL.taupe]];
   $('#agSvg',el).innerHTML=P_.map((p,i)=>`<text x="10" y="${40+i*45}" font-size="14" font-family="Atkinson Hyperlegible" fill="${COL.cocoa}">${p[0]}</text><rect x="70" y="${22+i*45}" width="${p[2]*5.2}" height="26" rx="8" fill="${p[3]}" style="transition:width .3s"/><text x="${78+p[2]*5.2}" y="${40+i*45}" font-size="13" font-weight="700" font-family="JetBrains Mono" fill="${COL.cocoa}">${p[1]} = ${p[2]}</text>`).join('');
   $('#agOut',el).innerHTML=`T = ${x} + ${x+2} + ${x-6} = ${3*x-4}<small>Using the formula: T = 3x − 4 = 3 × ${x} − 4 = ${3*x-4} ✓</small>`;};s.oninput=f;f();},
 circle(el){const s=$('#ciR',el);const f=()=>{const r=+s.value,A=Math.PI*r*r,R=r*7;$('#ciSvg',el).innerHTML=`<circle class="fadein" cx="160" cy="90" r="${R}" fill="${COL.blush}" stroke="${COL.rose}" stroke-width="2.5"/><line x1="160" y1="90" x2="${160+R}" y2="90" stroke="#3A2522" stroke-width="2.5"/><circle cx="160" cy="90" r="3.5" fill="#3A2522"/><text x="${160+R/2}" y="82" text-anchor="middle" font-size="14" font-family="JetBrains Mono" fill="#3A2522">r</text>`;
   $('#ciOut',el).innerHTML=`A = π × ${r}² ≈ ${A.toFixed(1)} cm²<small>Backwards: r = √(${A.toFixed(1)} ÷ π) ≈ ${Math.sqrt(+A.toFixed(1)/Math.PI).toFixed(2)} cm</small>`;};s.oninput=f;f();}
});

/* =================== CHAPTERS 3 & 4 VISUALS =================== */
// exact decimal shift: multiply the number in string s by 10^k without floating point errors
function shiftDec(s,k){s=String(s);const neg=s[0]==='-';if(neg)s=s.slice(1);let [i,f='']=s.split('.');let d=i+f,pos=i.length+k;
 if(pos<0){d='0'.repeat(-pos)+d;pos=0;}if(pos>d.length)d+='0'.repeat(pos-d.length);
 const ip=d.slice(0,pos).replace(/^0+/,'')||'0',fp=d.slice(pos).replace(/0+$/,'');return (neg?'-':'')+ip+(fp?'.'+fp:'');}
// book style: spaces in groups of three when a part has more than four digits
function fmtN(s){s=String(s);const neg=s[0]==='-';if(neg)s=s.slice(1);let [i,f]=s.split('.');
 if(i.length>4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');if(f&&f.length>4)f=f.replace(/(\d{3})(?=\d)/g,'$1 ');return (neg?MI:'')+i+(f!==undefined?'.'+f:'');}
const P10=n=>`10<sup>${n<0?MI+(-n):n}</sup>`;
const TENS=['1','10','100','1000','10 000'];
// place-value table with up to two rows
function pvTable(rows){const cols=[4,3,2,1,0,-1,-2,-3,-4,-5];
 const cells=s=>{const [i,f='']=String(s).split('.');return cols.map(c=>{let d='';if(c>=0){const k=i.length-1-c;d=k>=0?i[k]:'';if(d==='0'&&i==='0'&&c===0)d='0';}else{d=f[-c-1]||'';}return d;});};
 return `<div class="scrollx"><table class="dt pv" style="margin:0 auto;text-align:center"><tr><th></th>${cols.map(c=>`<th style="${c===0?'border-right:3px solid '+COL.espresso:''}">${P10(c)}</th>`).join('')}</tr>${rows.map(([lab,s,hl])=>`<tr><th class="tiny" style="white-space:nowrap">${lab}</th>${cells(s).map((d,j)=>`<td class="m${hl?' fadein':''}" style="min-width:26px;font-size:17px;${cols[j]===0?'border-right:3px solid '+COL.espresso+';':''}${hl&&d?'color:'+COL.espresso+';font-weight:800':''}">${d}</td>`).join('')}</tr>`).join('')}</table></div>`;}
// simple step list player driven by a button, with a hook to redraw something else on each step
function linePlayer(el,boxSel,btnSel,lines,onStep){const box=$(boxSel,el),btn=$(btnSel,el);let k=0;
 const f=()=>{box.innerHTML=lines.slice(0,k+1).map((l,i)=>`<div class="${i===k?'fadein':''}" style="display:grid;gap:2px;padding:8px 12px;border-radius:12px;${i===k?'box-shadow:var(--press)':''}"><span class="m" style="white-space:normal;font-size:17px">${l[0]}</span>${l[1]?`<span class="tiny">${l[1]}</span>`:''}</div>`).join('');btn.textContent=k<lines.length-1?'Next step':'Start again';if(onStep)onStep(lines[k],k);};
 btn.onclick=()=>{k=k<lines.length-1?k+1:0;f();};f();return {set:L=>{lines=L;k=0;f();}};}
function pickWire(el,name,cb){el.addEventListener('click',e=>{const b=e.target.closest(`[data-${name}]`);if(!b||!el.contains(b))return;$$(`[data-${name}]`,el).forEach(x=>x.setAttribute('aria-pressed',x===b));cb(+b.dataset[name]);});}
const playerUI=(id)=>`<div id="${id}Box" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="${id}Next">Next step</button></div>`;
// number line in SVG: from lo to hi, returns {svg, X}
function nline(lo,hi,step,W=340){const X=v=>20+(v-lo)/(hi-lo)*(W-40);let h=`<line x1="14" y1="60" x2="${W-14}" y2="60" stroke="${COL.mist}" stroke-width="3" stroke-linecap="round"/>`;
 for(let v=lo;v<=hi+1e-9;v+=step){const lab=Math.round(v*100)/100;h+=`<line x1="${X(v)}" y1="54" x2="${X(v)}" y2="66" stroke="${COL.taupe}" stroke-width="1.5"/><text x="${X(v)}" y="86" text-anchor="middle" font-size="11" fill="${COL.cocoa}" font-family="JetBrains Mono">${ns(lab)}</text>`;}return {h,X};}
const dot=(x,open,c)=>`<circle cx="${x}" cy="60" r="7" fill="${open?COL.snow:c}" stroke="${c}" stroke-width="3"/>`;

Object.assign(VIS,{
 /* ---- 3.1 powers of 10 ---- */
 pow10:()=>W_('pow10',pickRow('pn',['3.2','85','0.45','6.8'])+`<div class="row" style="justify-content:center">${pickRow('po',['× multiply','÷ divide'])}</div><div class="readout" id="pwOut"></div><div id="pwTab"></div><div class="readout" id="pwTag" style="font-size:16px"></div>${sl('pwP',-4,4,2,'Power of 10')}`,'Slide the power. Watch the digits move past the decimal point (the thick line).'),
 pow10div:()=>VIS.pow10().replace('data-w="pow10"','data-w="pow10" data-op="1" data-p="-2"'),
 tenth:()=>VIS.pow10().replace('data-w="pow10"','data-w="pow10" data-p="-1"'),
 tenthdiv:()=>VIS.pow10().replace('data-w="pow10"','data-w="pow10" data-op="1" data-p="-1"'),
 ladder10:()=>W_('ladder10',`<div id="ldBox" style="display:grid;gap:6px;max-width:420px;margin:0 auto;width:100%"></div><div class="readout" id="ldOut"></div>`,'Tap a rung. Each step down the ladder is ten times smaller.'),
 bigsmall:()=>W_('bigsmall',`<div class="bigm" id="bsQ"></div><div class="row" style="justify-content:center"><button class="btn" data-bs="0">Bigger</button><button class="btn" data-bs="1">The same</button><button class="btn" data-bs="2">Smaller</button></div><div class="readout" id="bsOut"></div><div class="tiny" style="text-align:center" id="bsScore"></div>`,'Is the answer bigger, the same or smaller than the starting number?'),
 spider:()=>W_('spider',pickRow('sp',['Answer 8','Answer 0.32'])+`<div id="spBox" style="display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))"></div><div class="row" style="justify-content:center"><button class="btn primary" id="spChk">Check</button></div><div class="readout" id="spOut"></div>`,'Exercise 3.1, Question 13. Choose the power that makes each calculation equal the answer.'),
 /* ---- 3.2 decimals ---- */
 dpcount:()=>W_('dpcount',pickRow('dc',['0.08 × 0.2','0.4 × 0.007','0.3 × 0.05','12.3 × 5.7'])+playerUI('dc'),'Count the decimal places in the question. The answer has the same number.'),
 eqdiv:()=>W_('eqdiv',pickRow('ed',['0.81 ÷ 0.09','6.4 ÷ 0.004','4 ÷ 0.2','0.09 ÷ 0.003'])+playerUI('ed'),'Multiply both numbers by 10 until you divide by a whole number.'),
 scaler:()=>W_('scaler',`<svg viewBox="0 0 340 170" id="scSvg" role="img" aria-label="Bars comparing 8 with the answer"></svg><div class="readout" id="scOut"></div>${sl('scM',0.1,2,0.5,'Multiply or divide 8 by',0.1)}`,'Below 1: multiplying shrinks, dividing grows. Above 1: the opposite.'),
 fraccalc:()=>W_('fraccalc',playerUI('fc'),'Exercise 3.2, Question 9: Hassan\'s homework, done correctly.'),
 estimate:()=>W_('estimate',pickRow('es',['4.35 × 27.5','11.78 ÷ 0.19','0.23 × 37.8'])+playerUI('es'),'Round each number to one significant figure first.'),
 /* ---- 3.3 percentages ---- */
 mult:()=>W_('mult',pickRow('mb',['$300','$200','$60'])+`<svg viewBox="0 0 340 120" id="mlSvg" role="img" aria-label="Bar showing the percentage change"></svg><div class="readout" id="mlOut"></div>${sl('mlP',-50,50,15,'Percentage change (%)')}`,'100% is the whole amount. The multiplier is the new percentage divided by 100.'),
 compound:()=>W_('compound',pickRow('cb',['$200','$800','$60','$50'])+`<svg viewBox="0 0 340 170" id="cpSvg" role="img" aria-label="Bars showing two percentage changes in a row"></svg><div class="readout" id="cpOut"></div><div class="row" style="justify-content:center">${sl('cpA',-30,50,10,'First change (%)')}${sl('cpB',-30,50,15,'Second change (%)')}</div>`,'The second change is a percentage of the new amount, not the start.'),
 compound2:()=>VIS.compound().replace('data-w="compound"','data-w="compound" data-pre="800,10,-10"'),
 combine:()=>VIS.compound().replace('data-w="compound"','data-w="compound" data-pre="50,20,10"'),
 growth:()=>W_('growth',pickRow('gr',['$5000 at 4%','10 000 people at −10%','$20 000 at 8%'])+`<svg viewBox="0 0 340 190" id="grSvg" role="img" aria-label="Bars for each year"></svg><div class="readout" id="grOut"></div>${sl('grN',1,20,5,'Number of years, n')}`,'Each bar is the one before it times the multiplier.'),
 /* ---- 3.4 bounds ---- */
 roundline:()=>W_('roundline',`<svg viewBox="0 0 340 110" id="rlSvg" role="img" aria-label="Number line from 20 to 40"></svg><div class="readout" id="rlOut"></div>${sl('rlN',20,40,34,'Number')}`,'Pink numbers round down. Green numbers round up to the next ten.'),
 bounds:()=>W_('bounds',pickRow('ba',['nearest 1','nearest 10','nearest 100','nearest 1000'])+`<div class="row" style="justify-content:center">${pickRow('bk',['whole numbers','any number'])}</div><svg viewBox="0 0 340 110" id="bdSvg" role="img" aria-label="Number line showing the bounds"></svg><div class="readout" id="bdOut"></div><div class="row" style="justify-content:center"><span class="tiny">Rounded number</span><input class="field" id="bdV" type="number" value="90" style="width:110px"></div>`,'Half a step below is included. Half a step above is not.').replace('data-w="bounds"','data-w="bounds" data-a="1"'),
 bounds2:()=>VIS.bounds().replace('data-a="1"','data-a="0" data-k="1"').replace('value="90"','value="8"'),
 /* ---- 4.x equations ---- */
 balance:()=>W_('balance',pickRow('bl',['3x + 7 = 22','2x − 8 = 10','y ÷ 5 + 3 = 8','2y + 2 = y + 27'])+`<svg viewBox="0 0 340 150" id="blSvg" role="img" aria-label="Balance scale"></svg>`+playerUI('bl'),'Both pans always weigh the same. Do the same to both and it stays level.'),
 solver:()=>VIS.balance().replace('data-w="balance"','data-w="balance" data-set="1"').replace(pickRow('bl',['3x + 7 = 22','2x − 8 = 10','y ÷ 5 + 3 = 8','2y + 2 = y + 27']),pickRow('bl',['5(3 − 2x) = 9','2(x + 12) = 4x − 6','10(x − 4) = 5x + 25','2(x + 8) = 3(6 − x)'])),
 solver2:()=>VIS.solver().replace('data-set="1"','data-set="1" data-start="1"'),
 balance2:()=>VIS.balance().replace('data-w="balance"','data-w="balance" data-start="3"'),
 fracsolve:()=>VIS.balance().replace('data-w="balance"','data-w="balance" data-set="2"').replace(pickRow('bl',['3x + 7 = 22','2x − 8 = 10','y ÷ 5 + 3 = 8','2y + 2 = y + 27']),pickRow('bl',['42 ÷ c = 7','12 ÷ d = 15','21 ÷ (e + 2) = 7','9 ÷ (x − 12) = 4'])),
 triangle4:()=>W_('triangle4',`<svg viewBox="0 0 340 200" id="trSvg" role="img" aria-label="Triangle with algebraic side lengths"></svg><div class="readout" id="trOut"></div>${sl('trX',1,6,1,'Value of x')}`,'Exercise 4.1, Question 10. Find the x that makes the perimeter 48.'),
 intersect:()=>W_('intersect',pickRow('it',['y = 3x + 1, y = x + 9','y = 3x, y = x + 4','y = 5x − 3, y = 2x + 15','3x + y = 8, 4x + 2y = 12'])+`<svg viewBox="0 0 340 250" id="itSvg" role="img" aria-label="Two straight-line graphs"></svg><div class="readout" id="itOut"></div>${sl('itX',0,8,1,'Try x =')}`,'Slide x. When both lines give the same y, you have found the solution.'),
 substep:()=>W_('substep',pickRow('ss',['y = 5x − 3, y = 2x + 15','y = 3x, y = x + 4','y = 3x + 1, 5x = y + 3','y = 3(x + 5), 2x + y = 0'])+playerUI('ss'),'Substitution: replace y with what it equals.'),
 elim:()=>W_('elim',pickRow('el',['x + y = 37, x − y = 13','2x + y = 50, x − y = 4','x + 4y = 41, x + 2y = 23','3x + 2y = 38, 3x − y = 26'])+`<div id="elEq" class="scrollx"></div>`+playerUI('el'),'Same signs: subtract. Different signs: add.'),
 /* ---- 4.3 inequalities ---- */
 ineqline:()=>W_('ineqline',pickRow('iq',['One end','Two ends'])+`<div class="row" style="justify-content:center" id="iqSigns"></div><svg viewBox="0 0 340 110" id="iqSvg" role="img" aria-label="Number line showing an inequality"></svg><div class="readout" id="iqOut"></div><div class="row" style="justify-content:center">${sl('iqA',-20,20,2,'Number')}<span id="iqBw" hidden>${sl('iqB',-20,20,5,'Second number')}</span></div>`,'Open circle: not included. Closed circle: included.'),
  ineqline5:()=>VIS.ineqline().replace('data-w="ineqline"','data-w="ineqline" data-pre="0,1,2"'),
 ineqline2:()=>VIS.ineqline().replace('data-w="ineqline"','data-w="ineqline" data-pre="1,1,-2,0,2"'),
 ineqline3:()=>VIS.ineqline().replace('data-w="ineqline"','data-w="ineqline" data-pre="0,3,15"'),
 ineqline4:()=>VIS.ineqline().replace('data-w="ineqline"','data-w="ineqline" data-pre="1,0,4,1,7"'),
 ineqsolve:()=>W_('ineqsolve',pickRow('is',['4x + 5 < 17','2x + 3 < 10','3(x + 2) ⩽ 2x − 5'])+playerUI('is')+`<div class="readout" id="isOut" style="font-size:16px"></div>${sl('isX',-14,6,2,'Test a value of x')}`,'Testing values is a great way to check your answer.'),
 flip:()=>W_('flip',`<svg viewBox="0 0 340 110" id="fpSvg" role="img" aria-label="Two numbers on a number line"></svg><div class="readout" id="fpOut"></div>${sl('fpM',-3,3,1,'Multiply both sides by')}`,'Start with 2 < 5. Multiply by a negative and the order swaps.')
});

Object.assign(INIT,{
 pow10(el){let num=['3.2','85','0.45','6.8'],ni=0,op=+(el.dataset.op||0);const P=$('#pwP',el);if(el.dataset.p)P.value=el.dataset.p;
   if(op)$$('[data-po]',el).forEach((b,i)=>b.setAttribute('aria-pressed',i===op));
   const f=()=>{const p=+P.value,s=num[ni];const k=op?-p:p;const r=shiftDec(s,k);
    let how;if(p===0)how=`${P10(0)} = 1`;else if(p>0)how=`${op?'÷':'×'} ${TENS[p]}`;else how=op?`÷ ${F(1,TENS[-p])} = × ${TENS[-p]}`:`× ${F(1,TENS[-p])} = ÷ ${TENS[-p]}`;
    $('#pwOut',el).innerHTML=`${fmtN(s)} ${op?'÷':'×'} ${P10(p)} = ${fmtN(r)}<small>${how}</small>`;
    $('#pwTab',el).innerHTML=pvTable([['start',s],['answer',r,1]]);
    const big=k>0?'bigger':k<0?'smaller':'the same';$('#pwTag',el).innerHTML=`<span style="color:${k>0?COL.sage:k<0?COL.rose:COL.cocoa}">The answer is ${big}${k?`: the digits move ${Math.abs(k)} place${Math.abs(k)>1?'s':''} ${k>0?'left':'right'}`:''}.</span>`;};
   P.oninput=f;pickWire(el,'pn',i=>{ni=i;f();});pickWire(el,'po',i=>{op=i;f();});f();},
 ladder10(el){const R=[[3,'1000','1000'],[2,'100','100'],[1,'10','10'],[0,'1','1'],[-1,F(1,10),'0.1'],[-2,F(1,100),'0.01'],[-3,F(1,1000),'0.001']];
   const f=sel=>{$('#ldBox',el).innerHTML=R.map(([p,fr,d])=>`<button class="btn" data-ld="${p}" aria-pressed="${p===sel}" style="justify-content:space-between;width:100%;${p===0?'outline:2px dashed '+COL.mist+';':''}"><span class="m">${P10(p)}</span><span class="m">${fr}</span><span class="m">${d}</span></button>`).join('');
    const r=R.find(x=>x[0]===sel);$('#ldOut',el).innerHTML=`${P10(sel)} = ${r[1]} = ${r[2]}<small>${sel>0?`${sel} zero${sel>1?'s':''} after the 1`:sel===0?'Any number to the power 0 is 1':`the 1 is in place ${-sel} after the decimal point`}</small>`;};
   el.addEventListener('click',e=>{const b=e.target.closest('[data-ld]');if(b)f(+b.dataset.ld);});f(-2);},
 bigsmall(el){const nums=['3.2','0.45','47','8.5','0.07','12','600'];let cur,sc=0,tot=0;
   const nq=()=>{const s=nums[Math.floor(Math.random()*nums.length)],op=Math.random()<.5?0:1,p=Math.floor(Math.random()*9)-4;cur={s,op,p,k:op?-p:p};$('#bsQ',el).innerHTML=`${fmtN(s)} ${op?'÷':'×'} ${P10(p)}`;};
   el.addEventListener('click',e=>{const b=e.target.closest('[data-bs]');if(!b||!cur)return;const want=cur.k>0?0:cur.k<0?2:1;const ok=+b.dataset.bs===want;tot++;if(ok)sc++;
    $('#bsOut',el).innerHTML=`<span style="color:${ok?COL.sage:COL.rose}">${ok?'Yes!':'Not quite.'}</span> ${fmtN(cur.s)} ${cur.op?'÷':'×'} ${P10(cur.p)} = ${fmtN(shiftDec(cur.s,cur.k))}`;$('#bsScore',el).textContent=`Score: ${sc} out of ${tot}`;nq();});nq();},
 spider(el){const D=[['8',[['0.8','×',1],['8','÷',0],['80','×',-1],['0.08','÷',-2],['0.008','×',3],['800','÷',2]]],['0.32',[['32','÷',2],['0.32','×',0],['3.2','÷',1],['320','÷',3],['32','×',-2],['3.2','×',-1]]]];let di=0;
   const f=()=>{$('#spBox',el).innerHTML=D[di][1].map(([n,o],i)=>`<label class="plain" style="justify-items:center"><span class="m" style="font-size:18px">${n} ${o} 10<select class="field" data-sx="${i}" aria-label="power" style="width:62px;padding:3px 4px;font-size:14px;vertical-align:super;margin-left:2px">${[3,2,1,0,-1,-2,-3].map(v=>`<option value="${v}">${ns(v)}</option>`).join('')}</select></span><span class="tiny" data-sr="${i}"></span></label>`).join('');$$('[data-sx]',el).forEach(s=>s.value='0');$('#spOut',el).innerHTML=`Target: ${D[di][0]}`;};
   $('#spChk',el).onclick=()=>{let ok=0;D[di][1].forEach(([n,o,p],i)=>{const v=+$(`[data-sx="${i}"]`,el).value;const got=shiftDec(n,o==='×'?v:-v);const good=got===D[di][0];if(good)ok++;$(`[data-sr="${i}"]`,el).innerHTML=`<span style="color:${good?COL.sage:COL.rose}">= ${fmtN(got)} ${good?'✓':'✗'}</span>`;});$('#spOut',el).innerHTML=ok===6?'All six correct!':`${ok} out of 6 correct. Try the others again.`;};
   pickWire(el,'sp',i=>{di=i;f();});f();},
 dpcount(el){const D=[[['0.08 × 0.2',''],['8 × 2 = 16','Ignore the decimal points first'],['0.08 has 2 decimal places, 0.2 has 1','2 + 1 = 3 decimal places altogether'],['0.08 × 0.2 = 0.016','Put back 3 decimal places in 16']],
   [['0.4 × 0.007',''],['4 × 7 = 28','Ignore the decimal points first'],['1 + 3 = 4 decimal places',''],['0.4 × 0.007 = 0.0028','Put back 4 decimal places in 28']],
   [['0.3 × 0.05',''],['3 × 5 = 15',''],['1 + 2 = 3 decimal places',''],['0.3 × 0.05 = 0.015','Exercise 3.2, Question 3: cards C, D, I and K all equal 0.015']],
   [['12.3 × 5.7',''],['123 × 57 = 7011','Exercise 3.2, Question 13a'],['1 + 1 = 2 decimal places',''],['12.3 × 5.7 = 70.11','Check: 12 × 6 = 72, which is close']]];
   const P_=linePlayer(el,'#dcBox','#dcNext',D[0]);pickWire(el,'dc',i=>P_.set(D[i]));},
 eqdiv(el){const D=[[['0.81 ÷ 0.09',''],['8.1 ÷ 0.9','× 10 both numbers'],['81 ÷ 9','× 10 again: now 9 is a whole number'],['= 9','The answer never changed']],
   [['6.4 ÷ 0.004',''],['64 ÷ 0.04','× 10 both'],['640 ÷ 0.4','× 10 both'],['6400 ÷ 4','× 10 both: now 4 is a whole number'],['= 1600','']],
   [['4 ÷ 0.2',''],['40 ÷ 2','× 10 both'],['= 20','Bigger than 4, because 0.2 is less than 1']],
   [['0.09 ÷ 0.003',''],['0.9 ÷ 0.03','× 10 both'],['9 ÷ 0.3','× 10 both'],['90 ÷ 3','× 10 both'],['= 30','Exercise 3.2, Question 6c: answer C']]];
   const P_=linePlayer(el,'#edBox','#edNext',D[0]);pickWire(el,'ed',i=>P_.set(D[i]));},
 scaler(el){const M=$('#scM',el);const f=()=>{const m=+M.value,a=r2(8*m),b=r2(8/m),mx=Math.max(8,a,b,1);const L=v=>20+v/mx*200;
   const bar=(y,v,lab,c)=>`<text x="10" y="${y+15}" font-size="12" fill="${COL.cocoa}" font-family="JetBrains Mono">${lab}</text><rect x="100" y="${y}" width="${Math.max(2,L(v)-20)}" height="22" rx="8" fill="${c}" class="fadein"/><text x="${100+Math.max(2,L(v)-20)+6}" y="${y+16}" font-size="13" font-weight="700" fill="${COL.espresso}" font-family="JetBrains Mono">${v}</text>`;
   $('#scSvg',el).innerHTML=bar(20,8,'start: 8',COL.mist)+bar(70,a,`8 × ${m}`,m<1?COL.rose:m>1?COL.sage:COL.taupe)+bar(120,b,`8 ÷ ${m}`,m<1?COL.sage:m>1?COL.rose:COL.taupe);
   $('#scOut',el).innerHTML=m===1?'× 1 and ÷ 1 change nothing':`${m<1?'Between 0 and 1':'More than 1'}<small>× ${m} makes it ${m<1?'smaller':'bigger'}, ÷ ${m} makes it ${m<1?'bigger':'smaller'}</small>`;};M.oninput=f;f();},
 fraccalc(el){linePlayer(el,'#fcBox','#fcNext',[[`${F('24 × 0.25','0.2 × 0.6')}`,'Work out the top and the bottom separately'],['Top: 24 × 0.25 = 6','0.25 is a quarter, and a quarter of 24 is 6'],['Bottom: 0.2 × 0.6 = 0.12','2 × 6 = 12, with 2 decimal places. Hassan wrote 1.2 here'],['6 ÷ 0.12 = 600 ÷ 12','× 100 both numbers'],['= 50','Hassan got 5 because of his mistake in the bottom']]);},
 estimate(el){const D=[[['4.35 × 27.5',''],['≈ 4 × 30','Round each to 1 significant figure'],['= 120','Estimate'],['Accurate: 119.625','Very close to 120, so it is sensible']],
   [['11.78 ÷ 0.19',''],['≈ 10 ÷ 0.2','Round each to 1 significant figure'],['= 100 ÷ 2 = 50','Estimate'],['Accurate: 62','The same size as 50, so it is sensible']],
   [['0.23 × 37.8',''],['≈ 0.2 × 40','Hugo\'s estimate'],['= 8',''],['Accurate: 8.694','378 × 23 = 8694, then 3 decimal places']]];
   const P_=linePlayer(el,'#esBox','#esNext',D[0]);pickWire(el,'es',i=>P_.set(D[i]));},
 mult(el){const B=[300,200,60];let bi=0;const P=$('#mlP',el);const f=()=>{const p=+P.value,b=B[bi],m=r2(1+p/100),nv=r2(b*m);const W=260,u=W/150;
   let h=`<rect x="20" y="30" width="${100*u}" height="34" rx="10" fill="${COL.blush}"/><text x="${20+50*u}" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="${COL.espresso}">100% = $${b}</text>`;
   if(p>0)h+=`<rect class="fadein" x="${20+100*u}" y="30" width="${p*u}" height="34" rx="10" fill="${COL.sage}"/><text x="${p<14?20+100*u+p*u+4:20+100*u+p*u/2}" y="52" text-anchor="${p<14?'start':'middle'}" font-size="12" font-weight="700" fill="${p<14?COL.espresso:'#fff'}">+${p}%</text>`;
   if(p<0)h+=`<rect class="fadein" x="${20+(100+p)*u}" y="30" width="${-p*u}" height="34" rx="10" fill="${COL.rose}" opacity=".8"/><line x1="${20+(100+p)*u}" y1="24" x2="${20+(100+p)*u}" y2="70" stroke="${COL.espresso}" stroke-width="2" stroke-dasharray="4 3"/><text x="${20+(100+p/2)*u}" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${MI}${-p}%</text>`;
   h+=`<text x="20" y="98" font-size="13" fill="${COL.cocoa}">New amount: ${100+p}% of the start</text>`;$('#mlSvg',el).innerHTML=h;
   $('#mlOut',el).innerHTML=`$${b} × ${m} = $${nv.toFixed(2).replace(/\.00$/,'')}<small>${p>=0?'Increase':'Decrease'} by ${Math.abs(p)}% → ${100+p}% → multiplier ${m}</small>`;};
   P.oninput=f;pickWire(el,'mb',i=>{bi=i;f();});f();},
 compound(el){const B=[200,800,60,50];let b=200;const A=$('#cpA',el),Bs=$('#cpB',el);
   if(el.dataset.pre){const [x,y,z]=el.dataset.pre.split(',').map(Number);b=x;A.value=y;Bs.value=z;$$('[data-cb]',el).forEach((t,i)=>t.setAttribute('aria-pressed',B[i]===x));}
   const f=()=>{const p=+A.value,q=+Bs.value,m1=r2(1+p/100),m2=r2(1+q/100),v1=r2(b*m1),v2=r2(v1*m2),mm=Math.round(m1*m2*10000)/10000,mx=Math.max(b,v1,v2);
    const bar=(x,v,lab,c)=>{const H=v/mx*100;return `<rect class="fadein" x="${x}" y="${130-H}" width="70" height="${H}" rx="10" fill="${c}"/><text x="${x+35}" y="${124-H}" text-anchor="middle" font-size="13" font-weight="700" fill="${COL.espresso}" font-family="JetBrains Mono">${v}</text><text x="${x+35}" y="150" text-anchor="middle" font-size="11" fill="${COL.cocoa}">${lab}</text>`;};
    $('#cpSvg',el).innerHTML=bar(30,b,'start',COL.mist)+bar(135,v1,`× ${m1}`,p>=0?COL.sage:COL.rose)+bar(240,v2,`× ${m2}`,q>=0?COL.sage:COL.rose)+`<line x1="20" y1="130" x2="320" y2="130" stroke="${COL.taupe}" stroke-width="2"/>`;
    $('#cpOut',el).innerHTML=`${b} × ${m1} × ${m2} = ${v2}<small>Combined multiplier: ${m1} × ${m2} = ${mm}${v2===b?' · back where it started':v2<b&&p+q===0?' · less than the start, even though the percentages look equal':''}</small>`;};
   A.oninput=f;Bs.oninput=f;pickWire(el,'cb',i=>{b=B[i];f();});f();},
 growth(el){const D=[[5000,1.04,'$'],[10000,0.9,''],[20000,1.08,'$']];let di=0;const N=$('#grN',el);
   const f=()=>{const [s,m,u]=D[di],n=+N.value;const vals=[];let v=s;for(let i=0;i<=n;i++){vals.push(v);v*=m;}const mx=Math.max(...vals);const bw=280/(n+1);
    $('#grSvg',el).innerHTML=vals.map((x,i)=>{const H=x/mx*130;return `<rect class="fadein" style="animation-delay:${i*0.02}s" x="${30+i*bw+1}" y="${155-H}" width="${Math.max(2,bw-3)}" height="${H}" rx="4" fill="${i===n?COL.espresso:m>1?COL.sage:COL.rose}" opacity="${i===n?1:.75}"/>`;}).join('')+`<line x1="28" y1="155" x2="314" y2="155" stroke="${COL.taupe}" stroke-width="2"/><text x="30" y="175" font-size="11" fill="${COL.cocoa}">year 0</text><text x="314" y="175" text-anchor="end" font-size="11" fill="${COL.cocoa}">year ${n}</text>`;
    const fin=vals[n];$('#grOut',el).innerHTML=`${u}${fmtN(String(s))} × ${m}<sup>${n}</sup> = ${u}${fmtN(fin.toFixed(2))}<small>${m>1?'Grows':'Shrinks'} by the same percentage every year</small>`;};
   N.oninput=f;pickWire(el,'gr',i=>{di=i;f();});f();},
 roundline(el){const N=$('#rlN',el);const f=()=>{const n=+N.value;const {h,X}=nline(20,40,2);let s=h;
   for(let v=20;v<=40;v++){const up=v%10>=5;s+=`<circle cx="${X(v)}" cy="40" r="${v===n?7:4}" fill="${v%10===0?COL.cocoa:up?COL.sage:COL.rose}" opacity="${v===n?1:.6}"/>`;}
   $('#rlSvg',el).innerHTML=s;const r=Math.round(n/10)*10;$('#rlOut',el).innerHTML=`${n} → ${r}<small>The units digit is ${n%10}: ${n%10>=5?'5 or more, so round up':'4 or less, so round down'}</small>`;};N.oninput=f;f();},
 bounds(el){const AC=[1,10,100,1000];let ai=+(el.dataset.a||0),whole=!el.dataset.k;const V=$('#bdV',el);
   $$('[data-ba]',el).forEach((b,i)=>b.setAttribute('aria-pressed',i===ai));$$('[data-bk]',el).forEach((b,i)=>b.setAttribute('aria-pressed',(i===1)===!whole));
   const f=()=>{const a=AC[ai];let v=Math.round((+V.value||0)/a)*a;const half=a/2,lo=v-half,hi=v+half;const span=a*2;const {h,X}=nline(v-span,v+span,a/2);
    let s=h+`<rect x="${X(lo)}" y="52" width="${X(whole&&a>1?hi-1:hi)-X(lo)}" height="16" rx="8" fill="${COL.sage}" opacity=".35"/>`+dot(X(lo),false,COL.espresso)+(whole&&a>1?dot(X(hi-1),false,COL.espresso):dot(X(hi),true,COL.espresso))+`<circle cx="${X(v)}" cy="30" r="5" fill="${COL.rose}"/><text x="${X(v)}" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="${COL.espresso}">${fmtN(String(v))}</text>`;
    $('#bdSvg',el).innerHTML=s;const fmt=x=>fmtN(String(r2(x)));
    $('#bdOut',el).innerHTML=whole&&a>1?`Whole numbers from ${fmt(lo)} to ${fmt(hi-1)}<small>Lower bound ${fmt(lo)}, upper bound ${fmt(hi-1)} (the largest whole number that still rounds to ${fmtN(String(v))})</small>`:`${fmt(lo)} ⩽ x &lt; ${fmt(hi)}<small>Half of ${fmtN(String(a))} is ${fmt(half)}. ${fmt(hi)} is not included: it rounds up.</small>`;if(+V.value!==v)V.value=v;};
   V.onchange=f;pickWire(el,'ba',i=>{ai=i;f();});pickWire(el,'bk',i=>{whole=i===0;f();});f();},
 balance(el){const S=[
   [[['3x + 7','22',''],['3x','15','Take 7 from both sides'],['x','5','Divide both sides by 3'],['x = 5','','Check: 3 × 5 + 7 = 22 ✓']],[['2x − 8','10',''],['2x','18','Add 8 to both sides'],['x','9','Divide both sides by 2'],['x = 9','','Check: 2 × 9 − 8 = 10 ✓']],[['y ÷ 5 + 3','8',''],['y ÷ 5','5','Take 3 from both sides'],['y','25','Multiply both sides by 5'],['y = 25','','Check: 25 ÷ 5 + 3 = 8 ✓']],[['2y + 2','y + 27',''],['y + 2','27','Take y from both sides'],['y','25','Take 2 from both sides'],['y = 25','','Check: 52 = 52 ✓']]],
   [[['5(3 − 2x)','9',''],['15 − 10x','9','Expand the bracket'],['15','9 + 10x','Add 10x to both sides'],['6','10x','Take 9 from both sides'],['x = 3/5','','Divide by 10 and simplify 6/10']],[['2(x + 12)','4x − 6',''],['2x + 24','4x − 6','Expand the bracket'],['24','2x − 6','Take 2x from both sides'],['30','2x','Add 6 to both sides'],['x = 15','','Divide both sides by 2']],[['10(x − 4)','5x + 25',''],['10x − 40','5x + 25','Expand the bracket'],['5x − 40','25','Take 5x from both sides'],['5x','65','Add 40 to both sides'],['x = 13','','Divide both sides by 5']],[['2(x + 8)','3(6 − x)',''],['2x + 16','18 − 3x','Expand both brackets'],['5x + 16','18','Add 3x to both sides'],['5x','2','Take 16 from both sides'],['x = 0.4','','Check: 16.8 = 16.8 ✓']]],
   [[['42 ÷ c','7',''],['42','7c','Multiply both sides by c'],['6','c','Divide both sides by 7'],['c = 6','','Check: 42 ÷ 6 = 7 ✓']],[['12 ÷ d','15',''],['12','15d','Multiply both sides by d'],['12/15','d','Divide both sides by 15'],['d = 4/5','','Simplify 12/15']],[['21 ÷ (e + 2)','7',''],['21','7(e + 2)','Multiply both sides by (e + 2)'],['21','7e + 14','Expand the bracket'],['7','7e','Take 14 from both sides'],['e = 1','','Divide both sides by 7']],[['9 ÷ (x − 12)','4',''],['9','4(x − 12)','Multiply both sides by (x − 12)'],['9','4x − 48','Expand'],['57','4x','Add 48 to both sides'],['x = 14¼','','Divide both sides by 4']]]][+(el.dataset.set||0)];
   const draw=(st)=>{const [L,R]=st;const solved=!R;$('#blSvg',el).innerHTML=`<polygon points="170,58 156,138 184,138" fill="${COL.cocoa}"/><rect x="120" y="136" width="100" height="8" rx="4" fill="${COL.espresso}"/><line x1="40" y1="58" x2="300" y2="58" stroke="${COL.espresso}" stroke-width="5" stroke-linecap="round"/><circle cx="170" cy="58" r="6" fill="${COL.rose}"/>`+
    (solved?`<rect class="fadein" x="95" y="8" width="150" height="40" rx="14" fill="${COL.sage}"/><text x="170" y="34" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" font-family="JetBrains Mono">${L}</text>`:
    [[75,L],[265,R]].map(([x,t])=>`<line x1="${x}" y1="58" x2="${x}" y2="80" stroke="${COL.taupe}" stroke-width="2"/><path d="M${x-62} 80 Q ${x} 118 ${x+62} 80 Z" fill="${COL.blush}"/><text class="fadein" x="${x}" y="99" text-anchor="middle" font-size="${t.length>11?11.5:t.length>7?13.5:16}" font-weight="800" fill="${COL.espresso}" font-family="JetBrains Mono">${t}</text>`).join(''));};
   const lines=d=>d.map(([l,r,n])=>[r?`${l} = ${r}`:l,n]);const st0=+(el.dataset.start||0);let cur=S[st0];$$('[data-bl]',el).forEach((b,i)=>b.setAttribute('aria-pressed',i===st0));
   const P_=linePlayer(el,'#blBox','#blNext',lines(cur),(l,k)=>draw(cur[k]));pickWire(el,'bl',i=>{cur=S[i];P_.set(lines(cur));});},
 triangle4(el){const X=$('#trX',el);const f=()=>{const x=+X.value,a=2*(x+3),b=7*x-5,c=5*(7-x),p=a+b+c;
   $('#trSvg',el).innerHTML=`<polygon points="60,170 280,170 170,30" fill="${p===48?COL.sage:COL.blush}" opacity=".55" stroke="${COL.espresso}" stroke-width="3" stroke-linejoin="round"/><text x="170" y="192" text-anchor="middle" font-size="13" font-weight="700" fill="${COL.espresso}" font-family="JetBrains Mono">2(x + 3) = ${a}</text><text x="88" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="${COL.espresso}" font-family="JetBrains Mono" transform="rotate(-52 88 96)">7x − 5 = ${b}</text><text x="252" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="${COL.espresso}" font-family="JetBrains Mono" transform="rotate(52 252 96)">5(7 − x) = ${c}</text>`;
   $('#trOut',el).innerHTML=`Perimeter = ${a} + ${b} + ${c} = ${p}<small>${p===48?'That is 48, so x = 3. The sides are 12, 16 and 20.':p<48?'Too small: try a bigger x':'Too big: try a smaller x'} · 4x + 36 = ${4*x+36}</small>`;};X.oninput=f;f();},
 intersect(el){const D=[[[3,1],[1,9],7,'y = 3x + 1','y = x + 9'],[[3,0],[1,4],5,'y = 3x','y = x + 4'],[[5,-3],[2,15],8,'y = 5x − 3','y = 2x + 15'],[[-3,8],[-2,6],4,'y = 8 − 3x','y = 6 − 2x']];let di=0;const XS=$('#itX',el);
   const f=()=>{const [l1,l2,xm,n1,n2]=D[di];XS.max=xm;if(+XS.value>xm)XS.value=xm;const x=+XS.value;const yv=(l,v)=>l[0]*v+l[1];
    const ys=[yv(l1,0),yv(l1,xm),yv(l2,0),yv(l2,xm),0];let lo=Math.min(...ys),hi=Math.max(...ys);const pad=(hi-lo)*.08;lo-=pad;hi+=pad;
    const PX=v=>40+v/xm*280,PY=v=>220-(v-lo)/(hi-lo)*200;let h='';
    for(let v=0;v<=xm;v++)h+=`<line x1="${PX(v)}" y1="20" x2="${PX(v)}" y2="220" stroke="${COL.mist}" stroke-width="1" opacity=".5"/><text x="${PX(v)}" y="236" text-anchor="middle" font-size="11" fill="${COL.cocoa}" font-family="JetBrains Mono">${v}</text>`;
    h+=`<line x1="40" y1="${PY(0)}" x2="320" y2="${PY(0)}" stroke="${COL.taupe}" stroke-width="2"/><line x1="40" y1="20" x2="40" y2="220" stroke="${COL.taupe}" stroke-width="2"/>`;
    [[l1,COL.sage,n1],[l2,COL.rose,n2]].forEach(([l,c,n],i)=>{h+=`<line x1="${PX(0)}" y1="${PY(yv(l,0))}" x2="${PX(xm)}" y2="${PY(yv(l,xm))}" stroke="${c}" stroke-width="4" stroke-linecap="round"/><text x="${PX(xm)-4}" y="${PY(yv(l,xm))+(i?16:-8)}" text-anchor="end" font-size="12" font-weight="700" fill="${c}">${n}</text>`;});
    const a=yv(l1,x),b=yv(l2,x);h+=`<line x1="${PX(x)}" y1="20" x2="${PX(x)}" y2="220" stroke="${COL.espresso}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${PX(x)}" cy="${PY(a)}" r="6" fill="${COL.sage}"/><circle cx="${PX(x)}" cy="${PY(b)}" r="6" fill="${COL.rose}"/>`;
    if(a===b)h+=`<circle class="fadein" cx="${PX(x)}" cy="${PY(a)}" r="11" fill="none" stroke="${COL.espresso}" stroke-width="3"/><text x="${PX(x)+14}" y="${PY(a)+4}" font-size="13" font-weight="800" fill="${COL.espresso}">(${x}, ${a})</text>`;
    $('#itSvg',el).innerHTML=h;$('#itOut',el).innerHTML=a===b?`x = ${x}, y = ${ns(a)}<small>Both lines give ${ns(a)}. This is the solution.</small>`:`x = ${x}: green gives ${ns(a)}, pink gives ${ns(b)}<small>Not equal yet. Keep sliding.</small>`;};
   XS.oninput=f;pickWire(el,'it',i=>{di=i;XS.value=Math.min(1,D[i][2]);f();});f();},
 substep(el){const D=[[['y = 5x − 3 and y = 2x + 15',''],['5x − 3 = 2x + 15','Both equal y, so they equal each other'],['3x − 3 = 15','Take 2x from both sides'],['3x = 18, so x = 6',''],['y = 2 × 6 + 15 = 27','Put x = 6 into one equation'],['Check: 5 × 6 − 3 = 27 ✓','It works in the other equation too']],
   [['y = 3x and y = x + 4',''],['3x = x + 4','Both equal y'],['2x = 4, so x = 2','Take x from both sides'],['y = 3 × 2 = 6',''],['Check: 2 + 4 = 6 ✓','']],
   [['y = 3x + 1 and 5x = y + 3',''],['5x = (3x + 1) + 3','Swap y for 3x + 1'],['5x = 3x + 4',''],['2x = 4, so x = 2',''],['y = 3 × 2 + 1 = 7',''],['Check: 5 × 2 = 7 + 3 ✓','']],
   [['y = 3(x + 5) and 2x + y = 0',''],['2x + 3(x + 5) = 0','Swap y for 3(x + 5)'],['2x + 3x + 15 = 0','Expand'],['5x = −15, so x = −3',''],['y = 3(−3 + 5) = 6','Sofia\'s answer'],['Check: 2(−3) + 6 = 0 ✓','']]];
   const P_=linePlayer(el,'#ssBox','#ssNext',D[0]);pickWire(el,'ss',i=>P_.set(D[i]));},
 elim(el){const D=[[['x + y = 37','x − y = 13'],[['+y and −y: different signs, so add',''],['2x = 50','(x + x) + (y − y) = 37 + 13'],['x = 25',''],['25 + y = 37, so y = 12','Put x back into the first equation']]],
   [['2x + y = 50','x − y = 4'],[['+y and −y: different signs, so add',''],['3x = 54','The y\'s cancel'],['x = 18',''],['18 − y = 4, so y = 14','']]],
   [['x + 4y = 41','x + 2y = 23'],[['+x and +x: same sign, so subtract',''],['2y = 18','4y − 2y = 2y and 41 − 23 = 18'],['y = 9','18 ÷ 2'],['x + 18 = 23, so x = 5','']]],
   [['3x + 2y = 38','3x − y = 26'],[['+3x and +3x: same sign, so subtract',''],['3y = 12','2y − (−y) = 3y and 38 − 26 = 12'],['y = 4',''],['3x − 4 = 26, so x = 10','']]]];
   const eq=i=>{$('#elEq',el).innerHTML=`<table class="dt" style="margin:0 auto;font-family:var(--mono);font-size:18px"><tr><td>${D[i][0][0]}</td></tr><tr><td style="border-bottom:3px solid ${COL.espresso}">${D[i][0][1]}</td></tr></table>`;};
   eq(0);const P_=linePlayer(el,'#elBox','#elNext',D[0][1]);pickWire(el,'el',i=>{eq(i);P_.set(D[i][1]);});},
 ineqline(el){const SG=['&lt;','⩽','&gt;','⩾'];let two=false,s1=0,s2=0;const A=$('#iqA',el),B=$('#iqB',el);
   const signs=()=>{$('#iqSigns',el).innerHTML=two?`<span class="tiny">left</span>${['&lt;','⩽'].map((t,i)=>`<button class="btn" data-qs1="${i}" aria-pressed="${i===s1}">${t}</button>`).join('')}<span class="tiny">right</span>${['&lt;','⩽'].map((t,i)=>`<button class="btn" data-qs2="${i}" aria-pressed="${i===s2}">${t}</button>`).join('')}`:SG.map((t,i)=>`<button class="btn" data-qs1="${i}" aria-pressed="${i===s1}">${t}</button>`).join('');};
   const f=()=>{let a=+A.value,b=+B.value;$('#iqBw',el).hidden=!two;const big=Math.max(Math.abs(a),two?Math.abs(b):0)>10;const {h,X}=nline(big?-20:-10,big?20:10,big?5:2);let s=h;
    if(!two){const open=s1===0||s1===2,right=s1>=2,c=COL.sage;s+=`<line class="fadein" x1="${X(a)}" y1="60" x2="${right?326:14}" y2="60" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M${right?330:10} 60 l${right?-10:10} -7 v14z" fill="${c}"/>`+dot(X(a),open,COL.espresso);
     $('#iqOut',el).innerHTML=`x ${SG[s1]} ${ns(a)}<small>${open?'Open circle: '+ns(a)+' is not included':'Closed circle: '+ns(a)+' is included'}</small>`;}
    else{if(b<=a){b=a+1;B.value=b;}s+=`<line class="fadein" x1="${X(a)}" y1="60" x2="${X(b)}" y2="60" stroke="${COL.sage}" stroke-width="6"/>`+dot(X(a),s1===0,COL.espresso)+dot(X(b),s2===0,COL.espresso);
     const ints=[];for(let v=Math.ceil(a);v<=b;v++){if((v===a&&s1===0)||(v===b&&s2===0))continue;ints.push(ns(v));}
     $('#iqOut',el).innerHTML=`${ns(a)} ${s1?'⩽':'&lt;'} x ${s2?'⩽':'&lt;'} ${ns(b)}<small>Integers: ${ints.length>8?ints.slice(0,3).join(', ')+', … , '+ints.slice(-2).join(', '):ints.join(', ')||'none'}</small>`;}
    $('#iqSvg',el).innerHTML=s;};
   el.addEventListener('click',e=>{const b1=e.target.closest('[data-qs1]'),b2=e.target.closest('[data-qs2]');if(b1){s1=+b1.dataset.qs1;signs();f();}if(b2){s2=+b2.dataset.qs2;signs();f();}});
   A.oninput=f;B.oninput=f;pickWire(el,'iq',i=>{two=i===1;s1=two?1:0;s2=0;if(two){A.value=-2;B.value=2;}signs();f();});if(el.dataset.pre){const q=el.dataset.pre.split(',').map(Number);two=q[0]===1;s1=q[1];A.value=q[2];if(two){s2=q[3];B.value=q[4];}$$('[data-iq]',el).forEach((t,i)=>t.setAttribute('aria-pressed',i===q[0]));}signs();f();},
 ineqsolve(el){const D=[[['4x + 5 &lt; 17',''],['4x &lt; 12','Take 5 from both sides'],['x &lt; 3','Divide both sides by 4']],[['2x + 3 &lt; 10',''],['2x &lt; 7','Take 3 from both sides'],['x &lt; 3.5','Divide both sides by 2']],[['3(x + 2) ⩽ 2x − 5',''],['3x + 6 ⩽ 2x − 5','Expand the bracket'],['x + 6 ⩽ −5','Take 2x from both sides'],['x ⩽ −11','Take 6 from both sides']]];
   const T=[[x=>[4*x+5,17,'&lt;'],x=>x<3],[x=>[2*x+3,10,'&lt;'],x=>x<3.5],[x=>[3*(x+2),2*x-5,'⩽'],x=>x<=-11]];let di=0;const XS=$('#isX',el);
   const f=()=>{const x=+XS.value;const [l,r,sg]=T[di][0](x);const ok=sg==='⩽'?l<=r:l<r;$('#isOut',el).innerHTML=`x = ${ns(x)}: ${ns(l)} ${sg} ${ns(r)}? <span style="color:${ok?COL.sage:COL.rose}">${ok?'true':'false'}</span>`;};
   const P_=linePlayer(el,'#isBox','#isNext',D[0]);XS.oninput=f;pickWire(el,'is',i=>{di=i;P_.set(D[i]);XS.value=i===2?-12:2;f();});f();},
 flip(el){const M=$('#fpM',el);const f=()=>{const m=+M.value,a=2*m,b=5*m;const {h,X}=nline(-16,16,4);
   let s=h+`<circle cx="${X(a)}" cy="60" r="8" fill="${COL.sage}"/><text x="${X(a)}" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="${COL.sage}" font-family="JetBrains Mono">${ns(a)}</text><circle cx="${X(b)}" cy="60" r="8" fill="${COL.rose}"/><text x="${X(b)}" y="${a===b?22:38}" text-anchor="middle" font-size="13" font-weight="800" fill="${COL.rose}" font-family="JetBrains Mono">${ns(b)}</text>`;
   $('#fpSvg',el).innerHTML=s;const sg=a<b?'&lt;':a>b?'&gt;':'=';$('#fpOut',el).innerHTML=`2 × ${nb(m)} ${sg} 5 × ${nb(m)} → ${ns(a)} ${sg} ${ns(b)}<small>${m<0?'Multiplying by a negative flips the sign':m>0?'A positive number keeps the sign the same':'Multiplying by 0 makes both sides 0'}</small>`;};M.oninput=f;f();}
});

/* =================== CHAPTERS 5 & 6 VISUALS =================== */
const deg=d=>d*Math.PI/180;
function regPoly(n,cx,cy,r,rot=-90){return Array.from({length:n},(_,i)=>[cx+r*Math.cos(deg(rot+360*i/n)),cy+r*Math.sin(deg(rot+360*i/n))]);}
const ptsStr=P=>P.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
function arcPath(V,A,B,r){let a1=Math.atan2(A[1]-V[1],A[0]-V[0]),a2=Math.atan2(B[1]-V[1],B[0]-V[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return {d:`M${V[0]+r*Math.cos(a1)} ${V[1]+r*Math.sin(a1)} A${r} ${r} 0 0 ${d>0?1:0} ${V[0]+r*Math.cos(a1+d)} ${V[1]+r*Math.sin(a1+d)}`,m:a1+d/2};}
const svgT=(x,y,t,s=14,c)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="${s}" font-weight="800" fill="${c||COL.espresso}" font-family="JetBrains Mono,monospace">${t}</text>`;

Object.assign(VIS,{
 trisum:()=>W_('trisum',pickRow('ts',['Triangle','Quadrilateral'])+`<svg viewBox="0 0 340 210" id="tsSvg" role="img" aria-label="Shape with its angles"></svg><div class="readout" id="tsOut"></div><div class="row" style="justify-content:center">${sl('tsA',20,120,70,'First angle')}${sl('tsB',20,120,80,'Second angle')}</div>`,'Change two angles. The last one is whatever is left over.'),
 parallel:()=>W_('parallel',pickRow('pl',['Corresponding','Alternate','Vertically opposite','Co-interior'])+`<svg viewBox="0 0 340 220" id="plSvg" role="img" aria-label="Parallel lines and a transversal"></svg><div class="readout" id="plOut"></div>${sl('plA',25,155,60,'Angle of the crossing line')}`,'Slide to tilt the crossing line. The highlighted pair keeps its rule.'),
 isos:()=>W_('isos',`<svg viewBox="0 0 340 200" id="isSvg" role="img" aria-label="Isosceles triangle"></svg><div class="readout" id="isOut"></div>${sl('isT',20,160,80,'Top angle')}`,'Equal sides (tick marks) mean equal base angles.'),
 polysum:()=>W_('polysum',`<svg viewBox="0 0 340 230" id="psSvg" role="img" aria-label="Polygon split into triangles"></svg><div class="readout" id="psOut"></div>${sl('psN',3,12,5,'Number of sides, n')}`,'From one corner, a polygon splits into n − 2 triangles.'),
 tess:()=>W_('tess',pickRow('tz',['Equilateral triangles','Squares','Regular hexagons','Regular pentagons'])+`<svg viewBox="0 0 340 200" id="tzSvg" role="img" aria-label="Shapes meeting at a point"></svg><div class="readout" id="tzOut"></div>`,'Shapes tessellate when their angles at a point make exactly 360°.'),
 extwalk:()=>W_('extwalk',`<svg viewBox="0 0 340 250" id="ewSvg" role="img" aria-label="Regular polygon with exterior angles"></svg><div class="readout" id="ewOut"></div>${sl('ewN',3,12,5,'Number of sides, n')}<div class="row" style="justify-content:center"><button class="btn primary" id="ewGo">Walk round</button></div>`,'Each turn is an exterior angle. All the turns together make one full turn.'),
 construct:()=>W_('construct',`<svg viewBox="0 0 340 220" id="cnSvg" role="img" aria-label="Construction steps"></svg>`+`<div id="cnBox" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="cnNext">Next step</button></div>`,'Worked example 5.5: constructing 60°.'),
 construct2:()=>VIS.construct().replace('data-w="construct"','data-w="construct" data-k="45"').replace('Worked example 5.5: constructing 60°.','Worked example 5.4: constructing 45°.'),
 inscribe:()=>W_('inscribe',pickRow('ib',['Square','Regular hexagon','Regular octagon'])+`<svg viewBox="0 0 340 240" id="ibSvg" role="img" aria-label="Polygon inscribed in a circle"></svg><div class="readout" id="ibOut"></div>`,'Every corner sits exactly on the circle.'),
 inscribe2:()=>VIS.inscribe().replace('data-w="inscribe"','data-w="inscribe" data-start="1"'),
 pyth:()=>W_('pyth',`<svg viewBox="0 0 340 260" id="pySvg" role="img" aria-label="Squares on the sides of a right-angled triangle"></svg><div class="readout" id="pyOut2"></div><div class="row" style="justify-content:center">${sl('pyA',1,9,3,'Side a',0.5)}${sl('pyB',1,9,4,'Side b',0.5)}</div>`,'The two smaller squares together have the same area as the biggest square.'),
 pythleg:()=>W_('pythleg',pickRow('pg',['Ari\'s question','Exercise 5.5 Q3a','Ladder (Q7)'])+`<div id="pgBox" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="pgNext">Next step</button></div>`,'Find the hypotenuse first. If you know it, subtract.'),
 datatype:()=>W_('datatype',`<div class="bigm" id="dtQ" style="font-size:22px"></div><div class="row" style="justify-content:center"><button class="btn" data-dt="0">Continuous</button><button class="btn" data-dt="1">Discrete</button><button class="btn" data-dt="2">Categorical</button></div><div class="readout" id="dtOut" style="font-size:16px"></div><div class="tiny" style="text-align:center" id="dtScore"></div>`,'Measured, counted, or put in groups?'),
 randpick:()=>W_('randpick',`<div class="row" style="justify-content:center"><span class="tiny">Population</span><input class="field" id="rpN" type="number" value="632" style="width:90px"><span class="tiny">Sample</span><input class="field" id="rpK" type="number" value="10" style="width:70px"><button class="btn primary" id="rpGo">Pick</button></div><div id="rpBox" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:40px"></div><div class="readout" id="rpOut" style="font-size:15px"></div>`,'Random numbers give everyone the same chance. Repeats are ignored.'),
 plan:()=>W_('plan',`<div id="pnBox" style="display:grid;gap:8px"></div><div class="row" style="justify-content:center"><button class="btn primary" id="pnNext">Next step</button></div>`,'The stages of a statistical investigation, using the book\'s height example.'),
 hand:()=>W_('hand',`<svg viewBox="0 0 340 260" id="hdSvg" role="img" aria-label="Hand span and hand length"></svg>`+pickRow('hd',['Hand span','Hand length']),'Two ways to measure hand size from Worked example 6.1.'),
 biasspot:()=>W_('biasspot',`<div class="bigm" id="bsp" style="font-size:18px;white-space:normal"></div><div class="row" style="justify-content:center"><button class="btn" data-bp="1">Biased</button><button class="btn" data-bp="0">Fair</button></div><div class="readout" id="bspOut" style="font-size:15px"></div><div class="tiny" style="text-align:center" id="bspScore"></div>`,'Who is left out? Who is more likely to answer?'),
 propsample:()=>W_('propsample',pickRow('pp',['Company (WE 6.3)','College (Q1)'])+`<svg viewBox="0 0 340 130" id="ppSvg" role="img" aria-label="Bars comparing population and sample"></svg><div class="readout" id="ppOut"></div>${sl('ppK',10,100,40,'Sample size')}`,'The sample keeps the same proportions as the population.'),
 biasq:()=>W_('biasq',pickRow('bq',['Global warming','Exhibition','Overweight','Exercise','New recipe'])+`<div id="bqBox" style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))"></div>`,'Exercise 6.2, Questions 6 and 7.'),
 axis:()=>W_('axis',pickRow('ax',['Marcus\'s gym (Q10)','College (Q4)'])+`<svg viewBox="0 0 340 220" id="axSvg" role="img" aria-label="Bar chart"></svg><div class="readout" id="axOut" style="font-size:16px"></div><div class="row" style="justify-content:center"><button class="btn" id="axT">Start the axis at 0</button></div>`,'Same data, different axis. Which picture is honest?')
});

Object.assign(INIT,{
 trisum(el){let quad=false;const A=$('#tsA',el),B=$('#tsB',el);
   const f=()=>{let a=+A.value,b=+B.value,svg='',txt;
    if(!quad){if(a+b>170){b=170-a;B.value=b;}const c=180-a-b;const P=[30,180],Q=[310,180];const R=gdIx(P,[P[0]+Math.cos(-deg(a))*400,P[1]+Math.sin(-deg(a))*400],Q,[Q[0]-Math.cos(-deg(b))*400,Q[1]+Math.sin(-deg(b))*400]);
     if(R[1]<10){const s=(180-10)/(180-R[1]);R[0]=P[0]+(R[0]-P[0])*s;R[1]=10;}
     svg=`<polygon points="${ptsStr([P,Q,R])}" fill="${COL.blush}" opacity=".5" stroke="${COL.espresso}" stroke-width="3" stroke-linejoin="round"/>`;[[P,Q,R,a,COL.sage],[Q,R,P,b,COL.rose],[R,P,Q,c,COL.taupe]].forEach(([V,X,Y,v,cl])=>{const ar=arcPath(V,X,Y,28);svg+=`<path d="${ar.d}" fill="none" stroke="${cl}" stroke-width="4"/>`+svgT(V[0]+50*Math.cos(ar.m),V[1]+50*Math.sin(ar.m),v+'°',14,cl);});
     txt=`${a} + ${b} + <b>${c}</b> = 180°<small>The third angle is 180 − ${a} − ${b} = ${c}°</small>`;}
    else{const c=110,d=360-a-b-c;txt=`${a} + ${b} + ${c} + <b>${d}</b> = 360°<small>The fourth angle is 360 − (${a} + ${b} + ${c}) = ${d}° · drawing not to scale</small>`;const P=regPoly(4,170,105,85,-45+ (a-90)/6);svg=`<polygon points="${ptsStr(P)}" fill="${COL.blush}" opacity=".5" stroke="${COL.espresso}" stroke-width="3"/>`+[a,b,c,d].map((v,i)=>svgT(170+(P[i][0]-170)*.62,105+(P[i][1]-105)*.62,v+'°',15,[COL.sage,COL.rose,COL.taupe,COL.espresso][i])).join('')+`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[2][0]}" y2="${P[2][1]}" stroke="${COL.mist}" stroke-dasharray="5 4" stroke-width="2"/>`;txt+='';}
    $('#tsSvg',el).innerHTML=svg;$('#tsOut',el).innerHTML=txt;};
   A.oninput=f;B.oninput=f;pickWire(el,'ts',i=>{quad=i===1;f();});f();},
 parallel(el){let mode=0;const S=$('#plA',el);const f=()=>{const t=+S.value;const y1=70,y2=160,cx1=170+(115-y1)/Math.tan(deg(t)),cx2=170+(115-y2)/Math.tan(deg(t));
   const dx=Math.cos(deg(t)),dy=-Math.sin(deg(t));const L=200;let h=`<line x1="10" y1="${y1}" x2="330" y2="${y1}" stroke="${COL.espresso}" stroke-width="3"/><line x1="10" y1="${y2}" x2="330" y2="${y2}" stroke="${COL.espresso}" stroke-width="3"/><path d="M250 ${y1-6} l10 6 l-10 6 M250 ${y2-6} l10 6 l-10 6" fill="none" stroke="${COL.espresso}" stroke-width="2"/><line x1="${170-dx*L}" y1="${115-dy*L}" x2="${170+dx*L}" y2="${115+dy*L}" stroke="${COL.cocoa}" stroke-width="3"/>`;
   const P1=[cx1,y1],P2=[cx2,y2];const up=[dx,dy],dn=[-dx,-dy],R=[1,0],Lf=[-1,0];
   const q=(P,u,v)=>{const A=[P[0]+u[0]*40,P[1]+u[1]*40],B=[P[0]+v[0]*40,P[1]+v[1]*40];return [P,A,B];};
   // angles: at P1: top-right (up,R) ; at P2 same positions
   const sets=[[q(P1,up,R),q(P2,up,R),'Corresponding angles are equal (F shape)'],[q(P1,dn,Lf),q(P2,up,R),'Alternate angles are equal (Z shape)'],[q(P1,up,R),q(P1,dn,Lf),'Vertically opposite angles are equal (X shape)'],[q(P1,dn,R),q(P2,up,R),'Co-interior angles add to 180° (C shape)']];
   const [a1,a2,txt]=sets[mode];const val=a=>{const [V,A,B]=a;let x=Math.atan2(A[1]-V[1],A[0]-V[0]),y=Math.atan2(B[1]-V[1],B[0]-V[0]);let d=Math.abs(y-x);if(d>Math.PI)d=2*Math.PI-d;return Math.round(d*180/Math.PI);};
   [[a1,COL.sage],[a2,COL.rose]].forEach(([a,c])=>{const ar=arcPath(a[0],a[1],a[2],24);h+=`<path class="fadein" d="${ar.d}" fill="none" stroke="${c}" stroke-width="5"/>`+svgT(a[0][0]+44*Math.cos(ar.m),a[0][1]+44*Math.sin(ar.m),val(a)+'°',14,c);});
   $('#plSvg',el).innerHTML=h;$('#plOut',el).innerHTML=`${val(a1)}° and ${val(a2)}°<small>${txt}</small>`;};
   S.oninput=f;pickWire(el,'pl',i=>{mode=i;f();});f();},
 isos(el){const T=$('#isT',el);const f=()=>{const t=+T.value,b=(180-t)/2;const half=150*Math.sin(deg(t/2)),h=150*Math.cos(deg(t/2));const A=[170,190-h*1],B=[170-half,190],C=[170+half,190];const sc=Math.min(1,175/h);const A2=[170,190-h*sc],B2=[170-half*sc,190],C2=[170+half*sc,190];
   let s=`<polygon points="${ptsStr([A2,B2,C2])}" fill="${COL.blush}" opacity=".5" stroke="${COL.espresso}" stroke-width="3" stroke-linejoin="round"/>`;
   const tick=(P,Q)=>{const m=[(P[0]+Q[0])/2,(P[1]+Q[1])/2],an=Math.atan2(Q[1]-P[1],Q[0]-P[0]);return `<line x1="${m[0]-8*Math.sin(an)}" y1="${m[1]+8*Math.cos(an)}" x2="${m[0]+8*Math.sin(an)}" y2="${m[1]-8*Math.cos(an)}" stroke="${COL.espresso}" stroke-width="3"/>`;};
   s+=tick(A2,B2)+tick(A2,C2);[[A2,B2,C2,t,COL.taupe],[B2,C2,A2,b,COL.sage],[C2,A2,B2,b,COL.sage]].forEach(([V,X,Y,v,c])=>{const ar=arcPath(V,X,Y,22);s+=`<path d="${ar.d}" fill="none" stroke="${c}" stroke-width="4"/>`+svgT(V[0]+42*Math.cos(ar.m),V[1]+42*Math.sin(ar.m),(Math.round(v*10)/10)+'°',13,c);});
   $('#isSvg',el).innerHTML=s;$('#isOut',el).innerHTML=`(180 − ${t}) ÷ 2 = ${Math.round(b*10)/10}°<small>Each base angle</small>`;};T.oninput=f;f();},
 polysum(el){const N=$('#psN',el);const names={3:'triangle',4:'quadrilateral',5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',9:'nonagon',10:'decagon',11:'11-gon',12:'dodecagon'};
   const f=()=>{const n=+N.value,P=regPoly(n,170,118,100);let s='';for(let i=1;i<n-1;i++){s+=`<polygon class="fadein" style="animation-delay:${i*.06}s" points="${ptsStr([P[0],P[i],P[i+1]])}" fill="${i%2?COL.blush:COL.sage}" opacity="${i%2?.55:.35}" stroke="${COL.espresso}" stroke-width="1.5"/>`;const c=[(P[0][0]+P[i][0]+P[i+1][0])/3,(P[0][1]+P[i][1]+P[i+1][1])/3];s+=svgT(c[0],c[1],i,13,COL.cocoa);}
    s+=`<polygon points="${ptsStr(P)}" fill="none" stroke="${COL.espresso}" stroke-width="3" stroke-linejoin="round"/><circle cx="${P[0][0]}" cy="${P[0][1]}" r="6" fill="${COL.rose}"/>`;
    const sum=(n-2)*180,each=Math.round(sum/n*100)/100;$('#psSvg',el).innerHTML=s;$('#psOut',el).innerHTML=`${names[n]}: (${n} − 2) × 180 = ${sum}°<small>${n-2} triangles · each angle of a regular ${names[n]} = ${sum} ÷ ${n} = ${each}°</small>`;};N.oninput=f;f();},
 tess(el){const D=[[3,60,6],[4,90,4],[6,120,3],[5,108,3]];const f=i=>{const [n,a,k]=D[i];const C=[170,105];let s='';const r=n===3?62:n===4?50:n===6?42:52;
   for(let j=0;j<k;j++){const rot=j*a;// polygon with one vertex at C, an edge along direction rot
     const pts=[C];let dir=rot,P=C;const side=n===3?70:n===4?66:n===6?50:62;for(let m=0;m<n-1;m++){P=[P[0]+side*Math.cos(deg(dir)),P[1]-side*Math.sin(deg(dir))];pts.push(P);dir+=180-((n-2)*180/n);}
     s+=`<polygon class="fadein" style="animation-delay:${j*.1}s" points="${ptsStr(pts)}" fill="${[COL.blush,COL.sage,COL.rose,COL.mist,COL.blush,COL.sage][j]}" opacity=".6" stroke="${COL.espresso}" stroke-width="2"/>`;}
   const tot=a*k;if(n===5){s+=`<path d="M${C[0]} ${C[1]} L${C[0]+90*Math.cos(deg(324))} ${C[1]-90*Math.sin(deg(324))} A90 90 0 0 0 ${C[0]+90} ${C[1]} Z" fill="${COL.rose}" opacity=".18"/>`;}
   $('#tzSvg',el).innerHTML=s+`<circle cx="${C[0]}" cy="${C[1]}" r="5" fill="${COL.espresso}"/>`;$('#tzOut',el).innerHTML=n===5?`3 × 108° = 324°<small>36° gap left over, and a 4th pentagon would overlap. Regular pentagons cannot tessellate.</small>`:`${k} × ${a}° = ${tot}°<small>A perfect fit with no gaps.</small>`;};
   pickWire(el,'tz',f);f(0);},
 extwalk(el){const N=$('#ewN',el);let timer=null;const draw=(n,upto)=>{const P=regPoly(n,170,130,90,90+180/n);let s=`<polygon points="${ptsStr(P)}" fill="${COL.blush}" opacity=".45" stroke="${COL.espresso}" stroke-width="3"/>`;const ext=360/n;
   for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],Cn=P[(i+2)%n];const ex=[B[0]+(B[0]-A[0])*0.5,B[1]+(B[1]-A[1])*0.5];s+=`<line x1="${B[0]}" y1="${B[1]}" x2="${ex[0]}" y2="${ex[1]}" stroke="${COL.mist}" stroke-width="2" stroke-dasharray="5 4"/>`;
    if(i<upto){const ar=arcPath(B,ex,Cn,20);s+=`<path class="fadein" d="${ar.d}" fill="none" stroke="${COL.sage}" stroke-width="4"/>`;if(n<=8)s+=svgT(B[0]+38*Math.cos(ar.m),B[1]+38*Math.sin(ar.m),Math.round(ext*10)/10+'°',11,COL.sage);}}
   $('#ewSvg',el).innerHTML=s;const turned=Math.round(ext*upto*10)/10;$('#ewOut',el).innerHTML=`exterior angle = 360 ÷ ${n} = ${Math.round(ext*100)/100}°<small>Turned so far: ${turned}°${upto===n?' · one full turn!':''} · interior angle = 180 − ${Math.round(ext*100)/100} = ${Math.round((180-ext)*100)/100}°</small>`;};
   const f=()=>{clearInterval(timer);draw(+N.value,+N.value);};N.oninput=f;
   $('#ewGo',el).onclick=()=>{clearInterval(timer);const n=+N.value;let k=0;draw(n,0);timer=setInterval(()=>{k++;draw(n,k);if(k>=n)clearInterval(timer);},450);};f();},
 construct(el){const is45=el.dataset.k==='45';const A=[70,180],B=[270,180];const r=200;const C=[170,180-Math.sqrt(r*r-100*100)];
   const S60=[[`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${COL.espresso}" stroke-width="3"/>`+svgT(A[0]-12,A[1]+14,'A')+svgT(B[0]+12,B[1]+14,'B'),'Draw a line segment AB.'],
    [`<circle cx="${A[0]}" cy="${A[1]}" r="4" fill="${COL.rose}"/><line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${COL.rose}" stroke-width="2" stroke-dasharray="4 4"/>`,'Open the compasses to the length of AB.'],
    [`<path d="${arcPath(A,[A[0]+r*Math.cos(deg(-40)),A[1]+r*Math.sin(deg(-40))],[A[0]+r*Math.cos(deg(-80)),A[1]+r*Math.sin(deg(-80))],r).d}" fill="none" stroke="${COL.sage}" stroke-width="2.5"/><path d="${arcPath(B,[B[0]+r*Math.cos(deg(-100)),B[1]+r*Math.sin(deg(-100))],[B[0]+r*Math.cos(deg(-140)),B[1]+r*Math.sin(deg(-140))],r).d}" fill="none" stroke="${COL.sage}" stroke-width="2.5"/>`,'Draw arcs from A and from B. They cross at C.'],
    [`<line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="${COL.espresso}" stroke-width="3"/><path d="${arcPath(A,B,C,34).d}" fill="none" stroke="${COL.rose}" stroke-width="4"/>`+svgT(C[0],C[1]-12,'C')+svgT(A[0]+52,A[1]-20,'60°',13,COL.rose),'Join A to C. Angle CAB is 60°.'],
    [`<line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" stroke="${COL.espresso}" stroke-width="3"/>`+svgT(B[0]-52,B[1]-20,'60°',13,COL.rose),'Join B to C. Angle CBA is 60° too: ABC is equilateral.']];
   const M=[170,180],T=[170,20];const r2=110;const S45=[[`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${COL.espresso}" stroke-width="3"/>`,'Draw a line segment.'],
    [`<path d="${arcPath(A,[A[0]+150*Math.cos(deg(-75)),A[1]+150*Math.sin(deg(-75))],[A[0]+150*Math.cos(deg(-15)),A[1]+150*Math.sin(deg(-15))],150).d}" fill="none" stroke="${COL.sage}" stroke-width="2"/><path d="${arcPath(B,[B[0]+150*Math.cos(deg(-105)),B[1]+150*Math.sin(deg(-105))],[B[0]+150*Math.cos(deg(-165)),B[1]+150*Math.sin(deg(-165))],150).d}" fill="none" stroke="${COL.sage}" stroke-width="2"/><line x1="${M[0]}" y1="${M[1]}" x2="${T[0]}" y2="${T[1]}" stroke="${COL.espresso}" stroke-width="3"/><path d="M${M[0]} ${M[1]-14} h14 v14" fill="none" stroke="${COL.espresso}" stroke-width="2"/>`,'Construct its perpendicular bisector: two right angles.'],
    [`<path d="${arcPath(M,[M[0]+60,M[1]],[M[0],M[1]-60],60).d}" fill="none" stroke="${COL.rose}" stroke-width="2.5"/>`,'Bisect one right angle: an arc from the corner cuts both arms…'],
    [`<line x1="${M[0]}" y1="${M[1]}" x2="${M[0]+r2*Math.cos(deg(-45))}" y2="${M[1]+r2*Math.sin(deg(-45))}" stroke="${COL.rose}" stroke-width="3"/>`+svgT(M[0]+60,M[1]-18,'45°',13,COL.rose)+svgT(M[0]+20,M[1]-62,'45°',13,COL.rose),'…then join the corner to where equal arcs from those points cross. Two angles of 45°.']];
   const S=is45?S45:S60;linePlayer(el,'#cnBox','#cnNext',S.map(x=>[x[1],'']),(l,k)=>{$('#cnSvg',el).innerHTML=S.slice(0,k+1).map(x=>x[0]).join('');});},
 inscribe(el){const D=[[4,'Draw a diameter, then its perpendicular bisector. The 4 ends make a square.'],[6,'Step the radius round the circle 6 times. Each side equals the radius.'],[8,'Two perpendicular diameters, then bisect the right angles: 8 points.']];
   const f=i=>{const [n,t]=D[i];const P=regPoly(n,170,120,100,n===4?-90:n===6?-90:-90);let s=`<circle cx="170" cy="120" r="100" fill="none" stroke="${COL.mist}" stroke-width="2.5"/>`;
    if(n!==6)for(let j=0;j<n/2;j++)s+=`<line x1="${P[j][0]}" y1="${P[j][1]}" x2="${P[j+n/2][0]}" y2="${P[j+n/2][1]}" stroke="${COL.taupe}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    else P.forEach(p=>{s+=`<line x1="170" y1="120" x2="${p[0]}" y2="${p[1]}" stroke="${COL.taupe}" stroke-width="1.5" stroke-dasharray="5 4"/>`;});
    s+=`<polygon class="fadein" points="${ptsStr(P)}" fill="${COL.blush}" opacity=".5" stroke="${COL.espresso}" stroke-width="3"/>`+P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${COL.rose}"/>`).join('');
    $('#ibSvg',el).innerHTML=s;$('#ibOut',el).innerHTML=`${['','','','','Square','','Regular hexagon','','Regular octagon'][n]}: each angle ${(n-2)*180/n}°<small>${t}</small>`;};pickWire(el,'ib',f);const st=+(el.dataset.start||0);$$('[data-ib]',el).forEach((b,i)=>b.setAttribute('aria-pressed',i===st));f(st);},
 pyth(el){const A=$('#pyA',el),B=$('#pyB',el);const f=()=>{const a=+A.value,b=+B.value,c=Math.sqrt(a*a+b*b);const u=Math.min(240/(a+2*b),240/(2*a+b),24);
   const R=[14+a*u,12+(a+b)*u],P=[R[0],R[1]-a*u],Q=[R[0]+b*u,R[1]];const n=[a*u,-b*u];
   const sqA=[R,P,[P[0]-a*u,P[1]],[R[0]-a*u,R[1]]],sqB=[R,Q,[Q[0],Q[1]+b*u],[R[0],R[1]+b*u]],sqC=[P,Q,[Q[0]+n[0],Q[1]+n[1]],[P[0]+n[0],P[1]+n[1]]];
   const poly=(S,col)=>`<polygon class="fadein" points="${ptsStr(S)}" fill="${col}" opacity=".5" stroke="${COL.espresso}" stroke-width="1.5"/>`;const cen=S=>[(S[0][0]+S[2][0])/2,(S[0][1]+S[2][1])/2];
   const r2_=v=>Math.round(v*100)/100;let s=poly(sqA,COL.sage)+poly(sqB,COL.rose)+poly(sqC,COL.blush)+`<polygon points="${ptsStr([R,P,Q])}" fill="${COL.snow}" stroke="${COL.espresso}" stroke-width="3"/><path d="M${R[0]} ${R[1]-10} h10 v10" fill="none" stroke="${COL.espresso}" stroke-width="2"/>`;
   const cA=cen(sqA),cB=cen(sqB),cC=cen(sqC);s+=svgT(cA[0],cA[1],r2_(a*a),13)+svgT(cB[0],cB[1],r2_(b*b),13)+svgT(cC[0],cC[1],r2_(a*a+b*b),14)+svgT(R[0]-a*u-9>4?R[0]+8:R[0]+8,(R[1]+P[1])/2,'a',12,COL.cocoa)+svgT((R[0]+Q[0])/2,R[1]-8,'b',12,COL.cocoa);
   $('#pySvg',el).innerHTML=s;const cs=r2_(c);$('#pyOut2',el).innerHTML=`${a}² + ${b}² = ${r2_(a*a)} + ${r2_(b*b)} = ${r2_(a*a+b*b)}<small>c = √${r2_(a*a+b*b)} = ${cs}${Number.isInteger(cs)?' (a whole number!)':' (round it)'}</small>`;};A.oninput=f;B.oninput=f;f();},
 pythleg(el){const D=[[['Sides 3.5 cm and a cm, hypotenuse 6.0 cm',''],['Which side is opposite the right angle? 6.0 cm','So 6.0 is the hypotenuse, not a'],['a² + 3.5² = 6.0²',''],['a² = 36 − 12.25 = 23.75','Subtract, because a is a shorter side'],['a = √23.75 = 4.9 cm (1 d.p.)','Worked example 5.7']],
   [['One side 9 cm, hypotenuse 15 cm',''],['a² + 9² = 15²',''],['a² = 225 − 81 = 144',''],['a = √144 = 12 cm','Exercise 5.5, Question 3a']],
   [['Ladder 3.50 m (hypotenuse), foot 0.91 m from the wall',''],['h² + 0.91² = 3.50²',''],['h² = 12.25 − 0.8281 = 11.4219',''],['h = √11.4219 = 3.38 m (nearest cm)','Exercise 5.5, Question 7']]];
   const P_=linePlayer(el,'#pgBox','#pgNext',D[0]);pickWire(el,'pg',i=>P_.set(D[i]));},
 datatype(el){const I=[['length of a car',0,'It is measured'],['number of doors',1,'It is counted'],['colour of a car',2,'It is a named group'],['shoe size',1,'The book calls shoe sizes discrete numerical data'],['height with a tape measure',0,'It is measured'],['height as short, average or tall',2,'Named groups, so categorical'],['manufacturer',2,'A named group'],['number of passenger seats',1,'It is counted'],['hand span',0,'It is measured']];let k=0,sc=0,t=0;
   const show=()=>{$('#dtQ',el).textContent=I[k%I.length][0];};el.addEventListener('click',e=>{const b=e.target.closest('[data-dt]');if(!b)return;const it=I[k%I.length];const ok=+b.dataset.dt===it[1];t++;if(ok)sc++;$('#dtOut',el).innerHTML=`<span style="color:${ok?COL.sage:COL.rose}">${ok?'Yes!':'Not quite.'}</span> ${it[0]}: ${['continuous','discrete','categorical'][it[1]]}. ${it[2]}.`;$('#dtScore',el).textContent=`Score: ${sc} out of ${t}`;k++;show();});show();},
 randpick(el){$('#rpGo',el).onclick=()=>{const N=Math.max(2,Math.min(100000,Math.floor(+$('#rpN',el).value||632))),K=Math.max(1,Math.min(60,Math.floor(+$('#rpK',el).value||10),N));const got=new Set(),seq=[];let rep=0;while(got.size<K){const r=1+Math.floor(Math.random()*N);if(got.has(r)){rep++;seq.push([r,1]);}else{got.add(r);seq.push([r,0]);}if(seq.length>500)break;}
   $('#rpBox',el).innerHTML=seq.map(([r,d],i)=>`<span class="fadein" style="animation-delay:${i*.03}s;padding:6px 10px;border-radius:10px;font-family:var(--mono);font-weight:700;${d?`text-decoration:line-through;color:${COL.rose}`:'box-shadow:var(--raise-s)'}">${r}</span>`).join('');$('#rpOut',el).innerHTML=`${K} people chosen from ${N}${rep?` · ${rep} repeat${rep>1?'s':''} ignored (crossed out)`:''}`;};$('#rpGo',el).click();},
 plan(el){linePlayer(el,'#pnBox','#pnNext',[['1 Ask a question','Are height and shoe size connected?'],['2 Make a prediction','Taller boys have a larger shoe size than shorter boys.'],['3 Decide the data','Height (tape measure, continuous) and shoe size (discrete)'],['4 Choose a sample','For example: random numbers from the register, or some from each year group'],['5 Do a small trial','Change the design if something doesn\'t work'],['6 Collect and generalise','Use the results to make a generalisation']]);},
 hand(el){const draw=i=>{let s=`<path d="M120 250 L118 170 Q95 150 70 110 Q62 96 76 92 Q88 90 98 108 L118 135 L116 55 Q116 40 128 40 Q140 40 140 55 L142 120 L146 35 Q147 20 160 20 Q173 20 173 35 L172 120 L178 45 Q180 30 192 31 Q204 33 203 48 L198 125 L210 70 Q213 57 225 59 Q236 62 233 76 L222 160 Q218 200 205 250 Z" fill="${COL.blush}" stroke="${COL.espresso}" stroke-width="2.5" stroke-linejoin="round"/>`;
   if(i===0)s+=`<line class="fadein" x1="72" y1="96" x2="228" y2="64" stroke="${COL.sage}" stroke-width="4"/><circle cx="72" cy="96" r="5" fill="${COL.sage}"/><circle cx="228" cy="64" r="5" fill="${COL.sage}"/>`+svgT(250,96,'span',14,COL.sage);
   else s+=`<line class="fadein" x1="160" y1="20" x2="160" y2="250" stroke="${COL.rose}" stroke-width="4"/><circle cx="160" cy="20" r="5" fill="${COL.rose}"/><circle cx="160" cy="250" r="5" fill="${COL.rose}"/>`+svgT(255,140,'wrist to the',12,COL.rose)+svgT(255,158,'middle fingertip',12,COL.rose);
   $('#hdSvg',el).innerHTML=s;};pickWire(el,'hd',draw);draw(0);},
 biasspot(el){const I=[['A library survey done in a supermarket, 09:00–12:00 on weekdays',1,'People who work during the day are missed (Worked example 6.2).'],['A survey at the library on different days and at different times',0,'A variety of people who actually use the library (Worked example 6.2).'],['100 customers on the 08:00 Monday train',1,'Biased towards people travelling to work (Check your progress Q3).'],['An online hotel survey that customers choose to fill in',1,'People with a complaint are more likely to reply (Q8).'],['Random numbers used to pick 50 people from 632',0,'Everyone has the same chance of being chosen.'],['350 questionnaires sent, only 105 returned',1,'The people who reply might all have a similar opinion (Q5).']];let k=0,sc=0,t=0;
   const show=()=>{$('#bsp',el).textContent=I[k%I.length][0];};el.addEventListener('click',e=>{const b=e.target.closest('[data-bp]');if(!b)return;const it=I[k%I.length];const ok=+b.dataset.bp===it[1];t++;if(ok)sc++;$('#bspOut',el).innerHTML=`<span style="color:${ok?COL.sage:COL.rose}">${ok?'Yes!':'Not quite.'}</span> ${it[1]?'Biased':'Fair'}: ${it[2]}`;$('#bspScore',el).textContent=`Score: ${sc} out of ${t}`;k++;show();});show();},
 propsample(el){const D=[[['Men',187],['Women',362]],[['Girls',200],['Boys',150]]];let di=0;const K=$('#ppK',el);
   const f=()=>{const [[n1,a],[n2,b]]=D[di],k=+K.value,tot=a+b,s1=Math.round(a/tot*k),s2=k-s1;const W=300;
    const bar=(y,x1,x2,l1,l2)=>`<rect x="20" y="${y}" width="${W*x1}" height="30" rx="8" fill="${COL.sage}" opacity=".75"/><rect x="${20+W*x1}" y="${y}" width="${W*x2}" height="30" rx="8" fill="${COL.rose}" opacity=".75"/>`+svgT(20+W*x1/2,y+15,l1,12,'#fff')+svgT(20+W*x1+W*x2/2,y+15,l2,12,'#fff');
    $('#ppSvg',el).innerHTML=`<text x="20" y="14" font-size="12" fill="${COL.cocoa}">Population (${tot})</text>`+bar(20,a/tot,b/tot,`${n1} ${a}`,`${n2} ${b}`)+`<text x="20" y="74" font-size="12" fill="${COL.cocoa}">Sample (${k})</text>`+bar(80,s1/k,s2/k,`${s1}`,`${s2}`);
    $('#ppOut',el).innerHTML=`${n1}: ${F(a,tot)} × ${k} = ${Math.round(a/tot*k*100)/100} ≈ ${s1}<small>${n2}: ${k} − ${s1} = ${s2}</small>`;};K.oninput=f;pickWire(el,'pp',i=>{di=i;K.value=i?30:40;f();});f();},
 biasq(el){const D=[['Do you agree that global warming is caused by humans?','If you ask people to agree with you, they might do so just to avoid conflict.','What do you think is the cause of global warming?'],['Do you think entry to this exhibition should be free?','People are likely to say yes.','What is a fair price for entry to this exhibition?'],['Are you overweight?','People won\'t want to admit it. It is too personal.','Do you weigh less than … ? (with a particular value)'],['Do you think you take enough exercise?','People might not know what "enough exercise" is.','How many times a week do you take exercise, such as walking for 30 minutes, cycling or going to a gym?'],['Do you prefer the new recipe?','It suggests the answer the questioner wants: yes.','Which drink do you prefer? (without saying which is new)']];
   const f=i=>{const [q,w,b]=D[i];$('#bqBox',el).innerHTML=`<div class="plain fadein" style="border-left:5px solid ${COL.rose}"><span class="kicker">Biased</span><b>${q}</b><span class="tiny">${w}</span></div><div class="plain fadein" style="border-left:5px solid ${COL.sage};animation-delay:.15s"><span class="kicker">Better</span><b>${b}</b></div>`;};pickWire(el,'bq',f);f(0);},
 axis(el){const D=[[['Mon men',18],['Mon women',12],['Fri men',13],['Fri women',17]],10,20],D2=[[['M 16',50],['M 17',42],['F 16',75],['F 17',92]],30,100];let di=0,zero=false;
   const f=()=>{const [bars,lo0,hi]=di?D2:D;const lo=zero?0:lo0;let s=`<line x1="40" y1="190" x2="330" y2="190" stroke="${COL.espresso}" stroke-width="2"/><line x1="40" y1="10" x2="40" y2="190" stroke="${COL.espresso}" stroke-width="2"/>`;const Y=v=>190-(v-lo)/(hi-lo)*175;
    const step=di?10:2;for(let v=lo;v<=hi;v+=(zero?(di?20:4):step))s+=`<text x="34" y="${Y(v)+4}" text-anchor="end" font-size="10" fill="${COL.cocoa}">${v}</text><line x1="40" y1="${Y(v)}" x2="330" y2="${Y(v)}" stroke="${COL.mist}" stroke-width="0.6"/>`;
    bars.forEach(([l,v],i)=>{const x=60+i*68;s+=`<rect class="fadein" x="${x}" y="${Y(v)}" width="44" height="${190-Y(v)}" rx="6" fill="${i%2?COL.rose:COL.sage}"/><text x="${x+22}" y="${Y(v)-6}" text-anchor="middle" font-size="12" font-weight="700" fill="${COL.espresso}">${v}</text><text x="${x+22}" y="205" text-anchor="middle" font-size="10" fill="${COL.cocoa}">${l}</text>`;});
    $('#axSvg',el).innerHTML=s;const [a,b]=[bars[0][1],bars[1][1]];$('#axOut',el).innerHTML=zero?`Honest: axis starts at 0.<small>${bars[0][0]} ${a} is ${Math.round(a/b*100)/100} times ${bars[1][0]} ${b}.</small>`:`Misleading: axis starts at ${lo0}.<small>The ${bars[0][0]} bar looks ${Math.round((a-lo0)/(b-lo0)*10)/10} times as tall as ${bars[1][0]}, but ${a} ÷ ${b} = ${Math.round(a/b*100)/100}.</small>`;$('#axT',el).textContent=zero?`Start the axis at ${lo0} again`:'Start the axis at 0';};
   $('#axT',el).onclick=()=>{zero=!zero;f();};pickWire(el,'ax',i=>{di=i;zero=false;f();});f();}
});

/* =================== FOUNDATIONS + 1.1 EXTRA VISUALS =================== */
const cookie=(c=COL.rose,extra='')=>`<span class="fadein" style="display:inline-block;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff6 0 18%,transparent 19%),${c};box-shadow:2px 2px 5px rgba(97,72,68,.3);${extra}"></span>`;
Object.assign(VIS,{
 share:()=>W_('share',`<div id="shPlates" style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;min-height:110px"></div><div id="shLeft" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;min-height:30px"></div><div class="readout" id="shOut"></div><div class="row" style="justify-content:center">${sl('shN',1,30,12,'Cookies')}${sl('shK',1,6,3,'Plates')}</div><div class="row" style="justify-content:center"><button class="btn primary" id="shGo">Deal them out</button></div>`,'Cookies are dealt one at a time, round and round, until there are not enough to go round again.'),
 share2:()=>VIS.share().replace('value="12"','value="14"').replace('max="6" value="3"','max="6" value="4"'),
 groups:()=>W_('groups',`<div id="grBox" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:90px"></div><div class="readout" id="grOut"></div><div class="row" style="justify-content:center">${sl('grN',2,36,12,'Total')}${sl('grG',1,9,4,'Group size')}</div>`,'Each ring is one group.'),
 factfam:()=>W_('factfam',`<svg viewBox="0 0 320 200" id="ffSvg" role="img" aria-label="Fact family triangle"></svg><div id="ffFacts" style="display:grid;gap:6px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));text-align:center"></div><div class="row" style="justify-content:center">${sl('ffA',2,12,3,'First number')}${sl('ffB',2,12,4,'Second number')}</div>`,'The top number is the product. Cover any corner and the other two tell you what it is.'),
 skip:()=>W_('skip',`<svg viewBox="0 0 340 120" id="skSvg" role="img" aria-label="Skip counting on a number line"></svg><div class="readout" id="skOut"></div><div class="row" style="justify-content:center">${sl('skD',2,12,6,'Divide by')}${sl('skQ',1,12,7,'Answer to find')}</div><div class="row" style="justify-content:center"><button class="btn primary" id="skGo">Count the jumps</button></div>`,'Count up in equal jumps until you land on the number.'),
 rules:()=>W_('rules',`<div class="row" style="justify-content:center">${['÷ 1','÷ itself','0 ÷','÷ 0','÷ 10'].map((t,i)=>`<button class="btn" data-ru="${i}" aria-pressed="${i===0}">${t}</button>`).join('')}</div><div class="readout" id="ruOut" style="min-height:4em"></div>${sl('ruN',1,90,9,'Number')}`),
 bus:()=>W_('bus',pickRow('bs',['84 ÷ 3','96 ÷ 4','125 ÷ 5','456 ÷ 6'])+`<svg viewBox="0 0 320 130" id="bsSvg" role="img" aria-label="Short division bus stop"></svg><div class="readout" id="bsOut"></div><div class="row" style="justify-content:center"><button class="btn primary" id="bsNext">Next step</button></div>`,'Divide each digit from the left. Carry any remainder to the next digit.'),
 thermo:()=>W_('thermo',`<svg viewBox="0 0 340 130" id="thSvg" role="img" aria-label="Thermometer and number line"></svg><div class="readout" id="thOut"></div>${sl('thT',-10,10,-3,'Temperature (°C)')}`,'Below zero means negative.'),
 jumps:()=>W_('jumps',`<svg viewBox="0 0 340 120" id="jpSvg" role="img" aria-label="Jumps on a number line"></svg><div class="readout" id="jpOut"></div><div class="row" style="justify-content:center">${sl('jpN',1,5,3,'Number of jumps')}${sl('jpS',-5,-1,-2,'Size of each jump')}</div>`,'Each jump of a negative number goes to the left.'),
 pattern:()=>W_('pattern',`<div id="ptBox" style="display:grid;gap:4px;max-width:360px;margin:0 auto;width:100%"></div><div class="row" style="justify-content:center"><button class="btn primary" id="ptNext">Continue the pattern</button><button class="btn" id="ptReset">Start again</button></div>`,'The answer goes up by 2 every row. Keep going below zero and the answers turn positive.'),
 signs:()=>W_('signs',`<div class="row" style="justify-content:center;gap:14px"><button class="btn" id="sgA">+</button><input class="field" id="sgX" type="number" value="5" min="0" max="12" style="width:70px"><span class="m" style="font-size:22px">×</span><button class="btn" id="sgB">−</button><input class="field" id="sgY" type="number" value="4" min="0" max="12" style="width:70px"></div><div class="readout" id="sgOut" style="font-size:24px"></div>`,'Tap the sign buttons to switch between + and −.'),
 signsdiv:()=>VIS.signs().replace('data-w="signs"','data-w="signs" data-op="div"').replace('<span class="m" style="font-size:22px">×</span>','<span class="m" style="font-size:22px">÷</span>').replace('value="5"','value="12"').replace('value="4"','value="3"'),
 countneg:()=>W_('countneg',`<div id="cnRow" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;min-height:56px"></div><div class="readout" id="cnOut"></div><div class="row" style="justify-content:center"><button class="btn" id="cnAdd">Add a −1</button><button class="btn" id="cnAdd2">Add a 2</button><button class="btn" id="cnClr">Start again</button></div>`,'Tap a number to switch its sign.'),
 zoom:()=>W_('zoom',pickRow('zm',['√2','3/8','1/3'])+`<svg viewBox="0 0 340 120" id="zmSvg" role="img" aria-label="Zooming into a number line"></svg><div class="readout" id="zmOut"></div><div class="row" style="justify-content:center"><button class="btn primary" id="zmIn">Zoom in ×10</button><button class="btn" id="zmReset">Start again</button></div>`,'Each zoom shows one more decimal place.'),
 area2:()=>W_('area2',`<svg viewBox="0 0 320 240" id="a2Svg" role="img" aria-label="A tilted square of area 2 inside a 2 by 2 square"></svg><div class="readout" id="a2Out"></div><div class="row" style="justify-content:center"><button class="btn primary" id="a2Next">Next</button></div>`,'Fold the four corner triangles in and they cover the tilted square exactly.'),
 irrline:()=>W_('irrline',`<div class="row" style="justify-content:center">${['√2','√3','√5','π','√10','∛10','√15'].map((t,i)=>`<button class="btn" data-il="${i}">${t}</button>`).join('')}</div><svg viewBox="0 0 340 130" id="ilSvg" role="img" aria-label="Number line from 0 to 4"></svg><div class="readout" id="ilOut"><small>Tap a number to place it.</small></div>`),
 sortgame:()=>W_('sortgame',`<div class="flash" id="sgCard" style="font-size:clamp(34px,7vw,56px);padding:14px"></div><div class="row" style="justify-content:center"><button class="btn primary" data-sgv="r">Rational</button><button class="btn primary" data-sgv="i" style="background:var(--sage)">Irrational</button></div><div class="readout" id="sgFb" style="min-height:3.2em"></div><div class="row" style="justify-content:center"><span class="tiny" id="sgScore"></span><button class="btn" id="sgRestart">Play again</button></div>`)
});

Object.assign(INIT,{
 share(el){const N=$('#shN',el),K=$('#shK',el);let tm=[];
  const draw=(anim)=>{tm.forEach(clearTimeout);tm=[];const n=+N.value,k=+K.value,q=Math.floor(n/k),r=n%k;
   $('#shPlates',el).innerHTML=Array.from({length:k},(_,i)=>`<div style="display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start;justify-content:center;width:${Math.max(76,Math.min(130,Math.ceil(Math.sqrt(q||1))*32+16))}px;min-height:84px;padding:10px;border-radius:50%;box-shadow:var(--press)" id="pl${i}"></div>`).join('');
   $('#shLeft',el).innerHTML='';$('#shOut',el).innerHTML='<small>Dealing…</small>';
   const finish=()=>{$('#shLeft',el).innerHTML=Array.from({length:r},()=>cookie(COL.mist)).join('');$('#shOut',el).innerHTML=`${n} ÷ ${k} = ${q}${r?` remainder ${r}`:''}<small>Each plate gets ${q}.${r?` ${r} ${r===1?'is':'are'} left over, not enough to give every plate one more. Check: ${k} × ${q} + ${r} = ${n}`:` Check: ${k} × ${q} = ${n}`}</small>`;};
   if(!anim||reduceMotion||q*k>40){for(let i=0;i<k;i++)$('#pl'+i,el).innerHTML=Array.from({length:q},()=>cookie(i%2?COL.rose:COL.taupe)).join('');finish();return;}
   for(let c=0;c<q*k;c++)tm.push(setTimeout(()=>{const i=c%k;$('#pl'+i,el).insertAdjacentHTML('beforeend',cookie(i%2?COL.rose:COL.taupe));},c*110));
   tm.push(setTimeout(finish,q*k*110+120));};
  N.oninput=K.oninput=()=>draw(false);$('#shGo',el).onclick=()=>draw(true);draw(false);},
 groups(el){const N=$('#grN',el),G=$('#grG',el);const f=()=>{const n=+N.value,g=+G.value,q=Math.floor(n/g),r=n%g;
  $('#grBox',el).innerHTML=Array.from({length:q},(_,i)=>`<span class="fadein" style="display:inline-flex;flex-wrap:wrap;gap:3px;max-width:${Math.min(g,4)*29+14}px;padding:7px;border-radius:18px;border:2px dashed ${i%2?COL.sage:COL.rose};animation-delay:${i*.06}s">${Array.from({length:g},()=>cookie(i%2?COL.sage:COL.rose,'width:22px;height:22px')).join('')}</span>`).join('')+(r?`<span style="display:inline-flex;gap:3px;align-items:center;padding:7px">${Array.from({length:r},()=>cookie(COL.mist,'width:22px;height:22px')).join('')}</span>`:'');
  $('#grOut',el).innerHTML=`${n} ÷ ${g} = ${q}${r?` remainder ${r}`:''}<small>${q} group${q===1?'':'s'} of ${g}${r?`, and ${r} left over that can't make a full group`:''}.</small>`;};N.oninput=G.oninput=f;f();},
 factfam(el){const A=$('#ffA',el),B=$('#ffB',el);const f=()=>{const a=+A.value,b=+B.value,p=a*b;
  $('#ffSvg',el).innerHTML=`<polygon points="160,20 40,180 280,180" fill="${COL.blush}" stroke="${COL.rose}" stroke-width="3" stroke-linejoin="round"/><circle cx="160" cy="58" r="30" fill="#3A2522"/><text x="160" y="66" text-anchor="middle" font-size="24" font-weight="700" font-family="JetBrains Mono" fill="#fff">${p}</text><circle cx="90" cy="150" r="26" fill="${COL.sage}"/><text x="90" y="158" text-anchor="middle" font-size="22" font-weight="700" font-family="JetBrains Mono" fill="#fff">${a}</text><circle cx="230" cy="150" r="26" fill="${COL.sage}"/><text x="230" y="158" text-anchor="middle" font-size="22" font-weight="700" font-family="JetBrains Mono" fill="#fff">${b}</text><text x="160" y="158" text-anchor="middle" font-size="22" font-family="JetBrains Mono" fill="${COL.cocoa}">×</text>`;
  $('#ffFacts',el).innerHTML=[`${a} × ${b} = ${p}`,`${b} × ${a} = ${p}`,`${p} ÷ ${a} = ${b}`,`${p} ÷ ${b} = ${a}`].map((t,i)=>`<div class="plain m" style="font-weight:700;${i>1?'background:color-mix(in srgb,var(--sage) 18%,var(--bg))':''}">${t}</div>`).join('');};A.oninput=B.oninput=f;f();},
 skip(el){const D=$('#skD',el),Q=$('#skQ',el);let tm=null;const draw=(upto)=>{const d=+D.value,q=+Q.value,n=d*q,X=v=>20+v/n*300;let h=`<line x1="20" y1="80" x2="320" y2="80" stroke="${COL.mist}" stroke-width="3"/><text x="20" y="104" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="${COL.cocoa}">0</text><text x="320" y="104" text-anchor="middle" font-size="12" font-weight="700" font-family="JetBrains Mono" fill="#3A2522">${n}</text>`;
   for(let i=0;i<upto;i++){const a=X(i*d),b=X((i+1)*d);h+=`<path class="fadein" d="M${a} 78 Q ${(a+b)/2} 38 ${b} 78" fill="none" stroke="${i%2?COL.sage:COL.rose}" stroke-width="2.5"/>${q<=12?`<text x="${b}" y="${i%2?118:104}" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="${COL.cocoa}">${(i+1)*d}</text>`:''}<text x="${(a+b)/2}" y="46" text-anchor="middle" font-size="10" font-weight="700" font-family="JetBrains Mono" fill="${COL.cocoa}">${i+1}</text>`;}
   $('#skSvg',el).innerHTML=h;$('#skOut',el).innerHTML=upto>=q?`${n} ÷ ${d} = ${q}<small>${q} jumps of ${d} land exactly on ${n}.</small>`:`What is ${n} ÷ ${d}?<small>${upto?`${upto} jump${upto>1?'s':''} so far…`:'Press the button to count up in '+d+'s.'}</small>`;};
  const go=()=>{clearInterval(tm);const q=+Q.value;let k=0;if(reduceMotion){draw(q);return;}draw(0);tm=setInterval(()=>{k++;draw(k);if(k>=q)clearInterval(tm);},380);};
  D.oninput=Q.oninput=()=>{clearInterval(tm);draw(0);};$('#skGo',el).onclick=go;draw(0);},
 rules(el){let k=0;const N=$('#ruN',el);const f=()=>{const n=+N.value;const R=[[`${n} ÷ 1 = ${n}`,`Sharing ${n} between 1 person: they get all ${n}.`],[`${n} ÷ ${n} = 1`,`Sharing ${n} between ${n} people: everyone gets 1.`],[`0 ÷ ${n} = 0`,`Sharing nothing between ${n} people: everyone gets nothing.`],[`${n} ÷ 0 = ?`,`No answer. You can't share ${n} things between nobody. Calculators show an error.`],[`${n} ÷ 10 = ${n/10}`,`The digits move one place to the right.`]];
  $('#ruOut',el).innerHTML=`<span class="fadein">${R[k][0]}</span><small>${R[k][1]}</small>`;$$('[data-ru]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ru===k));};
  N.oninput=f;el.addEventListener('click',e=>{const b=e.target.closest('[data-ru]');if(b){k=+b.dataset.ru;f();}});f();},
 bus(el){const D=[[84,3],[96,4],[125,5],[456,6]];let k=0,st=0;
  const f=()=>{const [n,d]=D[k];const dg=String(n).split('').map(Number);let carry=0;const out=[],carries=[],lines=[];
   dg.forEach((x,i)=>{const cur=carry*10+x;const q=Math.floor(cur/d);carry=cur%d;out.push(q);carries.push(carry);lines.push(`${cur} ÷ ${d} = ${q}${carry?` remainder ${carry}, carry the ${carry}`:''}`);});
   const X=i=>110+i*44;let h=`<text x="70" y="88" text-anchor="middle" font-size="30" font-family="JetBrains Mono" fill="#3A2522">${d}</text><path d="M88 56 V100 M88 56 H${X(dg.length-1)+30}" stroke="#3A2522" stroke-width="3" fill="none"/>`;
   dg.forEach((x,i)=>{h+=`<text x="${X(i)}" y="88" text-anchor="middle" font-size="30" font-family="JetBrains Mono" fill="${COL.cocoa}">${x}</text>`;if(i<st){h+=`<text class="fadein" x="${X(i)}" y="44" text-anchor="middle" font-size="30" font-weight="700" font-family="JetBrains Mono" fill="${COL.sage}">${out[i]}</text>`;if(carries[i]&&i+1<dg.length)h+=`<text class="fadein" x="${X(i+1)-17}" y="76" text-anchor="middle" font-size="15" font-weight="700" font-family="JetBrains Mono" fill="${COL.rose}">${carries[i]}</text>`;}});
   $('#bsSvg',el).innerHTML=h;
   const ans=+out.join('');$('#bsOut',el).innerHTML=st===0?`${n} ÷ ${d}<small>Start with the first digit.</small>`:st<=dg.length?`${lines[st-1]}<small>${st<dg.length?'Next digit…':'Read the answer along the top.'}</small>`:'';
   if(st>dg.length)$('#bsOut',el).innerHTML=`${n} ÷ ${d} = ${ans}<small>Check: ${d} × ${ans} = ${d*ans}</small>`;
   $('#bsNext',el).textContent=st>dg.length?'Start again':'Next step';$$('[data-bs]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.bs===k));};
  $('#bsNext',el).onclick=()=>{const L=String(D[k][0]).length;st=st>L?0:st+1;f();};el.addEventListener('click',e=>{const b=e.target.closest('[data-bs]');if(b){k=+b.dataset.bs;st=0;f();}});f();},
 thermo(el){const T=$('#thT',el);const f=()=>{const t=+T.value,X=v=>30+(v+10)/20*280;let h=`<line x1="30" y1="70" x2="310" y2="70" stroke="${COL.mist}" stroke-width="3"/>`;
  for(let v=-10;v<=10;v+=2)h+=`<line x1="${X(v)}" y1="62" x2="${X(v)}" y2="78" stroke="${v===0?'#3A2522':COL.taupe}" stroke-width="${v===0?3:1.5}"/><text x="${X(v)}" y="98" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="${COL.cocoa}">${ns(v)}</text>`;
  h+=`<rect x="30" y="60" width="${X(0)-30}" height="20" fill="${COL.blush}" opacity=".5" rx="6"/><text x="${(30+X(0))/2}" y="40" text-anchor="middle" font-size="12" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">negative</text><text x="${(X(0)+310)/2}" y="40" text-anchor="middle" font-size="12" fill="${COL.cocoa}" font-family="Atkinson Hyperlegible">positive</text><circle class="fadein" cx="${X(t)}" cy="70" r="10" fill="${t<0?COL.rose:t>0?COL.sage:'#3A2522'}"/>`;
  $('#thSvg',el).innerHTML=h;$('#thOut',el).innerHTML=`${ns(t)} °C<small>${t<0?`${-t} degrees below zero. It is to the left of 0.`:t>0?`${t} degrees above zero.`:'Exactly zero: neither positive nor negative.'}</small>`;};T.oninput=f;f();},
 jumps(el){const N=$('#jpN',el),Sz=$('#jpS',el);const f=()=>{const n=+N.value,s=+Sz.value,end=n*s,lo=Math.min(end,-1)-1,X=v=>20+(v-lo)/(2-lo)*300;
  let h=`<line x1="20" y1="80" x2="320" y2="80" stroke="${COL.mist}" stroke-width="3"/>`;for(let v=lo;v<=2;v++)h+=`<line x1="${X(v)}" y1="74" x2="${X(v)}" y2="86" stroke="${v===0?'#3A2522':COL.taupe}" stroke-width="${v===0?2.5:1.2}"/>${(v%2===0||lo>-12)?`<text x="${X(v)}" y="104" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="${COL.cocoa}">${ns(v)}</text>`:''}`;
  for(let i=0;i<n;i++){const a=X(i*s),b=X((i+1)*s);h+=`<path class="fadein" style="animation-delay:${i*.18}s" d="M${a} 78 Q ${(a+b)/2} 30 ${b} 78" fill="none" stroke="${COL.rose}" stroke-width="2.6"/><text x="${(a+b)/2}" y="40" text-anchor="middle" font-size="10" font-weight="700" font-family="JetBrains Mono" fill="${COL.cocoa}">${ns(s)}</text>`;}
  $('#jpSvg',el).innerHTML=h;$('#jpOut',el).innerHTML=`${n} × ${nb(s)} = ${ns(end)}<small>${Array(n).fill(nb(s)).join(' + ')} = ${ns(end)}</small>`;};N.oninput=Sz.oninput=f;f();},
 pattern(el){let k=4;const f=()=>{const rows=[];for(let a=3;a>=3-k+1;a--)rows.push(a);
  $('#ptBox',el).innerHTML=rows.map((a,i)=>{const p=a*-2;return `<div class="${i===rows.length-1?'fadein':''}" style="display:grid;grid-template-columns:1fr auto;align-items:center;padding:6px 12px;border-radius:12px;${a<0?'background:color-mix(in srgb,var(--sage) 20%,var(--bg))':''}"><span class="m" style="font-size:18px">${nb(a)} × (${MI}2) = <b>${ns(p)}</b></span><span class="tiny">${i?'↑ 2 more':''}</span></div>`;}).join('');
  $('#ptNext',el).disabled=k>=8;};$('#ptNext',el).onclick=()=>{k++;f();};$('#ptReset',el).onclick=()=>{k=4;f();};f();},
 signs(el){const div=el.dataset.op==='div';let sa=1,sb=-1;const A=$('#sgA',el),B=$('#sgB',el),X=$('#sgX',el),Y=$('#sgY',el);
  const f=()=>{A.textContent=sa>0?'+':MI;B.textContent=sb>0?'+':MI;const x=Math.abs(Math.round(+X.value)),y=Math.abs(Math.round(+Y.value));const a=sa*x,b=sb*y;
   if(div&&y===0){$('#sgOut',el).innerHTML='<small>You can\'t divide by 0.</small>';return;}
   const same=sa===sb;const mag=div?x/y:x*y;const res=(same?1:-1)*mag;
   $('#sgOut',el).innerHTML=`${nb(a)} ${div?'÷':'×'} ${nb(b)} = <span style="color:${res<0?COL.rose:COL.sage}">${ns(r2(res))}</span><small>${div?`${x} ÷ ${y} = ${r2(mag)}`:`${x} × ${y} = ${mag}`}. The signs are ${same?'the same, so the answer is positive':'different, so the answer is negative'}.</small>`;};
  A.onclick=()=>{sa=-sa;f();};B.onclick=()=>{sb=-sb;f();};X.oninput=Y.oninput=f;f();},
 countneg(el){let nums=[-2,-3,-1];const f=()=>{$('#cnRow',el).innerHTML=nums.map((n,i)=>`<button class="btn" data-cni="${i}" style="font-family:var(--mono);font-size:18px;${n<0?'background:var(--bad-soft)':''}">${nb(n)}</button>`).join('<span style="font-weight:700">×</span>');
  const negs=nums.filter(n=>n<0).length,prod=nums.reduce((a,b)=>a*b,1);
  $('#cnOut',el).innerHTML=nums.length?`= ${ns(prod)}<small>${negs} negative${negs===1?'':'s'}: ${negs%2?'odd, so the answer is negative':'even, so the answer is positive'}.</small>`:'<small>Add some numbers.</small>';};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-cni]');if(b){nums[+b.dataset.cni]*=-1;f();}});
  $('#cnAdd',el).onclick=()=>{if(nums.length<6){nums.push(-1);f();}};$('#cnAdd2',el).onclick=()=>{if(nums.length<6){nums.push(2);f();}};$('#cnClr',el).onclick=()=>{nums=[-2,-3,-1];f();};f();},
 zoom(el){const N=[['√2','1.41421356237309504880168872420969807856967187537694'],['3/8','0.375'],['1/3','0.33333333333333333333333333333333333333333333333333']];let k=0,z=0;
  const f=()=>{const [lab,dec]=N[k];const ip=dec.split('.')[0],fr=dec.split('.')[1];const shown=fr.slice(0,z);const lo=ip+(z?'.'+shown:'');const step=Math.pow(10,-z);const nextDigit=fr[z];const exact=fr.length<=z;
   let h=`<line x1="20" y1="70" x2="320" y2="70" stroke="${COL.mist}" stroke-width="3"/>`;
   for(let i=0;i<=10;i++){const x=20+i*30;h+=`<line x1="${x}" y1="${i%5?64:58}" x2="${x}" y2="${i%5?76:82}" stroke="${COL.taupe}" stroke-width="${i%5?1.2:2}"/>`;}
   const fmt=v=>v.toFixed(z);const loN=+lo;h+=`<text x="20" y="102" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="${COL.cocoa}">${fmt(loN)}</text><text x="320" y="102" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="${COL.cocoa}">${fmt(loN+step)}</text>`;
   let pos;if(exact)pos=20;else{const restDigits=fr.slice(z,z+6).padEnd(6,'0');pos=20+(+('0.'+restDigits))*300;}
   h+=`<circle class="fadein" cx="${pos}" cy="70" r="9" fill="${k===0?COL.rose:COL.sage}"/><text x="${pos}" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="#3A2522" font-family="JetBrains Mono">${lab}</text>`;
   $('#zmSvg',el).innerHTML=h;
   const digits=ip+'.'+fr.slice(0,z+1);
   $('#zmOut',el).innerHTML=exact?`${lab} = ${dec} exactly<small>It landed right on a mark. The decimal stops: rational.</small>`:`${lab} = ${digits}…<small>${z===0?'It is between '+ip+' and '+(+ip+1)+'.':`Zoom ${z}: between ${fmt(loN)} and ${fmt(loN+step)}. Next digit: ${nextDigit}.`} ${k===2&&z>1?'The 3s keep repeating: rational.':k===0&&z>2?'Still not landing, and no repeating pattern.':''}</small>`;
   $('#zmIn',el).disabled=exact||z>=12;$$('[data-zm]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.zm===k));};
  $('#zmIn',el).onclick=()=>{z++;f();};$('#zmReset',el).onclick=()=>{z=0;f();};el.addEventListener('click',e=>{const b=e.target.closest('[data-zm]');if(b){k=+b.dataset.zm;z=0;f();}});f();},
 area2(el){let st=0;const f=()=>{const s=80,x0=80,y0=30;let h=`<rect x="${x0}" y="${y0}" width="${2*s}" height="${2*s}" fill="none" stroke="${COL.mist}" stroke-width="2"/><line x1="${x0+s}" y1="${y0}" x2="${x0+s}" y2="${y0+2*s}" stroke="${COL.mist}" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="${x0}" y1="${y0+s}" x2="${x0+2*s}" y2="${y0+s}" stroke="${COL.mist}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  const M=[[x0+s,y0],[x0+2*s,y0+s],[x0+s,y0+2*s],[x0,y0+s]];
  if(st>=1)h+=`<polygon class="fadein" points="${M.map(p=>p.join(',')).join(' ')}" fill="${COL.blush}" stroke="${COL.rose}" stroke-width="3"/>`;
  if(st>=2){const C=[[x0,y0],[x0+2*s,y0],[x0+2*s,y0+2*s],[x0,y0+2*s]];C.forEach((c,i)=>{const a=M[(i+3)%4],b=M[i];h+=`<polygon class="fadein" style="animation-delay:${i*.12}s" points="${c.join(',')} ${b.join(',')} ${a.join(',')}" fill="${COL.sage}" opacity=".55"/>`;});}
  if(st>=3)h+=`<line class="fadein" x1="${M[0][0]}" y1="${M[0][1]}" x2="${M[1][0]}" y2="${M[1][1]}" stroke="#3A2522" stroke-width="4"/><text x="${(M[0][0]+M[1][0])/2+14}" y="${(M[0][1]+M[1][1])/2-6}" font-size="16" font-weight="700" fill="#3A2522" font-family="JetBrains Mono">√2</text>`;
  h+=`<text x="${x0+s}" y="${y0+2*s+24}" text-anchor="middle" font-size="13" fill="${COL.cocoa}" font-family="JetBrains Mono">2</text><text x="${x0-14}" y="${y0+s+4}" text-anchor="middle" font-size="13" fill="${COL.cocoa}" font-family="JetBrains Mono">2</text>`;
  $('#a2Svg',el).innerHTML=h;
  const T=['The big square is 2 by 2, so its area is 4.<small>Press Next.</small>','Join the middles of the sides to make a tilted square.<small>How big is it?</small>','The four green corner triangles are exactly the same size as the four halves of the tilted square.<small>So the tilted square is half of 4: its area is 2.</small>','A square with area 2 has side √2 = 1.41421356…<small>A length you can draw exactly, but no fraction is equal to it.</small>'];
  $('#a2Out',el).innerHTML=T[st];$('#a2Next',el).textContent=st<3?'Next':'Start again';};$('#a2Next',el).onclick=()=>{st=st<3?st+1:0;f();};f();},
 irrline(el){const N=[['√2',Math.SQRT2,'1 and 2, because 1² = 1 and 2² = 4'],['√3',Math.sqrt(3),'1 and 2, because 1² = 1 and 2² = 4'],['√5',Math.sqrt(5),'2 and 3, because 2² = 4 and 3² = 9'],['π',Math.PI,'3 and 4. π = 3.141592…'],['√10',Math.sqrt(10),'3 and 4, because 3² = 9 and 4² = 16'],['∛10',Math.cbrt(10),'2 and 3, because 2³ = 8 and 3³ = 27'],['√15',Math.sqrt(15),'3 and 4, because 3² = 9 and 4² = 16']];const placed=new Set();
  const X=v=>20+v/4*300;const f=last=>{let h=`<line x1="20" y1="80" x2="320" y2="80" stroke="${COL.mist}" stroke-width="3"/>`;for(let v=0;v<=4;v++)h+=`<line x1="${X(v)}" y1="70" x2="${X(v)}" y2="90" stroke="#3A2522" stroke-width="2"/><text x="${X(v)}" y="110" text-anchor="middle" font-size="13" font-weight="700" font-family="JetBrains Mono" fill="#3A2522">${v}</text>`;
   let row=0;[...placed].sort((a,b)=>N[a][1]-N[b][1]).forEach((i,j)=>{const [l,v]=N[i];const y=j%2?36:56;h+=`<line x1="${X(v)}" y1="${y+6}" x2="${X(v)}" y2="78" stroke="${COL.rose}" stroke-width="1.5"/><circle cx="${X(v)}" cy="80" r="5" fill="${i===last?'#3A2522':COL.rose}"/><text x="${X(v)}" y="${y}" text-anchor="middle" font-size="13" font-weight="700" font-family="JetBrains Mono" fill="${i===last?'#3A2522':COL.cocoa}">${l}</text>`;});
   $('#ilSvg',el).innerHTML=h;if(last!=null){const [l,v,why]=N[last];$('#ilOut',el).innerHTML=`${l} ≈ ${v.toFixed(4)}…<small>Between ${why}.</small>`;}};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-il]');if(!b)return;const i=+b.dataset.il;placed.add(i);b.setAttribute('aria-pressed','true');f(i);});f();},
 sortgame(el){const C=[[SQ(9),'r','√9 = 3, an integer'],[SQ(7),'i','7 is not a square number'],[MX(9,3,4),'r','a fraction: 9¾ = 9.75'],[MI+'26','r','an integer'],['0.333…','r','the 3s repeat, so it is ⅓'],[SQ(200),'i','200 is not a square number'],[F(23,8),'r','a fraction'],[CR(343),'r','∛343 = 7, because 7³ = 343'],['π','i','π never stops and never repeats'],[SQ('1.21'),'r','√1.21 = 1.1'],[CR(45),'i','45 is not a cube number'],['18.4545…','r','the 45 repeats, so it is 18 5/11'],[MI+SQ('2.25'),'r','√2.25 = 1.5, so this is −1.5'],[SQ(160),'i','160 is not a square number']];
  let order=[],pos=0,score=0,locked=false;const start=()=>{order=shuffle(C.map((c,i)=>i)).slice(0,10);pos=0;score=0;locked=false;show();};
  const show=()=>{if(pos>=order.length){$('#sgCard',el).innerHTML=`${score} / ${order.length}`;$('#sgFb',el).innerHTML=score===order.length?'Perfect sorting!':'<small>Play again to beat your score.</small>';$('#sgScore',el).textContent='';$$('[data-sgv]',el).forEach(b=>b.disabled=true);return;}
   $$('[data-sgv]',el).forEach(b=>b.disabled=false);$('#sgCard',el).innerHTML=`<span class="fadein" style="display:inline-block">${C[order[pos]][0]}</span>`;$('#sgFb',el).innerHTML='<small>Is this number rational or irrational?</small>';$('#sgScore',el).textContent=`Card ${pos+1} of ${order.length} · score ${score}`;locked=false;};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-sgv]');if(!b||locked||pos>=order.length)return;locked=true;const c=C[order[pos]];const ok=b.dataset.sgv===c[1];if(ok)score++;
   $('#sgFb',el).innerHTML=`<span style="color:${ok?COL.sage:COL.rose}">${ok?'Correct!':'Not quite.'}</span> ${c[1]==='r'?'Rational':'Irrational'}<small>${c[2]}.</small>`;setTimeout(()=>{pos++;show();},reduceMotion?600:1500);});
  $('#sgRestart',el).onclick=start;start();}
});

/* =================== GAMES (Foundations) =================== */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function mcOpts(ans,spread=4,extra=[]){const s=new Set([ans,...extra.filter(x=>x!==ans)]);let g=0;while(s.size<4&&g++<60){const d=rnd(1,spread)*(Math.random()<.5?-1:1);s.add(ans+d);}return shuffle([...s].slice(0,4));}
const GAMES=[
 {id:'dash',name:'Division Dash',icon:'⚡',desc:'Answer as many division facts as you can in 60 seconds.',timed:60,levels:['Easy: ÷ 2, 5, 10','Medium: up to 10 × 10','Hard: up to 12 × 12'],
  gen(l){const ds=l===0?[2,5,10]:l===1?[2,3,4,5,6,7,8,9,10]:[3,4,6,7,8,9,11,12];const d=ds[rnd(0,ds.length-1)],q=rnd(2,l===2?12:10);const n=d*q;return {q:`${n} ÷ ${d}`,ans:q,opts:mcOpts(q,3,[q+1,q-1].filter(x=>x>0)),why:`${d} × ${q} = ${n}`};}},
 {id:'cookie',name:'Cookie Share',icon:'🍪',desc:'Share the cookies fairly. Some rounds have leftovers.',rounds:10,levels:['No leftovers','With leftovers'],
  gen(l){const k=rnd(2,6),q=rnd(2,7),r=l===0?0:rnd(0,k-1),n=k*q+r;const lab=(a,b)=>b?`${a} each, ${b} left`:`${a} each`;
   const c=[[q+1,r],[q-1,r],[q,(r+1)%k],[q+1,0],[q,r?0:1],[q+2,r]].filter(o=>o[0]>0&&o[1]<k).map(o=>lab(o[0],o[1]));const ans=lab(q,r);const others=[...new Set(c)].filter(x=>x!==ans).slice(0,3);
   return {q:`<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:360px;margin:0 auto 8px">${Array.from({length:n},()=>cookie(COL.rose,'width:20px;height:20px')).join('')}</div><div style="font-size:clamp(20px,4vw,28px)">${n} cookies shared between ${k} plates</div>`,ans,opts:shuffle([ans,...others]),why:`${k} × ${q}${r?` + ${r}`:''} = ${n}`};}},
 {id:'snap',name:'Sign Snap',icon:'±',desc:'Positive or negative? Decide fast. 30 seconds.',timed:30,levels:['Two numbers','Three numbers'],
  gen(l){const k=l===0?2:3;const nums=Array.from({length:k},()=>rnd(1,9)*(Math.random()<.5?-1:1));const p=nums.reduce((a,b)=>a*b,1);const negs=nums.filter(n=>n<0).length;
   return {q:nums.map(nb).join(' × '),ans:p>0?'Positive':'Negative',opts:['Positive','Negative'],why:`${negs} negative${negs===1?'':'s'}, so ${p>0?'positive':'negative'}: ${ns(p)}`};}},
 {id:'climb',name:'Negative Number Climb',icon:'⛰',desc:'Get each answer right to climb the mountain. 10 steps to the top.',rounds:10,levels:['Multiply','Multiply and divide'],
  gen(l){const a=rnd(2,9)*(Math.random()<.5?-1:1),b=rnd(2,9)*(Math.random()<.5?-1:1);if(l===1&&Math.random()<.5){const p=a*b;return {q:`${nb(p)} ÷ ${nb(b)}`,ans:a,opts:mcOpts(a,2,[-a]),why:`${nb(b)} × ${nb(a)} = ${ns(p)}`};}
   const p=a*b;return {q:`${nb(a)} × ${nb(b)}`,ans:p,opts:mcOpts(p,3,[-p,a+b].filter(x=>x!==p)),why:`${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(p)}, and the signs are ${(a<0)===(b<0)?'the same, so positive':'different, so negative'}`};}}
];
let GM=null;
function renderGames(){if(!S.games)S.games={};
 if(!GM)return `<div class="thead"><div class="eyebrow">Foundations · Games</div><h2>Games</h2><p class="meta">Short games to make division and negative numbers feel easy. Your best scores are saved.</p></div>
  <div class="lgrid">${GAMES.map(g=>`<div class="card"><div style="font-size:34px">${g.icon}</div><b class="ltitle">${g.name}</b><p class="tiny">${g.desc}</p><div class="row">${g.levels.map((lv,i)=>`<button class="btn ${i===0?'primary':''}" data-gstart="${g.id}" data-glv="${i}">${lv}</button>`).join('')}</div><span class="tiny">${g.levels.map((lv,i)=>{const b=S.games[g.id+i];return b!=null?`Best (${lv.split(':')[0]}): ${b}`:''}).filter(Boolean).join(' · ')||'No best score yet'}</span></div>`).join('')}</div>`;
 const g=GAMES.find(x=>x.id===GM.id);
 if(GM.over){const b=S.games[g.id+GM.lv];return `<div class="thead"><div class="eyebrow">${g.name}</div><h2>${GM.score>=b&&GM.score>0?'New best score!':'Well done'}</h2></div><div class="card empty"><div class="score">${GM.score}${g.rounds?' / '+g.rounds:''}</div><p>${g.timed?`correct answers in ${g.timed} seconds`:''}${g.id==='climb'?(GM.score===g.rounds?' You reached the top!':''):''}</p><p class="tiny">Best: ${b}</p><div class="row" style="justify-content:center"><button class="btn primary" data-gstart="${g.id}" data-glv="${GM.lv}">Play again</button><button class="btn" data-gquit>All games</button></div></div>`;}
 const r=GM.cur;
 return `<div class="thead"><div class="eyebrow">${g.name} · ${g.levels[GM.lv]}</div><h2>${g.timed?`<span id="gTime">${GM.left}</span> s`:`Question ${GM.n+1} of ${g.rounds}`}</h2></div>
  ${g.id==='climb'?`<svg viewBox="0 0 320 70" aria-hidden="true" style="display:block;width:100%;max-width:420px;margin:0 auto"><path d="M10 64 L160 8 L310 64Z" fill="${COL.blush}"/>${Array.from({length:10},(_,i)=>`<circle cx="${20+i*14.2}" cy="${60-i*5.4}" r="4" fill="${i<GM.score?COL.sage:COL.mist}"/>`).join('')}<circle cx="${20+GM.score*14.2}" cy="${60-GM.score*5.4-8}" r="6" fill="#3A2522"/></svg>`:`<div class="qprog"><i style="width:${g.timed?GM.left/g.timed*100:GM.n/g.rounds*100}%"></i></div>`}
  <div class="card"><div class="flash" style="font-size:clamp(28px,7vw,52px);padding:10px">${r.q}</div><div class="opts">${r.opts.map(o=>`<button class="opt" data-gans="${esc(String(o))}" ${GM.fb?'disabled':''} ${GM.fb&&String(o)===String(r.ans)?'style="outline:2px solid var(--sage)"':''}>${typeof o==='number'?ns(o):o}</button>`).join('')}</div>
  ${GM.fb?`<div class="fb ${GM.fb==='ok'?'good':'bad'}"><b>${GM.fb==='ok'?'Correct!':'Not quite.'}</b> ${r.why}</div>`:''}
  <div class="row" style="justify-content:space-between"><span class="tiny">Score: ${GM.score}</span><button class="btn" data-gquit>Stop</button></div></div>`;}
function gNext(){const g=GAMES.find(x=>x.id===GM.id);GM.cur=g.gen(GM.lv);GM.fb=null;}
function gEnd(){const g=GAMES.find(x=>x.id===GM.id);clearInterval(GM.tm);GM.over=true;const k=g.id+GM.lv;if(S.games[k]==null||GM.score>S.games[k])S.games[k]=GM.score;save();render();}
document.addEventListener('click',e=>{
 const st=e.target.closest('[data-gstart]');if(st){if(GM)clearInterval(GM.tm);const g=GAMES.find(x=>x.id===st.dataset.gstart);GM={id:g.id,lv:+st.dataset.glv,score:0,n:0,left:g.timed||0,over:false};gNext();
  if(g.timed)GM.tm=setInterval(()=>{if(!GM||GM.over){return;}GM.left--;const t=$('#gTime');if(t)t.textContent=GM.left;const bar=$('.qprog i');if(bar)bar.style.width=(GM.left/g.timed*100)+'%';if(GM.left<=0)gEnd();},1000);
  render();return;}
 if(e.target.closest('[data-gquit]')){if(GM)clearInterval(GM.tm);GM=null;render();return;}
 const an=e.target.closest('[data-gans]');if(an&&GM&&!GM.fb&&!GM.over){const g=GAMES.find(x=>x.id===GM.id);const ok=an.dataset.gans===String(GM.cur.ans);if(ok)GM.score++;
  if(g.timed){if(ok){gNext();render();}else{GM.fb='bad';render();setTimeout(()=>{if(GM&&!GM.over){gNext();render();}},1200);}return;}
  GM.fb=ok?'ok':'bad';GM.n++;render();setTimeout(()=>{if(!GM||GM.over)return;if(GM.n>=g.rounds)gEnd();else{gNext();render();}},ok?900:1700);}
});

/* =================== STATE FOR THE CURRENT CHAPTER =================== */
let CUR=1,TOPICS,KEYWORDS,CYP,QUIZ,CHD,QZ=null;
const qb=()=>S.quiz[CUR]?S.quiz[CUR].best:null;
function useChapter(n){if(!CHAPTERS_DATA[n])n=1;CUR=n;CHD=CHAPTERS_DATA[n];TOPICS=CHD.topics;KEYWORDS=CHD.kw;CYP=CHD.cyp;QUIZ=CHD.quiz;S.ch=n;if(!S.sec[n])S.sec[n]=TOPICS[0].id;QZ=null;}
if(!S.later)S.later={};

/* =================== RENDER: chapter =================== */
const SECS={games:{id:'games',label:'Games',num:'▶'},cards:{id:'cards',label:'Key word cards',num:'Aa'},cyp:{id:'cyp',label:'Check your progress',num:'✓'},quiz:{id:'quiz',label:'Mixed quiz',num:'?'},papers:{id:'papers',label:'Past papers',num:'P'}};
const sectionsList=()=>[...TOPICS.map(t=>({id:t.id,label:t.title,num:/\.0$/.test(t.id)?'★':t.id})),...(CHD.sections||['cards','cyp','quiz','papers']).map(k=>SECS[k])];
const chName=n=>n===0?'Foundations':'Chapter '+n;
function topicProg(t){let d=0;t.steps.forEach((s,i)=>{if(S.done[t.id+'-'+i])d++;});return d/t.steps.length;}
function chapterPct(){const parts=TOPICS.map(topicProg);parts.push(KEYWORDS.filter(w=>S.cards[w.id]==='known').length/KEYWORDS.length);parts.push(qb()!=null?qb()/10:0);return Math.round(parts.reduce((a,b)=>a+b,0)/parts.length*100);}
function renderPills(){
 $('#pills').innerHTML=sectionsList().map(s=>{let p=null;const t=TOPICS.find(x=>x.id===s.id);if(t)p=topicProg(t);
  if(s.id==='cards')p=KEYWORDS.filter(w=>S.cards[w.id]==='known').length/KEYWORDS.length;
  if(s.id==='quiz'&&qb()!=null)p=qb()/10;
  return `<button class="pill" data-sec="${s.id}" aria-current="${S.sec[CUR]===s.id}"><span class="num">${s.num}</span>${s.label}${p!=null?`<span class="bar"><i style="width:${Math.round(p*100)}%"></i></span>`:''}</button>`}).join('');
 const pct=chapterPct();$('#ringArc').setAttribute('stroke-dasharray',`${(pct/100*100.5).toFixed(1)} 100.5`);$('#ringTxt').textContent=pct+'%';
}
const fbHtml=(ok,why)=>`<div class="fb ${ok?'good':'bad'}"><b>${ok?'Correct.':'Not quite.'}</b> ${why}</div>`;
function checkHtml(key,c){const done=S.checks[key];
 return `<div class="check" data-key="${key}"><div class="tag">Quick check</div><div class="q">${c.q}</div>
 <div class="opts">${c.opts.map((o,i)=>{let cls='';if(done!=null){if(i===c.ans)cls='right';else if(i===done)cls='wrong';}return `<button class="opt ${cls}" data-i="${i}" ${done!=null?'disabled':''}>${o}</button>`}).join('')}</div>
 ${done!=null?fbHtml(done===c.ans,c.why)+`<div class="rowend"><button class="clearbtn" data-clearcheck="${key}">${CLR}Clear and try again</button></div>`:''}</div>`;}
const CLR=`<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const laterBtn=k=>{const on=!!S.later[k];return `<button class="laterbtn" data-later="${k}" aria-pressed="${on}"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>${on?'Marked to study later':'Study again later'}</span></button>`;};
function bqHtml(k,p,q,a){return `<div class="bqi"><div class="qh"><span class="pg">${p}</span></div><div class="qt">${q}</div>
 <textarea id="bq-${k}" data-bq="${k}" placeholder="Type your answer here">${esc(S.bq[k]||'')}</textarea>
 <div class="rowend"><button class="reveal-btn" data-rev aria-expanded="false">Show the answer</button><button class="clearbtn" data-clearbq="${k}">${CLR}Clear</button></div><div class="ans" hidden><span>Answer from the course</span><div>${a}</div></div></div>`;}
function renderTopic(t){
 let firstOpen=t.steps.findIndex((s,i)=>!S.done[t.id+'-'+i]);if(firstOpen<0)firstOpen=t.steps.length;
 let h=`<div class="thead"><div class="eyebrow">${/\.0$/.test(t.id)?'Before you start':'Topic '+t.id} · ${t.src}${CHD.extra?' · extra practice, not from the book':''}</div><h2>${t.title}</h2></div>
 <div class="intro"><div class="card"><div class="kicker">In this topic you will</div><ul class="goals">${t.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div>
 <div class="card hook"><h3>Think about this</h3><p>${t.hook.q}</p><button class="reveal-btn" data-rev aria-expanded="false">Think first, then tap to see</button><p class="reveal-text" hidden>${t.hook.a}</p></div>
 <div class="card big"><h3>The big idea</h3><p>${t.big}</p></div></div>`;
 t.steps.forEach((s,i)=>{if(i>firstOpen)return;const media=s.vis&&VIS[s.vis]?VIS[s.vis]():'';
  h+=`<article class="card step ${s.refresh?'refresh':''}" id="st-${t.id}-${i}"><div class="${media?'split':'txt'}"><div class="body"><div class="stepbar"><span class="sno">Step ${i+1} of ${t.steps.length}</span>${s.refresh?'<span class="rtag">Refresher</span>':''}${laterBtn(t.id+'-'+i)}</div><h3>${s.t}</h3>${s.body}</div>${media?`<div class="media">${media}</div>`:''}</div>${checkHtml(t.id+'-'+i,s.check)}</article>`;});
 if(firstOpen<t.steps.length-1){const left=t.steps.length-firstOpen-1;h+=`<div class="card locked">Answer the quick check above to open step ${firstOpen+2}. ${left} more step${left>1?'s':''} to go in this topic.</div>`;}
 if(firstOpen>=t.steps.length){
  h+=`<div class="card"><div class="kicker">Watch out for these mistakes</div><div class="mist">${t.mistakes.map(m=>`<div class="mrow"><div class="w"><span>Common mistake</span>${m[0]}</div><div class="r"><span>Actually</span>${m[1]}</div></div>`).join('')}</div></div>
  ${t.bq.length?`<div class="card"><div class="kicker">Questions from your book</div><p class="meta">Try each question first. Write your answer, then tap to compare it with the course's answer.</p><div class="bq">${t.bq.map((q,i)=>bqHtml(t.id+'-'+i,q.p,q.q,q.a)).join('')}</div></div>`:''}`;
  if(t.checklist.length)h+=`<div class="card"><div class="kicker">Can you do these? (the topic's goals)</div><div class="checklist">${t.checklist.map((c,i)=>{const k=t.id+'-'+i;return `<label><input type="checkbox" data-cl="${k}" ${S.cl[k]?'checked':''}> ${c}</label>`}).join('')}</div></div>`;
  const ni=TOPICS.indexOf(t)+1;h+=`<div class="row" style="justify-content:flex-end"><button class="btn primary" data-go="${ni<TOPICS.length?TOPICS[ni].id:'cards'}">${ni<TOPICS.length?'Next: '+(TOPICS[ni].id)+' '+TOPICS[ni].title:'Next: Key word cards'} →</button></div>`;}
 return h;}
function renderCards(){const order=[...KEYWORDS].sort((a,b)=>(S.cards[a.id]==='known')-(S.cards[b.id]==='known'));const known=KEYWORDS.filter(w=>S.cards[w.id]==='known').length;
 return `<div class="thead"><div class="eyebrow">${chName(CUR)} · Key words</div><h2>Key word cards</h2><p class="meta">Tap a card to flip it, then mark it "Got it" or "Not yet". Cards you haven't got yet move to the front. ${known} of ${KEYWORDS.length} marked as got it.</p></div>
 <div class="cards">${order.map(w=>{const st=S.cards[w.id]||'';return `<div class="cardwrap"><button class="flip ${st}" data-flip aria-label="Flip the card for ${esc(w.t)}"><div class="in"><div class="f"><small>Topic ${w.topic}</small><strong>${w.t}</strong><small>Tap to flip</small></div><div class="b">${w.d}</div></div></button><div class="row" style="justify-content:center"><button class="btn" data-mark="${w.id}" data-v="unsure">Not yet</button><button class="btn" data-mark="${w.id}" data-v="known">Got it</button></div></div>`}).join('')}</div>`;}
function renderCyp(){return `<div class="thead"><div class="eyebrow">${chName(CUR)} · End of chapter</div><h2>Check your progress</h2><p class="meta">These are the end-of-chapter questions from the book. ${CHD.cypNote}</p></div>
 <div class="card"><div class="bq">${CYP.map((c,i)=>bqHtml('c'+CUR+'-cyp-'+i,'Question '+c.p,c.q,c.a)).join('')}</div></div>`;}
function startQuiz(){const wrong=new Set(S.quiz[CUR]?S.quiz[CUR].wrong:[]);const idx=QUIZ.map((q,i)=>i);QZ={order:[...shuffle(idx.filter(i=>wrong.has(i))),...shuffle(idx.filter(i=>!wrong.has(i)))].slice(0,10),pos:0,score:0,wrong:[],ans:null};}
function renderQuiz(){
 if(!QZ)return `<div class="thead"><div class="eyebrow">${chName(CUR)} · All topics</div><h2>Mixed quiz</h2><p class="meta">Ten questions from the whole chapter. Questions you got wrong last time come back first.</p></div><div class="card empty"><h3>${qb()!=null?'Best score so far: '+qb()+' / 10':'Ready when you are'}</h3><p>${qb()!=null?'Try again to beat it.':'Finish the topics first for the best result, or jump in now.'}</p><button class="btn primary" id="qStart">Start the quiz</button></div>`;
 if(QZ.pos>=QZ.order.length){const n=QZ.order.length;return `<div class="thead"><h2>Mixed quiz</h2></div><div class="card empty"><div class="score">${QZ.score} / ${n}</div><p>${QZ.score===n?'Perfect score.':QZ.wrong.length+' to review. They will come up first next time.'}</p><button class="btn primary" id="qStart">Play again</button></div>`;}
 const q=QUIZ[QZ.order[QZ.pos]];
 return `<div class="thead"><div class="eyebrow">Question ${QZ.pos+1} of ${QZ.order.length}</div><h2>Mixed quiz</h2></div><div class="qprog"><i style="width:${QZ.pos/QZ.order.length*100}%"></i></div>
 <div class="card"><div class="q" style="font-size:19px;font-weight:700">${q.q}</div><div class="opts">${q.opts.map((o,i)=>{let cls='';if(QZ.ans!=null){if(i===q.ans)cls='right';else if(i===QZ.ans)cls='wrong';}return `<button class="opt ${cls}" data-qa="${i}" ${QZ.ans!=null?'disabled':''}>${o}</button>`}).join('')}</div>
 ${QZ.ans!=null?fbHtml(QZ.ans===q.ans,q.why)+`<button class="btn primary" id="qNext" style="justify-self:end">${QZ.pos+1<QZ.order.length?'Next question':'See my score'} →</button>`:''}</div>`;}

/* =================== STICKERS (original winter designs) =================== */
const STK_VAR=[['Rose',COL.rose,COL.blush],['Cocoa',COL.cocoa,COL.blush],['Moss',COL.moss,COL.snow],['Taupe',COL.taupe,COL.blush],['Stone',COL.stone,COL.snow],['Blush',COL.blush,COL.rose]];
const STK_NAMES=['Snowflake','Mug of Cocoa','Pine Tree','Mitten','Snowman','Knitted Hat','Candle','Cozy Cabin','Snow Globe','Scarf','Lantern','Pinecone','Ice Skate','Teapot','Winter Star','Fireplace'];
function stickerInfo(idx){const sh=idx%16,va=(Math.floor(idx/16)+idx*5)%6;return{sh,va,name:STK_VAR[va][0]+' '+STK_NAMES[sh]};}
function stickerSVG(idx,size=92){const {sh,va}=stickerInfo(idx);const [,a,b]=STK_VAR[va];const d=a===COL.blush?COL.cocoa:'#fff';
 const S_=[
  `<g stroke="${a}" stroke-width="5" stroke-linecap="round"><path d="M50 22v56M26 36l48 28M26 64l48-28"/><path d="M50 30l-7-6M50 30l7-6M50 70l-7 6M50 70l7 6" stroke-width="4"/></g>`,
  `<rect x="28" y="38" width="38" height="36" rx="8" fill="${a}"/><path d="M66 46h6a8 8 0 0 1 0 16h-6" fill="none" stroke="${a}" stroke-width="5"/><path d="M38 30c0-6 6-6 6-12M50 30c0-6 6-6 6-12" stroke="${COL.mist}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 50h26" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`,
  `<path d="M50 18l18 26H58l14 20H28l14-20H32z" fill="${a}"/><rect x="45" y="64" width="10" height="14" rx="2" fill="${COL.taupe}"/><circle cx="50" cy="18" r="4" fill="${b}"/>`,
  `<path d="M36 74V44a14 14 0 0 1 28 0v30z" fill="${a}"/><path d="M36 54h-4a6 6 0 0 1 0-12c4 0 4 4 4 8" fill="${a}"/><rect x="33" y="68" width="34" height="10" rx="4" fill="${b}"/>`,
  `<circle cx="50" cy="62" r="16" fill="${COL.snow}" stroke="${a}" stroke-width="4"/><circle cx="50" cy="36" r="11" fill="${COL.snow}" stroke="${a}" stroke-width="4"/><circle cx="46" cy="34" r="1.8" fill="${COL.cocoa}"/><circle cx="54" cy="34" r="1.8" fill="${COL.cocoa}"/><path d="M38 46h24" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`,
  `<path d="M28 62a22 24 0 0 1 44 0z" fill="${a}"/><rect x="26" y="60" width="48" height="12" rx="6" fill="${b}"/><circle cx="50" cy="34" r="7" fill="${b}"/><path d="M40 46v12M50 42v16M60 46v12" stroke="${d}" stroke-width="2" opacity=".6"/>`,
  `<rect x="40" y="40" width="20" height="38" rx="5" fill="${a}"/><path d="M50 22c6 8 6 12 0 16-6-4-6-8 0-16z" fill="${b}"/><path d="M50 34v6" stroke="${COL.cocoa}" stroke-width="2"/>`,
  `<path d="M24 50l26-22 26 22v26H24z" fill="${a}"/><path d="M20 52l30-26 30 26" fill="none" stroke="${b}" stroke-width="5" stroke-linejoin="round"/><rect x="44" y="58" width="12" height="18" rx="2" fill="${b}"/><rect x="30" y="54" width="9" height="9" rx="2" fill="${COL.snow}"/>`,
  `<circle cx="50" cy="44" r="22" fill="${COL.snow}" stroke="${a}" stroke-width="4"/><path d="M38 52l12-14 12 14z" fill="${a}"/><rect x="32" y="66" width="36" height="10" rx="4" fill="${b}"/><circle cx="42" cy="34" r="2" fill="${COL.mist}"/><circle cx="58" cy="40" r="2" fill="${COL.mist}"/>`,
  `<path d="M30 34h40v12H30z" fill="${a}"/><path d="M56 44v30l8-4 4 4V44" fill="${a}"/><path d="M36 34v12M46 34v12M58 34v12" stroke="${b}" stroke-width="3"/>`,
  `<path d="M42 30h16l4 8H38z" fill="${a}"/><rect x="38" y="38" width="24" height="32" rx="5" fill="none" stroke="${a}" stroke-width="4"/><path d="M50 46c4 6 4 10 0 14-4-4-4-8 0-14z" fill="${b}"/><path d="M44 22a6 6 0 0 1 12 0" stroke="${a}" stroke-width="3" fill="none"/><rect x="36" y="70" width="28" height="6" rx="3" fill="${a}"/>`,
  `<ellipse cx="50" cy="52" rx="16" ry="24" fill="${a}"/><path d="M38 40q12 6 24 0M36 52q14 6 28 0M38 64q12 6 24 0" stroke="${b}" stroke-width="3" fill="none"/><path d="M50 28v-8" stroke="${COL.taupe}" stroke-width="4" stroke-linecap="round"/>`,
  `<path d="M34 28h20v26l14 6a6 6 0 0 1-2 12H34z" fill="${a}"/><path d="M28 78h46" stroke="${COL.stone}" stroke-width="4" stroke-linecap="round"/><path d="M38 36h12M38 44h12" stroke="${b}" stroke-width="3"/>`,
  `<path d="M30 46h40v12a20 18 0 0 1-40 0z" fill="${a}"/><path d="M70 50h6a6 6 0 0 1 0 12h-6" fill="none" stroke="${a}" stroke-width="4"/><path d="M30 50l-8-8" stroke="${a}" stroke-width="4" stroke-linecap="round"/><rect x="44" y="38" width="12" height="8" rx="3" fill="${b}"/>`,
  `<path d="M50 20l8 20 22 2-17 14 6 22-19-12-19 12 6-22-17-14 22-2z" fill="${a}"/><circle cx="50" cy="50" r="6" fill="${b}"/>`,
  `<rect x="22" y="30" width="56" height="48" rx="6" fill="${a}"/><rect x="32" y="44" width="36" height="34" rx="16" fill="${COL.cocoa}"/><path d="M50 74c10-4 10-14 2-22 0 8-8 8-8 14 0 4 2 6 6 8z" fill="${COL.blush}"/><rect x="18" y="26" width="64" height="8" rx="3" fill="${b}"/>`
 ];
 return `<svg class="stk" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="${COL.snow}"/><circle cx="50" cy="50" r="46" fill="none" stroke="${b}" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round"/>${S_[sh]}</svg>`;}
function allSteps(){const out=[];Object.keys(CHAPTERS_DATA).map(Number).sort((a,b)=>a-b).forEach(ch=>CHAPTERS_DATA[ch].topics.forEach(t=>t.steps.forEach((s,i)=>out.push({ch,topic:t.id,i,key:t.id+'-'+i,title:s.t}))));return out;}
function renderStickers(){const st=allSteps().map((s,i)=>({...s,idx:i}));const earned=st.filter(s=>S.stk[s.key]).length;
 let h=`<div class="thead"><div class="eyebrow">My collection</div><h2>Sticker board</h2><p class="meta">Every step you complete earns a new winter sticker. ${earned} of ${st.length} collected so far.</p></div>`;
 Object.keys(CHAPTERS_DATA).map(Number).forEach(n=>{const steps=st.filter(s=>s.ch===n);const got=steps.filter(s=>S.stk[s.key]).length;
  h+=`<section class="card"><h3 class="lgh">${chName(n)} · ${CHAPTERS_DATA[n].title}<span class="cnt">${got} / ${steps.length}</span></h3><div class="sgrid">${steps.map(s=>{const on=!!S.stk[s.key];const info=stickerInfo(s.idx);const rot=((s.idx*37)%15)-7;
   return on?`<figure class="slotS on" title="${esc(s.title)}"><div style="transform:rotate(${rot}deg)">${stickerSVG(s.idx,92)}</div><figcaption>${info.name}</figcaption></figure>`:`<figure class="slotS" title="Complete: ${esc(s.title)}"><div class="empty-slot"><span>${/\.0$/.test(s.topic)?'warm-up':s.topic}<br>step ${s.i+1}</span></div><figcaption>&nbsp;</figcaption></figure>`;}).join('')}</div></section>`;});
 return h;}
function awardSticker(key){const st=allSteps();const idx=st.findIndex(s=>s.key===key);if(idx<0)return;const info=stickerInfo(idx);
 toast(`<div class="stkwin">${stickerSVG(idx,64)}<div><b>New sticker!</b><br>${info.name}<br><span style="font-size:13px;opacity:.85">Added to your Sticker board</span></div></div>`,'big');}

/* =================== STUDY LATER =================== */
function renderLater(){const items=Object.entries(S.later).map(([k,v])=>({k,...v})).sort((a,b)=>a.ch-b.ch||String(a.topic).localeCompare(String(b.topic),undefined,{numeric:true})||a.i-b.i);
 let h=`<div class="thead"><div class="eyebrow">My list</div><h2>Study later</h2><p class="meta">Steps you marked to come back to. Tap a step to jump straight to it. When you feel confident, tap "Got it now" to clear it.</p></div>`;
 if(!items.length)return h+`<div class="card empty"><svg viewBox="0 0 100 100" width="110" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="${COL.blush}" opacity=".5"/><path d="M38 24h24v52l-12-9-12 9z" fill="${COL.rose}"/></svg><h3>Nothing marked yet</h3><p>On any step, tap "Study again later" and it will appear here.</p></div>`;
 const chs=[...new Set(items.map(i=>i.ch))];
 chs.forEach(ch=>{const D=CHAPTERS_DATA[ch];h+=`<section><h3 class="lgh">${chName(ch)} · ${D?D.title:''}</h3><div class="lgrid">${items.filter(i=>i.ch===ch).map(it=>{const t=D&&D.topics.find(x=>x.id===it.topic);const s=t&&t.steps[it.i];
  return `<div class="card litem"><div class="eyebrow">${/\.0$/.test(it.topic)?'Warm-up':'Topic '+it.topic} · Step ${it.i+1}</div><b class="ltitle">${s?s.t:esc(it.t||'')}</b><span class="tiny">${t?t.title:''}</span><div class="row"><button class="btn primary" data-goto="${it.k}" data-goch="${ch}">Study this step →</button><button class="btn" data-unlater="${it.k}">Got it now</button></div></div>`}).join('')}</div></section>`;});
 return h;}

/* =================== TIMES TABLE (up to 100 × 100) =================== */
const tkey=(a,b)=>a+'x'+b;
let TTsel=null;
function renderTimes(){const nm=Object.keys(T.marks).length;
 let h=`<div class="thead"><div class="eyebrow">Practice any time</div><h2>Times table</h2><p class="meta">The full times table up to 100 × 100. Tap any answer to see it big, then mark the ones you find tricky. Your tricky ones are saved and collected in "My tricky ones".</p></div>
 <div class="ttabs" role="tablist"><button class="btn" role="tab" data-tt="grid" aria-pressed="${T.tab==='grid'}">Whole table</button><button class="btn" role="tab" data-tt="one" aria-pressed="${T.tab==='one'}">One times table</button><button class="btn" role="tab" data-tt="tricky" aria-pressed="${T.tab==='tricky'}">My tricky ones <span class="m">(${nm})</span></button></div>`;
 if(T.tab==='grid'){h+=`<div class="card"><div class="ttinfo"><div><div class="ttbig" id="ttBig">${TTsel?`${TTsel[0]} × ${TTsel[1]} = ${TTsel[0]*TTsel[1]}`:'Tap an answer'}</div><div class="tiny" id="ttHint">${TTsel?'':'The row and column light up so you can see where it comes from.'}</div></div>
  <div class="row"><button class="btn" id="ttMark" ${TTsel?'':'disabled'}>${TTsel&&T.marks[tkey(...TTsel)]?'★ Marked as tricky':'☆ Mark as tricky'}</button></div></div>
  <div class="row"><span class="tiny">Jump to</span><input class="field" id="ttR" type="number" min="1" max="100" placeholder="row" style="width:90px" inputmode="numeric"><span>×</span><input class="field" id="ttC" type="number" min="1" max="100" placeholder="column" style="width:100px" inputmode="numeric"><button class="btn" id="ttJump">Go</button></div>
  <div class="ttscroll" id="ttScroll"><table class="tt" id="ttTable"></table></div></div>`;}
 else if(T.tab==='one'){const n=T.one;h+=`<div class="card"><div class="row" style="justify-content:space-between"><div class="stepper"><button class="btn iconbtn" data-one="-1" aria-label="Previous times table">−</button><span class="ttbig">${n} times table</span><button class="btn iconbtn" data-one="1" aria-label="Next times table">+</button></div>
  <div class="row"><input class="field" id="oneN" type="number" min="1" max="100" value="${n}" style="width:90px" inputmode="numeric"><button class="btn" id="oneGo">Show</button><button class="btn" id="oneHide" aria-pressed="${T.hide}">${T.hide?'Show answers':'Hide answers to test myself'}</button></div></div>
  <div class="ttgrid scrolly">${Array.from({length:100},(_,i)=>{const b=i+1,k=tkey(n,b),mk=!!T.marks[k];return `<div class="tcell ${mk?'mk':''}"><span class="eq">${n} × ${b} = <span class="ansv ${T.hide?'hide':''}" data-showans>${n*b}</span></span><button class="star" data-star="${k}" aria-pressed="${mk}" aria-label="${mk?'Unmark':'Mark'} ${n} times ${b} as tricky">${mk?'★':'☆'}</button></div>`}).join('')}</div></div>`;}
 else{const list=Object.keys(T.marks).map(k=>k.split('x').map(Number)).sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
  if(!list.length)h+=`<div class="card empty"><h3>No tricky ones yet</h3><p>In the whole table or one times table, tap ☆ on any fact you find hard. It will show up here so you can practise it.</p></div>`;
  else{if(!T.fc||!T.fc.order||T.fc.order.some(k=>!T.marks[k]))T.fc={order:shuffle(Object.keys(T.marks)),pos:0,show:false};const k=T.fc.order[T.fc.pos%T.fc.order.length];const [a,b]=k.split('x').map(Number);
   h+=`<div class="card"><div class="kicker">Flashcard ${T.fc.pos%T.fc.order.length+1} of ${T.fc.order.length}</div><div class="flash">${a} × ${b} = ${T.fc.show?`<span class="fadein" style="color:${COL.rose}">${a*b}</span>`:'?'}</div>
    <div class="row" style="justify-content:center">${T.fc.show?`<button class="btn" id="fcKeep">Still tricky</button><button class="btn primary" id="fcGot">Got it now</button>`:`<button class="btn primary" id="fcShow">Show the answer</button>`}</div></div>
    <div class="card"><div class="kicker">All my tricky ones</div><div class="ttgrid">${list.map(([a,b])=>`<div class="tcell mk"><span class="eq">${a} × ${b} = <b>${a*b}</b></span><button class="star" data-star="${tkey(a,b)}" aria-pressed="true" aria-label="Remove ${a} times ${b} from tricky ones">★</button></div>`).join('')}</div></div>`;}}
 return h;}
function buildTimesGrid(){const tb=$('#ttTable');if(!tb)return;let h='<thead><tr><th>×</th>';for(let c=1;c<=100;c++)h+=`<th data-c="${c}">${c}</th>`;h+='</tr></thead><tbody>';
 for(let r=1;r<=100;r++){h+=`<tr><th data-r="${r}">${r}</th>`;for(let c=1;c<=100;c++)h+=`<td data-a="${r}" data-b="${c}"${T.marks[tkey(r,c)]?' class="mk"':''}>${r*c}</td>`;h+='</tr>';}
 tb.innerHTML=h+'</tbody>';if(TTsel)selectCell(...TTsel,false);}
function selectCell(a,b,scroll=true){TTsel=[a,b];const tb=$('#ttTable');if(!tb)return;
 $$('.hl,.sel',tb).forEach(e=>e.classList.remove('hl','sel'));
 const rowEl=tb.tBodies[0].rows[a-1];$$('td,th',rowEl).forEach(e=>e.classList.add('hl'));
 for(const tr of tb.tBodies[0].rows)tr.cells[b].classList.add('hl');tb.tHead.rows[0].cells[b].classList.add('hl');
 const cell=rowEl.cells[b];cell.classList.remove('hl');cell.classList.add('sel');
 $('#ttBig').textContent=`${a} × ${b} = ${a*b}`;$('#ttHint').textContent=`Row ${a}, column ${b}.`;const mb=$('#ttMark');mb.disabled=false;mb.textContent=T.marks[tkey(a,b)]?'★ Marked as tricky':'☆ Mark as tricky';
 if(scroll){const sc=$('#ttScroll');sc.scrollTo({left:Math.max(0,cell.offsetLeft-sc.clientWidth/2+30),top:Math.max(0,cell.offsetTop-sc.clientHeight/2+20),behavior:reduceMotion?'auto':'smooth'});}}

/* =================== CHAPTER DROPDOWN =================== */
function renderDropdown(){const nl=Object.keys(S.later).length,ns=Object.keys(S.stk).length,nt=Object.keys(T.marks).length;
 $('#ddK').textContent=CUR===0?'Foundations':`Chapter ${CUR}`;$('#ddT').textContent=CHD.title;$('#ddBtn').setAttribute('aria-label',`${CUR===0?'Foundations':'Chapter '+CUR}: ${CHD.title}. Choose a chapter`);$('#ddBtn').title=CHD.title;
 $('#ddMenu').innerHTML=`<div class="ddsec">Before Chapter 1</div><button class="ddopt" role="option" data-ch="0" aria-selected="${S.view==='chapter'&&CUR===0}"><span class="n">★</span><span class="t">Foundations<br><span class="s">Basic division · Multiplying negative numbers · Games</span></span></button><div class="ddsep"></div><div class="ddsec">Chapters</div>`+BOOK_CHAPTERS.map(([n,t])=>{const ready=!!CHAPTERS_DATA[n];const sel=S.view==='chapter'&&CUR===n;
  return `<button class="ddopt" role="option" data-ch="${n}" aria-selected="${sel}" ${ready?'':'disabled'}><span class="n">${n}</span><span class="t">${t}<br><span class="s">${ready?CHAPTERS_DATA[n].topics.filter(x=>!/\.0$/.test(x.id)).map(x=>x.id).join(' · '):'Coming soon'}</span></span></button>`}).join('');
 $('#hbT').textContent=nt||'';$('#hbL').textContent=nl||'';$('#hbS').textContent=ns||'';if(typeof rvDue==='function'){const rd=rvDue(todayStr()).length,q=RV.q&&RV.q.date===todayStr()?RV.q:null;$('#hbR').textContent=q?Math.max(0,q.order.length-q.pos)||'':Math.min(rd,R_MAX)||'';$('#hbW').textContent=rm(wEarned()-wPaid());}
 $$('.hnav [data-page]').forEach(b=>b.setAttribute('aria-current',S.view===b.dataset.page?'page':'false'));
 $('#resetBtn').hidden=S.view!=='chapter';}
function openDD(o){const m=$('#ddMenu'),b=$('#ddBtn');m.hidden=!o;b.setAttribute('aria-expanded',o);if(o){const s=$('.ddopt[aria-selected="true"]',m);if(s)s.scrollIntoView({block:'nearest'});}}

/* =================== MAIN RENDER =================== */
const DEFAULT_LEAD="Go one small step at a time. Each step ends with a quick check, and the next step opens once you've answered it. Your progress is saved to your Study Hub, so it follows you to any device.";
function render(){renderDropdown();
 const ch=$('#chead'),pills=$('#pills');
 if(S.view==='chapter'){ch.hidden=false;pills.hidden=false;$('#chEyebrow').textContent=`${chName(CUR)}`;$('#chTitle').textContent=CHD.title;$('#chLead').hidden=false;$('#chLead').textContent=CHD.lead||DEFAULT_LEAD;renderPills();
  const sec=S.sec[CUR];const t=TOPICS.find(x=>x.id===sec);
  $('#view').innerHTML=rvBanner()+(t?renderTopic(t):sec==='cards'?renderCards():sec==='cyp'?renderCyp():sec==='quiz'?renderQuiz():sec==='games'?renderGames():renderPapers());}
 else{ch.hidden=true;pills.hidden=true;const pct=chapterPct();$('#ringArc').setAttribute('stroke-dasharray',`${(pct/100*100.5).toFixed(1)} 100.5`);$('#ringTxt').textContent=pct+'%';
  $('#view').innerHTML=backBar()+(S.view==='later'?renderLater():S.view==='stickers'?renderStickers():S.view==='review'?renderReview():S.view==='wallet'?renderWallet():S.view==='papers'?renderPaperHub():renderTimes());if(S.view==='times'&&T.tab==='grid')buildTimesGrid();}
 initVisuals($('#view'));if(S.view==='papers'&&PP.exam&&!PP.exam.done)exTick();}
function secLabel(ch,sec){const D=CHAPTERS_DATA[ch];if(!D)return '';const t=D.topics.find(x=>x.id===sec);if(t)return (/\.0$/.test(t.id)?'':t.id+' ')+t.title;return {cards:'Key word cards',cyp:'Check your progress',quiz:'Mixed quiz',papers:'Past papers'}[sec]||'';}
function backBar(){const ch=CUR,sec=S.sec[ch]||TOPICS[0].id;return `<div class="backbar"><button class="btn primary" data-back><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Back to where I left off</button><span class="tiny">${chName(ch)} · ${secLabel(ch,sec)}</span></div>`;}
function enterAnim(){['#chead','#pills','#view'].forEach(s=>{const el=$(s);if(!el)return;el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter');});}

/* =================== FONTS =================== */
const FONTS=[['Classic','Fraunces','Atkinson Hyperlegible'],['Clear','Lexend','Lexend'],['Rounded','Nunito','Nunito'],['Playful','Fredoka','Quicksand'],['Cinema','Playfair Display','Figtree'],['Modern','Figtree','Figtree']];
function applyFont(){document.body.dataset.font=P.font||0;}
applyFont();
(function fontMenu(){const menu=$('#fontMenu');if(!menu)return;menu.innerHTML=`<div class="kicker">Choose a font</div>`+FONTS.map((f,i)=>`<button class="fontopt" data-font="${i}" aria-pressed="${(P.font||0)===i}"><span style="font-family:'${f[1]}';font-weight:700;font-size:19px">${f[0]}</span><span style="font-family:'${f[2]}';font-size:14px" class="tiny">${f[1]}${f[2]!==f[1]?' + '+f[2]:''} · 6.5 × 10⁵ = 650 000</span></button>`).join('');})();

/* =================== DATES =================== */
const dstr=d=>{const z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());};
const todayStr=()=>dstr(new Date());
const addDays=(s,n)=>{const [y,m,d]=s.split('-').map(Number);const x=new Date(y,m-1,d);x.setDate(x.getDate()+n);return dstr(x);};
const dayDiff=(a,b)=>{const p=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d);};return Math.round((p(b)-p(a))/864e5);};
const MOCKS=[['Mock exam 1','2026-11-30'],['Mock exam 2','2027-02-15']];
const fmtDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-US',{weekday:'short',day:'numeric',month:'short',year:'numeric'});};

/* =================== WALLET (math9-wallet) =================== */
const WKEY='math9-wallet';
const W_CAP=500,W_UNIT=30,W_STEPS=20,W_TOPICS=10,W_REVIEW=0.2,W_REVIEWS=100;
// RM500 = Foundations and each of the 15 chapters worth RM30 (RM20 shared across its steps, RM10 across its topics,
// the last few sen paid when the chapter is finished) + RM0.20 for each of the first 100 finished daily reviews.
const unitOf=tid=>String(tid).split('.')[0];
function unitInfo(u){const D=CHAPTERS_DATA[u];if(!D)return null;const S_=D.topics.reduce((a,t)=>a+t.steps.length,0),T_=D.topics.length;
 const sv=Math.floor(W_STEPS*100/S_),tv=Math.floor(W_TOPICS*100/T_);return {steps:S_,topics:T_,step:sv/100,topic:tv/100,finish:(W_UNIT*100-sv*S_-tv*T_)/100};}
function wValue(id){const k=id.slice(0,2),v=id.slice(2);
 if(k==='s:'){const t=topicOfStep(v);const I=t&&unitInfo(unitOf(t.id));return I?I.step:0;}
 if(k==='t:'){const I=unitInfo(unitOf(v));return I?I.topic:0;}
 if(k==='c:'){const I=unitInfo(v);return I?I.finish:0;}
 if(k==='r:')return W_REVIEW;return 0;}
let WAL={earned:{},log:[],paid:[],pin:null,pre:null,sound:true};
try{Object.assign(WAL,JSON.parse(localStorage.getItem(WKEY)||'{}'));}catch(e){}
const saveW=()=>{try{localStorage.setItem(WKEY,JSON.stringify(WAL));}catch(e){}};
const wEarned=()=>Object.values(WAL.earned).reduce((a,b)=>a+b,0);
const wPaid=()=>WAL.paid.reduce((a,p)=>a+p.amt,0);
const rm=n=>{const c=Math.round(n*100);return 'RM'+(c%100?(c/100).toFixed(2):c/100);};
// steps and topics already finished before the wallet started don't pay automatically (a parent can add them)
if(!WAL.pre){WAL.pre={steps:Object.keys(S.stk),topics:[],start:todayStr()};
 Object.values(CHAPTERS_DATA).forEach(D=>D.topics.forEach(t=>{if(t.steps.every((s,i)=>S.stk[t.id+'-'+i]))WAL.pre.topics.push(t.id);}));saveW();}
const isPre=id=>{const [k,v]=[id.slice(0,2),id.slice(2)];return (k==='s:'&&WAL.pre.steps.includes(v))||(k==='t:'&&WAL.pre.topics.includes(v));};
// recalculate every saved reward from the current rates (safe to run on every load and every device)
function wNormalize(){const ids=Object.keys(WAL.earned);const rv=ids.filter(i=>i.startsWith('r:')).sort();
 ids.forEach(i=>{let a=wValue(i);if(i.startsWith('r:')&&rv.indexOf(i)>=W_REVIEWS)a=0;WAL.earned[i]=Math.round(a*100)/100;});
 WAL.log.forEach(l=>{if(WAL.earned[l.id]!=null)l.amt=WAL.earned[l.id];});WAL.log=WAL.log.filter(l=>l.amt>0);WAL.rates=2;saveW();}
function earn(id,amt,why,silent){if(WAL.earned[id]!=null||isPre(id))return 0;if(id.startsWith('r:')&&Object.keys(WAL.earned).filter(i=>i.startsWith('r:')).length>=W_REVIEWS)amt=0;const room=Math.max(0,W_CAP-wEarned());const a=Math.min(amt,room);WAL.earned[id]=a;
 if(a>0){WAL.log.unshift({id,amt:a,why,ts:Date.now()});if(WAL.log.length>500)WAL.log.length=500;}saveW();
 if(!silent){if(a>0)coinFly(a,why);else if(room<=0)toast('You have earned the full RM500 Maths reward. Amazing work!');}return a;}
function wCheckUnit(u,silent){const D=CHAPTERS_DATA[u];if(!D||WAL.earned['c:'+u]!=null)return;
 const ids=D.topics.flatMap(t=>[...t.steps.map((x,i)=>'s:'+t.id+'-'+i),'t:'+t.id]);if(ids.every(i=>WAL.earned[i]!=null))earn('c:'+u,wValue('c:'+u),u==='0'?'Finished Foundations':'Finished Chapter '+u,silent);}
function topicOfStep(key){for(const n in CHAPTERS_DATA){const t=CHAPTERS_DATA[n].topics.find(t=>t&&t.id&&key.startsWith(t.id+'-')&&/^\d+$/.test(key.slice(t.id.length+1)));if(t)return t;}return null;}
function onStepAnswered(key,correct){if(correct)cheer();
 const a=earn('s:'+key,wValue('s:'+key),'Finished a step');const t=topicOfStep(key);
 if(t&&t.steps.every((s,i)=>S.done[t.id+'-'+i]))setTimeout(()=>{earn('t:'+t.id,wValue('t:'+t.id),(/\.0$/.test(t.id)?`Finished the ${t.id==='0.0'?'Foundations':'Chapter '+t.id.split('.')[0]} warm-up`:`Finished topic ${t.id}`));wCheckUnit(unitOf(t.id));},a?900:0);
 rvAddStep(key);renderDropdown();}

/* --- celebration: sound + flying coins --- */
let AC=null;function tone(f,t0,d,v=.08){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,AC.currentTime+t0);g.gain.linearRampToValueAtTime(v,AC.currentTime+t0+.02);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+t0+d);o.connect(g).connect(AC.destination);o.start(AC.currentTime+t0);o.stop(AC.currentTime+t0+d+.05);}catch(e){}}
function cheer(){if(WAL.sound){tone(660,0,.18);tone(880,.09,.25);}sparkle();}
function chaChing(){if(WAL.sound){tone(988,0,.12,.07);tone(1319,.08,.35,.07);tone(1568,.16,.4,.05);}}
function sparkle(){if(reduceMotion)return;const b=document.createElement('div');b.className='spark';b.setAttribute('aria-hidden','true');b.innerHTML=Array.from({length:10},(_,i)=>`<i style="--a:${i*36}deg;--d:${40+(i%3)*14}px"></i>`).join('');document.body.appendChild(b);setTimeout(()=>b.remove(),900);}
function coinFly(a,why){chaChing();toast(`<div class="stkwin"><span class="coinbig">RM</span><div><b>+${rm(a)} in your wallet!</b><br><span style="font-size:13px;opacity:.85">${why} · balance ${rm(wEarned()-wPaid())}</span></div></div>`,'coin');
 if(reduceMotion)return;const tgt=$('.hnav [data-page="wallet"]');const r=tgt?tgt.getBoundingClientRect():{left:innerWidth-60,top:20,width:20,height:20};
 for(let i=0;i<Math.min(6,2+a);i++){const c=document.createElement('div');c.className='coinfly';c.textContent='RM';c.style.left=(innerWidth/2-14+(i-2)*18)+'px';c.style.top=(innerHeight*.62)+'px';document.body.appendChild(c);
  requestAnimationFrame(()=>{c.style.transitionDelay=(i*.08)+'s';c.style.left=(r.left+r.width/2-14)+'px';c.style.top=(r.top+r.height/2-14)+'px';c.style.opacity='.2';c.style.transform='scale(.5)';});setTimeout(()=>c.remove(),1500);}}

/* --- PIN (parents) --- */
async function hashPin(p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('math9-'+p));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}catch(e){let h=0;for(const c of 'math9-'+p)h=(h*31+c.charCodeAt(0))|0;return 'x'+h;}}

function renderWallet(){const tot=wEarned(),paid=wPaid(),bal=tot-paid,pct=Math.min(100,tot/W_CAP*100);
 const fill=Math.round(pct);
 const safe=`<svg viewBox="0 0 220 200" class="safe" role="img" aria-label="Savings jar ${fill}% full"><defs><clipPath id="jarc"><path d="M50 40 h120 v16 q24 10 24 40 v70 q0 22 -22 22 h-124 q-22 0 -22 -22 v-70 q0 -30 24 -40z"/></clipPath></defs>
  <rect x="44" y="22" width="132" height="22" rx="8" fill="${COL.cocoa}"/><path d="M50 40 h120 v16 q24 10 24 40 v70 q0 22 -22 22 h-124 q-22 0 -22 -22 v-70 q0 -30 24 -40z" fill="${COL.snow}" stroke="${COL.espresso}" stroke-width="4"/>
  <g clip-path="url(#jarc)"><rect x="20" y="${188-150*pct/100}" width="190" height="${150*pct/100+4}" fill="${COL.sage}" opacity=".85"/>${Array.from({length:Math.min(14,Math.ceil(pct/7))},(_,i)=>`<circle cx="${50+(i*37)%130}" cy="${180-((i*23)%Math.max(8,150*pct/100))}" r="9" fill="#d9b25f" stroke="#a7822f" stroke-width="2"/>`).join('')}</g>
  <text x="110" y="122" text-anchor="middle" font-size="26" font-weight="800" fill="${COL.espresso}" font-family="JetBrains Mono,monospace">${rm(bal)}</text></svg>`;
 const ex=WAL.log.slice(0,40).map(l=>`<li><span>${esc(l.why)}</span><span class="tiny">${new Date(l.ts).toLocaleDateString('en-US',{day:'numeric',month:'short'})}</span><b>+${rm(l.amt)}</b></li>`).join('')||'<li><span class="tiny">Finish a step to earn your first ringgit.</span></li>';
 const pays=WAL.paid.slice().reverse().slice(0,20).map(p=>`<li><span>Paid out by a parent</span><span class="tiny">${new Date(p.ts).toLocaleDateString('en-US',{day:'numeric',month:'short',year:'numeric'})}</span><b style="color:var(--rose)">−${rm(p.amt)}</b></li>`).join('');
 const preN=WAL.pre.steps.filter(k=>WAL.earned['s:'+k]==null).length+WAL.pre.topics.filter(t=>WAL.earned['t:'+t]==null).length;
 return `<div class="thead"><div class="eyebrow">My savings</div><h2>Maths wallet</h2><p class="meta">Foundations and each of the 15 chapters are worth ${rm(W_UNIT)}: ${rm(W_STEPS)} shared across the chapter's steps and ${rm(W_TOPICS)} across its topics, with the last few sen added when the chapter is finished. Each finished daily review earns ${rm(W_REVIEW)}, for up to ${W_REVIEWS} reviews. Finishing everything adds up to exactly ${rm(W_CAP)}.</p></div>
 <div class="grid2"><section class="card" style="justify-items:center;text-align:center">${safe}<div class="readout">${bal>=0?rm(bal)+' to collect':'Paid ahead by '+rm(-bal)}</div><p class="tiny">Earned so far ${rm(tot)} of ${rm(W_CAP)} · already paid out ${rm(paid)}</p><div class="wbar"><i style="width:${pct}%"></i></div>
  <label class="tiny" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="wSound" ${WAL.sound?'checked':''}> Reward sounds</label></section>
 <section class="card"><h3>How I earned it</h3><ul class="wlog">${ex}${pays}</ul></section></div>
 <section class="card"><h3>For parents</h3><p class="tiny">The wallet only counts what Sofia has earned. When you hand her the real money, record it here so her balance goes down. The PIN makes sure only a parent can record a payout or add rewards for earlier progress. ${WAL.pin?'Enter your PIN and the amount you handed over.':'Choose a PIN of 4 to 8 digits that only a parent knows.'}</p>
  <div class="row"><input class="field" id="wPin" type="password" inputmode="numeric" maxlength="8" placeholder="${WAL.pin?'PIN':'New PIN'}" style="width:120px">${WAL.pin?`<input class="field" id="wAmt" type="number" min="0.01" step="0.01" placeholder="Amount (RM)" style="width:150px"><button class="btn primary" id="wPay">Record payout</button>`:`<button class="btn primary" id="wSetPin">Save PIN</button>`}</div>
  ${WAL.pin&&preN?`<p class="tiny" style="margin-top:10px">${preN} steps and topics were finished before the wallet started on ${fmtDate(WAL.pre.start)}. They don't pay unless you add them.</p><div class="row"><button class="btn" id="wPre">Add rewards for earlier progress</button></div>`:''}
  <p class="tiny" id="wMsg" role="status"></p></section>`;}

/* =================== SPACED REVIEW (math9-review) =================== */
const RKEY='math9-review';const R_INT=[1,3,7,14,30,60];const R_MAX=20;
let RV={cards:{},days:{},q:null};
try{Object.assign(RV,JSON.parse(localStorage.getItem(RKEY)||'{}'));}catch(e){}
const saveR=()=>{try{localStorage.setItem(RKEY,JSON.stringify(RV));}catch(e){}};
function stepRef(key){for(const n in CHAPTERS_DATA){const D=CHAPTERS_DATA[n];for(const t of D.topics){if(t&&t.id&&key.startsWith(t.id+'-')){const i=+key.slice(t.id.length+1);if(t.steps[i])return {ch:+n,t,i,s:t.steps[i]};}}}return null;}
function rvResolve(id){const [type,...rest]=id.split(':');const v=rest.join(':');
 if(type==='c'){const r=stepRef(v);if(!r||!r.s.check)return null;return {kind:'mc',ch:r.ch,where:`${chName(r.ch)} · ${/\.0$/.test(r.t.id)?'Warm-up':r.t.id} · ${r.s.t}`,c:r.s.check,go:[r.ch,r.t.id]};}
 if(type==='z'){const [ch,i]=v.split('-').map(Number);const D=CHAPTERS_DATA[ch];if(!D||!D.quiz||!D.quiz[i])return null;return {kind:'mc',ch,where:`${chName(ch)} · Mixed quiz`,c:D.quiz[i],go:[ch,'quiz']};}
 if(type==='k'){const [ch,kid]=v.split('|');const D=CHAPTERS_DATA[+ch];const w=D&&D.kw&&D.kw.find(x=>x.id===kid);if(!w)return null;return {kind:'kw',ch:+ch,where:`${chName(+ch)} · Key word`,w,go:[+ch,'cards']};}
 if(type==='t'){const [a,b]=v.split('x').map(Number);return {kind:'tt',ch:-1,where:'Times table · tricky fact',a,b};}
 if(type==='p'){const q=typeof PPQ!=='undefined'&&PPQ[v];if(!q)return null;return {kind:'pp',ch:q.ch||-1,where:`Past paper · ${q.src}`,q};}
 return null;}
function rvAdd(id,due){if(RV.cards[id])return false;if(!rvResolve(id))return false;RV.cards[id]={b:0,due:due||addDays(todayStr(),1),n:0,last:null};return true;}
function rvAddStep(key){if(rvAdd('c:'+key))saveR();}
// pull in everything she has already met, a few new cards per day so day one isn't overwhelming
function rvSync(){const t=todayStr();const fresh=[];
 Object.keys(S.done).forEach(k=>{if(!RV.cards['c:'+k])fresh.push('c:'+k);});
 Object.keys(S.later).forEach(k=>{const id='c:'+k;if(RV.cards[id]){if(RV.cards[id].b>1){RV.cards[id].b=1;}if(RV.cards[id].due>addDays(t,1))RV.cards[id].due=addDays(t,1);}else fresh.unshift(id);});
 Object.keys(S.quiz||{}).forEach(ch=>{(S.quiz[ch].wrong||[]).forEach(i=>{const id='z:'+ch+'-'+i;if(!RV.cards[id])fresh.unshift(id);});});
 Object.keys(T.marks).forEach(k=>{if(!RV.cards['t:'+k])fresh.unshift('t:'+k);});
 Object.keys(CHAPTERS_DATA).forEach(ch=>{const D=CHAPTERS_DATA[ch];(D.kw||[]).forEach(w=>{const tp=D.topics.find(x=>x.id===w.topic);if(tp&&tp.steps.some((s,i)=>S.done[tp.id+'-'+i])&&!RV.cards['k:'+ch+'|'+w.id])fresh.push('k:'+ch+'|'+w.id);});});
 let i=0;[...new Set(fresh)].forEach(id=>{if(rvAdd(id,addDays(t,1+Math.floor(i/12))))i++;});saveR();}
function mockWindow(t){for(const [n,d] of MOCKS){const k=dayDiff(t,d);if(k>=1&&k<=7)return {n,d,start:addDays(d,-7)};}return null;}
function rvDue(t){const mw=mockWindow(t);return Object.entries(RV.cards).filter(([id,c])=>c.due<=t||(mw&&c.n>0&&(!c.last||c.last<mw.start))).map(([id])=>id).filter(id=>rvResolve(id));}
function rvChapterDue(ch){const t=todayStr();return rvDue(t).filter(id=>{const r=rvResolve(id);return r&&r.ch===ch;}).length;}
function rvQueue(){const t=todayStr();if(!RV.q||RV.q.date!==t){const due=rvDue(t);const ord=shuffle(due).sort((a,b)=>RV.cards[a].b-RV.cards[b].b).slice(0,R_MAX);RV.q={date:t,order:ord,pos:0,ans:null,right:0};if(!RV.days[t])RV.days[t]={start:ord.length,done:0};saveR();}return RV.q;}
function rvGrade(id,ok,pick){const c=RV.cards[id];if(!c)return;const t=todayStr();c.n++;c.last=t;c.b=ok?Math.min(c.b+1,R_INT.length-1):0;c.due=addDays(t,ok?R_INT[c.b]:1);const q=RV.q;q.ans={ok,pick};if(ok)q.right++;RV.days[t].done++;saveR();if(ok)cheer();}
function rvNext(){const q=RV.q;q.pos++;q.ans=null;saveR();const t=todayStr();if(q.pos>=q.order.length&&q.order.length)earn('r:'+t,W_REVIEW,"Finished today's review");}
function rvStats(){const all=Object.values(RV.cards);return {total:all.length,strong:all.filter(c=>c.b>=3).length,due:rvDue(todayStr()).length};}
function streak(){let n=0,d=todayStr();const done=s=>RV.days[s]&&RV.days[s].start>0&&RV.days[s].done>=RV.days[s].start;if(!done(d))d=addDays(d,-1);while(done(d)){n++;d=addDays(d,-1);}return n;}
function rvCardHtml(id,q){const r=rvResolve(id);const a=q.ans;let body='';
 if(r.kind==='mc'){const c=r.c;body=`<div class="q">${c.q}</div><div class="opts">${c.opts.map((o,i)=>{let cls='';if(a){if(i===c.ans)cls='right';else if(i===a.pick)cls='wrong';}return `<button class="opt ${cls}" data-rvopt="${i}" ${a?'disabled':''}>${o}</button>`;}).join('')}</div>${a?fbHtml(a.ok,c.why):''}`;}
 else if(r.kind==='kw'){body=`<div class="bigm" style="font-size:24px">${r.w.t}</div>${a||q.show?`<div class="plain fadein"><span class="kicker">Meaning</span><p>${r.w.d}</p></div>`:''}${a?'':q.show?`<div class="row" style="justify-content:center"><button class="btn" data-rvself="0">Not yet</button><button class="btn primary" data-rvself="1">Got it</button></div>`:`<div class="row" style="justify-content:center"><button class="btn primary" data-rvshow>Show the meaning</button></div>`}`;}
 else if(r.kind==='tt'){body=`<div class="bigm">${r.a} × ${r.b} = ?</div>${a?fbHtml(a.ok,`${r.a} × ${r.b} = ${r.a*r.b}`):`<div class="row" style="justify-content:center"><input class="field" id="rvTT" type="number" inputmode="numeric" style="width:130px" autocomplete="off"><button class="btn primary" id="rvTTgo">Check</button></div>`}`;}
 else if(r.kind==='pp'){body=`<div class="qt">${r.q.q}</div>${a||q.show?`<div class="ans fadein"><span>Mark scheme answer</span><div>${r.q.a}</div></div>`:''}${a?'':q.show?`<div class="row" style="justify-content:center"><button class="btn" data-rvself="0">I got it wrong</button><button class="btn primary" data-rvself="1">I got it right</button></div>`:`<textarea placeholder="Work it out here first" style="min-height:80px"></textarea><div class="row" style="justify-content:center"><button class="btn primary" data-rvshow>Show the answer</button></div>`}`;}
 return `<div class="check rvcard fadein"><div class="tag">${r.where}</div>${body}${a?`<div class="rowend"><button class="btn primary" id="rvNext">${q.pos+1<q.order.length?'Next card':'Finish'}</button></div>`:''}</div>`;}
function renderReview(){const t=todayStr();const q=rvQueue();const st=rvStats();const mw=mockWindow(t);
 const mocks=MOCKS.map(([n,d])=>{const k=dayDiff(t,d);return k<0?'':`<div class="mock"><b>${k===0?'Today!':k+' day'+(k===1?'':'s')}</b><span>${n}</span><span class="tiny">${fmtDate(d)}</span></div>`;}).join('');
 let main;
 if(!q.order.length)main=`<div class="card empty"><h3>Nothing due today</h3><p>New cards arrive as you finish steps, get quiz questions wrong, mark tricky times table facts or save steps to Study later.</p></div>`;
 else if(q.pos>=q.order.length)main=`<div class="card empty"><h3>Today's review is done!</h3><p>You got ${q.right} out of ${q.order.length} right first time. Come back tomorrow for the next set.</p><div class="readout">${WAL.earned['r:'+t]?'+'+rm(WAL.earned['r:'+t])+' earned':''}</div></div>`;
 else main=`<div class="rvprog"><span>Card ${q.pos+1} of ${q.order.length}</span><div class="wbar"><i style="width:${q.pos/q.order.length*100}%"></i></div></div>`+rvCardHtml(q.order[q.pos],q);
 return `<div class="thead"><div class="eyebrow">Spaced practice</div><h2>Today's review</h2><p class="meta">A short mix from every chapter you've started. Cards you know come back less often (after 1, 3, 7, 14, 30 and 60 days). Cards you miss come back tomorrow.${mw?` It's the week before ${mw.n}, so every card you've practised comes back once this week.`:''}</p></div>
 <div class="mocks">${mocks}<div class="mock"><b>${streak()}</b><span>day streak</span></div><div class="mock"><b>${st.strong} / ${st.total}</b><span>cards strong</span></div></div>${main}`;}

function rvBanner(){const n=rvChapterDue(CUR);return n?`<div class="rvban"><span><b>${n}</b> review card${n>1?'s':''} due from this chapter</span><button class="btn" data-rvgo>Start today's review</button></div>`:'';}


/* =================== PAST PAPERS PAGE (math9-papers) =================== */
const PKEY2='math9-papers';
let PP={att:{},pr:{},exam:null,view:null,mk:{}};
try{Object.assign(PP,JSON.parse(localStorage.getItem(PKEY2)||'{}'));}catch(e){}
const savePP=()=>{try{localStorage.setItem(PKEY2,JSON.stringify(PP));}catch(e){}};
const paperById=id=>PAPERS.find(p=>p.id===id);
const fmtClock=s=>{s=Math.max(0,Math.round(s));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;};
function ppQHtml(id,opts={}){const q=PPQ[id];const st=PP.pr[id];
 return `<div class="bqi ppq" id="ppq-${id}"><div class="qh"><span class="pg">${q.src}</span><span class="pptag">[${q.m} mark${q.m>1?'s':''}]${st?` · last time: ${st.ok?'right':'not yet'}`:''}</span></div><div class="qt">${q.q}</div>
 <textarea data-ppans="${id}" placeholder="Work it out here">${esc((PP.mk['t:'+id])||'')}</textarea>
 <div class="rowend"><button class="reveal-btn" data-pprev="${id}" aria-expanded="false">Show the mark scheme</button></div>
 <div class="ans" hidden><span>Official mark scheme</span><div>${q.a}</div><div class="row" style="margin-top:8px"><button class="btn" data-ppself="${id}" data-ok="0">I got it wrong</button><button class="btn primary" data-ppself="${id}" data-ok="1">I got it right</button></div></div></div>`;}
function ppSelf(id,ok){PP.pr[id]={ok,ts:Date.now()};savePP();const c='p:'+id;if(!RV.cards[c]){RV.cards[c]={b:ok?1:0,due:addDays(todayStr(),ok?3:1),n:1,last:todayStr()};}else{RV.cards[c].b=ok?Math.min(RV.cards[c].b+1,R_INT.length-1):0;RV.cards[c].due=addDays(todayStr(),ok?R_INT[RV.cards[c].b]:1);}saveR();if(ok)cheer();toast(ok?'Nice! It will come back in your review later.':'No problem. It will come back in your review tomorrow.');}
// chapter section: past-paper questions on this chapter's topics
function renderPapers(){const ids=Object.keys(PPQ).filter(id=>PPQ[id].ch===CUR).sort((a,b)=>(PPQ[a].tp||'9').localeCompare(PPQ[b].tp||'9',undefined,{numeric:true})||PPQ[b].paper.localeCompare(PPQ[a].paper));
 if(!ids.length)return `<div class="thead"><div class="eyebrow">${chName(CUR)}</div><h2>Past paper questions</h2></div><div class="card empty"><h3>No past paper questions on this chapter yet</h3><p>More papers are being added. Every question is tagged to the chapter it tests.</p></div>`;
 const groups={};ids.forEach(id=>{const k=PPQ[id].tp||'';(groups[k]=groups[k]||[]).push(id);});
 return `<div class="thead"><div class="eyebrow">${chName(CUR)}</div><h2>Past paper questions</h2><p class="meta">Real Checkpoint questions on this chapter (${ids.length} so far), with the official mark scheme. Every question you try comes back later in Today's review.</p></div>`+Object.entries(groups).map(([k,v])=>`<section class="card"><h3>${k?secLabel(CUR,k):'Mixed topics'}</h3>${v.map(id=>ppQHtml(id)).join('')}</section>`).join('');}
function paperScore(id){const a=PP.att[id]||[];return a.length?Math.max(...a.map(x=>x.score)):null;}
function renderPaperHub(){const t=todayStr();const mocks=MOCKS.map(([n,d])=>{const k=dayDiff(t,d);return k<0?'':`<div class="mock"><b>${k===0?'Today!':k+' day'+(k===1?'':'s')}</b><span>${n}</span><span class="tiny">${fmtDate(d)}</span></div>`;}).join('');
 if(PP.exam)return renderExam();if(PP.view&&paperById(PP.view))return renderPaperPractice(PP.view);
 const sess={};PAPERS.forEach(p=>{(sess[p.label]=sess[p.label]||[]).push(p);});
 const order=Object.keys(sess).sort((a,b)=>sess[b][0].sess.localeCompare(sess[a][0].sess));
 return `<div class="thead"><div class="eyebrow">Exam practice</div><h2>Past papers</h2><p class="meta">Real Cambridge Lower Secondary Checkpoint Mathematics papers with the official mark schemes. Cambridge has not published mark schemes for the 2023 papers, so for those you check your answers with your teacher or a parent. Paper 1 is without a calculator, Paper 2 allows one. Each paper is 1 hour and 50 marks.</p></div><div class="mocks">${mocks}</div>
 ${order.map(s=>`<section class="card"><h3>${s}</h3><div class="grid2">${sess[s].sort((a,b)=>a.p-b.p).map(p=>{const best=paperScore(p.id),n=(PP.att[p.id]||[]).length,tried=p.qs.filter(id=>PP.pr[id]).length;return `<div class="plain"><span class="kicker">Paper ${p.p} · ${p.calc?'calculator allowed':'no calculator'}</span><b>${p.qs.length} questions · ${p.max} marks</b>${p.noms?'<span class="tiny">No official mark scheme</span>':''}<span class="tiny">${n?`Exam attempts: ${n} · best ${best} / ${p.max}`:'No exam attempt yet'} · practised ${tried} of ${p.qs.length}</span><div class="row"><button class="btn" data-ppopen="${p.id}">Practise questions</button><button class="btn primary" data-ppexam="${p.id}">Exam mode</button></div></div>`;}).join('')}</div></section>`).join('')}`;}
function renderPaperPractice(id){const p=paperById(id);return `<div class="row"><button class="btn" data-ppback>← All papers</button></div><div class="thead"><div class="eyebrow">${p.label} · Paper ${p.p}</div><h2>Practise the questions</h2><p class="meta">${p.calc?'You may use a calculator.':'No calculator for this paper.'} ${p.noms?'Try each question. There is no official mark scheme for this paper, so check your answers with your teacher or a parent.':'Try each question, then check the official mark scheme.'}</p></div>${p.qs.map(q=>ppQHtml(q)).join('')}`;}
function renderExam(){const e=PP.exam,p=paperById(e.id);if(!p){PP.exam=null;savePP();return renderPaperHub();}
 if(!e.done){const left=e.end-Date.now();return `<div class="thead"><div class="eyebrow">Exam mode · ${p.label} Paper ${p.p}</div><h2>Exam in progress</h2><p class="meta">Work on the printed paper (or open it below). ${p.calc?'You may use a calculator.':'No calculator.'} When the time is up, or you finish early, press Finish and mark your answers with the mark scheme.</p></div>
  <section class="card" style="justify-items:center;text-align:center"><div class="examclock" id="exClock">${fmtClock(left/1000)}</div><div class="row"><a class="btn" href="${PPURL}${p.qp}" target="_blank" rel="noopener">Open the question paper</a><button class="btn primary" id="exFinish">Finish and mark</button><button class="btn" id="exQuit">Stop without marking</button></div></section>`;}
 const tot=p.qs.reduce((s,id)=>s+(e.marks[id]||0),0);
 return `<div class="thead"><div class="eyebrow">Marking · ${p.label} Paper ${p.p}</div><h2>Mark your paper</h2><p class="meta">For each question, compare your answer with the official mark scheme and choose the marks you earned. Be honest: the review will help with the ones you missed.</p></div>
  <div class="mocks"><div class="mock"><b id="exTot">${tot} / ${p.max}</b><span>your score</span></div><div class="mock"><b>${fmtClock((e.used||0)/1000)}</b><span>time used</span></div></div>
  ${p.qs.map(id=>{const q=PPQ[id];return `<div class="bqi"><div class="qh"><span class="pg">Question ${q.n}</span><span class="pptag">[${q.m}]</span></div><div class="ans"><span>Mark scheme</span><div>${q.a}</div></div><div class="row">${Array.from({length:q.m+1},(_,k)=>`<button class="btn" data-exm="${id}" data-v="${k}" aria-pressed="${e.marks[id]===k}">${k}</button>`).join('')}</div></div>`;}).join('')}
  <div class="row" style="justify-content:center"><button class="btn primary" id="exSave">Save my score</button></div>`;}
let exTimer=null;function exTick(){clearInterval(exTimer);exTimer=setInterval(()=>{const el=$('#exClock');if(!el||!PP.exam||PP.exam.done){clearInterval(exTimer);return;}const left=(PP.exam.end-Date.now())/1000;el.textContent=fmtClock(left);if(left<=0){clearInterval(exTimer);PP.exam.done=true;PP.exam.used=PP.exam.end-PP.exam.start;savePP();toast('Time is up! Now mark your answers.');render();}},1000);}
document.addEventListener('click',e=>{
 const op=e.target.closest('[data-ppopen]');if(op){PP.view=op.dataset.ppopen;savePP();render();window.scrollTo({top:0});return;}
 if(e.target.closest('[data-ppback]')){PP.view=null;savePP();render();return;}
 const ex=e.target.closest('[data-ppexam]');if(ex){const p=paperById(ex.dataset.ppexam);PP.exam={id:p.id,start:Date.now(),end:Date.now()+p.mins*60000,marks:{},done:false};savePP();render();exTick();window.scrollTo({top:0});return;}
 if(e.target.closest('#exFinish')){PP.exam.done=true;PP.exam.used=Math.min(Date.now(),PP.exam.end)-PP.exam.start;savePP();render();return;}
 if(e.target.closest('#exQuit')){PP.exam=null;savePP();render();return;}
 const em=e.target.closest('[data-exm]');if(em){PP.exam.marks[em.dataset.exm]=+em.dataset.v;savePP();$$(`[data-exm="${em.dataset.exm}"]`).forEach(b=>b.setAttribute('aria-pressed',b===em));const p=paperById(PP.exam.id);$('#exTot').textContent=`${p.qs.reduce((s,id)=>s+(PP.exam.marks[id]||0),0)} / ${p.max}`;return;}
 if(e.target.closest('#exSave')){const p=paperById(PP.exam.id);const score=p.qs.reduce((s,id)=>s+(PP.exam.marks[id]||0),0);(PP.att[p.id]=PP.att[p.id]||[]).push({ts:Date.now(),score,max:p.max,used:PP.exam.used,marks:PP.exam.marks});
  p.qs.forEach(id=>{const got=PP.exam.marks[id]||0,full=got===PPQ[id].m;PP.pr[id]={ok:full,ts:Date.now()};const c='p:'+id;if(!RV.cards[c])RV.cards[c]={b:full?1:0,due:addDays(todayStr(),full?3:1),n:1,last:todayStr()};else if(!full){RV.cards[c].b=0;RV.cards[c].due=addDays(todayStr(),1);}});
  saveR();PP.exam=null;savePP();toast(`Saved: ${score} / ${p.max}. Questions you didn't get full marks on will come back in your review.`,'big');if(score>=p.max*0.7)cheer();render();return;}
 const pr=e.target.closest('[data-pprev]');if(pr){const w=pr.closest('.ppq');const a=$('.ans',w);a.hidden=!a.hidden;pr.textContent=a.hidden?'Show the mark scheme':'Hide the mark scheme';pr.setAttribute('aria-expanded',!a.hidden);return;}
 const ps=e.target.closest('[data-ppself]');if(ps){ppSelf(ps.dataset.ppself,ps.dataset.ok==='1');const w=ps.closest('.ppq');const tag=$('.pptag',w);const q=PPQ[ps.dataset.ppself];tag.textContent=`[${q.m} mark${q.m>1?'s':''}] · last time: ${ps.dataset.ok==='1'?'right':'not yet'}`;renderDropdown();return;}
});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.ppans){PP.mk['t:'+t.dataset.ppans]=t.value;savePP();}});

/* =================== SCIENTIFIC CALCULATOR =================== */
const Calc=(function(){
 // safe parser: numbers, + − × ÷ ^, brackets, functions, π, e, Ans; no eval
 function tokenize(s){const t=[];let i=0;s=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
  while(i<s.length){const c=s[i];
   if(/\s/.test(c)){i++;continue;}
   if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;const v=s.slice(i,j);if((v.match(/\./g)||[]).length>1||v==='.')throw Error('number');t.push({k:'n',v:parseFloat(v)});i=j;continue;}
   if(/[a-zπ√∛]/i.test(c)){let m=s.slice(i).match(/^(sin|cos|tan|log|ln|Ans|π|e|√|∛)/);if(!m)throw Error('name');const w=m[1];i+=w.length;
    if(w==='π')t.push({k:'n',v:Math.PI});else if(w==='e')t.push({k:'n',v:Math.E});else if(w==='Ans')t.push({k:'ans'});else t.push({k:'f',v:w});continue;}
   if('+-*/^()'.includes(c)){t.push({k:c});i++;continue;}
   if(c==='²'){t.push({k:'^'});t.push({k:'n',v:2});i++;continue;}
   throw Error('char');}
  return t;}
 function parse(tokens,ans,deg){let p=0;const peek=()=>tokens[p],eat=k=>{if(!tokens[p]||tokens[p].k!==k)throw Error('expected '+k);return tokens[p++];};
  const rad=x=>deg?x*Math.PI/180:x;
  const FN={sin:x=>Math.sin(rad(x)),cos:x=>Math.cos(rad(x)),tan:x=>Math.tan(rad(x)),log:Math.log10,ln:Math.log,'√':Math.sqrt,'∛':Math.cbrt};
  function expr(){let v=term();while(peek()&&(peek().k==='+'||peek().k==='-')){const o=tokens[p++].k;const r=term();v=o==='+'?v+r:v-r;}return v;}
  function term(){let v=unary();for(;;){const t=peek();if(!t)break;if(t.k==='*'||t.k==='/'){p++;const r=unary();v=t.k==='*'?v*r:v/r;}else if(t.k==='n'||t.k==='('||t.k==='f'||t.k==='ans'){v=v*unary();}else break;}return v;}
  function unary(){const t=peek();if(t&&t.k==='-'){p++;return -unary();}if(t&&t.k==='+'){p++;return unary();}return power();}
  function power(){const b=atom();if(peek()&&peek().k==='^'){p++;const e=unary();return Math.pow(b,e);}return b;}
  function atom(){const t=peek();if(!t)throw Error('end');
   if(t.k==='n'){p++;return t.v;}if(t.k==='ans'){p++;return ans;}
   if(t.k==='('){p++;const v=expr();if(peek()&&peek().k===')')p++;return v;}
   if(t.k==='f'){p++;const arg=(peek()&&peek().k==='(')?(p++,(()=>{const v=expr();if(peek()&&peek().k===')')p++;return v;})()):power();return FN[t.v](arg);}
   throw Error('unexpected');}
  const v=expr();if(p<tokens.length)throw Error('extra');return v;}
 function fmt(v){if(!isFinite(v))return 'Math error';if(v===0)return '0';const a=Math.abs(v);
  if(a>=1e10||a<1e-6){const [m,e]=v.toExponential(9).split('e');return `${String(+m)} × 10^${(+e).toString().replace('-','−')}`;}
  return String(+v.toPrecision(10)).replace('-','−');}
 return{run:(s,ans,deg)=>fmt(parse(tokenize(s),ans,deg)),num:(s,ans,deg)=>parse(tokenize(s),ans,deg),fmt};
})();

function calcHtml(){const K=[['sin','fn','sin('],['cos','fn','cos('],['tan','fn','tan('],['log','fn','log('],['ln','fn','ln('],['DEL','op','del'],
 ['√','fn','√('],['∛','fn','∛('],['x²','fn','²'],['xʸ','fn','^'],['x⁻¹','fn','^(−1)'],['AC','op','ac'],
 ['7','',  '7'],['8','','8'],['9','','9'],['(','op','('],[')','op',')'],['÷','op','÷'],
 ['4','','4'],['5','','5'],['6','','6'],['π','fn','π'],['Ans','fn','Ans'],['×','op','×'],
 ['1','','1'],['2','','2'],['3','','3'],['×10ˣ','fn','×10^('],['(−)','fn','−'],['−','op','−'],
 ['0','','0'],['.','','.'],['e','fn','e'],['=','eq','='],['=','eq','='],['+','op','+']];
 return `<div class="calc" id="calc" hidden><div class="crow"><span class="tiny">Scientific calculator</span><button class="nbtn" id="cDeg" aria-pressed="true" title="Angle unit for sin, cos and tan">DEG</button></div>
 <div class="cdisp" aria-live="polite"><div class="cexp" id="cExp"></div><div class="cres" id="cRes">0</div></div>
 <div class="ckeys">${K.map((k,i)=>i===34?'':`<button class="${k[1]}" data-ck="${esc(k[2])}" ${i===33?'style="grid-column:span 2"':''} aria-label="${k[0]==='='?'equals':esc(k[0])}">${k[0]}</button>`).join('')}</div>
 <div class="row" style="justify-content:flex-end"><button class="nbtn" id="cIns" title="Put this calculation into my notes">Insert into notes</button></div></div>`;}

/* =================== NOTES (with calculator) =================== */
(function notes(){
 let N={html:'',open:false,x:null,y:null,calc:false};try{Object.assign(N,JSON.parse(localStorage.getItem(NKEY)||'{}'));}catch(e){}
 const saveN=()=>{try{localStorage.setItem(NKEY,JSON.stringify(N));}catch(e){}};
 const fab=document.createElement('button');fab.className='fab';fab.id='notesFab';fab.setAttribute('aria-label','Open my notes and calculator');fab.title='My notes and calculator';
 fab.innerHTML=`<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 3h10l4 4v14H5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 10h8M8 14h8M8 18h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
 const pn=document.createElement('section');pn.className='notes';pn.id='notesPanel';pn.hidden=true;pn.setAttribute('role','dialog');pn.setAttribute('aria-label','My notes');
 pn.innerHTML=`<div class="nhead" id="nDrag"><b>My notes</b><span class="tiny" id="nStatus">Saved</span><span class="spacer"></span>
  <button class="nbtn" id="nCalc" aria-pressed="false" title="Show the calculator"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 7h8M8 12h2M12 12h2M8 16h2M12 16h2M16 12v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Calculator</button>
  <button class="nbtn" id="nExport" title="Export as a Word document"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Export</button>
  <button class="nbtn" id="nMin" title="Minimize" aria-label="Minimize notes"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button></div>
  ${calcHtml()}
  <div class="ntools" role="toolbar" aria-label="Formatting">
   <button data-cmd="bold" title="Bold"><b>B</b></button><button data-cmd="italic" title="Italic"><i>I</i></button><button data-cmd="underline" title="Underline"><u>U</u></button>
   <button data-cmd="h3" title="Heading">H</button><button data-cmd="insertUnorderedList" title="Bullet list">• List</button><button data-cmd="insertOrderedList" title="Numbered list">1. List</button>
   <button data-cmd="sup" title="Raise the selected text, for powers like 10²">x²</button><button data-cmd="tag" title="Add a heading for the chapter you're on">+ Chapter heading</button></div>
  <div class="ned" id="nEd" contenteditable="true" spellcheck="true" aria-label="Notes text" data-ph="Write your own notes here. They stay the same in every chapter."></div>`;
 document.body.append(fab,pn);
 const ed=$('#nEd');ed.innerHTML=N.html||'';
 const place=()=>{if(N.x!=null&&innerWidth>700){pn.style.left=Math.min(Math.max(8,N.x),innerWidth-pn.offsetWidth-8)+'px';pn.style.top=Math.min(Math.max(8,N.y),innerHeight-80)+'px';pn.style.right='auto';pn.style.bottom='auto';}};
 const show=o=>{N.open=o;pn.hidden=!o;fab.hidden=o;saveN();if(o){place();if(!N.calc)ed.focus();}};
 fab.onclick=()=>show(true);$('#nMin').onclick=()=>show(false);
 let tm=null;ed.addEventListener('input',()=>{$('#nStatus').textContent='Saving…';clearTimeout(tm);tm=setTimeout(()=>{N.html=ed.innerHTML;saveN();$('#nStatus').textContent='Saved';},400);});
 $$('.ntools button',pn).forEach(b=>{b.addEventListener('mousedown',e=>e.preventDefault());b.onclick=()=>{const c=b.dataset.cmd;ed.focus();
  if(c==='h3'){const cur=document.queryCommandValue('formatBlock').toLowerCase();document.execCommand('formatBlock',false,cur==='h3'?'div':'h3');}
  else if(c==='sup')document.execCommand('superscript',false,null);
  else if(c==='tag'){const label=S.view==='chapter'?`${chName(CUR)}: ${CHD.title}`:S.view==='times'?'Times table':'General notes';const sel=getSelection();const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);sel.removeAllRanges();sel.addRange(r);document.execCommand('insertHTML',false,`<h3>${esc(label)}</h3><div><br></div>`);}
  else document.execCommand(c,false,null);ed.dispatchEvent(new Event('input'));};});
 // calculator
 const calc=$('#calc'),cb=$('#nCalc');let expr='',ans=0,deg=true,last=null;
 const showCalc=o=>{N.calc=o;calc.hidden=!o;cb.setAttribute('aria-pressed',o);saveN();};
 cb.onclick=()=>showCalc(!N.calc);showCalc(!!N.calc);
 const upd=(res)=>{$('#cExp').textContent=expr||' ';if(res!=null)$('#cRes').textContent=res;else{try{$('#cRes').textContent=expr?Calc.run(expr,ans,deg):'0';$('#cRes').style.opacity=.55;}catch(e){$('#cRes').style.opacity=.55;}}};
 const doEq=()=>{if(!expr)return;try{const v=Calc.num(expr,ans,deg);const r=Calc.fmt(v);last={expr,r};if(isFinite(v))ans=v;$('#cRes').style.opacity=1;upd(r);expr='';}catch(e){$('#cRes').style.opacity=1;upd('Syntax error');}};
 calc.addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(!b)return;const k=b.dataset.ck;
  if(k==='ac'){expr='';last=null;$('#cRes').style.opacity=1;upd('0');return;}
  if(k==='del'){expr=expr.replace(/(sin\(|cos\(|tan\(|log\(|ln\(|√\(|∛\(|×10\^\(|Ans|\^\(−1\)|.)$/,'');upd();return;}
  if(k==='='){doEq();return;}
  if(!expr&&last&&/^[+×÷^²−]/.test(k)&&k!=='−'){expr='Ans';}
  expr+=k;upd();});
 $('#cDeg').onclick=()=>{deg=!deg;$('#cDeg').textContent=deg?'DEG':'RAD';$('#cDeg').setAttribute('aria-pressed',deg);upd();};
 calc.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doEq();}});
 $('#cIns').onclick=()=>{const txt=last?`${last.expr} = ${last.r}`:($('#cRes').textContent||'');if(!txt.trim())return;const sel=getSelection();const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);sel.removeAllRanges();sel.addRange(r);document.execCommand('insertHTML',false,`<div>${esc(txt)}</div>`);ed.dispatchEvent(new Event('input'));};
 // drag
 let d=null;$('#nDrag').addEventListener('pointerdown',e=>{if(e.target.closest('button')||innerWidth<=700)return;const r=pn.getBoundingClientRect();d=[e.clientX-r.left,e.clientY-r.top];$('#nDrag').setPointerCapture(e.pointerId);});
 $('#nDrag').addEventListener('pointermove',e=>{if(!d)return;N.x=e.clientX-d[0];N.y=e.clientY-d[1];place();});
 $('#nDrag').addEventListener('pointerup',()=>{if(d){d=null;saveN();}});
 // export to Word
 const loadDocx=()=>window.docx?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js';s.onload=res;s.onerror=()=>rej(new Error('load'));document.head.appendChild(s);});
 $('#nExport').onclick=async()=>{const st=$('#nStatus');N.html=ed.innerHTML;saveN();
  if(!ed.textContent.trim()){st.textContent='Write something first, then export.';return;}
  st.textContent='Preparing your document…';
  try{await loadDocx();}catch(e){st.textContent='Could not load the Word export tool. Check the internet connection.';return;}
  const D=window.docx;let inst=0;
  const runs=(node,f,out)=>{if(node.nodeType===3){if(node.textContent)out.push(new D.TextRun({text:node.textContent,bold:f.b,italics:f.i,underline:f.u?{}:undefined,superScript:f.sup}));return;}
   if(node.nodeType!==1)return;const t=node.tagName;if(t==='BR'){out.push(new D.TextRun({text:'',break:1}));return;}
   const g={...f};const sw=node.style||{};if(t==='B'||t==='STRONG'||sw.fontWeight==='bold'||+sw.fontWeight>=600)g.b=true;if(t==='I'||t==='EM'||sw.fontStyle==='italic')g.i=true;if(t==='U'||(sw.textDecoration||'').includes('underline'))g.u=true;if(t==='SUP')g.sup=true;
   node.childNodes.forEach(c=>runs(c,g,out));};
  const blocks=root=>{const ps=[];let inl=[];const flush=()=>{if(inl.length){ps.push(new D.Paragraph({children:inl,spacing:{after:120}}));inl=[];}};
   root.childNodes.forEach(n=>{if(n.nodeType===1&&/^(P|DIV|H1|H2|H3|H4|UL|OL|BLOCKQUOTE)$/.test(n.tagName)){flush();const t=n.tagName;
     if(t==='UL'||t==='OL'){const k=inst++;[...n.children].forEach(li=>{const r=[];runs(li,{},r);ps.push(new D.Paragraph(t==='UL'?{children:r,bullet:{level:0}}:{children:r,numbering:{reference:'num',level:0,instance:k}}));});}
     else if(/^H/.test(t)){const r=[];runs(n,{},r);ps.push(new D.Paragraph({children:r,heading:D.HeadingLevel.HEADING_2,spacing:{before:240,after:120}}));}
     else if([...n.children].some(c=>/^(UL|OL|H1|H2|H3|DIV|P)$/.test(c.tagName)))blocks(n).forEach(p=>ps.push(p));
     else{const r=[];runs(n,{},r);ps.push(new D.Paragraph({children:r,spacing:{after:120}}));}}
    else{const r=[];runs(n,{},r);inl.push(...r);}});flush();return ps;};
  try{const doc=new D.Document({creator:'Sofia Magdy',title:'Maths notes',
    numbering:{config:[{reference:'num',levels:[{level:0,format:D.LevelFormat.DECIMAL,text:'%1.',alignment:D.AlignmentType.START,style:{paragraph:{indent:{left:720,hanging:360}}}}]}]},
    styles:{default:{document:{run:{font:'Calibri',size:24}}}},
    sections:[{children:[new D.Paragraph({text:"Sofia Magdy's Maths Notes",heading:D.HeadingLevel.TITLE}),new D.Paragraph({children:[new D.TextRun({text:'Cambridge Lower Secondary Mathematics 9 · exported '+new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'}),italics:true,color:'615756'})],spacing:{after:240}}),...blocks(ed)]}]});
   const blob=await D.Packer.toBlob(doc);const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download='Sofia maths notes.docx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);st.textContent='Exported.';
  }catch(err){st.textContent='Could not export the notes. Please try again.';}};
 if(N.open)show(true);
})();

/* =================== RESET =================== */
function closeReset(){$('#resetPanel').hidden=true;$('#resetBtn').setAttribute('aria-expanded','false');}
function renderReset(stage){const p=$('#resetPanel');const sec=S.sec[CUR];const t=TOPICS.find(x=>x.id===sec);const lbl=secLabel(CUR,sec);
 if(stage==='chapter'){p.innerHTML=`<b>Reset all of ${chName(CUR)}?</b><p>This clears every quick check, typed answer, tick, key word card and quiz score in ${chName(CUR)}, and closes its steps again. Your stickers, notes and other chapters are kept.</p><div class="resetopts"><button class="btn primary" data-resetconfirm="chapter">Yes, reset ${chName(CUR)}</button><button class="btn" id="resetNo">Cancel</button></div>`;return;}
 if(stage==='all'){p.innerHTML=`<b>Reset the whole Maths Hub?</b><p>This clears everything in every chapter, on every device that uses this Study Hub, and empties Study later and the Sticker board. Your notes, your tricky times table facts and your font are kept. It can't be undone.</p><div class="resetopts"><button class="btn primary" data-resetconfirm="all">Yes, reset everything</button><button class="btn" id="resetNo">Cancel</button></div>`;return;}
 let what,btn;
 if(t){what=`This clears your quick check answers, typed answers and ticks in ${lbl}, and closes its steps again so you can start the topic fresh. Your stickers stay on your Sticker board.`;btn=`Reset this topic`;}
 else if(sec==='cards'){what=`This clears your "Got it" and "Not yet" marks on the ${chName(CUR)} key word cards.`;btn='Reset the key word cards';}
 else if(sec==='cyp'){what=`This clears your typed answers to the ${chName(CUR)} Check your progress questions.`;btn='Reset Check your progress';}
 else if(sec==='quiz'){what=`This clears your best score and the questions you got wrong in the ${chName(CUR)} mixed quiz.`;btn='Reset the quiz';}
 else{what='There is nothing to reset on this page.';btn='';}
 p.innerHTML=`<b>${btn?btn+'?':'Reset'}</b><p>${what}</p><div class="resetopts">${btn?`<button class="btn primary" data-reset="section">${btn}</button>`:''}<button class="btn" id="resetNo">Cancel</button></div><div class="resetopts"><span class="tiny">Need a bigger reset?</span><button class="linkbtn" data-reset="chapter">Reset all of ${chName(CUR)}</button><button class="linkbtn" data-reset="all">Reset the whole Maths Hub</button></div>`;}
function resetTopic(t){t.steps.forEach((s,i)=>{const k=t.id+'-'+i;delete S.checks[k];delete S.done[k];});t.bq.forEach((q,i)=>delete S.bq[t.id+'-'+i]);t.checklist.forEach((c,i)=>delete S.cl[t.id+'-'+i]);}
function doReset(w){const sec=S.sec[CUR];const t=TOPICS.find(x=>x.id===sec);let msg='';
 if(w==='all'){try{localStorage.removeItem(KEY);}catch(err){}S=DEF();useChapter(1);msg='The Maths Hub has been reset. Fresh start!';}
 else if(w==='chapter'){TOPICS.forEach(resetTopic);KEYWORDS.forEach(k=>delete S.cards[k.id]);CYP.forEach((c,i)=>delete S.bq['c'+CUR+'-cyp-'+i]);delete S.quiz[CUR];QZ=null;S.sec[CUR]=TOPICS[0].id;msg=`${chName(CUR)} has been reset.`;}
 else if(t){resetTopic(t);msg=`${secLabel(CUR,sec)} has been reset.`;}
 else if(sec==='cards'){KEYWORDS.forEach(k=>delete S.cards[k.id]);msg='Key word cards reset.';}
 else if(sec==='cyp'){CYP.forEach((c,i)=>delete S.bq['c'+CUR+'-cyp-'+i]);msg='Check your progress answers cleared.';}
 else if(sec==='quiz'){delete S.quiz[CUR];QZ=null;msg='Quiz score cleared.';}
 save();closeReset();render();window.scrollTo({top:0});if(msg)toast(msg);}

/* =================== EVENTS =================== */
function goView(v){if(v==='review')rvSync();S.view=v;save();openDD(false);render();enterAnim();window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});}
document.addEventListener('click',e=>{
 if(e.target.closest('#ddBtn')){openDD($('#ddMenu').hidden);return;}
 if(!e.target.closest('#dd')&&!$('#ddMenu').hidden)openDD(false);
 const chb=e.target.closest('[data-ch]');if(chb&&!chb.disabled){useChapter(+chb.dataset.ch);goView('chapter');return;}
 const pg=e.target.closest('[data-page]');if(pg){goView(pg.dataset.page);return;}
 if(e.target.closest('#fontBtn')){const m=$('#fontMenu');if(m){m.hidden=!m.hidden;$('#fontBtn').setAttribute('aria-expanded',!m.hidden);}return;}
 const fo=e.target.closest('.fontopt[data-font]');if(fo){P.font=+fo.dataset.font;saveP();applyFont();$$('.fontopt[data-font]').forEach(b=>b.setAttribute('aria-pressed',b===fo));return;}
 const fm=$('#fontMenu');if(fm&&!e.target.closest('#fontMenu')&&!fm.hidden){fm.hidden=true;const fb=$('#fontBtn');if(fb)fb.setAttribute('aria-expanded','false');}
 if(e.target.closest('#resetBtn')){const p=$('#resetPanel');if(p.hidden)renderReset();p.hidden=!p.hidden;$('#resetBtn').setAttribute('aria-expanded',!p.hidden);if(!p.hidden)window.scrollTo({top:0,behavior:'smooth'});return;}
 if(e.target.closest('#resetNo')){closeReset();return;}
 const rs=e.target.closest('[data-reset]');if(rs){const w=rs.dataset.reset;if(w==='chapter'||w==='all'){renderReset(w);return;}doReset(w);return;}
 const rc=e.target.closest('[data-resetconfirm]');if(rc){doReset(rc.dataset.resetconfirm);return;}
 if(e.target.closest('[data-back]')){goView('chapter');return;}
 const cc=e.target.closest('[data-clearcheck]');if(cc){const k=cc.dataset.clearcheck;delete S.checks[k];save();const box=cc.closest('.check');const y=box.getBoundingClientRect().top;render();const nb=$(`.check[data-key="${k}"]`);if(nb){window.scrollBy(0,nb.getBoundingClientRect().top-y);const o=$('.opt',nb);if(o)o.focus();}return;}
 const cq=e.target.closest('[data-clearbq]');if(cq){const k=cq.dataset.clearbq;delete S.bq[k];save();const w=cq.closest('.bqi');const ta=$('textarea',w);ta.value='';const an=$('.ans',w);an.hidden=true;const rb=$('[data-rev]',w);rb.textContent='Show the answer';rb.setAttribute('aria-expanded','false');ta.focus();return;}
 const pill=e.target.closest('[data-sec]');if(pill){S.sec[CUR]=pill.dataset.sec;save();render();enterAnim();return;}
 const go=e.target.closest('[data-go]');if(go){S.sec[CUR]=go.dataset.go;save();render();enterAnim();window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});return;}
 const rev=e.target.closest('[data-rev]');if(rev){const bw=rev.closest('.bqi');const n=bw?$('.ans',bw):rev.nextElementSibling;n.hidden=!n.hidden;rev.setAttribute('aria-expanded',!n.hidden);rev.textContent=n.hidden?(rev.closest('.bqi')?'Show the answer':'Think first, then tap to see'):'Hide';if(!n.hidden)n.classList.add('fadein');return;}
 const opt=e.target.closest('.check .opt');if(opt&&!opt.disabled&&!opt.closest('.rvcard')){const box=opt.closest('.check');const key=box.dataset.key;const fresh=!S.stk[key];S.checks[key]=+opt.dataset.i;S.done[key]=1;S.stk[key]=1;save();
  const y=box.getBoundingClientRect().top;render();const nb=$(`.check[data-key="${key}"]`);if(nb)window.scrollBy(0,nb.getBoundingClientRect().top-y);if(fresh)awardSticker(key);onStepAnswered(key,+opt.dataset.i===(stepRef(key)||{s:{check:{}}}).s.check.ans);return;}
 const lb=e.target.closest('[data-later]');if(lb){const k=lb.dataset.later;
  if(S.later[k]){delete S.later[k];toast('Removed from Study later.');}
  else{const [tid,si]=k.split(/-(?=\d+$)/);const t=TOPICS.find(x=>x.id===tid);S.later[k]={ch:CUR,topic:tid,i:+si,t:t?t.steps[+si].t:''};toast('Saved to Study later. Find it in the menu at the top.');}
  save();lb.outerHTML=laterBtn(k);renderDropdown();return;}
 const un=e.target.closest('[data-unlater]');if(un){delete S.later[un.dataset.unlater];save();render();return;}
 const gt=e.target.closest('[data-goto]');if(gt){const k=gt.dataset.goto;const it=S.later[k];useChapter(+gt.dataset.goch);S.sec[CUR]=it.topic;S.view='chapter';save();render();enterAnim();
  setTimeout(()=>{const el=document.getElementById('st-'+k);if(el)el.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});},80);return;}
 const flip=e.target.closest('[data-flip]');if(flip){flip.classList.toggle('on');return;}
 const mk=e.target.closest('[data-mark]');if(mk){S.cards[mk.dataset.mark]=mk.dataset.v;save();const f=mk.closest('.cardwrap').querySelector('.flip');f.classList.remove('known','unsure');f.classList.add(mk.dataset.v);renderPills();return;}
 if(e.target.closest('#qStart')){startQuiz();render();return;}
 const qa=e.target.closest('[data-qa]');if(qa&&QZ&&QZ.ans==null){QZ.ans=+qa.dataset.qa;const qi=QZ.order[QZ.pos];if(QZ.ans===QUIZ[qi].ans){QZ.score++;cheer();}else{QZ.wrong.push(qi);if(rvAdd('z:'+CUR+'-'+qi))saveR();}render();return;}
 if(e.target.closest('#qNext')){QZ.pos++;QZ.ans=null;if(QZ.pos>=QZ.order.length){S.quiz[CUR]={best:Math.max(qb()??0,QZ.score),wrong:QZ.wrong};save();}render();return;}
 // times table
 const tt=e.target.closest('[data-tt]');if(tt){T.tab=tt.dataset.tt;saveT();render();return;}
 const cell=e.target.closest('#ttTable td');if(cell){selectCell(+cell.dataset.a,+cell.dataset.b,false);return;}
 if(e.target.closest('#ttMark')&&TTsel){const k=tkey(...TTsel);if(T.marks[k])delete T.marks[k];else T.marks[k]=1;saveT();const c=$('#ttTable').tBodies[0].rows[TTsel[0]-1].cells[TTsel[1]];c.classList.toggle('mk',!!T.marks[k]);$('#ttMark').textContent=T.marks[k]?'★ Marked as tricky':'☆ Mark as tricky';renderDropdown();$$('[data-tt="tricky"] .m').forEach(m=>m.textContent=`(${Object.keys(T.marks).length})`);return;}
 if(e.target.closest('#ttJump')){const r=Math.round(+$('#ttR').value),c=Math.round(+$('#ttC').value);if(r>=1&&r<=100&&c>=1&&c<=100)selectCell(r,c,true);else toast('Pick a row and a column from 1 to 100.');return;}
 const one=e.target.closest('[data-one]');if(one){T.one=Math.min(100,Math.max(1,T.one+ +one.dataset.one));saveT();render();return;}
 if(e.target.closest('#oneGo')){const n=Math.round(+$('#oneN').value);if(n>=1&&n<=100){T.one=n;saveT();render();}else toast('Pick a number from 1 to 100.');return;}
 if(e.target.closest('#oneHide')){T.hide=!T.hide;saveT();render();return;}
 const sa=e.target.closest('[data-showans]');if(sa&&sa.classList.contains('hide')){sa.classList.remove('hide');return;}
 const star=e.target.closest('[data-star]');if(star){const k=star.dataset.star;if(T.marks[k])delete T.marks[k];else T.marks[k]=1;saveT();T.fc=null;
  if(T.tab==='one'){const on=!!T.marks[k];star.textContent=on?'★':'☆';star.setAttribute('aria-pressed',on);star.closest('.tcell').classList.toggle('mk',on);$$('[data-tt="tricky"] .m').forEach(m=>m.textContent=`(${Object.keys(T.marks).length})`);renderDropdown();}else render();return;}
 if(e.target.closest('#fcShow')){T.fc.show=true;render();return;}
 if(e.target.closest('#fcKeep')){T.fc.pos++;T.fc.show=false;render();return;}
 if(e.target.closest('#fcGot')){const k=T.fc.order[T.fc.pos%T.fc.order.length];delete T.marks[k];saveT();T.fc.order=T.fc.order.filter(x=>x!==k);T.fc.show=false;if(!T.fc.order.length)T.fc=null;toast(`Nice! ${k.replace('x',' × ')} is off your tricky list.`);render();return;}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#ddMenu').hidden){openDD(false);$('#ddBtn').focus();}const fm2=$('#fontMenu');if(fm2&&!fm2.hidden)fm2.hidden=true;}
 if(e.key==='Enter'&&(e.target.id==='ttR'||e.target.id==='ttC'))$('#ttJump').click();if(e.key==='Enter'&&e.target.id==='oneN')$('#oneGo').click();
 if(!$('#ddMenu').hidden&&(e.key==='ArrowDown'||e.key==='ArrowUp')){const o=$$('.ddopt:not(:disabled)',$('#ddMenu'));const i=o.indexOf(document.activeElement);e.preventDefault();(o[(i+(e.key==='ArrowDown'?1:-1)+o.length)%o.length]||o[0]).focus();}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.bq){S.bq[t.dataset.bq]=t.value;save();}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.cl){S.cl[t.dataset.cl]=t.checked;save();}});

/* review, wallet and past papers events */
document.addEventListener('click',e=>{
 const ro=e.target.closest('[data-rvopt]');if(ro&&!ro.disabled){const q=RV.q,id=q.order[q.pos],r=rvResolve(id);rvGrade(id,+ro.dataset.rvopt===r.c.ans,+ro.dataset.rvopt);render();return;}
 if(e.target.closest('[data-rvshow]')){RV.q.show=true;saveR();render();return;}
 const rs=e.target.closest('[data-rvself]');if(rs){const q=RV.q;q.show=false;rvGrade(q.order[q.pos],rs.dataset.rvself==='1');render();return;}
 if(e.target.closest('#rvTTgo')){const q=RV.q,r=rvResolve(q.order[q.pos]);const v=+$('#rvTT').value;rvGrade(q.order[q.pos],v===r.a*r.b);render();return;}
 if(e.target.closest('#rvNext')){rvNext();render();window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});return;}
 if(e.target.closest('[data-rvgo]')){goView('review');return;}
 if(e.target.closest('#wSetPin')){const p=$('#wPin').value.trim();if(!/^\d{4,8}$/.test(p)){$('#wMsg').textContent='Use 4 to 8 digits.';return;}hashPin(p).then(h=>{WAL.pin=h;saveW();render();toast('PIN saved.');});return;}
 if(e.target.closest('#wPay')){const p=$('#wPin').value.trim(),amt=Math.round(+$('#wAmt').value*100)/100;hashPin(p).then(h=>{if(h!==WAL.pin){$('#wMsg').textContent='That PIN is not right.';return;}const bal=wEarned()-wPaid();if(!(amt>0)||amt>bal){$('#wMsg').textContent=`Enter an amount from RM1 to ${rm(bal)}.`;return;}WAL.paid.push({amt,ts:Date.now()});saveW();render();toast(`Recorded: ${rm(amt)} paid out.`);});return;}
 if(e.target.closest('#wPre')){const p=$('#wPin').value.trim();hashPin(p).then(h=>{if(h!==WAL.pin){$('#wMsg').textContent='Enter your PIN first.';return;}const st=WAL.pre.steps.slice(),tp=WAL.pre.topics.slice();WAL.pre.steps=[];WAL.pre.topics=[];let tot=0;st.forEach(k=>{tot+=earn('s:'+k,wValue('s:'+k),'Step finished before the wallet started',true);});tp.forEach(t=>{tot+=earn('t:'+t,wValue('t:'+t),'Topic finished before the wallet started',true);});Object.keys(CHAPTERS_DATA).forEach(u=>{const b0=wEarned();wCheckUnit(u,true);tot+=wEarned()-b0;});saveW();render();if(tot)coinFly(tot,'Earlier progress added');});return;}
});
document.addEventListener('change',e=>{if(e.target.id==='wSound'){WAL.sound=e.target.checked;saveW();}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='rvTT')$('#rvTTgo').click();});
wNormalize();Object.keys(CHAPTERS_DATA).forEach(u=>wCheckUnit(u,true));rvSync();
useChapter(S.ch??1);if(!['chapter','later','stickers','times','review','wallet','papers'].includes(S.view))S.view='chapter';render();enterAnim();

/* =================== STUDY HUB BRIDGE ===================
   Publishes this hub's chapter/topic index and progress summary so the
   Study Hub home page and the shared Build Your Plan calendar can use them. */
(function hubBridge(){
 try{
  const chapters=[];
  (typeof BOOK_CHAPTERS!=='undefined'?BOOK_CHAPTERS:[]).forEach(c=>chapters.push({n:c[0],title:c[1],topics:[]}));
  Object.keys(CHAPTERS_DATA).map(Number).forEach(n=>{
   const D=CHAPTERS_DATA[n];let row=chapters.find(c=>c.n===n);
   if(!row){row={n,title:D.title,topics:[]};chapters.push(row);}
   row.title=D.title;row.topics=D.topics.map(t=>({id:t.id,title:t.title}));
  });
  chapters.sort((a,b)=>a.n-b.n);
  localStorage.setItem('hub-idx-math',JSON.stringify({chapters}));
 }catch(e){}
 function publish(){
  try{
   const st=allSteps(),done=st.filter(s=>S.done[s.key]).length;
   const ch=S.ch||1,D=CHAPTERS_DATA[ch];
   const sec=(S.sec&&S.sec[ch])||'';
   const tp=D&&D.topics.find(t=>t.id===sec);
   const prev=JSON.parse(localStorage.getItem('hub-sum-math')||'{}');
   const z=n=>String(n).padStart(2,'0'),d=new Date();
   localStorage.setItem('hub-sum-math',JSON.stringify({
    total:st.length,done,pct:st.length?Math.round(done/st.length*100):0,
    last:{label:'Chapter '+ch+(tp?' · '+tp.title:(D?' · '+D.title:'')),ch},
    lastAt:done!==prev.done||!prev.lastAt?`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`:prev.lastAt}));
  }catch(e){}
 }
 const inner=save;save=function(){inner.apply(this,arguments);publish();};
 publish();
})();
