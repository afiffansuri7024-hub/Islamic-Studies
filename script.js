const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function route(){let p=location.hash.slice(1);if(!$('section#'+(p||'home')))p='home';p=p||'home';
$$('section').forEach(s=>s.hidden=s.id!==p);$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+p));scrollTo(0,0)}
addEventListener('hashchange',route);route();

// Add new chapters here
[['Chapter 1'],['Chapter 2'],['Chapter 3: The Qur’an, the Unique Book','#notes'],['Chapter 4']].forEach(([t,url])=>{const b=document.createElement('button');b.className='ch';b.disabled=!url;b.innerHTML='<b>'+t+'</b><br>'+(url?'Notes, flashcards and quiz ready':'Notes coming soon');b.onclick=()=>location.href=url;$('#list').append(b)});

$$('#notes h2').forEach(h=>{const b=document.createElement('button');b.textContent=h.textContent;b.onclick=()=>h.scrollIntoView({behavior:'smooth'});$('#jump').append(b)});
$$('#cols button').forEach(b=>b.onclick=()=>{$$('#cols button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#cmp tr').forEach(r=>[...r.cells].forEach((c,i)=>c.classList.toggle('hl',i==b.dataset.c)))});

const S=[['Stage 1: the whole Qur’an','Produce a book similar to the entire Qur’an. Surah al-Isra’ (17:88)'],['Stage 2: ten surahs','Produce ten surahs similar to those of the Qur’an. Surah Hud (11:13–14)'],['Stage 3: one surah','Produce even one similar surah. Surah Yunus (10:38) and Surah al-Baqarah (2:23)']];
S.forEach(([t,d],i)=>{const b=document.createElement('button');b.className='stage';b.style.maxWidth=100-i*18+'%';b.textContent=t;b.onclick=()=>{$$('.stage').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#sinfo').textContent=d};$('#stages').append(b)});$('.stage').click();

let C=[['qara’a','Arabic verb meaning “to read” or “to recite”; the root of the word Qur’an'],['Al-Furqan','“The Distinction” between right and wrong'],['Adh-Dhikr','“The Reminder”'],['Hadith Qudsi','Meaning from Allah, words from the Prophet (PBUH)'],['Hadith Nabawi','Words, actions and approvals of Prophet Muhammad (PBUH)'],['Salah','The Islamic prayer'],['Miracle','A supernatural or extraordinary event that humans cannot imitate'],['’Ukkaaz','Arabian fair where poets gathered to compete'],['Surah','A chapter of the Qur’an']],n=0,f=0;
function card(){$('#card').textContent=C[n][f];$('#count').textContent=`Card ${n+1} of ${C.length}. Tap the card to flip it.`}
$('#card').onclick=()=>{f=1-f;card()};
const go=d=>{n=(n+d+C.length)%C.length;f=0;card()};
$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);$('#mix').onclick=()=>{C.sort(()=>Math.random()-.5);n=f=0;card()};card();

// question, correct answer first
const Q=[['The word Qur’an comes from qara’a, which means…','To read or recite','To write or record','To guide or teach'],['Which name means “The Distinction”?','Al-Furqan','Adh-Dhikr','Surah'],['In Hadith Qudsi…','Meaning is from Allah, words from the Prophet','Words and meaning are both from Allah','Words and meaning are both from the Prophet'],['Which is one of man’s three main relationships?','With himself','With his wealth only','With poetry'],['Why did Prophet Musa’s miracle suit his people?','They were skilled in magic','They were skilled in medicine','They were skilled in poetry'],['Which surah challenges mankind to produce ten surahs?','Hud (11:13–14)','Yunus (10:38)','Al-Isra’ (17:88)'],['’Ukkaaz was known for…','Poetry competitions','Medical schools','Magic contests'],['How long does the Qur’an remain a miracle?','Until the Last Day','Only during the Prophet’s lifetime','Until the poets replied']];
function quiz(i,score){const box=$('#q');if(i==Q.length){box.innerHTML=`<div class="box tip"><b>You scored ${score} out of ${Q.length}.</b> ${score>6?'Masha’Allah, excellent work!':'Review the notes and try again.'}</div>`;const r=document.createElement('button');r.textContent='Try again';r.onclick=()=>quiz(0,0);box.append(r);return}
const [q,a,...w]=Q[i];box.innerHTML=`<p>Question ${i+1} of ${Q.length}</p><h3>${q}</h3>`;
const btns=[a,...w].sort(()=>Math.random()-.5).map(o=>{const b=document.createElement('button');b.className='opt';b.textContent=o;box.append(b);return b});
btns.forEach(b=>b.onclick=()=>{const ok=b.textContent===a;btns.forEach(x=>{x.disabled=true;if(x.textContent===a)x.classList.add('right')});if(!ok)b.classList.add('wrong');const nx=document.createElement('button');nx.textContent=i<Q.length-1?'Next question':'See my score';nx.onclick=()=>quiz(i+1,score+ok);box.append(nx)})}
quiz(0,0);

[['Define “Qur’an” from its Arabic root and give two other names.','From qara’a, to read or recite. Other names: Al-Furqan and Adh-Dhikr.'],['What is the main difference between the Qur’an and Hadith Qudsi?','Qur’an: words and meaning from Allah. Hadith Qudsi: meaning from Allah, words from the Prophet (PBUH).'],['State the main theme and three relationships.','A call to believe in Allah and do righteous deeds as He defines. Relationships: with Allah, with himself, with creation.'],['Why can our usual ideas about books make the Qur’an hard to understand?','It is not arranged like ordinary books or always by date; topics mix in one passage and the main theme repeats.'],['How did Musa’s or ’Eesa’s miracle match their people?','Musa’s staff defeated skilled magicians. ’Eesa healed by Allah’s permission among people known for medicine.'],['Outline the three challenge stages with references.','Whole Qur’an (17:88), ten surahs (11:13–14), one surah (10:38 and 2:23).']].forEach(([q,a],i)=>$('#sa').insertAdjacentHTML('beforeend',`<details><summary>${i+1}. ${q}</summary>${a}</details>`));

const K=['Define Qur’an (qara’a), Al-Furqan and Adh-Dhikr','Compare Qur’an, Hadith Qudsi and Hadith Nabawi','Recall the main theme, 3 relationships and 4 messages','Explain the 4 principles of literary style','Define miracle and list 3 reasons Allah sent them','Match Musa’s and ’Eesa’s miracles to their people','Name 3 other miracles of Prophet Muhammad (PBUH)','List the 3 challenge stages and surah references'];
let done=[];try{done=JSON.parse(localStorage.getItem('c3'))||[]}catch(e){}
function checks(){$('#checks').innerHTML=K.map((t,i)=>`<label><input type="checkbox" value="${i}" ${done.includes(i)?'checked':''}>${t}</label>`).join('');tally()}
function tally(){$('#bar').value=done.length;$('#ready').textContent=done.length==8?'All 8 done. You’re ready, in sha’ Allah!':done.length+' of 8 topics confident'}
function save(){try{localStorage.setItem('c3',JSON.stringify(done))}catch(e){}}
$('#checks').onchange=()=>{done=$$('#checks input:checked').map(x=>+x.value);tally();save()};
$('#reset').onclick=()=>{done=[];save();checks()};checks();
