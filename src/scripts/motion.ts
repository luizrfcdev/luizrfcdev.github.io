const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE_OUT = 'cubic-bezier(.22,1,.36,1)';

const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
const clamp = (min: number, value: number, max: number) => Math.min(max, Math.max(min, value));

/** Swaps the text of a .roll: old letters leave upwards, new ones come in from below. */
function roll(el: HTMLElement, text: string) {
  const old = el.lastElementChild as HTMLElement;
  const next = document.createElement('span');
  next.append(
    ...[...text].map((char) => {
      const letter = document.createElement('b');
      letter.textContent = char === ' ' ? '\u00a0' : char;
      return letter;
    }),
  );
  el.append(next);
  if (still) return old.remove();

  [...old.children].forEach((letter, i) =>
    letter.animate([{ transform: 'none' }, { transform: 'translateY(-115%)' }], {
      duration: 650,
      delay: i * 16,
      easing: 'cubic-bezier(.6,0,.2,1)',
      fill: 'both',
    }),
  );
  [...next.children].forEach((letter, i) =>
    letter.animate([{ transform: 'translateY(115%)' }, { transform: 'none' }], {
      duration: 850,
      delay: 130 + i * 20,
      easing: EASE_OUT,
      fill: 'backwards',
    }),
  );
  setTimeout(() => old.remove(), 1100);
}

/* Hero */
const heroRoll = byId('roll');
const words: string[] = JSON.parse(heroRoll.dataset.words!);
let word = 0;
if (!still) {
  setInterval(() => {
    if (document.hidden || scrollY > innerHeight) return;
    word = (word + 1) % words.length;
    roll(heroRoll, words[word]!);
  }, 2800);
}

/* Navigation pill */
const nav = byId('nav');
const navLinks = all<HTMLAnchorElement>('#nav a');
const sections = navLinks.map((link) => byId(link.hash.slice(1)));
let current = 0;

function movePill(instant = false) {
  const link = navLinks[current]!;
  if (instant) nav.classList.remove('ready');
  nav.style.setProperty('--x', `${link.offsetLeft}px`);
  nav.style.setProperty('--w', `${link.offsetWidth}px`);
  if (instant) {
    void nav.offsetWidth; // flush, so the pill is placed without a transition
    nav.classList.add('ready');
  }
}

/* Everything tied to scroll runs in a single frame */
const statement = byId('statement');
const statementWords = [...statement.children] as HTMLElement[];
const contact = byId('contact');
let queued = false;

function frame() {
  queued = false;
  const height = innerHeight;

  if (!still) {
    const box = statement.getBoundingClientRect();
    if (box.top < height * 1.2 && box.bottom > -200) {
      const progress = (height * 0.86 - box.top) / (box.height + height * 0.34);
      const lit = progress * (statementWords.length + 6);
      statementWords.forEach((el, i) => el.style.setProperty('--o', clamp(0.16, (lit - i) / 6, 1).toFixed(2)));
    }
    const inset = clamp(0, contact.getBoundingClientRect().top / (height * 0.75), 1);
    contact.style.setProperty('--inset', inset.toFixed(3));
  }

  const atEnd = scrollY + height >= document.documentElement.scrollHeight - 4;
  const next = atEnd
    ? sections.length - 1
    : Math.max(0, sections.findLastIndex((el) => el.getBoundingClientRect().top <= height * 0.45));
  if (next !== current) {
    navLinks[current]!.removeAttribute('aria-current');
    navLinks[next]!.setAttribute('aria-current', 'true');
    current = next;
    movePill();
  }
}
const queueFrame = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(frame);
};

movePill(true);
frame();
addEventListener('scroll', queueFrame, { passive: true });
addEventListener('resize', () => {
  movePill(true);
  queueFrame();
});
document.fonts.ready.then(() => movePill(true));

/* Entrances on scroll */
if (!still) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -7% 0px' },
  );
  for (const el of all('.reveal')) {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
    else observer.observe(el);
  }
  document.documentElement.classList.add('motion');
}

/* Projects */
for (const row of all<HTMLButtonElement>('.row')) {
  row.addEventListener('click', () => {
    const open = row.closest('.project')!.classList.toggle('open');
    row.setAttribute('aria-expanded', String(open));
  });
}

/* Screens gallery */
for (const gallery of all('.gallery')) {
  const slides = gallery.querySelector<HTMLElement>('.slides')!;
  const arrows = [...gallery.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const update = () => {
    const max = slides.scrollWidth - slides.clientWidth;
    // Nothing to scroll: no arrows
    for (const arrow of arrows) arrow.style.display = max < 4 ? 'none' : '';
    arrows[0]!.disabled = slides.scrollLeft < 4;
    arrows[1]!.disabled = slides.scrollLeft > max - 4;
  };
  for (const arrow of arrows) {
    arrow.addEventListener('click', () => {
      const [first, second] = slides.children as unknown as HTMLElement[];
      const step = second!.offsetLeft - first!.offsetLeft;
      slides.scrollBy({ left: step * Number(arrow.dataset.step), behavior: still ? 'auto' : 'smooth' });
    });
  }
  slides.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(slides);
}

/* Copy email */
const copy = byId<HTMLButtonElement>('copy');
const copyRoll = copy.querySelector<HTMLElement>('.roll')!;
const { email, copied } = copy.dataset as { email: string; copied: string };
let busy = false;
copy.addEventListener('click', async () => {
  if (busy) return;
  busy = true;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    busy = false;
    location.href = `mailto:${email}`;
    return;
  }
  roll(copyRoll, copied);
  byId('copy-status').textContent = copied;
  setTimeout(() => {
    roll(copyRoll, email);
    byId('copy-status').textContent = '';
    setTimeout(() => (busy = false), 1100);
  }, 2200);
});

/* Buttons lean towards the pointer and spring back */
if (!still && matchMedia('(hover: hover)').matches) {
  for (const button of all('[data-magnet]')) {
    button.addEventListener('pointermove', (event) => {
      const box = button.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) * 0.14;
      const y = (event.clientY - box.top - box.height / 2) * 0.22;
      button.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    button.addEventListener('pointerleave', () => (button.style.transform = ''));
  }
}
