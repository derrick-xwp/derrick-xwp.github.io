(function () {
  'use strict';
  var resultLabels = {zh:'找到 # 篇', zhtw:'找到 # 篇', en:'Results (#)', ja:'検索結果 # 件', ko:'검색 결과 #편', th:'ผลการค้นหา # รายการ'};
  var showAll = {zh:'显示全部', zhtw:'顯示全部', en:'Show all', ja:'すべて表示', ko:'전체 보기', th:'แสดงทั้งหมด'};
  function filter() {
    var field = document.getElementById('paper-search');
    var lang = document.documentElement.dataset.lang;
    var query = field.value.trim().toLocaleLowerCase();
    var cards = document.querySelectorAll('.paper-card');
    var count = 0;
    cards.forEach(function (card) {
      card.hidden = !(card.textContent + ' ' + card.dataset.venue).toLocaleLowerCase().includes(query);
      if (!card.hidden) count++;
    });
    document.querySelectorAll('.paper-panel').forEach(function (panel) {
      var matches = panel.querySelectorAll('.paper-card:not([hidden])').length;
      panel.hidden = !matches;
      var title = panel.querySelector('.paper-panel-title');
      var label = title.textContent.replace(/ [(][0-9]+[)]$/, '');
      title.textContent = label + ' (' + matches + ')';
    });
    document.getElementById('paper-count').textContent = query ? (resultLabels[lang] || resultLabels.en).replace('#', count) : '';
    var reset = document.getElementById('paper-reset');
    reset.hidden = !query;
    reset.textContent = showAll[lang] || showAll.en;
  }
  document.addEventListener('DOMContentLoaded', function () {
    var field = document.getElementById('paper-search');
    field.addEventListener('input', filter);
    document.getElementById('paper-reset').addEventListener('click', function () {
      field.value = '';
      filter();
      field.focus({preventScroll:true});
    });
    // A news headline opens its own papers. The publications menu restores the full list.
    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[href="#publications"]');
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      field.value = link.dataset.query || '';
      filter();
    });
    var observer = new MutationObserver(filter);
    document.querySelectorAll('.papers-grid').forEach(function (grid) {
      observer.observe(grid, {childList:true});
    });
    filter();
  });
})();
