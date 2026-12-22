/* Open Door — shared header, footer, contacts, UA/RU switch, favourites */
(function () {
  // ---- Contact details: edit here, used on every page ----
  const CONTACT = {
    phone: '+38 (044) 000-00-00',
    phoneHref: '+380440000000',
    email: 'info@your-domain.ua',
    address: { uk: ['Open Door', 'вул. Назва вулиці, 1', '01001', 'Київ'], ru: ['Open Door', 'ул. Название улицы, 1', '01001', 'Киев'] },
    hours: { uk: ['Понеділок—П’ятниця, 9:00—18:00', 'Субота, 10:00—16:00, неділя — вихідний'], ru: ['Понедельник—Пятница, 9:00—18:00', 'Суббота, 10:00—16:00, воскресенье — выходной'] },
    socials: { facebook: '#', instagram: '#', youtube: '#' }
  };

  const page = document.body.dataset.page || '';
  const heart = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg>';
  const arrow = '<svg viewBox="0 0 22 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 7h20M14 1l6 6-6 6"/></svg>';
  const cur = (p) => (p === page ? ' aria-current="page"' : '');
  const both = (o) => `${o.uk.join('<br>')}`;
  const bothRu = (o) => `${o.ru.join('<br>')}`;

  const NAV = `
    <a href="index.html"${cur('home')} data-ru="Главная">Головна</a>
    <a href="catalog.html"${cur('catalog')} data-ru="Каталог">Каталог</a>
    <a href="product.html"${cur('product')} data-ru="Противопожарные двери">Протипожежні двері</a>
    <a href="contacts.html"${cur('contacts')} data-ru="Контакты">Контакти</a>`;
  const LANG = `<div class="lang" role="group" aria-label="Мова / Язык"><button type="button" data-lang="uk">UA</button><button type="button" data-lang="ru">RU</button></div>`;

  const header = `
  <div class="topbar"><div class="wrap">
    <a href="tel:${CONTACT.phoneHref}">${CONTACT.phone}</a>
    <a href="contacts.html" data-ru="Вызвать замерщика">Викликати замірника</a>
    ${LANG}
  </div></div>
  <header class="header" id="hdr"><div class="wrap">
    <a class="logo" href="index.html" aria-label="Open Door — головна"><img src="assets/img/logo.png" alt="Open Door" width="112" height="228"></a>
    <nav class="nav" aria-label="Головне меню">${NAV}</nav>
    <a class="fav-btn tap" href="catalog.html#fav" aria-label="Обране" data-ru-aria-label="Избранное">${heart}<span class="fav-count" id="favCount">0</span></a>
    <button class="burger" id="burger" aria-expanded="false" aria-controls="mnav" aria-label="Меню"><span></span><span></span><span></span></button>
  </div></header>
  <nav class="mnav" id="mnav" aria-label="Мобільне меню">${NAV}${LANG}<a class="mphone" href="tel:${CONTACT.phoneHref}">${CONTACT.phone}</a></nav>`;

  const contactBlock = `
  <section class="wrap" style="margin-top:var(--contact-gap,180px)">
    <div class="contact-card grain">
      <div class="shead">
        <div><div class="eyebrow" data-ru="Контакты">Контакти</div><h2 data-ru="Свяжитесь с нами">Зв’яжіться з нами</h2></div>
        <span class="rule"></span>
      </div>
      <div class="contact-grid">
        <div>
          <svg class="ico" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="22"/><path d="M33 15 20 21l-5 12 13-6 5-12Z" stroke-linejoin="round"/><path d="m20 21 8 6"/></svg>
          <strong data-ru-html="${bothRu(CONTACT.address)}">${both(CONTACT.address)}</strong>
        </div>
        <div>
          <svg class="ico" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 15c0-4 8-8 20-8s20 4 20 8v3h-9v-4H13v4H4v-3Z"/><path d="M10 20h28l3 18a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4l3-18Z"/><g fill="currentColor" stroke="none"><circle cx="18" cy="27" r="1.6"/><circle cx="24" cy="27" r="1.6"/><circle cx="30" cy="27" r="1.6"/><circle cx="18" cy="33" r="1.6"/><circle cx="24" cy="33" r="1.6"/><circle cx="30" cy="33" r="1.6"/></g></svg>
          <a class="strong-link" href="tel:${CONTACT.phoneHref}">${CONTACT.phone}</a><br>
          <a class="strong-link" href="mailto:${CONTACT.email}">${CONTACT.email}</a>
          <div class="hours" data-ru-html="${bothRu(CONTACT.hours)}">${both(CONTACT.hours)}</div>
        </div>
      </div>
    </div>
  </section>`;

  const year = new Date().getFullYear();
  const footer = `
  <footer class="footer"><div class="wrap footer-inner">
    <div class="footer-cols">
      <div><h4 data-ru="О компании">Про компанію</h4><ul>
        <li><a href="index.html#about" data-ru="О нас">Про нас</a></li>
        <li><a href="#" data-ru="Политика cookies">Політика cookies</a></li>
        <li><a href="#" data-ru="Политика конфиденциальности">Політика конфіденційності</a></li>
        <li><a href="#" data-ru="Гарантия и возврат">Гарантія та повернення</a></li>
      </ul></div>
      <div><h4 data-ru="Клиентам">Клієнтам</h4><ul>
        <li><a href="contacts.html" data-ru="Контакты">Контакти</a></li>
        <li><a href="catalog.html" data-ru="Каталог дверей">Каталог дверей</a></li>
        <li><a href="contacts.html#form" data-ru="Замер и монтаж">Замір і монтаж</a></li>
        <li><a href="#" data-ru="Вопросы и ответы">Питання та відповіді</a></li>
      </ul></div>
      <div><h4 data-ru="Рассылка">Розсилка</h4>
        <form class="news" id="newsForm" novalidate>
          <input type="email" required placeholder="Ваш e-mail" data-ru-placeholder="Ваш e-mail" aria-label="E-mail">
          <label><input type="checkbox" required><span data-ru="Соглашаюсь получать от Open Door новости и предложения. Отписаться можно в любой момент по ссылке в письме.">Погоджуюсь отримувати від Open Door новини та пропозиції. Відписатися можна будь-коли за посиланням у листі.</span></label>
          <button class="btn btn--liquid btn--liquid-gold" type="submit"><span data-ru="Подписаться">Підписатися</span>${arrow}</button>
          <p class="ok" id="newsOk" hidden></p>
        </form>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="socials">
        <a href="${CONTACT.socials.facebook}"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M9 16V9h2.3l.4-2.7H9V4.6c0-.8.2-1.3 1.3-1.3h1.4V.9A19 19 0 0 0 9.7.8C7.7.8 6.3 2 6.3 4.3v2H4V9h2.3v7H9Z"/></svg>FACEBOOK</a>
        <a href="${CONTACT.socials.instagram}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="1" width="14" height="14" rx="3"/><circle cx="8" cy="8" r="3.2"/></svg>INSTAGRAM</a>
        <a href="${CONTACT.socials.youtube}"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M15.6 4.2a2 2 0 0 0-1.4-1.4C13 2.5 8 2.5 8 2.5s-5 0-6.2.3A2 2 0 0 0 .4 4.2 21 21 0 0 0 0 8a21 21 0 0 0 .4 3.8 2 2 0 0 0 1.4 1.4c1.2.3 6.2.3 6.2.3s5 0 6.2-.3a2 2 0 0 0 1.4-1.4A21 21 0 0 0 16 8a21 21 0 0 0-.4-3.8ZM6.4 10.4V5.6L10.6 8l-4.2 2.4Z"/></svg>YOUTUBE</a>
      </div>
      <p class="copy" data-ru="© ${year} Open Door. Все права защищены. Копирование материалов сайта без согласия владельца запрещено.">© ${year} Open Door. Усі права захищені. Копіювання матеріалів сайту без згоди власника заборонене.</p>
    </div>
  </div></footer>`;

  const mount = (id, html) => { const el = document.getElementById(id); if (el) el.outerHTML = html; };
  mount('site-header', header);
  mount('site-contact', contactBlock);
  mount('site-footer', footer);

  // ---- Language ----
  const TXT = {
    newsOk: { uk: 'Готово, ви підписані.', ru: 'Готово, вы подписаны.' },
    newsErr: { uk: 'Вкажіть e-mail і поставте позначку згоди.', ru: 'Укажите e-mail и отметьте согласие.' }
  };
  let lang = localStorage.getItem('od-lang') || 'uk';
  window.OD = { get lang() { return lang; }, t: (k) => (TXT[k] || {})[lang] || k, TXT };

  function applyLang(l) {
    lang = l; localStorage.setItem('od-lang', l);
    document.documentElement.lang = l === 'ru' ? 'ru' : 'uk';
    document.querySelectorAll('[data-ru]').forEach((el) => {
      if (el.dataset.uk === undefined) el.dataset.uk = el.textContent;
      el.textContent = l === 'ru' ? el.dataset.ru : el.dataset.uk;
    });
    document.querySelectorAll('[data-ru-html]').forEach((el) => {
      if (el.dataset.ukHtml === undefined) el.dataset.ukHtml = el.innerHTML;
      el.innerHTML = l === 'ru' ? el.dataset.ruHtml : el.dataset.ukHtml;
    });
    ['placeholder', 'aria-label', 'alt'].forEach((attr) => {
      const key = 'ru' + attr.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
      document.querySelectorAll(`[data-ru-${attr}]`).forEach((el) => {
        const ukKey = 'uk' + key.slice(2);
        if (el.dataset[ukKey] === undefined) el.dataset[ukKey] = el.getAttribute(attr) || '';
        el.setAttribute(attr, l === 'ru' ? el.dataset[key] : el.dataset[ukKey]);
      });
    });
    const t = document.querySelector('meta[name="title-ru"]');
    if (t) { if (!document.documentElement.dataset.ukTitle) document.documentElement.dataset.ukTitle = document.title; document.title = l === 'ru' ? t.content : document.documentElement.dataset.ukTitle; }
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    document.dispatchEvent(new CustomEvent('od:lang', { detail: l }));
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) applyLang(b.dataset.lang); });

  // ---- Favourites (localStorage) ----
  const favKey = 'od-fav';
  const getFav = () => JSON.parse(localStorage.getItem(favKey) || '[]');
  function renderFav() {
    const n = getFav().length, c = document.getElementById('favCount');
    if (c) { c.textContent = n; c.classList.toggle('on', n > 0); }
    document.querySelectorAll('[data-fav]').forEach((b) => b.setAttribute('aria-pressed', String(getFav().includes(b.dataset.fav))));
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fav]'); if (!b) return;
    e.preventDefault();
    const f = getFav(), id = b.dataset.fav, i = f.indexOf(id);
    i >= 0 ? f.splice(i, 1) : f.push(id);
    localStorage.setItem(favKey, JSON.stringify(f)); renderFav();
    document.dispatchEvent(new CustomEvent('od:fav'));
  });
  window.OD.getFav = getFav;

  // ---- Header behaviour ----
  const hdr = document.getElementById('hdr');
  const onScroll = () => hdr && hdr.classList.toggle('is-scrolled', window.scrollY > (hdr.offsetTop || 0) + 4);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = document.getElementById('burger'), mnav = document.getElementById('mnav');
  if (burger) burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open)); mnav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // ---- Newsletter ----
  const nf = document.getElementById('newsForm');
  if (nf) nf.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = nf.checkValidity(), msg = document.getElementById('newsOk');
    msg.hidden = false; msg.textContent = window.OD.t(ok ? 'newsOk' : 'newsErr');
    if (ok) nf.reset();
  });

  // ---- Liquid glass SVG filter (used by .btn--liquid) ----
  if (document.querySelector('.btn--liquid') && !document.getElementById('od-glass')) {
    document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <filter id="od-glass" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence"/>
        <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise"/>
        <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced"/>
        <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur"/>
        <feComposite in="finalBlur" in2="finalBlur" operator="over"/>
      </filter></defs></svg>`);
  }

  applyLang(lang); renderFav();
})();
