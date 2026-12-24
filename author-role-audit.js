/* Author lists checked against publisher records and accessible paper versions.
 * * = equal contribution; dagger = corresponding author.
 * Per-record provenance distinguishes final papers from preprints and unresolved roles.
 */
(function () {
  'use strict';
  var records = [
  {
    "match": "Latent Fusion Jailbreak: Blending Harmful and Harmless Representations to Elicit Unsafe Large Language Model Outputs",
    "names": [
      "Wenpeng Xing",
      "Bohan Yang",
      "Mohan Li",
      "Chunqiang Hu",
      "Haitao Xu",
      "Ningyu Zhang",
      "Bo Lin",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Wenpeng Xing, Bohan Yang, Mohan Li, Chunqiang Hu, Haitao Xu, Ningyu Zhang, Bo Lin, Meng Han",
    "authorSource": "https://arxiv.org/abs/2508.10029",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2508.10029",
    "roleEvidence": "not_explicit"
  },
  {
    "match": "Towards Robust and Secure Embodied AI: A Survey on Vulnerabilities and Attacks",
    "names": [
      "Wenpeng Xing",
      "Minghao Li",
      "Mohan Li",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Wenpeng Xing, Minghao Li, Mohan Li, Meng Han†",
    "authorSource": "https://doi.org/10.1145/3806048",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://paperity.org/p/376471559/towards-robust-and-secure-embodied-ai-a-survey-on-vulnerabilities-and-attacks",
    "roleEvidence": "published_fulltext_mirror"
  },
  {
    "match": "Robust Local Light Field Synthesis via Occlusion-aware Sampling and Deep Visual Feature Fusion",
    "names": [
      "Wenpeng Xing",
      "Jie Chen",
      "Yike Guo"
    ],
    "equal": [],
    "corresponding": [
      "Jie Chen"
    ],
    "authors": "Wenpeng Xing, Jie Chen†, Yike Guo",
    "authorSource": "https://doi.org/10.1007/s11633-022-1381-9",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://link.springer.com/content/pdf/10.1007/s11633-022-1381-9.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "Scale-Consistent Fusion: from Heterogeneous Local Sampling to Global Immersive Rendering",
    "names": [
      "Wenpeng Xing",
      "Jie Chen",
      "Zaifeng Yang",
      "Qiang Wang",
      "Yike Guo"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Wenpeng Xing, Jie Chen, Zaifeng Yang, Qiang Wang, Yike Guo",
    "authorSource": "https://doi.org/10.1109/TIP.2022.3205745",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://arxiv.org/pdf/2106.09548",
    "roleEvidence": "not_explicit"
  },
  {
    "match": "EmbedGuard: Hierarchical concept detection and embedding steering for safe text-to-image generation",
    "names": [
      "Yixiang Pan",
      "Zhouyan He",
      "Ting Luo",
      "Wenpeng Xing",
      "Yufeng Li",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Ting Luo"
    ],
    "authors": "Yixiang Pan, Zhouyan He, Ting Luo†, Wenpeng Xing, Yufeng Li, Meng Han",
    "authorSource": "https://www.sciencedirect.com/science/article/pii/S0925231226026603",
    "authorEvidence": "publisher_metadata",
    "roleSource": "https://api.openalex.org/works/https://doi.org/10.1016/j.neucom.2026.135262",
    "roleEvidence": "openalex_corresponding_author"
  },
  {
    "match": "Dynamic Communication and Perception of Cyber Risk: Evidence from Big Data in Media",
    "names": [
      "Wei Xu",
      "Finbarr Murphy",
      "Xian Xu",
      "Wenpeng Xing"
    ],
    "equal": [],
    "corresponding": [
      "Wei Xu"
    ],
    "authors": "Wei Xu†, Finbarr Murphy, Xian Xu, Wenpeng Xing",
    "authorSource": "https://doi.org/10.1016/j.chb.2021.106851",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://scholars.hkbu.edu.hk/en/publications/dynamic-communication-and-perception-of-cyber-risk-evidence-from-/",
    "roleEvidence": "institutional_record"
  },
  {
    "match": "InSty: A Robust Multi-Level Cross-Granularity Fingerprint Embedding Algorithm for Multi-Turn Dialogue in Large Language Models",
    "names": [
      "Zhenhua Xu",
      "Meng Han",
      "Xubin Yue",
      "Wenpeng Xing"
    ],
    "equal": [],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhenhua Xu, Meng Han†, Xubin Yue, Wenpeng Xing",
    "authorSource": "https://doi.org/10.1360/SSI-2025-0022",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://scis.scichina.com/cn/2025/SSI-2025-0022.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "IDCNet: Image Decomposition and Cross-view Distillation for Generalizable Deepfake Detection",
    "names": [
      "Zhiyuan Wang",
      "Yanxiang Chen",
      "Yuanzhi Yao",
      "Meng Han",
      "Wenpeng Xing",
      "Meng Li"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Zhiyuan Wang, Yanxiang Chen, Yuanzhi Yao, Meng Han, Wenpeng Xing, Meng Li",
    "authorSource": "https://doi.org/10.1109/TIFS.2025.3593353",
    "authorEvidence": "publisher_deposit",
    "roleSource": null,
    "roleEvidence": "final_fulltext_unavailable"
  },
  {
    "match": "Silencing the Guardrails: Inference-Time Jailbreaking via Dynamic Contextual Representation Ablation",
    "names": [
      "Wenpeng Xing",
      "Moran Fang",
      "Guangtai Wang",
      "Changting Lin",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Wenpeng Xing, Moran Fang, Guangtai Wang, Changting Lin, Meng Han†",
    "authorSource": "https://aclanthology.org/2026.findings-acl.211/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2026.findings-acl.211.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "MCP-Guard: A Defense Framework for Model Context Protocol Integrity in Large Language Model Applications",
    "names": [
      "Wenpeng Xing",
      "Zhonghao Qi",
      "Yupeng Qin",
      "Yilin Li",
      "Caini Chang",
      "Jiahui Yu",
      "Changting Lin",
      "Zhenzhen Xie",
      "Meng Han"
    ],
    "equal": [
      "Wenpeng Xing",
      "Zhonghao Qi"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Wenpeng Xing*, Zhonghao Qi*, Yupeng Qin, Yilin Li, Caini Chang, Jiahui Yu, Changting Lin, Zhenzhen Xie, Meng Han†",
    "authorSource": "https://aclanthology.org/2026.findings-acl.240/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2026.findings-acl.240.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "NCDI-Diffusion: Neural Contextual and Directional Inversion to Diffusion Models for Novel View Synthesis",
    "names": [
      "Wenpeng Xing",
      "Jie Chen",
      "Zaifeng Yang",
      "Xin Tong",
      "Changting Lin",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Wenpeng Xing, Jie Chen, Zaifeng Yang, Xin Tong, Changting Lin, Meng Han",
    "authorSource": "https://doi.org/10.1109/ICASSP49660.2025.10889871",
    "authorEvidence": "publisher_deposit",
    "roleSource": null,
    "roleEvidence": "final_fulltext_unavailable"
  },
  {
    "match": "SproutBench: A Benchmark for Safe and Ethical Large Language Models for Youth",
    "names": [
      "Wenpeng Xing",
      "Lanyi Wei",
      "Haixiao Hu",
      "Rongchang Li",
      "Mohan Li",
      "Changting Lin",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Wenpeng Xing, Lanyi Wei, Haixiao Hu, Rongchang Li, Mohan Li, Changting Lin, Meng Han†",
    "authorSource": "https://lm4uc.github.io/2026/",
    "authorEvidence": "official_workshop",
    "roleSource": null,
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "CasTensoRF: Cascaded Tensorial Radiance Fields for Novel View Synthesis",
    "names": [
      "Wenpeng Xing",
      "Jie Chen"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Wenpeng Xing, Jie Chen",
    "authorSource": "https://doi.org/10.1109/ICME55011.2023.00373",
    "authorEvidence": "publisher_deposit",
    "roleSource": null,
    "roleEvidence": "final_fulltext_unavailable"
  },
  {
    "match": "IRCasTRF: Inverse Rendering by Optimizing Cascaded Tensorial Radiance Fields, Lighting, and Materials from Multi-view Images",
    "names": [
      "Wenpeng Xing",
      "Jie Chen",
      "Ka Chun Cheung",
      "Simon See"
    ],
    "equal": [],
    "corresponding": [
      "Jie Chen"
    ],
    "authors": "Wenpeng Xing, Jie Chen†, Ka Chun Cheung, Simon See",
    "authorSource": "https://doi.org/10.1145/3581783.3612010",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://scholars.hkbu.edu.hk/en/publications/ircastrf-inverse-rendering-by-optimizing-cascaded-tensorial-radia/",
    "roleEvidence": "institutional_record"
  },
  {
    "match": "MVSPlenOctree: Fast and Generic Reconstruction of Radiance Fields in PlenOctree from Multi-view Stereo",
    "names": [
      "Wenpeng Xing",
      "Jie Chen"
    ],
    "equal": [],
    "corresponding": [
      "Jie Chen"
    ],
    "authors": "Wenpeng Xing, Jie Chen†",
    "authorSource": "https://doi.org/10.1145/3503161.3547795",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://scholars.hkbu.edu.hk/en/publications/mvsplenoctree-fast-and-generic-reconstruction-of-radiance-fields-/",
    "roleEvidence": "institutional_record"
  },
  {
    "match": "Temporal-MPI: Enabling Multi-Plane Images for Dynamic Scene Modelling via Temporal Basis Learning",
    "names": [
      "Wenpeng Xing",
      "Jie Chen"
    ],
    "equal": [],
    "corresponding": [
      "Jie Chen"
    ],
    "authors": "Wenpeng Xing, Jie Chen†",
    "authorSource": "https://doi.org/10.1007/978-3-031-19784-0_19",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136750321.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "Nex+: Novel View Synthesis with Neural Regularisation over Multi-Plane Images",
    "names": [
      "Wenpeng Xing",
      "Jie Chen"
    ],
    "equal": [],
    "corresponding": [
      "Jie Chen"
    ],
    "authors": "Wenpeng Xing, Jie Chen†",
    "authorSource": "https://doi.org/10.1109/ICASSP43922.2022.9746938",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://scholars.hkbu.edu.hk/en/publications/nex-novel-view-synthesis-with-neural-rregularisation-over-multi-p/",
    "roleEvidence": "institutional_record"
  },
  {
    "match": "FIDES: Faithful Inference via Deep Evidence Signals for Retrieval-Memory Conflict in RAG",
    "names": [
      "Zhe Yu",
      "Wenpeng Xing",
      "Tiancheng Zhao",
      "Mohan Li",
      "Changting Lin",
      "Meng Han"
    ],
    "equal": [
      "Zhe Yu",
      "Wenpeng Xing"
    ],
    "corresponding": [
      "Wenpeng Xing",
      "Meng Han"
    ],
    "authors": "Zhe Yu*, Wenpeng Xing*†, Tiancheng Zhao, Mohan Li, Changting Lin, Meng Han†",
    "authorSource": "https://aclanthology.org/2026.emnlp-main.1772/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2026.emnlp-main.1772.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "TriLens: Per-Layer Logit-Lens Entropy for White-Box Hallucination Detection",
    "names": [
      "Bohan Yang",
      "Yijun Gong",
      "Zhi Zhang",
      "Ge Zhang",
      "Wenpeng Xing",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Wenpeng Xing"
    ],
    "authors": "Bohan Yang, Yijun Gong, Zhi Zhang, Ge Zhang, Wenpeng Xing†, Meng Han",
    "authorSource": "https://aclanthology.org/2026.findings-emnlp.1803/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2026.findings-emnlp.1803.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "Parameter Localization and Relearning for Safety Disalignment in Large Language Models",
    "names": [
      "Yi Zhou",
      "Wenpeng Xing",
      "Changting Lin",
      "Dezhang Kong",
      "Chunqiang Hu",
      "Meng Han"
    ],
    "equal": [
      "Yi Zhou",
      "Wenpeng Xing"
    ],
    "corresponding": [],
    "authors": "Yi Zhou*, Wenpeng Xing*, Changting Lin, Dezhang Kong, Chunqiang Hu, Meng Han",
    "authorSource": "https://doi.org/10.1109/ICASSP55912.2026.11463981",
    "authorEvidence": "publisher_deposit",
    "roleSource": null,
    "roleEvidence": "final_fulltext_unavailable"
  },
  {
    "match": "Distill To Detect: Amplifying Anomalies in Backdoor Models through Knowledge Distillation",
    "names": [
      "Chang Hu",
      "Xuyang Teng",
      "Wenpeng Xing",
      "Han Chen",
      "Chenhao Ye",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Chang Hu, Xuyang Teng, Wenpeng Xing, Han Chen, Chenhao Ye, Meng Han",
    "authorSource": "https://doi.org/10.1109/ICASSP49660.2025.10888729",
    "authorEvidence": "publisher_deposit",
    "roleSource": null,
    "roleEvidence": "final_fulltext_unavailable"
  },
  {
    "match": "IDE: A Multi-Agent-Driven Iterative Framework for Dynamic Evaluation of LLMs",
    "names": [
      "Xin Tong",
      "Bo Jin",
      "Jingya Wang",
      "Wenpeng Xing",
      "Tian Xia",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Xin Tong, Bo Jin, Jingya Wang, Wenpeng Xing, Tian Xia, Meng Han",
    "authorSource": "https://doi.org/10.1109/ICASSP49660.2025.10890123",
    "authorEvidence": "publisher_deposit",
    "roleSource": null,
    "roleEvidence": "final_fulltext_unavailable"
  },
  {
    "match": "MEraser: An Effective Fingerprint Erasure Approach for Large Language Models",
    "names": [
      "Jingxuan Zhang",
      "Zhenhua Xu",
      "Rui Hu",
      "Wenpeng Xing",
      "Xuhong Zhang",
      "Meng Han"
    ],
    "equal": [
      "Jingxuan Zhang",
      "Zhenhua Xu"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Jingxuan Zhang*, Zhenhua Xu*, Rui Hu, Wenpeng Xing, Xuhong Zhang, Meng Han†",
    "authorSource": "https://aclanthology.org/2025.acl-long.1455/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2025.acl-long.1455.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "KINGUARD: Hierarchical Kinship-Aware Fingerprinting to Defend Against Large Language Model Stealing",
    "names": [
      "Zhenhua Xu",
      "Xiaoning Tian",
      "Wenjun Zeng",
      "Wenpeng Xing",
      "Tianliang Lu",
      "Gaolei Li",
      "Chaochao Chen",
      "Meng Han"
    ],
    "equal": [
      "Zhenhua Xu",
      "Xiaoning Tian"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhenhua Xu*, Xiaoning Tian*, Wenjun Zeng, Wenpeng Xing, Tianliang Lu, Gaolei Li, Chaochao Chen, Meng Han†",
    "authorSource": "https://doi.org/10.1109/ICASSP55912.2026.11461731",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://arxiv.org/pdf/2601.12986",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "FORGETMARK: Stealthy Fingerprint Embedding via Targeted Unlearning in Language Models",
    "names": [
      "Zhenhua Xu",
      "Haobo Zhang",
      "Zhebo Wang",
      "Qichen Liu",
      "Haitao Xu",
      "Wenpeng Xing",
      "Meng Han"
    ],
    "equal": [
      "Zhenhua Xu",
      "Haobo Zhang"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhenhua Xu*, Haobo Zhang*, Zhebo Wang, Qichen Liu, Haitao Xu, Wenpeng Xing, Meng Han†",
    "authorSource": "https://doi.org/10.1109/ICASSP55912.2026.11464391",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://arxiv.org/pdf/2601.08189",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "ICPO: Illocution-Calibrated Policy Optimization for Multi-Turn Conversation",
    "names": [
      "Zhebo Wang",
      "Xiaohu Mu",
      "Zijie Zhou",
      "Mohan Li",
      "Wenpeng Xing",
      "Dezhang Kong",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Dezhang Kong",
      "Meng Han"
    ],
    "authors": "Zhebo Wang, Xiaohu Mu, Zijie Zhou, Mohan Li, Wenpeng Xing, Dezhang Kong†, Meng Han†",
    "authorSource": "https://doi.org/10.1109/ICASSP55912.2026.11462691",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://arxiv.org/pdf/2601.15330",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "Spectral Logit Sculpting: Adaptive Low-Rank Logit Transformation for Controlled Text Generation",
    "names": [
      "Jin Li",
      "Zhebo Wang",
      "Tianliang Lu",
      "Mohan Li",
      "Wenpeng Xing",
      "Meng Han"
    ],
    "equal": [
      "Jin Li",
      "Zhebo Wang"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Jin Li*, Zhebo Wang*, Tianliang Lu, Mohan Li, Wenpeng Xing, Meng Han†",
    "authorSource": "https://doi.org/10.1109/ICASSP55912.2026.11462637",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://arxiv.org/pdf/2509.25204",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "Composition Collapse: Stable Factual Knowledge Does Not Imply Compositional Reasoning",
    "names": [
      "Zhe Yu",
      "Wenpeng Xing",
      "Yunzhao Wei",
      "Jie Chen",
      "Hongzhi Wang",
      "Xuyang Teng",
      "Meng Han"
    ],
    "equal": [
      "Zhe Yu",
      "Wenpeng Xing"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhe Yu*, Wenpeng Xing*, Yunzhao Wei, Jie Chen, Hongzhi Wang, Xuyang Teng, Meng Han†",
    "authorSource": "https://aclanthology.org/2026.findings-emnlp.1411/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2026.findings-emnlp.1411.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "SRAF: Stealthy and Robust Adversarial Fingerprint for Copyright Verification of Large Language Models",
    "names": [
      "Zhebo Wang",
      "Zhenhua Xu",
      "Maike Li",
      "Xilong Cheng",
      "Wenpeng Xing",
      "Chunqiang Hu",
      "Chen Zhi",
      "Meng Han"
    ],
    "equal": [
      "Zhebo Wang",
      "Zhenhua Xu"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhebo Wang*, Zhenhua Xu*, Maike Li, Xilong Cheng, Wenpeng Xing, Chunqiang Hu, Chen Zhi, Meng Han†",
    "authorSource": "https://aclanthology.org/2026.emnlp-main.543/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2026.emnlp-main.543.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "DECENT: Distribution-aware Prototypical Calibration with Fine-grained Voting for VLM Misclassification Detection",
    "names": [
      "Yijun Gong",
      "Bohan Yang",
      "Zhi Zhang",
      "Yupeng Qin",
      "Wenpeng Xing",
      "Changting Lin",
      "Meng Han",
      "Ziyue Qiao",
      "Xiao Luo"
    ],
    "equal": [],
    "corresponding": [
      "Ziyue Qiao"
    ],
    "authors": "Yijun Gong, Bohan Yang, Zhi Zhang, Yupeng Qin, Wenpeng Xing, Changting Lin, Meng Han, Ziyue Qiao†, Xiao Luo",
    "authorSource": "https://aclanthology.org/2026.emnlp-main.1665/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2026.emnlp-main.1665.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "TTS-Guard: Black-Box Ownership Verification of Text-to-Speech Models via Adaptive Adversarial Speaker-Pair Fingerprints",
    "names": [
      "Xubin Yue",
      "Zhenhua Xu",
      "Zhebo Wang",
      "Mengting Li",
      "Zijie Zhou",
      "Wenpeng Xing",
      "Dezhang Kong",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Dezhang Kong",
      "Meng Han"
    ],
    "authors": "Xubin Yue, Zhenhua Xu, Zhebo Wang, Mengting Li, Zijie Zhou, Wenpeng Xing, Dezhang Kong†, Meng Han†",
    "authorSource": "https://aclanthology.org/2026.findings-emnlp.236/",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://aclanthology.org/2026.findings-emnlp.236.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "ZK-FPE: Blockchain-Verifiable Model Fingerprinting with Zero-Knowledge Privacy for Ownership Attribution",
    "names": [
      "Zhiguo Ma",
      "Zhe Yu",
      "Wenpeng Xing",
      "Yourong Chen",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Zhiguo Ma, Zhe Yu, Wenpeng Xing, Yourong Chen, Meng Han",
    "authorSource": "https://doi.org/10.1145/3833142.3833188",
    "authorEvidence": "publisher_deposit",
    "roleSource": "https://lory7c.github.io/files/zkfpe.pdf",
    "roleEvidence": "not_explicit"
  },
  {
    "match": "EverTracer: Hunting Stolen Large Language Models via Stealthy and Robust Probabilistic Fingerprint",
    "names": [
      "Zhenhua Xu",
      "Meng Han",
      "Wenpeng Xing"
    ],
    "equal": [],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhenhua Xu, Meng Han†, Wenpeng Xing",
    "authorSource": "https://aclanthology.org/2025.emnlp-main.358/",
    "authorEvidence": "publisher_metadata",
    "roleSource": "https://aclanthology.org/2025.emnlp-main.358.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "PREE: Towards Harmless and Adaptive Fingerprint Editing in Large Language Models via Knowledge Prefix Enhancement",
    "names": [
      "Xubin Yue",
      "Zhenhua Xu",
      "Wenpeng Xing",
      "Jiahui Yu",
      "Mohan Li",
      "Meng Han"
    ],
    "equal": [
      "Xubin Yue",
      "Zhenhua Xu"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Xubin Yue*, Zhenhua Xu*, Wenpeng Xing, Jiahui Yu, Mohan Li, Meng Han†",
    "authorSource": "https://aclanthology.org/2025.findings-emnlp.204/",
    "authorEvidence": "publisher_metadata",
    "roleSource": "https://aclanthology.org/2025.findings-emnlp.204.pdf",
    "roleEvidence": "published_pdf"
  },
  {
    "match": "UniTrust: A Context-Aware Trust Hypercube for Decentralized Reputation Management",
    "names": [
      "Zhiguo Ma",
      "Borui Yu",
      "Wenpeng Xing",
      "Changting Lin",
      "Yourong Chen",
      "Liyuan Liu",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Zhiguo Ma, Borui Yu, Wenpeng Xing, Changting Lin, Yourong Chen, Liyuan Liu, Meng Han",
    "authorSource": "https://ieeexplore.ieee.org/document/11664940/",
    "authorEvidence": "publisher_metadata",
    "roleSource": null,
    "roleEvidence": "not_verified"
  },
  {
    "match": "A Signature-Authenticated Trust Evaluation Framework for Multi-Source Off-Chain Data Aggregation",
    "names": [
      "Meng Han",
      "Zhi Zhang",
      "Yiqun Zheng",
      "Keyang He",
      "Wenpeng Xing",
      "Yifeng Zhang",
      "Changting Lin",
      "Yourong Chen"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Meng Han, Zhi Zhang, Yiqun Zheng, Keyang He, Wenpeng Xing, Yifeng Zhang, Changting Lin, Yourong Chen",
    "authorSource": "https://ieeexplore.ieee.org/document/11664938/",
    "authorEvidence": "publisher_metadata",
    "roleSource": null,
    "roleEvidence": "not_verified"
  },
  {
    "match": "CTAG: Context-Aware Trust Graph Algebra for Multi-Level Trust Evaluation in Heterogeneous On-Chain Social Networks",
    "names": [
      "Zhiguo Ma",
      "Enqi Cai",
      "Wenpeng Xing",
      "Mingyuan Yan",
      "Liyuan Liu",
      "Meng Han",
      "Yourong Chen"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Zhiguo Ma, Enqi Cai, Wenpeng Xing, Mingyuan Yan, Liyuan Liu, Meng Han, Yourong Chen",
    "authorSource": "https://ieeexplore.ieee.org/document/11664978/",
    "authorEvidence": "publisher_metadata",
    "roleSource": null,
    "roleEvidence": "not_verified"
  },
  {
    "match": "From Refusal to Developmental Alignment: Reimagining Safety for Children and Adolescents in Large Language Models",
    "names": [
      "W. Xing",
      "L. Wei",
      "E. Cai",
      "J. Chen",
      "M. Li",
      "C. Lin",
      "M. Han"
    ],
    "equal": [
      "W. Xing",
      "L. Wei",
      "E. Cai",
      "J. Chen"
    ],
    "corresponding": [],
    "authors": "W. Xing*, L. Wei*, E. Cai*, J. Chen*, M. Li, C. Lin, M. Han",
    "authorSource": null,
    "authorEvidence": "unpublished_cv",
    "roleSource": null,
    "roleEvidence": "unpublished_cv_only"
  },
  {
    "match": "LatentAudit: Real-Time White-Box Faithfulness Monitoring for Retrieval-Augmented Generation with Verifiable Deployment",
    "names": [
      "Zhe Yu",
      "Wenpeng Xing",
      "Meng Han"
    ],
    "equal": [
      "Zhe Yu",
      "Wenpeng Xing"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhe Yu*, Wenpeng Xing*, Meng Han†",
    "authorSource": "https://arxiv.org/abs/2604.05358",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2604.05358",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "The Attribution Blind Spot: Detecting When Language Models Rely on Memory Rather Than Retrieved Context",
    "names": [
      "Zhe Yu",
      "Wenpeng Xing",
      "Yunzhao Wei",
      "Bo Yang",
      "Chen Ye",
      "Gaolei Li",
      "Meng Han"
    ],
    "equal": [
      "Zhe Yu",
      "Wenpeng Xing"
    ],
    "corresponding": [],
    "authors": "Zhe Yu*, Wenpeng Xing*, Yunzhao Wei, Bo Yang, Chen Ye, Gaolei Li, Meng Han",
    "authorSource": "https://arxiv.org/abs/2605.26778",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2605.26778",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "Cordon-MAS: Defending RAG against Knowledge Poisoning via Information-Flow Control",
    "names": [
      "Zhe Yu",
      "Wenpeng Xing",
      "Gaolei Li",
      "Shuguang Xiong",
      "Hongzhi Wang",
      "Xuyang Teng",
      "Meng Han"
    ],
    "equal": [
      "Zhe Yu",
      "Wenpeng Xing"
    ],
    "corresponding": [],
    "authors": "Zhe Yu*, Wenpeng Xing*, Gaolei Li, Shuguang Xiong, Hongzhi Wang, Xuyang Teng, Meng Han",
    "authorSource": "https://arxiv.org/abs/2605.26754",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2605.26754",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "Detecting Is Not Resolving: The Monitoring Control Gap in Retrieval Augmented LLMs",
    "names": [
      "Zhe Yu",
      "Wenpeng Xing",
      "Chen Ye",
      "Xuyang Teng",
      "Bo Yang",
      "Changting Lin",
      "Meng Han"
    ],
    "equal": [
      "Zhe Yu",
      "Wenpeng Xing"
    ],
    "corresponding": [],
    "authors": "Zhe Yu*, Wenpeng Xing*, Chen Ye, Xuyang Teng, Bo Yang, Changting Lin, Meng Han",
    "authorSource": "https://arxiv.org/abs/2605.27157",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2605.27157",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "DISF: Detecting Hallucinations in Retrieval-Augmented Generation via Dual-path Internal State Forcing Framework",
    "names": [
      "Zhe Yu",
      "Wenpeng Xing",
      "Wenjie Luo",
      "Weize Xu",
      "Lingtong Huang",
      "Yourong Chen",
      "Changting Lin",
      "Meng Han"
    ],
    "equal": [
      "Zhe Yu",
      "Wenpeng Xing"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhe Yu*, Wenpeng Xing*, Wenjie Luo, Weize Xu, Lingtong Huang, Yourong Chen, Changting Lin, Meng Han†",
    "authorSource": "https://lory7c.github.io/files/disfcr.pdf",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://lory7c.github.io/files/disfcr.pdf",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "From Retinal Evidence to Safe Decisions: RETINA-SAFE and ECRT for Hallucination Risk Triage in Medical LLMs",
    "names": [
      "Zhe Yu",
      "Wenpeng Xing",
      "Meng Han"
    ],
    "equal": [
      "Zhe Yu",
      "Wenpeng Xing"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhe Yu*, Wenpeng Xing*, Meng Han†",
    "authorSource": "https://arxiv.org/abs/2604.05348",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2604.05348",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "Beyond Accuracy: A Tri-Dimensional Behavioral Stress Test for Uncovering Safety Risks in Small Medical LLMs",
    "names": [
      "Z. Fu",
      "W. Xing",
      "M. Han"
    ],
    "equal": [
      "Z. Fu",
      "W. Xing"
    ],
    "corresponding": [],
    "authors": "Z. Fu*, W. Xing*, M. Han",
    "authorSource": null,
    "authorEvidence": "unpublished_cv",
    "roleSource": null,
    "roleEvidence": "unpublished_cv_only"
  },
  {
    "match": "HGMF: A Hierarchical Gaussian Mixture Framework for Scalable Tool Invocation by Large Language Model",
    "names": [
      "Wenpeng Xing",
      "Zhipeng Chen",
      "Changting Lin",
      "Meng Han"
    ],
    "equal": [
      "Wenpeng Xing",
      "Zhipeng Chen"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Wenpeng Xing*, Zhipeng Chen*, Changting Lin, Meng Han†",
    "authorSource": "https://arxiv.org/abs/2508.07602v2",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2508.07602",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "UW-3DGS: Underwater 3D Reconstruction with Physics-Aware Gaussian Splatting",
    "names": [
      "Wenpeng Xing",
      "Jie Chen",
      "Zaifeng Yang",
      "Changting Lin",
      "Jianfeng Dong",
      "Chaochao Chen",
      "Xun Zhou",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [],
    "authors": "Wenpeng Xing, Jie Chen, Zaifeng Yang, Changting Lin, Jianfeng Dong, Chaochao Chen, Xun Zhou, Meng Han",
    "authorSource": "https://arxiv.org/abs/2508.06169",
    "authorEvidence": "public_manuscript",
    "roleSource": null,
    "roleEvidence": "not_explicit"
  },
  {
    "match": "CoDe-NeRF: Neural Rendering via Dynamic Coefficient Decomposition",
    "names": [
      "Wenpeng Xing",
      "Jie Chen",
      "Zaifeng Yang",
      "Tiancheng Zhao",
      "Gaolei Li",
      "Changting Lin",
      "Yike Guo",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Jie Chen"
    ],
    "authors": "Wenpeng Xing, Jie Chen†, Zaifeng Yang, Tiancheng Zhao, Gaolei Li, Changting Lin, Yike Guo, Meng Han",
    "authorSource": "https://arxiv.org/abs/2508.06632",
    "authorEvidence": "public_manuscript",
    "roleSource": null,
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "Fp-vec: Fingerprinting Large Language Models via Efficient Vector Addition",
    "names": [
      "Zhenhua Xu",
      "Qichen Liu",
      "Zhebo Wang",
      "Wenpeng Xing",
      "Dezhang Kong",
      "Mohan Li",
      "Meng Han"
    ],
    "equal": [
      "Zhenhua Xu",
      "Qichen Liu"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zhenhua Xu*, Qichen Liu*, Zhebo Wang, Wenpeng Xing, Dezhang Kong, Mohan Li, Meng Han†",
    "authorSource": "https://arxiv.org/abs/2409.08846v3",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2409.08846v3",
    "roleEvidence": "preprint_pdf"
  },
  {
    "match": "Gentel-safe: A Unified Benchmark and Shielding Framework for Defending Against Prompt Injection Attacks",
    "names": [
      "Rongchang Li",
      "Minjie Chen",
      "Chang Hu",
      "Han Chen",
      "Wenpeng Xing",
      "Meng Han"
    ],
    "equal": [],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Rongchang Li, Minjie Chen, Chang Hu, Han Chen, Wenpeng Xing, Meng Han†",
    "authorSource": "https://arxiv.org/abs/2409.19521",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2409.19521",
    "roleEvidence": "preprint_or_manuscript"
  },
  {
    "match": "MO-RiskVAE: A Multi-Omics Variational Autoencoder for Survival Risk Modeling in Multiple Myeloma",
    "names": [
      "Zixuan Chen",
      "Heng Zhang",
      "YuPeng Qin",
      "WenPeng Xing",
      "Qiang Wang",
      "Da Wang",
      "Changting Lin",
      "Meng Han"
    ],
    "equal": [
      "Zixuan Chen",
      "Heng Zhang"
    ],
    "corresponding": [
      "Meng Han"
    ],
    "authors": "Zixuan Chen*, Heng Zhang*, YuPeng Qin, WenPeng Xing, Qiang Wang, Da Wang, Changting Lin, Meng Han†",
    "authorSource": "https://arxiv.org/abs/2604.06267",
    "authorEvidence": "public_manuscript",
    "roleSource": "https://arxiv.org/pdf/2604.06267",
    "roleEvidence": "preprint_or_manuscript"
  }
];
  window.AUTHOR_ROLE_AUDIT = records;
  Object.values(window.PAPERS).flat().forEach(function (paper) {
    var record = records.find(function (r) { return r.match === paper.title; });
    if (!record) throw new Error('Missing authorship record: ' + paper.title);
    var before = paper.authors;
    paper.authors = record.authors;
    paper.authorship = record;
    if (paper.cite.startsWith(before)) paper.cite = paper.authors + paper.cite.slice(before.length);
  });
})();
