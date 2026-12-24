/* Bibliography aligned to the user's latest Chinese CV, final submission attachment.
 * Original bibliography remains in papers.js; verified existing links are reused.
 */
(function () {
  'use strict';
  var links = [];
  Object.values(window.PAPERS).flat().forEach(function (item) {
    var m = item.cite.match(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/);
    if (m) links.push({url:m[1],title:m[2]});
  });
  function key(s) { return s.toLowerCase().replace(/[^a-z0-9]/g,''); }
  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function paper(authors,title,venue,year) {
    var link=links.find(function (p) {return key(p.title)===key(title);});
    if (!link && title.startsWith('MCP-Guard:')) link=links.find(function(p){return p.title.startsWith('MCP-Guard:');});
    if (!link && title.startsWith('Latent Fusion Jailbreak:')) link=links.find(function(p){return p.title.startsWith('Latent Fusion Jailbreak:');});
    return {authors:authors,title:title,venue:venue,year:year||null,cite:esc(authors)+'. '+(link?'<a href="'+esc(link.url)+'" target="_blank" rel="noopener">'+esc(title)+'</a>':esc(title))+'. '+esc(venue)+(year?', '+year:'')+'.'};
  }
  window.PAPERS = {
    journal:[
      paper('W. Xing, B. Yang, M. Li, C. Hu, H. Xu, N. Zhang, B. Lin, M. Han','Latent Fusion Jailbreak: Blending Harmful and Harmless Representations to Elicit Unsafe Large Language Model Outputs','IEEE Transactions on Neural Networks and Learning Systems (TNNLS) · Accepted',2026),
      paper('W. Xing, M. Li, M. Li, M. Han','Towards Robust and Secure Embodied AI: A Survey on Vulnerabilities and Attacks','ACM Computing Surveys',2026),
      paper('W. Xing, J. Chen, Y. Guo','Robust Local Light Field Synthesis via Occlusion-aware Sampling and Deep Visual Feature Fusion','Machine Intelligence Research, 20, 408–420',2023),
      paper('W. Xing, J. Chen, Z. Yang, Q. Wang, Y. Guo','Scale-Consistent Fusion: from Heterogeneous Local Sampling to Global Immersive Rendering','IEEE Transactions on Image Processing, 31: 6109–6123',2022),
      paper('Y. Pan, Z. He, T. Luo†, W. Xing, Y. Li, M. Han','EmbedGuard: Hierarchical concept detection and embedding steering for safe text-to-image generation','Neurocomputing',2027),
      paper('W. Xu, F. Murphy, X. Xu, W. Xing','Dynamic Communication and Perception of Cyber Risk: Evidence from Big Data in Media','Computers in Human Behavior, 122, 106851',2021),
      paper('Z. Xu, M. Han, X. Yue, W. Xing','InSty: A Robust Multi-Level Cross-Granularity Fingerprint Embedding Algorithm for Multi-Turn Dialogue in Large Language Models','SCIENTIA SINICA Informationis'),
      paper('Z. Wang, Y. Chen, Y. Yao, M. Han, W. Xing, M. Li','IDCNet: Image Decomposition and Cross-view Distillation for Generalizable Deepfake Detection','IEEE Transactions on Information Forensics and Security')
    ],
    conference:[
      paper('W. Xing, M. Fang, G. Wang, C. Lin, M. Han','Silencing the Guardrails: Inference-Time Jailbreaking via Dynamic Contextual Representation Ablation','Findings of ACL',2026),
      paper('W. Xing, Z. Qi, Y. Qin, Y. Li, C. Chang, J. Yu, C. Lin, Z. Xie, M. Han','MCP-Guard: A Defense Framework for Model Context Protocol Integrity in Large Language Model Applications','Findings of ACL',2026),
      paper('W. Xing, J. Chen, Z. Yang, X. Tong, C. Lin, M. Han','NCDI-Diffusion: Neural Contextual and Directional Inversion to Diffusion Models for Novel View Synthesis','ICASSP, India',2025),
      paper('W. Xing, L. Wei, H. Hu, R. Li, M. Li, C. Lin, M. Han','SproutBench: A Benchmark for Safe and Ethical Large Language Models for Youth','AAAI 2026 Workshop LM4UC',2025),
      paper('W. Xing, J. Chen','CasTensoRF: Cascaded Tensorial Radiance Fields for Novel View Synthesis','ICME, pp. 2183–2188, Brisbane, Australia',2023),
      paper('W. Xing, J. Chen, S. See, C. Cheung','IRCasTRF: Inverse Rendering by Optimizing Cascaded Tensorial Radiance Fields, Lighting, and Materials from Multi-view Images','ACM MM',2023),
      paper('W. Xing, J. Chen','MVSPlenOctree: Fast and Generic Reconstruction of Radiance Fields in PlenOctree from Multi-view Stereo','ACM MM, pp. 5114–5122, Lisbon, Portugal',2022),
      paper('W. Xing, J. Chen','Temporal-MPI: Enabling Multi-Plane Images for Dynamic Scene Modelling via Temporal Basis Learning','ECCV, pp. 323–338, Tel Aviv, Israel',2022),
      paper('W. Xing, J. Chen','Nex+: Novel View Synthesis with Neural Regularisation over Multi-Plane Images','ICASSP, Singapore',2022),
      paper('Z. Yu, W. Xing†, T. Zhao, M. Li, C. Lin, M. Han','FIDES: Faithful Inference via Deep Evidence Signals for Retrieval-Memory Conflict in RAG','EMNLP',2026),
      paper('B. Yang, Y. Gong, Z. Zhang, G. Zhang, W. Xing†, M. Han','TriLens: Per-Layer Logit-Lens Entropy for White-Box Hallucination Detection','Findings of EMNLP',2026),
      paper('Y. Zhou*, W. Xing*, D. Kong, C. Lin, M. Han','Parameter Localization and Relearning for Safety Disalignment in Large Language Models','ICASSP',2026),
      paper('C. Hu, X. Teng, W. Xing, H. Chen, C. Ye, M. Han','Distill To Detect: Amplifying Anomalies in Backdoor Models through Knowledge Distillation','ICASSP',2025),
      paper('X. Tong, B. Jin, J. Wang, W. Xing, T. Xia, M. Han','IDE: A Multi-Agent-Driven Iterative Framework for Dynamic Evaluation of LLMs','ICASSP',2025),
      paper('J. Zhang, Z. Xu, R. Hu, W. Xing, X. Zhang, M. Han','MEraser: An Effective Fingerprint Erasure Approach for Large Language Models','ACL',2025),
      paper('Z. Xu, X. Tian, W. Zeng, W. Xing, T. Lu, G. Li, C. Chen, M. Han','KINGUARD: Hierarchical Kinship-Aware Fingerprinting to Defend Against Large Language Model Stealing','ICASSP',2026),
      paper('Z. Xu, H. Zhang, Z. Wang, Q. Liu, H. Xu, W. Xing, M. Han','FORGETMARK: Stealthy Fingerprint Embedding via Targeted Unlearning in Language Models','ICASSP',2026),
      paper('Z. Wang, X. Mu, Z. Zhou, M. Li, W. Xing, D. Kong, M. Han','ICPO: Illocution-Calibrated Policy Optimization for Multi-Turn Conversation','ICASSP',2026),
      paper('J. Li, Z. Wang, T. Lu, M. Li, W. Xing, M. Han','Spectral Logit Sculpting: Adaptive Low-Rank Logit Transformation for Controlled Text Generation','ICASSP',2026),
      paper('Z. Yu, W. Xing, Y. Wei, J. Chen, H. Wang, X. Teng, M. Han','Composition Collapse: Stable Factual Knowledge Does Not Imply Compositional Reasoning','Findings of EMNLP',2026),
      paper('Z. Wang, Z. Xu, M. Li, X. Cheng, W. Xing, C. Hu, Z. Chen, M. Han','SRAF: Stealthy and Robust Adversarial Fingerprint for Copyright Verification of Large Language Models','EMNLP',2026),
      paper('Y. Gong, B. Yang, Z. Zhang, Y. Qin, W. Xing, C. Lin, M. Han, Z. Qiao, X. Luo','DECENT: Distribution-aware Prototypical Calibration with Fine-grained Voting for VLM Misclassification Detection','EMNLP',2026),
      paper('X. Yue, Z. Xu, Z. Wang, M. Li, Z. Zhou, W. Xing, D. Kong, M. Han','TTS-Guard: Black-Box Ownership Verification of Text-to-Speech Models via Adaptive Adversarial Speaker-Pair Fingerprints','Findings of EMNLP',2026),
      paper('Z. Ma, Z. Yu, W. Xing, Y. Chen, M. Han','ZK-FPE: Blockchain-Verifiable Model Fingerprinting with Zero-Knowledge Privacy for Ownership Attribution','ACM TURC',2026),
      paper('Z. Xu, M. Han†, W. Xing','EverTracer: Hunting Stolen Large Language Models via Stealthy and Robust Probabilistic Fingerprint','EMNLP',2025),
      paper('X. Yue*, Z. Xu*, W. Xing, J. Yu, M. Li, M. Han†','PREE: Towards Harmless and Adaptive Fingerprint Editing in Large Language Models via Knowledge Prefix Enhancement','Findings of EMNLP',2025),
      paper('Z. Ma, B. Yu, W. Xing, C. Lin, Y. Chen, L. Liu, M. Han','UniTrust: A Context-Aware Trust Hypercube for Decentralized Reputation Management','IEEE SSE',2026),
      paper('M. Han, Z. Zhang, Y. Zheng, K. He, W. Xing, Y. Zhang, C. Lin, Y. Chen','A Signature-Authenticated Trust Evaluation Framework for Multi-Source Off-Chain Data Aggregation','IEEE SSE',2026),
      paper('Z. Ma, E. Cai, W. Xing, M. Yan, L. Liu, M. Han, Y. Chen','CTAG: Context-Aware Trust Graph Algebra for Multi-Level Trust Evaluation in Heterogeneous On-Chain Social Networks','IEEE SSE',2026)
    ],
    preprints:[
      paper('W. Xing*, L. Wei*, E. Cai*, J. Chen*, M. Li, C. Lin, M. Han','From Refusal to Developmental Alignment: Reimagining Safety for Children and Adolescents in Large Language Models','Preprint / under review',2025),
      paper('Z. Yu*, W. Xing*, M. Han','LatentAudit: Real-Time White-Box Faithfulness Monitoring for Retrieval-Augmented Generation with Verifiable Deployment','Preprint / under review',2026),
      paper('Z. Yu*, W. Xing*, Y. Wei, B. Yang, C. Ye, G. Li, M. Han','The Attribution Blind Spot: Detecting When Language Models Rely on Memory Rather Than Retrieved Context','Preprint / under review',2026),
      paper('Z. Yu*, W. Xing*, G. Li, S. Xiong, H. Wang, X. Teng, M. Han','Cordon-MAS: Defending RAG against Knowledge Poisoning via Information-Flow Control','Preprint / under review',2026),
      paper('Z. Yu*, W. Xing*, C. Ye, X. Teng, B. Yang, C. Lin, M. Han','Detecting Is Not Resolving: The Monitoring Control Gap in Retrieval Augmented LLMs','Preprint / under review',2026),
      paper('Z. Yu*, W. Xing*, W. Luo, W. Xu, L. Huang, Y. Chen, C. Lin, M. Han','DISF: Detecting Hallucinations in Retrieval-Augmented Generation via Dual-path Internal State Forcing Framework','Preprint / under review',2026),
      paper('Z. Yu*, W. Xing*, M. Han','From Retinal Evidence to Safe Decisions: RETINA-SAFE and ECRT for Hallucination Risk Triage in Medical LLMs','Preprint / under review',2026),
      paper('Z. Fu*, W. Xing*, M. Han','Beyond Accuracy: A Tri-Dimensional Behavioral Stress Test for Uncovering Safety Risks in Small Medical LLMs','Preprint / under review',2026),
      paper('W. Xing*, Z. Chen*, C. Lin, M. Han','HGMF: A Hierarchical Gaussian Mixture Framework for Scalable Tool Invocation by Large Language Model','Preprint / under review',2025),
      paper('W. Xing, J. Chen, Z. Yang, C. Lin, J. Dong, C. Chen, X. Zhou, M. Han','UW-3DGS: Underwater 3D Reconstruction with Physics-Aware Gaussian Splatting','Preprint / under review',2025),
      paper('W. Xing, J. Chen, Z. Yang, T. Zhao, G. Li, C. Lin, Y. Guo, M. Han','CoDe-NeRF: Neural Rendering via Dynamic Coefficient Decomposition','Preprint / under review',2025),
      paper('Z. Xu, W. Xing, Z. Wang, C. Hu, J. Chen, M. Han','Fp-vec: Fingerprinting Large Language Models via Efficient Vector Addition','Preprint / under review',2024),
      paper('R. Li, M. Chen, C. Hu, H. Chen, W. Xing, M. Han','Gentel-safe: A Unified Benchmark and Shielding Framework for Defending Against Prompt Injection Attacks','Preprint / under review',2024),
      paper('Z. Chen, H. Zhang, Y. Qin, W. Xing, Q. Wang, D. Wang, C. Lin, M. Han','MO-RiskVAE: A Multi-Omics Variational Autoencoder for Survival Risk Modeling in Multiple Myeloma','Preprint / under review',2026)
    ]
  };
  window.PAPERS_CV_ORDER = true;
})();
