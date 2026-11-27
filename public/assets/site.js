// Mobile menu: burger opens the panel; on phones the first tap on a section opens its sub-menu
const links = document.getElementById('links');
document.querySelectorAll('.burger').forEach(b => b.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  b.setAttribute('aria-expanded', open ? 'true' : 'false');
  b.textContent = open ? '✕' : '☰';
}));
document.querySelectorAll('.dd > a').forEach(a => a.addEventListener('click', (e) => {
  if (window.innerWidth > 760 || !links.classList.contains('open')) return;
  const dd = a.parentElement;
  if (!dd.classList.contains('open')) {
    e.preventDefault();
    document.querySelectorAll('.dd.open').forEach(x => x !== dd && x.classList.remove('open'));
    dd.classList.add('open');
  }
}));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && links?.classList.contains('open')) document.querySelector('.burger')?.click(); });

// Story builder demo (home page)
const buildBtn = document.getElementById('buildBtn'), result = document.getElementById('result');
if (buildBtn && result) {
  buildBtn.addEventListener('click', () => {
    if (result.classList.contains('done')) { result.classList.remove('done'); buildBtn.textContent = '✨'; return; }
    buildBtn.textContent = '…';
    setTimeout(() => { result.classList.add('done'); buildBtn.textContent = '↺'; }, 700);
  });
  new IntersectionObserver((e, o) => {
    if (e[0].isIntersecting) { setTimeout(() => { if (!result.classList.contains('done')) buildBtn.click(); }, 900); o.disconnect(); }
  }, { threshold: .5 }).observe(result);
}

// Tabs (use cases)
document.querySelectorAll('.tabs').forEach(group => {
  const btns = group.querySelectorAll('button');
  const panels = group.parentElement.querySelectorAll('.panel');
  btns.forEach(t => t.addEventListener('click', () => {
    btns.forEach(x => x.classList.remove('on')); panels.forEach(p => p.classList.remove('on'));
    t.classList.add('on'); panels[+t.dataset.tab].classList.add('on');
  }));
});

// Billing + currency toggles (pricing)
let bill = 'm', cur = 'inr';
const usd = { '₹0': '$0', '₹799': '$9', '₹666': '$7.50', '₹1,999': '$24', '₹1,666': '$20', '₹4,999': '$59', '₹4,166': '$49' };
function renderPrices() {
  document.querySelectorAll('.amt[data-m]').forEach(a => {
    let v = a.dataset[bill];
    if (cur === 'usd') v = usd[v] || v;
    a.innerHTML = v + '<small> /month</small>';
  });
  document.querySelectorAll('[data-billnote]').forEach(n => n.textContent = bill === 'y' ? 'billed yearly' : 'billed monthly');
}
document.querySelectorAll('.bill button[data-bill]').forEach(b => b.addEventListener('click', () => {
  b.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
  bill = b.dataset.bill; renderPrices();
}));
document.querySelectorAll('.bill button[data-cur]').forEach(b => b.addEventListener('click', () => {
  b.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
  cur = b.dataset.cur; renderPrices();
}));

// Copy buttons
document.querySelectorAll('.copy-btn').forEach(b => b.addEventListener('click', () => {
  const src = b.dataset.copy ? document.getElementById(b.dataset.copy) : b.parentElement.querySelector('p');
  const text = src.innerText.replace(/\n?\s*$/, '');
  const done = () => { const o = b.textContent; b.textContent = 'Copied ✓'; setTimeout(() => b.textContent = o, 1500); };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done); else done();
}));

// Filter buttons (blog, use cases)
document.querySelectorAll('.cat-tabs').forEach(group => {
  const btns = group.querySelectorAll('button');
  const items = document.querySelectorAll(group.dataset.target);
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.remove('on')); b.classList.add('on');
    items.forEach(i => i.style.display = (b.dataset.f === 'all' || i.dataset.f === b.dataset.f) ? '' : 'none');
  }));
});

// Contact form (front-end only; connect to your form handler)
const form = document.getElementById('contactForm');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  form.querySelector('.ok-msg').style.display = 'block';
  form.reset();
});
