// ========================================
// ✏️ EDIT YOUR LETTERS HERE
// ========================================
// Each letter can have an optional "image" — a photo that fades and
// rises into view once she scrolls to the bottom of that letter.
// Create a folder named "images" next to index.html and drop your
// photos in with the exact filenames referenced below (or change the
// paths to whatever you name your files). If a letter has no image
// yet, just leave the "image" line as is or delete it — nothing breaks.
const letters = {
    twoMonths: {
        icon: "💌",
        title: "Two Months",
        image: "images/two-months.jpg",   // <-- put your photo here (any name/format works, just match it)
        text: `A decir verdad ni yo sé cómo llegamos a dos meses, pero… aquí estamos, 
        quiero decirte que, aunque no nos hemos visto, siempre pero siempre te tengo 
        en mi mente y mi corazón… desde que me levanto todo dormido hasta que me 
        duermo en la madrugada, sé que no soy muy expresivo y también que el 
        tiempo no me ha dado para demostrarte lo mucho que te amo, pero aún así… ese 
        sentimiento sigue guardado en una caja emocional que tiene una llave la cual 
        tú ya tienes sin saberlo…. Dos meses es poco, pero son dos meses donde eh 
        estado y estoy con mi persona favorita y de la que estoy enamorado, felices 
        dos meses amor mío, te quiero con toda mi alma y estoy orgulloso de todo lo 
        que haces, hasta de lo más mínimo, porque sé que te esfuerzas y eso ya es un mérito ♡ `
    },
    thingsILove: {
        icon: "🌷",
        title: "Things I Love About You",
        image: "images/things-i-love.jpg",
        text: `Decir solo una es difícil, pero… Me gusta cuando jugamos roblox, me la 
        paso muy bien, aunque ya no lo hagamos pero tengo muchos recuerdos bonitos de 
        eso, como cuando tuviste que sacarme de un nivel que no podía pasar porque ya 
        te lo habías pasado en el juego del carro ese todo bugueado. También el que 
        cuando me miras no se porque pero siento que te desesperas jajaj. Igual me 
        gustan tus manos, más cuando nos la pasábamos con la mano agarrada y así nos 
        íbamos por todo Chalco mientras hablábamos de lo que sea, igual que eres 
        única, puedes hablarme un rato de las consolas que tiene tu papá o de 
        cualquier cosa y luego sobre porque te caen mal la gente que tiene la melanina 
        alta, también me gusta que eres muy intensa, aunque luego esa intensidad se 
        pasa de lanza, porque luego me tratas bien feo y me dices q tengo dawn 😭 pero 
        aún así, también me gusta el como te esfuerzas, hasta en lo más mínimo… y 
        aunque no siempre tengas lo que quieres, me gusta que no te rindes fácil y 
        sigues adelante hasta conseguirlo… igual me gusta como me haces sentir cuando 
        estás cerca mío, que aunque pase el tiempo sigo poniéndome nervioso, también 
        Me gustan esas veces en las que terminamos hablando de cualquier cosa y 
        empezamos a describir lo que sea que estamos hablando como si los dos 
        supiéramos perfectamente de qué hablamos, aunque probablemente nadie más
         entendería nada… me gusta todo de ti, pero eso es un poco de lo que puedo 
         expresar en esta pequeña carta `
    },
    busyDays: {
        icon: "☁️",
        title: "Even on Busy Days",
        image: "images/busy-days.jpg",
        text: `Estos días han sido raros…

Un mes sin verte ya me empieza a afectar, no te voy a mentir. Ya hasta veo cosas jajaj…
Pero aun así, y con el miedo de que cuando nos volvamos a ver sea raro y no sepamos qué 
hacer o qué decir, he estado pensando en todo lo que hemos pasado.
Y quiero decirte algo: aunque pasen cinco meses o un año, yo seguiría esperando. Aunque 
tengamos días malos, aunque estemos ocupados o simplemente no podamos hablar tanto como 
quisiéramos, seguiría queriéndote igual. Porque no se puede dejar de querer a alguien 
de la noche a la mañana. O en mi caso, de un año al otro… 
Sé que no todos tenemos el mismo tiempo, y mucho menos ahora con todo esto del servicio. 
A veces quizá no podamos hablar durante horas o incluso durante todo un día, pero quiero 
que sepas que eso no cambia lo que siento por ti. Así que, en tus días más ocupados, 
quiero que sepas que vas a tener a este wey esperándote.

Así como el jachiko.

Así mero. 🐕❤️
`
    },
    littleThings: {
        icon: "✨",
        title: "Our Little Things",
        image: "images/our-little-things.jpg",
        text: `Creo que una de las cosas que más me gustan de nosotros son todas esas
         pequeñas cosas que probablemente para alguien más no significarían nada, 
         pero que yo todavía recuerdo. Como todas esas veces que antes de besarnos 
         nos abrazábamos primero, y yo tenía que juntar todo mi valor para acercarme…
          aunque luego te besara chueco JAJAJA. O cuando decíamos "vamos a hacer 
          esto" y terminábamos en otro lugar porque se nos iba completamente el rollo.
           También nuestras apuestas en Roblox, especialmente en Buckshot Roulette, 
           donde porque tú usas hacks yo siempre terminaba perdiendo y luego tenía que 
           cumplir lo que había apostado. Todavía tengo pendiente lo de que tengo que 
           hacer todo lo que tú digas por un día 😭. Me acuerdo de cuando apenas nos 
           estábamos conociendo y nos dábamos vueltas por toda  la escuela solamente 
           para seguir hablando. No necesitábamos hacer nada especial; con estar ahí y 
           hablar de cualquier cosa era suficiente.
Y también extraño esos días en los que la hora importaba un poquito menos. Cuando nos 
mandábamos mensajes y, aunque a veces tardáramos en contestarnos, siempre 
terminábamos volviendo a la conversación. Supongo que eso es lo que más me gusta de 
nosotros. No fueron solamente los momentos grandes. Fueron los abrazos, las 
caminatas, las apuestas que siempre perdía y nunca cumplía, las conversaciones que nunca 
llegaban al punto al que queríamos llegar y todas esas pequeñas cosas que probablemente no 
parecían importantes en ese momento.

Pero ahora que las recuerdo…

me doy cuenta de que son algunas de mis partes favoritas de nosotros. ♡`
    },
    finalLetter: {
        icon: "🔐",
        title: "Open This Last",
        image: "images/open-this-last.jpg",
        text: `Después de tantos "te amo" que escribí en todas las cartas… me entró una duda: ¿qué es eso?

Mucha gente solo lo dice porque siempre lo ha escuchado y piensa que es una forma de describir lo que 
sientes y plasmarlo en dos palabras hacia otra persona… pero no creo que sea así de fácil. Aunque tampoco 
hay una palabra que pueda expresar ese sentimiento que yo siento por ti. En mi caso, no te diría 
más "te amo". No porque no quiera, sino porque es algo que no sé qué es. Es algo raro… podría pasar meses 
investigando su significado y probablemente nunca lo encontraría. Así que, después de horas pensando y 
pensando por cuál palabra cambiar ese "te amo", decidí algo más especial. No se asemeja completamente a lo 
que siento, pero podría decirse que se acerca…

**Te adoro.**

Te adoro por las veces en que me hiciste creer que mis chistes no eran tan rancios.

Te adoro por las veces en que me demostraste que también me eliges, así como yo te elijo a ti cada día.

Te adoro por cómo eres. Única, en todos los sentidos.

Te adoro por las veces en que, aunque ya no puedes con todo lo que traes encima, aun así decides darme un 
poco de tu tiempo. Aunque sean solo dos minutos.

No te amo, porque no puedo decirte algo que no sé qué es.

Pero te adoro.

Porque adorar a alguien es apreciarlo a más no poder por lo que causa en ti.

Y eso…

**describe lo que me pasa a mí.** ♡
`,
        isFinal: true
    }
};

// ========================================
// ✏️ EDIT NAME / DATE / SIGNATURE HERE
// ========================================
const CONFIG = {
  herName: "Sayu",                        // <-- her name
  yourSignature: "yours, always",         // <-- signature shown under each letter
  anniversaryLabel: "two months • aug 25" // <-- small date label under the title
};

/* ============================================================
   EVERYTHING BELOW THIS LINE IS PRESENTATION LOGIC
   (you shouldn't need to touch this to edit your letters)
   ============================================================ */
document.addEventListener('DOMContentLoaded', function(){

  const order = ["twoMonths","thingsILove","busyDays","littleThings","finalLetter"];
  const rotations = [-4, 3, -2, 5, -1];
  const tapeRotations = [-6, 4, -3, 6, -4];
  const opened = new Set();

  document.getElementById('desk-date').textContent = CONFIG.anniversaryLabel;

  /* ---------- build desk cards ---------- */
  const surface = document.getElementById('desk-surface');
  order.forEach((key, i) => {
    const data = letters[key];
    const card = document.createElement('div');
    card.className = 'card' + (data.isFinal ? ' final' : '');
    card.style.setProperty('--rot', rotations[i] + 'deg');
    card.dataset.key = key;

    card.innerHTML = `
      <div class="tape" style="--tape-rot:${tapeRotations[i]}deg"></div>
      <div class="paper-peek"></div>
      <div class="env-face">
        <div class="env-flap"></div>
        ${data.isFinal ? '<div class="lock">🔐</div>' : `<div class="env-icon">${data.icon}</div>`}
        <div class="env-label">${data.title}</div>
      </div>
    `;
    card.addEventListener('click', () => openLetter(key));
    surface.appendChild(card);
  });

  /* ---------- progress dots ---------- */
  const progressTrack = document.getElementById('progress-track');
  order.forEach((key) => {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    dot.dataset.key = key;
    progressTrack.appendChild(dot);
  });

  /* ---------- intro -> desk transition ---------- */
  const introScreen = document.getElementById('intro-screen');
  const introEnvelope = document.getElementById('intro-envelope');
  const deskScreen = document.getElementById('desk-screen');

  introEnvelope.addEventListener('click', () => {
    if (introEnvelope.classList.contains('opening')) return;
    introEnvelope.classList.add('opening');
    setTimeout(() => {
      introScreen.classList.add('hidden');
      deskScreen.classList.add('visible');
    }, 650);
  }, { once: true });

  /* ---------- letter overlay ---------- */
  const overlay = document.getElementById('letter-overlay');
  const sheet = document.getElementById('letter-sheet');
  const titleEl = document.getElementById('letter-title');
  const bodyEl = document.getElementById('letter-body');
  const signoffEl = document.getElementById('letter-signoff');
  const closeBtn = document.getElementById('letter-close');
  let activeKey = null;
  let allLettersOpened = false;
  let completionShown = false;

  // Cleans up the raw letter text: trims stray indentation/line-wrap
  // whitespace from each line, joins wrapped lines into flowing
  // paragraphs, keeps real paragraph breaks (blank lines), and turns
  // **bold** markdown into proper <strong> text.
  function formatLetterText(raw){
    return raw
      .split(/\n\s*\n/)
      .map(paragraph => paragraph
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0)
        .join(' ')
      )
      .filter(paragraph => paragraph.length > 0)
      .map(paragraph => paragraph.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'))
      .map(paragraph => `<p>${paragraph}</p>`)
      .join('');
  }

  // Builds the (optional) image slot that sits below the letter text.
  // If the image file isn't there yet, the slot just quietly hides
  // itself instead of showing a broken-image icon.
  function buildImageBlock(data){
    if (!data.image) return '';
    return `
      <div class="letter-image-wrap">
        <img class="letter-image" src="${data.image}" alt="${data.title}"
             onerror="this.closest('.letter-image-wrap').style.display='none'">
      </div>
    `;
  }

  // Watches the image slot and fades + rises it into view once she
  // scrolls down far enough inside the letter to reach it.
  let imageObserver = null;
  function observeLetterImage(){
    if (imageObserver) imageObserver.disconnect();
    const imgWrap = bodyEl.querySelector('.letter-image-wrap');
    if (!imgWrap) return;

    imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('visible');
        }
      });
    }, { root: bodyEl, threshold: 0.35 });

    imageObserver.observe(imgWrap);
  }

  function openLetter(key){
    const data = letters[key];
    activeKey = key;

    titleEl.textContent = data.title;
    bodyEl.innerHTML = formatLetterText(data.text) + buildImageBlock(data);
    bodyEl.scrollTop = 0;
    sheet.scrollTop = 0;

    if (data.isFinal){
      signoffEl.textContent = `Happy two months, ${CONFIG.herName}. ♡`;
      overlay.classList.add('final-mode');
    } else {
      signoffEl.textContent = CONFIG.yourSignature;
      overlay.classList.remove('final-mode');
    }

    overlay.classList.add('visible');
    markOpened(key);
    observeLetterImage();

    // make sure the letter always opens scrolled to the very top,
    // even after the open transition finishes
    requestAnimationFrame(() => { bodyEl.scrollTop = 0; });
  }

  function closeLetter(){
    const wasFinal = activeKey === 'finalLetter';
    overlay.classList.remove('visible');
    overlay.classList.remove('final-mode');
    activeKey = null;

    if (imageObserver){
      imageObserver.disconnect();
      imageObserver = null;
    }

    // show the "you've read them all" note only once you exit the
    // final letter, so it isn't hidden behind the blurred overlay
    if (wasFinal && allLettersOpened && !completionShown){
      completionShown = true;
      setTimeout(showCompletion, 550);
    }
  }

  closeBtn.addEventListener('click', closeLetter);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLetter();
  });

  function markOpened(key){
    if (opened.has(key)) return;
    opened.add(key);

    const card = surface.querySelector(`.card[data-key="${key}"]`);
    if (card) card.classList.add('opened');

    const dot = progressTrack.querySelector(`.progress-dot[data-key="${key}"]`);
    if (dot) dot.classList.add('done');

    if (opened.size === order.length){
      allLettersOpened = true;
    }
  }

  function showCompletion(){
    const note = document.getElementById('completion-note');
    note.classList.add('show');
    setTimeout(() => note.classList.remove('show'), 4200);
  }

  /* ---------- ambient particles (light dust + very occasional heart) ---------- */
  const ambient = document.getElementById('ambient');
  const vw = () => window.innerWidth;

  function spawnMote(){
    const el = document.createElement('div');
    el.className = 'mote';
    const size = 2 + Math.random() * 3;
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.left = Math.random() * vw() + 'px';
    el.style.bottom = '-10px';
    const duration = 9 + Math.random() * 8;
    el.style.animationDuration = duration + 's';
    ambient.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  function spawnHeart(){
    const el = document.createElement('div');
    el.className = 'heart-mote';
    el.textContent = '♡';
    el.style.left = Math.random() * vw() + 'px';
    el.style.bottom = '-10px';
    const duration = 12 + Math.random() * 6;
    el.style.animationDuration = duration + 's';
    ambient.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  setInterval(spawnMote, 900);
  setInterval(spawnHeart, 5200);
  for (let i=0;i<6;i++) setTimeout(spawnMote, i*180);

});