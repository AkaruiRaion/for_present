"use strict";
// Здесь можно изменить слова, музыку и изображение букета.
const CONFIG = {
  media: { music: "assets/audio/piano.mp3", bouquet: "assets/images/bouquet.webp" },
  title: "Для тебя, мам",
  chapters: ["Начало","Твои розы","Благодарность","Письмо","Сад желаний","С днём рождения"],
  intro: ["Есть люди, которым хочется подарить весь мир…",
          "Но сегодня я решил создать для тебя свой маленький мир"],
  dedication: ["Мам,", "это для тебя"],
  open: "Открыть подарок",
  bouquet: ["Я знаю, как ты любишь эти розы.", "Обычные цветы со временем увядают, а мне захотелось подарить тебе букет, который останется с тобой навсегда."],
  explore: "Узнать, что хранят розы",
  rosesTitle: "В каждом цветке — частичка моей любви",
  hint: "Следующее послание",
  thanks: [
    "За твоё тепло.",
    "За твою улыбку. Мне так хорошо, когда ты улыбаешься.",
    "За твою заботу, которую я замечаю даже в мелочах.",
    "За то, что рядом с тобой я всегда чувствую себя дома.",
    "За твоё огромное сердце.",
    "За твою веру в меня, особенно когда я сам в себе сомневаюсь.",
    "За то, что ты умеешь выслушать меня, даже когда я не нахожу нужных слов.",
    "За то, что радуешься моим победам и поддерживаешь в неудачах.",
    "За всё, чему ты научила меня своим примером.",
    "За твоё терпение. Я знаю, со мной не всегда было просто.",
    "За то, что подарила мне не только жизнь, но и столько любви.",
    "За то, что рядом с тобой я могу быть собой.",
    "За всё то, ценность чего я начинаю понимать только сейчас.",
    "За всё то, за что я не всегда успевал сказать спасибо.",
    "За то, что ты — это ты."
  ],
  gratitude: "Даже если бы здесь были все розы мира, их всё равно не хватило бы, чтобы выразить мою благодарность.",
  toLetter: "Перейти к письму",
  letterIntro: "Некоторые вещи проще написать, чем произнести вслух",
  openLetter: "Открыть письмо",
  letter: [
    "Мам!",
    "Сегодня мне хочется пожелать тебе не просто счастья, здоровья и всего самого хорошего.",
    "Мне хочется, чтобы ты чаще просыпалась с улыбкой. Чтобы у тебя всегда было время на то, что ты любишь. Чтобы в твоей жизни было больше красивых мест, приятных неожиданностей, душевных разговоров и моментов, которые хочется запомнить.",
    "Я хочу, чтобы ты позволяла себе мечтать, радоваться мелочам, отдыхать и иногда просто ничего не делать.",
    "Спасибо тебе за всё, что ты для меня сделала. За твою любовь, терпение и заботу. За то тепло, которое я чувствую, даже когда мы не рядом.",
    "Я не всегда говорю об этом, но ты невероятно важный человек в моей жизни.",
    "Мне хочется, чтобы теперь как можно больше прекрасного происходило именно с тобой.",
    "Будь счастлива, мам. Не только сегодня, а каждый день.",
    "Я тебя очень люблю"
  ],
  garden: "В сад желаний",
  wishTitle: "Загадай желание",
  wish: "Закрой глаза на несколько секунд и загадай то, чего тебе действительно хочется. Только для себя.",
  ready: "Я загадала",
  answer: ["Пусть сбудется.", "Даже если ты никому об этом не расскажешь."],
  finalStep: "К финальному поздравлению",
  heart: ["Если бы мне предложили прожить жизнь заново и выбрать любую маму на свете…", "Я бы снова выбрал тебя"],
  finale: ["С днём рождения, моя родная.", "Пусть твоя жизнь будет такой же прекрасной, как твои любимые розы.", "С любовью, твой сын"],
  again: "Вернуться к началу",
  secret: "Сколько бы всего ни менялось в моей жизни, одно останется неизменным: я всегда буду твоим сыном, который очень тебя любит"
};

const C = CONFIG;
const find = selector => document.querySelector(selector);
const book = find('#book');
const stage = find('#stage');
const nav = find('#chapters');
const secret = find('#secret');
const musicButton = find('.sound');
const text = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  .replace(/(^|\s)(в|с|я|к|и|о|у|за|не|на|от|ты|но|бы|мне|для|что) /gi, '$1$2\u00a0');
const paragraphs = lines => lines.map(s => '<p>' + text(s) + '</p>').join('');
const button = (label, attr, css='primary', icon='') =>
  '<button type="button" class="'+css+'" '+attr+'>'+icon+'<span>'+text(label)+'</span></button>';
const goButton = (i, label, css, icon) => button(label,'data-go="'+i+'"',css,icon);
const act = (name,label,css,icon) => button(label,'data-action="'+name+'"',css,icon);
const img = (file,alt='',css='') => '<img class="'+css+'" src="assets/images/'+file+'.webp" alt="'+text(alt)+'" width="627" height="627" decoding="async">';

const heart = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 21C9 18 2 13.5 2 8a5.3 5.3 0 0 1 10-2.7A5.3 5.3 0 0 1 22 8c0 5.5-7 10-10 13Z"/></svg>';
const butterfly = `<svg viewBox="0 0 72 64" aria-hidden="true" fill="currentColor">
  <path d="M35 32C24 7 3 2 2 8Q1 28 21 32C7 32 9 44 14 49L16 57L21 50Q32 52 35 32M37 32C48 7 69 2 70 8Q71 28 51 32C65 32 63 44 58 49L56 57L51 50Q40 52 37 32"/>
  <g stroke="currentColor" stroke-width="1.45" stroke-linecap="round" fill="none"><path d="M36 42V27Q35 18 28 15M36 27Q37 18 44 15"/></g>
  <path fill="none" stroke="#542333" stroke-opacity=".6" stroke-width=".92" d="M6 10L32 31 9 23M15 42L32 34 22 47M66 10L40 31 63 23M57 42L40 34 50 47"/>
</svg>`;
let scene = 0, message = 0, audio = null;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 700px)');

// У главы один владелец эффектов. Выход отменяет всю группу, скрытие
// вкладки сразу показывает результат уже начатого действия.
let effect = null;
const ease = 'cubic-bezier(.22,.62,.32,1)';
function stopEffect(complete = false){
  const current = effect;
  if (!current) return;
  effect = null;
  for (const animation of current.tracks){
    animation.onfinish = null;
    animation.oncancel = null;
    animation.cancel();
  }
  if (complete) current.commit?.();
}
function runEffect(setup, commit = null){
  stopEffect();
  if (document.hidden || reduce.matches || !stage.animate){
    commit?.();
    return;
  }
  const group = {tracks:[],commit};
  effect = group;
  let end = 0, last;
  function play(node,frames,delay,duration,easing=ease){
    const animation = node.animate(frames,{delay,duration,easing,fill:'both'});
    group.tracks.push(animation);
    if (delay + duration >= end){
      end = delay + duration;
      last = animation;
    }
  }
  const finish = () => { if (effect === group) stopEffect(true); };
  try {
    setup(play);
    if (!last) return finish();
    last.onfinish = finish;
    last.oncancel = finish;
  } catch {
    // Если браузер не поддержал отдельный переход, текст всё равно доступен.
    finish();
  }
}
function reveal(node,short=false){
  runEffect(play=>{
    const from = {opacity:0};
    if (!compact.matches && (node!==stage || (scene!==0 && scene!==5)))
      from.transform = short?'translateY(3px)':'translateY(6px)';
    play(node,[from,from.transform?{opacity:1,transform:'none'}:{opacity:1}],0,
      short?215:(compact.matches?265:335));
  });
}
document.addEventListener('visibilitychange',()=>{ if (document.hidden) stopEffect(true); });
const onMotionChange = () => { if (reduce.matches) stopEffect(true); };
if (reduce.addEventListener) reduce.addEventListener('change',onMotionChange);
else reduce.addListener(onMotionChange);


function coverText(){
  return `<h1>${text(C.dedication[0])}<em>${text(C.dedication[1])}</em></h1>
    <div class="prose">${paragraphs(C.intro)}</div>
    ${goButton(1,C.open,'primary',heart)}`;
}
find('#opening').innerHTML = coverText();
const cover = stage.innerHTML;

function bouquet(){
  return `<section class="scene bouquet">
    <figure><img src="${text(C.media.bouquet || 'assets/images/bouquet.webp')}" alt="Букет любимых роз Pink Floyd" width="1120" height="1400" decoding="async" data-bouquet>
      <figcaption>Rosa <i>‘Pink Floyd’</i></figcaption>
    </figure>
    <div class="copy">
      <h2>${text(C.bouquet[0])}</h2>
      <p class="prose">${text(C.bouquet[1])}</p>
      ${goButton(2,C.explore)}
    </div>
  </section>`;
}
const number = i => String(i).padStart(2,'0');
function gratitude(){
  const back = '<button class="back" data-action="previous" aria-label="Предыдущее послание"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button>';
  // Все тексты занимают одну ячейку. Её высоту задаёт самое длинное
  // послание при текущем шрифте и ширине экрана, без измерений в JS.
  const cards = C.thanks.map((line,i)=>`<div class="message" aria-hidden="true">
    <p>${text(line)}</p>${i===C.thanks.length-1?'<p class="last">'+text(C.gratitude)+'</p>':''}
    </div>`).join('');
  return `<section class="scene gallery">
    <div class="blossom">${img('bloom','Раскрытая роза Pink Floyd')}${img('fold','','petal')}</div>
    <div class="copy"><h2>${text(C.rosesTitle)}</h2>
      <div class="ordinal"><span id="counter"></span><progress max="${C.thanks.length}" aria-label="Номер послания"></progress></div>
      <div class="quotation" aria-live="polite" aria-atomic="true">${cards}</div>
      <div class="steps">${back}${act('next',C.hint)}${goButton(3,C.toLetter,'text-btn skip')}</div>
    </div>
  </section>`;
}
function showMessage(animate){
  const cards = stage.querySelectorAll('.message');
  const end = message === cards.length-1;
  const previous = find('.message[aria-hidden="false"]');
  if (previous) previous.setAttribute('aria-hidden','true');
  cards[message].setAttribute('aria-hidden','false');
  find('#counter').textContent = number(message+1)+' / '+number(cards.length);
  find('progress').value = message+1;
  find('.back').disabled = message === 0;
  find('[data-action="next"] span').textContent = end ? C.openLetter : C.hint;
  const skip = find('.skip');
  skip.disabled = end;
  skip.setAttribute('aria-hidden',String(end));
  if (animate) reveal(cards[message],true);
}

function envelope(){
  return `<section class="sealed">
    <h2>${text(C.letterIntro)}</h2>
    <button class="envelope" data-action="read" aria-label="${text(C.openLetter)}">
      <span class="paper" aria-hidden="true">
        <span class="lining"></span>
        <span class="flap inside"></span>
        <span class="sheet"></span>
        <span class="pocket"></span>
        <span class="flap outside"></span>
        <span class="seal">${heart}</span>
      </span>
      <span class="text-btn">${text(C.openLetter)}</span>
    </button>
  </section>`;
}
function read(){
  const cover = find('.sealed');
  const trigger = find('.envelope');
  if (!trigger || trigger.disabled) return;
  stopEffect();
  trigger.disabled = true;
  stage.focus({preventScroll:true});
  // Лист и текст уже на месте, но письмо пока исключено из потока.
  stage.insertAdjacentHTML('beforeend',letter());
  const article = find('.letter');
  article.classList.add('waiting');
  article.setAttribute('aria-hidden','true');
  article.querySelector('button').disabled = true;
  const showLetter = () => {
    cover.remove();
    article.classList.remove('waiting');
    article.removeAttribute('aria-hidden');
    article.querySelector('button').disabled = false;
    window.scrollTo(0,0);
    stage.focus({preventScroll:true});
  };
  runEffect(play=>{
    const sheet = find('.sheet');
    const card = sheet.getBoundingClientRect();
    const paper = article.getBoundingClientRect();
    const rise = Math.min(card.height*.9,Math.max(28,card.top-80));
    const dy = paper.top-card.top;
    const sx = paper.width/card.width;
    const sy = Math.max(1.2,(window.innerHeight-paper.top+32)/card.height);
    const fade = [{opacity:1},{opacity:0}];
    play(find('.seal'),[
      {opacity:1,transform:'translate(-50%,-50%) rotate(-12deg)'},
      {opacity:.94,transform:'translate(-45%,-58%) rotate(-6deg) scale(1.055)',offset:.42},
      {opacity:0,transform:'translate(-34%,-78%) rotate(2deg) scale(.96)'}
    ],0,330,'ease-in-out');
    play(find('.envelope .text-btn'),fade,0,220);
    play(find('.sealed h2'),fade,100,340);
    // Вторая сторона клапана открывается за листом, первая остаётся перед ним.
    const flip = [{transform:'rotateX(0deg)'},{transform:'rotateX(178deg)'}];
    for (const face of stage.querySelectorAll('.flap'))
      play(face,flip,285,670,'cubic-bezier(.45,.04,.16,1)');
    play(sheet,[
      {transform:'translateY(0)',offset:0,easing:'cubic-bezier(.25,.55,.3,1)'},
      {transform:'translateY(-'+rise+'px)',offset:.59,easing:'cubic-bezier(.45,0,.2,1)'},
      {transform:'translateY('+dy+'px) scale('+sx+','+sy+')',offset:1}
    ],805,1120,'linear');
    for(const part of stage.querySelectorAll('.lining,.pocket')){
      play(part,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(39%)'}],1240,475,'ease-in-out');
    }
    play(find('.flap.inside'),fade,1190,365);
    play(article,[{opacity:0},{opacity:1}],1740,265);
    play(sheet,fade,1930,140);
    play(article.querySelector('.letter-body'),[
      {opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}
    ],1900,420);
  },showLetter);
}

function letter(){
  return `<article class="letter">
    ${img('bud','','corner')}
    <div class="letter-body"><h2>${text(C.letter[0])}</h2>
    ${paragraphs(C.letter.slice(1))}
    ${goButton(4,C.garden)}</div>
  </article>`;
}
function wish(){
  const petals=Array.from({length:5},(_,i)=>img(i%2?'fold':'petal','','wish-petal')).join('');
  return `<section class="wish">
    <div class="bud" aria-hidden="true">
      ${img('bud','','closed-rose')}${img('bloom','','open-rose')}${petals}
    </div>
    <div class="copy">
      <div class="wish-text">
        <div class="invitation"><h2>${text(C.wishTitle)}</h2><p class="prose">${text(C.wish)}</p></div>
        <div class="answer" aria-hidden="true"><h2>${text(C.answer[0])}</h2><p class="prose">${text(C.answer[1])}</p></div>
      </div>
      <div class="wish-actions">
        ${act('wished',C.ready)}
        ${button(C.finalStep,'data-go="5" disabled aria-hidden="true"','primary to-finale')}
      </div>
    </div>
  </section>`;
}
function prepareWish(){
  // Декодирование начинается при входе в сад и не блокирует обработчик нажатия.
  for (const image of stage.querySelectorAll('.bud img')){
    if(image.decode) image.decode().catch(()=>{});
  }
}
function wished(){
  const root = find('.wish');
  const trigger = find('[data-action="wished"]');
  if(!trigger || trigger.disabled) return;
  stopEffect();
  trigger.disabled = true;
  stage.focus({preventScroll:true});
  const closed = find('.closed-rose'), open = find('.open-rose');
  const finalButton = find('.to-finale');
  const finish = () => {
    root.classList.add('granted');
    find('.invitation').setAttribute('aria-hidden','true');
    find('.answer').removeAttribute('aria-hidden');
    trigger.hidden = true;
    finalButton.disabled = false;
    finalButton.removeAttribute('aria-hidden');
    if (document.activeElement===stage) find('.answer h2').focus({preventScroll:true});
  };
  find('.answer h2').tabIndex=-1;
  runEffect(play=>{
    const fade = [{opacity:1},{opacity:0}];
    const appear = [{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}];
    play(trigger,fade,0,245);
    play(find('.invitation'),fade,135,440);
    // Центр бутона находится выше и левее центра изображения.
    // Два венчика движутся к одной точке в течение перекрывающихся фаз.
    if(open.complete && open.naturalWidth){
      play(closed,[
        {opacity:1,transform:'rotate(12deg)'},
        {opacity:.95,transform:'translate(4%,6%) rotate(9deg) scale(1.04)',offset:.45},
        {opacity:0,transform:'translate(8%,12%) rotate(6deg) scale(1.06)'}
      ],150,1260,'ease-in-out');
      play(open,[
        {opacity:0,transform:'translate(-14%,-20%) scale(.44) rotate(-9deg)'},
        {opacity:.96,transform:'translate(-6%,-9%) scale(.75) rotate(-4deg)',offset:.53},
        {opacity:1,transform:'none'}
      ],320,1410,'cubic-bezier(.36,.02,.22,1)');
    } else {
      play(closed,[{transform:'rotate(12deg)'},{transform:'rotate(12deg) scale(1.055)'},{transform:'rotate(12deg)'}],120,1460);
      if(!open.hidden) play(open,[{opacity:0},{opacity:1}],820,750);
    }
    const paths=[[-.42,-.45,38], [.38,-.57,-64], [-.23,-.68,-46], [.47,-.37,58], [.12,-.75,52]];
    const size = find('.bud').clientWidth;
    stage.querySelectorAll('.wish-petal').forEach((el,i)=>{
      if(el.hidden || (compact.matches && i===4)) return;
      const [x,y,a] = paths[i];
      const at = (u,v,rot,s) => 'translate('+u*size+'px,'+v*size+'px) rotate('+rot+'deg) scale('+s+')';
      play(el,[
        {opacity:0,transform:at(x*.27,-.06,-a,.36)},
        {opacity:.88,transform:at(x*.68,y*.4,-a*.28,.86),offset:.36},
        {opacity:0,transform:at(x,y,a,.54)}
      ],720+i*96,1070,'ease-in-out');
    });
    play(find('.answer h2'),appear,1460,500);
    play(find('.answer p'),appear,1850,490);
    play(finalButton,appear,2350,370);
  },finish);
}

function finale(){
  return `<section class="scene finale">
    <div class="art">${img('bloom','Роза Pink Floyd','full')}
      <button class="butterfly" data-action="secret" aria-label="Золотая бабочка">${butterfly}</button>
    </div>
    <div class="copy">
      <p class="lead">${text(C.heart[0])}</p>
      <h2>${text(C.heart[1])}</h2>
      <div class="prose">${paragraphs(C.finale.slice(0,2))}</div>
      <p class="signature">${text(C.finale[2])}</p>
      ${goButton(0,C.again,'text-btn')}
    </div>
  </section>`;
}

const views = [()=>cover, bouquet, gratitude, envelope, wish, finale];
function markScene(){
  stage.setAttribute('aria-label',C.chapters[scene]);
  find('#current').textContent = number(scene+1);
  [...nav.children].forEach((el,i) => {
    if (i===scene) el.setAttribute('aria-current','step');
    else el.removeAttribute('aria-current');
  });
}
function display(html){
  stopEffect();
  stage.innerHTML = html;
  if(scene===2) showMessage(false);
  if(scene===4) prepareWish();
  window.scrollTo(0,0);
  stage.focus({preventScroll:true});
  reveal(stage);
}
function go(i){
  if (!views[i]) return;
  if (i===0) message = 0;
  scene=i;
  book.dataset.scene = i;
  document.querySelector('meta[name=theme-color]').content =
    i===5?'#592B3D':i===3?'#E8DED5':'#F7F3ED';
  markScene();
  display(views[i]());
}
C.chapters.forEach((s,i)=>{
  const b=document.createElement('button');
  b.type='button';
  b.dataset.go=i;
  b.setAttribute('aria-label',s);
  b.title=s;
  nav.appendChild(b);
});
markScene();

// Ни аудиозапроса, ни декодирования до нажатия на ноту.
function syncSound(){
  const on=!!audio && !audio.paused;
  musicButton.setAttribute('aria-pressed',String(on));
  musicButton.setAttribute('aria-label',on?'Выключить музыку':'Включить музыку');
  find('#sound-label').textContent=on?'Выключить':'Музыка';
}
function audioError(){
  syncSound();
  find('#status').textContent='Музыка недоступна. Можно продолжить без звука.';
  musicButton.hidden=true;
}
function toggleMusic(){
  if (!audio){
    audio=new Audio();
    audio.preload='none';
    audio.loop=true;
    audio.volume=.42;
    audio.addEventListener('play',syncSound);
    audio.addEventListener('pause',syncSound);
    audio.addEventListener('error',audioError);
    audio.src=C.media.music;
  }
  if (!audio.paused){audio.pause();return;}
  audio.play().catch(e=>{ if(e.name!=='AbortError') audioError(); });
}
if(!C.media.music) musicButton.hidden=true;
stage.addEventListener('error',e=>{
  const el=e.target;
  if(el.tagName!=='IMG') return;
  if(el.hasAttribute('data-bouquet') && !el.src.endsWith('/assets/images/bouquet.webp')){
    el.removeAttribute('data-bouquet');
    el.src='assets/images/bouquet.webp';
  } else {
    el.hidden=true;
    if(el.classList.contains('open-rose')) el.closest('.bud')?.classList.add('fallback');
    if(el.closest('figure')) el.closest('figure').hidden=true;
  }
},true);
find('#secret p').textContent=C.secret;
find('#symbol').innerHTML=butterfly;
const actions = {
  sound:toggleMusic,
  next(){
    if (message===C.thanks.length-1) return go(3);
    message++;
    showMessage(true);
  },
  previous(){if (message>0){message--;showMessage(true);}},
  read, wished,
  secret(){
    if(secret.showModal) secret.showModal();
    else secret.setAttribute('open','');
    find('#secret button').focus();
    reveal(secret);
  },
  close(){
    stopEffect();
    if(secret.close) secret.close();
    else secret.removeAttribute('open');
    find('.butterfly')?.focus({preventScroll:true});
  }
};
// Защита от второго касания на том же месте после смены содержимого.
// Навигация по главам и звук остаются доступны в любой момент.
let lastPress = null;
document.addEventListener('click',e=>{
  if(e.target===secret){actions.close();return;}
  const b=e.target.closest('button');
  if(!b || b.disabled || !b.isConnected) return;
  if(stage.contains(b)){
    if(effect?.commit) return;
    const now=performance.now();
    if(lastPress && now-lastPress.time<280){
      const sameSpot = Math.hypot(e.clientX-lastPress.x,e.clientY-lastPress.y)<32;
      if(b===lastPress.button || sameSpot) return;
    }
    lastPress={button:b,time:now,x:e.clientX,y:e.clientY};
  } else if (b.hasAttribute('data-go')) lastPress=null;
  if(b.dataset.action!=='sound') find('#status').textContent='';
  if(b.hasAttribute('data-go')) go(Number(b.dataset.go));
  else actions[b.dataset.action]?.();
});
