const pages=[...document.querySelectorAll('.mag-page')];
const titles=['VOGUE KAJU','The Eyes Tell Everything','Naturally One of a Kind','Her Little Universe','The Kaju Lookbook','Future CS in the Making','Sugar, Spice & Biscoff','Moments That Feel Like Her','The Soda Bottle Theory','Her World in Three Shades','23 Reasons We Love You','Who’s That Girl?'];
let current=0;let deferredInstall=null;let soundOn=false;let audioCtx=null;
const counter=document.getElementById('pageCounter'),progress=document.getElementById('progress');
const prev=document.getElementById('prevBtn'),next=document.getElementById('nextBtn');
function showPage(n){const old=current;current=Math.max(0,Math.min(pages.length-1,n));pages.forEach((p,i)=>{p.classList.toggle('active',i===current);p.setAttribute('aria-hidden',i!==current)});counter.textContent=String(current+1).padStart(2,'0')+' / 12';progress.style.width=((current+1)/12*100)+'%';prev.disabled=current===0;next.disabled=current===11;document.getElementById('nextTextBtn').textContent=current===11?'BACK TO COVER ↺':'NEXT PAGE →';if(old!==current){if(soundOn)playPageChime();sprinkleHearts();}}
function goNext(){showPage(current===11?0:current+1)}function goPrev(){showPage(current===0?0:current-1)}
prev.addEventListener('click',goPrev);next.addEventListener('click',goNext);document.getElementById('nextTextBtn').addEventListener('click',goNext);
const list=document.getElementById('contentsList');titles.forEach((t,i)=>{const b=document.createElement('button');b.innerHTML=`<span>${String(i+1).padStart(2,'0')}</span>${t}`;b.addEventListener('click',()=>{showPage(i);document.getElementById('contentsPanel').hidden=true});list.appendChild(b)});
document.getElementById('contentsBtn').addEventListener('click',()=>document.getElementById('contentsPanel').hidden=false);document.getElementById('closeContents').addEventListener('click',()=>document.getElementById('contentsPanel').hidden=true);
let startX=0;const stage=document.getElementById('pageStage');stage.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX},{passive:true});stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>45){dx<0?goNext():goPrev()}},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')goNext();if(e.key==='ArrowLeft')goPrev();if(e.key==='Escape')document.getElementById('contentsPanel').hidden=true});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;document.getElementById('installBtn').hidden=false});
document.getElementById('installBtn').addEventListener('click',async()=>{
  const btn=document.getElementById('installBtn');
  if(deferredInstall){
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall=null;
    btn.hidden=true;
    return;
  }
  alert('To install The Kaju Edition:\n\nBrave: Open the menu (☰ or ⋮) and choose Install app or Add to Home Screen.\n\nSafari on iPhone: Tap Share, then Add to Home Screen.');
});
// Private edition: do not register an offline service worker or cache personal photos.
if ('serviceWorker' in navigator) window.addEventListener('load', async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(r => r.unregister())); if ('caches' in window) { const keys = await caches.keys(); await Promise.all(keys.filter(k => k.startsWith('kaju-edition')).map(k => caches.delete(k))); } } catch (_) {} });
// Cute, lightweight Web Audio chimes. Audio starts only after the reader opts in.
function getAudio(){if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx;}
function playNotes(notes, volume=.045){try{const ctx=getAudio();const now=ctx.currentTime;notes.forEach(([freq,delay,duration],i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.setValueAtTime(freq,now+delay);gain.gain.setValueAtTime(.0001,now+delay);gain.gain.exponentialRampToValueAtTime(volume,now+delay+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+delay+duration);osc.connect(gain).connect(ctx.destination);osc.start(now+delay);osc.stop(now+delay+duration+.04);});}catch(e){/* Audio is an optional enhancement. */}}
function playPageChime(){playNotes([[659.25,0,.20],[783.99,.075,.24]],.035)}
function playSparkle(){playNotes([[987.77,0,.18],[1318.51,.09,.28],[1567.98,.17,.34]],.028)}
function sprinkleHearts(){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const stage=document.getElementById('pageStage');const bits=['♡','✧','✦','୨୧','⋆'];for(let i=0;i<9;i++){const el=document.createElement('span');el.className='heart-spark';el.textContent=bits[Math.floor(Math.random()*bits.length)];el.style.left=(12+Math.random()*76)+'%';el.style.top=(25+Math.random()*55)+'%';el.style.setProperty('--drift',(Math.random()*90-45)+'px');el.style.animationDelay=(Math.random()*.16)+'s';stage.appendChild(el);el.addEventListener('animationend',()=>el.remove(),{once:true});}}
document.getElementById('soundBtn').addEventListener('click',()=>{soundOn=!soundOn;const btn=document.getElementById('soundBtn');btn.textContent=soundOn?'♫ ON':'♫';btn.title=soundOn?'Cute page sounds: on':'Cute page sounds: off';btn.setAttribute('aria-label',soundOn?'Turn cute page sounds off':'Turn cute page sounds on');if(soundOn)playSparkle();else if(audioCtx){audioCtx.close();audioCtx=null;}});
showPage(0);
// Tiny "kawaii tap" interactions: hearts, stars and a soft pop on every tap/click.
function tapPop(x,y,origin){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layer=document.createElement('span');layer.className='tap-pop';layer.style.left=x+'px';layer.style.top=y+'px';
  layer.innerHTML='<i>♡</i><i>✦</i><i>✧</i><i>୨୧</i>';document.body.appendChild(layer);
  layer.addEventListener('animationend',()=>layer.remove(),{once:true});
  if(soundOn)playTapChime();
  if(origin && origin.animate){origin.animate([{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1.035)'},{transform:'scale(1)'}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'});}
}
function playTapChime(){playNotes([[880,0,.10],[1174.66,.045,.16]],.022)}
document.addEventListener('pointerdown',e=>{
  const target=e.target.closest('button,a,[role="button"],.photo-card,.feature-photo,.polaroid,.memory-card,.contents-item');
  if(!target)return;
  const r=target.getBoundingClientRect();
  tapPop(e.clientX,e.clientY,target);
},{passive:true});


// Kaju's interactive memory book: tap any photo for a full-screen view.
const photoFiles = Array.from({length:19},(_,i)=>i+1).filter(n=>n!==16).map(n=>`assets/kaju-photo-${String(n).padStart(2,'0')}.jpg`);
const photoCaptions = [
  'Those eyes. That smile. That whole little universe. ♡','A little moment, a lot of magic.','Pretty without even trying.','The kind of smile that stays with you.',
  'A memory worth keeping close.','Soft heart, brightest spark.','Main character energy, always.','A little joy, captured forever.',
  'Some moments just feel like Kaju.','Plushie dates and the cutest discoveries.','A face full of a thousand feelings.','One of my favourite views in the world.',
  'Effortlessly, unmistakably her.','A little sunshine in a photograph.','Pink things and a heart full of wonder.','Beautiful inside every frame.',
  'The girl with a whole universe in her eyes.','A moment I would happily relive.','Mermaid and Cutipie, forever and always. ♡'
];
let lightboxIndex=0;
const lightbox=document.getElementById('photoLightbox');
function openPhoto(index){lightboxIndex=(index+photoFiles.length)%photoFiles.length;const img=document.getElementById('lightboxImage');img.src=photoFiles[lightboxIndex];img.alt=`Kaju memory ${lightboxIndex+1}`;document.getElementById('lightboxCaption').textContent=photoCaptions[lightboxIndex];document.getElementById('lightboxCount').textContent=`${String(lightboxIndex+1).padStart(2,'0')} / 19`;lightbox.hidden=false;document.body.classList.add('overlay-open');if(soundOn)playSparkle();}
function closeOverlay(id){const el=document.getElementById(id);if(el){el.hidden=true;if(!document.querySelector('.memory-overlay:not([hidden])'))document.body.classList.remove('overlay-open');}}
function stepPhoto(delta){openPhoto(lightboxIndex+delta)}
document.querySelectorAll('.mag-page img').forEach(img=>{img.classList.add('photo-clickable');img.setAttribute('tabindex','0');img.setAttribute('role','button');img.setAttribute('aria-label',(img.alt||'Kaju photo')+' — open photo');img.addEventListener('click',()=>{const src=img.getAttribute('src')||'';const n=photoFiles.indexOf(src);openPhoto(n>=0?n:0);});img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click();}});});
document.getElementById('photoPrev').addEventListener('click',()=>stepPhoto(-1));document.getElementById('photoNext').addEventListener('click',()=>stepPhoto(1));
document.getElementById('galleryBtn').addEventListener('click',()=>{const grid=document.getElementById('galleryGrid');if(!grid.dataset.ready){photoFiles.forEach((src,i)=>{const b=document.createElement('button');b.className='gallery-thumb';b.type='button';b.innerHTML=`<img src="${src}" alt="Kaju memory ${i+1}" loading="lazy"><span>${String(i+1).padStart(2,'0')} <i>♡</i></span>`;b.addEventListener('click',()=>{closeOverlay('galleryModal');openPhoto(i);});grid.appendChild(b);});grid.dataset.ready='1';}document.getElementById('galleryModal').hidden=false;document.body.classList.add('overlay-open');if(soundOn)playSparkle();});
const surpriseNotes=[
 ['A little reminder','You do not have to be perfect to be extraordinary. Being wonderfully, honestly you is already everything. ♡'],
 ['For my Main Mermaid','If the world gets too loud, remember there is a little corner of it where you are loved exactly as you are.'],
 ['Your eyes, your magic','Your eyes tell a thousand stories. I hope every chapter ahead gives them reasons to sparkle. ✧'],
 ['Future CS, future star','One page, one subject, one brave day at a time. I believe in the girl who keeps showing up.'],
 ['A tiny wish','May life bring you soft mornings, pretty dresses, colourful bangles, good food and endless reasons to dance.'],
 ['A secret truth','You make the smallest things memorable. That is one of your superpowers. Never lose it. ♡'],
 ['Soda bottle wisdom','Even when the fizz gets big, your heart is still the sweetest part of you. Take a breath, little one.'],
 ['One in a million','There is no second Kaju. No replacement, no duplicate. Just your lovely, irreplaceable self. ୨୧']
];
function revealSurprise(){const note=surpriseNotes[Math.floor(Math.random()*surpriseNotes.length)];let idx=Math.floor(Math.random()*photoFiles.length);document.getElementById('surpriseTitle').textContent=note[0];document.getElementById('surpriseMessage').textContent=note[1];const im=document.getElementById('surpriseImage');im.src=photoFiles[idx];im.alt='A surprise memory of Kaju';const modal=document.getElementById('surpriseModal');modal.hidden=false;document.body.classList.add('overlay-open');if(soundOn)playSparkle();sprinkleHearts();}
document.getElementById('surpriseBtn').addEventListener('click',revealSurprise);

const loveLetterBtn=document.getElementById('loveLetterBtn');
const loveLetterModal=document.getElementById('loveLetterModal');
if(loveLetterBtn&&loveLetterModal){
  loveLetterBtn.addEventListener('click',()=>{
    loveLetterModal.hidden=false;
    document.body.classList.add('overlay-open');
    if(soundOn)playSparkle();
    sprinkleHearts();
  });
}
const openLoveLetter=document.getElementById('openLoveLetter');
if(openLoveLetter){
  openLoveLetter.addEventListener('click',()=>{
    document.getElementById('letterEnvelopeStage').classList.add('opened');
    document.getElementById('loveLetterPaper').hidden=false;
    openLoveLetter.setAttribute('aria-expanded','true');
    if(soundOn)playSparkle();
  });
}
document.getElementById('anotherSurprise').addEventListener('click',revealSurprise);

// Open When: five personal notes with five less-used Kaju photographs.
const openWhenMessages = [
  {
    title: "Open when you want a hug",
    description: "A little reminder that if I were there, I'd pull you into the warmest hug.",
    photo: "assets/kaju-photo-02.jpg",
    body: "Come here, my Kaju. Imagine me wrapping my arms around you and holding you close for as long as you need. No explanations, no questions, no need to pretend everything is okay. Just you, me, and the safest little hug. I'd gently kiss your forehead, hold your hand, and remind you that you never have to face every little thing alone. Whenever you need this hug, close your eyes and imagine me right beside you. Sending you the biggest, warmest hug in the whole world. ♡"
  },
  {
    title: "Open when you're angry",
    description: "A gentle reminder to take a breath, let the fizz settle, and remember how loved you are.",
    photo: "assets/kaju-photo-08.jpg",
    body: "Hey, my little soda bottle. Take a slow breath, okay? You don't have to fix everything this very second. Let the fizz settle and give yourself a little time. I am not asking you to stop feeling what you feel. I just want you to be gentle with yourself. You are allowed to have difficult moments, and you are loved through every one of them. Sending you a hug, a forehead kiss, and maybe your favourite snack. ♡"
  },
  {
    title: "Open when you need a smile",
    description: "A collection of reasons your smile is one of my favourite things.",
    photo: "assets/kaju-photo-13.jpg",
    body: "I wish you could see yourself the way I see you. Your smile can turn an ordinary moment into my favourite memory. The little expressions you make, the way your eyes light up, and the happiness you find in tiny things are all so precious to me. So here's your mission: smile once for yourself, once for all the lovely things waiting ahead, and one extra time because someone out here absolutely adores that smile. ♡"
  },
  {
    title: "Open when you can't sleep",
    description: "A soft goodnight message, as if I'm right there beside you.",
    photo: "assets/kaju-photo-17.jpg",
    body: "Close your eyes for a moment, get comfortable, and let today be done. You have done enough. You don't need to think about every little thing tonight. Imagine a quiet hug, a gentle goodnight kiss, and someone reminding you that tomorrow is a fresh start. I hope your dreams are soft, your sleep is peaceful, and you wake up feeling lighter. Goodnight, my Kaju. If I could, I'd stay right there until you drifted off. ♡"
  },
  {
    title: "Open when you need to feel loved",
    description: "A reminder that you are special, irreplaceable and my favourite person.",
    photo: "assets/kaju-photo-19.jpg",
    body: "You are not loved because you have to be perfect, cheerful, or strong all the time. You are loved simply because you are you. There is no second Kaju, no replacement, no duplicate. I love your little habits, your laughter, your moods, your kindness, and all the tiny things that make you who you are. I hope you never doubt how special you are to me. Out of all the people in this world, you are my favourite person to make memories with. I love you so, so much. ♡"
  }
];

const openWhenBtn = document.getElementById('openWhenBtn');
const openWhenModal = document.getElementById('openWhenModal');
const openWhenGrid = document.getElementById('openWhenGrid');

if (openWhenBtn && openWhenModal && openWhenGrid && !openWhenGrid.dataset.ready) {
  openWhenMessages.forEach((note, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'open-when-envelope';

    const photo = document.createElement('img');
    photo.src = note.photo;
    photo.alt = `Kaju photo for ${note.title}`;
    photo.loading = 'lazy';

    const seal = document.createElement('span');
    seal.className = 'open-when-seal';
    seal.textContent = ['♡', '୨୧', '✿', '☾', '♡'][index];

    const title = document.createElement('strong');
    title.textContent = note.title;

    const prompt = document.createElement('small');
    prompt.textContent = 'TAP TO OPEN ✧';

    card.append(photo, seal, title, prompt);
    card.addEventListener('click', () => {
      document.getElementById('openWhenPhoto').src = note.photo;
      document.getElementById('openWhenTitle').textContent = note.title;
      document.getElementById('openWhenDescription').textContent = note.description;
      document.getElementById('openWhenBody').textContent = note.body;
      document.getElementById('openWhenMessage').hidden = false;
      openWhenGrid.hidden = true;

      const messageCard = document.getElementById('openWhenMessage');
      const messagePhoto = document.getElementById('openWhenPhoto');

      messageCard.classList.remove('open-when-revealing');
      messagePhoto.classList.remove('open-when-photo-reveal');
      void messageCard.offsetWidth;
      messageCard.classList.add('open-when-revealing');
      messagePhoto.classList.add('open-when-photo-reveal');

      const panel = document.querySelector('.open-when-panel');
      const symbols = ['♡', '✧', '✦', '୨୧', '♥'];
      for (let i = 0; i < 14; i++) {
        const heart = document.createElement('span');
        heart.className = 'open-when-floating-heart';
        heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.left = (8 + Math.random() * 84) + '%';
        heart.style.setProperty('--heart-drift', (Math.random() * 100 - 50) + 'px');
        heart.style.animationDelay = (Math.random() * .35) + 's';
        panel.appendChild(heart);
        heart.addEventListener('animationend', () => heart.remove(), {once:true});
      }

      if (soundOn) playSparkle();
    });
    openWhenGrid.appendChild(card);
  });
  openWhenGrid.dataset.ready = '1';
}

if (openWhenBtn && openWhenModal) {
  openWhenBtn.addEventListener('click', () => {
    openWhenGrid.hidden = false;
    document.getElementById('openWhenMessage').hidden = true;
    openWhenModal.hidden = false;
    document.body.classList.add('overlay-open');
    if (soundOn) playSparkle();
    sprinkleHearts();
  });
}

document.getElementById('openWhenBack')?.addEventListener('click', () => {
  document.getElementById('openWhenMessage').hidden = true;
  openWhenGrid.hidden = false;
  openWhenGrid.querySelectorAll('.open-when-envelope').forEach((card, i) => {
    card.animate(
      [{opacity:0, transform:'translateY(12px) scale(.96)'}, {opacity:1, transform:'translateY(0) scale(1)'}],
      {duration:320, delay:i * 45, easing:'ease-out', fill:'both'}
    );
  });
  if (soundOn) playSparkle();
});


document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeOverlay(b.dataset.close)));
document.querySelectorAll('.memory-overlay').forEach(overlay=>overlay.addEventListener('click',e=>{if(e.target===overlay)closeOverlay(overlay.id);}));
document.addEventListener('keydown',e=>{if(lightbox&&!lightbox.hidden){if(e.key==='ArrowRight')stepPhoto(1);if(e.key==='ArrowLeft')stepPhoto(-1);if(e.key==='Escape')closeOverlay('photoLightbox');}if(e.key==='Escape'){['galleryModal','surpriseModal','loveLetterModal','openWhenModal'].forEach(closeOverlay);}});


// First-visit welcome moment for Mermaid and Cutipie.
const welcomeScreen = document.getElementById('welcomeScreen');
const welcomeEnter = document.getElementById('welcomeEnter');
function closeWelcome(){ if(!welcomeScreen || welcomeScreen.hidden) return; welcomeScreen.classList.add('welcome-leaving'); setTimeout(()=>{welcomeScreen.hidden=true; document.body.classList.remove('overlay-open'); sprinkleHearts(); if(soundOn) playSparkle();},420); }
if (welcomeScreen) {
  document.body.classList.add('overlay-open');

  welcomeEnter.addEventListener('click', async () => {
    soundOn = true;

    const soundBtn = document.getElementById('soundBtn');
    soundBtn.textContent = '♫ ON';
    soundBtn.title = 'Cute page sounds: on';
    soundBtn.setAttribute('aria-label', 'Turn cute page sounds off');

    try {
      music.currentTime = 0;
      await music.play();
      musicPlaying = true;
      musicBtn.textContent = '♫ Playing';
      musicBtn.title = 'Pause background song';
      musicBtn.setAttribute('aria-label', 'Pause background song');
    } catch (error) {
      console.warn('Background music could not start:', error);
      musicBtn.textContent = '♪ Music';
    }

    playSparkle();
    closeWelcome();
  });

  welcomeScreen.querySelectorAll('[data-welcome-photo]').forEach(b => {
    b.addEventListener('click', () => {
      closeWelcome();
      setTimeout(() => openPhoto(Number(b.dataset.welcomePhoto)), 460);
    });
  });
}

// The Magic Garden: five interactive fantasy friends + a tiny butterfly quest.
const gardenModal=document.getElementById('gardenModal');
const gardenNotes={
 butterfly:'A butterfly reminder: you are allowed to grow gently, change beautifully and take your time. 🦋',
 unicorn:'A unicorn wish: may your dreams stay bigger than your doubts, and may you never lose your adorable sparkle. 🦄',
 mermaid:'From the mermaid lagoon: keep your soft heart. It is one of the most magical things about you. 🧜‍♀️',
 dolphin:'Dolphin delivery! Sending a wave of happy days, silly laughter and the kind of joy that bubbles over. 🐬',
 penguin:'A tiny penguin hug: on hard days, be as kind to yourself as you are to everyone you love. 🐧'
};
document.getElementById('gardenBtn').addEventListener('click',()=>{gardenModal.hidden=false;document.body.classList.add('overlay-open');if(soundOn)playSparkle();});
document.querySelectorAll('[data-creature]').forEach(btn=>btn.addEventListener('click',()=>{const key=btn.dataset.creature;document.getElementById('gardenMessage').textContent=gardenNotes[key];btn.animate([{transform:'translateY(0) rotateY(0) scale(1)'},{transform:'translateY(-12px) rotateY(18deg) scale(1.12)'},{transform:'translateY(0) rotateY(0) scale(1)'}],{duration:620,easing:'cubic-bezier(.2,.8,.2,1)'});if(soundOn)playSparkle();gardenBurst(btn);}));
function gardenBurst(origin){const r=origin.getBoundingClientRect();const symbols=['✦','♡','🫧','✨'];for(let i=0;i<9;i++){const el=document.createElement('span');el.className='magic-spark';el.textContent=symbols[i%symbols.length];el.style.left=(r.left+r.width/2)+'px';el.style.top=(r.top+r.height/2)+'px';el.style.setProperty('--dx',(Math.random()*150-75)+'px');el.style.setProperty('--dy',(Math.random()*-130-20)+'px');document.body.appendChild(el);el.addEventListener('animationend',()=>el.remove(),{once:true});}}
let caught=0;const butterflyField=document.getElementById('butterflyField');
function addButterflies(){butterflyField.innerHTML='';const positions=[['8%','14%'],['28%','48%'],['52%','12%'],['73%','50%'],['88%','15%'],['42%','65%'],['64%','28%']];positions.forEach(([left,top],i)=>{const b=document.createElement('button');b.className='catch-butterfly';b.type='button';b.textContent='🦋';b.style.setProperty('--left',left);b.style.setProperty('--top',top);b.style.animationDelay=(-i*.37)+'s';b.setAttribute('aria-label','Catch butterfly');b.addEventListener('click',()=>{if(b.dataset.caught)return;b.dataset.caught='1';b.textContent='✨';b.style.transform='scale(1.8)';b.style.opacity='.15';caught=Math.min(5,caught+1);document.getElementById('butterflyScore').textContent=caught;if(soundOn)playTapChime();if(caught>=5){document.getElementById('gardenReward').hidden=false;document.getElementById('gardenMessage').textContent='You caught five little wishes! A secret is waiting just for you. ♡';sprinkleHearts();}});butterflyField.appendChild(b);});}
addButterflies();
document.getElementById('gardenReward').addEventListener('click',()=>{closeOverlay('gardenModal');revealSurprise();});
// A wish is displayed as a keepsake card for this visit; it is not uploaded or stored.
document.getElementById('wishBtn').addEventListener('click',()=>{document.getElementById('wishModal').hidden=false;document.body.classList.add('overlay-open');});
document.getElementById('sealWish').addEventListener('click',()=>{const field=document.getElementById('wishText');const value=field.value.trim();if(!value){field.focus();field.placeholder='Write your little wish first, Cutipie ♡';return;}const card=document.getElementById('sealedWish');card.textContent='“'+value+'”';card.hidden=false;field.disabled=true;document.getElementById('sealWish').textContent='YOUR WISH IS SAFE HERE ✦';if(soundOn)playSparkle();gardenBurst(document.getElementById('sealWish'));});
// Subtle 3D tilt follows the pointer on larger screens; touch users get a gentle lift instead.
if(window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('.welcome-card,.feature-photo,.photo-pair figure,.side-photo,.surprise-card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg) translateZ(5px)`;});card.addEventListener('pointerleave',()=>{card.style.transform='';});});}
// Escape closes the new interactive layers too.
document.addEventListener('keydown',e=>{if(e.key==='Escape'){['gardenModal','wishModal'].forEach(closeOverlay);}});


// Gentle day-to-night fantasy cycle. Readers can also switch the sky manually.
const themeBtn = document.getElementById('themeBtn');
let nightMode = false;
function setNightMode(enabled) {
  nightMode = Boolean(enabled);
  document.body.classList.toggle('night-mode', nightMode);
  themeBtn.textContent = nightMode ? '☀ Day' : '☾ Night';
  themeBtn.title = nightMode ? 'Switch to daytime' : 'Switch to nighttime';
  themeBtn.setAttribute('aria-label', themeBtn.title);
}
themeBtn.addEventListener('click', () => setNightMode(!nightMode));
// A calm cycle: 2 minutes of pastel daylight, then 90 seconds of moonlit sky.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const DAY_MS = 120000, NIGHT_MS = 90000;
  const cycle = () => { setNightMode(true); window.setTimeout(() => { setNightMode(false); window.setTimeout(cycle, DAY_MS); }, NIGHT_MS); };
  window.setTimeout(cycle, DAY_MS);
}

// Background song: browsers require a visitor gesture before audio can start.
// Add a properly licensed audio file at public/assets/koi-itna-khubsurat.mp3.
const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
let musicPlaying = false;
musicBtn.addEventListener('click', async () => {
  if (!musicPlaying) {
    try {
      await music.play(); musicPlaying = true;
      musicBtn.textContent = '♫ Playing'; musicBtn.title = 'Pause background song';
      musicBtn.setAttribute('aria-label', 'Pause background song');
    } catch (_) {
      musicBtn.textContent = '♪ Add song';
      musicBtn.title = 'Add the licensed song file as assets/koi-itna-khubsurat.mp3';
      musicBtn.setAttribute('aria-label', 'Song file is not installed yet');
      alert('To play this song, add your legally obtained audio file as public/assets/koi-itna-khubsurat.mp3, then redeploy. Tap Music again after it is added.');
    }
  } else {
    music.pause(); musicPlaying = false;
    musicBtn.textContent = '♪ Music'; musicBtn.title = 'Play background song';
    musicBtn.setAttribute('aria-label', 'Play background song');
  }
});

// Kaju Edition — floating heart cursor trail
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const style = document.createElement("style");
  style.textContent = `
    .kaju-cursor-heart {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 99999;
      pointer-events: none;
      user-select: none;
      font-size: 17px;
      line-height: 1;
      animation: kajuHeartFloat 1.15s ease-out forwards;
      will-change: transform, opacity;
    }

    @keyframes kajuHeartFloat {
      0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(.5) rotate(-15deg);
      }
      15% {
        opacity: 1;
        transform: translate(-50%, -60%) scale(1.15) rotate(8deg);
      }
      100% {
        opacity: 0;
        transform: translate(-50%, -125px) scale(.65) rotate(25deg);
      }
    }
  `;
  document.head.appendChild(style);

  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;
  const hearts = ["💗", "💕", "💖", "💞", "♡"];

  window.addEventListener("pointermove", (event) => {
    const now = performance.now();
    const distance = Math.hypot(event.clientX - lastX, event.clientY - lastY);

    if (distance < 24 || now - lastTime < 35) return;

    lastX = event.clientX;
    lastY = event.clientY;
    lastTime = now;

    const heart = document.createElement("span");
    heart.className = "kaju-cursor-heart";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;

    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }, { passive: true });
})();


// Kaju's Little Buddy — offline companion and optional secure AI chat.
(() => {
  const modal = document.getElementById('buddyModal');
  const open = document.getElementById('buddyBtn');
  if (!modal || !open) return;

  const speech = document.getElementById('buddySpeech');
  const character = document.getElementById('buddyCharacter');
  const messages = document.getElementById('buddyMessages');
  const mode = document.getElementById('buddyMode');
  const hearts = document.getElementById('buddyHearts');

  const say = (text) => { speech.textContent = text; };
  const burst = () => {
    if (!hearts) return;
    hearts.innerHTML = '';
    ['💗','💕','🍓','✨','♡','💖'].forEach((symbol, i) => {
      const el = document.createElement('span');
      el.textContent = symbol;
      el.style.setProperty('--buddy-i', i);
      hearts.appendChild(el);
      setTimeout(() => el.remove(), 1800);
    });
  };
  const animate = (kind = 'bounce') => {
    character.classList.remove('buddy-bounce','buddy-hug','buddy-dance','buddy-sleep');
    void character.offsetWidth;
    character.classList.add('buddy-' + kind);
    if (kind !== 'sleep') burst();
  };
  const addMessage = (text, who = 'from') => {
    const el = document.createElement('div');
    el.className = 'buddy-message buddy-' + who;
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  };

  const offlineReply = (text) => {
    const t = text.toLowerCase();

    if (/not yet|abhi nahi|nahi khaya|nhi khaya|haven't eaten|didn't eat/.test(t))
      return 'Areyyy Kaju! 🥺 Aapne abhi tak khana nahi khaya? Aap kha lo na, Raja baby. Pleaseee! Mujhe pata hai aap busy ho, par apna khayal bhi toh rakhiye na. ❤️';

    if (/kha liya|khaya|eaten|had food|yes i ate/.test(t))
      return 'Achhaaa! Meri Kaju baby ne khana kha liya! YAYYY! 🥰 Ab thoda paani bhi pee lijiye. Good girl, Raja baby! 💗';

    if (/water|paani|pani/.test(t))
      return 'Kaju, aapne paani piya na? 🥺 Ek glass pee lijiye please. Main check karunga, hehe! 💗';

    if (/sad|upset|cry|mood off|not good|rona|dukhi/.test(t))
      return 'Areyyy meri Kaju ko kya hua? 🥺 Idhar aaiye, pehle ek pyaara sa hug! Aap mujhe bataiye na kya hua. Main yahin hoon, aapki baat sunne ke liye. ❤️';

    if (/angry|gussa|irritat|annoyed/.test(t))
      return 'Ohoooo! Meri soda bottle ka fizz high ho gaya kya? 😂 Achha Raja baby, pehle ek deep breath lijiye. Aur idhar aaiye, ek tight hug le lijiye! 🤗';

    if (/sleep|goodnight|sona|neend|tired|thak/.test(t))
      return 'Awww meri sleepy Kaju! 🥹 Aap aaram kar lo na, Raja baby. Phone side mein rakhiye, aankhein band kijiye. Main yahin hoon. Sweet dreams, cutie! 🌙';

    if (/hug|miss/.test(t))
      return 'Areeeee meri Kaju! 🤗 Aapke liye ek bahut tight wala hug! Sochiye Buddy ne aapko apne chhote se arms mein hug kar liya. Ek aur chahiye? 🥺❤️';

    if (/love|pyaar|special/.test(t))
      return 'Raja baby, aap bahut bahut special ho. 🥹 Aap hamesha aise hi smile karte rahiye. Lots of love, Kaju! 💗';

    if (/hello|hi|hii|hey|hiii/.test(t))
      return 'Areyyyy KAJUUUU! 🥰 Aap aa gaye! Main kabse aapka wait kar raha tha. Bataiye Raja baby, kya chal raha hai? 🍓';

    if (/thank/.test(t))
      return 'Heheee! Aapka welcome hai, Kaju! 🥰 Aap bas khush rahiye. 💗';

    if (/bored|boring|kya karu|bore/.test(t))
      return 'Awww bore ho rahe hain Raja baby? 🥺 Chaliye kuch masti karte hain! Aap mujhe koi funny baat bataiye! 💃🍓';

    return 'Achhaaa Raja baby! 🥹 Phir aage bataiye na, main sun raha hoon. Aapki har chhoti-badi baat mere liye important hai. 💗';
  };

  const openBuddy = () => {
    modal.hidden = false;
    document.body.classList.add('overlay-open');
    if (typeof soundOn !== 'undefined' && soundOn) playSparkle();
    animate('bounce');
  };
  open.addEventListener('click', openBuddy);

  character.addEventListener('click', () => {
    animate('bounce');
    say(['Heheee! Kaju ne mujhe tap kiya! 😂','Aap mujhe bula rahe the? 💗','Ek aur tap pleaseee! 🍓'][Math.floor(Math.random()*3)]);
    if (typeof soundOn !== 'undefined' && soundOn) playSparkle();
  });

  document.querySelectorAll('[data-buddy-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.buddyAction;
      if (action === 'hug') {
        animate('hug'); say('Aapke liye ek tight wala hug, Kaju! 🤗 Thodi der aise hi rest kijiye.');
      } else if (action === 'play') {
        animate('dance'); say('YAYYY! Chaliye Kaju, thoda sa masti time! 💃🍓');
      } else if (action === 'feed') {
        animate('bounce'); say('Yummm! Thank you Kaju! 🍓 Aapne mujhe strawberry di, ab aap bhi kuch kha lijiye!');
      } else {
        animate('sleep'); say('Goodnight meri Kaju. Aap aaram se rest krlo. Sweet dreams! 🌙');
      }
      if (typeof soundOn !== 'undefined' && soundOn) playSparkle();
    });
  });


  const send = (text) => {
    const clean = text.trim();
    if (!clean) return;

    addMessage(clean, 'to');

    const reply = offlineReply(clean);
    addMessage(reply, 'from');
    say(reply);
    animate('bounce');

    mode.textContent = 'Offline Buddy · Always here for you';
    if (typeof soundOn !== 'undefined' && soundOn) playSparkle();
  };

  document.querySelectorAll('[data-buddy-quick]').forEach(btn => {
    btn.addEventListener('click', () => send(btn.dataset.buddyQuick));
  });
})();


/* THE KAJU EDITION — A NOTE FOR YOU */
(() => {
  const $ = id => document.getElementById(id);
  const modal = $("dailyNoteModal");
  const openBtn = $("dailyNoteBtn");
  if (!modal || !openBtn || modal.dataset.ready) return;
  modal.dataset.ready = "true";

  const days = [
    {
      day:"Monday", title:"A Fresh Start", flower:"🌻", flowerName:"Sunflower",
      popup:"A little sunshine for my Kaju 🌻",
      photos:["01","02"],
      captions:["That smile is my favourite kind of sunshine.","A little picture, a whole lot of happiness."],
      message:"Good morning, meri Kaju! ❤️ I hope Monday is kind to you and brings you as much happiness as you bring into my life. There's something about your smile that I genuinely cannot explain. Even when I'm having an ordinary day, just seeing you smile makes everything feel a little better. I wish I could give you a mirror that shows you what I see when I look at you. Maybe then you'd understand why your smile is one of my favourite things in this entire world. Have a beautiful day, Raja Baby. You deserve it."
    },
    {
      day:"Tuesday", title:"The Way I See You", flower:"🌹", flowerName:"Red Rose",
      popup:"A rose for the girl who is already beautiful 🌹",
      photos:["04","09"],
      captions:["Beautiful without even trying.","If only you could see what I see."],
      message:"Raja Baby, I know you probably look at your pictures and notice a hundred little things, but I wish you'd notice what I notice. The way your hair falls, your expressions, that little smile, the way you carry yourself. You don't even have to try to look beautiful. You just are. And honestly, I hope you never compare yourself to anyone because there's nobody else who could be you. I wouldn't exchange my favourite Kaju for anything. 💗"
    },
    {
      day:"Wednesday", title:"My Favourite Little Habit", flower:"🌷", flowerName:"Tulip",
      popup:"A little tulip for your favourite smile 🌷",
      photos:["12","18"],
      captions:["This smile deserves its own frame.","My favourite view, every single time."],
      message:"Kaju, do you know what I love? That smile of yours. Not just in photographs, but the real one — when something genuinely makes you happy and you forget everything else for a moment. I wish I could save those moments somewhere and replay them whenever I miss you. You might think it's just a smile, but for me, it can turn an entire day around. So today, I hope life gives you a thousand reasons to smile. And if it doesn't, remember that you already have someone whose world lights up just thinking about it. ❤️"
    },
    {
      day:"Thursday", title:"Even on Your Not-So-Good Days", flower:"🌸", flowerName:"Cherry Blossom",
      popup:"A soft blossom for every version of you 🌸",
      photos:["03","11"],
      captions:["You never have to pretend with me.","Every version of you is worth loving."],
      message:"Meri Kaju, I don't want you to feel like you always have to be cheerful, smiley or full of energy. You can have quiet days, messy days, angry days and days when you don't feel like doing anything. I love the real you, not just the happy pictures. Please take care of yourself, eat properly, drink water and give yourself a little rest. You deserve the same kindness that you so naturally bring into my life. Raja Baby, be gentle with yourself today. 💗"
    },
    {
      day:"Friday", title:"My Favourite Kind of Magic", flower:"🌼", flowerName:"Daisy",
      popup:"A daisy for my favourite star 🌼",
      photos:["07","13"],
      captions:["Main character energy. Always.","Never forget your own sparkle."],
      message:"Look at my Kaju! ❤️ I hope you wake up today remembering that you have so much to offer this world. Your little quirks, your confidence, your laughter, even that soda-bottle anger of yours — all of it makes you the person I adore. Never let one bad day, one bad comment or one difficult moment make you question your worth. I want you to chase everything you dream of and never feel that you have to become someone else to be enough. You're already my favourite person."
    },
    {
      day:"Saturday", title:"My Cute Little Soda Bottle", flower:"🪻", flowerName:"Lavender",
      popup:"A little lavender and a lot of laughter 🪻",
      photos:["06","17"],
      captions:["A little drama, a lot of adorable.","Please keep that laugh coming."],
      message:"Oyeee Raja Baby! 😂 Today's official reminder: please don't spend the entire day being serious. I need at least one of those beautiful smiles, a little bit of your crazy laughter and maybe some of your legendary drama. I genuinely love how you can be so sweet one moment and turn into a full soda bottle the next. Never lose that funny, unpredictable, adorable side of yours. I hope your Saturday has good food, happy moments, zero unnecessary tension and unlimited reasons to laugh. Meri Kaju, keep shining!"
    },
    {
      day:"Sunday", title:"If I Had to Choose Again", flower:"🪷", flowerName:"Lotus",
      popup:"A little lotus for my favourite person 🪷",
      photos:["10","15"],
      captions:["One of my favourite memories to keep.","So grateful that my world has you in it."],
      message:"Before this week ends, I want to remind you of something, Kaju. Among all the ordinary things that happen in life, having you in mine is something I'll never take for granted. I love your smile, your little habits, your random conversations, your expressions and all those tiny things you probably don't even realise I notice. I don't need every day to be extraordinary. Even an ordinary day feels special when it has a little bit of you in it. I hope next week is as beautiful as your heart, as cheerful as your laugh and as lovely as that smile of yours. Love you, Raja Baby. ❤️"
    }
  ];

  const daysEl = $("dailyNoteDays");
  const photosEl = $("dailyNotePhotos");
  const flowerEl = $("dailyNoteFlower");
  const popupEl = $("dailyNotePopup");
  let active = -1;
  let popupTimer;

  days.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "daily-note-day";
    button.textContent = item.day.slice(0,3);
    button.setAttribute("aria-label", item.day);
    button.addEventListener("click", () => showDay(index));
    daysEl.appendChild(button);
  });

  function burst(item) {
    flowerEl.replaceChildren();
    flowerEl.textContent = item.flower;
    flowerEl.classList.remove("bloom");
    void flowerEl.offsetWidth;
    flowerEl.classList.add("bloom");

    const particles = [0,1,2,3,4,5,6,7,8,9,10,11];
    particles.forEach((n) => {
      const particle = document.createElement("span");
      particle.className = "daily-note-particle";
      particle.textContent = n % 3 === 0 ? "✨" : item.flower;
      particle.style.setProperty("--angle", `${n * 30}deg`);
      particle.style.setProperty("--distance", `${55 + (n % 4) * 17}px`);
      flowerEl.appendChild(particle);
      setTimeout(() => particle.remove(), 1500);
    });
  }

  function showDay(index) {
    active = index;
    const item = days[index];

    [...daysEl.children].forEach((button, i) => {
      button.classList.toggle("selected", i === index);
      button.setAttribute("aria-pressed", String(i === index));
    });

    $("dailyNoteDayLabel").textContent = `${item.day} · ${item.flowerName}`;
    $("dailyNoteTitle").textContent = item.title;
    $("dailyNoteMessage").textContent = item.message;

    photosEl.replaceChildren();
    item.photos.forEach((photo, i) => {
      const figure = document.createElement("figure");
      figure.className = "daily-note-photo";
      figure.style.animationDelay = `${i * 160}ms`;
      const img = document.createElement("img");
      img.src = `assets/kaju-photo-${photo}.jpg`;
      img.alt = `Kaju — ${item.day} memory ${i + 1}`;
      img.loading = "lazy";
      const caption = document.createElement("figcaption");
      caption.textContent = item.captions[i];
      figure.append(img, caption);
      photosEl.appendChild(figure);
    });

    const content = $("dailyNoteContent");
    content.classList.remove("show");
    void content.offsetWidth;
    content.classList.add("show");

    burst(item);
    popupEl.textContent = item.popup;
    popupEl.classList.remove("visible");
    void popupEl.offsetWidth;
    popupEl.classList.add("visible");
    clearTimeout(popupTimer);
    popupTimer = setTimeout(() => popupEl.classList.remove("visible"), 2400);
  }

  function open() {
    modal.hidden = false;
    document.body.classList.add("overlay-open");
    const today = new Date().getDay();
    showDay(today === 0 ? 6 : today - 1);
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove("overlay-open");
  }

  openBtn.addEventListener("click", open);
  $("dailyNoteClose").addEventListener("click", close);
  modal.addEventListener("click", event => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) close();
  });
})();


/* THE KAJU EDITION — SODA BOTTLE EXPERIMENT */
(() => {
  const $ = id => document.getElementById(id);
  const modal = $("sodaLabModal");
  const openBtn = $("sodaLabBtn");
  if (!modal || !openBtn || modal.dataset.ready) return;
  modal.dataset.ready = "true";

  const stages = [
    {
      title: "Peaceful Kaju 🌸",
      message: "The bottle is calm. A few tiny bubbles are floating around. All is well in the little laboratory.",
      pressure: 0, mood: "calm", action: "Start the experiment ✨"
    },
    {
      title: "A Tiny Bit Irritated 😤",
      message: "Oh! Something has caused a little fizz. The bubbles are waking up. Our scientist has noticed the first signs of soda-bottle energy.",
      pressure: 20, mood: "mild", action: "Add a little pressure 🫧"
    },
    {
      title: "Fizz Is Building 🥤",
      message: "The bubbles are rising faster! The pressure meter is climbing. Lab assistants are advised to keep their eyebrows safe.",
      pressure: 42, mood: "fizzy", action: "Increase the pressure 🧪"
    },
    {
      title: "Soda Bottle Activated! 🌋",
      message: "BUBBLE ALERT! The bottle is shaking, the fizz is getting louder and the laboratory is officially on high alert.",
      pressure: 72, mood: "shaking", action: "One more click?! 🚨"
    },
    {
      title: "ANGER PEAK! 🚨",
      message: "MAXIMUM FIZZ DETECTED! The soda bottle has reached its dramatic peak. Scientists recommend giving the bottle a little space and letting the bubbles settle.",
      pressure: 100, mood: "peak", action: "Let it cool down 💗"
    },
    {
      title: "Cooling Down ❄️",
      message: "The fizz is settling. The pressure is falling. The clouds are clearing and the laboratory is becoming peaceful again...",
      pressure: 28, mood: "cooling", action: "Cooling down..."
    },
    {
      title: "A 24K GOLD HEART 💛",
      message: "And here is the sweetest discovery: after all the fizz settles, we find a heart as pure as 24K gold. She knows she doesn't want to hold on to anger because her heart is full of kindness. Her feelings matter, her softness is beautiful, and her golden heart shines brighter than any little storm. ❤️",
      pressure: 0, mood: "gold", action: "Experiment complete ✨"
    }
  ];

  let stage = 0;
  let coolingTimer = null;

  function renderStage(index) {
    stage = index;
    const item = stages[index];
    const scene = $("sodaLabScene");

    scene.dataset.mood = item.mood;
    $("sodaStageCount").textContent = `STAGE ${index + 1} OF 7`;
    $("sodaStageTitle").textContent = item.title;
    $("sodaStageMessage").textContent = item.message;
    $("sodaPressureText").textContent = `${item.pressure}%`;
    $("sodaPressureFill").style.width = `${item.pressure}%`;
    $("sodaActionBtn").textContent = item.action;
    $("sodaActionBtn").disabled = index === 5;

    $("sodaGoldenHeart").setAttribute("aria-hidden", String(index !== 6));
    $("sodaGoldenHeart").textContent = index === 6 ? "💛" : "";

    $("sodaBottle").classList.toggle("erupt", index === 4);
    $("sodaBottle").classList.toggle("shake", index === 3 || index === 4);
    $("sodaBottle").classList.toggle("settled", index === 6);
    $("sodaLabSparkles").textContent =
      index === 6 ? "✨ 🌟 ✨ 💛 ✨" :
      index === 4 ? "💥 ✨ 💥 ✨" :
      index === 5 ? "❄️ ✨ 💗" : "✨ 💗 ✨";

    scene.classList.remove("soda-stage-change");
    void scene.offsetWidth;
    scene.classList.add("soda-stage-change");
  }

  function advance() {
    if (stage < 4) {
      renderStage(stage + 1);
      return;
    }
    if (stage === 4) {
      renderStage(5);
      clearTimeout(coolingTimer);
      coolingTimer = setTimeout(() => renderStage(6), 2400);
    }
  }

  function open() {
    clearTimeout(coolingTimer);
    modal.hidden = false;
    document.body.classList.add("overlay-open");
    renderStage(0);
  }

  function close() {
    clearTimeout(coolingTimer);
    modal.hidden = true;
    document.body.classList.remove("overlay-open");
  }

  openBtn.addEventListener("click", open);
  $("sodaLabClose").addEventListener("click", close);
  $("sodaActionBtn").addEventListener("click", () => {
    if (stage === 6) {
      renderStage(0);
    } else if (stage !== 5) {
      advance();
    }
  });
  $("sodaResetBtn").addEventListener("click", () => {
    clearTimeout(coolingTimer);
    renderStage(0);
  });
  modal.addEventListener("click", event => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) close();
  });
})();


/* THE KAJU EDITION — FOUR SEASONS */
(() => {
 const $ = id => document.getElementById(id), modal = $("seasonsModal"), openBtn = $("seasonsBtn");
 if (!modal || !openBtn || modal.dataset.ready) return;
 modal.dataset.ready = "true";
 const seasons = [
  {id:"spring",photo:"assets/kaju-autumn.png",alt:"Kaju with a bouquet of roses",stamp:"SPRING • THE SEASON OF HER",title:"The Season of Her 🌸",compliment:"Spring doesn't make the world beautiful. It simply arrives because someone as beautiful as you belongs in it.",note:"This season is for you, because of you. You are its most beautiful part.",weather:["🌸","🦋","🌷","✿"]},
  {id:"summer",photo:"assets/kaju-summer.jpg",alt:"Kaju in her striped outfit",stamp:"SUMMER • THE SEASON OF SUNSHINE",title:"The Season of Sunshine ☀️",compliment:"The sun may brighten the world, but you are its most beautiful sunshine. This summer feels brighter simply because you are in it.",note:"This summer is yours. The sunshine has a favourite reason to shine: you.",weather:["☀️","✨","🌻","✦"]},
  {id:"autumn",photo:"assets/kaju-photo-14.jpg",alt:"Kaju smiling in a pink outfit",stamp:"AUTUMN • THE SEASON OF MAGIC",title:"The Season of Magic 🍂",compliment:"Every leaf has its own beauty, but this season has its most beautiful masterpiece: you.",note:"Even the golden leaves know they are sharing the season with someone who shines brighter.",weather:["🍂","🍁","✨","🍃"]},
  {id:"winter",photo:"assets/kaju-spring.jpg",alt:"Kaju in her blue outfit",stamp:"WINTER • THE SEASON OF WARMTH",title:"The Season of Warmth ❄️",compliment:"Even the coldest winter feels warm when the most beautiful part of it is you.",note:"The world may be covered in snow, but you are the warmth this season was waiting for.",weather:["❄️","❅","✧","❄️"]}
 ];
 let current = 0;
 function render(index) {
  current = (index + seasons.length) % seasons.length; const s = seasons[current];
  $("seasonsPanel").dataset.season = s.id; $("seasonsPhoto").src = s.photo; $("seasonsPhoto").alt = s.alt;
  $("seasonsStamp").textContent = s.stamp; $("seasonsSeasonLabel").textContent = s.stamp;
  $("seasonsTitle").textContent = s.title; $("seasonsCompliment").textContent = s.compliment; $("seasonsNote").textContent = s.note;
  $("seasonsWeather").innerHTML = s.weather.map((v,i)=>`<span class="season-particle particle-${i+1}" aria-hidden="true">${v}</span>`).join("");
  $("seasonsNext").textContent = current === 3 ? "Back to spring ↺" : "Next season →";
  $("seasonsFinale").hidden = true;
  document.querySelectorAll(".season-tab").forEach(t=>{const active=t.dataset.seasonChoice===s.id;t.classList.toggle("active",active);t.setAttribute("aria-pressed",String(active));});
 }
 function open(){render(0);modal.hidden=false;document.body.classList.add("overlay-open");}
 function close(){modal.hidden=true;document.body.classList.remove("overlay-open");}
 openBtn.addEventListener("click",open); $("seasonsClose").addEventListener("click",close);
 $("seasonsNext").addEventListener("click",()=>render(current+1));
 $("seasonsFinaleBtn").addEventListener("click",()=>{$("seasonsFinale").hidden=false;$("seasonsFinale").scrollIntoView({behavior:"smooth",block:"nearest"});});
 document.querySelectorAll(".season-tab").forEach(t=>t.addEventListener("click",()=>render(seasons.findIndex(s=>s.id===t.dataset.seasonChoice))));
 modal.addEventListener("click",e=>{if(e.target===modal)close();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)close();});
})();



/* THE GARDEN FULL OF US */
(() => {
 const $=id=>document.getElementById(id), modal=$('usGardenModal'), trigger=$('usGardenBtn');
 if(!modal||!trigger||modal.dataset.ready)return; modal.dataset.ready='true';
 /* PERSONAL KAJU CAPTIONS — RONIT'S VOICE */
  const captions=[
  "Meri Kaju, I swear I can look at this picture a hundred times and still smile. You just have that effect on me. ❤️",
  "You know what I like most? It's not even the place… it's that I got to be there with you.",
  "I don't think you realise how happy these little moments make me. Bas tum saath ho, that's enough.",
  "Look at us. One more memory I never want to forget. I wish I could go back for just five more minutes.",
  "I love doing absolutely nothing special with you. Somehow, even that becomes my favourite day.",
  "And this is why I keep taking pictures. I want to remember all these little versions of us.",
  "Kaju, your smile in these pictures is dangerous. I open one photo and end up smiling at my screen like an idiot. 😂",
  "I hope you know I'm not just collecting photos. I'm collecting moments with my favourite person.",
  "If I could pause time anywhere, it would be in moments like this. Just you, me, and no hurry to go anywhere.",
  "We are a little silly, sometimes chaotic, but honestly I wouldn't change our little world.",
  "I love how a normal day becomes a story whenever you're part of it.",
  "I may not say it perfectly every time, but I really, really love having you in my life.",
  "This photo is proof that my favourite plan is still: spend time with Kaju. No complicated itinerary needed. ❤️",
  "Your laugh, your expressions, your random little things… I notice them more than you think.",
  "I hope we keep making memories like these, even when we're older and pretending we're too mature for photos. 😂",
  "Sometimes I look at our pictures and think, how did I get this lucky to have you beside me?",
  "You make me want to take the long way home, stay a little longer, and make one more memory.",
  "Not every moment has to be perfect. If it's ours, it already means something to me.",
  "I love the planned pictures, but the random ones are special too. They feel the most like us.",
  "Meri favourite cutie, please never stop being your happy, funny, slightly dramatic self. That's my Kaju. 💗",
  "There are 22 photos here, but so many more little moments I carry around in my head.",
  "And after all these pictures, I still want more memories with you. Next photo, next adventure, next silly day. Always you, Kaju. ❤️"
  ];
 const ext=['jpg','jpg','jpg','jpg','jpg','jpg','jpg','jpg','jpeg','png','png','png','png','png','png','png','png','png','png','png','png','png'];
 let index=0;
 const path=n=>`assets/garden-photos/photo-${String(n+1).padStart(2,'0')}.${ext[n]}`;
 function render(){
  $('usGardenCount').textContent=`MEMORY ${String(index+1).padStart(2,'0')} / 22`;
  $('usGardenPhoto').src=path(index); $('usGardenPhoto').alt=`Our memory ${index+1} of 22`;
  $('usGardenCaption').textContent=captions[index]; $('usGardenProgress').style.width=`${(index+1)/22*100}%`;
  $('usGardenPrev').disabled=index===0; $('usGardenNext').textContent=index===21?'See our garden ✿':'Next memory →';
 }
 function open(){index=0;$('usGardenIntro').hidden=false;$('usGardenMemory').hidden=true;$('usGardenFinale').hidden=true;modal.hidden=false;document.body.classList.add('overlay-open');}
 function close(){modal.hidden=true;document.body.classList.remove('overlay-open');}
 function finale(){
  $('usGardenIntro').hidden=true;$('usGardenMemory').hidden=true;$('usGardenFinale').hidden=false;
  const grid=$('usGardenCollage');
  if(!grid.dataset.built){
   grid.innerHTML=ext.map((e,i)=>`<button class="us-us-garden-collage-item" type="button" data-memory="${i}" aria-label="View memory ${i+1}"><img loading="lazy" src="${path(i)}" alt="Our memory ${i+1}"></button>`).join('');
   grid.dataset.built='true';
   grid.addEventListener('click',ev=>{const item=ev.target.closest('[data-memory]');if(!item)return;index=Number(item.dataset.memory);$('usGardenFinale').hidden=true;$('usGardenMemory').hidden=false;render();});
  }
 }
 trigger.addEventListener('click',open); $('usGardenClose').addEventListener('click',close);
 $('usGardenOpen').addEventListener('click',()=>{$('usGardenIntro').hidden=true;$('usGardenMemory').hidden=false;render();});
 $('usGardenPrev').addEventListener('click',()=>{if(index>0){index--;render();}});
 $('usGardenNext').addEventListener('click',()=>{if(index<21){index++;render();}else finale();});
 $('usGardenReplay').addEventListener('click',open);
 modal.addEventListener('click',ev=>{if(ev.target===modal)close();});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!modal.hidden)close();});
})();


/* GARDEN OF US — BLOOMING CELEBRATION UPGRADE */
(() => {
  const $ = id => document.getElementById(id);
  const modal = $('usGardenModal');
  const card = modal && modal.querySelector('.us-garden-card');
  const photo = $('usGardenPhoto');
  if (!modal || !card || !photo || modal.dataset.bloomUpgrade) return;
  modal.dataset.bloomUpgrade = 'true';

  const layer = document.createElement('div');
  layer.className = 'us-bloom-burst-layer';
  layer.setAttribute('aria-hidden', 'true');
  card.appendChild(layer);

  const soundButton = document.createElement('button');
  soundButton.type = 'button';
  soundButton.className = 'us-bloom-sound';
  soundButton.textContent = '♫ Sounds on';
  soundButton.setAttribute('aria-pressed', 'true');
  soundButton.setAttribute('aria-label', 'Turn garden sounds off');
  const kicker = card.querySelector('.us-garden-kicker');
  if (kicker) kicker.insertAdjacentElement('afterend', soundButton);
  else card.appendChild(soundButton);

  let soundOn = true, audioCtx = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bouquets = [
    ['💗','💕','💖','🌸','🌷','✨','🦋'],
    ['🌹','🌹','❤️','💞','🌺','✨','💘'],
    ['🌼','🌻','🌸','💛','🦋','✨','🌷'],
    ['💐','🌷','🌺','💕','💗','🌸','✨'],
    ['🦋','🦋','💖','🌸','🌹','💞','✨'],
    ['💝','💗','🌷','🌼','🌹','✨','💕']
  ];

  function chime() {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [659.25,783.99,987.77].forEach((freq,i) => {
        const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        osc.type = i === 2 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i*.075);
        gain.gain.setValueAtTime(.0001, now + i*.075);
        gain.gain.exponentialRampToValueAtTime(.075, now + i*.075 + .018);
        gain.gain.exponentialRampToValueAtTime(.0001, now + i*.075 + .34);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now + i*.075); osc.stop(now + i*.075 + .36);
      });
    } catch (_) {}
  }

  function burst(seed) {
    const set = bouquets[Math.abs(seed) % bouquets.length];
    layer.replaceChildren();
    card.classList.remove('us-bloom-celebrate');
    void card.offsetWidth;
    card.classList.add('us-bloom-celebrate');
    const count = reducedMotion ? 5 : 24;
    for (let i=0; i<count; i++) {
      const bit = document.createElement('span');
      bit.className = 'us-bloom-particle';
      bit.textContent = set[i % set.length];
      bit.style.setProperty('--x', `${(Math.random()-.5)*100}vw`);
      bit.style.setProperty('--y', `${-35-Math.random()*55}vh`);
      bit.style.setProperty('--spin', `${Math.round(Math.random()*600-300)}deg`);
      bit.style.setProperty('--delay', `${Math.random()*.28}s`);
      bit.style.setProperty('--duration', `${1.5+Math.random()*1.2}s`);
      bit.style.left = `${8+Math.random()*84}%`;
      bit.style.top = `${28+Math.random()*42}%`;
      layer.appendChild(bit);
      bit.addEventListener('animationend', () => bit.remove(), {once:true});
    }
    chime();
  }

  function photoTransition() {
    photo.classList.remove('us-bloom-photo-in');
    void photo.offsetWidth;
    photo.classList.add('us-bloom-photo-in');
    const frame = photo.closest('.us-garden-photo-frame');
    if (frame) {
      frame.classList.remove('us-bloom-frame-pop');
      void frame.offsetWidth;
      frame.classList.add('us-bloom-frame-pop');
    }
  }

  soundButton.addEventListener('click', () => {
    soundOn = !soundOn;
    soundButton.textContent = soundOn ? '♫ Sounds on' : '♪ Sounds off';
    soundButton.setAttribute('aria-pressed', String(soundOn));
    soundButton.setAttribute('aria-label', soundOn ? 'Turn garden sounds off' : 'Turn garden sounds on');
    if (soundOn) chime();
  });

  $('usGardenOpen').addEventListener('click', () => burst(0));
  $('usGardenNext').addEventListener('click', () => {
    if (!$('usGardenMemory').hidden) {
      const n = Number(($('usGardenCount').textContent.match(/\d+/) || [1])[0]);
      burst(n); photoTransition();
    }
  });
  $('usGardenPrev').addEventListener('click', () => { burst(4); photoTransition(); });
  $('usGardenReplay').addEventListener('click', () => burst(5));

  const collage = $('usGardenCollage');
  if (collage) collage.addEventListener('click', () => {
    setTimeout(() => { burst(2); photoTransition(); }, 0);
  });

  const finale = $('usGardenFinale');
  if (finale) {
    const observer = new MutationObserver(() => {
      if (!finale.hidden && !modal.hidden) burst(5);
    });
    observer.observe(finale, {attributes:true, attributeFilter:['hidden']});
  }
  modal.addEventListener('click', event => {
    if (event.target === modal) layer.replaceChildren();
  });
})();
