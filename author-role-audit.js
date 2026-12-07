/* Roles transcribed from explicit paper footnotes or institutional author records.
 * Symbols are normalized to * = equal contribution, dagger = correspondence.
 * A missing role in an accessible source is not evidence that nobody held it.
 */
(function () {
  'use strict';
  var acl = 'https://aclanthology.org/';
  var arxiv = 'https://arxiv.org/pdf/';
  var hkbu = 'https://scholars.hkbu.edu.hk/en/publications/';
  var rules = [
    ['Robust Local Light Field', ['J. Chen'], [], 'https://link.springer.com/article/10.1007/s11633-022-1381-9', 'Publisher explicitly names Jie Chen as corresponding author.'],
    ['Dynamic Communication', ['W. Xu'], [], hkbu+'dynamic-communication-and-perception-of-cyber-risk-evidence-from-/', 'Institutional record explicitly identifies Wei Xu.'],
    ['Silencing the Guardrails', ['M. Han'], [], acl+'2026.findings-acl.211.pdf', 'Page 1: star means corresponding author, attached to Meng Han.'],
    ['MCP-Guard:', ['M. Han'], ['W. Xing','Z. Qi'], acl+'2026.findings-acl.240.pdf', 'Page 1: equal contribution and correspondence footnotes.'],
    ['SproutBench:', ['M. Han'], null, null, 'Local Selected_SproutBench.pdf, page 1: Meng Han is corresponding author. Its author list also contains Jingyi Yu, absent from the CV; no other authors silently added.'],
    ['IRCasTRF:', ['J. Chen'], [], hkbu+'ircastrf-inverse-rendering-by-optimizing-cascaded-tensorial-radia/', 'Institutional record explicitly identifies Jie Chen.'],
    ['MVSPlenOctree:', ['J. Chen'], [], hkbu+'mvsplenoctree-fast-and-generic-reconstruction-of-radiance-fields-/', 'Institutional record explicitly identifies Jie Chen.'],
    ['Temporal-MPI:', ['J. Chen'], [], 'https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136750321.pdf', 'Page 1: correspondence envelope attached to Jie Chen.'],
    ['Nex+:', ['J. Chen'], [], hkbu+'nex-novel-view-synthesis-with-neural-rregularisation-over-multi-p/', 'Institutional record explicitly identifies Jie Chen.'],
    ['FIDES:', ['W. Xing','M. Han'], ['Z. Yu','W. Xing'], acl+'2026.emnlp-main.1772.pdf', 'Page 1 explicitly states equal contribution and both corresponding authors.'],
    ['TriLens:', ['W. Xing'], [], acl+'2026.findings-emnlp.1803.pdf', 'Page 1: the star on Wenpeng Xing means correspondence, not equal contribution. Meng Han is not marked as corresponding in this version.'],
    ['MEraser:', ['M. Han'], ['J. Zhang','Z. Xu'], arxiv+'2506.12551', 'Page 1: both role footnotes and author symbols.'],
    ['KINGUARD:', ['M. Han'], ['Z. Xu','X. Tian'], arxiv+'2601.12986', 'Page 1: both role footnotes and author symbols.'],
    ['FORGETMARK:', ['M. Han'], ['Z. Xu','H. Zhang'], arxiv+'2601.08189', 'Page 1: both role footnotes and author symbols.'],
    ['ICPO:', ['D. Kong','M. Han'], [], arxiv+'2601.15330', 'Page 1 explicitly names both corresponding authors.'],
    ['Spectral Logit Sculpting:', ['M. Han'], ['J. Li','Z. Wang'], arxiv+'2509.25204', 'Page 1: equal contribution and correspondence.'],
    ['Composition Collapse:', ['M. Han'], ['Z. Yu','W. Xing'], acl+'2026.findings-emnlp.1411.pdf', 'Page 1: equal contribution and correspondence.'],
    ['SRAF:', ['M. Han'], ['Z. Wang','Z. Xu'], acl+'2026.emnlp-main.543.pdf', 'Page 1: equal contribution and correspondence.'],
    ['DECENT:', ['Z. Qiao'], [], acl+'2026.emnlp-main.1665.pdf', 'Page 1: correspondence email and dagger identify Ziyue Qiao, not Meng Han.'],
    ['TTS-Guard:', ['D. Kong','M. Han'], [], acl+'2026.findings-emnlp.236.pdf', 'Page 1: stars on Kong and Han mean corresponding authors.'],
    ['LatentAudit:', ['M. Han'], ['Z. Yu','W. Xing'], arxiv+'2604.05358', 'Page 1: equal contribution and correspondence.'],
    ['DISF:', ['M. Han'], ['Z. Yu','W. Xing'], 'https://lory7c.github.io/files/disfcr.pdf', 'Coauthor-hosted manuscript page 1 explicitly defines both roles; publication category is unchanged.'],
    ['From Retinal Evidence', ['M. Han'], ['Z. Yu','W. Xing'], arxiv+'2604.05348', 'Page 1: one star means equal contribution; two stars mean correspondence.'],
    ['HGMF:', ['M. Han'], ['W. Xing','Z. Chen'], arxiv+'2508.07602', 'Page 1 explicitly defines both roles.'],
    ['Gentel-safe:', ['M. Han'], [], arxiv+'2409.19521', 'Author footnote explicitly names Meng Han.'],
    ['CoDe-NeRF:', ['J. Chen'], null, null, 'Local EAAI_CoDe_NeRF-4.pdf, page 2: Jie Chen is explicitly the corresponding author; arXiv version does not show the role.'],
    ['MO-RiskVAE:', ['M. Han'], ['Z. Chen','H. Zhang'], arxiv+'2604.06267', 'Page 1: one star means equal contribution; two stars mean correspondence.']
  ];
  var noExplicit = [
    ['Latent Fusion Jailbreak:', arxiv+'2508.10029', 'Original retrieved; author list has no explicit corresponding-author or equal-contribution designation. Acceptance is based on user confirmation and the Dec 4 CV.'],
    ['Towards Robust and Secure', arxiv+'2502.13175', 'Meng Han carries an unexplained star; no explicit corresponding-author definition found. Needs final journal author note.'],
    ['The Attribution Blind Spot:', arxiv+'2605.26778', 'Equal contribution is explicit for Yu/Xing; correspondence is not explicitly identified.'],
    ['Cordon-MAS:', arxiv+'2605.26754', 'Equal contribution is explicit for Yu/Xing; correspondence is not explicitly identified.'],
    ['Detecting Is Not Resolving:', arxiv+'2605.27157', 'Equal contribution is explicit for Yu/Xing; correspondence is not explicitly identified.'],
    ['Fp-vec:', arxiv+'2409.08846v1', 'The version matching the CV author list has no explicit role note; v3 changes title and authors, so its roles are not transplanted.'],
    ['ZK-FPE:', 'https://lory7c.github.io/files/zkfpe.pdf', 'Retrieved conference manuscript has no explicit role note.']
  ];
  window.AUTHOR_ROLE_AUDIT = [];
  Object.values(window.PAPERS).flat().forEach(function (paper) {
    var rule = rules.find(function (r) { return paper.title.startsWith(r[0]); });
    var record = {title:paper.title, status:'unresolved', source:null, note:'No matching original with explicit role information retrieved; CV markers retained, no extra correspondence inferred.'};
    if (rule) {
      record.status = rule[3] ? 'explicit_public_evidence' : 'explicit_local_manuscript';
      record.source = rule[3]; record.note = rule[4];
      var names = paper.authors.split(/,\s*/);
      var before = paper.authors;
      paper.authors = names.map(function (author) {
        var name = author.replace(/[*†]+$/, '');
        var equal = rule[2] === null ? author.includes('*') : rule[2].includes(name);
        return name + (equal ? '*' : '') + (rule[1].includes(name) ? '†' : '');
      }).join(', ');
      if (paper.cite.startsWith(before)) paper.cite = paper.authors + paper.cite.slice(before.length);
      record.corresponding = rule[1]; record.equal = rule[2];
    } else {
      var inspected = noExplicit.find(function (r) {return paper.title.startsWith(r[0]);});
      if (inspected) {record.status='original_without_explicit_correspondence';record.source=inspected[1];record.note=inspected[2];}
    }
    window.AUTHOR_ROLE_AUDIT.push(record);
  });
})();
