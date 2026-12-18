// Author-supplied conference entries, kept at the end of the shared list.
(function () {
  'use strict';
  function add(id, title, authors) {
    var url = 'https://openreview.net/forum?id=' + id;
    window.PAPERS.conference.push({
      title: title, authors: authors, venue: 'ICLR', year: 2027,
      publication: {url: url, venue: 'ICLR', year: 2027, status: 'accepted'},
      cite: authors + '. <a href="' + url + '" target="_blank" rel="noopener">' +
        title + '</a>. ICLR 2027 · Accept.'
    });
  }
  add('7F6l2JI9Fn', 'Decodable but Unresolved: Chain-of-Thought Conflicts in Reasoning Models',
      'Zhe Yu, Wenpeng Xing, Ruiqi Zhang, Shuguang Xiong, Chaochao Chen, Xu Zheng, Meng Han');
  add('355c9fSzPy', 'PLAIT: From Hallucination Scores to Parent-Preserving Audit Plans',
      'Zhe Yu, Yunzhao Wei, Wenpeng Xing, Wenjie Luo, Zaobo He, Quan Chen, Meng Han');
})();
