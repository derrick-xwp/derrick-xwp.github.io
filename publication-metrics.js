/* Venue-level metrics checked on 2026-12-07. See PUBLICATION-METRICS.md.
 * Metric years are distinct from a paper's publication year.
 */
(function () {
  'use strict';
  var ccf = 'https://lib.zjgsu.edu.cn/_upload/article/files/f5/b1/f4f7201343b88c0f10564f590ebe/854a3c68-36a6-4698-a359-5184d5e30a0c.pdf';
  var ieee = 'https://open.ieee.org/wp-content/uploads/IEEE-Title-List-September-2026-CAPES.pdf';
  var casComputing = 'https://www.minicod.com/zh/journal-lists/cas/computer-science';
  function label(zh, en, source) { return {zh:zh, en:en, source:source}; }
  function rank(grade) { return label('CCF ' + grade, 'CCF ' + grade, ccf); }
  function journal(index, zone, impact, impactSource, casSource, quartileSource) {
    return [
      label(index, index, impactSource),
      typeof zone === 'object' ? zone : label('中科院 ' + zone + ' 区（2025）', 'CAS Zone ' + zone + ' (2025)', casSource),
      label('JCR Q1（2025）', 'JCR Q1 (2025)', quartileSource || impactSource),
      label('IF ' + impact + '（2025）', 'IF ' + impact + ' (2025)', impactSource)
    ];
  }
  window.PAPERS.journal.forEach(function (paper) {
    var venue = paper.venue;
    if (venue.startsWith('IEEE Transactions on Neural Networks and Learning Systems')) {
      paper.metrics = [rank('B')].concat(journal('SCIE', 1, '9.7', ieee, casComputing));
    } else if (venue.startsWith('ACM Computing Surveys')) {
      paper.metrics = journal('SCIE', 1, '30.4',
        'https://bioguider.cn/journal.php?issn=0360-0300', casComputing);
    } else if (venue.startsWith('Machine Intelligence Research')) {
      var xinrui = label('新锐分区1区（2026）', 'Xinrui Zone 1 (2026)', 'https://www.ablesci.com/journal/detail?id=5deLLD');
      paper.metrics = journal('ESCI', xinrui, '10.0',
        'https://link.springer.com/journal/11633',
        null,
        'https://journalcompass.com/journals/machine-intelligence-research-2731538x.html');
    } else if (venue.startsWith('IEEE Transactions on Image Processing')) {
      paper.metrics = [rank('A')].concat(journal('SCIE', 1, '15.3', ieee, casComputing));
    } else if (venue === 'Neurocomputing') {
      var source = 'https://www.sci365.cn/journals/neurocomputing-09252312/';
      paper.metrics = journal('SCIE', 2, '6.7', source, source);
      paper.metrics.splice(2, 0, label('新锐 2 区 Top（2026）', 'Xinrui Zone 2 Top (2026)', 'https://www.ais.cn/journal/database/6133'));
    } else if (venue.startsWith('Computers in Human Behavior')) {
      paper.metrics = journal('SSCI', 1, '12.2',
        'https://akaturk.com/journals/19419?lang=en',
        'https://www.ais.cn/journal/database/10958',
        'https://akaturk.com/journals/19419?lang=en');
    } else if (venue.startsWith('SCIENTIA SINICA Informationis')) {
      paper.metrics = [
        label('CCF 中文 T1（2025）', 'CCF Chinese T1 (2025)', 'https://www.ccf.org.cn/Chapters/TC/Call_for_Papers/2026-03-26/866398.shtml'),
        label('JCR 分区 / IF：不适用', 'JCR quartile / IF: N/A', 'https://www.ablesci.com/journal/detail?id=5QNKBD')
      ];
    } else if (venue.startsWith('IEEE Transactions on Information Forensics and Security')) {
      paper.metrics = [rank('A')].concat(journal('SCIE', 1, '8.7', ieee,
        'https://journalcompass.com/journals/ieee-transactions-on-information-forensics-and-security-15566013.html'));
    }
  });
  window.PAPERS.conference.forEach(function (paper) {
    var venue = paper.venue;
    if (/^Findings of |Workshop/i.test(venue) || venue === 'IEEE SSE') {
      paper.metrics = [];
    } else if (/^(ACL|ACM MM)(,|$)/.test(venue)) {
      paper.metrics = [rank('A')];
    } else if (/^(EMNLP|ECCV|ICASSP|ICME)(,|$)/.test(venue)) {
      paper.metrics = [rank('B')];
    } else {
      paper.metrics = [label('CCF 目录未列', 'Not listed by CCF', ccf)];
    }
  });
})();
