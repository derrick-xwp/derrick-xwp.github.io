/* Publication metadata checked against publisher deposits, proceedings and archives.
 * Updated 2026-12-24. Author names and contribution markers are preserved.
 */
(function () {
  'use strict';
  var records = [
  {
    "match": "Latent Fusion Jailbreak: Blending Harmful and Harmless Representations to Elicit Unsafe Large Language Model Outputs",
    "kind": "journal",
    "year": 2026,
    "venue": "IEEE Transactions on Neural Networks and Learning Systems (TNNLS)",
    "status": "accepted",
    "sources": [
      "https://arxiv.org/abs/2508.10029"
    ],
    "arxiv": "2508.10029",
    "url": "https://arxiv.org/abs/2508.10029",
    "note": "Acceptance confirmed by the author; no final journal DOI, volume or pagination located."
  },
  {
    "match": "Towards Robust and Secure Embodied AI: A Survey on Vulnerabilities and Attacks",
    "kind": "journal",
    "year": 2026,
    "venue": "ACM Computing Surveys",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1145/3806048",
      "https://dblp.org/rec/journals/csur/XingLLH26.html"
    ],
    "doi": "10.1145/3806048",
    "url": "https://doi.org/10.1145/3806048",
    "volume": "58",
    "issue": "12",
    "pages": "312:1–312:36",
    "article": "312"
  },
  {
    "match": "Robust Local Light Field Synthesis via Occlusion-aware Sampling and Deep Visual Feature Fusion",
    "kind": "journal",
    "year": 2023,
    "venue": "Machine Intelligence Research",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1007/s11633-022-1381-9"
    ],
    "doi": "10.1007/s11633-022-1381-9",
    "url": "https://doi.org/10.1007/s11633-022-1381-9",
    "volume": "20",
    "issue": "3",
    "pages": "408–420"
  },
  {
    "match": "Scale-Consistent Fusion: from Heterogeneous Local Sampling to Global Immersive Rendering",
    "kind": "journal",
    "year": 2022,
    "venue": "IEEE Transactions on Image Processing",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=Scale-Consistent+Fusion%3A+from+Heterogeneous+Local+Sampling+to+Global+Immersive+Rendering&rows=3"
    ],
    "doi": "10.1109/TIP.2022.3205745",
    "url": "https://doi.org/10.1109/TIP.2022.3205745",
    "volume": "31",
    "pages": "6109–6123"
  },
  {
    "match": "EmbedGuard: Hierarchical concept detection and embedding steering for safe text-to-image generation",
    "kind": "journal",
    "year": 2027,
    "venue": "Neurocomputing",
    "status": "published",
    "sources": [
      "https://www.sciencedirect.com/science/article/pii/S0925231226026603",
      "https://api.crossref.org/works/10.1016/j.neucom.2026.135262"
    ],
    "doi": "10.1016/j.neucom.2026.135262",
    "url": "https://www.sciencedirect.com/science/article/pii/S0925231226026603",
    "volume": "708",
    "article": "135262"
  },
  {
    "match": "Dynamic Communication and Perception of Cyber Risk: Evidence from Big Data in Media",
    "kind": "journal",
    "year": 2021,
    "venue": "Computers in Human Behavior",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=Dynamic+Communication+and+Perception+of+Cyber+Risk%3A+Evidence+from+Big+Data+in+Media&rows=3"
    ],
    "doi": "10.1016/j.chb.2021.106851",
    "url": "https://doi.org/10.1016/j.chb.2021.106851",
    "volume": "122",
    "pages": null,
    "article": "106851"
  },
  {
    "match": "InSty: A Robust Multi-Level Cross-Granularity Fingerprint Embedding Algorithm for Multi-Turn Dialogue in Large Language Models",
    "kind": "journal",
    "year": 2025,
    "venue": "SCIENTIA SINICA Informationis",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1360/SSI-2025-0022",
      "https://scis.scichina.com/ssi-wlrx.html"
    ],
    "doi": "10.1360/SSI-2025-0022",
    "url": "https://doi.org/10.1360/SSI-2025-0022",
    "volume": "55",
    "issue": "8",
    "pages": "1906–1924"
  },
  {
    "match": "IDCNet: Image Decomposition and Cross-view Distillation for Generalizable Deepfake Detection",
    "kind": "journal",
    "year": 2025,
    "venue": "IEEE Transactions on Information Forensics and Security",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1109/TIFS.2025.3593353"
    ],
    "doi": "10.1109/TIFS.2025.3593353",
    "url": "https://doi.org/10.1109/TIFS.2025.3593353",
    "volume": "20",
    "pages": "8373–8386"
  },
  {
    "match": "Silencing the Guardrails: Inference-Time Jailbreaking via Dynamic Contextual Representation Ablation",
    "kind": "conference",
    "year": 2026,
    "venue": "Findings of the Association for Computational Linguistics: ACL 2026",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2026.findings-acl.211/"
    ],
    "pages": "4321–4334",
    "location": "San Diego, California, United States",
    "doi": "10.18653/v1/2026.findings-acl.211",
    "url": "https://aclanthology.org/2026.findings-acl.211/"
  },
  {
    "match": "MCP-Guard: A Defense Framework for Model Context Protocol Integrity in Large Language Model Applications",
    "kind": "conference",
    "year": 2026,
    "venue": "Findings of the Association for Computational Linguistics: ACL 2026",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2026.findings-acl.240/"
    ],
    "pages": "4877–4889",
    "location": "San Diego, California, United States",
    "doi": "10.18653/v1/2026.findings-acl.240",
    "url": "https://aclanthology.org/2026.findings-acl.240/",
    "title": "MCP-Guard: A Multi-Stage Defense-in-Depth Framework for Securing Model Context Protocol in Agentic AI"
  },
  {
    "match": "NCDI-Diffusion: Neural Contextual and Directional Inversion to Diffusion Models for Novel View Synthesis",
    "kind": "conference",
    "year": 2025,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1109/ICASSP49660.2025.10889871"
    ],
    "doi": "10.1109/ICASSP49660.2025.10889871",
    "url": "https://doi.org/10.1109/ICASSP49660.2025.10889871",
    "pages": "1–5",
    "location": "Hyderabad, India",
    "title": "NCDI-Diffusion: Neural Contextual and Directional Inversion for Novel View Synthesis through Diffusion Models"
  },
  {
    "match": "SproutBench: A Benchmark for Safe and Ethical Large Language Models for Youth",
    "kind": "conference",
    "year": 2026,
    "venue": "AAAI Workshop on Language Models for Underserved Communities (LM4UC)",
    "status": "workshop",
    "sources": [
      "https://lm4uc.github.io/2026/",
      "https://openreview.net/forum?id=xSw9HhyRw9"
    ],
    "location": "Singapore",
    "date": "27 January 2026",
    "url": "https://openreview.net/forum?id=xSw9HhyRw9",
    "note": "Official workshop lists the paper; no proceedings pagination or DOI located. The previous 2025 entry was the manuscript year."
  },
  {
    "match": "CasTensoRF: Cascaded Tensorial Radiance Fields for Novel View Synthesis",
    "kind": "conference",
    "year": 2023,
    "venue": "Proceedings of the IEEE International Conference on Multimedia and Expo (ICME)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=CasTensoRF%3A+Cascaded+Tensorial+Radiance+Fields+for+Novel+View+Synthesis&rows=3"
    ],
    "doi": "10.1109/ICME55011.2023.00373",
    "url": "https://doi.org/10.1109/ICME55011.2023.00373",
    "pages": "2183–2188",
    "location": "Brisbane, Australia"
  },
  {
    "match": "IRCasTRF: Inverse Rendering by Optimizing Cascaded Tensorial Radiance Fields, Lighting, and Materials from Multi-view Images",
    "kind": "conference",
    "year": 2023,
    "venue": "Proceedings of the 31st ACM International Conference on Multimedia (ACM MM)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1145/3581783.3612010"
    ],
    "doi": "10.1145/3581783.3612010",
    "url": "https://doi.org/10.1145/3581783.3612010",
    "pages": "2644–2653",
    "location": "Ottawa, ON, Canada"
  },
  {
    "match": "MVSPlenOctree: Fast and Generic Reconstruction of Radiance Fields in PlenOctree from Multi-view Stereo",
    "kind": "conference",
    "year": 2022,
    "venue": "Proceedings of the 30th ACM International Conference on Multimedia (ACM MM)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1145/3503161.3547795"
    ],
    "doi": "10.1145/3503161.3547795",
    "url": "https://doi.org/10.1145/3503161.3547795",
    "pages": "5114–5122",
    "location": "Lisbon, Portugal"
  },
  {
    "match": "Temporal-MPI: Enabling Multi-Plane Images for Dynamic Scene Modelling via Temporal Basis Learning",
    "kind": "conference",
    "year": 2022,
    "venue": "Computer Vision – ECCV 2022, Part XV",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1007/978-3-031-19784-0_19",
      "https://link.springer.com/chapter/10.1007/978-3-031-19784-0_19"
    ],
    "doi": "10.1007/978-3-031-19784-0_19",
    "url": "https://doi.org/10.1007/978-3-031-19784-0_19",
    "pages": "323–338",
    "series": "Lecture Notes in Computer Science, vol. 13675",
    "location": "Tel Aviv, Israel"
  },
  {
    "match": "Nex+: Novel View Synthesis with Neural Regularisation over Multi-Plane Images",
    "kind": "conference",
    "year": 2022,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1109/ICASSP43922.2022.9746938"
    ],
    "doi": "10.1109/ICASSP43922.2022.9746938",
    "url": "https://doi.org/10.1109/ICASSP43922.2022.9746938",
    "pages": "1581–1585",
    "location": "Singapore"
  },
  {
    "match": "FIDES: Faithful Inference via Deep Evidence Signals for Retrieval-Memory Conflict in RAG",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2026.emnlp-main.1772/"
    ],
    "pages": "40386–40405",
    "location": "Budapest, Hungary",
    "doi": "10.18653/2026.emnlp-main.1772",
    "url": "https://aclanthology.org/2026.emnlp-main.1772/"
  },
  {
    "match": "TriLens: Per-Layer Logit-Lens Entropy for White-Box Hallucination Detection",
    "kind": "conference",
    "year": 2026,
    "venue": "Findings of the Association for Computational Linguistics: EMNLP 2026",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2026.findings-emnlp.1803/"
    ],
    "pages": "38536–38553",
    "location": "Budapest, Hungary",
    "doi": "10.18653/2026.findings-emnlp.1803",
    "url": "https://aclanthology.org/2026.findings-emnlp.1803/"
  },
  {
    "match": "Parameter Localization and Relearning for Safety Disalignment in Large Language Models",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=Parameter+Localization+and+Relearning+for+Safety+Disalignment+in+Large+Language+Models&rows=3"
    ],
    "doi": "10.1109/ICASSP55912.2026.11463981",
    "url": "https://doi.org/10.1109/ICASSP55912.2026.11463981",
    "pages": "3461–3465",
    "location": "Barcelona, Spain"
  },
  {
    "match": "Distill To Detect: Amplifying Anomalies in Backdoor Models through Knowledge Distillation",
    "kind": "conference",
    "year": 2025,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=Distill+To+Detect%3A+Amplifying+Anomalies+in+Backdoor+Models+through+Knowledge+Distillation&rows=3"
    ],
    "doi": "10.1109/ICASSP49660.2025.10888729",
    "url": "https://doi.org/10.1109/ICASSP49660.2025.10888729",
    "pages": "1–5",
    "location": "Hyderabad, India"
  },
  {
    "match": "IDE: A Multi-Agent-Driven Iterative Framework for Dynamic Evaluation of LLMs",
    "kind": "conference",
    "year": 2025,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=IDE%3A+A+Multi-Agent-Driven+Iterative+Framework+for+Dynamic+Evaluation+of+LLMs&rows=3"
    ],
    "doi": "10.1109/ICASSP49660.2025.10890123",
    "url": "https://doi.org/10.1109/ICASSP49660.2025.10890123",
    "pages": "1–5",
    "location": "Hyderabad, India"
  },
  {
    "match": "MEraser: An Effective Fingerprint Erasure Approach for Large Language Models",
    "kind": "conference",
    "year": 2025,
    "venue": "Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2025.acl-long.1455/"
    ],
    "pages": "30136–30153",
    "location": "Vienna, Austria",
    "doi": "10.18653/v1/2025.acl-long.1455",
    "url": "https://aclanthology.org/2025.acl-long.1455/"
  },
  {
    "match": "KINGUARD: Hierarchical Kinship-Aware Fingerprinting to Defend Against Large Language Model Stealing",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=KINGUARD%3A+Hierarchical+Kinship-Aware+Fingerprinting+to+Defend+Against+Large+Language+Model+Stealing&rows=3"
    ],
    "doi": "10.1109/ICASSP55912.2026.11461731",
    "url": "https://doi.org/10.1109/ICASSP55912.2026.11461731",
    "pages": "13977–13981",
    "location": "Barcelona, Spain"
  },
  {
    "match": "FORGETMARK: Stealthy Fingerprint Embedding via Targeted Unlearning in Language Models",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1109/ICASSP55912.2026.11464391"
    ],
    "doi": "10.1109/ICASSP55912.2026.11464391",
    "url": "https://doi.org/10.1109/ICASSP55912.2026.11464391",
    "pages": "13912–13916",
    "location": "Barcelona, Spain"
  },
  {
    "match": "ICPO: Illocution-Calibrated Policy Optimization for Multi-Turn Conversation",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=ICPO%3A+Illocution-Calibrated+Policy+Optimization+for+Multi-Turn+Conversation&rows=3"
    ],
    "doi": "10.1109/ICASSP55912.2026.11462691",
    "url": "https://doi.org/10.1109/ICASSP55912.2026.11462691",
    "pages": "16917–16921",
    "location": "Barcelona, Spain"
  },
  {
    "match": "Spectral Logit Sculpting: Adaptive Low-Rank Logit Transformation for Controlled Text Generation",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works/10.1109/ICASSP55912.2026.11462637"
    ],
    "doi": "10.1109/ICASSP55912.2026.11462637",
    "url": "https://doi.org/10.1109/ICASSP55912.2026.11462637",
    "pages": "17247–17251",
    "location": "Barcelona, Spain"
  },
  {
    "match": "Composition Collapse: Stable Factual Knowledge Does Not Imply Compositional Reasoning",
    "kind": "conference",
    "year": 2026,
    "venue": "Findings of the Association for Computational Linguistics: EMNLP 2026",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2026.findings-emnlp.1411/"
    ],
    "pages": "30070–30092",
    "location": "Budapest, Hungary",
    "doi": "10.18653/2026.findings-emnlp.1411",
    "url": "https://aclanthology.org/2026.findings-emnlp.1411/"
  },
  {
    "match": "SRAF: Stealthy and Robust Adversarial Fingerprint for Copyright Verification of Large Language Models",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2026.emnlp-main.543/"
    ],
    "pages": "12496–12515",
    "location": "Budapest, Hungary",
    "doi": "10.18653/2026.emnlp-main.543",
    "url": "https://aclanthology.org/2026.emnlp-main.543/"
  },
  {
    "match": "DECENT: Distribution-aware Prototypical Calibration with Fine-grained Voting for VLM Misclassification Detection",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2026.emnlp-main.1665/"
    ],
    "pages": "37858–37873",
    "location": "Budapest, Hungary",
    "doi": "10.18653/2026.emnlp-main.1665",
    "url": "https://aclanthology.org/2026.emnlp-main.1665/"
  },
  {
    "match": "TTS-Guard: Black-Box Ownership Verification of Text-to-Speech Models via Adaptive Adversarial Speaker-Pair Fingerprints",
    "kind": "conference",
    "year": 2026,
    "venue": "Findings of the Association for Computational Linguistics: EMNLP 2026",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2026.findings-emnlp.236/"
    ],
    "pages": "4958–4973",
    "location": "Budapest, Hungary",
    "doi": "10.18653/2026.findings-emnlp.236",
    "url": "https://aclanthology.org/2026.findings-emnlp.236/"
  },
  {
    "match": "ZK-FPE: Blockchain-Verifiable Model Fingerprinting with Zero-Knowledge Privacy for Ownership Attribution",
    "kind": "conference",
    "year": 2026,
    "venue": "Proceedings of the ACM Turing Award Celebration Conference – China (ACM TURC)",
    "status": "published",
    "sources": [
      "https://api.crossref.org/works?query.title=ZK-FPE%3A+Blockchain-Verifiable+Model+Fingerprinting+with+Zero-Knowledge+Privacy+for+Ownership+Attribution&rows=3"
    ],
    "doi": "10.1145/3833142.3833188",
    "url": "https://doi.org/10.1145/3833142.3833188",
    "pages": "187–193",
    "location": "Hangzhou, China"
  },
  {
    "match": "EverTracer: Hunting Stolen Large Language Models via Stealthy and Robust Probabilistic Fingerprint",
    "kind": "conference",
    "year": 2025,
    "venue": "Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2025.emnlp-main.358/",
      "https://api.crossref.org/works/10.18653/v1/2025.emnlp-main.358"
    ],
    "doi": "10.18653/v1/2025.emnlp-main.358",
    "url": "https://aclanthology.org/2025.emnlp-main.358/",
    "pages": "7008–7031",
    "location": "Suzhou, China"
  },
  {
    "match": "PREE: Towards Harmless and Adaptive Fingerprint Editing in Large Language Models via Knowledge Prefix Enhancement",
    "kind": "conference",
    "year": 2025,
    "venue": "Findings of the Association for Computational Linguistics: EMNLP 2025",
    "status": "published",
    "sources": [
      "https://aclanthology.org/2025.findings-emnlp.204/",
      "https://api.crossref.org/works/10.18653/v1/2025.findings-emnlp.204"
    ],
    "doi": "10.18653/v1/2025.findings-emnlp.204",
    "url": "https://aclanthology.org/2025.findings-emnlp.204/",
    "pages": "3794–3804",
    "location": "Suzhou, China"
  },
  {
    "match": "UniTrust: A Context-Aware Trust Hypercube for Decentralized Reputation Management",
    "kind": "conference",
    "year": 2026,
    "venue": "IEEE International Conference on Software Services Engineering (SSE)",
    "status": "published",
    "sources": [
      "https://ieeexplore.ieee.org/document/11664940/",
      "https://api.crossref.org/works/10.1109/SSE72781.2026.00019"
    ],
    "doi": "10.1109/SSE72781.2026.00019",
    "url": "https://ieeexplore.ieee.org/document/11664940/",
    "location": "Sydney, Australia",
    "pages": "89–98"
  },
  {
    "match": "A Signature-Authenticated Trust Evaluation Framework for Multi-Source Off-Chain Data Aggregation",
    "kind": "conference",
    "year": 2026,
    "venue": "IEEE International Conference on Software Services Engineering (SSE)",
    "status": "published",
    "sources": [
      "https://ieeexplore.ieee.org/document/11664938/",
      "https://api.crossref.org/works/10.1109/SSE72781.2026.00020"
    ],
    "doi": "10.1109/SSE72781.2026.00020",
    "url": "https://ieeexplore.ieee.org/document/11664938/",
    "location": "Sydney, Australia",
    "pages": "99–109"
  },
  {
    "match": "CTAG: Context-Aware Trust Graph Algebra for Multi-Level Trust Evaluation in Heterogeneous On-Chain Social Networks",
    "kind": "conference",
    "year": 2026,
    "venue": "IEEE International Conference on Software Services Engineering (SSE)",
    "status": "published",
    "sources": [
      "https://ieeexplore.ieee.org/document/11664978/",
      "https://api.crossref.org/works/10.1109/SSE72781.2026.00021"
    ],
    "doi": "10.1109/SSE72781.2026.00021",
    "url": "https://ieeexplore.ieee.org/document/11664978/",
    "location": "Sydney, Australia",
    "pages": "110–119"
  },
  {
    "match": "From Refusal to Developmental Alignment: Reimagining Safety for Children and Adolescents in Large Language Models",
    "kind": "preprints",
    "year": 2025,
    "venue": "Unpublished manuscript, under review",
    "status": "unpublished",
    "sources": [],
    "note": "Author confirmed on 2026-12-07 that this manuscript is not publicly released. No venue, pagination or DOI assigned in this bibliography."
  },
  {
    "match": "LatentAudit: Real-Time White-Box Faithfulness Monitoring for Retrieval-Augmented Generation with Verifiable Deployment",
    "kind": "preprints",
    "year": 2026,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2604.05358"
    ],
    "arxiv": "2604.05358",
    "url": "https://arxiv.org/abs/2604.05358",
    "doi": "10.48550/arXiv.2604.05358"
  },
  {
    "match": "The Attribution Blind Spot: Detecting When Language Models Rely on Memory Rather Than Retrieved Context",
    "kind": "preprints",
    "year": 2026,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2605.26778"
    ],
    "arxiv": "2605.26778",
    "url": "https://arxiv.org/abs/2605.26778",
    "doi": "10.48550/arXiv.2605.26778"
  },
  {
    "match": "Cordon-MAS: Defending RAG against Knowledge Poisoning via Information-Flow Control",
    "kind": "preprints",
    "year": 2026,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2605.26754"
    ],
    "arxiv": "2605.26754",
    "url": "https://arxiv.org/abs/2605.26754",
    "doi": "10.48550/arXiv.2605.26754"
  },
  {
    "match": "Detecting Is Not Resolving: The Monitoring Control Gap in Retrieval Augmented LLMs",
    "kind": "preprints",
    "year": 2026,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2605.27157"
    ],
    "arxiv": "2605.27157",
    "url": "https://arxiv.org/abs/2605.27157",
    "doi": "10.48550/arXiv.2605.27157"
  },
  {
    "match": "DISF: Detecting Hallucinations in Retrieval-Augmented Generation via Dual-path Internal State Forcing Framework",
    "kind": "preprints",
    "year": 2026,
    "venue": "Manuscript, under review",
    "status": "manuscript",
    "sources": [
      "https://lory7c.github.io/files/disfcr.pdf"
    ],
    "url": "https://lory7c.github.io/files/disfcr.pdf",
    "note": "Coauthor page claims ACL 2026 acceptance, but no matching official proceedings record or DOI located. CV preprint category retained."
  },
  {
    "match": "From Retinal Evidence to Safe Decisions: RETINA-SAFE and ECRT for Hallucination Risk Triage in Medical LLMs",
    "kind": "preprints",
    "year": 2026,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2604.05348"
    ],
    "arxiv": "2604.05348",
    "url": "https://arxiv.org/abs/2604.05348",
    "doi": "10.48550/arXiv.2604.05348"
  },
  {
    "match": "Beyond Accuracy: A Tri-Dimensional Behavioral Stress Test for Uncovering Safety Risks in Small Medical LLMs",
    "kind": "preprints",
    "year": 2026,
    "venue": "Unpublished manuscript, under review",
    "status": "unpublished",
    "sources": [],
    "note": "Author confirmed on 2026-12-07 that this manuscript is not publicly released. No venue, pagination or DOI assigned in this bibliography."
  },
  {
    "match": "HGMF: A Hierarchical Gaussian Mixture Framework for Scalable Tool Invocation by Large Language Model",
    "kind": "preprints",
    "year": 2025,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2508.07602v2"
    ],
    "arxiv": "2508.07602v2",
    "url": "https://arxiv.org/abs/2508.07602v2",
    "doi": "10.48550/arXiv.2508.07602",
    "title": "HGMF: A Hierarchical Gaussian Mixture Framework for Scalable Tool Invocation within the Model Context Protocol",
    "revised": 2026
  },
  {
    "match": "UW-3DGS: Underwater 3D Reconstruction with Physics-Aware Gaussian Splatting",
    "kind": "preprints",
    "year": 2025,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2508.06169"
    ],
    "arxiv": "2508.06169",
    "url": "https://arxiv.org/abs/2508.06169",
    "doi": "10.48550/arXiv.2508.06169"
  },
  {
    "match": "CoDe-NeRF: Neural Rendering via Dynamic Coefficient Decomposition",
    "kind": "preprints",
    "year": 2025,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2508.06632"
    ],
    "arxiv": "2508.06632",
    "url": "https://arxiv.org/abs/2508.06632",
    "doi": "10.48550/arXiv.2508.06632"
  },
  {
    "match": "Fp-vec: Fingerprinting Large Language Models via Efficient Vector Addition",
    "kind": "preprints",
    "year": 2024,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2409.08846v3"
    ],
    "arxiv": "2409.08846v3",
    "url": "https://arxiv.org/abs/2409.08846v3",
    "doi": "10.48550/arXiv.2409.08846",
    "title": "Fingerprint Vector: Enabling Scalable and Efficient Model Fingerprint Transfer via Vector Addition",
    "revised": 2025,
    "note": "Updated to the latest public arXiv v3; author list and contribution notes are taken from the same version."
  },
  {
    "match": "Gentel-safe: A Unified Benchmark and Shielding Framework for Defending Against Prompt Injection Attacks",
    "kind": "preprints",
    "year": 2024,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2409.19521"
    ],
    "arxiv": "2409.19521",
    "url": "https://arxiv.org/abs/2409.19521",
    "doi": "10.48550/arXiv.2409.19521",
    "title": "GenTel-Safe: A Unified Benchmark and Shielding Framework for Defending Against Prompt Injection Attacks"
  },
  {
    "match": "MO-RiskVAE: A Multi-Omics Variational Autoencoder for Survival Risk Modeling in Multiple Myeloma",
    "kind": "preprints",
    "year": 2026,
    "venue": "arXiv preprint",
    "status": "preprint",
    "sources": [
      "https://arxiv.org/abs/2604.06267"
    ],
    "arxiv": "2604.06267",
    "url": "https://arxiv.org/abs/2604.06267",
    "doi": "10.48550/arXiv.2604.06267"
  }
];
  function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  window.PUBLICATION_DETAILS = records;
  Object.values(window.PAPERS).flat().forEach(function (paper) {
    var m = records.find(function (entry) { return entry.match === paper.title; });
    if (!m) return;
    paper.publication = m;
    if (m.title) paper.title = m.title;
    if (m.year) paper.year = m.year;
    var parts = [m.venue];
    if (m.status === 'accepted') parts.push('accepted');
    if (m.volume) parts.push('vol. ' + m.volume + (m.issue ? ', no. ' + m.issue : ''));
    if (m.series) parts.push(m.series);
    if (m.article) parts.push('Article ' + m.article);
    if (m.location) parts.push(m.location);
    if (m.pages) parts.push('pp. ' + m.pages);
    if (m.date) parts.push(m.date);
    else if (m.year) parts.push(m.year);
    if (m.arxiv) parts.push('arXiv:' + m.arxiv);
    if (m.revised) parts.push('revised ' + m.revised);
    var link = m.url || ((paper.cite.match(/<a href="([^"]+)"/) || [])[1]);
    paper.cite = esc(paper.authors) + '. ' + (link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(paper.title) + '</a>' : esc(paper.title)) + '. ' + esc(parts.join(', ')) + '.';
    if (m.doi) paper.cite += ' DOI: <a href="https://doi.org/' + esc(m.doi) + '" target="_blank" rel="noopener">' + esc(m.doi) + '</a>.';
  });
})();
