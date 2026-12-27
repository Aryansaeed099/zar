(() => {
  const im = (s, a = '') => `<img src="${s}" alt="${a}" loading="lazy" onerror="this.remove()">`;
  const $ = (s) => document.querySelector(s);
  const col = (c, h) => `<div class="${c} reveal">${h}</div>`;
  const setHTML = (s, h) => { const el = $(s); if (el) el.innerHTML = h; };

  /* ---------- Services ---------- */
  const svc = [
    ['🛒', 'E-Commerce Solutions', 'Amazon, Noon, Trendyol and Shopify account setup, management, optimization and growth support.'],
    ['🏢', 'Business Formation', 'Launch your business with USA LLC, UK LTD, UAE and Canada company formation solutions.'],
    ['📄', 'Tax & Compliance', 'VAT, ZATCA and business tax support designed to keep your operations structured and compliant.'],
    ['🔍', 'Product Research', 'Product hunting, sourcing and opportunity research to identify practical marketplace opportunities.'],
    ['📈', 'Listing & PPC', 'Professional listing creation, optimization, keyword strategy and marketplace advertising support.'],
    ['🛡️', 'Approvals & Ungating', 'Support with brand, category and marketplace documentation to unlock new opportunities.'],
  ];
  setHTML('#svc', svc.map((s, i) => col('col-md-6 col-lg-4',
    `<div class="card-bw tilt p-4">
      <div class="img">${im('img/s' + (i + 1) + '.jpg', s[1])}</div>
      <div class="ic">${s[0]}</div>
      <h3 class="h5">${s[1]}</h3>
      <p>${s[2]}</p>
      <a href="#contact" class="lnk" data-open="service-${i + 1}">Discuss this service ↗</a>
    </div>`)).join(''));

  /* ---------- States ---------- */
  const st = [
    ['Montana', '$149', '#0f6b4f,#159a73'], ['Kentucky', '$149', '#c8962e,#0a3a2c'], ['Colorado', '$149', '#e9c46a,#c8962e'],
    ['New Mexico', '$149', '#c8962e,#0f6b4f'], ['Wyoming', '$199', '#159a73,#c8962e'], ['New York', '$395', '#0e1f1a,#0f6b4f'],
    ['Maryland', '$195', '#1d3557,#457b9d'], ['Florida', '$209', '#0d5c63,#2a9d8f'], ['Texas', '$399', '#3b0d4a,#9b2c7c'],
  ];
  setHTML('#states', st.map((s) => {
    const slug = s[0].toLowerCase().replace(/ /g, '-');
    return col('col-md-6 col-lg-4',
      `<div class="card-bw tilt p-4">
        <div class="img" style="--g:linear-gradient(160deg,${s[2]})">${im(`img/${s[0]}.avif`, s[0])}</div>
        <span class="pill">USA LLC FORMATION</span>
        <h3 class="h5 mt-2">${s[0]}</h3>
        <div class="price" style="font-size:2rem">${s[1]}</div>
        <p>USA LLC formation option.</p>
        <a href="#contact" class="btn-bw w-100 justify-content-between btn-ghost" data-open="state-${slug}">View Details <span>↗</span></a>
      </div>`);
  }).join(''));

  /* ---------- Formation forms ---------- */
  const formIds = ['form-llc', 'form-uk-ltd', 'form-canada-inc'];
  const fm = [
    ['US · USA LLC', 'LLC Formation', 'Formation support with package inclusions, documents, delivery estimates and payment terms.', ['Formation and state filing support', 'EIN support', 'BOI filing listed as a free service'], 'View LLC Details'],
    ['GB · UNITED KINGDOM · LTD', 'UK LTD Formation <span style="color:#0f6b4f">£189</span>', 'Company formation support including ID verification, registered office address, AUTH Code & UTR.', ['ID verification', 'Company formation', 'Annual renewal assistance'], 'View LTD Details'],
    ['CA · CANADA · INC.', 'Canadian Inc.', 'Prepare the basic information needed for a Canadian Inc. enquiry.', ['Passport or National ID', 'Residential address in English', 'Business purpose'], 'View Canadian Inc. Details'],
  ];
  setHTML('#forms', fm.map((f, i) => col('col-md-6 col-lg-4',
    `<div class="card-bw tilt p-4 d-flex flex-column">
      <div class="img">${im('img/' + formIds[i] + '.jpg', f[0])}</div>
      <span class="pill align-self-start">${f[0]}</span>
      <h3 class="h4 mt-3">${f[1]}</h3>
      <p>${f[2]}</p>
      <ul class="ticks mb-3">${f[3].map((x) => `<li>${x}</li>`).join('')}</ul>
      <a href="#contact" class="btn-bw mt-auto justify-content-center" data-open="${formIds[i]}">${f[4]} ↗</a>
    </div>`)).join(''));

  /* ---------- Payment gateways ---------- */
  const pay = [
    ['Payoneer', 'Account assistance and onboarding preparation.', 'img/payoneer-display.svg', 'https://www.payoneer.com'],
    ['Wise', 'Account assistance and eligibility preparation.', 'img/wise-display.svg', 'https://wise.com'],
    ['PingPong', 'Payment account guidance and onboarding preparation.', 'img/pingpong-display.ico', 'https://www.pingpongx.com'],
    ['WorldFirst', 'Business payment account assistance.', 'img/worldfirst-display.svg', 'https://www.worldfirst.com'],
    ['LianLian', 'Payment account assistance and document preparation.', '', 'https://global.lianlianpay.com'],
    ['Stripe', 'Payment gateway preparation and setup assistance.', 'img/stripe-logo.svg', 'https://stripe.com'],
  ];
  setHTML('#pay', pay.map(([name, desc, img, url]) => {
    const slug = name.toLowerCase();
    const logoHtml = img ? im(img, name) : `<span class="fw-semibold">${name}</span>`;
    return col('col-md-6 col-lg-4',
      `<div class="card-bw tilt p-4">
        <div class="logo-tile">
          <a href="${url}" target="_blank" rel="noopener noreferrer" title="Open ${name} official website"
             class="d-inline-flex align-items-center gap-2 text-decoration-none w-100 h-100 justify-content-center">${logoHtml}</a>
        </div>
        <h3 class="h5">${name}</h3>
        <p>${desc}</p>
        <a href="#contact" class="btn-bw btn-ghost w-100 justify-content-center" data-open="pay-${slug}">View Details ↗</a>
      </div>`);
  }).join(''));

  /* ---------- Marketplaces ---------- */
  const mk = [
    ['Amazon', 'Seller account setup, product research, listings, approvals, PPC and account management.'],
    ['Noon', 'UAE, KSA and wider marketplace support including setup, catalog, approvals, stock and operations.'],
    ['Trendyol.com', 'Marketplace launch and operational support for sellers expanding regionally.'],
    ['Shopify', 'Store setup, product structure, optimization and growth-focused e-commerce support.'],
  ];
  setHTML('#mk', mk.map((m) => {
    const k = m[0].toLowerCase().replace('.com', '');
    return col('col-sm-6 col-lg-3',
      `<div class="card-bw tilt p-4 text-center">
        <div class="logo-tile">${im('img/' + k + '.png', m[0])}<span>${m[0]}</span></div>
        <p>${m[1]}</p>
        <a href="#contact" class="lnk" data-open="mk-${k}">Ask about ${m[0]} ↗</a>
      </div>`);
  }).join(''));

  /* ---------- Portfolio ---------- */
  const pf = [
    { title: 'Amazon Sales Portfolio 01', badge: 'AMAZON SALES', img: 'img/amazon-sales-aed-1.webp' },
    { title: 'Amazon Sales Portfolio 02', badge: 'AMAZON SALES', img: 'img/amazon-sales-aed-2.webp' },
    { title: 'Amazon Sales Portfolio 03', badge: 'AMAZON SALES', img: 'img/amazon-sales-sar.webp' },
    { title: 'Petzoo — Store Snapshot', badge: 'NOON', img: 'img/noon-store-petzoo.webp' },
    { title: 'Sabora Glow — Store Snapshot', badge: 'NOON', img: 'img/noon-store-sabora-glow.webp' },
    { title: 'ARC SHINE — Store Snapshot', badge: 'NOON', img: 'img/noon-store-arc-shine.webp' },
    { title: 'SouqArabia — Seller Dashboard', badge: 'NOON', img: 'img/noon-store-souqarabia-dashboard.webp' },
    { title: 'Business Seller Dashboard', badge: 'NOON', img: 'img/noon-business-seller-dashboard.webp' },
    { title: 'Overview Analytics', badge: 'NOON', img: 'img/noon-overview-analytics.webp' },
    { title: 'Partners Catalog', badge: 'NOON', img: 'img/noon-partners-catalog.webp' },
    { title: 'Vantage Sales Performance', badge: 'NOON', img: 'img/noon-vantage-sales-performance.webp' },
  ];
  setHTML('#pf', pf.map((p, i) => col('col-md-6 col-lg-4',
    `<div class="card-bw tilt p-4" role="button" tabindex="0" data-zoom="${i}">
      <div class="img">${im(p.img, p.title)}</div>
      <span class="eyebrow">${p.badge}</span>
      <h3 class="h6 mt-2">${p.title}</h3>
      <p>Original screenshot supplied by the business. Click to zoom.</p>
    </div>`)).join(''));

  function zoom(index) {
    const item = pf[index];
    if (!item) return;
    setHTML('#zb',
      `<h3 class="text-white mb-3">${item.title}</h3>
       <img class="img-fluid rounded" src="${item.img}" alt="${item.title}"
            onerror="this.outerHTML='<p class=text-white-50>Add ${item.img}</p>'">`);
    const zm = $('#zm');
    if (zm && window.bootstrap) window.bootstrap.Modal.getOrCreateInstance(zm).show();
  }
  const pfEl = $('#pf');
  if (pfEl) {
    pfEl.addEventListener('click', (e) => { const c = e.target.closest('[data-zoom]'); if (c) zoom(Number(c.dataset.zoom)); });
    pfEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const c = e.target.closest('[data-zoom]'); if (!c) return;
      e.preventDefault(); zoom(Number(c.dataset.zoom));
    });
  }

  { const p = $('#pf'); if (p) p.innerHTML += p.innerHTML; } /* duplicate for seamless marquee */
  /* ---------- Ratings ---------- */
  const rt = [['Petzoo', 38, 2.9], ['Sabora Glow', 33, 3.4], ['ARC SHINE', 0, 4.9], ['SouqArabia', 79, 4.4]];
  setHTML('#rt', rt.map((r) =>
    `<div class="row align-items-center mb-3">
      <div class="col-4"><b>${r[0]}</b><br><small class="text-white-50">${r[1] ? r[1] + ' reviews' : 'Business-provided'}</small></div>
      <div class="col-6"><div class="bar"><i style="--w:${r[2] * 20}%"></i></div></div>
      <div class="col-2 text-end fw-bold">${r[2]}/5</div>
    </div>`).join(''));

  /* ---------- FAQ ---------- */
  const fq = [
    ['What is included in your LLC Formation package?', 'Formation and state filing support, EIN support, BOI filing and customer support.'],
    ['Which documents are required for an LLC?', 'Passport or National ID, residential address and business purpose.'],
    ['How long does LLC formation and EIN take?', 'Timelines vary by state; we confirm the estimate before you proceed.'],
    ['Do you help with UK LTD and Canadian Inc. too?', 'Yes. Open the details buttons or contact us.'],
    ['Which payment gateway providers can I ask about?', 'Payoneer, Wise, PingPong, WorldFirst, LianLian and Stripe.'],
    ['Do portfolio ratings guarantee future results?', 'No. Dashboard figures may change and do not guarantee future sales or account health.'],
    ['How do I contact you about a specific service?', 'Use the contact form, email, call or WhatsApp.'],
  ];
  setHTML('#fq', fq.map((f, i) =>
    `<div class="accordion-item">
      <h2 class="accordion-header m-0"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q${i}">${i + 1}. ${f[0]}</button></h2>
      <div id="q${i}" class="accordion-collapse collapse" data-bs-parent="#fq"><div class="accordion-body">${f[1]}</div></div>
    </div>`).join(''));

  /* ---------- Steps ---------- */
  const sp = [
    ['Tell Us Your Goal', 'Share your business model, target market and what you want to build.'],
    ['Build the Roadmap', 'We identify the right setup, marketplace and support requirements.'],
    ['Get It Done', 'Our team works through the selected formation, e-commerce or compliance services.'],
    ['Keep Moving', 'Continue with ongoing marketplace management and business support as you scale.'],
  ];
  setHTML('#steps', sp.map((s, i) => col('col-sm-6 col-lg-3',
    `<div class="card-bw tilt p-4"><div class="num">0${i + 1}</div><h3 class="h5">${s[0]}</h3><p>${s[1]}</p></div>`)).join(''));

  /* ---------- Detail registry ---------- */
  const D = {};
  const add = (id, g, t, o = {}) => { D[id] = { id, g, t, ...o }; };
  const NOTE = 'Final pricing, scope and requirements are confirmed by our team before you proceed.';

  svc.forEach((s, i) => add('service-' + (i + 1), 'Services', s[1], { desc: s[2], img: 'img/s' + (i + 1) + '.jpg', list: ['Scope and requirements explained before you proceed', 'Support by WhatsApp, call or email'] }));
  st.forEach((s) => add('state-' + s[0].toLowerCase().replace(/ /g, '-'), 'USA LLC Formation', s[0] + ' LLC Formation', {
    price: s[1], img: `img/${s[0]}.avif`,
    desc: 'USA LLC formation option in ' + s[0] + '. Final pricing and requirements can vary based on the selected service scope.',
    list: ['Formation and state filing support', 'EIN support', 'BOI filing listed as a free service', 'Documents and delivery estimates shared before you proceed'],
  }));

  const PK = [
    ['pkg-1', 'LIMITED TIME', 'US/SA Montana LLC + KSA VAT', ['USA business formation package', 'KSA VAT support'], '$449',
      ['Registered address for 1 year', 'Mail forwarding service', 'Registered agent fee for 1 year', 'LLC formation with state fee', 'Articles of Organization', 'EIN + BOI filing', 'Business tax updates', 'Complete portal access', 'Lifetime customer support', 'Service charges included']],
    ['pkg-2', 'BUSINESS SETUP', 'UAE Business Setup', ['Complete UAE setup support'], '$399',
      ['UAE business setup assistance', 'Trade license process support', 'Business documentation guidance', 'Company formation assistance', 'VAT support', 'E-commerce business guidance', 'Marketplace setup support', 'Professional customer support']],
  ];
  PK.forEach((p) => add(p[0], 'Packages', p[2], { price: p[4], desc: p[3].join(' • '), list: p[5] }));
  add('setup-existing', 'Packages', 'Setup services for existing LLC / LTD', {
    price: 'from $249',
    desc: 'Already have an LLC or LTD? Selected setup services are available from $249. Final scope depends on the services required.',
    list: ['Marketplace and e-commerce setup guidance', 'Business documentation support', 'Compliance and tax guidance'],
  });
  fm.forEach((f, i) => add(formIds[i], 'Company Formation', f[1].replace(/<[^>]+>/g, '').replace(/ £189/, ''), {
    price: i === 1 ? '£189' : '', img: 'img/' + formIds[i] + '.jpg', desc: f[2], list: f[3],
  }));
  ['uae:UAE', 'ksa:KSA'].forEach((x) => {
    const [k, n] = x.split(':');
    add('vat-' + k, 'VAT Certificate', n + ' VAT Certificate', {
      desc: 'VAT creation support for businesses seeking assistance with the ' + (k === 'uae' ? 'UAE' : 'Saudi Arabia') + ' process and documents.',
      list: ['Eligibility and requirement check', 'Document preparation guidance', 'Process support with the relevant authority'],
      note: 'No VAT price is shown. Eligibility, authority requirements and scope are confirmed for the relevant business.',
    });
  });
  pay.forEach((p) => {
    const slug = p[0].toLowerCase();
    add('pay-' + slug, 'Payment Gateways', p[0] + ' account assistance', {
      desc: p[1], img: p[2] || `img/${slug}.png`, logo: 1,
      list: ['Passport copy and proof of address', 'Phone number for OTP (never share the OTP publicly)', 'Company documents and website / store link if available', 'Virtual identity verification may be required'],
      note: 'Available service scope depends on account eligibility and provider requirements.',
    });
  });
  mk.forEach((m) => {
    const k = m[0].toLowerCase().replace('.com', '');
    add('mk-' + k, 'Marketplaces', m[0] + ' marketplace support', {
      desc: m[1], img: 'img/' + k + '.png', logo: 1,
      list: ['Seller account setup', 'Product listings and optimization', 'Approvals and account management', 'Operational support'],
    });
  });

  /* ---------- Packages rendering ---------- */
  setHTML('#pk', PK.map((p, i) => col('col-lg-6',
    `<div class="card-bw tilt p-4 h-100 ${i ? '' : 'gold'}">
      <div class="img tall">${im('img/' + p[0] + '.jpg', p[2])}</div>
      <span class="pill">${p[1]}</span>
      <h3 class="mt-3">${p[2]}</h3>
      ${p[3].map((x) => `<p class="mb-1">${x}</p>`).join('')}
      <div class="price">${p[4]} <small>Package price</small></div>
      <ul class="ticks two mb-3">${p[5].map((x) => `<li>${x}</li>`).join('')}</ul>
      <a href="#contact" class="btn-bw w-100 justify-content-between" data-open="${p[0]}">Get Package Details <span>↗</span></a>
    </div>`)).join(''));

  /* ---------- Modal ---------- */
  function openItem(id) {
    const d = D[id];
    if (!d) return;
    const dmi = $('#dmi');
    if (dmi) { dmi.className = 'dm-img' + (d.logo ? ' logo' : ''); dmi.innerHTML = im(d.img || `img/${id}.jpg`, d.t); }
    setHTML('#dmb',
      `<span class="pill">${d.g.toUpperCase()}</span>
       <h3 class="h2 mt-3">${d.t}</h3>
       ${d.price ? `<div class="price">${d.price}</div>` : ''}
       <p class="sub">${d.desc}</p>
       <ul class="ticks two my-3">${(d.list || []).map((x) => `<li>${x}</li>`).join('')}</ul>
       <div class="note small mb-4">${d.note || NOTE}</div>
       <div class="d-flex flex-wrap gap-2">
         <button type="button" class="btn-bw" data-contact="${id}">Contact us about this ↗</button>
         <a class="btn-bw btn-wa" target="_blank" rel="noopener" href="https://wa.me/923002456082?text=${encodeURIComponent('Hello, I would like details about: ' + d.t)}">💬 WhatsApp</a>
       </div>`);
    const dm = $('#dm');
    if (dm && window.bootstrap) window.bootstrap.Modal.getOrCreateInstance(dm).show();
  }

  /* ---------- Subject selector ---------- */
  const sel = $('#cs');
  if (sel) {
    const groups = [...new Set(Object.values(D).map((d) => d.g))];
    sel.innerHTML = '<option value="General inquiry">General inquiry</option>' + groups.map((g) =>
      `<optgroup label="${g}">` + Object.values(D).filter((d) => d.g === g).map((d) =>
        `<option value="${d.t}" data-id="${d.id}">${d.t}${d.price ? ' — ' + d.price : ''}</option>`).join('') + '</optgroup>').join('');
  }
  function setSubject(id) {
    if (!sel || !D[id]) return;
    const o = [...sel.options].find((opt) => opt.dataset.id === id);
    if (!o) return;
    sel.value = o.value;
    const m = $('#cmsg');
    if (m && !m.value.trim()) m.value = 'Hello, I would like more details about ' + D[id].t + '.';
    sel.classList.remove('flash'); void sel.offsetWidth; sel.classList.add('flash');
  }

  /* ---------- Click handlers ---------- */
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); openItem(o.dataset.open); return; }
    const c = e.target.closest('[data-contact]');
    if (c) {
      const id = c.dataset.contact, dm = $('#dm');
      const modal = dm && window.bootstrap ? window.bootstrap.Modal.getInstance(dm) : null;
      if (modal) modal.hide();
      setTimeout(() => {
        const contact = $('#contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => setSubject(id), 500);
      }, 350);
    }
  });

  /* ---------- 3D tilt ---------- */
  document.querySelectorAll('.tilt').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(8px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  /* ---------- Progress bar + active nav link ---------- */
  const links = [...document.querySelectorAll('.nav-link')];
  const pg = $('#pg');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (pg) pg.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    const nb = $('#nb'); if (nb) nb.classList.toggle('sc', window.scrollY > 30);
    let cur = 'home';
    document.querySelectorAll('section[id]').forEach((s) => { if (window.scrollY >= s.offsetTop - 140) cur = s.id; });
    links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
  }, { passive: true });

  /* ---------- Scroll reveal (plays in, reverses out) ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting)), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Contact form ---------- */
  const cf = $('#cf');
  if (cf) {
    cf.addEventListener('submit', (e) => {
      e.preventDefault();
      cf.classList.add('was-validated');
      if (!cf.checkValidity()) return;
      const g = (id) => ($(id) ? $(id).value.trim() : '');
      const t = sel ? sel.value : 'General inquiry';
      const m = (e.submitter && e.submitter.dataset.mode) || 'email';
      const txt = `Hello ZarBazar Enterprise LLC,\n\nName: ${g('#cn')}\nEmail: ${g('#ce')}\nPhone: ${g('#cp') || '-'}\nTopic: ${t}\n\n${g('#cmsg')}`;
      const url = m === 'wa'
        ? `https://wa.me/923002456082?text=${encodeURIComponent(txt)}`
        : `mailto:zarbazarenterprisellc@gmail.com?subject=${encodeURIComponent('Inquiry: ' + t)}&body=${encodeURIComponent(txt)}`;
      const ok = $('#ok'), firstName = g('#cn').split(' ')[0] || 'there';
      if (ok) { ok.textContent = `✓ Thank you, ${firstName}! Opening ${m === 'wa' ? 'WhatsApp' : 'your email app'} so you can send your inquiry.`; ok.classList.add('show'); }
      if (m === 'wa') window.open(url, '_blank', 'noopener'); else location.href = url;
      setTimeout(() => { cf.reset(); cf.classList.remove('was-validated'); }, 1500);
    });
  }

  /* ---------- Copy buttons ---------- */
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
    const v = b.dataset.copy;
    const f = () => { const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); };
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).catch(f);
    b.textContent = 'Copied ✓';
    setTimeout(() => { b.textContent = 'Copy'; }, 1600);
  }));

  /* ---------- Formation carousel (arrows + drag) ---------- */
  const tr = $('#states');
  if (tr) {
    const by = (d) => tr.scrollBy({ left: d * 340, behavior: 'smooth' });
    const nx = $('#nx'), pv = $('#pv');
    if (nx) nx.addEventListener('click', () => by(1));
    if (pv) pv.addEventListener('click', () => by(-1));
    let dn = 0, sx = 0, sl = 0, mv = 0;
    tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; dn = 1; mv = 0; sx = e.clientX; sl = tr.scrollLeft; tr.classList.add('drag'); });
    window.addEventListener('pointermove', (e) => { if (!dn) return; const d = e.clientX - sx; mv = Math.max(mv, Math.abs(d)); tr.scrollLeft = sl - d; });
    window.addEventListener('pointerup', () => { dn = 0; tr.classList.remove('drag'); });
    tr.addEventListener('click', (e) => { if (mv > 6) { e.preventDefault(); e.stopPropagation(); mv = 0; } }, true);
  }

  /* ---------- Contact topic chips ---------- */
  document.querySelectorAll('[data-topic]').forEach((b) => b.addEventListener('click', () => {
    setSubject(b.dataset.topic);
    document.querySelectorAll('[data-topic]').forEach((x) => x.classList.toggle('on', x === b));
  }));
})();