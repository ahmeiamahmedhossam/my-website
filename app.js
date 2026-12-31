'use strict';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const projects = {
  upfolio: {
    name: 'Upfolio',
    drive: '1oWr6bhJFt2O6tyaZp58pF_gk7BGzvAio',
    ar: 'طوّرت الهوية البصرية لخدمة كتابة السير الذاتية وتحسين حسابات LinkedIn. جهّزت خطة شهرية، وكتبت وصمّمت المنشورات وتابعت أداءها. ساهم الشغل ده في جذب حوالي 50 عميل خلال سنة.',
    en: 'I refreshed the identity of a CV writing and LinkedIn optimization service. I planned monthly calendars, wrote and designed posts, and tracked their performance. That work helped attract around 50 clients in a year.',
    slides: [
      ['upfolio3.webp', 'تطوّر الهوية البصرية والألوان', 'The visual identity before and after the redesign'],
      ['upfolio-img18.png', 'بوست تفاعلي عن أسئلة الإنترفيو', 'An interactive post about interview questions'],
      ['upfolio21.webp', 'تصميم المنشور والنص المصاحب له', 'A social post alongside its caption'],
      ['upfolio27.webp', 'نموذج كاروسيل تعليمي', 'An educational carousel'],
      ['upfolio33.webp', 'تسلسل الفكرة على شرائح الكاروسيل', 'How a story unfolds across carousel slides']
    ]
  },
  scratch: {
    name: 'Scratch Coffee',
    drive: '1BbqcwNy78MxuBwiUoWK1Mg1pU21vwTqk',
    ar: 'مشروع شخصي اخترت فيه كافيه في طنطا ودرست جمهوره والمنافسين. اقترحت خطة من 13 منشور في الشهر، بتربط المشروبات بلحظات المذاكرة والشغل والخروج مع الأصحاب.',
    en: 'For this independent project, I studied a café in Tanta, its audience and its competitors. I proposed 13 posts a month that connect the drinks with study sessions, work breaks and time with friends.',
    slides: [
      ['scratch1.webp', 'استراتيجية وخطة محتوى مقترحة', 'A proposed content strategy and plan'],
      ['scratch13.webp', 'دراسة الجمهور المستهدف', 'Audience research'],
      ['scratch20.webp', 'شخصيات تمثّل العملاء المحتملين', 'Customer personas'],
      ['scratch18.webp', 'محاور المحتوى وتوزيعها', 'Content themes and their share of the plan'],
      ['scratch24.webp', 'تقسيمة النشر على مدار الشهر', 'Monthly publishing plan'],
      ['scratch27.webp', 'مثال من تقويم المحتوى', 'An entry from the content calendar']
    ]
  },
  yly: {
    name: 'YLY',
    drive: '182qCB2E-M-Ryy5D_qRiTOKqXU8RBWsNs',
    ar: 'كتبت محتوى وصمّمت منشورات على Canva ضمن فريق السوشيال ميديا في YLY. وقدت حملة للتعريف بعالم البيزنس، من توزيع المهام ومراجعة الشغل لحد التنسيق مع فريق النشر.',
    en: 'I wrote copy and designed posts in Canva for the YLY social team. I also led a business awareness campaign, assigning tasks, reviewing drafts and coordinating with the publishing team.',
    slides: [
      ['yly23.jpg', 'من سلسلة منشورات عن الإجازة', 'From a series about summer break'],
      ['yly22.jpg', 'رسالة تشجيع للطلاب وقت المذاكرة', 'Encouragement for students during exam season'],
      ['yly18.png', 'منشور عن أهمية الراحة وسط المسؤوليات', 'A reminder to take breaks and recharge'],
      ['yly4.png', 'من سلسلة تصميمات «جمعة مباركة»', 'Friday greetings series'],
      ['yly6.png', 'تصميم بالخط العربي ليوم الجمعة', 'A Friday greeting in Arabic calligraphy']
    ]
  }
};

const menu = $('#nav');
const menuButton = $('#menu-toggle');
function toggleMenu(open) {
  menu.classList.toggle('open',open);
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.querySelector('use').setAttribute('href',open ? '#close' : '#menu');
}
menuButton.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menuButton.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!menu.contains(e.target) && !menuButton.contains(e.target)) toggleMenu(false);
});
matchMedia('(max-width: 760px)').addEventListener('change', () => toggleMenu(false));

$('#year').textContent = new Date().getFullYear();
$('.ticker').append($('.topics').cloneNode(true));
const langButton = $('#language');
const description = $('meta[name="description"]');
const arDescription = description.content;
const translations = $$('[data-en], [data-label], [data-alt]').map(el => {
  const attr = el.hasAttribute('data-label') ? 'aria-label' : el.hasAttribute('data-alt') ? 'alt' : null;
  const ar = attr ? el.getAttribute(attr) : el.textContent;
  const en = el.dataset.en || el.dataset.alt || el.dataset.label;
  return {el,attr,ar,en};
});
function setLanguage(lang) {
  const english = lang === 'en';
  root.lang = lang;
  root.dir = english ? 'ltr' : 'rtl';
  translations.forEach(({el,attr,ar,en}) => {
    if (attr) el.setAttribute(attr,english ? en : ar);
    else el.textContent = english ? en : ar;
  });
  langButton.lang = english ? 'ar' : 'en';
  langButton.querySelector('span').textContent = english ? 'العربية' : 'English';
  langButton.setAttribute('aria-label',english ? 'التبديل للعربية' : 'Switch to English');
  document.title = english ? 'Ahmed Al-Shershaby | Social Media Specialist' : 'أحمد الشرشابي | أخصائي سوشيال ميديا';
  description.content = english ? 'Explore Ahmed Al-Shershaby’s certificates, social media projects, copywriting, content strategy and AI video production services.' : arDescription;
}
try { if (localStorage.getItem('portfolio-lang') === 'en') setLanguage('en'); } catch {}
langButton.addEventListener('click', () => {
  setLanguage(root.lang === 'ar' ? 'en' : 'ar');
  try { localStorage.setItem('portfolio-lang',root.lang); } catch {}
});

const projectDialog = $('#project-dialog');
const image = $('#slide');
let slides = [];
let slideIndex = 0;
function showSlide(n) {
  const total = slides.length;
  slideIndex = (n + total) % total;
  const {src, title, caption, square} = slides[slideIndex];
  $('#project-name').textContent = title;
  image.classList.toggle('square',!!square);
  image.src = src;
  image.alt = title + ' — ' + caption;
  $('#slide-caption').textContent = caption;
  $('#slide-count').textContent = String(slideIndex + 1).padStart(2,'0') + ' / ' + String(total).padStart(2,'0');
}
function openGallery(items, index, project) {
  slides = items;
  projectDialog.classList.toggle('showing-certificates',!project);
  $('#project-name').dir = project ? 'ltr' : root.dir;
  $('#project-story').textContent = project ? project[root.lang] : '';
  if (project) $('#project-full').href = 'https://drive.google.com/file/d/' + project.drive + '/view';
  else $('#project-full').removeAttribute('href');
  showSlide(index);
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
}
$$('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project];
  const items = project.slides.map(([file,ar,en]) => ({
    src: 'assets/work/' + file, title: project.name,
    caption: root.lang === 'ar' ? ar : en, square: !file.endsWith('.webp')
  }));
  openGallery(items,0,project);
}));
const certificates = $$('.certificate');
certificates.forEach((card,index) => card.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const items = certificates.map(link => ({
    src: link.href, title: link.querySelector('b').textContent,
    caption: link.querySelector('.category').textContent
  }));
  openGallery(items,index);
}));
$('.previous').addEventListener('click', () => showSlide(slideIndex - 1));
$('.next').addEventListener('click', () => showSlide(slideIndex + 1));
projectDialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const forward = root.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    showSlide(slideIndex + (e.key === forward ? 1 : -1));
  }
});
let start;
let swiped = false;
const zoom = $('#zoom');
const enlarged = $('.pan img');
function enlargeSlide() {
  if (swiped) return;
  enlarged.src = image.src;
  enlarged.alt = image.alt;
  enlarged.className = image.className;
  zoom.showModal();
  const pan = $('.pan');
  pan.scrollTo((pan.scrollWidth - pan.clientWidth) / 2, 0);
}
$('#expand').addEventListener('click', enlargeSlide);
$('#certificate-zoom').addEventListener('click', enlargeSlide);
enlarged.addEventListener('click', () => zoom.close());
image.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
image.addEventListener('touchend', e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(45,Math.abs(dy))) {
    swiped = true;
    setTimeout(() => { swiped = false; }, 280);
    showSlide(slideIndex + Math.sign(dx) * (root.dir === 'rtl' ? 1 : -1));
  }
  start = null;
}, {passive:true});
$$('[data-whatsapp]').forEach(button => button.addEventListener('click', () => $('#numbers').showModal()));
$$('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
});

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      reveal.unobserve(entry.target);
    }
  }, {threshold: .07});
  $$('.block').forEach(el => reveal.observe(el));
}
const art = $('.art');
const motion = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
art.addEventListener('pointermove', e => {
  if (!motion.matches) return;
  const r = art.getBoundingClientRect();
  art.style.setProperty('--dx',((e.clientX - r.left) / r.width - .5) * 25 + 'px');
  art.style.setProperty('--dy',((e.clientY - r.top) / r.height - .5) * 25 + 'px');
});
art.addEventListener('pointerleave', () => {
  art.style.removeProperty('--dx');
  art.style.removeProperty('--dy');
});

// Start before navigation without delaying links or opening a second tab.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function animateIcon(event) {
  if (reduceMotion.matches || !Element.prototype.animate) return;
  if (event.type === 'pointerdown' && (event.button !== 0 || !event.isPrimary)) return;
  if (event.type === 'click' && event.detail !== 0) return;
  const control = event.target.closest('a,button,summary');
  if (!control) return;
  const reaction = control.matches('.bubble');
  const icon = reaction ? control : control.querySelector('.icon, img');
  if (!icon) return;
  const bounds = icon.getBoundingClientRect();
  icon.animate([
    {scale: '1'}, {scale: '.72', offset: .19}, {scale: '1.24', offset: .46},
    {scale: '.96', offset: .8}, {scale: '1'}
  ], {duration: reaction ? 480 : 340, easing: 'ease-out'});
  const color = control.matches('.heart') ? '#ff3155' :
    control.matches('.like, [aria-label="LinkedIn"]') ? '#227bff' :
    control.matches('[data-whatsapp], .phone') ? '#16b56a' : '#ff601d';
  const radius = Math.max(bounds.width, 26) * .65;
  const layer = control.closest('dialog') || document.body;
  function particle(size, ring, frames) {
    const dot = document.createElement('span');
    dot.className = ring ? 'tap-effect ring' : 'tap-effect';
    dot.setAttribute('aria-hidden','true');
    Object.assign(dot.style, {
      width: size+'px', height: size+'px', color,
      background: ring ? 'transparent' : color,
      left: bounds.left + (bounds.width-size)/2 + 'px',
      top: bounds.top + (bounds.height-size)/2 + 'px'
    });
    layer.append(dot);
    const animation = dot.animate(frames, {duration: reaction ? 620 : 410, easing: 'ease-out'});
    animation.onfinish = animation.oncancel = () => dot.remove();
  }
  particle(radius*2, true, [{scale: '.4',opacity: 1},{scale: '1.45',opacity: 0}]);
  if (!reaction && !control.closest('.social, .contact-options')) return;
  for (let i=0; i<10; i++) {
    const angle = i*Math.PI/5;
    const move = factor => 'translate('+Math.cos(angle)*factor*radius+'px,'+Math.sin(angle)*factor*radius+'px)';
    particle((reaction ? 7 : 4) + i%2, false, [
      {transform: move(.55),opacity: 1},
      {transform: move(1.15),opacity: 1,offset: .45},
      {transform: move(1.45+i%2*.35)+' scale(.15)',opacity: 0}
    ]);
  }
}
document.addEventListener('pointerdown', animateIcon, {passive:true});
document.addEventListener('click', animateIcon, true);
