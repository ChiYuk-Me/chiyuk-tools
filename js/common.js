// js/common.js - ChiYuk Tools 公共核心模块 (带概览首页完整版)

const commonI18n = {
  zh: {
    brandName: "ChiYuk Tools",
    siteSubtitle: "金融 · 经济 · 投资工具箱",
    navHome: "🧰 全部工具",
    navDca: "📈 DCA 定投",
    navMortgage: "🏠 马德里房贷",
    navFire: "🔥 FIRE 自由",
    navTax: "💶 西班牙 IRPF",
    navBacktest: "📊 标普500回测",
    navKelly: "⚖️ 仓位与凯利",
    locationTag: "📍 西班牙 · 马德里 (Madrid, Spain)",
    privacyTag: "100% 纯静态架构 · 本地隐私运算"
  },
  es: {
    brandName: "ChiYuk Tools",
    siteSubtitle: "Finanzas · Economía · Inversión",
    navHome: "🧰 Inicio",
    navDca: "📈 Simulador DCA",
    navMortgage: "🏠 Hipoteca Madrid",
    navFire: "🔥 Calc. FIRE",
    navTax: "💶 IRPF Ahorro",
    navBacktest: "📊 Backtest S&P 500",
    navKelly: "⚖️ Riesgo y Kelly",
    locationTag: "📍 Basado en Madrid, España",
    privacyTag: "Arquitectura estática · Privacidad 100% local"
  },
  en: {
    brandName: "ChiYuk Tools",
    siteSubtitle: "Finance · Economics · Investing",
    navHome: "🧰 All Tools",
    navDca: "📈 DCA Simulator",
    navMortgage: "🏠 Madrid Mortgage",
    navFire: "🔥 FIRE Calc",
    navTax: "💶 Spain IRPF",
    navBacktest: "📊 S&P 500 Backtest",
    navKelly: "⚖️ Position & Kelly",
    locationTag: "📍 Based in Madrid, Spain",
    privacyTag: "100% Static Architecture · Local Privacy"
  }
};

window.ChiYuk = {
  lang: 'zh',
  currency: 'EUR',
  activeNav: 'home',
  pageI18n: {},
  onRender: null
};

function ensureFavicon() {
  if (!document.querySelector('link[rel="icon"]')) {
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.href = 'favicon.svg';
    document.head.appendChild(link);
  }
}

function renderLayoutShell() {
  ensureFavicon();
  const headerEl = document.getElementById('app-header');
  const navEl = document.getElementById('app-nav');
  const footerEl = document.getElementById('app-footer');

  if (headerEl) {
    headerEl.innerHTML = `
      <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="index.html" class="flex items-center gap-3 group">
            <div class="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-base tracking-tight group-hover:bg-slate-800 transition">CY</div>
            <div>
              <span class="font-bold text-lg tracking-tight text-slate-900" data-i18n="brandName">ChiYuk Tools</span>
              <span class="hidden sm:inline-block text-xs text-slate-500 ml-2" data-i18n="siteSubtitle">金融 · 经济 · 投资工具箱</span>
            </div>
          </a>

          <div class="flex items-center gap-2 sm:gap-3">
            <select id="currencySelect" class="text-xs sm:text-sm border border-slate-300 rounded-md px-2 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900">
              <option value="EUR">€ EUR</option>
              <option value="USD">$ USD</option>
              <option value="CNY">¥ CNY</option>
            </select>

            <div class="inline-flex rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs sm:text-sm">
              <button onclick="setLanguage('zh')" id="btn-zh" class="px-2.5 py-1 rounded transition">中文</button>
              <button onclick="setLanguage('es')" id="btn-es" class="px-2.5 py-1 rounded transition">ES</button>
              <button onclick="setLanguage('en')" id="btn-en" class="px-2.5 py-1 rounded transition">EN</button>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  if (navEl) {
    const activeCls = "px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-slate-900 text-white shadow-sm";
    const normalCls = "px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:border-slate-400 hover:text-slate-900 transition";

    navEl.innerHTML = `
      <section class="mb-8">
        <div class="flex flex-wrap gap-2">
          <a href="index.html" class="${window.ChiYuk.activeNav === 'home' ? activeCls : normalCls}" data-i18n="navHome">🧰 全部工具</a>
          <a href="dca.html" class="${window.ChiYuk.activeNav === 'dca' ? activeCls : normalCls}" data-i18n="navDca">📈 DCA 定投</a>
          <a href="hipoteca.html" class="${window.ChiYuk.activeNav === 'mortgage' ? activeCls : normalCls}" data-i18n="navMortgage">🏠 马德里房贷</a>
          <a href="fire.html" class="${window.ChiYuk.activeNav === 'fire' ? activeCls : normalCls}" data-i18n="navFire">🔥 FIRE 自由</a>
          <a href="irpf.html" class="${window.ChiYuk.activeNav === 'tax' ? activeCls : normalCls}" data-i18n="navTax">💶 西班牙 IRPF</a>
          <a href="backtest.html" class="${window.ChiYuk.activeNav === 'backtest' ? activeCls : normalCls}" data-i18n="navBacktest">📊 标普500回测</a>
          <a href="kelly.html" class="${window.ChiYuk.activeNav === 'kelly' ? activeCls : normalCls}" data-i18n="navKelly">⚖️ 仓位与凯利</a>
        </div>
      </section>
    `;
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="bg-white border-t border-slate-200 mt-12">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <div>
            <span>© 2026 <strong class="text-slate-800">Hao Li</strong> · ChiYuk Tools</span>
            <span class="mx-2">·</span>
            <span data-i18n="locationTag">📍 西班牙 · 马德里 (Madrid, Spain)</span>
          </div>
          <div class="text-xs text-slate-400" data-i18n="privacyTag">
            100% 纯静态架构 · 本地隐私运算
          </div>
        </div>
      </footer>
    `;
  }
}

window.formatMoney = function(val, decimals = 0) {
  const locales = { EUR: 'es-ES', USD: 'en-US', CNY: 'zh-CN' };
  return new Intl.NumberFormat(locales[window.ChiYuk.currency], {
    style: 'currency',
    currency: window.ChiYuk.currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(val);
};

window.t = function(key) {
  const lang = window.ChiYuk.lang;
  return (window.ChiYuk.pageI18n[lang] && window.ChiYuk.pageI18n[lang][key])
    || (commonI18n[lang] && commonI18n[lang][key])
    || key;
};

window.setLanguage = function(lang) {
  if (!commonI18n[lang]) return;
  window.ChiYuk.lang = lang;
  localStorage.setItem('chiyuk_lang', lang);
  document.documentElement.lang = lang;

  ['zh', 'es', 'en'].forEach(l => {
    const btn = document.getElementById(`btn-${l}`);
    if (!btn) return;
    if (l === lang) {
      btn.classList.add('tab-active', 'font-semibold');
    } else {
      btn.classList.remove('tab-active', 'font-semibold');
    }
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translated = window.t(key);
    if (translated !== key) {
      el.textContent = translated;
    }
  });

  if (typeof window.ChiYuk.onRender === 'function') {
    window.ChiYuk.onRender();
  }
};

window.initChiYukPage = function({ activeNav, pageI18n, onRender, initFromParams }) {
  window.ChiYuk.activeNav = activeNav;
  window.ChiYuk.pageI18n = pageI18n || {};
  window.ChiYuk.onRender = onRender;

  renderLayoutShell();

  const params = new URLSearchParams(window.location.search);
  const savedCur = params.get('cur') || localStorage.getItem('chiyuk_cur') || 'EUR';
  window.ChiYuk.currency = ['EUR', 'USD', 'CNY'].includes(savedCur) ? savedCur : 'EUR';

  const curSelect = document.getElementById('currencySelect');
  if (curSelect) {
    curSelect.value = window.ChiYuk.currency;
    curSelect.addEventListener('change', (e) => {
      window.ChiYuk.currency = e.target.value;
      localStorage.setItem('chiyuk_cur', window.ChiYuk.currency);
      if (typeof window.ChiYuk.onRender === 'function') {
        window.ChiYuk.onRender();
      }
    });
  }

  if (typeof initFromParams === 'function') {
    initFromParams(params);
  }

  const savedLang = params.get('lang') || localStorage.getItem('chiyuk_lang') || 'zh';
  window.setLanguage(savedLang);
};