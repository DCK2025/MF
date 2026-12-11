/* ============================================================
   尖底福船 · 搜索组件交互（8 页共用）
   依赖：search.css / search-data.js
   优先请求后端 API，失败自动降级到本地索引
   ============================================================ */
(function () {
  'use strict';

  var API = 'http://localhost:3000';
  var INDEX = window.FUCHUAN_INDEX || [];
  var HOT = window.FUCHUAN_HOT || [];
  var KIND = window.FUCHUAN_KIND || {};
  var ACCENT = window.FUCHUAN_ACCENT || {};
  var apiAlive = true; // 后端健康标记，探测失败后不再反复请求

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // 高亮
  function mark(text, q) {
    var s = esc(text);
    if (!q) return s;
    var e = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try { return s.replace(new RegExp('(' + e + ')', 'ig'), '<mark style="background:rgba(91,186,255,.3);color:#fff;padding:0 2px;border-radius:2px">$1</mark>'); }
    catch (_) { return s; }
  }

  // 本地联想
  function localSuggest(q) {
    var ql = q.toLowerCase();
    var words = {};
    INDEX.forEach(function (it) {
      if (it.title.toLowerCase().indexOf(ql) >= 0 || it.summary.toLowerCase().indexOf(ql) >= 0) {
        words[it.title] = KIND[it.kind] || it.kind;
      }
    });
    HOT.forEach(function (h) {
      if (h.keyword.toLowerCase().indexOf(ql) >= 0) words[h.keyword] = '热门';
    });
    return Object.keys(words).slice(0, 8).map(function (w) {
      return { word: w, label: words[w] };
    });
  }

  // 本地搜索
  function localSearch(q, type) {
    var ql = q.toLowerCase();
    return INDEX.filter(function (it) {
      if (type && type !== 'all' && it.kind !== type) return false;
      return it.title.toLowerCase().indexOf(ql) >= 0 ||
             it.summary.toLowerCase().indexOf(ql) >= 0 ||
             it.meta.toLowerCase().indexOf(ql) >= 0;
    }).sort(function (a, b) { return b.weight - a.weight; });
  }

  function go(q) {
    q = (q || '').trim();
    if (!q) return;
    try { localStorage.setItem('fc_last_kw', q); } catch (e) {}
    window.location.href = 'search.html?q=' + encodeURIComponent(q);
  }

  function initBox(box) {
    var input = box.querySelector('.sbox-input');
    var clear = box.querySelector('.sbox-clear');
    var btn = box.querySelector('.sbox-btn');
    var panel = box.querySelector('.sbox-panel');
    if (!input || !panel) return;

    var timer = null;
    var activeIdx = -1;
    var items = []; // 当前面板可选项 [{type:'word'|'hot'|'item', value}]

    function close() { panel.classList.remove('show'); activeIdx = -1; }
    function open() { panel.classList.add('show'); }

    function renderHot() {
      items = [];
      var tags = HOT.slice(0, 8).map(function (h) {
        items.push({ type: 'word', value: h.keyword });
        var up = h.trend === 'up' ? '▲' : h.trend === 'down' ? '▼' : '—';
        var cls = h.trend === 'up' ? 'hot' : '';
        return '<span class="sp-tag ' + cls + '" data-w="' + esc(h.keyword) + '"><i>' + up + '</i>' + esc(h.keyword) + '</span>';
      }).join('');
      panel.innerHTML =
        '<div class="sp-head"><svg viewBox="0 0 24 24"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg><b>热门搜索</b></div>' +
        '<div class="sp-tags">' + tags + '</div>' +
        '<div class="sp-foot"><span>输入关键词实时搜索</span><span><kbd>Enter</kbd> 搜索 · <kbd>Esc</kbd> 关闭</span></div>';
      open();
    }

    function renderSuggest(list, q) {
      items = [];
      if (!list.length) {
        panel.innerHTML = '<div class="sp-empty">没有找到相关建议，按 Enter 直接搜索「' + esc(q) + '」</div>';
        open();
        return;
      }
      var html = '<div class="sp-head"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><b>搜索建议</b></div><div class="sp-section">';
      list.forEach(function (s, i) {
        items.push({ type: 'word', value: s.word || s.title });
        html += '<div class="sp-item" data-i="' + i + '">' +
          '<span class="sp-ico">' + esc(s.label || KIND[s.kind] || '搜') + '</span>' +
          '<span class="sp-txt"><b>' + mark(s.word || s.title, q) + '</b>' +
          '<small>' + esc(s.label || KIND[s.kind] || '点击搜索') + '</small></span></div>';
      });
      html += '</div><div class="sp-foot"><span>↑↓ 选择 · Enter 搜索</span><span>共 ' + list.length + ' 条建议</span></div>';
      panel.innerHTML = html;
      open();
    }

    function fetchSuggest(q) {
      if (!apiAlive) { renderSuggest(localSuggest(q), q); return; }
      fetch(API + '/api/search/suggest?q=' + encodeURIComponent(q), { signal: AbortSignal.timeout(1500) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.code === 0 && j.data && j.data.length) renderSuggest(j.data, q);
          else renderSuggest(localSuggest(q), q);
        })
        .catch(function () { apiAlive = false; renderSuggest(localSuggest(q), q); });
    }

    input.addEventListener('focus', function () {
      clear.classList.toggle('show', !!input.value);
      if (input.value.trim()) fetchSuggest(input.value.trim());
      else renderHot();
    });

    input.addEventListener('input', function () {
      var q = input.value.trim();
      clear.classList.toggle('show', !!input.value);
      clearTimeout(timer);
      if (!q) { renderHot(); return; }
      timer = setTimeout(function () { fetchSuggest(q); }, 220);
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        activeIdx = e.key === 'ArrowDown' ? (activeIdx + 1) % items.length : (activeIdx - 1 + items.length) % items.length;
        var nodes = panel.querySelectorAll('.sp-item');
        for (var i = 0; i < nodes.length; i++) nodes[i].classList.toggle('on', i === activeIdx);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeIdx >= 0 && items[activeIdx]) go(items[activeIdx].value);
        else go(input.value);
      } else if (e.key === 'Escape') {
        close(); input.blur();
      }
    });

    btn.addEventListener('click', function () { go(input.value || input.placeholder); });
    clear.addEventListener('click', function () {
      input.value = ''; clear.classList.remove('show'); input.focus(); renderHot();
    });

    // 面板点击（事件委托）
    panel.addEventListener('click', function (e) {
      var tag = e.target.closest('.sp-tag');
      if (tag) { go(tag.getAttribute('data-w')); return; }
      var it = e.target.closest('.sp-item');
      if (it) {
        var i = parseInt(it.getAttribute('data-i'), 10);
        if (items[i]) go(items[i].value);
      }
    });

    // 点击外部关闭
    document.addEventListener('click', function (e) {
      if (!box.contains(e.target)) close();
    });
  }

  function boot() {
    var boxes = document.querySelectorAll('.sbox');
    for (var i = 0; i < boxes.length; i++) initBox(boxes[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.FC = { go: go, localSearch: localSearch, localSuggest: localSuggest, esc: esc, mark: mark,
                KIND: KIND, ACCENT: ACCENT, API: API };
})();
