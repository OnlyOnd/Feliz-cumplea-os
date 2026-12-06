const stars = document.getElementById('stars');
const particles = document.getElementById('particles');
const giftButton = document.getElementById('giftButton');
const giftBox = document.getElementById('giftBox');
const giftBody = giftBox.querySelector('.gift-body');
const landing = document.getElementById('landing');
const giftArrival = document.getElementById('giftArrival');
const birthdayBalloons = document.getElementById('birthdayBalloons');
const shootingStar = document.getElementById('shootingStar');
const wishPrompt = document.getElementById('wishPrompt');
const wishEffects = document.getElementById('wishEffects');
const wishDialog = document.getElementById('wishDialog');
const wishMessage = document.getElementById('wishMessage');
const closeWish = document.getElementById('closeWish');
const finalMessagePrompt = document.getElementById('finalMessagePrompt');
const finalMessageDialog = document.getElementById('finalMessageDialog');
const finalMessageText = document.getElementById('finalMessageText');
const finalHeartEffects = document.getElementById('finalHeartEffects');
const closeFinalMessage = document.getElementById('closeFinalMessage');
const reveal = document.getElementById('reveal');
const detailScreen = document.getElementById('detailScreen');
const backButton = document.getElementById('backButton');
const brandHome = document.getElementById('brandHome');
const musicToggle = document.getElementById('musicToggle');
const musicSettings = document.getElementById('musicSettings');
const musicPanel = document.getElementById('musicPanel');
const musicLabel = document.getElementById('musicLabel');
const musicStatus = document.getElementById('musicStatus');
const musicVolume = document.getElementById('musicVolume');
const volumeValue = document.getElementById('volumeValue');
const backgroundMusic = document.getElementById('backgroundMusic');
const ourVideo = document.getElementById('ourVideo');
const videoPlaceholder = document.getElementById('videoPlaceholder');
const drawingImage = document.getElementById('drawingImage');
const drawingZoom = document.getElementById('drawingZoom');
const drawingPlaceholder = document.getElementById('drawingPlaceholder');
const drawingStatus = document.getElementById('drawingStatus');
const drawingDialog = document.getElementById('drawingDialog');
const drawingCaption = document.getElementById('drawingCaption');
const lightboxImage = document.getElementById('lightboxImage');
const storybook = document.getElementById('storybook');
const openStory = document.getElementById('openStory');
const storySource = document.getElementById('storySource');
const storyPage = document.getElementById('storyPage');
const storyText = document.getElementById('storyText');
const pageNumber = document.getElementById('pageNumber');
const storyControls = document.getElementById('storyControls');
const storyProgress = document.getElementById('storyProgress');
const previousStoryPage = document.getElementById('previousStoryPage');
const nextStoryPage = document.getElementById('nextStoryPage');
const storyAudio = document.getElementById('storyAudio');
const letterStage = document.getElementById('letterStage');
const openLetter = document.getElementById('openLetter');
const letterPaper = document.getElementById('letterPaper');
const letterHint = document.getElementById('letterHint');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wishConfig = {
  firstDelay: [8000, 12000],
  nextDelay: [15000, 25000],
  visibleDuration: [5000, 7000],
  revealDelay: 700
};
const birthdayWish = 'Deseo siempre estar a tu lado y nunca perderte.';
const finalMessage = 'Mi amor, llegamos al final de tu regalo. Discúlpame por entregártelo tan tarde. Te amo mucho, mi amor. Feliz cumpleaños. Gracias por compartir tu vida conmigo.\n\nCon todo mi amor, tu esposo Carlos M, para mi esposa Haylen F. ♡';
const butterflyMessages = [
  'Eres hermosa y perfecta',
  'gracias por amarme tanto, muaaa .',
  'Mi corazón siempre encuentra el camino hacia ti.',
  'tu caballero siempre estará para ti jeje.',
  'No importa la distancia, siempre estás conmigo.',
  'Mi pequeña, eres mi felicidad y mi mundo entero.',
  'Cada día contigo es un regalo.',
  'Te quiero comer wuajajaja.',
  'Siempre quiero estar, en una parte de tu corazon y tu mente.',
  'Mi amor por ti, soy muy feliz.'
];

const mediaPaths = {
  video: 'https://drive.google.com/file/d/134McSMsGuYOCSRH6DhHHDyM3xAhv1lNE/preview',
  drawing: 'assets/images/dibujo.jpeg',
  music: 'assets/audio/birds-of-a-feather.mp3'
};

function startWelcomeArrival() {
  if (reducedMotion) return;

  landing.classList.add('initial-arrival');
  giftArrival.addEventListener('animationend', () => {
    landing.classList.remove('initial-arrival');
    if (!opened && landing.classList.contains('active')) {
      landing.classList.add('idle-magic');
    }
  }, { once: true });

  const sizes = [32, 40, 35, 46, 34, 42];
  const balloonCount = 16;
  let balloonsRemaining = balloonCount;
  for (let index = 0; index < balloonCount; index++) {
    const lane = Math.floor(index / 2);
    const side = index % 2 === 0 ? 'left' : 'right';
    const size = sizes[(lane + (side === 'right' ? 2 : 0)) % sizes.length];
    const drift = (index % 2 === 0 ? 1 : -1) * (22 + ((index * 13) % 34));
    const rise = Math.round(window.innerHeight * (1.12 + lane * .025));
    const balloon = document.createElement('span');
    balloon.className = 'birthday-balloon';
    balloon.style.left = side === 'left' ? `${2 + lane * 2}%` : `${98 - lane * 2}%`;
    balloon.style.bottom = `${-8 - (lane % 3) * 6}px`;
    balloon.style.setProperty('--balloon-width', `${size}px`);
    balloon.style.setProperty('--balloon-height', `${Math.round(size * 1.4)}px`);
    balloon.style.setProperty('--balloon-offset', `${-Math.round(size / 2)}px`);
    balloon.style.setProperty('--balloon-drift', `${drift}px`);
    balloon.style.setProperty('--balloon-early-drift', `${Math.round(drift * .45)}px`);
    balloon.style.setProperty('--balloon-mid-drift', `${Math.round(drift * -.35)}px`);
    balloon.style.setProperty('--balloon-early-rise', `${-Math.round(rise * .32)}px`);
    balloon.style.setProperty('--balloon-mid-rise', `${-Math.round(rise * .68)}px`);
    balloon.style.setProperty('--balloon-rise', `${-rise}px`);
    balloon.style.setProperty('--balloon-delay', `${.5 + lane * .18}s`);
    balloon.style.setProperty('--balloon-duration', `${5.2 + (lane % 4) * .24}s`);

    const body = document.createElement('span');
    body.className = 'balloon-body';
    if (index % 3 === 1) {
      const heart = document.createElement('span');
      heart.className = 'balloon-heart';
      heart.textContent = '♡';
      body.appendChild(heart);
    }

    const string = document.createElement('span');
    string.className = 'balloon-string';
    balloon.append(body, string);
    balloon.addEventListener('animationend', () => {
      balloon.remove();
      balloonsRemaining--;
      if (balloonsRemaining === 0) scheduleShootingStar(true);
    }, { once: true });
    birthdayBalloons.appendChild(balloon);
  }
}

let opened = false;
let shootingStarAnimation = null;
let giftFlightSequence = 0;
let shootingStarTimer = null;
let wishRevealTimer = null;
let finalMessageTypingTimer = null;
let finalHeartTimer = null;
let musicOn = false;
let activeGift = null;
let lastGiftButton = null;
let butterflyRespawnTimer = null;
let butterflySpawnQueue = [];
let butterflySpawnTimer = null;
let storyPages = [];
let currentStoryPage = 0;
let storyPageTurning = false;

function configureButterfly(butterfly) {
  butterfly.dataset.secretMessage = butterflyMessages[Math.floor(Math.random() * butterflyMessages.length)];
  butterfly.dataset.messageShown = 'false';
  butterfly.addEventListener('click', () => triggerButterfly(butterfly));
}

function initializeButterflyGroup(butterflies) {
  butterflies.forEach(configureButterfly);
}

function initializeButterflies() {
  const butterflies = [...document.querySelectorAll('.butterfly')];
  const targetCount = randomBetween([2, 5]);
  const arrivingButterflies = [];
  while (butterflies.length < targetCount) {
    const butterfly = createReturningButterfly();
    butterflies.push(butterfly);
    arrivingButterflies.push(butterfly);
  }
  initializeButterflyGroup(butterflies);
  queueButterflyEntrances(arrivingButterflies);
}

function queueButterflyEntrances(butterflies) {
  window.clearTimeout(butterflySpawnTimer);
  butterflySpawnQueue = [...butterflies];
  spawnNextButterfly();
}

function spawnNextButterfly() {
  const butterfly = butterflySpawnQueue.shift();
  if (!butterfly) {
    butterflySpawnTimer = null;
    return;
  }

  document.body.appendChild(butterfly);
  butterflySpawnTimer = butterflySpawnQueue.length
    ? window.setTimeout(spawnNextButterfly, 520)
    : null;
}

function createReturningButterfly() {
  const butterfly = document.createElement('button');
  butterfly.type = 'button';
  butterfly.className = 'butterfly entering';
  butterfly.setAttribute('aria-label', 'Tocar mariposa mágica');

  const wings = document.createElement('span');
  wings.className = 'butterfly-wings';
  wings.textContent = '🦋';
  wings.setAttribute('aria-hidden', 'true');
  butterfly.appendChild(wings);

  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = window.innerHeight;
  const side = Math.random() < .5 ? 'left' : 'right';
  const sideOffset = 50 + Math.random() * Math.min(120, viewportWidth * .12);
  const centerX = side === 'left' ? sideOffset : viewportWidth - sideOffset;
  const centerY = viewportHeight * (.22 + Math.random() * .5);
  butterfly.style.left = `${Math.max(0, Math.min(viewportWidth - 44, centerX - 22))}px`;
  butterfly.style.top = `${Math.max(0, Math.min(viewportHeight - 60, centerY))}px`;
  const entryX = side === 'left' ? -(centerX + 60) : viewportWidth - centerX + 60;
  const entryY = Math.round((Math.random() - .5) * 80);
  butterfly.style.setProperty('--entry-x', `${Math.round(entryX)}px`);
  butterfly.style.setProperty('--entry-y', `${entryY}px`);
  butterfly.style.setProperty('--entry-mid-x', `${Math.round(entryX * .48)}px`);
  butterfly.style.setProperty('--entry-mid-y', `${Math.round(entryY * .48 - 18)}px`);
  butterfly.style.setProperty('--entry-rotation', `${randomBetween([-18, 18])}deg`);
  butterfly.style.setProperty('--entry-mid-rotation', `${randomBetween([-9, 9])}deg`);
  return butterfly;
}

function showButterflyMessage(message, butterfly) {
  const card = document.createElement('div');
  card.className = 'butterfly-message';
  card.setAttribute('role', 'status');
  card.setAttribute('aria-live', 'polite');
  card.textContent = message;
  document.body.appendChild(card);

  const butterflyBounds = butterfly.getBoundingClientRect();
  const cardWidth = card.offsetWidth;
  const cardHeight = card.offsetHeight;
  const left = Math.max(12, Math.min(
    window.innerWidth - cardWidth - 12,
    butterflyBounds.left + butterflyBounds.width / 2 - cardWidth / 2
  ));
  const preferredTop = butterflyBounds.top - cardHeight - 12;
  const top = preferredTop >= 72
    ? preferredTop
    : Math.min(window.innerHeight - cardHeight - 12, butterflyBounds.bottom + 12);
  card.style.left = `${left}px`;
  card.style.top = `${Math.max(72, top)}px`;
  return card;
}

function hideButterflyMessage(card) {
  card.classList.add('leaving');
  window.setTimeout(() => card.remove(), 240);
}

function scheduleButterflyRespawnIfEmpty() {
  if (document.querySelector('.butterfly') || butterflySpawnQueue.length) return;

  window.clearTimeout(butterflyRespawnTimer);
  butterflyRespawnTimer = window.setTimeout(() => {
    butterflyRespawnTimer = null;
    const returningFlock = Array.from(
      { length: randomBetween([2, 5]) },
      () => createReturningButterfly()
    );
    initializeButterflyGroup(returningFlock);
    queueButterflyEntrances(returningFlock);
  }, 8000);
}

function launchButterfly(butterfly) {
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = window.innerHeight;
  const bounds = butterfly.getBoundingClientRect();
  const startY = bounds.top + bounds.height / 2;
  const setFlightValue = (name, value) => butterfly.style.setProperty(name, value);
  setFlightValue('--flight-curve-one-x', `${randomBetween([-42, 42])}px`);
  setFlightValue('--flight-curve-one-y', `${randomBetween([-90, -35])}px`);
  setFlightValue('--flight-curve-two-x', `${randomBetween([-viewportWidth * .2, viewportWidth * .2])}px`);
  setFlightValue('--flight-curve-two-y', `${-Math.round(startY * .3 + viewportHeight * .08)}px`);
  setFlightValue('--flight-curve-three-x', `${randomBetween([-viewportWidth * .38, viewportWidth * .38])}px`);
  setFlightValue('--flight-curve-three-y', `${-Math.round(startY * .65)}px`);
  setFlightValue('--flight-x', `${randomBetween([-viewportWidth * .55, viewportWidth * .55])}px`);
  setFlightValue('--flight-y', `${-Math.ceil(viewportHeight + startY + 100)}px`);
  setFlightValue('--flight-rotation-one', `${randomBetween([-18, 18])}deg`);
  setFlightValue('--flight-rotation-two', `${randomBetween([-48, 48])}deg`);
  setFlightValue('--flight-rotation-three', `${randomBetween([-78, 78])}deg`);
  setFlightValue('--flight-rotation', `${randomBetween([-130, 130])}deg`);
  setFlightValue('--flight-duration', `${(2.5 + Math.random() * .8).toFixed(2)}s`);

  const finishFlight = event => {
    if (event.target !== butterfly || event.animationName !== 'butterflyFlyAway') return;
    butterfly.removeEventListener('animationend', finishFlight);
    butterfly.remove();
    scheduleButterflyRespawnIfEmpty();
  };

  butterfly.addEventListener('animationend', finishFlight);
  butterfly.classList.add('flying');
}

function triggerButterfly(butterfly) {
  if (butterfly.disabled || butterfly.classList.contains('flying')) return;
  butterfly.disabled = true;
  butterfly.dataset.messageShown = 'true';
  const message = butterfly.dataset.secretMessage
    || butterflyMessages[Math.floor(Math.random() * butterflyMessages.length)];
  const card = showButterflyMessage(message, butterfly);

  window.setTimeout(() => {
    hideButterflyMessage(card);
    launchButterfly(butterfly);
  }, 2700);
}

for (let index = 0; index < 75; index++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.textContent = Math.random() > .55 ? '✦' : '·';
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.fontSize = `${Math.random() * 9 + 4}px`;
  star.style.animationDuration = `${Math.random() * 3 + 2}s`;
  stars.appendChild(star);
}

initializeButterflies();
startWelcomeArrival();

function randomBetween([minimum, maximum]) {
  return Math.round(minimum + Math.random() * (maximum - minimum));
}

function storyPageCharacterLimit() {
  if (window.innerWidth <= 380) return 220;
  if (window.innerWidth <= 700) return 270;
  return 330;
}

function buildStoryPages() {
  const characterLimit = storyPageCharacterLimit();
  const blocks = [];

  storySource.content.querySelectorAll('p').forEach(paragraph => {
    const sentences = paragraph.textContent.trim().split(/(?<=[.!?…])\s+/);
    let block = '';

    sentences.forEach(sentence => {
      if (sentence.length > characterLimit) {
        if (block) blocks.push(block);
        block = '';
        let wordBlock = '';
        sentence.split(/\s+/).forEach(word => {
          const candidate = wordBlock ? `${wordBlock} ${word}` : word;
          if (candidate.length > characterLimit && wordBlock) {
            blocks.push(wordBlock);
            wordBlock = word;
          } else {
            wordBlock = candidate;
          }
        });
        if (wordBlock) blocks.push(wordBlock);
        return;
      }

      const candidate = block ? `${block} ${sentence}` : sentence;
      if (candidate.length > characterLimit && block) {
        blocks.push(block);
        block = sentence;
      } else {
        block = candidate;
      }
    });

    if (block) blocks.push(block);
  });

  storyPages = [];
  let pageBlocks = [];
  let pageLength = 0;
  blocks.forEach(block => {
    const blockLength = block.length + (pageBlocks.length ? 18 : 0);
    if (pageLength + blockLength > characterLimit && pageBlocks.length) {
      storyPages.push(pageBlocks);
      pageBlocks = [];
      pageLength = 0;
    }
    pageBlocks.push(block);
    pageLength += block.length + (pageBlocks.length > 1 ? 18 : 0);
  });
  if (pageBlocks.length) storyPages.push(pageBlocks);
}

function renderStoryPage() {
  const blocks = storyPages[currentStoryPage] || [];
  storyText.replaceChildren(...blocks.map(block => {
    const paragraph = document.createElement('p');
    paragraph.textContent = block;
    return paragraph;
  }));
  pageNumber.textContent = `♡ ${currentStoryPage + 1} / ${storyPages.length} ♡`;
  storyProgress.textContent = `Página ${currentStoryPage + 1} de ${storyPages.length}`;
  previousStoryPage.disabled = currentStoryPage === 0;
  nextStoryPage.disabled = currentStoryPage >= storyPages.length - 1;
}

function changeStoryPage(direction) {
  if (storyPageTurning || !storybook.classList.contains('opened')) return;
  const nextPage = currentStoryPage + direction;
  if (nextPage < 0 || nextPage >= storyPages.length) return;

  storyPageTurning = true;
  const turnClass = direction > 0 ? 'turning-forward' : 'turning-backward';
  const arrivalClass = direction > 0 ? 'arriving-forward' : 'arriving-backward';
  const turnAnimation = direction > 0 ? 'storyPageTurnForward' : 'storyPageTurnBackward';
  const arriveAnimation = direction > 0 ? 'storyPageArriveForward' : 'storyPageArriveBackward';
  const finishTurn = event => {
    if (event.target !== storyPage || event.animationName !== turnAnimation) return;
    storyPage.removeEventListener('animationend', finishTurn);
    storyPage.classList.remove(turnClass);
    currentStoryPage = nextPage;
    renderStoryPage();
    storyPage.offsetWidth;
    storyPage.classList.add(arrivalClass);

    const finishArrival = animationEvent => {
      if (animationEvent.target !== storyPage || animationEvent.animationName !== arriveAnimation) return;
      storyPage.removeEventListener('animationend', finishArrival);
      storyPage.classList.remove(arrivalClass);
      storyPageTurning = false;
    };
    storyPage.addEventListener('animationend', finishArrival);
  };
  storyPage.addEventListener('animationend', finishTurn);
  storyPage.classList.add(turnClass);
}

buildStoryPages();
renderStoryPage();

function scheduleShootingStar(isFirstAppearance) {
  window.clearTimeout(shootingStarTimer);
  if (reducedMotion || opened || !landing.classList.contains('active') || wishDialog.open) return;

  const delayRange = isFirstAppearance ? wishConfig.firstDelay : wishConfig.nextDelay;
  shootingStarTimer = window.setTimeout(showShootingStar, randomBetween(delayRange));
}

function showShootingStar() {
  if (opened || !landing.classList.contains('active') || wishDialog.open) return;

  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = window.innerHeight;
  const starSize = 64;
  const startX = starSize / 2 + 8;
  const endX = viewportWidth - starSize / 2 - 8;
  const startY = Math.min(108, Math.max(62, viewportHeight * .11));
  const travelX = endX - startX;
  const travelY = Math.round((Math.random() - .35) * Math.min(62, viewportHeight * .08));
  shootingStar.style.setProperty('--wish-tail-angle', '-20deg');
  const keyframe = (progress, curve, rotation, scale, opacity) => ({
    transform: `translate(${travelX * progress}px,${curve}px) rotate(${rotation}deg) scale(${scale})`,
    opacity,
    offset: progress
  });

  shootingStar.style.left = `${startX - starSize / 2}px`;
  shootingStar.style.top = `${startY - starSize / 2}px`;
  shootingStar.hidden = false;
  shootingStar.disabled = false;
  shootingStarAnimation = shootingStar.animate([
    { transform: 'translate(0,0) rotate(-20deg) scale(.45)', opacity: 0, offset: 0 },
    keyframe(.08, -travelY * .12, 0, 1, 1),
    keyframe(.32, travelY * .5 - 12, 12, 1, 1),
    keyframe(.62, travelY * .45 + 12, -8, 1, 1),
    keyframe(.9, travelY * .9, 8, 1, .95),
    { transform: `translate(${travelX}px,${travelY}px) rotate(18deg) scale(.65)`, opacity: 0, offset: 1 }
  ], {
    duration: randomBetween(wishConfig.visibleDuration),
    fill: 'forwards',
    easing: 'linear'
  });
  shootingStarAnimation.onfinish = () => {
    shootingStarAnimation?.cancel();
    shootingStar.hidden = true;
    shootingStarAnimation = null;
    scheduleShootingStar(false);
  };
}

function addWishBurst(x, y) {
  const symbols = ['✦', '✧', '♡', '·'];
  const particleCount = reducedMotion ? 0 : 24;
  const flash = document.createElement('span');
  flash.className = 'wish-flash';
  flash.style.left = `${x}px`;
  flash.style.top = `${y}px`;
  wishEffects.appendChild(flash);
  flash.addEventListener('animationend', () => flash.remove(), { once: true });

  for (let index = 0; index < particleCount; index++) {
    const angle = Math.PI * 2 * index / particleCount + Math.random() * .28;
    const distance = 55 + Math.random() * 105;
    const particle = document.createElement('span');
    particle.className = 'wish-particle';
    particle.textContent = symbols[index % symbols.length];
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty('--wish-dx', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--wish-dy', `${Math.sin(angle) * distance}px`);
    particle.style.setProperty('--wish-duration', `${.8 + Math.random() * .5}s`);
    wishEffects.appendChild(particle);
    particle.addEventListener('animationend', () => particle.remove(), { once: true });
  }
}

function revealBirthdayWish() {
  if (opened || !landing.classList.contains('active')) return;

  wishMessage.replaceChildren();
  const words = birthdayWish.split(' ');
  words.forEach((word, index) => {
    const wordElement = document.createElement('span');
    wordElement.className = 'wish-word';
    wordElement.textContent = word;
    wordElement.setAttribute('aria-hidden', 'true');
    wordElement.style.animationDelay = `${.55 + index * .19}s`;
    wishMessage.appendChild(wordElement);
    if (index < words.length - 1) {
      wishMessage.appendChild(document.createTextNode(' '));
    }
  });
  wishDialog.showModal();
  closeWish.focus({ preventScroll: true });
}

function catchShootingStar() {
  if (shootingStar.hidden || shootingStar.disabled || opened) return;

  const bounds = shootingStar.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const starSize = bounds.width;
  const targetLeft = (document.documentElement.clientWidth - starSize) / 2;
  const targetTop = (window.innerHeight - starSize) / 2;
  window.clearTimeout(shootingStarTimer);
  window.clearTimeout(wishRevealTimer);
  if (shootingStarAnimation) shootingStarAnimation.cancel();
  shootingStar.disabled = true;
  shootingStar.style.left = `${targetLeft}px`;
  shootingStar.style.top = `${targetTop}px`;
  shootingStarAnimation = shootingStar.animate([
    {
      transform: `translate(${centerX - targetLeft - starSize / 2}px,${centerY - targetTop - starSize / 2}px) scale(1)`,
      opacity: 1,
      filter: 'drop-shadow(0 0 12px #dca4ff)'
    },
    {
      transform: 'translate(0,0) scale(1.8)',
      opacity: 1,
      filter: 'drop-shadow(0 0 30px #fff) drop-shadow(0 0 48px #c784ff)'
    }
  ], { duration: reducedMotion ? 1 : 700, fill: 'forwards', easing: 'cubic-bezier(.16,.76,.28,1)' });
  shootingStarAnimation.onfinish = () => {
    shootingStarAnimation?.cancel();
    shootingStarAnimation = null;
    shootingStar.hidden = true;
    const targetX = targetLeft + starSize / 2;
    const targetY = targetTop + starSize / 2;
    addWishBurst(targetX, targetY);
    wishRevealTimer = window.setTimeout(revealBirthdayWish, wishConfig.revealDelay);
  };
}

function stopWishExperience() {
  window.clearTimeout(shootingStarTimer);
  window.clearTimeout(wishRevealTimer);
  shootingStarAnimation?.cancel();
  shootingStarAnimation = null;
  shootingStar.hidden = true;
  wishEffects.replaceChildren();
  if (wishDialog.open) wishDialog.close();
}

shootingStar.addEventListener('click', catchShootingStar);
wishPrompt.addEventListener('click', () => {
  if (reducedMotion) {
    revealBirthdayWish();
    return;
  }
  if (!shootingStar.hidden) {
    shootingStar.focus({ preventScroll: true });
    return;
  }
  window.clearTimeout(shootingStarTimer);
  showShootingStar();
});
closeWish.addEventListener('click', () => wishDialog.close());
wishDialog.addEventListener('close', () => {
  if (opened) return;
  wishPrompt.focus({ preventScroll: true });
  scheduleShootingStar(false);
});

function createFinalHeartBurst() {
  if (!finalMessageDialog.open) return;

  const messageBounds = finalMessageText.getBoundingClientRect();
  const effectsBounds = finalHeartEffects.getBoundingClientRect();
  const side = Math.random() < .5 ? -1 : 1;
  const originX = side < 0
    ? messageBounds.left - effectsBounds.left - 8
    : messageBounds.right - effectsBounds.left + 8;
  const originY = messageBounds.top - effectsBounds.top + Math.random() * Math.max(messageBounds.height, 80);

  for (let index = 0; index < 4; index++) {
    const heart = document.createElement('span');
    heart.className = 'final-heart-particle';
    heart.textContent = index % 2 === 0 ? '♡' : '♥';
    heart.style.left = `${originX}px`;
    heart.style.top = `${originY}px`;
    heart.style.setProperty('--heart-dx', `${side * (14 + Math.random() * 28)}px`);
    heart.style.setProperty('--heart-dy', `${(Math.random() - .5) * 44}px`);
    heart.style.animationDuration = `${650 + Math.random() * 250}ms`;
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
    finalHeartEffects.appendChild(heart);
  }
}

function stopFinalMessageEffects() {
  window.clearInterval(finalMessageTypingTimer);
  window.clearInterval(finalHeartTimer);
  finalMessageTypingTimer = null;
  finalHeartTimer = null;
  finalHeartEffects.replaceChildren();
}

function openFinalMessage() {
  stopFinalMessageEffects();
  finalMessageText.replaceChildren();
  finalMessageDialog.showModal();
  closeFinalMessage.focus({ preventScroll: true });

  if (reducedMotion) {
    finalMessageText.textContent = finalMessage;
    return;
  }

  const typedText = document.createTextNode('');
  const characters = Array.from(finalMessage);
  finalMessageText.appendChild(typedText);
  let characterIndex = 0;
  finalMessageTypingTimer = window.setInterval(() => {
    typedText.data += characters[characterIndex];
    characterIndex++;
    if (characterIndex >= characters.length) {
      window.clearInterval(finalMessageTypingTimer);
      finalMessageTypingTimer = null;
    }
  }, 55);

  createFinalHeartBurst();
  finalHeartTimer = window.setInterval(createFinalHeartBurst, 720);
}

finalMessagePrompt.addEventListener('click', openFinalMessage);
closeFinalMessage.addEventListener('click', () => finalMessageDialog.close());
finalMessageDialog.addEventListener('close', () => {
  stopFinalMessageEffects();
  finalMessagePrompt.focus({ preventScroll: true });
});

function setMusicState(isPlaying) {
  musicOn = isPlaying;
  musicLabel.textContent = isPlaying ? 'Música: activada' : 'Música: desactivada';
  musicToggle.setAttribute('aria-label', isPlaying ? 'Pausar música' : 'Activar música');
  musicToggle.setAttribute('aria-pressed', String(isPlaying));
}

musicVolume.addEventListener('input', () => {
  backgroundMusic.volume = Number(musicVolume.value);
  volumeValue.textContent = `${Math.round(backgroundMusic.volume * 100)}%`;
});
backgroundMusic.volume = Number(musicVolume.value);
let musicSourcePromise;
if (window.location.protocol !== 'file:') backgroundMusic.src = mediaPaths.music;

function loadBundledMusicSource() {
  if (typeof window.birthdayMusicSource === 'string') {
    return Promise.resolve(window.birthdayMusicSource);
  }
  if (musicSourcePromise) return musicSourcePromise;

  musicSourcePromise = new Promise((resolve, reject) => {
    const sourceScript = document.createElement('script');
    sourceScript.src = 'assets/audio/music-source.js';
    sourceScript.onload = () => {
      if (typeof window.birthdayMusicSource !== 'string') {
        reject(new Error('El archivo de audio integrado no contiene una canción.'));
        return;
      }
      resolve(window.birthdayMusicSource);
    };
    sourceScript.onerror = () => reject(new Error('No se pudo cargar assets/audio/music-source.js.'));
    document.head.appendChild(sourceScript);
  }).catch(error => {
    musicSourcePromise = null;
    throw error;
  });
  return musicSourcePromise;
}

musicToggle.addEventListener('click', async () => {
  if (musicOn) {
    backgroundMusic.pause();
    setMusicState(false);
    musicStatus.textContent = 'Música pausada. Puedes volver a activarla cuando quieras.';
    return;
  }

  try {
    if (window.location.protocol === 'file:') {
      musicStatus.textContent = 'Cargando música...';
      const source = await loadBundledMusicSource();
      if (backgroundMusic.src !== source) backgroundMusic.src = source;
    }
    await backgroundMusic.play();
    setMusicState(true);
    musicStatus.textContent = 'Reproduciendo música. Usa el botón para pausarla.';
  } catch (error) {
    setMusicState(false);
    musicStatus.textContent = `No se pudo reproducir la música. Comprueba que el navegador admita MP3 y que el archivo siga en ${mediaPaths.music}.`;
    musicPanel.hidden = false;
    musicSettings.setAttribute('aria-expanded', 'true');
    console.error('No se pudo reproducir la música de fondo.', error);
  }
});

musicSettings.addEventListener('click', () => {
  const isExpanded = musicSettings.getAttribute('aria-expanded') === 'true';
  musicSettings.setAttribute('aria-expanded', String(!isExpanded));
  musicPanel.hidden = isExpanded;
});

function addParticle(className, symbol, left, top, dx, dy, duration, delay) {
  const particle = document.createElement('span');
  particle.className = className;
  particle.textContent = symbol;
  particle.style.left = left;
  particle.style.top = top;
  particle.style.setProperty('--dx', dx);
  particle.style.setProperty('--dy', dy);
  particle.style.animationDuration = duration;
  particle.style.animationDelay = delay;
  particles.appendChild(particle);
  window.setTimeout(() => particle.remove(), 3000);
}

function measureGiftLandingPoints() {
  const wasActive = reveal.classList.contains('active');
  const wasVisible = reveal.classList.contains('visible');
  reveal.style.position = 'fixed';
  reveal.style.inset = '0';
  reveal.style.visibility = 'hidden';
  reveal.style.animation = 'none';
  reveal.classList.add('measuring', 'active', 'visible');
  const points = [...document.querySelectorAll('.gift-item')].map(item => {
    const bounds = item.getBoundingClientRect();
    return { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
  });
  reveal.classList.toggle('active', wasActive);
  reveal.classList.toggle('visible', wasVisible);
  reveal.classList.remove('measuring');
  reveal.removeAttribute('style');
  return points;
}

function launchGiftsFromBox(sequence) {
  const sourceBounds = giftBody.getBoundingClientRect();
  const source = {
    x: sourceBounds.left + sourceBounds.width / 2,
    y: sourceBounds.top + sourceBounds.height / 2
  };
  const duration = reducedMotion ? 1 : 1000;
  const stagger = 35;
  const gifts = ['🎬', '🖼️', '📖', '💌'];
  let arrivedGifts = 0;

  measureGiftLandingPoints().forEach((target, index) => {
    const gift = document.createElement('span');
    gift.className = 'flying-gift flight-path';
    gift.textContent = gifts[index];
    gift.style.left = `${source.x}px`;
    gift.style.top = `${source.y}px`;
    particles.appendChild(gift);

    const dx = target.x - source.x;
    const dy = target.y - source.y;
    const direction = dx < 0 ? -1 : 1;
    const liftPhase = .14;
    const liftX = direction * Math.min(12, Math.abs(dx) * .08);
    const liftY = -Math.min(78, Math.max(52, window.innerHeight * .09));
    const controlX = liftX + (dx - liftX) * .5 + direction * 54;
    const controlY = liftY + (dy - liftY) * .48 - Math.max(85, window.innerHeight * .11);
    const pointOnArc = progress => {
      if (progress <= liftPhase) {
        const liftProgress = progress / liftPhase;
        const easedLift = 1 - (1 - liftProgress) ** 2;
        return { x: liftX * easedLift, y: liftY * easedLift };
      }

      const arcProgress = (progress - liftPhase) / (1 - liftPhase);
      const inverseProgress = 1 - arcProgress;
      return {
        x: inverseProgress ** 2 * liftX + 2 * inverseProgress * arcProgress * controlX + arcProgress ** 2 * dx,
        y: inverseProgress ** 2 * liftY + 2 * inverseProgress * arcProgress * controlY + arcProgress ** 2 * dy
      };
    };
    const transformAt = (progress, scale, rotation) => {
      const point = pointOnArc(progress);
      return `translate(-50%,-50%) translate(${point.x}px,${point.y}px) scale(${scale}) rotate(${rotation}deg)`;
    };

    gift.animate([
      { transform: 'translate(-50%,-50%) scale(.12) rotate(-25deg)', opacity: 0, offset: 0 },
      { transform: transformAt(liftPhase, 1.12, 70), opacity: 1, offset: liftPhase, easing: 'cubic-bezier(.16,.76,.28,1)' },
      { transform: transformAt(.22, 1.3, 100), opacity: 1, offset: .22, easing: 'cubic-bezier(.16,.78,.26,1)' },
      { transform: transformAt(.55, 1.08, 245), opacity: 1, offset: .55, easing: 'cubic-bezier(.22,.74,.28,1)' },
      { transform: transformAt(.86, .9, 350), opacity: 1, offset: .86 },
      { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) scale(.9) rotate(360deg)`, opacity: 1, offset: 1 }
    ], { duration, delay: index * stagger, fill: 'forwards', easing: 'cubic-bezier(.22,.74,.28,1)' });
    const flight = gift.getAnimations()[0];
    flight.onfinish = () => {
      arrivedGifts++;
      createGiftArrivalBurst(target.x, target.y);
      if (sequence === giftFlightSequence && arrivedGifts === gifts.length) {
        window.setTimeout(() => {
          if (sequence === giftFlightSequence) reveal.classList.remove('waiting-for-gifts');
        }, reducedMotion ? 0 : 80);
      }
      flight.cancel();
      const fadeOut = gift.animate([
        { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) scale(.9) rotate(360deg)`, opacity: 1 },
        { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) scale(.05) rotate(395deg)`, opacity: 0 }
      ], { duration: reducedMotion ? 1 : 260, fill: 'forwards', easing: 'ease-out' });
      fadeOut.onfinish = () => gift.remove();
    };
  });
}

function createGiftArrivalBurst(x, y, isLaunchBurst = false) {
  const symbols = ['✦', '✧', '♡', '·'];
  const particleCount = reducedMotion ? 4 : isLaunchBurst ? 14 : 10;
  const flash = document.createElement('span');
  flash.className = 'gift-arrival-flash';
  flash.style.left = `${x}px`;
  flash.style.top = `${y}px`;
  flash.style.animationDuration = reducedMotion ? '1ms' : isLaunchBurst ? '420ms' : '450ms';
  flash.addEventListener('animationend', () => {
    flash.remove();
  }, { once: true });
  particles.appendChild(flash);

  for (let index = 0; index < particleCount; index++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 28 + Math.random() * 48;
    const spark = document.createElement('span');
    spark.className = 'gift-arrival-spark';
    spark.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty('--spark-dx', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--spark-dy', `${Math.sin(angle) * distance}px`);
    spark.style.animationDuration = reducedMotion ? '1ms' : `${isLaunchBurst ? 300 + Math.random() * 160 : 360 + Math.random() * 160}ms`;
    spark.addEventListener('animationend', () => {
      spark.remove();
    }, { once: true });
    particles.appendChild(spark);
  }
}

function burstMagic(sequence) {
  const symbols = ['♥', '✦', '✧', '♡'];
  const heartCount = reducedMotion ? 8 : 24;
  const boxBounds = giftBody.getBoundingClientRect();
  const sourceX = boxBounds.left + boxBounds.width / 2;
  const sourceY = boxBounds.top + boxBounds.height / 2;
  createGiftArrivalBurst(sourceX, sourceY, true);
  for (let index = 0; index < heartCount; index++) {
    addParticle(
      'flying-heart',
      symbols[Math.floor(Math.random() * symbols.length)],
      `${sourceX + (Math.random() - .5) * 55}px`,
      `${sourceY + (Math.random() - .5) * 30}px`,
      `${(Math.random() - .5) * 560}px`,
      `${-150 - Math.random() * 360}px`,
      `${1.1 + Math.random() * .8}s`,
      `${Math.random() * .2}s`
    );
  }
  window.setTimeout(() => launchGiftsFromBox(sequence), reducedMotion ? 0 : 110);
}

function setActiveScreen(activeScreen) {
  [landing, reveal, detailScreen].forEach(screen => {
    const isActive = screen === activeScreen;
    screen.classList.toggle('active', isActive);
    screen.setAttribute('aria-hidden', String(!isActive));
    if (screen === reveal) reveal.classList.toggle('visible', isActive);
  });
}

function showGifts(restoreFocus) {
  if (activeGift === 'video') {
    ourVideo.hidden = true;
    ourVideo.src = 'about:blank';
    videoPlaceholder.hidden = false;
  }
  storybook.classList.remove('opened');
  openStory.setAttribute('aria-expanded', 'false');
  openStory.textContent = 'Abrir nuestro cuento ♡';
  storyAudio.pause();
  storyAudio.hidden = true;
  storyControls.hidden = true;
  currentStoryPage = 0;
  renderStoryPage();
  letterStage.classList.remove('opened');
  openLetter.setAttribute('aria-expanded', 'false');
  letterPaper.setAttribute('aria-hidden', 'true');
  letterHint.textContent = 'Toca el sobre para abrir tu carta';
  detailScreen.querySelectorAll('.gift-detail').forEach(detail => {
    detail.hidden = true;
  });
  activeGift = null;
  reveal.classList.add('visible');
  setActiveScreen(reveal);
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  if (restoreFocus && lastGiftButton) lastGiftButton.focus({ preventScroll: true });
}

giftButton.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  const sequence = ++giftFlightSequence;
  reveal.classList.add('waiting-for-gifts');
  stopWishExperience();
  landing.classList.remove('initial-arrival');
  landing.classList.remove('idle-magic');
  birthdayBalloons.replaceChildren();
  giftButton.disabled = true;
  landing.classList.add('opening');
  document.body.classList.add('opening-sequence');

  window.setTimeout(() => {
    burstMagic(sequence);
    window.setTimeout(() => {
      landing.classList.remove('opening');
      landing.classList.remove('active');
      document.body.classList.remove('opening-sequence');
      reveal.classList.add('visible');
      setActiveScreen(reveal);
    }, reducedMotion ? 0 : 280);
  }, reducedMotion ? 0 : 2000);
});

backButton.addEventListener('click', () => {
  opened = false;
  giftFlightSequence++;
  giftButton.disabled = false;
  reveal.classList.remove('waiting-for-gifts');
  reveal.classList.remove('visible');
  landing.classList.remove('opening');
  setActiveScreen(landing);
  if (!reducedMotion) landing.classList.add('idle-magic');
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  if (!reducedMotion) scheduleShootingStar(false);
});

function openGift(giftName, button) {
  const detail = detailScreen.querySelector(`[data-detail="${giftName}"]`);
  if (!detail) {
    console.error(`No existe una vista para el regalo "${giftName}".`);
    return;
  }

  lastGiftButton = button;
  activeGift = giftName;
  detailScreen.querySelectorAll('.gift-detail').forEach(giftDetail => {
    giftDetail.hidden = giftDetail !== detail;
  });
  setActiveScreen(detailScreen);
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });

  if (giftName === 'video') {
    videoPlaceholder.hidden = true;
    ourVideo.hidden = false;
    ourVideo.src = mediaPaths.video;
  } else if (giftName === 'drawing') {
    drawingStatus.textContent = 'Cargando el dibujo...';
    drawingImage.src = mediaPaths.drawing;
  }

  const heading = detail.querySelector('h2');
  if (heading) {
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    createGiftOpenSparkles(heading);
  }
}

function createGiftOpenSparkles(target) {
  if (reducedMotion) return;

  const bounds = target.getBoundingClientRect();
  const originX = bounds.left + bounds.width / 2;
  const originY = bounds.top + bounds.height / 2;
  const symbols = ['✦', '♡', '✧', '✦', '♡', '✧'];

  symbols.forEach((symbol, index) => {
    const angle = (Math.PI * 2 * index) / symbols.length - Math.PI / 2 + (Math.random() - .5) * .3;
    const distance = 26 + Math.random() * 20;
    const sparkle = document.createElement('span');
    sparkle.className = 'gift-open-sparkle';
    sparkle.textContent = symbol;
    sparkle.style.left = `${originX}px`;
    sparkle.style.top = `${originY}px`;
    sparkle.style.setProperty('--spark-dx', `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty('--spark-dy', `${Math.sin(angle) * distance}px`);
    sparkle.addEventListener('animationend', () => sparkle.remove(), { once: true });
    particles.appendChild(sparkle);
  });
}

document.querySelectorAll('.gift-item').forEach(button => {
  button.addEventListener('click', () => openGift(button.dataset.gift, button));
});

document.querySelectorAll('[data-back-to-gifts]').forEach(button => {
  button.addEventListener('click', () => showGifts(true));
});

brandHome.addEventListener('click', () => {
  if (activeGift) showGifts(true);
});

drawingImage.addEventListener('load', () => {
  drawingZoom.hidden = false;
  drawingPlaceholder.hidden = true;
  drawingStatus.textContent = 'Tócalo para verlo más completo. ♡';
  document.querySelector('[data-gift="drawing"] .item-status').textContent = 'Listo para ver';
});
drawingImage.addEventListener('error', () => {
  drawingZoom.hidden = true;
  drawingPlaceholder.hidden = false;
  drawingStatus.textContent = `Aún no encontramos el dibujo. Guarda tu imagen en ${mediaPaths.drawing}.`;
});
drawingZoom.addEventListener('click', () => {
  lightboxImage.src = drawingImage.src;
  const words = drawingCaption.getAttribute('aria-label').split(' ');
  drawingCaption.replaceChildren();
  words.forEach((word, index) => {
    if (index) drawingCaption.appendChild(document.createTextNode(' '));
    const wordElement = document.createElement('span');
    wordElement.className = 'drawing-caption-word';
    wordElement.setAttribute('aria-hidden', 'true');
    wordElement.style.setProperty('--word-delay', `${index * .2}s`);
    wordElement.textContent = word;
    drawingCaption.appendChild(wordElement);
  });
  drawingDialog.showModal();
});
document.getElementById('closeDrawing').addEventListener('click', () => drawingDialog.close());
drawingDialog.addEventListener('click', event => {
  if (event.target === drawingDialog) drawingDialog.close();
});

openStory.addEventListener('click', () => {
  const isOpen = storybook.classList.toggle('opened');
  openStory.setAttribute('aria-expanded', String(isOpen));
  openStory.textContent = isOpen ? 'Cerrar nuestro cuento ♡' : 'Abrir nuestro cuento ♡';
  storyControls.hidden = !isOpen;
  storyAudio.hidden = !isOpen;
  if (!isOpen) storyAudio.pause();
  if (isOpen) {
    buildStoryPages();
    currentStoryPage = 0;
    renderStoryPage();
  }
});
previousStoryPage.addEventListener('click', () => changeStoryPage(-1));
nextStoryPage.addEventListener('click', () => changeStoryPage(1));

openLetter.addEventListener('click', () => {
  const isOpen = letterStage.classList.toggle('opened');
  openLetter.setAttribute('aria-expanded', String(isOpen));
  letterPaper.setAttribute('aria-hidden', String(!isOpen));
  letterHint.textContent = isOpen ? 'Tu carta, escrita con todo mi amor ♡' : 'Toca el sobre para abrir tu carta';
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !musicPanel.hidden) {
    musicPanel.hidden = true;
    musicSettings.setAttribute('aria-expanded', 'false');
  }
});
