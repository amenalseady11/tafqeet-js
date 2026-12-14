/* Demo page for tafqeet-js. */
(function () {
  'use strict';
  const { tafqeet, tafqeetEn, CURRENCIES, currencies } = window.Tafqeet;
  const UI_KEY = 'tafqeet:ui';
  const T = {
    ar: {
      appName: 'تفقيط المبالغ', heroTitle: 'اكتب المبلغ بالحروف', heroSub: 'للفواتير والشيكات والسندات، بالعربي والإنجليزي.',
      amount: 'المبلغ', currency: 'العملة', optPrefix: 'إضافة «فقط ... لا غير»', optAdj: 'إضافة الجنسية (ريال سعودي)',
      optMia: 'كتابة «مئة» بدل «مائة»', arabic: 'بالعربي', english: 'بالإنجليزي', formatted: 'بالأرقام',
      copy: 'نسخ', copied: 'تم النسخ ✓', share: 'نسخ رابط هذا المبلغ', devTitle: 'للمطورين: استخدمها في مشروعك',
      bad: 'اكتب مبلغاً صحيحاً بالأرقام، مثل 1250.75', big: 'المبلغ كبير جداً.',
      note: 'تتبع الأداة قواعد التمييز المعتادة في الفواتير والشيكات: 3 إلى 10 جمع، و11 إلى 99 مفرد منصوب، والمائة والألف مفرد مجرور.',
      footer: 'أداة مجانية ومفتوحة المصدر'
    },
    en: {
      appName: 'Tafqeet', heroTitle: 'Write any amount in words', heroSub: 'For invoices, cheques and receipts, in Arabic and English.',
      amount: 'Amount', currency: 'Currency', optPrefix: 'Add “only” (فقط ... لا غير)', optAdj: 'Add nationality (Saudi Riyal)',
      optMia: 'Spell 100 as «مئة»', arabic: 'Arabic', english: 'English', formatted: 'In figures',
      copy: 'Copy', copied: 'Copied ✓', share: 'Copy link to this amount', devTitle: 'For developers: use it in your project',
      bad: 'Enter a valid amount in figures, for example 1250.75', big: 'The amount is too large.',
      note: 'Arabic counted-noun rules follow common invoice and cheque usage: 3 to 10 take the plural, 11 to 99 the accusative singular, hundreds and thousands the genitive singular.',
      footer: 'Free and open source'
    }
  };
  const CUR_NAMES = {
    SAR: ['ريال سعودي', 'Saudi Riyal'], USD: ['دولار أمريكي', 'US Dollar'], EUR: ['يورو', 'Euro'], AED: ['درهم إماراتي', 'UAE Dirham'],
    QAR: ['ريال قطري', 'Qatari Riyal'], KWD: ['دينار كويتي', 'Kuwaiti Dinar'], BHD: ['دينار بحريني', 'Bahraini Dinar'],
    OMR: ['ريال عماني', 'Omani Rial'], EGP: ['جنيه مصري', 'Egyptian Pound'], YER: ['ريال يمني', 'Yemeni Rial'], JOD: ['دينار أردني', 'Jordanian Dinar']
  };

  let lang = localStorage.getItem(UI_KEY) || ((navigator.language || 'ar').slice(0, 2) === 'en' ? 'en' : 'ar');
  if (!T[lang]) lang = 'ar';
  const t = k => T[lang][k];
  const $ = s => document.querySelector(s);
  const el = { amount: $('#amount'), currency: $('#currency'), prefix: $('#optPrefix'), adj: $('#optAdj'), mia: $('#optMia') };

  function fillCurrencies() {
    const v = el.currency.value || 'SAR';
    el.currency.innerHTML = currencies.map(c => `<option value="${c}">${CUR_NAMES[c][lang === 'ar' ? 0 : 1]} (${c})</option>`).join('');
    el.currency.value = v;
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    $('#uiLangBtn').textContent = lang === 'ar' ? 'English' : 'العربية';
    fillCurrencies();
  }

  function render() {
    const raw = el.amount.value;
    const cur = el.currency.value;
    const err = $('#err');
    try {
      const opts = { currency: cur, showAdjective: el.adj.checked, hundred: el.mia.checked ? 'مئة' : 'مائة' };
      if (!el.prefix.checked) { opts.prefix = ''; opts.suffix = ''; }
      $('#outAr').textContent = tafqeet(raw, opts);
      $('#outEn').textContent = tafqeetEn(raw, { currency: cur, suffix: el.prefix.checked ? 'only' : '' });
      const d = CURRENCIES[cur].decimals;
      const n = Number(String(raw).replace(/[٠-٩]/g, x => x.charCodeAt(0) - 0x660).replace(/[,،\s]/g, '').replace('٫', '.'));
      $('#outNum').textContent = n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) + ' ' + cur;
      $('#out').hidden = false; err.hidden = true;
      history.replaceState(null, '', '#a=' + encodeURIComponent(raw.trim()) + '&c=' + cur);
    } catch (e) {
      $('#out').hidden = true; err.hidden = false;
      err.textContent = e instanceof RangeError ? t('big') : t('bad');
    }
  }

  function toast(msg) {
    const n = $('#toast'); n.textContent = msg; n.classList.add('show');
    clearTimeout(toast.tm); toast.tm = setTimeout(() => n.classList.remove('show'), 1500);
  }
  function copy(text) {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast(t('copied')), () => {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(t('copied')); } finally { ta.remove(); }
    });
  }

  // Read #a=...&c=... from a shared link.
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.get('a')) el.amount.value = params.get('a');
  applyLang();
  if (params.get('c') && CURRENCIES[params.get('c')]) el.currency.value = params.get('c');

  ['input', 'change'].forEach(ev => document.addEventListener(ev, e => { if (e.target.closest('input,select') && e.target.id !== 'uiLangBtn') render(); }));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (b) copy($('#' + b.dataset.copy).textContent);
  });
  $('#shareBtn').addEventListener('click', () => copy(location.href));
  $('#uiLangBtn').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem(UI_KEY, lang); applyLang(); render(); });
  render();
})();
