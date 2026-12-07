(function () {
  'use strict';
  function filter() {
    var field = document.getElementById('paper-search');
    var query = field.value.trim().toLocaleLowerCase();
    var cards = document.querySelectorAll('.paper-card');
    var count = 0;
    cards.forEach(function (card) {
      card.hidden = !card.textContent.toLocaleLowerCase().includes(query);
      if (!card.hidden) count++;
    });
    document.querySelectorAll('.paper-panel').forEach(function (panel) {
      panel.hidden = !panel.querySelector('.paper-card:not([hidden])');
    });
    document.getElementById('paper-count').textContent = count + ' / ' + cards.length;
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('paper-search').addEventListener('input', filter);
    new MutationObserver(filter).observe(document.querySelector('.papers-layout'), {childList:true, subtree:true});
    filter();
  });
})();
