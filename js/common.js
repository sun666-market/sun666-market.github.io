/* ============================================================
   小工具箱 · 公共脚本
   ============================================================ */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- 主题 ---------- */
  var THEME_KEY = 'tb-theme';

  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    var btn = $('#themeToggle');
    if (btn) {
      btn.textContent = t === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', t === 'dark' ? '切换到亮色模式' : '切换到暗色模式');
      btn.title = btn.getAttribute('aria-label');
    }
  }

  function currentTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved !== 'dark' && saved !== 'light') {
      saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    applyTheme(saved);

    var btn = $('#themeToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      });
    }
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    // 强制重排以重启动画
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }

  /* ---------- 复制 ---------- */
  function copyText(text, okMsg) {
    var done = function () { toast(okMsg || '已复制'); };
    var fail = function () { toast('复制失败，请手动选择'); };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      return;
    }
    fallback();

    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      ok ? done() : fail();
    }
  }

  /* ---------- 绑定带 data-copy 的按钮 ---------- */
  function bindCopyButtons(root) {
    $$('[data-copy]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sel = btn.getAttribute('data-copy');
        var target = sel ? $(sel) : btn.closest('.result-row').querySelector('.result-value');
        if (!target) return;
        var text = (target.value !== undefined && target.value !== null && target.tagName === 'INPUT') ? target.value : target.textContent;
        text = (text || '').trim();
        if (!text || text === '—') { toast('没有可复制的内容'); return; }
        copyText(text);
      });
    });
  }

  /* ---------- 年份 ---------- */
  function initYear() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- 启动 ---------- */
  function boot() {
    initTheme();
    initYear();
    bindCopyButtons(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // 暴露给各工具页使用
  window.TB = { $: $, $$: $$, toast: toast, copyText: copyText, bindCopyButtons: bindCopyButtons };
})();
