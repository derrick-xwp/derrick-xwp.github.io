/* Personal-homepage presentation. Original multilingual source data stays intact. */
(function () {
  'use strict';
  // Research themes grounded in the journal and conference bibliography.
  // Representative publications are limited to first / equal-first / corresponding authorship.
  // Preprints are excluded.
  var researchZh = [
    {title:'三维重建与神经渲染',desc:'围绕多视图图像的新视角合成，研究光场融合、显式辐射场表示与动态场景建模，以及光照、材质与场景表示的联合优化。',works:[
      {match:'Scale-Consistent Fusion:',label:'Scale-Consistent Fusion（IEEE TIP 2022）'},
      {match:'Temporal-MPI:',label:'Temporal-MPI（ECCV 2022）'},
      {match:'IRCasTRF:',label:'IRCasTRF（ACM MM 2023）'}]},
    {title:'大语言模型安全与智能体防护',desc:'研究潜在表征与推理过程中的越狱攻击，分析安全防护失效的原因，并探索面向模型上下文协议（MCP）和工具交互的安全防御。',works:[
      {match:'Latent Fusion Jailbreak:',label:'Latent Fusion Jailbreak（IEEE TNNLS）'},
      {match:'Silencing the Guardrails:',label:'Silencing the Guardrails（Findings of ACL 2026）'},
      {match:'MCP-Guard:',label:'MCP-Guard（Findings of ACL 2026）'}]},
    {title:'大模型幻觉检测与可信推理',desc:'研究检索证据与模型记忆冲突下的回答生成、基于模型内部信号的幻觉检测，以及事实知识与组合推理能力的关系。',works:[
      {match:'FIDES:',label:'FIDES（EMNLP 2026）'},
      {match:'TriLens:',label:'TriLens（Findings of EMNLP 2026）'},
      {match:'Composition Collapse:',label:'Composition Collapse（Findings of EMNLP 2026）'}]},
    {title:'具身智能安全',desc:'梳理具身智能系统的安全漏洞与攻击方式，分析感知、规划与执行环节的风险及其关联，关注智能体与物理环境交互时的安全问题。',works:[
      {match:'Towards Robust and Secure Embodied AI:',label:'具身智能安全综述（ACM CSUR）'}]}
  ];
  var researchEn = [
    {title:'3D Reconstruction and Neural Rendering',desc:'I study novel-view synthesis from multi-view images, including light-field fusion, explicit radiance-field representations, dynamic scene modelling, and joint optimization of lighting, materials, and scene representations.'},
    {title:'Language Model and Agent Security',desc:'I investigate jailbreaks through latent representations and inference-time interventions, examine failures of safety mechanisms, and develop defenses for the Model Context Protocol (MCP) and tool interactions.'},
    {title:'Hallucination Detection and Reliable Reasoning',desc:'I study generation under conflicts between retrieved evidence and model memory, hallucination detection using internal model signals, and the relationship between factual knowledge and compositional reasoning.'},
    {title:'Embodied AI Security',desc:'I survey vulnerabilities and attacks in embodied AI, examining risks across perception, planning, and execution and their connections, with a focus on security during interactions with the physical environment.'}
  ].map(function (item, index) {
    item.works = researchZh[index].works.map(function (work) {
      return {match:work.match,label:work.label.replace('（',' (').replace('）',')').replace('中国科学：信息科学','SCIENTIA SINICA Informationis').replace('具身智能安全综述','Embodied AI security survey')};
    });
    return item;
  });
  window.HIGHLIGHTS = Object.assign(window.HIGHLIGHTS || {}, {zh:researchZh,zhtw:researchZh,en:researchEn,ja:researchEn,ko:researchEn,th:researchEn});
  var copy = {
    zh: {
      heroSubtitle: '博士后研究员 · 浙江大学',
      heroDesc: '我的研究围绕三维视觉与可信人工智能展开，关注神经渲染与三维重建、大语言模型安全与知识产权保护，以及多模态与具身智能安全。',
      galleryTitle: '学术与生活', newsTitle: '近期动态',
      footerAffiliation: '浙江大学计算机科学与技术学院 · 浙江大学滨江研究院',
      footerContactLabel: '联系：wenpxing@cityu.edu.hk',
      aboutTitle: '实习生招聘',
      aboutContent: '<p>欢迎对三维视觉、可信大模型与具身智能感兴趣的同学联系交流。实习申请请附上简历、研究兴趣及可投入时间。</p><p><a href="mailto:recruit@zju-if.com">实习申请：recruit@zju-if.com</a></p>',
      news: [{date:'2026-12',dateLabel:'2026年12月',title:'2 篇合作论文被 ICLR 2027 接收',link:'#publications'}, {date:'2026-10',dateLabel:'2026年10月',title:'6 篇合作论文发表于 EMNLP 2026',summary:'FIDES、DECENT、SRAF 发表于主会；TriLens、Composition Collapse、TTS-Guard 发表于 Findings。',link:'#publications'}, {date:'2026-04',dateLabel:'2026年4月',title:'2 篇合作论文获 ACL 2026 Findings 录用',summary:'Silencing the Guardrails 与 MCP-Guard。',link:'#publications'}]
    },
    zhtw: {
      heroSubtitle: '博士後研究員 · 浙江大學',
      heroDesc: '我的研究圍繞三維視覺與可信人工智能展開，關注神經渲染與三維重建、大語言模型安全與知識產權保護，以及多模態與具身智能安全。',
      galleryTitle:'學術與生活',newsTitle:'近期動態',
      footerAffiliation:'浙江大學計算機科學與技術學院 · 浙江大學濱江研究院',
      footerContactLabel:'聯繫：wenpxing@cityu.edu.hk',aboutTitle:'實習生招聘',
      aboutContent:'<p>歡迎對三維視覺、可信大模型與具身智能感興趣的同學聯繫交流。實習申請請附上簡歷、研究興趣及可投入時間。</p><p><a href="mailto:recruit@zju-if.com">實習申請：recruit@zju-if.com</a></p>'
    },
    en: {
      heroSubtitle:'Postdoctoral Researcher · Zhejiang University',
      heroDesc:'I work on 3D vision and trustworthy AI, with interests in neural rendering and 3D reconstruction, language model safety and intellectual property protection, and the security of multimodal and embodied AI.',
      galleryTitle:'Academic life',newsTitle:'Recent news',
      footerAffiliation:'College of Computer Science and Technology · Binjiang Institute of Zhejiang University',
      footerContactLabel:'Contact: wenpxing@cityu.edu.hk',aboutTitle:'Research internships',
      aboutContent:'<p>Students interested in 3D vision, trustworthy language models, and embodied AI are welcome to get in touch. Please include your CV, research interests, and availability.</p><p><a href="mailto:recruit@zju-if.com">Internship enquiries: recruit@zju-if.com</a></p>',
      news:[{date:'2026-12',dateLabel:'December 2026',title:'Two co-authored papers accepted to ICLR 2027',link:'#publications'}, {date:'2026-10',dateLabel:'October 2026',title:'Six co-authored papers at EMNLP 2026',summary:'FIDES, DECENT, and SRAF appear in the main proceedings; TriLens, Composition Collapse, and TTS-Guard appear in Findings.',link:'#publications'},{date:'2026-04',dateLabel:'April 2026',title:'Two co-authored papers accepted to Findings of ACL 2026',summary:'Silencing the Guardrails and MCP-Guard.',link:'#publications'}]
    },
    ja:{heroSubtitle:'博士研究員 · 浙江大学',heroDesc:'私の研究は三次元ビジョンと信頼できる AI を中心に、ニューラルレンダリング、三次元再構成、大規模言語モデルの安全性と知的財産保護、マルチモーダル・エンボディド AI の安全性を扱います。',footerContactLabel:'連絡先：wenpxing@cityu.edu.hk'},
    ko:{heroSubtitle:'박사후연구원 · 저장대학교',heroDesc:'저는 3차원 비전과 신뢰할 수 있는 AI를 연구하며, 뉴럴 렌더링과 3차원 재구성, 언어 모델의 안전성과 지식재산 보호, 멀티모달 및 체화 AI 보안에 관심이 있습니다.',footerContactLabel:'연락처: wenpxing@cityu.edu.hk'},
    th:{heroSubtitle:'นักวิจัยหลังปริญญาเอก · มหาวิทยาลัยเจ้อเจียง',heroDesc:'งานวิจัยของฉันมุ่งเน้นการมองเห็นสามมิติและ AI ที่น่าเชื่อถือ ครอบคลุม neural rendering การสร้างภาพสามมิติ ความปลอดภัยและทรัพย์สินทางปัญญาของโมเดลภาษา รวมถึงความปลอดภัยของ AI แบบหลายสื่อและ AI ที่มีปฏิสัมพันธ์กับโลกจริง',footerContactLabel:'ติดต่อ: wenpxing@cityu.edu.hk'}
  };
  Object.keys(copy).forEach(function (lang) {
    var d = window.RESUME[lang];
    Object.assign(d, copy[lang]);
    d.pi.avatar = 'images/wenpeng-xing-academic-color-hd.png';
    d.pi.bio = '';
    d.pi.summary = lang === 'zh' || lang === 'zhtw'
      ? '现为浙江大学滨江研究院博士后、助理研究员，获香港浸会大学计算机科学博士学位，博士师从陈杰副教授；曾在新加坡 A*STAR 开展博士交流，师从 Zaifeng Yang 博士，并曾在亚马逊 AWS 实习。曾与 Meng Han 博士共事。已发表及获接收论文 30 余篇，其中第一作者（含共同第一作者）或通讯作者论文 17 篇，发表与接收期刊包括 IEEE TIP、IEEE TNNLS、ACM Computing Surveys、Machine Intelligence Research，会议包括 ACM MM、ECCV、EMNLP、ICASSP、ICME 及 Findings of ACL／EMNLP 等。参与申请中国发明专利 40 项以上，其中已授权 11 项；曾主持浙江省自然科学基金探索项目，并参与广东省重点研发计划及浙江省“尖兵”“领雁”攻关计划。'
      : 'I am a postdoctoral researcher and assistant researcher at the Binjiang Institute of Zhejiang University. I received my Ph.D. in Computer Science from Hong Kong Baptist University under the supervision of Associate Professor Jie Chen, completed a doctoral exchange at A*STAR in Singapore under Dr. Zaifeng Yang, and interned at Amazon AWS. I previously worked with Dr. Meng Han. I have over 30 published or accepted papers, including 17 as first, equal-first, or corresponding author, with journal publications or acceptances in IEEE TIP, IEEE TNNLS, ACM Computing Surveys, and Machine Intelligence Research, and conference papers at ACM MM, ECCV, EMNLP, ICASSP, ICME, and Findings of ACL/EMNLP. I am a co-inventor on at least 40 Chinese invention patent applications, including 11 granted patents, and have led a Zhejiang Provincial Natural Science Foundation Exploration Project and participated in key R&D projects in Guangdong and Zhejiang.';
    d.pi.summaryLinks = [
      {label:lang === 'zh' || lang === 'zhtw' ? '陈杰副教授' : 'Associate Professor Jie Chen',href:'https://jchenhkg.github.io/'},
      {label:lang === 'zh' || lang === 'zhtw' ? 'Zaifeng Yang 博士' : 'Dr. Zaifeng Yang',href:'https://scholar.google.com/citations?user=JPlDaUIAAAAJ'}
    ];
    d.pi.email = 'wenpxing@cityu.edu.hk';
    d.pi.education.forEach(function (item) { delete item.supervisor; });
    var cn = lang === 'zh' || lang === 'zhtw';
    d.nav.piLead = cn ? '经历' : 'Experience';
    d.pi.workExperience = cn ? [
      {period:'2024年7月 — 至今',position:'浙江大学企业博士后 · 助理研究员',organization:'浙江大学滨江研究院 · 国产信创技术研究中心',location:'杭州滨江区'},
      {period:'2023年9月 — 2023年12月',position:'博士海外交流项目',organization:'新加坡科技研究局（A*STAR）',location:'新加坡'},
      {period:'2020年3月 — 2020年8月',position:'软件开发工程师实习生',organization:'爱尔兰亚马逊数据服务有限公司（AWS）',location:'爱尔兰都柏林',description:'数据中心网络工程团队'},
      {period:'2017年7月 — 2019年8月',position:'工程师',organization:'中国建筑第三工程局有限责任公司',location:'巴基斯坦伊斯兰堡、木尔坦',description:'巴基斯坦白沙瓦至卡拉奇高速公路项目'}
    ] : [
      {period:'Jul. 2024 — Present',position:'Enterprise Postdoctoral Fellow · Assistant Researcher',organization:'Binjiang Institute of Zhejiang University',location:'Binjiang, Hangzhou',description:'Domestic Information Innovation Technology Research Center'},
      {period:'Sep. 2023 — Dec. 2023',position:'Overseas PhD Exchange Programme',organization:'Agency for Science, Technology and Research (A*STAR)',location:'Singapore'},
      {period:'Mar. 2020 — Aug. 2020',position:'Software Development Engineer Intern',organization:'Amazon Data Services Ireland Ltd. (AWS)',location:'Dublin, Ireland',description:'Data Center Network Engineering Team'},
      {period:'Jul. 2017 — Aug. 2019',position:'Engineer',organization:'China Construction Third Engineering Bureau Co., Ltd.',location:'Islamabad and Multan, Pakistan',description:'Peshawar–Karachi Motorway Project'}
    ];
    d.pi.projects = cn ? [
      {period:'2026年1月 — 2028年12月',title:'多模态大模型安全体系研究及应用',description:'广东省重点研发计划（2026B1111123004）· 项目骨干，单位内排名 2'},
      {period:'2026年1月 — 2026年7月',title:'基于时空分解与结构化约束的动态三维高斯泼溅层次化重建研究',description:'浙江省自然科学基金探索项目（LMS26F020027）· 项目负责人 · 已终止'},
      {period:'2024年1月 — 2025年12月',title:'人工智能安全机理与风险防控技术研究',description:'浙江省“尖兵”“领雁”攻关计划（2024C01165）· 项目成员'}
    ] : [
      {period:'Jan. 2026 — Dec. 2028',title:'Research and Application of Multimodal Large Model Security System',description:'Guangdong Province Key R&D Programme (2026B1111123004) · Core member, ranked 2 within the unit'},
      {period:'Jan. 2026 — Jul. 2026',title:'Hierarchical Reconstruction of Dynamic 3D Gaussian Splatting Based on Spatiotemporal Decomposition and Structural Constraints',description:'Zhejiang Provincial Natural Science Foundation Exploration Project (LMS26F020027) · Principal investigator · Terminated'},
      {period:'Jan. 2024 — Dec. 2025',title:'Research on AI Security Mechanisms and Risk Prevention and Control Technologies',description:'Zhejiang Province Pioneer and Leading Goose R&D Programme (2024C01165) · Project member'}
    ];
    if (cn) {
      d.pi.workExperience.concat(d.pi.projects, d.pi.education).forEach(function (item) {
        item.period = item.period.replace(/(\d{4})年\s*(\d{1,2})月/g, function (_, year, month) { return year + '.' + month.padStart(2, '0'); });
      });
    }
    if (lang === 'zhtw') d.news = copy.zh.news;
    if (['ja','ko','th'].includes(lang)) {
      d.news = copy.en.news;
      d.aboutTitle = copy.en.aboutTitle;
      d.aboutContent = copy.en.aboutContent;
      d.footerAffiliation = copy.en.footerAffiliation;
      d.galleryTitle = copy.en.galleryTitle;
    }
    d.heroPi = '<a href="mailto:wenpxing@cityu.edu.hk">Email</a> · <a href="'+d.pi.scholar+'" target="_blank" rel="noopener">Google Scholar</a>';
  });
  document.addEventListener('DOMContentLoaded',function () {
    var main=document.getElementById('content');
    ['pi-info','research','publications','news','patents'].forEach(function(id) {
      main.appendChild(document.getElementById(id));
    });
  });
})();
