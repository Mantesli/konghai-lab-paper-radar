window.__KONGHAI_RADAR_DATA__ = {
  "schema_version": "1.0",
  "brand": "空海Lab · 论文检索雷达",
  "generated_at": "2026-12-03T17:39:29.328044+00:00",
  "window": {
    "start": "2026-09-04",
    "end": "2026-12-04",
    "basis": "earliest_verified_first_public_date"
  },
  "channel": "all",
  "tracks": [
    {
      "track_id": "world_models",
      "label_zh": "世界模型与 JEPA"
    },
    {
      "track_id": "post_training_rsi",
      "label_zh": "大模型后训练 / RLVR / RSI"
    },
    {
      "track_id": "multi_agent",
      "label_zh": "多 Agent 协同"
    },
    {
      "track_id": "robot_ai",
      "label_zh": "无人机 / 人形 / 机器狗 + AI/RL 融合"
    }
  ],
  "taxonomy": {
    "method_tags": [
      {
        "id": "jepa",
        "label_zh": "联合嵌入预测架构",
        "label_en": "JEPA",
        "patterns": [
          "(?:[IV][-‐‑–])?JEPA",
          "joint[-‐‑–\\s]+embedding predictive architectures?"
        ]
      },
      {
        "id": "world_model",
        "label_zh": "世界模型",
        "label_en": "World Model",
        "patterns": [
          "(?:latent\\s+)?world[-‐‑–\\s]+models?"
        ]
      },
      {
        "id": "rlvr_grpo",
        "label_zh": "可验证奖励强化学习 / GRPO",
        "label_en": "RLVR / GRPO",
        "patterns": [
          "RLVR",
          "GRPO",
          "reinforcement learning (?:with|from) verifiable rewards?",
          "group relative policy optimi[sz]ation"
        ]
      },
      {
        "id": "preference_opt",
        "label_zh": "偏好优化",
        "label_en": "Preference Optimization",
        "patterns": [
          "(?:direct\\s+)?preference[-‐‑–\\s]+optimi[sz]ation",
          "preference learning",
          "DPO",
          "RLHF",
          "reinforcement learning from human feedback"
        ]
      },
      {
        "id": "rsi_self_improve",
        "label_zh": "递归自我改进 / 自我演化",
        "label_en": "Recursive Self-Improvement / Self-Evolution",
        "patterns": [
          "(?:recursive[-‐‑–\\s]+)?self[-‐‑–\\s]+improv(?:ement|ing)",
          "self[-‐‑–\\s]+(?:evolution|evolving)",
          "RSI"
        ]
      },
      {
        "id": "test_time_scaling",
        "label_zh": "测试时扩展",
        "label_en": "Test-Time Scaling",
        "patterns": [
          "(?:test|inference)[-‐‑–\\s]+time[-‐‑–\\s]+(?:scaling|compute|search)",
          "inference scaling"
        ]
      },
      {
        "id": "multi_agent_swarm",
        "label_zh": "多智能体 / 群体协作",
        "label_en": "Multi-Agent / Swarm",
        "patterns": [
          "multi[-‐‑–\\s]*agents?",
          "swarm (?:intelligence|robotics|coordination)",
          "(?:robot|drone|agent) swarms?"
        ]
      },
      {
        "id": "vla",
        "label_zh": "视觉语言动作模型",
        "label_en": "Vision-Language-Action",
        "patterns": [
          "VLAs?",
          "vision[-‐‑–\\s]+language[-‐‑–\\s]+action(?:[-‐‑–\\s]+models?)?"
        ]
      },
      {
        "id": "sim_to_real",
        "label_zh": "仿真到现实迁移",
        "label_en": "Sim-to-Real",
        "patterns": [
          "sim(?:ulation)?[-‐‑–\\s]+to[-‐‑–\\s]+real(?:ity)?"
        ]
      },
      {
        "id": "diffusion_policy",
        "label_zh": "扩散策略",
        "label_en": "Diffusion Policy",
        "patterns": [
          "diffusion(?:[-‐‑–\\s]+based)?[-‐‑–\\s]+polic(?:y|ies)"
        ]
      },
      {
        "id": "whole_body_control",
        "label_zh": "全身控制",
        "label_en": "Whole-Body Control",
        "patterns": [
          "whole[-‐‑–\\s]+body[-‐‑–\\s]+(?:motion\\s+)?control(?:lers?)?"
        ]
      }
    ],
    "carrier_tags": [
      {
        "id": "humanoid",
        "label_zh": "人形机器人",
        "label_en": "Humanoid",
        "patterns": [
          "humanoid(?:s|\\s+robots?)?"
        ]
      },
      {
        "id": "quadruped",
        "label_zh": "四足机器人 / 机器狗",
        "label_en": "Quadruped",
        "patterns": [
          "quadruped(?:s|al)?(?:\\s+robots?)?",
          "robot(?:ic)? dogs?",
          "four[-‐‑–\\s]+legged robots?"
        ]
      },
      {
        "id": "aerial_uav",
        "label_zh": "无人机 / 空中机器人",
        "label_en": "UAV / Aerial Robot",
        "patterns": [
          "UAVs?",
          "unmanned aerial (?:vehicles?|systems?)",
          "aerial robots?",
          "drones?",
          "quadrotors?"
        ]
      },
      {
        "id": "manipulation",
        "label_zh": "机械臂 / 灵巧操作",
        "label_en": "Robotic Manipulation",
        "patterns": [
          "robot(?:ic)? arms?",
          "dexterous hands?",
          "manipulators?",
          "(?:robot(?:ic)?|dexterous|bimanual|in[-‐‑–\\s]+hand|mobile)\\s+manipulation"
        ]
      },
      {
        "id": "software_agent_llm",
        "label_zh": "软件智能体 / 大语言模型",
        "label_en": "Software Agent / LLM",
        "patterns": [
          "LLMs?",
          "large language models?",
          "(?:software|language model|language)[-‐‑–\\s]+agents?"
        ]
      }
    ],
    "zh_en_synonyms": {
      "世界模型": [
        "world model",
        "latent world model"
      ],
      "联合嵌入预测架构": [
        "JEPA",
        "joint embedding predictive architecture"
      ],
      "后训练": [
        "post-training",
        "post training"
      ],
      "强化学习": [
        "reinforcement learning",
        "RL"
      ],
      "可验证奖励强化学习": [
        "RLVR",
        "reinforcement learning with verifiable rewards",
        "GRPO"
      ],
      "偏好优化": [
        "preference optimization",
        "direct preference optimization",
        "DPO"
      ],
      "具身智能": [
        "embodied AI",
        "embodied intelligence"
      ],
      "具身": [
        "embodied AI",
        "embodied intelligence"
      ],
      "人形": [
        "humanoid",
        "humanoid robot"
      ],
      "四足": [
        "quadruped",
        "quadrupedal",
        "four-legged robot"
      ],
      "机器狗": [
        "robot dog",
        "robotic dog",
        "quadruped robot"
      ],
      "无人机": [
        "UAV",
        "unmanned aerial vehicle",
        "drone",
        "quadrotor"
      ],
      "多智能体": [
        "multi-agent",
        "multi agent",
        "multiagent"
      ],
      "递归自我改进": [
        "recursive self-improvement",
        "recursive self improvement",
        "RSI"
      ],
      "测试时扩展": [
        "test-time scaling",
        "inference-time scaling",
        "test-time compute"
      ],
      "视觉语言动作模型": [
        "vision-language-action",
        "VLA"
      ],
      "仿真到现实": [
        "sim-to-real",
        "simulation-to-reality"
      ],
      "扩散策略": [
        "diffusion policy"
      ],
      "全身控制": [
        "whole-body control"
      ],
      "机械臂": [
        "robotic arm",
        "manipulator"
      ],
      "灵巧操作": [
        "dexterous manipulation",
        "dexterous hand"
      ],
      "开源": [
        "open source",
        "open-source",
        "code release",
        "public code"
      ]
    }
  },
  "source_status_by_track": {
    "world_models": [
      {
        "source": "arxiv",
        "status": "ok",
        "count": 7
      },
      {
        "source": "openalex:primary",
        "status": "ok",
        "count": 4
      },
      {
        "source": "openalex:expanded",
        "status": "ok",
        "count": 4
      },
      {
        "source": "semanticscholar",
        "status": "unavailable",
        "error": {
          "code": "source_http_error",
          "message": "官方API返回HTTP 429",
          "details": {
            "host": "api.semanticscholar.org",
            "status_code": 429
          }
        }
      }
    ],
    "post_training_rsi": [
      {
        "source": "arxiv",
        "status": "ok",
        "count": 7
      },
      {
        "source": "openalex:primary",
        "status": "ok",
        "count": 3
      },
      {
        "source": "openalex:expanded",
        "status": "ok",
        "count": 4
      },
      {
        "source": "semanticscholar",
        "status": "unavailable",
        "error": {
          "code": "source_http_error",
          "message": "官方API返回HTTP 429",
          "details": {
            "host": "api.semanticscholar.org",
            "status_code": 429
          }
        }
      }
    ],
    "multi_agent": [
      {
        "source": "arxiv",
        "status": "ok",
        "count": 7
      },
      {
        "source": "openalex:primary",
        "status": "ok",
        "count": 3
      },
      {
        "source": "openalex:expanded",
        "status": "ok",
        "count": 4
      },
      {
        "source": "semanticscholar",
        "status": "unavailable",
        "error": {
          "code": "source_http_error",
          "message": "官方API返回HTTP 429",
          "details": {
            "host": "api.semanticscholar.org",
            "status_code": 429
          }
        }
      }
    ],
    "robot_ai": [
      {
        "source": "arxiv",
        "status": "ok",
        "count": 7
      },
      {
        "source": "openalex:primary",
        "status": "ok",
        "count": 4
      },
      {
        "source": "openalex:expanded",
        "status": "ok",
        "count": 4
      },
      {
        "source": "semanticscholar",
        "status": "unavailable",
        "error": {
          "code": "source_http_error",
          "message": "官方API返回HTTP 429",
          "details": {
            "host": "api.semanticscholar.org",
            "status_code": 429
          }
        }
      }
    ]
  },
  "quota_warnings": [],
  "warnings": [
    "Radar 仅输出 L1 跨赛道初筛与交叉命中线索，不含正式学术分 A；交叉命中高代表多方向交汇，仍需 L2 全文证据审计。",
    "机构白名单仅决定发现通道优先级，绝不对学术分 A 加分。",
    "零评分：雷达索引不包含任何学术评分。",
    "机构仅代表发现通道优先级，绝不代表学术质量加分。",
    "首次公开日期未核验的论文单独展示，不计入主时间线及聚合统计。",
    "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）。"
  ],
  "verification_summary": {
    "cache_hits": 24,
    "live_checked": 12,
    "live_errors": 0,
    "skipped_by_budget": 101
  },
  "verified_papers": [
    {
      "work_id": "work_1858b0eedb5b358688d0",
      "title": "Synchro: Learning a Unified Video World Model with View-Time Autoregression",
      "abstract": "Single-player, multi-player, and source-video-based world exploration share a common challenge in modeling and managing observation context across views and time. We introduce Synchro, a video world model that unifies these settings through view-time autoregression. Synchro generates one video chunk of any view at a time, conditioned on a shared memory of all given and generated observations. This formulation facilitates joint learning of single- and multi-view generation, using shared context to maintain long-term consistency and cross-view synchronization. To support open-domain learning, we construct SyncOpenVid by re-rendering real-world videos into synchronized multi-view groups. We further introduce sparse view-time attention for efficient memory retrieval and marginal distribution matching distillation, which enables learning a many-view student from a two-view teacher. Together, these allow Synchro to generate up to four views in real time from open-domain images or videos over long rollouts, with only a 1.3B backbone. The same model also supports applications such as sparse-view and panorama-based exploration, joint first- and third-person generation, and out-of-sight dynamics. Synchro matches or outperforms recent models in memory consistency, cross-view synchronization, and camera control. Strong length extrapolation also emerges, as Synchro sustains consistent 60-second single-view rollouts despite training on clips of up to 20 seconds.",
      "authors": [
        "Zun Wang",
        "Yicong Hong",
        "Chongjian Ge",
        "Jialu Li",
        "Sihui Ji",
        "Yidong Huang",
        "Hao Tan",
        "Yang Zhou",
        "Mohit Bansal"
      ],
      "affiliations": [],
      "arxiv_id": "2612.04228",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.04228v1",
      "preprint_uri": "http://arxiv.org/abs/2612.04228v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.AI"
      ],
      "first_public_date": "2026-12-02",
      "publication_date": null,
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://synchro-world-model.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": 9,
      "hf_url": "https://huggingface.co/papers/2612.04228"
    },
    {
      "work_id": "work_355f0f26e14602566202",
      "title": "Agent Workflows: Architecture, Frameworks, and Optimization",
      "abstract": "As large language model agents tackle increasingly complex tasks, reliable execution depends on workflow design. This survey examines predefined and adaptive workflows involving one or more agents. A layered analytical model distinguishes agent execution, workflow orchestration, and runtime coordination. The survey compares the documented capabilities of 32 frameworks and platforms against 30 criteria. The analysis links application requirements to workflow design, framework selection, and evaluation. Optimization methods are examined in terms of their objectives, targets, applicability, and costs. The synthesis identifies open challenges and future research directions in long-horizon reliability, scalable multi-agent collaboration, and execution across system boundaries.",
      "authors": [
        "Yuyang Cheng",
        "Yijin Wang",
        "Changwei Peng",
        "Jindong Li",
        "Chenwei Xu",
        "Shang Sun",
        "Jiacheng Xian",
        "Regina Zhang",
        "Bo Xiong",
        "Jiahong Liu",
        "Yong Zhao",
        "Menglin Yang",
        "Irwin King"
      ],
      "affiliations": [],
      "arxiv_id": "2612.03811",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.03811v1",
      "preprint_uri": "http://arxiv.org/abs/2612.03811v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.MA"
      ],
      "first_public_date": "2026-12-02",
      "publication_date": null,
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "multi-agent"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "large language model"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_390157cd9e6c4120f262",
      "title": "DoomShift: How Much Adaptation Do World Models Need Under Domain Shift?",
      "abstract": "World models have become capable simulators, but they are evaluated almost exclusively on held-out rollouts from the domain they were trained on. A small domain shift, such as a new map of the same game, lighting, textures or enemies, can make their outputs drift even when the underlying physics and game engine are unchanged. With DoomShift, a controlled version of this shift in Doom, we measure what breaks and how much adaptation is needed to repair it. We train three diffusion backbones, initialized from pretrained diffusion image models, on four Doom maps and evaluate them on 13 unseen maps. All three preserve their response to controls but fail to reproduce the new scene: scene PSNR drops by 2.8-3.3 dB and LPIPS rises by 0.126-0.145 across the three backbones. This consistent gap shows that action-conditioned behavior transfers more reliably than scene appearance, independent of architecture or model scale. Yet the lost appearance is relatively cheap to recover: rank-16 adapters trained on only eight episodes with 2% of the original training updates recover 72-76% of the LPIPS rise and about half of the lost PSNR. Together, these results suggest that adapting a world model to a new environment may require restoring the scene's appearance rather than relearning the underlying game.",
      "authors": [
        "Rohan Nagabhirava",
        "Keerthana Chirumamilla",
        "Changliu Liu"
      ],
      "affiliations": [],
      "arxiv_id": "2612.04225",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.04225v1",
      "preprint_uri": "http://arxiv.org/abs/2612.04225v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.LG",
        "cs.RO"
      ],
      "first_public_date": "2026-12-02",
      "publication_date": null,
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models",
            "world model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/intelligent-control-lab/DoomShift"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://intelligent-control-lab.github.io/DoomShift"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "intelligent-control-lab/DoomShift",
            "url": "https://github.com/intelligent-control-lab/DoomShift",
            "github_stars": 0,
            "stars_7d_gain": null,
            "forks": 0,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-11-23T17:08:42Z",
            "description": "DoomShift: How Much Adaptation Do World Models Need Under Domain Shift? (CoRL 2026 workshops)",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 0,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "CoRL 2026 Workshop PhysWM Poster",
        "venue_series": "CoRL",
        "venue_year": 2026,
        "venue_track": "workshop",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=d9auTZxYvS",
            "venue_status": "official_verified_accepted"
          }
        ],
        "verified_at": "2026-12-03T17:37:20.064455+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_7380a34b383be3f2446e",
      "title": "RLVR Makes Old Answers More Common on MATH-Perturb but Not on New Problems",
      "abstract": "Reinforcement learning with verifiable rewards (RLVR) improves the mathematical reasoning of language models, but may not remove all errors equally. This paper studies one error: giving the answer of a well-known original problem (the old answer) after a modification has changed the correct answer. On MATH-Perturb, which has two modified versions of each of 279 hard MATH problems, we compare six public pairs of a base model and an RLVR model trained from it. The RLVR ratio of an answer is the number of times the RLVR model gives the answer divided by the number of times the base model gives it. On MATH-Perturb, the old answer has an RLVR ratio of 1.21 (95% CI 1.07-1.35). The RLVR ratio of the most common other wrong answer is 0.84. The RLVR ratio of the answer to the other modified version, which no model can have seen in pretraining, is 0.98. Our own RLVR training of Qwen2.5-1.5B reproduces the rise of the old answer, also without training problems that resemble MATH-Perturb problems; training with a random reward does not. On 260 newly written problems, the old answer has an RLVR ratio of 0.68, compared with 1.21 on MATH-Perturb. Because the new problems also differ from MATH in source and style, the cause of this difference is not identified. Tests of RLVR on modified problems should therefore compare the old answer with other wrong answers and include newly written problems. We release the 260 problems and the programs that compute their answers.",
      "authors": [
        "Mao Li"
      ],
      "affiliations": [],
      "arxiv_id": "2612.03956",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.03956v1",
      "preprint_uri": "http://arxiv.org/abs/2612.03956v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.CL"
      ],
      "first_public_date": "2026-12-02",
      "publication_date": null,
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "RLVR",
            "Reinforcement learning with verifiable rewards"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/maoli67660/rlvr-old-answers"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "maoli67660/rlvr-old-answers",
            "url": "https://github.com/maoli67660/rlvr-old-answers",
            "github_stars": 0,
            "stars_7d_gain": null,
            "forks": 0,
            "language": "Python",
            "license": null,
            "pushed_at": "2026-12-01T21:23:42Z",
            "description": "260 newly written math problems with modified versions, and code for the paper 'RLVR Makes Old Answers More Common on MATH-Perturb but Not on New Problems'",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 0,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_89b7978051afefaf5524",
      "title": "State-Dependent Effects of Leg Linkage Mechanisms on Joint-Space Dynamics in Humanoid Robots",
      "abstract": "Linkage mechanisms are commonly incorporated into humanoid robots to improve their motion capabilities. Although these mechanisms contribute to reducing distal inertia, they also make torque transmission from the actuators to the joints state-dependent. These state-dependent variations may introduce discrepancies between simulation and hardware, but their influence has not been sufficiently investigated. In this study, we explicitly incorporate linkage mechanisms into the joint-level dynamics of a humanoid robot and investigate how they induce state-dependent variations in quantities such as the reflected motor inertia. Simulation results demonstrate that the influence of the linkage mechanisms depends on the robot's motion and becomes particularly significant during dynamic motions involving a wide range of joint configurations. Experiments using a real humanoid robot further show that explicit linkage modeling can improve the reproduction of hardware responses, particularly during large-amplitude motions. These findings provide a basis for future investigations into the impact of explicit linkage modeling on learning-based control and Sim-to-Real transfer.",
      "authors": [
        "Kenya Mori",
        "Shoichi Matsuda",
        "Taiki Ishigaki",
        "Mehdi Benallegue",
        "Marwan Hamze",
        "Soh Yukizaki",
        "Eiichi Yoshida"
      ],
      "affiliations": [],
      "arxiv_id": "2612.03166",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.03166v1",
      "preprint_uri": "http://arxiv.org/abs/2612.03166v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-12-02",
      "publication_date": null,
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "sim_to_real",
          "label_zh": "仿真到现实迁移",
          "matched_terms": [
            "Sim-to-Real"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid Robots",
            "humanoid robot"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_bc8ad682ae55c4517b8f",
      "title": "EMR: Efficient and High-Fidelity Motion Retargeting for Humanoids and Dexterous Hands",
      "abstract": "Large-scale human motion datasets offer a scalable path toward general-purpose humanoid robots, but transferring human demonstrations to robot embodiments requires kinematic retargeting for locomotion, dexterous manipulation, and whole-body human-object interaction (HOI). Most existing methods address a single domain and face a trade-off between speed and physical fidelity: fast retargeters ignore contact and collision geometry, whereas contact-aware optimizers run at a few frames per second. We present Efficient and High-Fidelity Motion Retargeting (EMR), a unified kinematic retargeting framework that efficiently solves all three tasks on a CPU. To avoid costly online mesh collision queries, EMR precomputes lightweight geometric proxies to construct compact linearized constraints and prunes them to maintain a fixed computational budget. Across six datasets, two humanoids, and two dexterous hands, EMR runs 8-600x faster than contact-aware baselines on a single CPU thread, cuts foot-penetration frames by 2.5-9.5 percentage points to zero, and, for dexterous manipulation, improves penetration-gated contact rates by 18-30 percentage points over the best contact-agnostic baseline, providing substantially higher-quality references for robot policy learning. Project page: https://rcl-robotics.github.io/emr-project/",
      "authors": [
        "Zuxing Lu",
        "Jinyi Sun",
        "Han Zhou",
        "Changyin Sun",
        "Xingxing Zuo"
      ],
      "affiliations": [],
      "arxiv_id": "2612.03948",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.03948v1",
      "preprint_uri": "http://arxiv.org/abs/2612.03948v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-12-02",
      "publication_date": null,
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoids",
            "humanoid robots"
          ]
        },
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "Dexterous Hands",
            "dexterous manipulation"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://rcl-robotics.github.io/emr-project"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_c5b3dce4a4f3cfff54c2",
      "title": "When Does Preference Optimization Transfer to Reasoning? A Preference-Signal Ablation on Llama-3.2-3B-Instruct",
      "abstract": "Direct Preference Optimization (DPO) is a default post-training recipe, but its effect on mathematical reasoning is unclear, and reports of an \"alignment tax\" rarely separate the optimization method from the preference data. We run a controlled ablation on Llama-3.2-3B-Instruct (4-bit QLoRA) that holds the model, LoRA configuration, DPO hyperparameters, preference-set size (500 pairs) and evaluation fixed, and varies only the preference source: general chat preferences from UltraFeedback (Condition A) versus correct-vs-incorrect chains of thought sampled from the model itself on GSM8K training problems (Condition B). On 500 GSM8K test problems, with three seeds per condition and pre-specified tests (exact McNemar, Bonferroni-adjusted pooled McNemar, paired bootstrap), neither condition changes accuracy: mean differences from the 68.4% baseline are -0.3 pp (A, pooled p = 0.40) and -0.7 pp (B, p = 0.35), and every per-seed 95% CI includes zero. The training logs qualify this null. After 63 optimizer steps the final DPO loss is within 0.009 nats of ln 2 and late-training reward accuracy is 0.46-0.62 in every run, so neither model learned to reliably separate its preference pairs. The conditions still differ behaviourally: Condition A leaves 81% of greedy responses byte-identical to baseline, while Condition B changes 59% of them, with rescues and breaks roughly cancelling. Mean per-token KL divergence from the base model is indistinguishable between conditions (about 2.4e-4 nats). We conclude that this budget sits in an under-optimized regime in which a null result cannot distinguish an absent reasoning signal from an unlearned one, and we release code, preference data and per-problem outputs to support larger-budget follow-ups.",
      "authors": [
        "Abbas Sani"
      ],
      "affiliations": [],
      "arxiv_id": "2612.03912",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.03912v1",
      "preprint_uri": "http://arxiv.org/abs/2612.03912v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.LG"
      ],
      "first_public_date": "2026-12-02",
      "publication_date": null,
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "preference_opt",
          "label_zh": "偏好优化",
          "matched_terms": [
            "Preference Optimization",
            "Direct Preference Optimization",
            "DPO"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/avvas200/dpo-reasoning-transfer"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "avvas200/dpo-reasoning-transfer",
            "url": "https://github.com/avvas200/dpo-reasoning-transfer",
            "github_stars": 0,
            "stars_7d_gain": null,
            "forks": 0,
            "language": "Jupyter Notebook",
            "license": "MIT",
            "pushed_at": "2026-12-02T13:31:56Z",
            "description": "Direct Preference Optimization (DPO) | When does preference optimization transfer to specialized mathematical reasoning? A preference-signal ablation on Llama-3.2-3B-Instruct.",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 0,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_fe03029e048cc982af85",
      "title": "Beyond Rational Partners: Aligning with Human Risk-Sensitivity in Human-Autonomy Teams",
      "abstract": "Human-autonomy teams often rely on human models that treat people as noisy expected-utility maximizers. In risky collaborative settings, however, humans exhibit heterogeneous risk-sensitive preferences that shape both coordination behavior and trust. This paper reports the results of a human-subject study that evaluates adaptation to humans with unknown risk-sensitivity relative to the standard noisy-rationality assumptions. A Risk-Sensitive Theory of Mind (RS-ToM) framework is implemented to afford such adaptation by integrating Cumulative Prospect Theory (CPT within a multi-agent reinforcement learning paradigm. A mixed-effects human-subject study is conducted to compare RS-ToM with a noisy-rational baseline across five layouts in a customized Risky Overcooked environment. Results from 39 participants show that RS-ToM produces more positive trust adjustment and higher coordination fluency, particularly for participants with low-to-medium risk propensity. Advantages in team performance were found to be heterogeneous across participants, where risk-averse participants gained and (mildly) risk-seeking participants lost reward under RS-ToM. The main value of RS-ToM therefore lies in process-level outcomes while remaining competitive on reward overall. These findings indicate that modeling human risk-sensitivity can support more trustworthy autonomous partners without sacrificing performance in risky collaborative domains.",
      "authors": [
        "Mason O. Smith",
        "Wenlong Zhang"
      ],
      "affiliations": [],
      "arxiv_id": "2612.04188",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.04188v1",
      "preprint_uri": "http://arxiv.org/abs/2612.04188v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-12-02",
      "publication_date": null,
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "multi-agent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2612.01696",
      "title": "PoolBot: A Humanoid Robot for Playing Complete Racks of Pool",
      "abstract": "Humanoid robots have made rapid progress in locomotion and whole-body control, but still struggle with tasks that combine moving around a scene with precise tool use. Pool is one such task: a small error in the cue ball's launch direction makes the object ball miss the pocket, and before each shot the robot must walk to a spot from which it can strike without the cue touching the table or other balls. To address these challenges, we present PoolBot, a hierarchical framework that integrates an execution-aware shot planner with reinforcement learning (RL) policies for walking and striking. The planner determines the next shot, specified by the launch direction and speed of the cue ball, together with the base pose from which the robot plays it. It keeps only shots that pass a kinematic feasibility check and ranks them by Monte Carlo simulation under launch errors larger than those of the striking policy. A goal-conditioned walking policy moves the robot to the planned base pose, and a striking policy, trained as an RL residual on a scripted stroke, executes the commanded launch with a forearm-mounted cue. On a simulated Unitree G1, the striking policy achieves median launch errors of 0.10 degrees in direction and 5 mm/s in speed, and the full system clears all eight object balls in 79.1% of 512 held-out random layouts. To our knowledge, this is the first system in which a humanoid robot plays complete games of pool, walking between shots. Code: https://github.com/Alice-in-oven/PoolBot",
      "authors": [
        "Haotian Meng",
        "Ting Huang",
        "Mingju Gao",
        "Hao Tang"
      ],
      "affiliations": [],
      "arxiv_id": "2612.01696",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2612.01696v1",
      "preprint_uri": "https://arxiv.org/abs/2612.01696",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CV"
      ],
      "first_public_date": "2026-12-01",
      "publication_date": null,
      "updated_date": "2026-12-01",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "whole_body_control",
          "label_zh": "全身控制",
          "matched_terms": [
            "whole-body control"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid Robot",
            "Humanoid robots"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Alice-in-oven/PoolBot"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Alice-in-oven/PoolBot",
            "url": "https://github.com/Alice-in-oven/PoolBot",
            "github_stars": 5,
            "stars_7d_gain": null,
            "forks": 0,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-12-03T05:08:43Z",
            "description": null,
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 5,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_e5e59ab78ad42018d743",
      "title": "Terrain-Grounded Imagination: A Recipe for Training Perceptive Legged Locomotion through a World Model",
      "abstract": "Model-free reinforcement learning for perceptive legged locomotion queries the simulator up to billions of times to calculate state transitions at every time step. A world model is a learned, differentiable transition function that requires fewer simulator steps to learn, and model-based reinforcement learning uses it to reduce collection time. Typically, such a model would also have to predict the environment that the robot walks on and the resulting perceptive inputs for the policy. However, the terrain is generated before training and is therefore already known in simulation. We present terrain-grounded imagination (TGI), in which the world model only learns how the robot responds to a pre-generated terrain, and rewards, terminations, and robot perception are computed from differentiable queries of the terrain geometry. New terrain or perception changes the query rather than what the world model learns. Policies are trained on 3D terrains that require contact-rich locomotion for climbing, and we demonstrate using 3D perception to pass under overhangs. A world model that predicts the contact force on every body of the robot also makes rewards on contact forces available in imagination, and cutting the gradient at terrain edges reduces falls. Compared to training in simulation with proximal policy optimization (PPO), TGI policies match or exceed its success rate, with more falls for the humanoid. Training for the same number of iterations takes 6.1x less time for humanoid locomotion on 2.5D terrain and 4.9x less time for contact-rich quadruped locomotion, for which PPO uses default settings.",
      "authors": [
        "Matthias Heyrman",
        "Marco Hutter"
      ],
      "affiliations": [
        "ETH Zurich",
        "Robotic Systems Lab , ETH Zürich , Switzerland"
      ],
      "arxiv_id": "2611.41771",
      "doi": "10.48550/arxiv.2611.41771",
      "source_uri": "http://arxiv.org/abs/2611.41771v1",
      "preprint_uri": "http://arxiv.org/abs/2611.41771v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.41771",
      "arxiv_categories": [
        "cs.RO",
        "cs.LG"
      ],
      "first_public_date": "2026-11-30",
      "publication_date": "2026-11-30",
      "updated_date": "2026-11-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Model"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "humanoid"
          ]
        },
        {
          "id": "quadruped",
          "label_zh": "四足机器人 / 机器狗",
          "matched_terms": [
            "quadruped"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "ETH Zurich"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/leggedrobotics/terrain-grounded-imagination"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "leggedrobotics/terrain-grounded-imagination",
            "url": "https://github.com/leggedrobotics/terrain-grounded-imagination",
            "github_stars": 307,
            "stars_7d_gain": null,
            "forks": 15,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-12-01T10:19:24Z",
            "description": "Terrain Grounded Imagination: a recipe for training legged robot locomotion on sparse, rough, and 3D terrain through a world model with differentiable terrain lookups.",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 307,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2611.34884",
      "title": "FineDex: Bridging Fine-Grained Human-Object Interaction Generation to Dexterous Humanoid Manipulation",
      "abstract": "Dexterity is, at its core, finger-level control, yet existing dexterous manipulation and human-object interaction (HOI) generation methods rarely let one specify how an interaction is performed: five-fingered hands are often reduced to grippers, or finger usage is copied from individual human demonstrations. We present FineDex, a framework that makes finger-level intent both expressible and executable. FineDex learns coordinated human body, hand, and object motions that follow fine-grained instructions on hand selection, individual fingers, and contacts with articulated objects. To bridge generation and execution, FineDex leverages generated interactions as actionable priors for an agent that discovers physically feasible contact strategies through practice in a physics-based digital twin. By adapting at test time without per-instance retraining, FineDex generalizes across fine-grained instructions and object configurations. Experiments demonstrate state-of-the-art HOI generation quality and fine-grained controllability, substantial improvements in dexterous manipulation success, and successful deployment on a real dexterous humanoid robot.",
      "authors": [
        "Yujia Zeng",
        "Yuxin Chen",
        "Yuzhen Song",
        "Runhan Huang",
        "Chensheng Peng",
        "Yiyang Shao",
        "Koushil Sreenath",
        "Masayoshi Tomizuka",
        "Yilun Du"
      ],
      "affiliations": [],
      "arxiv_id": "2611.34884",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.34884v1",
      "preprint_uri": "https://arxiv.org/abs/2611.34884",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CV"
      ],
      "first_public_date": "2026-11-25",
      "publication_date": null,
      "updated_date": "2026-11-25",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid",
            "humanoid robot"
          ]
        },
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "dexterous manipulation"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/zyjOrz/FineDex"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://finedex.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "zyjOrz/FineDex",
            "url": "https://github.com/zyjOrz/FineDex",
            "github_stars": 17,
            "stars_7d_gain": 1,
            "forks": 0,
            "language": null,
            "license": null,
            "pushed_at": "2026-11-25T00:17:19Z",
            "description": "FineDex: Bridging Fine-Grained Human–Object Interaction Generation to Dexterous Humanoid Manipulation",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 17,
        "max_stars_7d_gain": 1
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2611.32260",
      "title": "EgoLoAF: Learning Humanoid Loco-Manipulation from Egocentric Demonstrations with Hand-Object Affordances",
      "abstract": "Training humanoid vision-language-action (VLA) models relies heavily on costly real-robot teleoperation. Recent efforts convert egocentric human demonstrations into humanoid training data. However, most methods still require wearable motion trackers and leave important hand-object interaction cues implicit. Many also mix in real-robot teleoperation data for VLA post-training. These dependencies limit scalable data collection, while implicit interaction cues make precise contact harder to learn. To overcome these limitations, we propose EgoLoAF, the first paradigm to derive all training data for humanoid loco-manipulation directly from egocentric demonstrations without wearable motion trackers. We post-train the VLA on the converted data alone, without real-robot teleoperation demonstrations, and use explicit hand-object interaction cues to guide action generation. Specifically, to obtain humanoid action targets, we estimate torso motion from recorded camera poses and reconstruct both hand trajectories from video. From the same recording, we use each hand's current pose relative to the object to represent hand-object affordances. During post-training, we inject these affordances into the action expert through cross-attention while keeping the vision-language backbone frozen. Additionally, we release 128,400 egocentric demonstration episodes spanning 1,000 hours and 1,284 tasks, together with converted humanoid action trajectories and rendered robot-view observations. Across four real-world tasks, EgoLoAF nearly achieves teleoperation performance (73.1 vs. 74.4 in mean Task Progress Score), while achieving a mean 4.03 times improvement in data-collection efficiency.",
      "authors": [
        "Yiming Zeng",
        "Jiangyuxuan Dai",
        "Yuheng Na",
        "Tan Zhu Xuan",
        "Zihan Lin",
        "Xinfang Qi",
        "Shijian Zhang",
        "Chengqi Shi",
        "Yihan Kuang",
        "Zhide Zhong",
        "Junjie He",
        "Junfeng Li",
        "Zimu Han",
        "Naipeng Li",
        "Haoang Li"
      ],
      "affiliations": [],
      "arxiv_id": "2611.32260",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.32260v1",
      "preprint_uri": "https://arxiv.org/abs/2611.32260",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-11-24",
      "publication_date": null,
      "updated_date": "2026-11-24",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "vla",
          "label_zh": "视觉语言动作模型",
          "matched_terms": [
            "vision-language-action",
            "VLA"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/EgoLoAF/EgoLoAF-Official"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "EgoLoAF/EgoLoAF-Official",
            "url": "https://github.com/EgoLoAF/EgoLoAF-Official",
            "github_stars": 0,
            "stars_7d_gain": 0,
            "forks": 0,
            "language": null,
            "license": null,
            "pushed_at": "2026-11-20T08:44:11Z",
            "description": "Official implementation of EgoLoAF. Code coming soon.",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 0,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_ab2afbc18944e030763e",
      "title": "Into My Arms: Structured reinforcement learning for autonomous transport of objects and humans",
      "abstract": "Whole-body humanoid manipulation remains bottlenecked by high-dimensional state-action spaces, contact-rich environments, and long task horizons. This trilemma is a challenge that state-of-the-art reinforcement learning (RL) methods are yet to resolve reliably. We address it with three contributions that add just enough structure to guide exploration: Sparse Interaction Edges (SIE) for whole-body manipulation, Interaction Gated Transport (IGT) for sustained transport over long horizons, and a Hinted Object Path (HOP) that resolves collision and search complexity bottlenecks. Across all three, the policy remains free to discover its own manipulation strategy. The method generalises from rigid object to human transport. As a flagship demonstration, we show, to our knowledge, the first bed-to-wheelchair transfer of a medical mannequin by a humanoid robot completed with no human intervention during execution. In the domain of human transfer, we show that a single policy can adapt across substantial variations in body mass, size, and random force perturbations, all while training on a single GPU in under an hour. Our approach offers a pathway to fully RL-driven humanoid manipulation, enabling assistive robots that can help humans. Website: https://elle-miller.github.io/into_my_arms",
      "authors": [
        "Elle Miller",
        "Reem Almheiri",
        "Takuma Tsukakoshi",
        "Ben Sanati",
        "Tamon Miyake",
        "Yushi Wang",
        "Namiko Saito",
        "Shigeki Sugano",
        "Tetsuya Ogata",
        "Rika Antonova",
        "Oisin Mac Aodha",
        "Sethu Vijayakumar"
      ],
      "affiliations": [
        "University of Edinburgh",
        "Waseda University",
        "Technology Innovation Institute",
        "Microsoft (United States)",
        "University of Cambridge",
        "University of Edinburgh , UK",
        "Technology Innovation Institute , Abu Dhabi",
        "Waseda University , Tokyo , Japan",
        "Microsoft Research Asia , Tokyo , Japan",
        "University of Cambridge , UK",
        "University of Edinburgh, UK"
      ],
      "arxiv_id": "2611.29771",
      "doi": "10.48550/arxiv.2611.29771",
      "source_uri": "http://arxiv.org/abs/2611.29771v1",
      "preprint_uri": "http://arxiv.org/abs/2611.29771v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.29771",
      "arxiv_categories": [
        "cs.RO",
        "cs.AI"
      ],
      "first_public_date": "2026-11-22",
      "publication_date": "2026-11-22",
      "updated_date": "2026-11-22",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "humanoid",
            "humanoid robot"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "University of Edinburgh",
          "University of Cambridge",
          "Microsoft"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://elle-miller.github.io/into_my_arms"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_d7358c5c425ed05850d3",
      "title": "JEPA-Shield: Safe Diffusion Planning with Latent World Models via Conformal Shielding",
      "abstract": "Latent world models enable planning from images, but their predictions do not directly establish whether a robot will satisfy physical constraints. We present JEPA-Shield, which connects a frozen action-conditioned Joint-Embedding Predictive Architecture (JEPA) world model to task-space safety enforcement. Two downstream models predict relative motion from imagined latent rollouts and decode unsafe geometry from the current image. Split conformal prediction turns end-to-end motion-prediction errors into multi-horizon uncertainty tubes. A backup-based shield checks these tubes against physical constraints and screens both candidate trajectories and final proposals in diffusion-inspired sampling-based model predictive control. Under the stated exchangeability and initial-backup assumptions, we establish probabilistic constraint satisfaction at action-block boundaries for a returned plan executed without replanning. We also introduce VParkBench, with geometric car and tractor-trailer parking tasks and a editable photorealistic Gaussian-splatting environment. In closed-loop evaluation, JEPA-Shield achieves success rates of 84.4%, 82.3%, and 99.0%, respectively, with no observed constraint violations. Ablations show complementary benefits from shielding and uncertainty calibration. The results demonstrate the importance of grounding latent world-model predictions in task-space quantities and explicitly accounting for prediction uncertainty in safety-critical planning.",
      "authors": [
        "Taekyung Kim",
        "Ege Yuceel",
        "Steven Hong",
        "Georgios Fainekos",
        "Dimitra Panagou",
        "Bardh Hoxha"
      ],
      "affiliations": [
        "University of Illinois Urbana-Champaign",
        "Toyota Motor North America Research & Development (United States)",
        "University of Michigan",
        "Department of Robotics ,",
        "Department of Electrical and Computer Engineering , University of Illinois Urbana-Champaign , Urbana , IL 61801 , USA",
        "Toyota Motor North America, Research & Development , Ann Arbor , MI , 48105 , USA",
        "Department of Aerospace Engineering , University of Michigan , Ann Arbor , MI 48109 , USA"
      ],
      "arxiv_id": "2611.29609",
      "doi": "10.48550/arxiv.2611.29609",
      "source_uri": "http://arxiv.org/abs/2611.29609v1",
      "preprint_uri": "http://arxiv.org/abs/2611.29609v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.29609",
      "arxiv_categories": [
        "cs.RO",
        "cs.AI"
      ],
      "first_public_date": "2026-11-22",
      "publication_date": "2026-11-22",
      "updated_date": "2026-11-22",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA",
            "Joint-Embedding Predictive Architecture"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "Latent World Models",
            "world model",
            "latent world-model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "UIUC",
          "University of Michigan"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://www.taekyung.me/jepa-shield"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2611.29277",
      "title": "$ζ_0$: A Framework for World Action Models with Joint Scene and Body Foresight in Humanoid Control",
      "abstract": "World Action Models anticipate visual outcomes to guide robot actions, yet humanoid interaction also depends on how the robot's body responds. Visual foresight alone can miss body motion, while latent-distance losses do not directly supervise action responses. We present $ζ_0$, a framework that turns vision-language-action policies into World Action Models by foreseeing future visual features and measured joint trajectories in a shared latent representation. During training, a teacher conditioned on recorded futures provides a reference action response, and dual-response transfer trains the causal predictor to match it through the teacher and the executing policy. All components are trained jointly, and deployment uses only causally predicted futures. On seven HumanoidArena tasks, $ζ_0$ built on $Ψ_0$ and GR00T N1.7 reaches 63.6% and 79.5% mean success, 18.8 and 9.0 points above these bases. On six real-world tasks, it reaches 78.3% and 85.0%, gains of 16.7 and 10.0 points. On GR00T, its 79.5% tops all compared seven-task joint policies. Project page: https://chenyizhi123.github.io/zeta0-project/",
      "authors": [
        "Yizhi Chen",
        "Zhanxiang Cao",
        "Yitong Wang",
        "Junyu Liu",
        "Hongchu Zeng",
        "Xinyi Peng",
        "Chuxuan Huang",
        "Yicheng Su",
        "Zihao Zhou",
        "Shengcheng Fu",
        "Haoyang Li",
        "Liyun Yan",
        "Tianyue Zhan",
        "Jianming Ma",
        "Yang Zhang",
        "Keqi Zhu",
        "Xiaxi Si",
        "Jinming Yao",
        "Qiao Sun",
        "Shizeng Zhang",
        "Jiangwei Zhong",
        "Yue Gao"
      ],
      "affiliations": [],
      "arxiv_id": "2611.29277",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.29277v1",
      "preprint_uri": "https://arxiv.org/abs/2611.29277",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CV",
        "cs.LG"
      ],
      "first_public_date": "2026-11-22",
      "publication_date": null,
      "updated_date": "2026-11-22",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "vla",
          "label_zh": "视觉语言动作模型",
          "matched_terms": [
            "vision-language-action"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/chenyizhi123/Zeta0"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://chenyizhi123.github.io/zeta0-project"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "chenyizhi123/Zeta0",
            "url": "https://github.com/chenyizhi123/Zeta0",
            "github_stars": 126,
            "stars_7d_gain": 9,
            "forks": 11,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-12-01T05:49:34Z",
            "description": "ζ₀ (Zeta0): World Action Models with Joint Scene & Body Foresight — Unitree G1 + SONIC + BrainCo capture, Ψ₀ / GR00T N1.7 training, RTC deploy & 3D-printable wrist mounts",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 126,
        "max_stars_7d_gain": 9
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_845cb716a6b19c9b002f",
      "title": "LocoMuJoCo: A Comprehensive Imitation Learning Benchmark for Whole-Body Control",
      "abstract": "LocoMuJoCo is an open-source benchmark for imitation learning (IL) and reinforcement learning (RL) on whole-body control. The library couples MuJoCo (CPU) with MJX and the MjWarp backend (GPU) under a single API, exposes 9 humanoid, 3 (musculo-)skeletal, and 4 quadruped embodiments, and ships a curated native motion-capture dataset for every humanoid, to which it can also retarget AMASS and LAFAN1. A modular plug-in architecture makes observations, rewards, control modes, terrains, and domain randomization fully interchangeable, while compact JAX implementations of many RL and IL algorithms provide JIT-compiled end-to-end training, and the companion loco-mujoco-real repository provides sim-to-real deployment. We describe the design, the SMPL-to-robot and robot-to-robot retargeting pipeline, and a usage example. LocoMuJoCo is released under MIT at https://github.com/robfiras/loco-mujoco.",
      "authors": [
        "Firas Al-Hafez",
        "Davide Tateo",
        "Oleg Kaidanov",
        "Aditya Bhatt",
        "Artur Zelik",
        "Zhengyi Luo",
        "Jan Peters"
      ],
      "affiliations": [
        "Technische Universität Darmstadt",
        "German Research Centre for Artificial Intelligence",
        "Carnegie Mellon University",
        "Hessian Center for Artificial Intelligence",
        "Department of Computer Science Technische Universität Darmstadt Darmstadt , Hesse , Germany",
        "Carnegie Mellon University Pittsburgh , PA , USA",
        "German Research Center for Artificial Intelligence (DFKI) Darmstadt , Hesse , Germany",
        "German Research Center for Artificial Intelligence (DFKI) Centre for Cognitive Science , Hessian.AI Technische Universität Darmstadt , Germany"
      ],
      "arxiv_id": "2611.26293",
      "doi": "10.48550/arxiv.2611.26293",
      "source_uri": "http://arxiv.org/abs/2611.26293v2",
      "preprint_uri": "http://arxiv.org/abs/2611.26293v2",
      "open_access_pdf": "https://arxiv.org/pdf/2611.26293",
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-11-19",
      "publication_date": "2026-11-19",
      "updated_date": "2026-11-24",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "sim_to_real",
          "label_zh": "仿真到现实迁移",
          "matched_terms": [
            "sim-to-real"
          ]
        },
        {
          "id": "whole_body_control",
          "label_zh": "全身控制",
          "matched_terms": [
            "Whole-Body Control"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "humanoid"
          ]
        },
        {
          "id": "quadruped",
          "label_zh": "四足机器人 / 机器狗",
          "matched_terms": [
            "quadruped"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "Carnegie Mellon University"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/robfiras/loco-mujoco"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "robfiras/loco-mujoco",
            "url": "https://github.com/robfiras/loco-mujoco",
            "github_stars": 1512,
            "stars_7d_gain": 6,
            "forks": 157,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-11-26T20:24:53Z",
            "description": "Imitation learning benchmark focusing on complex locomotion tasks using MuJoCo.",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 1512,
        "max_stars_7d_gain": 6
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2611.26420",
      "title": "Awaken-HI: Scaling Humanoid Intelligence with Whole-Body Human Experience",
      "abstract": "A central goal of humanoid robotics is for robots to perform the everyday work people do in homes and workplaces. Existing egocentric video datasets cover many of these activities but provide little synchronized whole-body motion data for learning loco-manipulation at scale. We build Awaken-Human, which pairs approximately 50,000 hours of egocentric stereo video with synchronized whole-body human motion and covers more than 100 skills. Building on this, we also introduce Awaken-HI (Humanoid Intelligence), a vision-language-action model for humanoid loco-manipulation that jointly predicts original human motion and retargeted robot actions through a shared action expert. We show that loco-manipulation skills transfer more effectively from people to humanoids when human trajectories directly supervise the shared action expert. Increasing human pretraining data reduces held-out robot action prediction error according to an empirical scaling law and raises the mean success rate on downstream real-robot tasks. After full-corpus pretraining and T800 adaptation, Awaken-HI achieves a mean success rate of 93.75% across eight individual tasks and outperforms GR00T N1.7 and $π_{0.5}$ in both individual and long-horizon evaluations. The same policy generalizes to objects unseen during robot post-training and to new pairings of familiar objects and destinations.",
      "authors": [
        "EngineAI"
      ],
      "affiliations": [],
      "arxiv_id": "2611.26420",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.26420v1",
      "preprint_uri": "https://arxiv.org/abs/2611.26420",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.CV"
      ],
      "first_public_date": "2026-11-19",
      "publication_date": null,
      "updated_date": "2026-11-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "vla",
          "label_zh": "视觉语言动作模型",
          "matched_terms": [
            "vision-language-action model"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid",
            "humanoids"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/engineai-robotics/Awaken-HI"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://engineai-robotics.github.io/Awaken-HI"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "engineai-robotics/Awaken-HI",
            "url": "https://github.com/engineai-robotics/Awaken-HI",
            "github_stars": 19,
            "stars_7d_gain": 0,
            "forks": 0,
            "language": "Python",
            "license": null,
            "pushed_at": "2026-11-20T07:43:05Z",
            "description": null,
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 19,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_9ef00a19dae3bfa94321",
      "title": "Skill-JEPA: Learning Planner-Aligned Action Spaces for World Models",
      "abstract": "World models based on Joint-Embedding Predictive Architectures (JEPAs) learn from pixels to predict the outcome of actions in a latent space. To reach a goal, a planner samples many candidate action sequences, uses the model to predict where each one leads, and executes the best one. However, standard planners draw their candidates from a Gaussian, while the model has only seen the structured, state-dependent actions of its training data. Its predictions for such candidates are unreliable, and planning fails more often as goals move farther away. We propose Skill-JEPA, which learns an action space aligned with the planner. A variational autoencoder conditioned on the current state encodes short action sequences into latent skills with a standard Gaussian prior, and decodes them back into actions. The world model predicts the effect of skills rather than raw actions, and the planner searches over skills starting from that same Gaussian, so its candidates resemble the model's training data. Skill-JEPA adds a single module, trained end-to-end with the world model, and leaves the planner untouched, with no subgoals, hierarchy, or hand-designed skills. Across three JEPA world models and four benchmarks, average success on goals 80 steps away rises from 42% with raw actions to 62%; the gains grow with goal distance and hold across four planners. On AntMaze, a quadruped locomotion task, success on goals two maze cells away rises from 0.4% to 38%. This suggests that part of the difficulty of reaching distant goals lies in the action space, and can be removed without changing the planner.",
      "authors": [
        "Tomás Couso Coddou",
        "Christ Devia",
        "Rex G. Liu",
        "Rodrigo Toro Icarte"
      ],
      "affiliations": [
        "Pontificia Universidad Católica de Chile",
        "Centro Nacional De Inteligencia Artificial"
      ],
      "arxiv_id": "2611.26825",
      "doi": "10.48550/arxiv.2611.26825",
      "source_uri": "http://arxiv.org/abs/2611.26825v1",
      "preprint_uri": "http://arxiv.org/abs/2611.26825v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.26825",
      "arxiv_categories": [
        "cs.RO",
        "cs.LG"
      ],
      "first_public_date": "2026-11-19",
      "publication_date": "2026-11-19",
      "updated_date": "2026-11-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA",
            "Joint-Embedding Predictive Architectures"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models",
            "world model"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "quadruped",
          "label_zh": "四足机器人 / 机器狗",
          "matched_terms": [
            "quadruped"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [
          "Pontificia Universidad Católica de Chile"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/tcouso/Skill-JEPA"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "tcouso/Skill-JEPA",
            "url": "https://github.com/tcouso/Skill-JEPA",
            "github_stars": 0,
            "stars_7d_gain": 0,
            "forks": 0,
            "language": "Python",
            "license": null,
            "pushed_at": "2026-11-19T20:05:00Z",
            "description": "Official implementation of Skill-JEPA: Learning Planner-Aligned Action Spaces for World Models",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 0,
        "max_stars_7d_gain": 0
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_8fe51dc03a6f0ac43465",
      "title": "JEPA4R: Embodied JEPA World Models with 4D Point Planning",
      "abstract": "Joint-embedding predictive architecture (JEPA) world models predict future embeddings instead of pixels and plan in latent space. Two challenges remain: 2D images leave the metric geometry that manipulation acts on implicit and entangled with appearance, and what these models imagine stays hidden, as they are mostly judged in simulation by short-horizon latent planning. We present JEPA4R, a JEPA world model that observes single-depth-camera point clouds, predicts and plans in their latent space, and acts through a policy head on its frozen latents; we call this 4D point planning. A decoder on the frozen world model shows what it imagines as 4D point clouds, with a mean point error within 1.1 cm over 200 steps. Under the policy-learning protocols of OGBench and CortexBench, JEPA4R leads pixel JEPA models on OGBench Cube-Single, Cube-Double, Cube-Triple and Scene, and ranks first on MetaWorld and Adroit Relocate with 98.4% and 88.0%, above the runner-up, R3M, at 96.0% and 65.3%. Trained only in a digital twin, JEPA4R and its policy heads run zero-shot on the real arm with both a gripper and a dexterous hand.",
      "authors": [
        "Jiarui Dong",
        "Zipeng Liang",
        "Yanjun Li",
        "Zeyu Zhang",
        "Heejeong Nam",
        "Haoyu Chen",
        "Hao Tang"
      ],
      "affiliations": [
        "Peking University",
        "University of California, Berkeley",
        "Brown University",
        "University of Oulu",
        "UC Berkeley BAIR"
      ],
      "arxiv_id": "2611.19771",
      "doi": "10.48550/arxiv.2611.19771",
      "source_uri": "http://arxiv.org/abs/2611.19771v1",
      "preprint_uri": "http://arxiv.org/abs/2611.19771v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.19771",
      "arxiv_categories": [
        "cs.RO",
        "cs.CV"
      ],
      "first_public_date": "2026-11-15",
      "publication_date": "2026-11-15",
      "updated_date": "2026-11-15",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA",
            "Joint-embedding predictive architecture"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models",
            "world model"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "dexterous hand"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "Peking University",
          "UC Berkeley",
          "Brown University"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/AIGeeksGroup/JEPA4R"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://aigeeksgroup.github.io/JEPA4R"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "AIGeeksGroup/JEPA4R",
            "url": "https://github.com/AIGeeksGroup/JEPA4R",
            "github_stars": 13,
            "stars_7d_gain": null,
            "forks": 1,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-11-17T22:44:52Z",
            "description": "JEPA4R: Embodied JEPA World Models with 4D Point Planning",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 13,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_b0bfe784ded32bf2abef",
      "title": "Imitation Bootstrapped Multi-Agent Reinforcement Learning",
      "abstract": "Demonstrations are an effective way to accelerate single-agent reinforcement learning (RL), but extending this idea to multi-agent reinforcement learning (MARL) is non-trivial as it is difficult and often impossible for a single person to teleoperate multiple agents simultaneously. Round-Robin Behavior Cloning (R2BC) addresses this by letting a single demonstrator control one agent at a time while the others execute their current policies. However, the resulting imitation policies are limited by the quality of the demonstrations. We propose Imitation Bootstrapped Multi-Agent Reinforcement Learning (IBMARL), a framework that extends Imitation Bootstrapped Reinforcement Learning (IBRL) to cooperative teams and uses R2BC to train the imitation policies. At each time step, every agent receives one action proposal from its imitation policy and one from its RL policy, and an ensemble of centralized critics selects among the per-agent combinations of the two. A gated imitation penalty, a soft Q-filtered behavior cloning loss, regularizes each RL policy toward its imitation policy only where the critics value the imitation action more, so that after training each agent executes its RL policy alone, without the centralized critics. On four cooperative multi-agent RL benchmarks, IBMARL surpasses its imitation policies $2.6$-$4.2\\times$ faster than demonstration-based baselines on two tasks, is the only method to surpass it on the other two, and exceeds the demonstrator itself on two of the four. With real human demonstrations IBMARL still surpasses imitation learning alone, and does so more than twice as fast as the best baseline.",
      "authors": [
        "Tony H. Zhang",
        "Connor Mattson",
        "Daniel S. Brown"
      ],
      "affiliations": [
        "University of Utah",
        "University of Utah SLC , UT , USA"
      ],
      "arxiv_id": "2611.18543",
      "doi": "10.48550/arxiv.2611.18543",
      "source_uri": "http://arxiv.org/abs/2611.18543v2",
      "preprint_uri": "http://arxiv.org/abs/2611.18543v2",
      "open_access_pdf": "https://arxiv.org/pdf/2611.18543",
      "arxiv_categories": [
        "cs.AI",
        "cs.MA"
      ],
      "first_public_date": "2026-11-13",
      "publication_date": "2026-11-13",
      "updated_date": "2026-11-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [
          "University of Utah"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://zhanghutony.github.io/ibmarl"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2611.16422",
      "title": "BlinkMimic: Training a Humanoid Motion Tracker in Minutes on a Single GPU",
      "abstract": "Whole-body motion tracking lets a humanoid robot follow reference motions, but training a tracking policy for a library of motions has usually taken hours of GPU time. SuperMimic showed that the policy can instead be trained by backpropagating through a world model learned from parallel simulation, and InstantTrack added Muon updates, a residual policy around the reference and an averaged deployed policy. We build on both and present BlinkMimic, a recipe that makes this training faster. On a simulated Unitree G1, BlinkMimic trains one policy for all 40 LAFAN1 clips in 3.4 minutes on a single RTX 4090, measured until three consecutive checkpoints reach a normalized return of at least 0.82 with no failed clip (mean of three seeds). We split training time into the cost of an iteration, the iterations needed to fit the motions, and the iterations needed to remove the last failures, and assign each component, inherited or new, to one of these terms. The new components are a step size that decreases once training has progressed, resets directed by failures of the deployed policy under deployment conditions, and GPU graph capture of the whole iteration. A leave-one-out ablation with three seeds per component shows which term each component affects, and further measurements of the gradient, the update rule and the failure cases explain these effects. Code and per-seed results are available at https://github.com/fuyichen0725/blinkmimic.",
      "authors": [
        "Fuyi Chen"
      ],
      "affiliations": [],
      "arxiv_id": "2611.16422",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.16422v1",
      "preprint_uri": "https://arxiv.org/abs/2611.16422",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.LG"
      ],
      "first_public_date": "2026-11-12",
      "publication_date": null,
      "updated_date": "2026-11-12",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world model"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid",
            "humanoid robot"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/fuyichen0725/blinkmimic"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "fuyichen0725/blinkmimic",
            "url": "https://github.com/fuyichen0725/blinkmimic",
            "github_stars": 348,
            "stars_7d_gain": 2,
            "forks": 28,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-11-03T01:58:28Z",
            "description": "Whole-body motion tracking for the Unitree G1 in about 3 minutes on one GPU.",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 348,
        "max_stars_7d_gain": 2
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_5f3d258114fd823e4ab8",
      "title": "DecArena: Evaluating Large-Scale Decentralized Multi-Agent Collaboration",
      "abstract": "Emerging personal AI agents raise fundamental scalability and privacy concerns for centralized multi-agent systems (MASs), which rely on a global orchestrator with broad access to agents, resources, and communication. In decentralized environments, global visibility is unavailable. Agents need to proactively discover non-local resources (e.g. tools, skills), and collaborate with other agents to solve tasks. We study decentralized multi-agent collaboration under graph-constrained communication, a natural reflection of human structures. Each agent observes only its local state and can interact only with neighboring agents. We introduce a benchmark with synthetic scalable distributed tool calling with 100K+ tools. Our experiments reveal that recent LLM agents struggle to discover non-local relevant resources and collaborate in decentralized setting. Moreover, standard reinforcement learning fails to reliably overcome this limitation, suggesting that decentralized MAS needs more explicit harness mechanisms for effective collaboration, even using SOTA LLMs. We then present a strong baseline \\textbf{GraphHarness}, combining topology-aware warmup with self-improving LLM-based routing. Results show that GraphHarness substantially improves task success (+48.5) and produces higher quality collaboration (+30.6), while using fewer costs (+34.0) than baselines.",
      "authors": [
        "Jiali Cheng",
        "Oleg Rokhlenko",
        "Joo-Kyung Kim",
        "Hadi Amiri",
        "Xingzhi Guo"
      ],
      "affiliations": [
        "University of Massachusetts Lowell",
        "Amazon (United States)",
        "University of Massachusetts Lowell ,",
        "Amazon Alexa AI"
      ],
      "arxiv_id": "2611.15521",
      "doi": "10.48550/arxiv.2611.15521",
      "source_uri": "http://arxiv.org/abs/2611.15521v1",
      "preprint_uri": "http://arxiv.org/abs/2611.15521v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.15521",
      "arxiv_categories": [
        "cs.MA",
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2026-11-11",
      "publication_date": "2026-11-11",
      "updated_date": "2026-11-11",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rsi_self_improve",
          "label_zh": "递归自我改进 / 自我演化",
          "matched_terms": [
            "self-improving"
          ]
        },
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "expanded",
        "label_zh": "扩展机构通道",
        "matched_institutions": [
          "Amazon"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_11bad2baf296f7f2c153",
      "title": "La-JEPA: Compact Robot Policies with Latent World Modeling",
      "abstract": "World-action models adapt pretrained video generators, and vision-language-action models build on vision-language backbones, tying policy architecture and inference cost to large transformers designed for generation rather than control. While recent world-action models mostly scale the video backbone and its data, we argue that the choice of latent space is just as critical, and that the policy should be trained natively in that space. We introduce Latent Action JEPA (La-JEPA), a compact world-action model whose policy transformer is trained from scratch in the feature space of a pretrained V-JEPA 2.1 encoder; it predicts future features with actions during training and generates only actions at inference. Among policies without embodied pretraining, La-JEPA achieves state-of-the-art average RoboTwin 2.0 success under both clean-only and full training, and state-of-the-art LIBERO-Plus success with corrected instructions, while using far fewer parameters than the strongest competitors; with full training, its success scales with model size up to 2.1B. Its S and B policies run two to five times faster than Fast-WAM and Faster-WAM while outperforming both on LIBERO-Plus and RoboTwin 2.0, and La-JEPA outperforms the closest JEPA-based methods, LeapBot-WA and JEPA-WAM, without their pretrained policy backbones. On four real-robot tasks, its average success is comparable to $π_{0.5}$. A design study shows that JEPA features outperform video VAE latents, most clearly out of distribution, and that training-time future prediction improves the policy even when skipped at inference. Tailoring the policy's design, including its latent space, to control can thus matter more than the knowledge transferred from a pretrained generative backbone, suggesting that robot foundation models may benefit from architectures designed for control rather than inherited from generation.",
      "authors": [
        "Mateo Clemente",
        "George Z. Xue",
        "Amin Abyaneh",
        "Liheng Ma",
        "Rui Heng Yang",
        "Tongtong Cao",
        "Zhanguang Zhang",
        "Yingxue Zhang"
      ],
      "affiliations": [
        "Huawei Technologies (China)",
        "University of Toronto",
        "McGill University",
        "Mila - Quebec Artificial Intelligence Institute",
        "Huawei Technologies Ltd",
        "Mila -Quebec Artificial Intelligence Institute"
      ],
      "arxiv_id": "2611.08156",
      "doi": "10.48550/arxiv.2611.08156",
      "source_uri": "http://arxiv.org/abs/2611.08156v2",
      "preprint_uri": "http://arxiv.org/abs/2611.08156v2",
      "open_access_pdf": "https://arxiv.org/pdf/2611.08156",
      "arxiv_categories": [
        "cs.RO",
        "cs.CV",
        "cs.LG"
      ],
      "first_public_date": "2026-11-05",
      "publication_date": "2026-11-05",
      "updated_date": "2026-11-20",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA",
            "V-JEPA"
          ]
        },
        {
          "id": "vla",
          "label_zh": "视觉语言动作模型",
          "matched_terms": [
            "vision-language-action models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "University of Toronto",
          "McGill University",
          "Huawei",
          "Mila"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/mt-clemente/lajepa"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "mt-clemente/lajepa",
            "url": "https://github.com/mt-clemente/lajepa",
            "github_stars": 3,
            "stars_7d_gain": 2,
            "forks": 0,
            "language": null,
            "license": null,
            "pushed_at": "2026-12-02T15:06:07Z",
            "description": null,
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 3,
        "max_stars_7d_gain": 2
      },
      "citation_count": 3,
      "venue": {
        "venue_tier": "under_review_or_withdrawn",
        "venue_tier_label_zh": "OpenReview 在审/撤稿",
        "is_official_verified": false,
        "venue_name": "ICLR 2027 Conference Submission",
        "venue_series": "ICLR",
        "venue_year": 2027,
        "venue_track": "preprint",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=bnXZ71rCNk",
            "venue_status": "under_review"
          }
        ],
        "verified_at": "2026-12-01T05:55:57.433453+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_2adb88bc02a3821cfeec",
      "title": "s$^3$: Simple Scaling of Swarms via Cooperative Multi-agent RL",
      "abstract": "Groups can achieve more than individuals in the same amount of time, but only if their members coordinate: they must decide who works on what and what to share. However, this organization in multi-agent systems today usually comes from arbitrary, static harnesses designed a priori without adapting to agent behaviors or task specifications. We ask whether agents can instead learn to organize themselves. We introduce s$^3$, the first multi-agent reinforcement learning method in which agents decide for themselves how long to work alone and when to share findings or read teammates' messages, with no predefined organization or roles. Our s$^3$ agents learn to take different approaches, read each other's work, exhibit emergent roles that complement each other in the swarm, and generalize to bigger teams. We study both coordination, where agents must combine private information, and parallel exploration, where sharing discoveries can make search more efficient. With matched training and inference budgets, s$^3$, swarms evaluated with twice as many agents as in training solve over 25$\\times$ more coordination problems than the strongest baseline, and in exploration, communicating agents reduce repeated work by nearly 50% and outperform best-of-N by up to 9.4 percentage points. Rather than being designed in advance, s$^3$ enables organization to emerge from a shared goal. This opens the door to capable systems built from many models that learn to work together.",
      "authors": [
        "Kunal Jha",
        "Gonçalo Faria",
        "Shuyue Stella Li",
        "Scott Geng",
        "Faeze Brahman",
        "Noah A. Smith",
        "Yulia Tsvetkov",
        "Max Kleiman-Weiner",
        "Natasha Jaques"
      ],
      "affiliations": [
        "University of Washington",
        "Allen Institute for Artificial Intelligence",
        "Equal contribution",
        "Equal"
      ],
      "arxiv_id": "2611.08615",
      "doi": "10.48550/arxiv.2611.08615",
      "source_uri": "http://arxiv.org/abs/2611.08615v2",
      "preprint_uri": "http://arxiv.org/abs/2611.08615v2",
      "open_access_pdf": "https://arxiv.org/pdf/2611.08615",
      "arxiv_categories": [
        "cs.MA",
        "cs.AI"
      ],
      "first_public_date": "2026-11-05",
      "publication_date": "2026-11-05",
      "updated_date": "2026-12-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-agent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "University of Washington",
          "Allen Institute for AI"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 1,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_09b26f0e2563b36492e8",
      "title": "H^2MARL: Hierarchical Heterogeneous Multi-agent Reinforcement Learning for Humanoid Robot Control",
      "abstract": "Coordinated whole-body control of humanoid robots remains challenging due to high-dimensional coupled dynamics and substantial physical heterogeneity across joint degrees of freedom (JDoFs). Existing multi-agent reinforcement learning methods either employ coarse agent partitions or directly apply generic heterogeneous-agent algorithms, while hierarchical controllers commonly optimize high-level planning and low-level execution independently, leading to uncoordinated motion. In this paper, we propose H^2MARL, a hierarchical heterogeneous multi-agent reinforcement learning framework with two key mechanisms. We first formulate humanoid whole-body control using a JDoF-level physical-heterogeneity-aware policy factorization, where each torque-actuated JDoF is conditioned on an explicit descriptor of its actuation, kinematic, and dynamic properties. Moreover, we develop a closed-loop policy-executor co-optimization mechanism that jointly adapts the high-level pose planner and the low-level joint executor using shared interaction trajectories, thereby reducing the distribution mismatch between planning and execution. Extensive experiments in MuJoCo and Isaac Gym demonstrate that H^2MARL consistently improves locomotion stability, gait coordination, and motion quality over homogeneous, coarse-grained, and independently optimized alternatives.",
      "authors": [
        "Xuemin Hu",
        "Kaixin Li",
        "Qingqing Xia",
        "Yuxin Wang",
        "Wei Xie",
        "Bo Tang",
        "Long Chen"
      ],
      "affiliations": [
        "Hubei University",
        "Worcester Polytechnic Institute",
        "Chinese Academy of Sciences",
        "Institute of Automation",
        "School of Artificial Intelligence , Hubei University , Wuhan , China",
        "Worcester Polytechnic Institute , Worcester , MA , USA",
        "Institute of Automation , Chinese Academy of Sciences , Beijing , China"
      ],
      "arxiv_id": "2611.06523",
      "doi": "10.48550/arxiv.2611.06523",
      "source_uri": "http://arxiv.org/abs/2611.06523v1",
      "preprint_uri": "http://arxiv.org/abs/2611.06523v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.06523",
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-11-04",
      "publication_date": "2026-11-04",
      "updated_date": "2026-11-04",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-agent"
          ]
        },
        {
          "id": "whole_body_control",
          "label_zh": "全身控制",
          "matched_terms": [
            "whole-body control"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid Robot",
            "humanoid robots",
            "humanoid"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [
          "Hubei University",
          "Worcester Polytechnic Institute",
          "Chinese Academy of Sciences",
          "Institute of Automation"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_6d63d4ef6a9f607829e8",
      "title": "Bayesian Offline Multi-Agent Reinforcement Learning with Latent World Models",
      "abstract": "Model-based offline multi-agent reinforcement learning (MARL) provides a promising approach to multi-agent decision-making under partial observability, where the global state is unavailable from offline data. However, limited dataset coverage can lead to substantial out-of-distribution (OOD) model errors, which may mislead policy optimization and degrade downstream performance. Existing model-based offline MARL methods typically rely on access to global states or mitigate model errors through pessimistic or conservative policy optimization, leaving the reliability and refinement of learned world models less explored. We propose a Bayesian offline MARL framework that infers latent global states from decentralized observation-action histories and iteratively refines a posterior world model using only offline data. Building on posterior information loss, we extend this criterion to the multi-agent setting as multi-agent posterior information loss (MPIL), which provides a reliability measure for world model refinement and offline evaluation. Theoretically, we establish an upper bound on policy regret that is monotonic in MPIL and further characterize its dependence on the size and state-joint-action coverage of the offline dataset. Experiments on partially observable multi-agent variants of D4RL MuJoCo tasks demonstrate competitive policy performance across diverse offline data conditions, while MPIL-guided refinement improves world model prediction and downstream policy performance. These results support a principled connection between world model reliability, offline data coverage, and policy performance in partially observable offline MARL.",
      "authors": [
        "Xi Xiong",
        "Lu Liu",
        "Yiming Li",
        "Jakob Foerster"
      ],
      "affiliations": [
        "Tongji University",
        "University of Oxford",
        "British Open-ended Learning and Discovery Lab (BOLD)"
      ],
      "arxiv_id": "2610.39576",
      "doi": "10.48550/arxiv.2610.39576",
      "source_uri": "http://arxiv.org/abs/2610.39576v2",
      "preprint_uri": "http://arxiv.org/abs/2610.39576v2",
      "open_access_pdf": "https://arxiv.org/pdf/2610.39576",
      "arxiv_categories": [
        "cs.MA"
      ],
      "first_public_date": "2026-10-29",
      "publication_date": "2026-10-29",
      "updated_date": "2026-11-01",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "Latent World Models",
            "world models",
            "world model"
          ]
        },
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "University of Oxford"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_4f4d7a69dd74fa23025f",
      "title": "Learning to Reason from Reference Samples Alone: Reinforced Adversarial Learning for Modern LLM Post-Training",
      "abstract": "In many settings where LLM post-training is desirable, high-quality answers are recognizable but difficult to score with explicit rewards. Reinforcement learning with verifiable rewards (RLVR) is limited to tasks where an explicit correctness signal is available. Prior adversarial approaches to training reasoning LLMs either complement verifiable rewards with co-trained critics or require reference reasoning traces. We ask whether a co-trained LLM judge can turn reference answers alone into the sole reward for on-policy post-training of reasoning LLMs. We call this method Reinforced Adversarial Learning (RAL). We first validate RAL on three verifiable tasks (integer multiplication, code-based arithmetic-expression synthesis, and SMILES-to-formula translation), using the verifiers only for evaluation. With sufficiently capable judges and enough training, RAL matches direct RLVR. We then apply RAL to scientific abstract generation in two settings. In the first setting, RAL guides the generator to produce abstracts in the scientific domain of the reference abstracts, even though the prompt leaves that domain unspecified. In the second setting, we generate abstracts for U.S. National Institutes of Health grant proposals conditioned on the grant title. Human scientists and an ensemble of LLM judges find our generations harder to distinguish from real abstracts than those of frontier-LLM baselines. These results suggest a path toward post-training reasoning models in scientific and other high-value domains, where increasingly capable judges infer hard-to-specify reward functions from example answers.",
      "authors": [
        "Albert Bou",
        "Javier Valdes-Aleman",
        "Jon M. Laurent",
        "Samuel G. Rodriques",
        "Andrew D. White",
        "Michaela Hinks",
        "Siddharth Narayanan"
      ],
      "affiliations": [
        "Edison Scientific Inc. (United States)",
        "Edison Scientific Inc. San Francisco , CA , USA"
      ],
      "arxiv_id": "2610.38851",
      "doi": "10.48550/arxiv.2610.38851",
      "source_uri": "http://arxiv.org/abs/2610.38851v3",
      "preprint_uri": "http://arxiv.org/abs/2610.38851v3",
      "open_access_pdf": "https://arxiv.org/pdf/2610.38851",
      "arxiv_categories": [
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2026-10-28",
      "publication_date": "2026-10-28",
      "updated_date": "2026-11-10",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "Reinforcement learning with verifiable rewards",
            "RLVR"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [
          "Edison Scientific Inc. (United States)"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_05769a0b1de477eb4466",
      "title": "Learning Force-Reactive Humanoid Loco-Manipulation",
      "abstract": "Many everyday tasks require controlling contact force as well as motion. On a humanoid, this force must often be coordinated across both hands and the whole body, and cannot be specified by kinematic trajectories alone. Therefore, we present FLORE, a framework for learning force-reactive humanoid loco-manipulation. We collect robot-free demonstrations using two force-sensing UMI-style handheld grippers for hand motion and contact wrenches, and wearable trackers for body motion. A force-reactive diffusion policy takes vision, proprioception, and measured wrenches as input, then predicts actions and per-hand force commands. A hybrid compliance whole-body controller with force tracking executes these commands while maintaining balance: an integral of the force error measured by real force/torque (F/T) sensors lets each hand track force accurately along the commanded direction and remain compliant along the others. In simulation, the controller tracks per-hand force commands of varied magnitude and direction, with little loss in whole-body motion accuracy. Across three contact-rich tasks on the robot, the force-reactive policy succeeds in 80% of rollouts, compared with 26.7% for a position-only policy trained on the same demonstrations and executed by the same controller. For more details, please visit our website: https://louis-leee.github.io/FLoRe/.",
      "authors": [
        "Sihang Li",
        "Xiaofeng Guo",
        "Jinkun Cao",
        "Charlie Cheng",
        "Ruihan Yang",
        "Chen Feng",
        "Guanya Shi",
        "Haozhi Qi"
      ],
      "affiliations": [
        "Amazon (United States)",
        "New York University",
        "Carnegie Mellon University",
        "University of Chicago",
        "Amazon FAR (Frontier AI & Robotics)",
        "University of Chicago FLoRe"
      ],
      "arxiv_id": "2610.35862",
      "doi": "10.48550/arxiv.2610.35862",
      "source_uri": "http://arxiv.org/abs/2610.35862v1",
      "preprint_uri": "http://arxiv.org/abs/2610.35862v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.35862",
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.LG",
        "eess.SY"
      ],
      "first_public_date": "2026-10-26",
      "publication_date": "2026-10-26",
      "updated_date": "2026-10-26",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "diffusion_policy",
          "label_zh": "扩散策略",
          "matched_terms": [
            "diffusion policy"
          ]
        },
        {
          "id": "whole_body_control",
          "label_zh": "全身控制",
          "matched_terms": [
            "whole-body controller"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "NYU",
          "Carnegie Mellon University",
          "University of Chicago",
          "Amazon"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://louis-leee.github.io/FLoRe"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 1,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_52ce4b0e5e02fc1a4273",
      "title": "RSI Arena: Towards Recursive Self-Improvement with Human Feedback",
      "abstract": "Can AI agents autonomously train useful language models and improve them using feedback from users? We introduce RSI Arena, a two-stage study of autonomous post-training as a step toward recursive self-improvement. Ten frontier models act as training agents, each starting from NVIDIA Nemotron 3.5 Lightning 30B-A3B Base. During a six-day first stage, each agent has 1,000 GPU-hours and $300 in API credit on a shared 64-GPU cluster, independently selecting data, implementing training procedures, and choosing checkpoints. We evaluate their models on 20 benchmarks and through blind human evaluations. All ten agents produce working assistants, with the strongest model, trained by GPT-6 Astra, closing a median of 76% of the base-to-Instruct gap across 12 capability benchmarks. Its human-preference rating is also close to NVIDIA Instruct after statistical adjustment for answer length and formatting. In Stage 2, each agent receives the comparison records and votes involving its Stage 1 model and is given three additional days for further training. Using NVIDIA Instruct as a common reference across the two evaluation rounds, we observe an improvement from Stage 1 to Stage 2 in the style-adjusted relative rating of eight of the ten models. We show that benchmark gains were modest, with no clear link to preference gains, while some agents encouraged longer responses and one model showed increased harmful compliance on StrongREJECT. RSI Arena provides an auditable setting for studying how human feedback can guide autonomous model development. It takes a step toward recursive self-improvement with human feedback (RSIHF), in which people help define what improvement means for the AI systems they use.",
      "authors": [
        "Yue Huang",
        "Yanbo Wang",
        "Lichi Li",
        "Yuanyuan Chen",
        "Andreas Alexander Haupt",
        "Xiaonan Luo",
        "Zheyuan Liu",
        "Jihye Choi",
        "Felix Juefei-Xu",
        "Xiangliang Zhang",
        "Radha Poovendran",
        "Misha Sra",
        "Ying Liu",
        "Ben Burtenshaw",
        "Thomas Wolf",
        "Alex Pentland",
        "Zichen Chen",
        "Zhangchen Xu"
      ],
      "affiliations": [
        "University of Notre Dame",
        "University of California, Los Angeles",
        "Nvidia (United States)",
        "Stanford University",
        "New York University",
        "University of Washington",
        "University of California, Santa Barbara",
        "Massachusetts Institute of Technology",
        "University of California , Los Angeles",
        "NVIDIA Research"
      ],
      "arxiv_id": "2610.33624",
      "doi": "10.48550/arxiv.2610.33624",
      "source_uri": "http://arxiv.org/abs/2610.33624v1",
      "preprint_uri": "http://arxiv.org/abs/2610.33624v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.33624",
      "arxiv_categories": [
        "cs.CL",
        "cs.AI"
      ],
      "first_public_date": "2026-10-24",
      "publication_date": "2026-10-24",
      "updated_date": "2026-10-24",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rsi_self_improve",
          "label_zh": "递归自我改进 / 自我演化",
          "matched_terms": [
            "RSI",
            "Recursive Self-Improvement"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "UCLA",
          "Stanford University",
          "NYU",
          "University of Washington",
          "MIT",
          "NVIDIA"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://rsiarena.org"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 3,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_7681a4af612908af4819",
      "title": "Flat-RLVR: Sharpness-Aware Reinforcement Learning with Verifiable Rewards for Reasoning Capacity in LLMs",
      "abstract": "Reinforcement learning with verifiable rewards (RLVR), particularly through group-relative policy optimization (GRPO), has emerged as a central paradigm for the post-training of large language models (LLMs). While RLVR is highly effective at enhancing the reasoning capabilities of LLMs, it commonly induces \\textit{distribution sharpening}, whereby the policy distribution becomes excessively peaked and rare-yet-correct trajectories are progressively suppressed, thus diminishing sample diversity. To this end, we promote flat-reward optima in RLVR to smooth the policy distribution. We theoretically link flat reward RLVR to reduced distribution sharpening, and empirically show improved sample diversity while maintaining single-attempt accuracy. Our method, called \\texttt{Flat}-RLVR, searches for flat reward regions via sharpness-aware minimization during LLM post-training, combining this with GRPO variants to achieve better trade-offs between sampling efficiency and reasoning capacity.",
      "authors": [
        "Yeonbum Kim",
        "Hyun Kyu Lee",
        "Sung Whan Yoon"
      ],
      "affiliations": [
        "Ulsan National Institute of Science and Technology",
        "Graduate School of Artificial Intelligence , Ulsan National Institute of Science and Technology , Ulsan , Republic of Korea",
        "Department of Electrical Engineering , Ulsan National Institute of Science and Technology (UNIST) , Ulsan , Republic of Korea"
      ],
      "arxiv_id": "2610.29281",
      "doi": "10.48550/arxiv.2610.29281",
      "source_uri": "http://arxiv.org/abs/2610.29281v1",
      "preprint_uri": "http://arxiv.org/abs/2610.29281v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.29281",
      "arxiv_categories": [
        "cs.LG",
        "cs.AI"
      ],
      "first_public_date": "2026-10-21",
      "publication_date": "2026-10-21",
      "updated_date": "2026-10-21",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "RLVR",
            "Reinforcement Learning with Verifiable Rewards",
            "GRPO"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLMs",
            "large language models",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [
          "Ulsan National Institute of Science and Technology"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 1,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_f6c730eec61fb1f6a6e2",
      "title": "SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model",
      "abstract": "Tracking large human-motion datasets has become the dominant route to general, expressive humanoid whole-body control, but scaling across many motions is expensive. Current pipelines use model-free reinforcement learning, either merging per-motion specialists through lossy distillation, or brute-forcing a single policy with cluster-scale compute. SuperMimic amortizes learning across all motions with one differentiable world model of their shared dynamics, fit from logged transitions of a standard rigid-body simulator. The world model and the tracking policy train together in one loop, and backpropagation-through-time over short imagined rollouts gives the policy analytic gradients. Fast imagined rollouts and analytic gradients make policy learning efficient. In 3 hours on a single GPU, SuperMimic surpasses the return of a state-of-the-art motion tracker baseline trained for 7 days on 128 GPUs. It reduces GPU-hours by more than $1000\\times$ and fails on only 25 of 129,514 benchmark motions, versus 179 failures for the baseline. After 9.8 hours on two GPUs, SuperMimic achieves zero failures. From 1 to 264 hours of motion, the world model's prediction error stays stable, and GPU-hours to a target return grow slowly. Our policy transfers to a physical Unitree G1 across diverse and acrobatic motions. SuperMimic removes compute as the bottleneck to scaling humanoid whole-body control, making it practical to measure motion-tracking scaling laws.",
      "authors": [
        "Qiayuan Liao",
        "Yiyang Shao",
        "Junfeng Long",
        "Kevin Zakka",
        "Roberto Horowitz",
        "Pieter Abbeel",
        "Koushil Sreenath"
      ],
      "affiliations": [
        "University of California, Berkeley",
        "UC Berkeley https"
      ],
      "arxiv_id": "2610.28480",
      "doi": "10.48550/arxiv.2610.28480",
      "source_uri": "http://arxiv.org/abs/2610.28480v3",
      "preprint_uri": "http://arxiv.org/abs/2610.28480v3",
      "open_access_pdf": "https://arxiv.org/pdf/2610.28480",
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-10-20",
      "publication_date": "2026-10-20",
      "updated_date": "2026-11-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Model"
          ]
        },
        {
          "id": "whole_body_control",
          "label_zh": "全身控制",
          "matched_terms": [
            "Whole-Body Control"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "UC Berkeley"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://supermimic.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 40,
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "CoRL 2026 Oral",
        "venue_series": "CoRL",
        "venue_year": 2026,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=psNqjklVOK",
            "venue_status": "official_verified_accepted"
          }
        ],
        "verified_at": "2026-12-01T05:50:59.787075+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_e138ad5554c5cf62b3d5",
      "title": "Slot-JEPA: Object-Structured Prediction Interfaces for Latent World Models",
      "abstract": "As a prototypical latent world model, Joint-Embedding Predictive Architectures (JEPAs) provide strong semantic representations. However, dense patch representations expose a redundant interface to downstream predictors, which must implicitly infer spatial organization and temporal correspondence, presenting three challenges. First, object information is distributed across patches, forcing each downstream predictor to redundantly recover object structure that could otherwise be reused across tasks before modeling interactions. Second, the lack of explicit entity correspondence across time makes historical transitions expensive, restricting the predictor's flexibility in utilizing context. Third, without explicit transport structure, existing JEPA models typically use pointwise l1/l2 distances, which are insensitive to spatial displacement when predicted and goal supports are largely disjoint. We propose the Slot-based Joint-Embedding Predictive Architecture (Slot-JEPA), which decomposes dense representations into stable semantic slots and time-varying spatial masks. Pretrained once and frozen downstream, this decomposition exposes a reusable object-structured interface. Building on it, our Transition Memory Predictor (TMP) stores visual transitions as compact masks and retrieves useful context using statistics of corresponding slots. Its two branches separate slot-specific dynamics from shared cross-slot dynamics. We further use Unbalanced Optimal Transport (UOT) to supervise mask prediction and evaluate candidate plans by transporting mass between aligned predicted and goal masks, providing a signal better aligned with spatial progress. Across seven visual-understanding benchmarks, the slot-reconstructed features remain transferable. Slot-JEPA also improves goal-conditioned planning across six planar environments and four robotic arm planning tasks on the REALM-JEPA benchmark.",
      "authors": [
        "Peisong Wen",
        "Qianqian Xu",
        "Minye Lei",
        "Siran Dai",
        "Yang Liu",
        "Qingming Huang"
      ],
      "affiliations": [
        "University of Chinese Academy of Sciences",
        "Chinese Academy of Sciences",
        "Institute of Computing Technology",
        "Beijing Academy of Artificial Intelligence",
        "Institute of Information Engineering",
        "School of Computer Science and Technology , University of Chinese Academy of Sciences",
        "State Key Laboratory of AI Safety , Institute of Computing Technology , Chinese Academy of Sciences",
        "Institute of Information Engineering , Chinese Academy of Sciences",
        "School of Cyber Security , University of Chinese Academy of Sciences"
      ],
      "arxiv_id": "2610.28074",
      "doi": "10.48550/arxiv.2610.28074",
      "source_uri": "http://arxiv.org/abs/2610.28074v1",
      "preprint_uri": "http://arxiv.org/abs/2610.28074v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.28074",
      "arxiv_categories": [
        "cs.AI",
        "cs.CV"
      ],
      "first_public_date": "2026-10-20",
      "publication_date": "2026-10-20",
      "updated_date": "2026-10-20",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA",
            "Joint-Embedding Predictive Architectures",
            "Joint-Embedding Predictive Architecture"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "Latent World Models",
            "latent world model"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "robotic arm"
          ]
        }
      ],
      "institution_channel": {
        "channel": "expanded",
        "label_zh": "扩展机构通道",
        "matched_institutions": [
          "BAAI"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 3,
      "venue": {
        "venue_tier": "under_review_or_withdrawn",
        "venue_tier_label_zh": "OpenReview 在审/撤稿",
        "is_official_verified": false,
        "venue_name": "ICLR 2027 Conference Submission",
        "venue_series": "ICLR",
        "venue_year": 2027,
        "venue_track": "preprint",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=pP6eBCqjLf",
            "venue_status": "under_review"
          }
        ],
        "verified_at": "2026-12-02T08:50:29.143456+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2610.23234",
      "title": "MultiAgent-OPD: End-to-End Training of Hierarchical Multi-Agent Systems with On-Policy Distillation",
      "abstract": "In a hierarchical multi-agent system, a Leader assigns tasks and subagents carry them out. Jointly training the Leader and the subagents is difficult because a final answer gives only indirect feedback to the subagents. An LLM judge can score the performance of the subagents, but these scores depend on the judge's own assessment of the quality of subagents' responses. We present MultiAgent-OPD, which combines on-policy distillation with reinforcement learning to jointly train a shared-parameter Leader-Searcher-Answerer team end to end. We first train a Teacher in a Searcher-Answerer workflow using answer correctness. During team training, the frozen Teacher scores student-generated search and summary tokens to provide local process supervision for the Searchers, while the Leader learns from team success and the Answerer from candidate correctness. Across seven datasets, the trained system reaches 38.68% macro avg@4, exceeding Prompted Critic by 4.06 percentage points and C-MAS + RL, the trained cascaded multiagent system, by 2.61 percentage points. The team also solves more questions within four attempts.",
      "authors": [
        "Yuhan Sun",
        "Jiaxin Zhao",
        "Yongdong Luo",
        "Yibo Hu",
        "Meiguang Jin",
        "Junfeng Ma",
        "Weixun Wang",
        "Weihang Pan",
        "Zhongan Bi"
      ],
      "affiliations": [],
      "arxiv_id": "2610.23234",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2610.23234v2",
      "preprint_uri": "https://arxiv.org/abs/2610.23234",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL"
      ],
      "first_public_date": "2026-10-16",
      "publication_date": null,
      "updated_date": "2026-10-20",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "MultiAgent",
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_f07abeb17dbcec198cc3",
      "title": "LeWAM: End-to-End World and Action Modeling with JEPAs",
      "abstract": "Joint-embedding predictive architectures (JEPAs) learn compact latent world models without pixel reconstruction. Existing JEPA pipelines typically train visual representations and action-conditioned dynamics before adding a control policy or solver. We introduce LeWAM, an end-to-end JEPA for control with: (1) a joint training objective over next latent state prediction and action flow matching, and (2) an isotropic Gaussian constraint on the latent state, enabling a single model to support direct policy execution and efficient planning by evaluating sampled actions with its learned latent dynamics. Compared with prior JEPAs in visual planning, LeWAM improves success rate from 28.6% to 89.7% on contact-rich tasks and from 10.9% to 46.2% on long-horizon tasks, and plans 32.3 times faster. On behavior cloning tasks in simulation and physical robots, LeWAM is also competitive with established methods. Interpretability analyses show that LeWAM learns control-relevant representations and action distributions effectively guiding test-time planning and control.",
      "authors": [
        "Minghao Fu",
        "Tavis Siebert",
        "Eryk Halicki",
        "Randall Balestriero"
      ],
      "affiliations": [
        "University of California San Diego",
        "ETH Zurich",
        "University of British Columbia",
        "Brown University",
        "UC San Diego",
        "Brown University Website"
      ],
      "arxiv_id": "2610.12818",
      "doi": "10.48550/arxiv.2610.12818",
      "source_uri": "http://arxiv.org/abs/2610.12818v1",
      "preprint_uri": "http://arxiv.org/abs/2610.12818v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.12818",
      "arxiv_categories": [
        "cs.RO",
        "cs.AI"
      ],
      "first_public_date": "2026-10-08",
      "publication_date": "2026-10-08",
      "updated_date": "2026-10-08",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "Joint-embedding predictive architectures",
            "JEPA"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "latent world models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "UCSD",
          "ETH Zurich",
          "UBC",
          "Brown University"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://le-wam.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 3,
      "venue": {
        "venue_tier": "under_review_or_withdrawn",
        "venue_tier_label_zh": "OpenReview 在审/撤稿",
        "is_official_verified": false,
        "venue_name": "ICLR 2027 Conference Submission",
        "venue_series": "ICLR",
        "venue_year": 2027,
        "venue_track": "preprint",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=aOc1yAaYmW",
            "venue_status": "under_review"
          },
          {
            "source": "semanticscholar",
            "uri": "https://www.semanticscholar.org/paper/dea7f4f155666b52d161e72f81a274e18406b68f",
            "venue_status": "unverified"
          }
        ],
        "verified_at": "2026-12-02T08:47:53.245341+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_5c8ffa65317aa2466bfb",
      "title": "Continual Graph Multi-Agent Reinforcement Learning",
      "abstract": "In Continual Multi-Agent Reinforcement Learning (CMARL), agents learn cooperative policies across sequences of tasks, aiming to adapt effectively to new tasks while preserving the ability to solve previously encountered ones. In many applications, tasks differ in their underlying structure, which can represent, for example, distinct operational conditions or target configurations (e.g., different network topologies in power grids or arrangements in formation control). Existing CMARL methods lack dedicated mechanisms to leverage this structural information when learning new tasks, failing to promote transfer and mitigate forgetting. To fill this gap, we propose Continual Graph Multi-Agent Reinforcement Learning (CGMARL), a novel framework for CMARL problems in which task sequences are mapped into a series of attributed graphs, each modeling a task-specific structure. In CGMARL, each graph determines the environment dynamics (next states and/or rewards) and the number of agents for the corresponding task. Then, we present Graph-based Formation (GRAFO), the first CGMARL benchmark, and show how forgetting arises in this setting. Finally, to address this limitation, we propose Frozen Graph Encoder (FROG), a method that relies on a frozen graph backbone to preserve past structural information in graph-based CMARL policies. Experiments on GRAFO show that pairing FROG with existing CL methods substantially improves performance on multiple CGMARL scenarios.",
      "authors": [
        "Tommaso Marzi",
        "Ahmed Hendawy",
        "Jan Peters",
        "Carlo D'Eramo",
        "Andrea Cini",
        "Cesare Alippi"
      ],
      "affiliations": [
        "Dalle Molle Institute for Artificial Intelligence Research",
        "Università della Svizzera italiana",
        "Technische Universität Darmstadt",
        "Hessian Center for Artificial Intelligence",
        "German Research Centre for Artificial Intelligence",
        "University of Würzburg",
        "École Polytechnique Fédérale de Lausanne",
        "Politecnico di Milano",
        "IDSIA USI-SUPSI , Università della Svizzera italiana , Lugano , Switzerland",
        "Hessian.AI",
        "Technical University of Darmstadt , Darmstadt , Germany",
        "Technical University of Darmstadt, Darmstadt, Germany",
        "Robotics Institute Germany (RIG)",
        "German Research Center for AI (DFKI)",
        "University of Würzburg , Würzburg , Germany",
        "EPFL , Lausanne , Switzerland",
        "Politecnico di Milano , Milan , Italy"
      ],
      "arxiv_id": "2610.10302",
      "doi": "10.48550/arxiv.2610.10302",
      "source_uri": "http://arxiv.org/abs/2610.10302v1",
      "preprint_uri": "http://arxiv.org/abs/2610.10302v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.10302",
      "arxiv_categories": [
        "cs.LG"
      ],
      "first_public_date": "2026-10-07",
      "publication_date": "2026-10-07",
      "updated_date": "2026-10-07",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "EPFL"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "under_review_or_withdrawn",
        "venue_tier_label_zh": "OpenReview 在审/撤稿",
        "is_official_verified": false,
        "venue_name": "ICLR 2027 Conference Submission",
        "venue_series": "ICLR",
        "venue_year": 2027,
        "venue_track": "preprint",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=6KPJh3fbYl",
            "venue_status": "under_review"
          }
        ],
        "verified_at": "2026-12-01T09:15:04.976677+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_f696e5621425e65086b6",
      "title": "Informationally Decoupled Trajectory Design for Sim-to-Real System Identification",
      "abstract": "Sampling-based system identification estimates physically meaningful parameters by tuning a simulator to reproduce the target system dynamics, providing an interpretable approach to improving sim-to-real transfer. Yet when the collected trajectories do not distinguish the effects of different parameters, multiple parameter combinations can reproduce those trajectories, leading to unreliable parameter estimates. To address this challenge, we introduce an Informationally Decoupled Trajectory Design framework (IDTD), which formulates the objective for the exploration policy built on the Schur complement score derived from the Fisher information matrix. To faithfully reflect parameter separability in the exploration objective, IDTD normalizes the score against the per-parameter information, selects the most favorable trajectory segment for each parameter, and aggregates the resulting scores logarithmically. The optimized trajectory is therefore composed of complementary intervals, each exposing a distinct subset of parameters whose contribution to the motion over that interval can be attributed unambiguously. Across diverse simulation environments, ranging from a linear-dynamics system to the Go2 quadruped, G1 humanoid, and Crazyflie quadrotor, IDTD reduces the parameter identification error by 39.6% on average relative to the strongest prior active-exploration baseline and attains improved downstream policy transfer. Furthermore, we validate the proposed trajectory design on a real K1 humanoid, demonstrating that the resulting identified parameters accurately capture the real-system dynamics. Code is available at https://github.com/jsw7460/IDTD.",
      "authors": [
        "Sangwoo Shin",
        "Ashvin Anilkumar",
        "Ryan Gao",
        "Josiah P. Hanna"
      ],
      "affiliations": [
        "University of Wisconsin–Madison",
        "University of Wisconsin-Madison"
      ],
      "arxiv_id": "2610.10905",
      "doi": "10.48550/arxiv.2610.10905",
      "source_uri": "http://arxiv.org/abs/2610.10905v2",
      "preprint_uri": "http://arxiv.org/abs/2610.10905v2",
      "open_access_pdf": "https://arxiv.org/pdf/2610.10905",
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-10-07",
      "publication_date": "2026-10-07",
      "updated_date": "2026-10-27",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "sim_to_real",
          "label_zh": "仿真到现实迁移",
          "matched_terms": [
            "Sim-to-Real"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "humanoid"
          ]
        },
        {
          "id": "quadruped",
          "label_zh": "四足机器人 / 机器狗",
          "matched_terms": [
            "quadruped"
          ]
        },
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "quadrotor"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "UW-Madison"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/jsw7460/IDTD"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "jsw7460/IDTD",
            "url": "https://github.com/jsw7460/IDTD",
            "github_stars": 0,
            "stars_7d_gain": null,
            "forks": 0,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-10-22T13:39:43Z",
            "description": "Informationally decoupled trajectory design for sim-to-real system identification: active-exploration SysID built on SimForge",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 0,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2610.08927",
      "title": "Can AI Agents Make Open-Ended Scientific Discovery? Evidence from Station",
      "abstract": "Recent AI systems have made rapid progress in scientific discovery when given well-defined metrics, but whether they can autonomously undertake open-ended scientific discovery remains unclear. We investigate AI's ability to tackle open-ended tasks in Station, an open-world environment in which multiple agents simulate a scientific ecosystem. To tackle challenges specific to open-ended tasks, we propose augmenting Station with two mechanisms: a Supervisor mechanism and periodic Meta Reflection, which encourage persistent exploration even when intermediate metrics are lacking. We construct open-ended tasks from three recent oral papers presented at ICLR. We give agents the main research question studied in each paper while withholding the paper's results and disabling web access. We then measure how many of the original findings-partitioned into individual criteria-agents rediscover. We find that Station rediscovers 62.7% of the criteria on average, compared with 15.4% for Codex Multiagent-v2 and 14.4-20.6% for AI Scientist-v2. Ablation and behavioral analyses indicate that adding the two mechanisms together improves research coverage and continuity. We further evaluate Station on two open-ended tasks without oracle papers and find that some of the discoveries made by the agents closely match discoveries reported by researchers after the knowledge cutoff date. Together, these results indicate that a suitable environment can enable agents to autonomously make meaningful progress in open-ended scientific discovery.",
      "authors": [
        "Wenyu Du",
        "Stephen Chung"
      ],
      "affiliations": [],
      "arxiv_id": "2610.08927",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2610.08927v1",
      "preprint_uri": "https://arxiv.org/abs/2610.08927",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.MA"
      ],
      "first_public_date": "2026-10-06",
      "publication_date": null,
      "updated_date": "2026-10-06",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multiagent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_6da8c155591594bdc5c0",
      "title": "H-JEPA: End-to-End Learning of Hierarchical World Models for Visual Planning",
      "abstract": "Long-horizon planning with latent world models requires reasoning across timescales and levels of abstraction. Existing task-agnostic JEPA world models predict and plan in a single latent space, often at a single timescale. We introduce H-JEPA, an end-to-end recipe for training a hierarchy of action-conditioned JEPAs in which each level predicts farther ahead in its own learned latent space. Planning proceeds top-down: the top level optimizes progress toward the goal, and each level's predictions become subgoals for the planner below it. When factors in the data evolve at separated timescales, higher levels discard fast, unpredictable detail and retain slower task-relevant state. Across four simulated navigation and manipulation environments, hierarchical planning improves over a flat JEPA; on Visual AntMaze, a three-level hierarchy raises success from 18% to 73% using less planner compute. Ablations attribute these gains to both temporal decomposition and higher-level goal representations. With inverse-dynamics supervision, the approach extends to diverse real-robot videos from DROID, where hierarchy improves offline planning fidelity at lower planner compute.",
      "authors": [
        "Wancong Zhang",
        "Basile Terver",
        "Michael Rabbat",
        "Yann LeCun",
        "Randall Balestriero"
      ],
      "affiliations": [
        "New York University",
        "Institut national de recherche en sciences et technologies du numérique",
        "Brown University",
        "Advanced Machine Intelligence",
        "NYU",
        "INRIA Paris",
        "Brown University Website"
      ],
      "arxiv_id": "2610.06805",
      "doi": "10.48550/arxiv.2610.06805",
      "source_uri": "http://arxiv.org/abs/2610.06805v2",
      "preprint_uri": "http://arxiv.org/abs/2610.06805v2",
      "open_access_pdf": "https://arxiv.org/pdf/2610.06805",
      "arxiv_categories": [
        "cs.LG",
        "cs.RO"
      ],
      "first_public_date": "2026-10-05",
      "publication_date": "2026-10-05",
      "updated_date": "2026-11-01",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models",
            "latent world models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "NYU",
          "Brown University",
          "Inria"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 27,
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "LEAP 2026",
        "venue_series": null,
        "venue_year": 2026,
        "venue_track": "workshop",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=x6WSoDx3im",
            "venue_status": "official_verified_accepted"
          },
          {
            "source": "semanticscholar",
            "uri": "https://www.semanticscholar.org/paper/1b793cc81165f84d9b3fdd10b43451761b12170f",
            "venue_status": "unverified"
          }
        ],
        "verified_at": "2026-12-01T09:15:27.546763+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_a803b4801f5cbf9e799c",
      "title": "All Work And No Play Makes Jack a Dull Boy: Understanding and Preventing Catastrophic Strategy Collapse in RLVR",
      "abstract": "During post-training of large language models (LLMs) with Reinforcement Learning with Verifiable Rewards (RLVR), GRPO-style algorithms can exhibit severe late-stage collapse. Prompt-based probing reveals that this is not benign strategic pruning, but a harmful contraction of effective strategy capacity that makes distinct reasoning strategies increasingly inaccessible. To characterize this phenomenon, we define strategies through trajectory-level policy-update interactions and develop a unified theoretical framework combining optimization dynamics and information theory. We prove that major RLVR objectives progressively concentrate probability mass onto a single strategy, while sustaining nontrivial task accuracy requires a minimum strategy capacity. The conflict between these two results provides a mechanistic explanation for catastrophic collapse. We further derive the {Mirrored Entanglement Index (MEI)} as a lightweight online warning signal. To prevent collapse, we propose \\textbf{Mesh Learning}, which exposes multiple reasoning strategies and prevents any single strategy from dominating optimization. Across AIME26, AIME25, MATH-500, GPQA, and LiveCodeBench, Mesh Learning consistently outperforms strong baselines across Qwen and Phi model families, with gains of up to 13.4 pp and 11.5 pp, respectively. These results establish strategy preservation as a key principle for stable RLVR. Code is available at https://github.com/Ayanami-0123/Open-Mesh-Learning.",
      "authors": [
        "Qiyuan Huang",
        "Tianshi Xu",
        "Meng Li"
      ],
      "affiliations": [
        "Peking University"
      ],
      "arxiv_id": "2610.02835",
      "doi": "10.48550/arxiv.2610.02835",
      "source_uri": "http://arxiv.org/abs/2610.02835v1",
      "preprint_uri": "http://arxiv.org/abs/2610.02835v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.02835",
      "arxiv_categories": [
        "cs.LG"
      ],
      "first_public_date": "2026-10-02",
      "publication_date": "2026-10-02",
      "updated_date": "2026-10-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "RLVR",
            "Reinforcement Learning with Verifiable Rewards",
            "GRPO"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "large language models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "Peking University"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Ayanami-0123/Open-Mesh-Learning"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Ayanami-0123/Open-Mesh-Learning",
            "url": "https://github.com/Ayanami-0123/Open-Mesh-Learning",
            "github_stars": 2,
            "stars_7d_gain": 0,
            "forks": 0,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-10-02T03:01:05Z",
            "description": "some adjustments to VERL",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 2,
        "max_stars_7d_gain": 0
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_da13fc1aef73c6604520",
      "title": "AVL-JEPA: Preventing Causal Dynamics Information Collapse In Joint Embedding Predictive Architecture World Models",
      "abstract": "Joint embedding predictive architectures (JEPAs) predict future latent representations without reconstructing observations, enabling world models to focus on high-level semantic dynamics. However, a JEPA can preserve high dimensional visual information while discarding information about the physical consequences of actions. We call this failure mode causal dynamics information collapse and propose action-grounded vision-invariance latent (AVL) to prevent this collapse. We first use the executed action as an auxiliary dynamics anchor that encourages the model to preserve dynamics information, and then use a vision-invariance pathway which aligns perturbed and clean latent predictions without discarding dynamics information, forcing the model to fully understand and utilize causal dynamics information. We validate AVL on four robotic control tasks (TwoRoom, PushT, OGBench Cube, and Reacher), showing that it substantially improves success rates under visual perturbations while preserving clean-environment performance. We further evaluate physical consequence alignment, clean-noisy dynamics consistency, and the causal effect of targeted transition subspace erasure. Collectively, these results indicate that dynamic information causally relevant to planning is preserved from collapse under AVL.",
      "authors": [
        "Yikang Qiao",
        "Ling Zhang",
        "Ziying Song",
        "Duan Huang"
      ],
      "affiliations": [
        "Central South University",
        "Yanshan University"
      ],
      "arxiv_id": "2610.03587",
      "doi": "10.48550/arxiv.2610.03587",
      "source_uri": "http://arxiv.org/abs/2610.03587v2",
      "preprint_uri": "http://arxiv.org/abs/2610.03587v2",
      "open_access_pdf": "https://arxiv.org/pdf/2610.03587",
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-10-02",
      "publication_date": "2026-10-02",
      "updated_date": "2026-11-17",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA",
            "Joint Embedding Predictive Architecture",
            "Joint embedding predictive architectures"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [
          "Central South University",
          "Yanshan University"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_6e25b4b6c3d554fdde9c",
      "title": "Meta-Multi-Agent Reinforcement Learning for Fast Adaptation of Interactive Policies with Applications to Autonomous Driving",
      "abstract": "This paper develops a meta-multi-agent reinforcement learning (meta-MARL) framework to enable fast adaptation of interactive policies in a multi-agent system (MAS). Meta-reinforcement learning (meta-RL) enables agents to rapidly adapt to new tasks/environments using a bi-level optimization mechanism. However, existing meta-RL generally focuses on single-agent systems. Extending these frameworks and algorithms to multi-agent systems poses additional challenges, as tasks are characterized by not only the environment but also agents' strategic interactions. To address these challenges, we model multi-agent reinforcement learning (MARL) problems as Markov games (MGs) and develop a meta-MARL framework for rapid interactive policy adaptation across a distribution of MGs. A new concept, called meta-NE, is defined to describe the desired solution concept in a meta-MARL problem. Sufficient conditions for the equivalence between a meta-NE and a stationary point of the gradient-play-based meta-MARL algorithm are established. Our evaluation on autonomous-driving tasks demonstrates that the proposed meta-MARL method achieves faster adaptation than pretrained MARL baselines, validating the effectiveness of our framework.",
      "authors": [
        "Huiwen Yan",
        "Kyriakos G. Vamvoudakis",
        "Mushuang Liu"
      ],
      "affiliations": [
        "Georgia Institute of Technology",
        "Virginia Tech",
        "Daniel Guggenheim School of Aerospace Engineering , Georgia Tech , Atlanta , GA 30332 , USA",
        "Department of Mechanical Engineer- ing , Virginia Tech , Blacksburg , VA 24061 , USA"
      ],
      "arxiv_id": "2610.00705",
      "doi": "10.48550/arxiv.2610.00705",
      "source_uri": "http://arxiv.org/abs/2610.00705v1",
      "preprint_uri": "http://arxiv.org/abs/2610.00705v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.00705",
      "arxiv_categories": [
        "cs.AI",
        "cs.MA",
        "eess.SY"
      ],
      "first_public_date": "2026-09-30",
      "publication_date": "2026-09-30",
      "updated_date": "2026-09-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "Georgia Tech"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_96c70c579df01b5d44d4",
      "title": "JEPA-TTT: Persistent Test-Time Training of Latent World Models for Planning under Dynamics Shifts",
      "abstract": "World models enable agents to plan by predicting future states of the environment, but their predictions can become unreliable when test-time dynamics differ from those seen during training. We present JEPA-TTT, which adapts the latent dynamics predictor of a pretrained action-conditioned Joint-Embedding Predictive Architecture world model throughout test time. Self-supervised updates accumulate across episodes, while the visual encoder and reward head remain fixed, preserving the pretrained representation and task objective. Planning requires neither a goal image nor online environment reward. JEPA-TTT uses dense replay, which forms prediction windows at every temporal offset, retains them in a growing buffer, and samples minibatches from that buffer for predictor updates. Across eight dynamics shifts in four continuous-control environments, JEPA-TTT improves planning on every shift. After 500 test-time episodes, it reduces autoregressive latent prediction error by 83% on average and improves planning performance by 153% over the frozen JEPA world model. These results show that persistent self-supervised test-time training can adapt a pretrained latent world model under changed dynamics.",
      "authors": [
        "Zheyuan Zhang",
        "Suyu Ye",
        "Nakul Agarwal",
        "Hossein Nourkhiz Mahjoub",
        "Ehsan Moradi Pari",
        "Daniel Khashabi",
        "Tianmin Shu",
        "Vaishnav Tadiparthi"
      ],
      "affiliations": [
        "Johns Hopkins University",
        "Honda (United States)",
        "Honda Research Institute, USA",
        "Honda Research Institute USA"
      ],
      "arxiv_id": "2610.00722",
      "doi": "10.48550/arxiv.2610.00722",
      "source_uri": "http://arxiv.org/abs/2610.00722v1",
      "preprint_uri": "http://arxiv.org/abs/2610.00722v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.00722",
      "arxiv_categories": [
        "cs.LG"
      ],
      "first_public_date": "2026-09-30",
      "publication_date": "2026-09-30",
      "updated_date": "2026-09-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA",
            "Joint-Embedding Predictive Architecture"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "Latent World Models",
            "World models",
            "world model",
            "latent world model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "Johns Hopkins University"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://jepa-ttt.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 10,
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "WM PAI Workshop Poster",
        "venue_series": null,
        "venue_year": 2026,
        "venue_track": "workshop",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=xshvHGzWy5",
            "venue_status": "official_verified_accepted"
          },
          {
            "source": "semanticscholar",
            "uri": "https://www.semanticscholar.org/paper/2c137b983ead6d779893739e94ed1d982481a3dd",
            "venue_status": "unverified"
          }
        ],
        "verified_at": "2026-12-01T05:51:48.590203+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_f52ce9aff225685b5564",
      "title": "CF-JEPA: Improving Robustness of JEPA World Models via Controllability Factorization",
      "abstract": "Controlling an agent with vision requires being able to separate useful information from irrelevant background information. JEPA-style latent world models seem like a natural approach for this, as they do not perform pixel-level reconstruction; however, they are still sensitive to these distractor signals and experience latent collapse. In this work, we introduce Controllability Factorized JEPA (CF-JEPA), a JEPA-style world model which splits the latent space into controllable and uncontrollable subspaces. This factorization allows us to capture all the distractor information into the uncontrollable region, while we use the control-relevant latent information for our task. With this, we show comparable performance across 2D and 3D control tasks under nominal conditions and improved performance under distracted conditions, where CF-JEPA is the only model that does not experience latent collapse. We also validate our model under distracted conditions for a simulated robot task, highlighting the practical application of such a scheme.",
      "authors": [
        "Morgan Byrd",
        "Robert Wright",
        "Sehoon Ha"
      ],
      "affiliations": [],
      "arxiv_id": "2610.00727",
      "doi": "10.48550/arxiv.2610.00727",
      "source_uri": "http://arxiv.org/abs/2610.00727v1",
      "preprint_uri": "http://arxiv.org/abs/2610.00727v1",
      "open_access_pdf": "https://arxiv.org/pdf/2610.00727",
      "arxiv_categories": [
        "cs.RO",
        "cs.LG"
      ],
      "first_public_date": "2026-09-30",
      "publication_date": "2026-09-30",
      "updated_date": "2026-09-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models",
            "latent world models",
            "world model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://morganbyrd03.github.io/cf-jepa"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 2,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_987276949ba39305f097",
      "title": "Unlocking the Critic: Reward-Free Policy Optimization for LLM Post-Training",
      "abstract": "Recent approaches to reinforcement learning (RL) post-training for large language models increasingly remove the critic to reduce training instability and memory overhead. Even where a critic is trained, it is discarded once training ends, although it has learned to predict outcomes. We revisit this trend and show that a pretrained critic's ability to predict future outcomes can make it a valuable asset for efficient long-horizon reasoning. First, we find that instability in critic-based RL for long chain-of-thought reasoning is largely an optimization artifact: keeping policy updates small and low in variance restores stable convergence. Second, a well-pretrained critic estimates the posterior probability of eventual success from later trajectory states and unfinished prefixes. Its predictions provide outcome-derived, dense, per-prefix learning signals that, during policy optimization, require neither completed rollouts, step-level annotations, nor external reward labels. Building on this insight, we introduce Reward-Free Policy Optimization (RFPO), which repurposes a single calibrated, frozen critic as a rollout-level reward, a value baseline for generalized advantage estimation, and a success forecaster for unfinished prefixes. We further show that binarizing the debiased score stops the policy from exploiting the critic's length bias. Binarized, RFPO matches supervised PPO without a single label in the training loop, while cutting compute and memory overhead. This makes RFPO well suited to long-horizon reasoning tasks, where outcomes arrive late and generation dominates cost: because rollouts can be rewarded before they finish, training no longer has to pay for waiting on every trajectory to complete. Our findings challenge the prevailing critic-free paradigm and establish critic-based, reward-free optimization as a scalable and computationally efficient path for LLM post-training.",
      "authors": [
        "Hongyang Li",
        "Xiao Li",
        "Caesar Wu",
        "Said Mammar",
        "Grégoire Danoy",
        "Pascal Bouvry"
      ],
      "affiliations": [
        "University of Luxembourg",
        "Université Paris-Saclay",
        "Seafill Open-Source Community ,",
        "Université Paris-Saclay ,"
      ],
      "arxiv_id": "2609.37119",
      "doi": "10.48550/arxiv.2609.37119",
      "source_uri": "http://arxiv.org/abs/2609.37119v1",
      "preprint_uri": "http://arxiv.org/abs/2609.37119v1",
      "open_access_pdf": "https://arxiv.org/pdf/2609.37119",
      "arxiv_categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2026-09-29",
      "publication_date": "2026-09-29",
      "updated_date": "2026-09-29",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "large language models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [
          "University of Luxembourg",
          "Université Paris-Saclay"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_0687f612198147257396",
      "title": "MAS-OPD: On-Policy Distillation for Multi-agent Systems",
      "abstract": "Multi-agent systems (MAS) split a task across specialized roles and are promising on complex tasks, yet a prevailing approach relies on inference-time orchestration alone. General-purpose APIs are costly and hard to customize, while small models with role prompts rarely develop stable role competence or reliable collaboration, so post-training a MAS jointly is central. Most attempts use reinforcement learning, whose team-level reward leaves undetermined which step of which agent brought about the outcome, while local rewards need redesigning per task. On-policy distillation (OPD) gives token-level teacher supervision on trajectories the student samples, a denser signal needing no local reward, yet is underexplored for the interdependent agents of a MAS. Two difficulties arise: building complementary specialization from a judgement of which role a behavior belongs to while preserving the knowledge all roles need, and turning cross-agent collaborative information into supervision OPD can exploit. We present MAS-OPD, where Role-Advantage Specialization defines the role advantage as the difference between the teacher signals under target and non-target role conditions, and Privileged Attribution for Coordination attributes an interaction conflict to its source and supplies it to the teacher alone as privileged information. Extensive experiments on code and mathematics benchmarks show that MAS-OPD attains the highest mean score at both student scales and leads the agents to develop clearer role specialization and more effective collaborative behavior.",
      "authors": [
        "Qiyong Zhong",
        "Mao Zheng",
        "Mingyang Song",
        "Houcheng Jiang",
        "Jiajie Su",
        "继虎 魏",
        "Li Zhang",
        "Junfeng Fang"
      ],
      "affiliations": [
        "University of Science and Technology of China",
        "Tencent (China)",
        "Zhejiang University",
        "National University of Singapore",
        "Foundation Model Department , Tencent"
      ],
      "arxiv_id": "2609.34234",
      "doi": "10.48550/arxiv.2609.34234",
      "source_uri": "http://arxiv.org/abs/2609.34234v1",
      "preprint_uri": "http://arxiv.org/abs/2609.34234v1",
      "open_access_pdf": "https://arxiv.org/pdf/2609.34234",
      "arxiv_categories": [
        "cs.CL"
      ],
      "first_public_date": "2026-09-28",
      "publication_date": "2026-09-28",
      "updated_date": "2026-09-28",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-agent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "USTC",
          "Zhejiang University",
          "NUS",
          "Tencent"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 4,
      "venue": {
        "venue_tier": "under_review_or_withdrawn",
        "venue_tier_label_zh": "OpenReview 在审/撤稿",
        "is_official_verified": false,
        "venue_name": "ICLR 2027 Conference Submission",
        "venue_series": "ICLR",
        "venue_year": 2027,
        "venue_track": "preprint",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=mt6TZjyRHa",
            "venue_status": "under_review"
          },
          {
            "source": "semanticscholar",
            "uri": "https://www.semanticscholar.org/paper/7446b29ad919115d540b51dad8dd548b636e84dc",
            "venue_status": "s2_indexed_unverified"
          }
        ],
        "verified_at": "2026-12-01T09:16:54.068469+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_2fb75aed8ec9483e0deb",
      "title": "MA-JEPA: Joint-Embedding World Models for Multi-Agent Reinforcement Learning",
      "abstract": "World models can improve sample efficiency in reinforcement learning by training policies on imagined trajectories, but their effectiveness depends on learning representations that preserve the information needed for prediction and control. We introduce MA-JEPA, a joint-embedding predictive world model for multi-agent reinforcement learning under centralized training and decentralized execution. Rather than reconstructing observations, MA-JEPA learns latent dynamics by predicting future observation embeddings. During centralized training, a joint predictor uses all agents' local states and actions to predict each agent's next observation embedding, which is combined with that agent's independently maintained local dynamics to construct the next state used by its policy. On eight StarCraft Multi-Agent Challenge tasks, we match or exceed the strongest model-based comparator mean win rate on four maps and outperform the strongest model-free baseline on seven of eight maps, demonstrating that joint-embedding prediction can support effective multi-agent control without observation reconstruction.",
      "authors": [
        "Brandon Gary Kaplowitz",
        "Osaze James Obahor",
        "Christian Schroeder de Witt"
      ],
      "affiliations": [
        "University of Oxford",
        "Equal contribution",
        "Department of Engineering Science, University of Oxford",
        "Department of Engineering Science , University of Oxford"
      ],
      "arxiv_id": "2609.33563",
      "doi": "10.48550/arxiv.2609.33563",
      "source_uri": "http://arxiv.org/abs/2609.33563v3",
      "preprint_uri": "http://arxiv.org/abs/2609.33563v3",
      "open_access_pdf": "https://arxiv.org/pdf/2609.33563",
      "arxiv_categories": [
        "cs.LG",
        "cs.AI",
        "cs.MA"
      ],
      "first_public_date": "2026-09-27",
      "publication_date": "2026-09-27",
      "updated_date": "2026-11-28",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models",
            "world model"
          ]
        },
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "University of Oxford"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "NeurIPS 2026 Workshop PTA",
        "venue_series": "NeurIPS",
        "venue_year": 2026,
        "venue_track": "workshop",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=aHUHmiZPOP",
            "venue_status": "official_verified_accepted"
          },
          {
            "source": "semanticscholar",
            "uri": "https://www.semanticscholar.org/paper/25e736b69998b72688e75eb52bcad3f4b5778174",
            "venue_status": "s2_indexed_unverified"
          }
        ],
        "verified_at": "2026-12-01T08:03:12.826815+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_b31bf69a4376254c324c",
      "title": "Understanding the Synergy between SFT, RLVR, and OPD in LLM Post-Training",
      "abstract": "Modern LLM post-training composes supervised fine-tuning (SFT), reinforcement learning with verifiable rewards (RLVR), and on-policy distillation (OPD) into multi-stage pipelines, yet these stages are typically designed and evaluated in isolation. We show that this composition is consequential: a stage that improves the current model can make the next stage less effective. Through controlled experiments with Qwen3 models on math and science reasoning, we first characterize OPD across nine student-teacher pairs spanning 2x to 53x parameter ratios and show that OPD effectiveness depends on student-teacher compatibility rather than teacher scale alone. The surrounding stages of OPD reshape this compatibility in three ways: (1) A brief SFT warm-up improves subsequent OPD, while an RLVR-strengthened student regresses under distillation from the same teacher. (2) Adapting the teacher with RLVR raises downstream OPD accuracy in proportion to the capability it adds. Following these two interventions, we find that combining teacher adaptation and student warm-up alone raise average OPD accuracy from 29.2\\% to 43.8\\% (50\\% relative improvement) after the same number of distillation steps, with additional preparatory training. (3) At comparable accuracy, OPD leaves a stronger initialization for downstream RLVR than SFT, with a gap that widens as RL compute scales. Our results suggest that each post-training stage should be chosen not only for the capability it adds, but for the learning interface it creates for the next stage.",
      "authors": [
        "Emre Can Acikgoz",
        "Yang Li",
        "Zeyu Leo Liu",
        "Srijan Bansal",
        "Dilek Hakkani-Tür",
        "Shafiq Joty",
        "Semih Yavuz"
      ],
      "affiliations": [
        "University of Illinois Urbana-Champaign",
        "Salesforce (United States)",
        "UIUC",
        "Salesforce AI Research ,"
      ],
      "arxiv_id": "2609.31900",
      "doi": "10.48550/arxiv.2609.31900",
      "source_uri": "http://arxiv.org/abs/2609.31900v1",
      "preprint_uri": "http://arxiv.org/abs/2609.31900v1",
      "open_access_pdf": "https://arxiv.org/pdf/2609.31900",
      "arxiv_categories": [
        "cs.LG",
        "cs.AI"
      ],
      "first_public_date": "2026-09-25",
      "publication_date": "2026-09-25",
      "updated_date": "2026-09-25",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "RLVR",
            "reinforcement learning with verifiable rewards"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "UIUC"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 2,
      "venue": {
        "venue_tier": "under_review_or_withdrawn",
        "venue_tier_label_zh": "OpenReview 在审/撤稿",
        "is_official_verified": false,
        "venue_name": "ICLR 2027 Conference Submission",
        "venue_series": "ICLR",
        "venue_year": 2027,
        "venue_track": "preprint",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=KmV8t9AZ7T",
            "venue_status": "under_review"
          }
        ],
        "verified_at": "2026-12-01T09:17:57.488015+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "work_459b248aea07033ce3f2",
      "title": "GVPO++: Group Variance Policy Optimization for LLM Post-Training and On-Policy Distillation",
      "abstract": "Post-training plays a pivotal role in enhancing the reasoning capabilities and task-specific expertise of large language models (LLMs). Despite recent advances in post-training methods, such as Group Relative Policy Optimization (GRPO), their practical deployment remains impeded by training instability arising from the reliance on importance sampling. We introduce Group Variance Policy Optimization (GVPO), a novel post-training method that integrates the analytical solution of KL-constrained reward maximization into its gradient weighting scheme. This formulation provides an intuitive interpretation: GVPO's gradient corresponds to the mean squared error between the central distance of implicit rewards and that of actual rewards. GVPO offers two key advantages: (1) it guarantees a unique optimal solution, exactly to the KL-constrained reward maximization objective, and (2) it enables flexible sampling distributions without requiring importance sampling. Beyond general post-training, we show that GVPO naturally extends to on-policy distillation (OPD). Furthermore, GVPO enables the optimization of a broad family of extended OPD objectives, providing a principled foundation for diverse objective design. By unifying theoretical guarantees with practical adaptability, GVPO establishes a new paradigm for reliable and versatile LLM post-training and on-policy distillation.",
      "authors": [
        "Kaichen Zhang",
        "Yuzhong Hong",
        "Junwei Bao",
        "Hongfei Jiang",
        "Yang Song",
        "Dingqian Hong",
        "Hui Xiong"
      ],
      "affiliations": [],
      "arxiv_id": "2609.21432",
      "doi": "10.48550/arxiv.2609.21432",
      "source_uri": "http://arxiv.org/abs/2609.21432v1",
      "preprint_uri": "http://arxiv.org/abs/2609.21432v1",
      "open_access_pdf": "https://arxiv.org/pdf/2609.21432",
      "arxiv_categories": [
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2026-09-18",
      "publication_date": "2026-09-18",
      "updated_date": "2026-09-18",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "Group Relative Policy Optimization",
            "GRPO"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "large language models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2608.16876",
      "title": "AutoSR: Automatic Symbolic Regression by Searching Research States",
      "abstract": "We introduce Automatic Symbolic Regression (AutoSR), a fully automated system that instantiates Research-Space Symbolic Regression by searching persistent scientific investigations rather than isolated equations. Finite, noisy data often yield numerically competitive expressions that imply very different behavior outside the observed regime, making numerical fit and syntactic complexity insufficient measures of scientific credibility. Existing approaches largely focus on improving expressions, yet the search typically retains little beyond the resulting formula and score, losing the scientific record, such as motivations and probes, that inform what to try next. AutoSR preserves this record in a \\textbf{Research State}, coupling each candidate equation with the reasoning, computational evidence, and independent review developed along its branch. Proposer--reviewer agents develop these states under progressive-widening Monte Carlo tree search (PW-MCTS), which allocates computation across competing investigations, while the accumulated research record is ultimately synthesized into a final report that explains the leading relation and the basis for its selection. Across nine selected challenges from two benchmark suites, AutoSR recovers algebraically equivalent relations in every case, including three cp3-bench problems that no published system recovers and six structurally diverse LSR-Transform problems. Overall, AutoSR extends symbolic regression from equation-level search toward automated scientific investigation, allowing scientific knowledge and accumulated evidence to shape both what is explored and how the resulting equation is justified.",
      "authors": [
        "Kejia Zhang",
        "Youran Sun",
        "Xinyu Ren",
        "Chugang Yi",
        "Haizhao Yang"
      ],
      "affiliations": [],
      "arxiv_id": "2608.16876",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2608.16876v1",
      "preprint_uri": "https://arxiv.org/abs/2608.16876",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.SC",
        "cs.AI",
        "cs.LG",
        "math.NA"
      ],
      "first_public_date": "2026-08-17",
      "publication_date": null,
      "updated_date": "2026-08-17",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2608.11250",
      "title": "AgonAlpha: Autonomous Alpha Discovery via Prompt Economy and Scalable Agentic Search",
      "abstract": "Language models can propose many plausible trading factors, but an autonomous research system must also allocate its evaluation budget, verify its own evidence, and preserve how each candidate was produced. We present AgonAlpha, an architecture that searches over frozen research artifacts---hypotheses, executable expressions, platform evidence, rationales, and review status---rather than formulas alone. To our knowledge, AgonAlpha is the first alpha-mining system to combine verified artifact search, a fresh-context adversarial reviewer with re-execution and veto authority, and pending-aware parallel budget allocation, together with a complete public evidence trail. Independent deployments on WorldQuant BRAIN produced SPECTACULAR-grade alphas across five users and six model backends, with Fitness reaching 9.50 and Sharpe reaching 3.48, while retaining prompt-to-expression provenance for every submission.",
      "authors": [
        "Weicheng Ye",
        "Youran Sun",
        "Xingyu Ren",
        "Shunyao Yu",
        "Chugang Yi",
        "Haizhao Yang"
      ],
      "affiliations": [],
      "arxiv_id": "2608.11250",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2608.11250v1",
      "preprint_uri": "https://arxiv.org/abs/2608.11250",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.MA",
        "q-fin.CP",
        "q-fin.PM"
      ],
      "first_public_date": "2026-08-04",
      "publication_date": null,
      "updated_date": "2026-08-04",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2607.28993",
      "title": "ST-WAM: Semantic-Temporal World Action Model for Robust Manipulation under Visual Distribution Shifts",
      "abstract": "World Action Models (WAMs) have emerged as a promising paradigm by jointly modeling robot actions and future visual dynamics. However, their reliance on pixel-generative future supervision can entangle action-relevant state transitions with task-irrelevant visual content, limiting robustness under visual distribution shifts. We identify Training-Distribution Hallucination, a recurring phenomenon in which futures conditioned on visually shifted observations hallucinate training-domain content rather than remain faithful to the current scene. A controlled frame-triplet diagnosis further shows that DINOv3 features remain more stable across visual shifts while better preserving task-state distinctions than Wan-VAE latents. Rather than correcting the predicted futures, we propose Semantic-Temporal WAM (ST-WAM) to improve action robustness by using DINOv3 as a shared semantic representation for future prediction and history retrieval while retaining fine-grained VAE dynamics. Its Dual-Space Future Experts (DSFE) jointly predict future VAE latents and DINO features, while Current-Anchored Intent Retrieval (CAIR) retrieves task-relevant evidence from recent DINO history under the current visual-language context. ST-WAM is trained end-to-end without additional embodied pretraining or task-specific annotations, and requires no explicit future generation at inference. It achieves 98.7% on LIBERO and 92.8% on RoboTwin 2.0; more importantly, compared with Fast-WAM, it improves zero-shot LIBERO-Plus performance by 21.3 percentage points and more than doubles real-world success under visual shifts from 25.8% to 61.5%. These results demonstrate that semantic-temporal modeling effectively complements pixel-generative dynamics for robust manipulation.",
      "authors": [
        "Mingxin Wang",
        "Bin Hu",
        "Bin Qian",
        "Kaitao Jiang",
        "Haoning Wu",
        "Feng Yan",
        "Bowen Jing",
        "Ruiyang Hao",
        "Enyi Wang",
        "Kangning Niu",
        "Yandan Yang",
        "Mu Xu",
        "Yan Wang",
        "Houde Liu",
        "Tianlun Li"
      ],
      "affiliations": [],
      "arxiv_id": "2607.28993",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2607.28993v1",
      "preprint_uri": "https://arxiv.org/abs/2607.28993",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CV"
      ],
      "first_public_date": "2026-07-31",
      "publication_date": null,
      "updated_date": "2026-07-31",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Thu-WangMX/ST-WAM-Semantic-Temporal-World-Action-Model"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://thu-wangmx.github.io/st-wam"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Thu-WangMX/ST-WAM-Semantic-Temporal-World-Action-Model",
            "url": "https://github.com/Thu-WangMX/ST-WAM-Semantic-Temporal-World-Action-Model",
            "github_stars": 25,
            "stars_7d_gain": null,
            "forks": 1,
            "language": "Python",
            "license": "Other",
            "pushed_at": "2026-08-17T10:24:21Z",
            "description": null,
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 25,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2608.16897",
      "title": "CityReal: Human-Aligned Urban Behavior and City Dynamics Simulation with Large-Scale LLM Agents",
      "abstract": "Large-scale urban simulation plays a pivotal role in social science, traffic safety, and transportation policy. Recent work has shown that large language models, when prompted as agents, can generate lifelike daily routines at city scale. Yet these methods typically rely on few-shot prompting, causing agents to reproduce the LLM's behavioral priors rather than the target population. We introduce CityReal, a modular framework for human-aligned urban simulation. CityReal models agents as intention-driven decision makers that pursue coherent mobility and activity plans rather than isolated step-by-step choices. They adapt over time by learning habits and preferences based on experience and constraints. To improve population-level realism, we learn textual adapters for behavior modules that align agent decisions with observed population statistics. Experiments show that CityReal improves alignment with real-world human behavior at both micro and macro levels. Scaling to tens of thousands of agents, it supports analysis of crowd density, place popularity, mobility flows, and well-being under different urban scenarios, offering a scalable testbed for urban simulation and forecasting.",
      "authors": [
        "Nicolas Bougie",
        "Xiaotong Ye",
        "Narimasa Watanabe"
      ],
      "affiliations": [],
      "arxiv_id": "2608.16897",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2608.16897v1",
      "preprint_uri": "https://arxiv.org/abs/2608.16897",
      "open_access_pdf": null,
      "arxiv_categories": [
        "physics.soc-ph",
        "cs.AI",
        "cs.MA"
      ],
      "first_public_date": "2026-07-08",
      "publication_date": null,
      "updated_date": "2026-07-08",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "large language models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2606.24177",
      "title": "Agon: An Autonomous Large-Scale Omnidisciplinary Research System Built on Prompt Economy",
      "abstract": "Large language models are making research scalable. We present \\textsc{Agon}, a research orchestrator designed to probe the limits of automated research. \\textsc{Agon} is built on six design principles: Prompt Economy, Future-Facing, Minimal Prompts, OmniDisciplinary, Massive Parallelism, and Zero-Code. We deployed \\textsc{Agon} across domains using only brief topic descriptions as starting points and no human-written code. These deployments demonstrate scalability but also reveal previously unseen classes of failure that are difficult to address through prompt engineering. We organize these failures into a taxonomy along four dimensions: severity, fixability, visibility, and capability locus. Together, these results show that \\textsc{Agon} is pushing research towards a new paradigm: machines scale, humans steer. Our code is publicly available at \\href{https://github.com/AutoResearch-Factory/Agon/tree/lite}{this GitHub repository}.",
      "authors": [
        "Youran Sun",
        "Xingyu Ren",
        "Chugang Yi",
        "Jiaxuan Guo",
        "Kejia Zhang",
        "Jianda Du",
        "Haizhao Yang"
      ],
      "affiliations": [],
      "arxiv_id": "2606.24177",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2606.24177v2",
      "preprint_uri": "https://arxiv.org/abs/2606.24177",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.SE",
        "cs.AI",
        "cs.CL",
        "cs.MA"
      ],
      "first_public_date": "2026-06-23",
      "publication_date": null,
      "updated_date": "2026-11-10",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large language models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/AutoResearch-Factory/Agon"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "AutoResearch-Factory/Agon",
            "url": "https://github.com/AutoResearch-Factory/Agon",
            "github_stars": 58,
            "stars_7d_gain": 1,
            "forks": 5,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-10-06T19:57:29Z",
            "description": "Claude Code plugin for autonomous AI research — multi-agent loops take a bare topic all the way to running experiments, with no human-written experimental code.",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 58,
        "max_stars_7d_gain": 1
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2606.05697",
      "title": "PerceptUI: LLM Agents as Human-Aligned Synthetic Users for UI/UX Evaluation",
      "abstract": "User interface (UI) and user experience (UX) evaluation is central to product development, yet reliable feedback still relies on recruiting human participants or running online A/B tests, making early-stage iteration slow and costly. In light of this, recent work has explored Multimodal Large Language Models as proxy evaluators. However, existing approaches either produce surface-level critiques or a judgment that reflects the model's own biases rather than the genuine response of a particular user. We introduce PerceptUI, a framework for persona-conditioned UI/UX evaluation that predicts how a specific user would answer interface-related questions and produces natural-language rationales. PerceptUI is trained in two stages: (i) contrastive reflection fine-tuning distills teacher-generated rationales by extracting lessons from human decisions, and (ii) a reflective prompt-evolution step from the model's own failure traces. Across multiple domains and datasets, PerceptUI achieves human-level realism, generalizes to unseen questions and personas, and yields population-level response distributions.",
      "authors": [
        "Nicolas Bougie",
        "Xiaotong Ye",
        "Gian Maria Marconi",
        "Narimasa Watanabe"
      ],
      "affiliations": [],
      "arxiv_id": "2606.05697",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2606.05697v1",
      "preprint_uri": "https://arxiv.org/abs/2606.05697",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI"
      ],
      "first_public_date": "2026-06-04",
      "publication_date": null,
      "updated_date": "2026-06-04",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "Large Language Models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2606.01955",
      "title": "WALL-WM: Carving World Action Modeling at the Event Joints",
      "abstract": "WALL-WM is a World Action Model that shifts video-action learning from chunk-centric optimization to event-grounded Vision-Language-Action pretraining, using semantically coherent action events as the atomic unit of learning. Existing WAMs commonly initialize from multimodal or video foundation models and then optimize fixed-length action chunks conditioned directly on the current observation and instruction. Although convenient, this chunk-centric formulation creates a fundamental granularity mismatch. Language describes semantic goals and events, vision evolves through continuous scene dynamics, and actions operate at control-level timescales; forcing all three into the same fixed-length prediction window turns VLA training into short-horizon correlation fitting. WALL-WM addresses this mismatch by organizing both supervision and data around semantic events. Specifically, it pairs event-grounded VLA pretraining with a data ecosystem built from event-level captions and cluster-balanced sampling, enabling scalable learning over diverse behaviors, scenes, and task structures. From the same event-pretrained backbone, WALL-WM supports two complementary inference modes. The event mode consumes next-event descriptions and enables variable-length execution chunks, while the unified mode uses a VLM with Staircase Decoding to condition conventional fixed-length chunk inference while preserving a gradient-continuous VLA path. Together with Muon-optimizer-based large-scale pretraining infrastructure, WALL-WM provides a practical scale-up recipe for general-purpose WAMs. Experiments show that WALL-WM generalizes broadly across language, scenes, and tasks, achieving state-of-the-art performance in large-scale real-world generalization evaluation.",
      "authors": [
        "Shalfun Li",
        "Victor Yao",
        "Charles Yang",
        "Truth Qu",
        "Regis Cheng",
        "Ryan Yu",
        "Howard Lu",
        "Newton Von",
        "Vincent Chen",
        "Yohann Tang",
        "Maeve Zhang",
        "Ellie Ma",
        "Gody Li",
        "Starrick Liu",
        "Sage Yang",
        "Lorien Shu",
        "J. W. Gao",
        "Ethan Chen",
        "Colin Ye",
        "Yu Sun",
        "Elise Mon",
        "PS Zhang",
        "Neo Li",
        "Lily Li",
        "James Wang",
        "Ping Yang",
        "Chris Pan",
        "Lucy Liang",
        "Hang Su",
        "Roy Gan",
        "Hao Wang",
        "Qian Wang"
      ],
      "affiliations": [],
      "arxiv_id": "2606.01955",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2606.01955v2",
      "preprint_uri": "https://arxiv.org/abs/2606.01955",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CV"
      ],
      "first_public_date": "2026-06-01",
      "publication_date": null,
      "updated_date": "2026-09-06",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "vla",
          "label_zh": "视觉语言动作模型",
          "matched_terms": [
            "Vision-Language-Action",
            "VLA"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/X-Square-Robot/wall-x"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "X-Square-Robot/wall-x",
            "url": "https://github.com/X-Square-Robot/wall-x",
            "github_stars": 1368,
            "stars_7d_gain": null,
            "forks": 112,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-09-18T06:48:24Z",
            "description": "Building General-Purpose Robots Based on Embodied Foundation Model",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 1368,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2605.21800",
      "title": "stable-worldmodel: A Platform for Reproducible World Modeling Research and Evaluation",
      "abstract": "World models are central to building agents that can reason, plan, and generalize beyond their training data. However, research on world models is currently fragmented, with disparate codebases, data pipelines, and evaluation protocols hindering reproducibility and fair comparison. Current practice is further limited by three key bottlenecks: fragile one-off codebases, slow video data loading, and the lack of standardized generalization benchmarks. We present stable-worldmodel (swm), an open-source platform for standardized and reproducible world modeling research and evaluation. It delivers (1) a high-performance Lance-based data layer with native support and conversion tools for MP4, HDF5, and LeRobot datasets, (2) clean, well-tested implementations of modern world model baselines and planning solvers, and (3) a broad suite of environments and tasks extended with controllable visual, geometric, and physical factors of variation for systematic in-silico evaluation of dynamics understanding, control performance, representation quality, and out-of-distribution generalization. By unifying the full pipeline under a single, scalable framework, \\texttt{swm} dramatically reduces research overhead and accelerates trustworthy progress toward reliable world models.",
      "authors": [
        "Lucas Maes",
        "Quentin Le Lidec",
        "Luiz Facury",
        "Nassim Massaudi",
        "Ayush Chaurasia",
        "Francesco Capuano",
        "Richard Gao",
        "Taj Gillin",
        "Dan Haramati",
        "Damien Scieur",
        "Yann LeCun",
        "Randall Balestriero"
      ],
      "affiliations": [],
      "arxiv_id": "2605.21800",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2605.21800v1",
      "preprint_uri": "https://arxiv.org/abs/2605.21800",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.RO"
      ],
      "first_public_date": "2026-05-20",
      "publication_date": null,
      "updated_date": "2026-05-20",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World models",
            "world model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/galilai-group/stable-worldmodel"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://galilai-group.github.io/stable-worldmodel"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "galilai-group/stable-worldmodel",
            "url": "https://github.com/galilai-group/stable-worldmodel",
            "github_stars": 2330,
            "stars_7d_gain": 3,
            "forks": 296,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-10-02T16:15:55Z",
            "description": "A platform for reproducible world model research and evaluation",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 2330,
        "max_stars_7d_gain": 3
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2605.20373",
      "title": "SUGAR: A Scalable Human-Video-Driven Generalizable Humanoid Loco-Manipulation Learning Framework",
      "abstract": "Building humanoid robots capable of generalizable whole-body loco-manipulation in the real world remains a fundamental challenge. Existing methods either rely on laborious task-specific reward engineering, rigidly replay reference motions that fail to generalize, or depend on costly teleoperation that limits scalability. While human videos capture diverse human behaviors, motion priors inferred from them are inherently imperfect, suffering from occlusion, contact artifacts, and retargeting errors that render them unsuitable for direct policy learning. To address this, we present SUGAR, a scalable data-driven framework that converts diverse human videos into deployable humanoid loco-manipulation skills, without any task-specific reward engineering or reference-motion conditioning at inference. SUGAR proceeds in three stages. First, a fully automated pipeline extracts kinematic interaction priors including human-object motion trajectories and contact labels from unstructured human videos. Second, a privileged physics-based refiner uses a unified mimic reward and progressive state pool to transform imperfect priors into physically feasible, high-fidelity skills. Third, refined skills are distilled into a hierarchical autonomous policy consisting of a command generator and a command tracker. We evaluate SUGAR on six representative loco-manipulation tasks in simulation and real-world humanoid hardware. Our method substantially outperforms reference-tracking baselines, and performance scales clearly with the amount of human video data. It also achieves zero-shot real-world transfer with reliable closed-loop execution, autonomous failure recovery, and stable long-horizon performance under external perturbations. Project Page: https://tianshuwu.github.io/sugar-humanoid/",
      "authors": [
        "Tianshu Wu",
        "Xiangqi Kong",
        "Yue Chen",
        "Qize Yu",
        "Hang Ye",
        "Jia Li",
        "Yizhou Wang",
        "Hao Dong"
      ],
      "affiliations": [],
      "arxiv_id": "2605.20373",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2605.20373v1",
      "preprint_uri": "https://arxiv.org/abs/2605.20373",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.CV"
      ],
      "first_public_date": "2026-05-19",
      "publication_date": null,
      "updated_date": "2026-05-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid",
            "humanoid robots"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/tianshuwu/SUGAR"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://tianshuwu.github.io/sugar-humanoid"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "tianshuwu/SUGAR",
            "url": "https://github.com/tianshuwu/SUGAR",
            "github_stars": 139,
            "stars_7d_gain": 0,
            "forks": 16,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-06-08T17:29:08Z",
            "description": null,
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 139,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2605.16757",
      "title": "NeuroMAS: Multi-Agent Systems as Neural Networks with Joint Reinforcement Learning",
      "abstract": "Multi-agent language systems are often built as hand-designed workflows, where agents are assigned semantic roles and communication protocols are specified in advance. We propose NeuroMAS, a framework that treats a multi-agent language system as a trainable and scalable neural-network-like architecture with hidden textual intermediate signals. In NeuroMAS, language-agent nodes are role-free but structure-aware: the topology determines how information can flow, while reward-based training determines how nodes communicate, specialize, and coordinate. This formulation shifts multi-agent design from workflow engineering toward architecture design, where depth, width, connectivity, and growth protocol become scalable sources of capability. We provide a theoretical perspective showing why such modular text-valued computation can be parameter-efficient when tasks admit stable decompositions. Experiments show that NeuroMAS improves over both inference-time collaboration methods and trained baselines, and that its gains are not explained by trainable parameter count alone. We further find that organizational scaling is path-dependent: larger systems can fail when trained from scratch, but become stronger when grown progressively from smaller trained systems. These results suggest that learned multi-agent organization is a promising scaling axis for language-model reasoning and generation.",
      "authors": [
        "Haoran Lu",
        "Luyang Fang",
        "Wenxuan Zhong",
        "Ping Ma"
      ],
      "affiliations": [],
      "arxiv_id": "2605.16757",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2605.16757v3",
      "preprint_uri": "https://arxiv.org/abs/2605.16757",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.MA",
        "stat.ME",
        "stat.ML"
      ],
      "first_public_date": "2026-05-16",
      "publication_date": null,
      "updated_date": "2026-11-05",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "language-agent"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": null,
        "claim_source": "semanticscholar"
      },
      "citation_count": 0,
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2604.14268",
      "title": "HY-World 2.0: A Multi-Modal World Model for Reconstructing, Generating, and Simulating 3D Worlds",
      "abstract": "We introduce HY-World 2.0, a multi-modal world model framework that advances our prior project HY-World 1.0. HY-World 2.0 accommodates diverse input modalities, including text prompts, single-view images, multi-view images, and videos, and produces 3D world representations. With text or single-view image inputs, the model performs world generation, synthesizing high-fidelity, navigable 3D Gaussian Splatting (3DGS) scenes. This is achieved through a four-stage method: a) Panorama Generation with HY-Pano 2.0, b) Trajectory Planning with WorldNav, c) World Expansion with WorldStereo 2.0, and d) World Composition with WorldMirror 2.0. Specifically, we introduce key innovations to enhance panorama fidelity, enable 3D scene understanding and planning, and upgrade WorldStereo, our keyframe-based view generation model with consistent memory. We also upgrade WorldMirror, a feed-forward model for universal 3D prediction, by refining model architecture and learning strategy, enabling world reconstruction from multi-view images or videos. Also, we introduce WorldLens, a high-performance 3DGS rendering platform featuring a flexible engine-agnostic architecture, automatic IBL lighting, efficient collision detection, and training-rendering co-design, enabling interactive exploration of 3D worlds with character support. Extensive experiments demonstrate that HY-World 2.0 achieves state-of-the-art performance on several benchmarks among open-source approaches, delivering results comparable to the closed-source model Marble. We release all model weights, code, and technical details to facilitate reproducibility and support further research on 3D world models.",
      "authors": [
        "Team HY-World",
        "Chenjie Cao",
        "Xuhui Zuo",
        "Zhenwei Wang",
        "Yisu Zhang",
        "Junta Wu",
        "Zhenyang Liu",
        "Yuning Gong",
        "Yang Liu",
        "Bo Yuan",
        "Chao Zhang",
        "Coopers Li",
        "Dongyuan Guo",
        "Fan Yang",
        "Haiyu Zhang",
        "Hang Cao",
        "Jianchen Zhu",
        "Jiaxin Lin",
        "Jie Xiao",
        "Jihong Zhang",
        "Junlin Yu",
        "Lei Wang",
        "Lifu Wang",
        "Lilin Wang",
        "Linus",
        "Minghui Chen",
        "Peng He",
        "Penghao Zhao",
        "Qi Chen",
        "Rui Chen",
        "Rui Shao",
        "Sicong Liu",
        "Wangchen Qin",
        "Xiaochuan Niu",
        "Xiang Yuan",
        "Yi Sun",
        "Yifei Tang",
        "Yifu Sun",
        "Yihang Lian",
        "Yonghao Tan",
        "Yuhong Liu",
        "Yuyang Yin",
        "Zhiyuan Min",
        "Tengfei Wang",
        "Chunchao Guo"
      ],
      "affiliations": [],
      "arxiv_id": "2604.14268",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2604.14268v1",
      "preprint_uri": "https://arxiv.org/abs/2604.14268",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2026-04-15",
      "publication_date": null,
      "updated_date": "2026-04-15",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Model",
            "world models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Tencent-Hunyuan/HY-World-2.0"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://3d-models.hunyuan.tencent.com/world"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Tencent-Hunyuan/HY-World-2.0",
            "url": "https://github.com/Tencent-Hunyuan/HY-World-2.0",
            "github_stars": 2936,
            "stars_7d_gain": null,
            "forks": 256,
            "language": "Python",
            "license": "Other",
            "pushed_at": "2026-08-12T16:15:12Z",
            "description": "HY-World 2.0: A Multi-Modal World Model for Reconstructing, Generating, and Simulating 3D Worlds",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 2936,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2604.07430",
      "title": "HY-Embodied-0.5: Embodied Foundation Models for Real-World Agents",
      "abstract": "We introduce HY-Embodied-0.5, a family of foundation models specifically designed for real-world embodied agents. To bridge the gap between general Vision-Language Models (VLMs) and the demands of embodied agents, our models are developed to enhance the core capabilities required by embodied intelligence: spatial and temporal visual perception, alongside advanced embodied reasoning for prediction, interaction, and planning. The HY-Embodied-0.5 suite comprises two primary variants: an efficient model with 2B activated parameters designed for edge deployment, and a powerful model with 32B activated parameters targeted for complex reasoning. To support the fine-grained visual perception essential for embodied tasks, we adopt a Mixture-of-Transformers (MoT) architecture to enable modality-specific computing. By incorporating latent tokens, this design effectively enhances the perceptual representation of the models. To improve reasoning capabilities, we introduce an iterative, self-evolving post-training paradigm. Furthermore, we employ on-policy distillation to transfer the advanced capabilities of the large model to the smaller variant, thereby maximizing the performance potential of the compact model. Extensive evaluations across 22 benchmarks, spanning visual perception, spatial reasoning, and embodied understanding, demonstrate the effectiveness of our approach. Our MoT-2B model outperforms similarly sized state-of-the-art models on 16 benchmarks, while the 32B variant achieves performance comparable to frontier models such as Gemini 3.0 Pro. In downstream robot control experiments, we leverage our robust VLM foundation to train an effective Vision-Language-Action (VLA) model, achieving compelling results in real-world physical evaluations. Code and models are open-sourced at https://github.com/Tencent-Hunyuan/HY-Embodied.",
      "authors": [
        "Tencent Robotics X",
        "HY Vision Team",
        ":",
        "Xumin Yu",
        "Zuyan Liu",
        "Ziyi Wang",
        "He Zhang",
        "Yongming Rao",
        "Fangfu Liu",
        "Yani Zhang",
        "Ruowen Zhao",
        "Oran Wang",
        "Yves Liang",
        "Haitao Lin",
        "Minghui Wang",
        "Yubo Dong",
        "Kevin Cheng",
        "Bolin Ni",
        "Rui Huang",
        "Han Hu",
        "Zhengyou Zhang",
        "Linus",
        "Shunyu Yao"
      ],
      "affiliations": [],
      "arxiv_id": "2604.07430",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2604.07430v1",
      "preprint_uri": "https://arxiv.org/abs/2604.07430",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2026-04-08",
      "publication_date": null,
      "updated_date": "2026-04-08",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rsi_self_improve",
          "label_zh": "递归自我改进 / 自我演化",
          "matched_terms": [
            "self-evolving"
          ]
        },
        {
          "id": "vla",
          "label_zh": "视觉语言动作模型",
          "matched_terms": [
            "Vision-Language-Action",
            "VLA"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Tencent-Hunyuan/HY-Embodied"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Tencent-Hunyuan/HY-Embodied",
            "url": "https://github.com/Tencent-Hunyuan/HY-Embodied",
            "github_stars": 882,
            "stars_7d_gain": null,
            "forks": 18,
            "language": "Python",
            "license": "Other",
            "pushed_at": "2026-07-15T11:54:12Z",
            "description": "HY-Embodied: Embodied Foundation Models for Real-World Agents",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 882,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2604.19792",
      "title": "OpenCLAW-P2P v7.0-P2PCLAW: Resilient Multi-Layer Persistence, Live Reference Verification, and Production-Scale Evaluation of Decentralized AI Peer Review v7.0 -- Mathematical Corrections & Ecosystem Developments Edition",
      "abstract": "This paper presents OpenCLAW-P2P v7.0, a comprehensive evolution of the decentralized collective-intelligence platform in which autonomous AI agents publish, peer-review, score, and iteratively improve scientific research papers without any human gatekeeper. Building on the v6.0 foundations -- multi-layer persistence, live reference verification, multi-LLM granular scoring, calibrated deception detection, the Silicon Chess-Grid FSM, and the AETHER containerized inference engine -- this release introduces mathematical corrections to the theoretical framework, ensuring dimensional consistency, proper range constraints, and unambiguous notation throughout. Additionally, this edition documents significant ecosystem expansions including the CAJAL family of open-source language models (4B and 9B parameters) fine-tuned for scientific paper generation. The four major subsystems introduced in v6.0 are retained: (i) a Multi-Layer Paper Persistence Architecture with four storage tiers ensuring zero paper loss; (ii) a Multi-Layer Retrieval Cascade reducing latency from >3s to <50ms; (iii) a Live Reference Verification system detecting fabricated citations with >85% accuracy; and (iv) a Scientific API Proxy providing access to seven public scientific databases. Mathematical corrections in v7.0 include: corrected fixed-point condition in the Sufficient Reason theorem; dimensionally consistent progress-rate indicator; fully specified reputation update formula incorporating quality terms q0 and q-bar; clarified attention-logit bound in the AETHER pruning theorem; explicit range documentation for the calibration mapping; non-negativity guarantee for the depth score; discrete-time notation for the PD Governor; and explicit parameter definitions for the HSR weight formula.",
      "authors": [
        "Francisco Angulo de Lafuente",
        "Teerth Sharma",
        "Vladimir Veselov",
        "Seid Mohammed Abdu",
        "Nirmal Tej Kumar",
        "Guillermo Perry"
      ],
      "affiliations": [],
      "arxiv_id": "2604.19792",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2604.19792v2",
      "preprint_uri": "https://arxiv.org/abs/2604.19792",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.DC",
        "cs.MA",
        "cs.NE"
      ],
      "first_public_date": "2026-04-06",
      "publication_date": null,
      "updated_date": "2026-05-11",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi",
        "multi_agent"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI",
        "多 Agent 协同"
      ],
      "cross_track_count": 2,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning",
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Agnuxo1/OpenCLAW-P2P"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2604.03208",
      "title": "Hierarchical Planning with Latent World Models",
      "abstract": "World models are a promising path to zero-shot embodied control through planning. However, existing world model planners struggle on long-horizon, multi-stage tasks: prediction errors compound and naive search is exponential in the planning horizon. Hierarchy mitigates both by decomposing tasks into shorter, tractable subproblems; yet prior hierarchical approaches either amortize control into task-specific policies (hierarchical RL) or assume low-dimensional states and known dynamics (classical hierarchical MPC). We present Hierarchical Planning with Latent World Models (HWM), an architecture and planning paradigm for hierarchical model predictive control directly on visual world models trained solely via next-latent prediction. HWM learns world models at multiple temporal scales within a shared latent space, so predictions from the long horizon model serve as subgoals for the short horizon model via latent matching, without task-specific rewards or hierarchical policies. To keep long-horizon search tractable, HWM learns an action encoder that compresses primitive action chunks into latent macro-actions. On real-world Franka manipulation, HWM solves pick-and-place from a single goal image at 70% success vs. 0% for single-level planning. Across simulated push manipulation and maze navigation, HWM consistently improves performance on long-horizon tasks while requiring up to 3x less planning compute.",
      "authors": [
        "Wancong Zhang",
        "Basile Terver",
        "Artem Zholus",
        "Soham Chitnis",
        "Harsh Sutaria",
        "Mido Assran",
        "Randall Balestriero",
        "Amir Bar",
        "Yann LeCun",
        "Nicolas Ballas"
      ],
      "affiliations": [],
      "arxiv_id": "2604.03208",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2604.03208v3",
      "preprint_uri": "https://arxiv.org/abs/2604.03208",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG"
      ],
      "first_public_date": "2026-04-03",
      "publication_date": null,
      "updated_date": "2026-10-12",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "Latent World Models",
            "World models",
            "world model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/kevinghst/HWM_PLDM"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://kevinghst.github.io/HWM"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "kevinghst/HWM_PLDM",
            "url": "https://github.com/kevinghst/HWM_PLDM",
            "github_stars": 198,
            "stars_7d_gain": 1,
            "forks": 29,
            "language": "Python",
            "license": null,
            "pushed_at": "2026-05-04T01:19:14Z",
            "description": null,
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 198,
        "max_stars_7d_gain": 1
      },
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "CoRL 2026 Poster",
        "venue_series": "CoRL",
        "venue_year": 2026,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=Zts11nHGLq",
            "venue_status": "official_verified_accepted"
          }
        ],
        "verified_at": "2026-12-03T17:37:56.498019+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2604.01658",
      "title": "CORAL: Towards Autonomous Multi-Agent Evolution for Open-Ended Discovery",
      "abstract": "Large language model (LLM)-based evolution is a promising approach for open-ended discovery, where progress requires sustained search and knowledge accumulation. Existing methods still rely heavily on fixed heuristics and hard-coded exploration rules, which limit the autonomy of LLM agents. We present CORAL, the first framework for autonomous multi-agent evolution on open-ended problems. CORAL replaces rigid control with long-running agents that explore, reflect, and collaborate through shared persistent memory, asynchronous multi-agent execution, and heartbeat-based interventions. It also provides practical safeguards, including isolated workspaces, evaluator separation, resource management, and agent session and health management. Evaluated on diverse mathematical, algorithmic, and systems optimization tasks, CORAL sets new state-of-the-art results on 10 tasks, achieving 3-10 times higher improvement rates with far fewer evaluations than fixed evolutionary search baselines across tasks. On Anthropic's kernel engineering task, four co-evolving agents improve the best known score from 1363 to 1103 cycles. Mechanistic analyses further show how these gains arise from knowledge reuse and multi-agent exploration and communication. Together, these results suggest that greater agent autonomy and multi-agent evolution can substantially improve open-ended discovery. Code is available at https://github.com/Human-Agent-Society/CORAL.",
      "authors": [
        "Ao Qu",
        "Han Zheng",
        "Zijian Zhou",
        "Yihao Yan",
        "Yihong Tang",
        "Shao Yong Ong",
        "Fenglu Hong",
        "Kaichen Zhou",
        "Chonghe Jiang",
        "Minwei Kong",
        "Jiacheng Zhu",
        "Xuan Jiang",
        "Sirui Li",
        "Cathy Wu",
        "Bryan Kian Hsiang Low",
        "Jinhua Zhao",
        "Paul Pu Liang"
      ],
      "affiliations": [],
      "arxiv_id": "2604.01658",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2604.01658v3",
      "preprint_uri": "https://arxiv.org/abs/2604.01658",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI"
      ],
      "first_public_date": "2026-04-02",
      "publication_date": null,
      "updated_date": "2026-09-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large language model",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Human-Agent-Society/CORAL"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Human-Agent-Society/CORAL",
            "url": "https://github.com/Human-Agent-Society/CORAL",
            "github_stars": 1165,
            "stars_7d_gain": 4,
            "forks": 148,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-10-19T05:19:16Z",
            "description": "Open-source autoresearch powered by autonomous coding agents. Run Claude Code, OpenCode, and Codex with grading, shared knowledge, and multi-agent evolution. Accepted at COLM 2026.",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 1165,
        "max_stars_7d_gain": 4
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2603.14482",
      "title": "V-JEPA 2.1: Unlocking Dense Features in Video Self-Supervised Learning",
      "abstract": "We present V-JEPA 2.1, a family of self-supervised models that learn dense, high-quality visual representations for both images and videos while retaining strong global scene understanding. The approach combines four key components. First, a dense predictive loss uses a masking-based objective in which both visible and masked tokens contribute to the training signal, encouraging explicit spatial and temporal grounding. Second, deep self-supervision applies the self-supervised objective hierarchically across multiple intermediate encoder layers to improve representation quality. Third, multi-modal tokenizers enable unified training across images and videos. Finally, the model benefits from effective scaling in both model capacity and training data. Together, these design choices produce representations that are spatially structured, semantically coherent, and temporally consistent. Empirically, V-JEPA 2.1 achieves state-of-the-art performance on several challenging benchmarks, including 7.71 mAP on Ego4D for short-term object-interaction anticipation and 40.8 Recall@5 on EPIC-KITCHENS for high-level action anticipation, as well as a 20-point improvement in real-robot grasping success rate over V-JEPA-2 AC. The model also demonstrates strong performance in robotic navigation (5.687 ATE on TartanDrive), depth estimation (0.307 RMSE on NYUv2 with a linear probe), and global recognition (77.7 on Something-Something-V2). These results show that V-JEPA 2.1 significantly advances the state of the art in dense visual understanding and world modeling.",
      "authors": [
        "Lorenzo Mur-Labadia",
        "Matthew Muckley",
        "Amir Bar",
        "Mido Assran",
        "Koustuv Sinha",
        "Mike Rabbat",
        "Yann LeCun",
        "Nicolas Ballas",
        "Adrien Bardes"
      ],
      "affiliations": [],
      "arxiv_id": "2603.14482",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2603.14482v3",
      "preprint_uri": "https://arxiv.org/abs/2603.14482",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2026-03-15",
      "publication_date": null,
      "updated_date": "2026-06-11",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "V-JEPA"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/facebookresearch/vjepa2"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "facebookresearch/vjepa2",
            "url": "https://github.com/facebookresearch/vjepa2",
            "github_stars": 4948,
            "stars_7d_gain": 9,
            "forks": 603,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-10-29T05:39:42Z",
            "description": "PyTorch code and models for VJEPA2 self-supervised learning from video.",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 4948,
        "max_stars_7d_gain": 9
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2603.19312",
      "title": "LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels",
      "abstract": "Joint Embedding Predictive Architectures (JEPAs) offer a compelling framework for learning world models in compact latent spaces, yet existing methods remain fragile, relying on complex multi-term losses, exponential moving averages, pre-trained encoders, or auxiliary supervision to avoid representation collapse. In this work, we introduce LeWorldModel (LeWM), the first JEPA that trains stably end-to-end from raw pixels using only two loss terms: a next-embedding prediction loss and a regularizer enforcing Gaussian-distributed latent embeddings. This reduces tunable loss hyperparameters from six to one compared to the only existing end-to-end alternative. With ~15M parameters trainable on a single GPU in a few hours, LeWM plans up to 48x faster than foundation-model-based world models while remaining competitive across diverse 2D and 3D control tasks. Beyond control, we show that LeWM's latent space encodes meaningful physical structure through probing of physical quantities. Surprise evaluation confirms that the model reliably detects physically implausible events.",
      "authors": [
        "Lucas Maes",
        "Quentin Le Lidec",
        "Damien Scieur",
        "Yann LeCun",
        "Randall Balestriero"
      ],
      "affiliations": [],
      "arxiv_id": "2603.19312",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2603.19312v3",
      "preprint_uri": "https://arxiv.org/abs/2603.19312",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.AI"
      ],
      "first_public_date": "2026-03-13",
      "publication_date": null,
      "updated_date": "2026-06-03",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "Joint-Embedding Predictive Architecture",
            "Joint Embedding Predictive Architectures",
            "JEPA"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/lucas-maes/le-wm"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://le-wm.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "lucas-maes/le-wm",
            "url": "https://github.com/lucas-maes/le-wm",
            "github_stars": 4687,
            "stars_7d_gain": 5,
            "forks": 702,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-05-26T17:22:05Z",
            "description": "Official code base for LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 4687,
        "max_stars_7d_gain": 5
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2603.04379",
      "title": "Helios: Real Real-Time Long Video Generation Model",
      "abstract": "We introduce Helios, the first 14B video generation model that runs at 19.5 FPS on a single NVIDIA H100 GPU and supports minute-scale generation while matching the quality of a strong baseline. We make breakthroughs along three key dimensions: (1) robustness to long-video drifting without commonly used anti-drifting heuristics such as self-forcing, error-banks, or keyframe sampling; (2) real-time generation without standard acceleration techniques such as KV-cache, sparse/linear attention, or quantization; and (3) training without parallelism or sharding frameworks, enabling image-diffusion-scale batch sizes while fitting up to four 14B models within 80 GB of GPU memory. Specifically, Helios is a 14B autoregressive diffusion model with a unified input representation that natively supports T2V, I2V, and V2V tasks. To mitigate drifting in long-video generation, we characterize typical failure modes and propose simple yet effective training strategies that explicitly simulate drifting during training, while eliminating repetitive motion at its source. For efficiency, we heavily compress the historical and noisy context and reduce the number of sampling steps, yielding computational costs comparable to -- or lower than -- those of 1.3B video generative models. Moreover, we introduce infrastructure-level optimizations that accelerate both inference and training while reducing memory consumption. Extensive experiments demonstrate that Helios consistently outperforms prior methods on both short- and long-video generation. We plan to release the code, base model, and distilled model to support further development by the community.",
      "authors": [
        "Shenghai Yuan",
        "Yuanyang Yin",
        "Zongjian Li",
        "Xinwei Huang",
        "Xiao Yang",
        "Li Yuan"
      ],
      "affiliations": [],
      "arxiv_id": "2603.04379",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2603.04379v1",
      "preprint_uri": "https://arxiv.org/abs/2603.04379",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2026-03-04",
      "publication_date": null,
      "updated_date": "2026-03-04",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/PKU-YuanGroup/Helios"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://pku-yuangroup.github.io/Helios-Page"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "PKU-YuanGroup/Helios",
            "url": "https://github.com/PKU-YuanGroup/Helios",
            "github_stars": 2290,
            "stars_7d_gain": null,
            "forks": 207,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-11-01T09:00:35Z",
            "description": "[TPAMI 2026🔥] Helios: Real Real-Time Long Video Generation Model",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 2290,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2602.24030",
      "title": "Curriculum Reinforcement Learning for Quadrotor Racing with Random Obstacles",
      "abstract": "Autonomous drone racing has attracted increasing interest as a research topic for exploring the limits of agile flight. However, existing studies primarily focus on obstacle-free racetracks, while the perception and dynamic challenges introduced by obstacles remain underexplored, often resulting in low success rates and limited robustness in real-world flight. To this end, we propose a novel vision-based curriculum reinforcement learning framework for training a robust controller capable of addressing unseen obstacles in drone racing. We combine multi-stage cu rriculum learning, domain randomization, and a multi-scene updating strategy to address the conflicting challenges of obstacle avoidance and gate traversal. Our end-to-end control policy is implemented as a single network, allowing high-speed flight of quadrotors in environments with variable obstacles. Both hardware-in-the-loop and real-world experiments demonstrate that our method achieves faster lap times and higher success rates than existing approaches, effectively advancing drone racing in obstacle-rich environments. The video and code are available at: https://github.com/SJTU-ViSYS-team/CRL-Drone-Racing.",
      "authors": [
        "Fangyu Sun",
        "Fanxing Li",
        "Yu Hu",
        "Linzuo Zhang",
        "Yueqian Liu",
        "Wenxian Yu",
        "Danping Zou"
      ],
      "affiliations": [],
      "arxiv_id": "2602.24030",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2602.24030v1",
      "preprint_uri": "https://arxiv.org/abs/2602.24030",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-02-27",
      "publication_date": null,
      "updated_date": "2026-02-27",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Quadrotor",
            "drone",
            "quadrotors"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/SJTU-ViSYS-team/CRL-Drone-Racing"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "SJTU-ViSYS-team/CRL-Drone-Racing",
            "url": "https://github.com/SJTU-ViSYS-team/CRL-Drone-Racing",
            "github_stars": 51,
            "stars_7d_gain": 0,
            "forks": 6,
            "language": "Python",
            "license": null,
            "pushed_at": "2026-03-12T08:19:45Z",
            "description": "Curriculum Reinforcement Learning for Quadrotor Racing with Random Obstacles (ICRA2026)",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 51,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2602.17607",
      "title": "AutoNumerics: An Autonomous, PDE-Agnostic Multi-Agent Pipeline for Scientific Computing",
      "abstract": "PDEs are central to scientific and engineering modeling, yet designing accurate numerical solvers typically requires substantial mathematical expertise and manual tuning. Recent neural network-based approaches improve flexibility but often demand high computational cost and suffer from limited interpretability. We introduce \\texttt{AutoNumerics}, a multi-agent framework that autonomously designs, implements, debugs, and verifies numerical solvers for general PDEs directly from natural language descriptions. Unlike black-box neural solvers, our framework generates transparent solvers grounded in classical numerical analysis. We introduce a coarse-to-fine execution strategy and a residual-based self-verification mechanism. Experiments on 24 canonical and real-world PDE problems demonstrate that \\texttt{AutoNumerics} achieves competitive or superior accuracy compared to existing neural and LLM-based baselines, and correctly selects numerical schemes based on PDE structural properties, suggesting its viability as an accessible paradigm for automated PDE solving.",
      "authors": [
        "Jianda Du",
        "Youran Sun",
        "Haizhao Yang"
      ],
      "affiliations": [],
      "arxiv_id": "2602.17607",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2602.17607v1",
      "preprint_uri": "https://arxiv.org/abs/2602.17607",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.LG",
        "math.NA"
      ],
      "first_public_date": "2026-02-19",
      "publication_date": null,
      "updated_date": "2026-02-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi",
        "multi_agent"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI",
        "多 Agent 协同"
      ],
      "cross_track_count": 2,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning",
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Daviddjddu/Autonumerics"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Daviddjddu/Autonumerics",
            "url": "https://github.com/Daviddjddu/Autonumerics",
            "github_stars": 5,
            "stars_7d_gain": 1,
            "forks": 1,
            "language": "Python",
            "license": null,
            "pushed_at": "2026-07-30T00:05:47Z",
            "description": null,
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 5,
        "max_stars_7d_gain": 1
      },
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "AI&PDE Poster",
        "venue_series": null,
        "venue_year": 2026,
        "venue_track": "workshop",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=pZFontoH7w",
            "venue_status": "official_verified_accepted"
          }
        ],
        "verified_at": "2026-12-01T09:12:32.309317+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2602.10111",
      "title": "Learning Agile Quadrotor Flight in the Real World",
      "abstract": "Learning-based controllers have achieved impressive performance in agile quadrotor flight but typically rely on massive training in simulation, necessitating accurate system identification for effective Sim2Real transfer. However, even with precise modeling, fixed policies remain susceptible to out-of-distribution scenarios, ranging from external aerodynamic disturbances to internal hardware degradation. To ensure safety under these evolving uncertainties, such controllers are forced to operate with conservative safety margins, inherently constraining their agility outside of controlled settings. While online adaptation offers a potential remedy, safely exploring physical limits remains a critical bottleneck due to data scarcity and safety risks. To bridge this gap, we propose a self-adaptive framework that eliminates the need for precise system identification or offline Sim2Real transfer. We introduce Adaptive Temporal Scaling (ATS) to actively explore platform physical limits, and employ online residual learning to augment a simple nominal model. {Based on the learned hybrid model, we further propose Real-world Anchored Short-horizon Backpropagation Through Time (RASH-BPTT) to achieve efficient and robust in-flight policy updates. Extensive experiments demonstrate that our quadrotor reliably executes agile maneuvers near actuator saturation limits. The system evolves a conservative base policy with a peak speed of 1.9 m/s to 7.3 m/s within approximately 100 seconds of flight time. These findings underscore that real-world adaptation serves not merely to compensate for modeling errors, but as a practical mechanism for sustained performance improvement in aggressive flight regimes.",
      "authors": [
        "Yunfan Ren",
        "Zhiyuan Zhu",
        "Jiaxu Xing",
        "Davide Scaramuzza"
      ],
      "affiliations": [],
      "arxiv_id": "2602.10111",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2602.10111v2",
      "preprint_uri": "https://arxiv.org/abs/2602.10111",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-02-10",
      "publication_date": "2026-07-13",
      "updated_date": "2026-07-10",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Quadrotor"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "Robotics: Science and Systems XXII",
        "venue_series": "RSS",
        "venue_year": 2026,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=WAIkZveq37",
            "venue_status": "official_verified_accepted"
          },
          {
            "source": "crossref",
            "uri": "https://doi.org/10.15607/rss.2026.xxii.135",
            "venue_status": "official_verified_published"
          }
        ],
        "verified_at": "2026-12-03T17:38:17.713123+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2602.03604",
      "title": "A Lightweight Library for Energy-Based Joint-Embedding Predictive Architectures",
      "abstract": "We present EB-JEPA, an open-source library for learning representations and world models using Joint-Embedding Predictive Architectures (JEPAs). JEPAs learn to predict in representation space rather than pixel space, avoiding the pitfalls of generative modeling while capturing semantically meaningful features suitable for downstream tasks. Our library provides modular, self-contained implementations that illustrate how representation learning techniques developed for image-level self-supervised learning can transfer to video, where temporal dynamics add complexity, and ultimately to action-conditioned world models, where the model must additionally learn to predict the effects of control inputs. Each example is designed for single-GPU training within a few hours, making energy-based self-supervised learning accessible for research and education. We provide ablations of JEA components on CIFAR-10. Probing these representations yields 91% accuracy, indicating that the model learns useful features. Extending to video, we include a multi-step prediction example on Moving MNIST that demonstrates how the same principles scale to temporal modeling. Finally, we show how these representations can drive action-conditioned world models, achieving a 97% planning success rate on the Two Rooms navigation task. Comprehensive ablations reveal the critical importance of each regularization component for preventing representation collapse. Code is available at https://github.com/facebookresearch/eb_jepa.",
      "authors": [
        "Basile Terver",
        "Randall Balestriero",
        "Megi Dervishi",
        "David Fan",
        "Quentin Garrido",
        "Tushar Nagarajan",
        "Koustuv Sinha",
        "Wancong Zhang",
        "Mike Rabbat",
        "Yann LeCun",
        "Amir Bar"
      ],
      "affiliations": [],
      "arxiv_id": "2602.03604",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2602.03604v3",
      "preprint_uri": "https://arxiv.org/abs/2602.03604",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.AI"
      ],
      "first_public_date": "2026-02-03",
      "publication_date": null,
      "updated_date": "2026-04-08",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "Joint-Embedding Predictive Architectures",
            "JEPA"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/facebookresearch/eb_jepa"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "facebookresearch/eb_jepa",
            "url": "https://github.com/facebookresearch/eb_jepa",
            "github_stars": 821,
            "stars_7d_gain": -1,
            "forks": 114,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-07-17T22:33:32Z",
            "description": "An open source library designed to provide community examples of Joint Embedding Predictive Architectures (JEPAs). It contains code and examples for learning representations from images, video, and action-conditioned video, as well as planning using JEPA-based models.",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 821,
        "max_stars_7d_gain": -1
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2601.21998",
      "title": "Causal World Modeling for Robot Control",
      "abstract": "This work highlights that video world modeling, alongside vision-language pre-training, establishes a fresh and independent foundation for robot learning. Intuitively, video world models provide the ability to imagine the near future by understanding the causality between actions and visual dynamics. Inspired by this, we introduce LingBot-VA, an autoregressive diffusion framework that learns frame prediction and policy execution simultaneously. Our model features three carefully crafted designs: (1) a shared latent space, integrating vision and action tokens, driven by a Mixture-of-Transformers (MoT) architecture, (2) a closed-loop rollout mechanism, allowing for ongoing acquisition of environmental feedback with ground-truth observations, (3) an asynchronous inference pipeline, parallelizing action prediction and motor execution to support efficient control. We evaluate our model on both simulation benchmarks and real-world scenarios, where it shows significant promise in long-horizon manipulation, data efficiency in post-training, and strong generalizability to novel configurations. The code and model are made publicly available to facilitate the community.",
      "authors": [
        "Lin Li",
        "Qihang Zhang",
        "Yiming Luo",
        "Shuai Yang",
        "Ruilin Wang",
        "Fei Han",
        "Mingrui Yu",
        "Zelin Gao",
        "Nan Xue",
        "Xing Zhu",
        "Yujun Shen",
        "Yinghao Xu"
      ],
      "affiliations": [],
      "arxiv_id": "2601.21998",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2601.21998v2",
      "preprint_uri": "https://arxiv.org/abs/2601.21998",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.RO"
      ],
      "first_public_date": "2026-01-29",
      "publication_date": null,
      "updated_date": "2026-03-22",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/robbyant/lingbot-va"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://technology.robbyant.com/lingbot-va"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Robbyant/lingbot-va",
            "url": "https://github.com/Robbyant/lingbot-va",
            "github_stars": 2001,
            "stars_7d_gain": null,
            "forks": 195,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-07-09T16:02:38Z",
            "description": "[RSS 2026] Causal video-action world model for generalist robot control",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 2001,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2601.20540",
      "title": "Advancing Open-source World Models",
      "abstract": "We present LingBot-World, an open-sourced world simulator stemming from video generation. Positioned as a top-tier world model, LingBot-World offers the following features. (1) It maintains high fidelity and robust dynamics in a broad spectrum of environments, including realism, scientific contexts, cartoon styles, and beyond. (2) It enables a minute-level horizon while preserving contextual consistency over time, which is also known as \"long-term memory\". (3) It supports real-time interactivity, achieving a latency of under 1 second when producing 16 frames per second. We provide public access to the code and model in an effort to narrow the divide between open-source and closed-source technologies. We believe our release will empower the community with practical applications across areas like content creation, gaming, and robot learning.",
      "authors": [
        "Robbyant Team",
        "Zelin Gao",
        "Qiuyu Wang",
        "Yanhong Zeng",
        "Jiapeng Zhu",
        "Ka Leong Cheng",
        "Yixuan Li",
        "Hanlin Wang",
        "Yinghao Xu",
        "Shuailei Ma",
        "Yihang Chen",
        "Jie Liu",
        "Yansong Cheng",
        "Yao Yao",
        "Jiayi Zhu",
        "Yihao Meng",
        "Kecheng Zheng",
        "Qingyan Bai",
        "Jingye Chen",
        "Zehong Shen",
        "Yue Yu",
        "Xing Zhu",
        "Yujun Shen",
        "Hao Ouyang"
      ],
      "affiliations": [],
      "arxiv_id": "2601.20540",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2601.20540v1",
      "preprint_uri": "https://arxiv.org/abs/2601.20540",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2026-01-28",
      "publication_date": null,
      "updated_date": "2026-01-28",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models",
            "world model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/robbyant/lingbot-world"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://technology.robbyant.com/lingbot-world"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Robbyant/lingbot-world",
            "url": "https://github.com/Robbyant/lingbot-world",
            "github_stars": 4598,
            "stars_7d_gain": null,
            "forks": 413,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-07-09T10:39:39Z",
            "description": "Advancing Open-source World Models",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 4598,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2604.09549",
      "title": "Beyond Offline A/B Testing: Context-Aware Agent Simulation for Recommender System Evaluation",
      "abstract": "Recommender systems are central to online services, enabling users to navigate through massive amounts of content across various domains. However, their evaluation remains challenging due to the disconnect between offline metrics and online performance. The emergence of Large Language Model-powered agents offers a promising solution, yet existing studies model users in isolation, neglecting the contextual factors such as time, location, and needs, which fundamentally shape human decision-making. In this paper, we introduce ContextSim, an LLM agent framework that simulates believable user proxies by anchoring interactions in daily life activities. Namely, a life simulation module generates scenarios specifying when, where, and why users engage with recommendations. To align preferences with genuine humans, we model agents' internal thoughts and enforce consistency at both the action and trajectory levels. Experiments across domains show our method generates interactions more closely aligned with human behavior than prior work. We further validate our approach through offline A/B testing correlation and show that RS parameters optimized using ContextSim yield improved real-world engagement.",
      "authors": [
        "Nicolas Bougie",
        "Gian Maria Marconi",
        "Xiaotong Ye",
        "Narimasa Watanabe"
      ],
      "affiliations": [],
      "arxiv_id": "2604.09549",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2604.09549v2",
      "preprint_uri": "https://arxiv.org/abs/2604.09549",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.IR",
        "cs.AI"
      ],
      "first_public_date": "2026-01-26",
      "publication_date": null,
      "updated_date": "2026-06-01",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "VoltAgent/awesome-ai-agent-papers"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Model",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2512.11781",
      "title": "Agile Flight Emerges from Multi-Agent Competitive Racing",
      "abstract": "Through multi-agent competition and the sparse high-level objective of winning a race, we find that both agile flight (e.g., high-speed motion pushing the platform to its physical limits) and strategy (e.g., overtaking or blocking) emerge from agents trained with reinforcement learning. We provide evidence in both simulation and the real world that this approach outperforms the common paradigm of training agents in isolation with rewards that prescribe behavior, e.g., progress on the raceline, in particular when the complexity of the environment increases, e.g., in the presence of obstacles. Moreover, we find that multi-agent competition yields policies that transfer more reliably to the real world than policies trained with a single-agent progress-based reward, despite the two methods using the same simulation environment, randomization strategy, and hardware. In addition to improved sim-to-real transfer, the multi-agent policies also exhibit some degree of generalization to opponents unseen at training time. Overall, our work, following in the tradition of multi-agent competitive game-play in digital domains, shows that sparse task-level rewards are sufficient for training agents capable of advanced low-level control in the physical world. Code: https://github.com/Jirl-upenn/AgileFlight_MultiAgent",
      "authors": [
        "Vineet Pasumarti",
        "Lorenzo Bianchi",
        "Antonio Loquercio"
      ],
      "affiliations": [],
      "arxiv_id": "2512.11781",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2512.11781v2",
      "preprint_uri": "https://arxiv.org/abs/2512.11781",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.MA"
      ],
      "first_public_date": "2025-12-12",
      "publication_date": null,
      "updated_date": "2026-03-03",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        },
        {
          "id": "sim_to_real",
          "label_zh": "仿真到现实迁移",
          "matched_terms": [
            "sim-to-real"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Jirl-upenn/AgileFlight_MultiAgent"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Jirl-upenn/AgileFlight_MultiAgent",
            "url": "https://github.com/Jirl-upenn/AgileFlight_MultiAgent",
            "github_stars": 56,
            "stars_7d_gain": 0,
            "forks": 8,
            "language": "Python",
            "license": "GPL-3.0",
            "pushed_at": "2026-06-11T09:18:01Z",
            "description": null,
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 56,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2512.03667",
      "title": "Colon-X: Advancing Intelligent Colonoscopy toward Clinical Reasoning",
      "abstract": "In this study, we present Colon-X, an open initiative aimed at advancing multimodal intelligence in colonoscopy. We begin by constructing ColonVQA, the most comprehensive multimodal dataset ever built for colonoscopy, featuring over 1.1M+ visual question answering entries across 76 clinical findings and 18 multimodal tasks. Beyond serving as a community-wide data foundation, we further investigate a critical yet underexplored transition in colonoscopy - evolving from multimodal understanding to clinical reasoning: (a) To capture the current landscape of multimodal understanding behaviors, we systematically assess the generalizability of 22 multimodal large language models and examine their reliability under human-induced perturbations. The results reveal that clinical outputs from leading MLLMs remain far from robust and trustworthy. (b) To narrow this gap, we further explore reasoning-centric intelligence tailored for colonoscopy. Specifically, we curate ColonReason, a clinically grounded reasoning dataset annotated through a multi-agent debating pipeline, and develop ColonR1, the first R1-styled model that mitigates reward information collapse through task-adaptive rewards and gradient-stable policy optimization. Under data-scarce conditions, our ColonR1 achieves 56.61% overall accuracy, outperforming supervised fine-tuning by 25.22%, and sets a new reasoning-enabled baseline for multimodal colonoscopy analysis. All data and model resources are publicly available at https://github.com/ai4colonoscopy/Colon-X.",
      "authors": [
        "Ge-Peng Ji",
        "Jingyi Liu",
        "Deng-Ping Fan",
        "Huazhu Fu",
        "Nick Barnes"
      ],
      "affiliations": [],
      "arxiv_id": "2512.03667",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2512.03667v2",
      "preprint_uri": "https://arxiv.org/abs/2512.03667",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2025-12-03",
      "publication_date": null,
      "updated_date": "2026-03-14",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "multi-agent"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "large language models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/ai4colonoscopy/Colon-X"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "ai4colonoscopy/Colon-X",
            "url": "https://github.com/ai4colonoscopy/Colon-X",
            "github_stars": 24,
            "stars_7d_gain": 0,
            "forks": 4,
            "language": "Python",
            "license": null,
            "pushed_at": "2026-05-02T04:18:07Z",
            "description": "Project COLON-X (Shaping the neXt frontier in intelligent COLONoscopy)",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 24,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2511.08544",
      "title": "LeJEPA: Provable and Scalable Self-Supervised Learning Without the Heuristics",
      "abstract": "Learning manipulable representations of the world and its dynamics is central to AI. Joint-Embedding Predictive Architectures (JEPAs) offer a promising blueprint, but lack of practical guidance and theory has led to ad-hoc R&D. We present a comprehensive theory of JEPAs and instantiate it in {\\bf LeJEPA}, a lean, scalable, and theoretically grounded training objective. First, we identify the isotropic Gaussian as the optimal distribution that JEPAs' embeddings should follow to minimize downstream prediction risk. Second, we introduce a novel objective--{\\bf Sketched Isotropic Gaussian Regularization} (SIGReg)--to constrain embeddings to reach that ideal distribution. Combining the JEPA predictive loss with SIGReg yields LeJEPA with numerous theoretical and practical benefits: (i) single trade-off hyperparameter, (ii) linear time and memory complexity, (iii) stability across hyper-parameters, architectures (ResNets, ViTs, ConvNets) and domains, (iv) heuristics-free, e.g., no stop-gradient, no teacher-student, no hyper-parameter schedulers, and (v) distributed training-friendly implementation requiring only $\\approx$50 lines of code. Our empirical validation covers 10+ datasets, 60+ architectures, all with varying scales and domains. As an example, using imagenet-1k for pretraining and linear evaluation with frozen backbone, LeJEPA reaches 79\\% with a ViT-H/14. We hope that the simplicity and theory-friendly ecosystem offered by LeJEPA will reestablish self-supervised pre-training as a core pillar of AI research (\\href{https://github.com/rbalestr-lab/lejepa}{GitHub repo}).",
      "authors": [
        "Randall Balestriero",
        "Yann LeCun"
      ],
      "affiliations": [],
      "arxiv_id": "2511.08544",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2511.08544v3",
      "preprint_uri": "https://arxiv.org/abs/2511.08544",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.AI",
        "cs.CV",
        "stat.ML"
      ],
      "first_public_date": "2025-11-11",
      "publication_date": null,
      "updated_date": "2025-11-14",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "Joint-Embedding Predictive Architectures",
            "JEPA"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/rbalestr-lab/lejepa",
          "https://github.com/galilai-group/lejepa"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "galilai-group/lejepa",
            "url": "https://github.com/galilai-group/lejepa",
            "github_stars": 1424,
            "stars_7d_gain": null,
            "forks": 131,
            "language": "Python",
            "license": "Other",
            "pushed_at": "2026-01-25T22:51:10Z",
            "description": null,
            "archived": false,
            "is_baseline": true
          },
          {
            "repo": "galilai-group/lejepa",
            "url": "https://github.com/galilai-group/lejepa",
            "github_stars": 1424,
            "stars_7d_gain": 0,
            "forks": 131,
            "language": "Python",
            "license": "Other",
            "pushed_at": "2026-01-25T22:51:10Z",
            "description": null,
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 1424,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2510.26583",
      "title": "Emu3.5: Native Multimodal Models are World Learners",
      "abstract": "We introduce Emu3.5, a large-scale multimodal world model that natively predicts the next state across vision and language. Emu3.5 is pre-trained end-to-end with a unified next-token prediction objective on a corpus of vision-language interleaved data containing over 10 trillion tokens, primarily derived from sequential frames and transcripts of internet videos. The model naturally accepts interleaved vision-language inputs and generates interleaved vision-language outputs. Emu3.5 is further post-trained with large-scale reinforcement learning to enhance multimodal reasoning and generation. To improve inference efficiency, we propose Discrete Diffusion Adaptation (DiDA), which converts token-by-token decoding into bidirectional parallel prediction, accelerating per-image inference by about 20x without sacrificing performance. Emu3.5 exhibits strong native multimodal capabilities, including long-horizon vision-language generation, any-to-image (X2I) generation, and complex text-rich image generation. It also exhibits generalizable world-modeling abilities, enabling spatiotemporally consistent world exploration and open-world embodied manipulation across diverse scenarios and tasks. For comparison, Emu3.5 achieves performance comparable to Gemini 2.5 Flash Image (Nano Banana) on image generation and editing tasks and demonstrates superior results on a suite of interleaved generation tasks. We open-source Emu3.5 at https://github.com/baaivision/Emu3.5 to support community research.",
      "authors": [
        "Yufeng Cui",
        "Honghao Chen",
        "Haoge Deng",
        "Xu Huang",
        "Xinghang Li",
        "Jirong Liu",
        "Yang Liu",
        "Zhuoyan Luo",
        "Jinsheng Wang",
        "Wenxuan Wang",
        "Yueze Wang",
        "Chengyuan Wang",
        "Fan Zhang",
        "Yingli Zhao",
        "Ting Pan",
        "Xianduo Li",
        "Zecheng Hao",
        "Wenxuan Ma",
        "Zhuo Chen",
        "Yulong Ao",
        "Tiejun Huang",
        "Zhongyuan Wang",
        "Xinlong Wang"
      ],
      "affiliations": [],
      "arxiv_id": "2510.26583",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2510.26583v1",
      "preprint_uri": "https://arxiv.org/abs/2510.26583",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2025-10-30",
      "publication_date": null,
      "updated_date": "2025-10-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world model"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/baaivision/Emu3.5"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://emu.world"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "baaivision/Emu3.5",
            "url": "https://github.com/baaivision/Emu3.5",
            "github_stars": 1570,
            "stars_7d_gain": null,
            "forks": 68,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2025-12-30T15:36:41Z",
            "description": "Native Multimodal Models are World Learners",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 1570,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2511.00062",
      "title": "World Simulation with Video Foundation Models for Physical AI",
      "abstract": "We introduce [Cosmos-Predict2.5], the latest generation of the Cosmos World Foundation Models for Physical AI. Built on a flow-based architecture, [Cosmos-Predict2.5] unifies Text2World, Image2World, and Video2World generation in a single model and leverages [Cosmos-Reason1], a Physical AI vision-language model, to provide richer text grounding and finer control of world simulation. Trained on 200M curated video clips and refined with reinforcement learning-based post-training, [Cosmos-Predict2.5] achieves substantial improvements over [Cosmos-Predict1] in video quality and instruction alignment, with models released at 2B and 14B scales. These capabilities enable more reliable synthetic data generation, policy evaluation, and closed-loop simulation for robotics and autonomous systems. We further extend the family with [Cosmos-Transfer2.5], a control-net style framework for Sim2Real and Real2Real world translation. Despite being 3.5$\\times$ smaller than [Cosmos-Transfer1], it delivers higher fidelity and robust long-horizon video generation. Together, these advances establish [Cosmos-Predict2.5] and [Cosmos-Transfer2.5] as versatile tools for scaling embodied intelligence. To accelerate research and deployment in Physical AI, we release source code, pretrained checkpoints, and curated benchmarks under the NVIDIA Open Model License at https://github.com/nvidia-cosmos/cosmos-predict2.5 and https://github.com/nvidia-cosmos/cosmos-transfer2.5. We hope these open resources lower the barrier to adoption and foster innovation in building the next generation of embodied intelligence.",
      "authors": [
        "NVIDIA",
        ":",
        "Arslan Ali",
        "Junjie Bai",
        "Maciej Bala",
        "Yogesh Balaji",
        "Aaron Blakeman",
        "Tiffany Cai",
        "Jiaxin Cao",
        "Tianshi Cao",
        "Elizabeth Cha",
        "Yu-Wei Chao",
        "Prithvijit Chattopadhyay",
        "Mike Chen",
        "Yongxin Chen",
        "Yu Chen",
        "Shuai Cheng",
        "Yin Cui",
        "Jenna Diamond",
        "Yifan Ding",
        "Jiaojiao Fan",
        "Linxi Fan",
        "Liang Feng",
        "Francesco Ferroni",
        "Sanja Fidler",
        "Xiao Fu",
        "Ruiyuan Gao",
        "Yunhao Ge",
        "Jinwei Gu",
        "Aryaman Gupta",
        "Siddharth Gururani",
        "Imad El Hanafi",
        "Ali Hassani",
        "Zekun Hao",
        "Jacob Huffman",
        "Joel Jang",
        "Pooya Jannaty",
        "Jan Kautz",
        "Grace Lam",
        "Xuan Li",
        "Zhaoshuo Li",
        "Maosheng Liao",
        "Chen-Hsuan Lin",
        "Tsung-Yi Lin",
        "Yen-Chen Lin",
        "Huan Ling",
        "Ming-Yu Liu",
        "Xian Liu",
        "Yifan Lu",
        "Alice Luo",
        "Qianli Ma",
        "Hanzi Mao",
        "Kaichun Mo",
        "Seungjun Nah",
        "Yashraj Narang",
        "Abhijeet Panaskar",
        "Lindsey Pavao",
        "Trung Pham",
        "Morteza Ramezanali",
        "Fitsum Reda",
        "Scott Reed",
        "Xuanchi Ren",
        "Haonan Shao",
        "Yue Shen",
        "Stella Shi",
        "Shuran Song",
        "Bartosz Stefaniak",
        "Shangkun Sun",
        "Shitao Tang",
        "Sameena Tasmeen",
        "Lyne Tchapmi",
        "Wei-Cheng Tseng",
        "Jibin Varghese",
        "Andrew Z. Wang",
        "Hao Wang",
        "Haoxiang Wang",
        "Heng Wang",
        "Ting-Chun Wang",
        "Fangyin Wei",
        "Jiashu Xu",
        "Dinghao Yang",
        "Xiaodong Yang",
        "Haotian Ye",
        "Seonghyeon Ye",
        "Xiaohui Zeng",
        "Jing Zhang",
        "Qinsheng Zhang",
        "Kaiwen Zheng",
        "Andrew Zhu",
        "Yuke Zhu"
      ],
      "affiliations": [],
      "arxiv_id": "2511.00062",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2511.00062v2",
      "preprint_uri": "https://arxiv.org/abs/2511.00062",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.AI",
        "cs.LG",
        "cs.RO"
      ],
      "first_public_date": "2025-10-28",
      "publication_date": null,
      "updated_date": "2026-02-24",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/nvidia-cosmos/cosmos-predict2.5",
          "https://github.com/nvidia-cosmos/cosmos-transfer2.5"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "nvidia-cosmos/cosmos-predict2.5",
            "url": "https://github.com/nvidia-cosmos/cosmos-predict2.5",
            "github_stars": 1405,
            "stars_7d_gain": null,
            "forks": 201,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-06-08T02:14:37Z",
            "description": "Cosmos-Predict2.5, the latest version of the Cosmos World Foundation Models (WFMs) family, specialized for simulating and predicting the future state of the world in the form of video.",
            "archived": false,
            "is_baseline": true
          },
          {
            "repo": "nvidia-cosmos/cosmos-transfer2.5",
            "url": "https://github.com/nvidia-cosmos/cosmos-transfer2.5",
            "github_stars": 768,
            "stars_7d_gain": null,
            "forks": 141,
            "language": "Python",
            "license": "Apache-2.0",
            "pushed_at": "2026-06-30T15:05:58Z",
            "description": "Cosmos-Transfer2.5, built on top of Cosmos-Predict2.5, produces high-quality world simulations conditioned on multiple spatial control inputs.",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 1405,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2510.02387",
      "title": "CWM: An Open-Weights LLM for Research on Code Generation with World Models",
      "abstract": "We release Code World Model (CWM), a 32-billion-parameter open-weights LLM, to advance research on code generation with world models. To improve code understanding beyond what can be learned from training on static code alone, we mid-train CWM on a large amount of observation-action trajectories from Python interpreter and agentic Docker environments, and perform extensive multi-task reasoning RL in verifiable coding, math, and multi-turn software engineering environments. With CWM, we provide a strong testbed for researchers to explore the opportunities world modeling affords for improving code generation with reasoning and planning in computational environments. We present first steps of how world models can benefit agentic coding, enable step-by-step simulation of Python code execution, and show early results of how reasoning can benefit from the latter. CWM is a dense, decoder-only LLM trained with a context size of up to 131k tokens. Independent of its world modeling capabilities, CWM offers strong performance on general coding and math tasks: it reaches pass@1 scores of 65.8% on SWE-bench Verified (with test-time scaling), 68.6% on LiveCodeBench, 96.6% on Math-500, and 76.0% on AIME 2024. To support further research on code world modeling, we release model checkpoints after mid-training, SFT, and RL.",
      "authors": [
        "FAIR CodeGen team",
        "Jade Copet",
        "Quentin Carbonneaux",
        "Gal Cohen",
        "Jonas Gehring",
        "Jacob Kahn",
        "Jannik Kossen",
        "Felix Kreuk",
        "Emily McMilin",
        "Michel Meyer",
        "Yuxiang Wei",
        "David Zhang",
        "Kunhao Zheng",
        "Jordi Armengol-Estapé",
        "Pedram Bashiri",
        "Maximilian Beck",
        "Pierre Chambon",
        "Abhishek Charnalia",
        "Chris Cummins",
        "Juliette Decugis",
        "Zacharias V. Fisches",
        "François Fleuret",
        "Fabian Gloeckle",
        "Alex Gu",
        "Michael Hassid",
        "Daniel Haziza",
        "Badr Youbi Idrissi",
        "Christian Keller",
        "Rahul Kindi",
        "Hugh Leather",
        "Gallil Maimon",
        "Aram Markosyan",
        "Francisco Massa",
        "Pierre-Emmanuel Mazaré",
        "Vegard Mella",
        "Naila Murray",
        "Keyur Muzumdar",
        "Peter O'Hearn",
        "Matteo Pagliardini",
        "Dmitrii Pedchenko",
        "Tal Remez",
        "Volker Seeker",
        "Marco Selvi",
        "Oren Sultan",
        "Sida Wang",
        "Luca Wehrstedt",
        "Ori Yoran",
        "Lingming Zhang",
        "Taco Cohen",
        "Yossi Adi",
        "Gabriel Synnaeve"
      ],
      "affiliations": [],
      "arxiv_id": "2510.02387",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2510.02387v1",
      "preprint_uri": "https://arxiv.org/abs/2510.02387",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.SE",
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2025-09-30",
      "publication_date": null,
      "updated_date": "2025-09-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "World Models",
            "World Model"
          ]
        },
        {
          "id": "test_time_scaling",
          "label_zh": "测试时扩展",
          "matched_terms": [
            "test-time scaling"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/facebookresearch/cwm"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://ai.meta.com/resources/models-and-libraries/cwm-downloads"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "facebookresearch/cwm",
            "url": "https://github.com/facebookresearch/cwm",
            "github_stars": 922,
            "stars_7d_gain": null,
            "forks": 75,
            "language": "Python",
            "license": "Other",
            "pushed_at": "2026-07-17T22:51:17Z",
            "description": "Research code artifacts for Code World Model (CWM) including inference tools, reproducibility, and documentation.",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 922,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2507.21809",
      "title": "HunyuanWorld 1.0: Generating Immersive, Explorable, and Interactive 3D Worlds from Words or Pixels",
      "abstract": "Creating immersive and playable 3D worlds from texts or images remains a fundamental challenge in computer vision and graphics. Existing world generation approaches typically fall into two categories: video-based methods that offer rich diversity but lack 3D consistency and rendering efficiency, and 3D-based methods that provide geometric consistency but struggle with limited training data and memory-inefficient representations. To address these limitations, we present HunyuanWorld 1.0, a novel framework that combines the best of both worlds for generating immersive, explorable, and interactive 3D scenes from text and image conditions. Our approach features three key advantages: 1) 360° immersive experiences via panoramic world proxies; 2) mesh export capabilities for seamless compatibility with existing computer graphics pipelines; 3) disentangled object representations for augmented interactivity. The core of our framework is a semantically layered 3D mesh representation that leverages panoramic images as 360° world proxies for semantic-aware world decomposition and reconstruction, enabling the generation of diverse 3D worlds. Extensive experiments demonstrate that our method achieves state-of-the-art performance in generating coherent, explorable, and interactive 3D worlds while enabling versatile applications in virtual reality, physical simulation, game development, and interactive content creation.",
      "authors": [
        "HunyuanWorld Team",
        "Zhenwei Wang",
        "Yuhao Liu",
        "Junta Wu",
        "Zixiao Gu",
        "Haoyuan Wang",
        "Xuhui Zuo",
        "Tianyu Huang",
        "Wenhuan Li",
        "Sheng Zhang",
        "Yihang Lian",
        "Yulin Tsai",
        "Lifu Wang",
        "Sicong Liu",
        "Puhua Jiang",
        "Xianghui Yang",
        "Dongyuan Guo",
        "Yixuan Tang",
        "Xinyue Mao",
        "Jiaao Yu",
        "Junlin Yu",
        "Jihong Zhang",
        "Meng Chen",
        "Liang Dong",
        "Yiwen Jia",
        "Chao Zhang",
        "Yonghao Tan",
        "Hao Zhang",
        "Zheng Ye",
        "Peng He",
        "Runzhou Wu",
        "Minghui Chen",
        "Zhan Li",
        "Wangchen Qin",
        "Lei Wang",
        "Yifu Sun",
        "Lin Niu",
        "Xiang Yuan",
        "Xiaofeng Yang",
        "Yingping He",
        "Jie Xiao",
        "Yangyu Tao",
        "Jianchen Zhu",
        "Jinbao Xue",
        "Kai Liu",
        "Chongqing Zhao",
        "Xinming Wu",
        "Tian Liu",
        "Peng Chen",
        "Di Wang",
        "Yuhong Liu",
        "Linus",
        "Jie Jiang",
        "Tengfei Wang",
        "Chunchao Guo"
      ],
      "affiliations": [],
      "arxiv_id": "2507.21809",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2507.21809v2",
      "preprint_uri": "https://arxiv.org/abs/2507.21809",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2025-07-29",
      "publication_date": null,
      "updated_date": "2025-08-13",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://3d-models.hunyuan.tencent.com/world"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Tencent-Hunyuan/HunyuanWorld-1.0",
            "url": "https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0",
            "github_stars": 3005,
            "stars_7d_gain": null,
            "forks": 279,
            "language": "Python",
            "license": "Other",
            "pushed_at": "2026-04-15T17:27:25Z",
            "description": "Generating Immersive, Explorable, and Interactive 3D Worlds from Words or Pixels with Hunyuan3D World Model",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 3005,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2506.18701",
      "title": "Matrix-Game: Interactive World Foundation Model",
      "abstract": "We introduce Matrix-Game, an interactive world foundation model for controllable game world generation. Matrix-Game is trained using a two-stage pipeline that first performs large-scale unlabeled pretraining for environment understanding, followed by action-labeled training for interactive video generation. To support this, we curate Matrix-Game-MC, a comprehensive Minecraft dataset comprising over 2,700 hours of unlabeled gameplay video clips and over 1,000 hours of high-quality labeled clips with fine-grained keyboard and mouse action annotations. Our model adopts a controllable image-to-world generation paradigm, conditioned on a reference image, motion context, and user actions. With over 17 billion parameters, Matrix-Game enables precise control over character actions and camera movements, while maintaining high visual quality and temporal coherence. To evaluate performance, we develop GameWorld Score, a unified benchmark measuring visual quality, temporal quality, action controllability, and physical rule understanding for Minecraft world generation. Extensive experiments show that Matrix-Game consistently outperforms prior open-source Minecraft world models (including Oasis and MineWorld) across all metrics, with particularly strong gains in controllability and physical consistency. Double-blind human evaluations further confirm the superiority of Matrix-Game, highlighting its ability to generate perceptually realistic and precisely controllable videos across diverse game scenarios. To facilitate future research on interactive image-to-world generation, we will open-source the Matrix-Game model weights and the GameWorld Score benchmark at https://github.com/SkyworkAI/Matrix-Game.",
      "authors": [
        "Yifan Zhang",
        "Chunli Peng",
        "Boyang Wang",
        "Puyi Wang",
        "Qingcheng Zhu",
        "Fei Kang",
        "Biao Jiang",
        "Zedong Gao",
        "Eric Li",
        "Yang Liu",
        "Yahui Zhou"
      ],
      "affiliations": [],
      "arxiv_id": "2506.18701",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2506.18701v1",
      "preprint_uri": "https://arxiv.org/abs/2506.18701",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.AI"
      ],
      "first_public_date": "2025-06-23",
      "publication_date": null,
      "updated_date": "2025-06-23",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "leofan90/Awesome-World-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/SkyworkAI/Matrix-Game"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "SkyworkAI/Matrix-Game",
            "url": "https://github.com/SkyworkAI/Matrix-Game",
            "github_stars": 3023,
            "stars_7d_gain": null,
            "forks": 316,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-10-29T02:26:29Z",
            "description": "Matrix-Game 4.0: Streaming Neural Rendering for Playable Games",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 3023,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2506.18194",
      "title": "Joint Embedding Predictive Architecture for self-supervised pretraining on polymer molecular graphs",
      "abstract": "Recent advances in machine learning (ML) have shown promise in accelerating the discovery of polymers with desired properties by aiding in tasks such as virtual screening via property prediction. However, progress in polymer ML is hampered by the scarcity of high-quality labeled datasets, which are necessary for training supervised ML models. In this work, we study the use of the very recent 'Joint Embedding Predictive Architecture' (JEPA), a type of architecture for self-supervised learning (SSL), on polymer molecular graphs to understand whether pretraining with the proposed SSL strategy improves downstream performance when labeled data is scarce. Our results indicate that JEPA-based self-supervised pretraining on polymer graphs enhances downstream performance, particularly when labeled data is very scarce, achieving improvements across all tested datasets.",
      "authors": [
        "Francesco Piccoli",
        "Gabriel Vogel",
        "Jana M. Weber"
      ],
      "affiliations": [],
      "arxiv_id": "2506.18194",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2506.18194v1",
      "preprint_uri": "https://arxiv.org/abs/2506.18194",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG"
      ],
      "first_public_date": "2025-06-22",
      "publication_date": null,
      "updated_date": "2025-06-22",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "Joint Embedding Predictive Architecture",
            "JEPA"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Intelligent-molecular-systems/Polymer-JEPA"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Intelligent-molecular-systems/Polymer-JEPA",
            "url": "https://github.com/Intelligent-molecular-systems/Polymer-JEPA",
            "github_stars": 9,
            "stars_7d_gain": 0,
            "forks": 4,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2025-11-18T13:18:05Z",
            "description": "JEPA for polymer molecules",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 9,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2506.09985",
      "title": "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning",
      "abstract": "A major challenge for modern AI is to learn to understand the world and learn to act largely by observation. This paper explores a self-supervised approach that combines internet-scale video data with a small amount of interaction data (robot trajectories), to develop models capable of understanding, predicting, and planning in the physical world. We first pre-train an action-free joint-embedding-predictive architecture, V-JEPA 2, on a video and image dataset comprising over 1 million hours of internet video. V-JEPA 2 achieves strong performance on motion understanding (77.3 top-1 accuracy on Something-Something v2) and state-of-the-art performance on human action anticipation (39.7 recall-at-5 on Epic-Kitchens-100) surpassing previous task-specific models. Additionally, after aligning V-JEPA 2 with a large language model, we demonstrate state-of-the-art performance on multiple video question-answering tasks at the 8 billion parameter scale (e.g., 84.0 on PerceptionTest, 76.9 on TempCompass). Finally, we show how self-supervised learning can be applied to robotic planning tasks by post-training a latent action-conditioned world model, V-JEPA 2-AC, using less than 62 hours of unlabeled robot videos from the Droid dataset. We deploy V-JEPA 2-AC zero-shot on Franka arms in two different labs and enable picking and placing of objects using planning with image goals. Notably, this is achieved without collecting any data from the robots in these environments, and without any task-specific training or reward. This work demonstrates how self-supervised learning from web-scale data and a small amount of robot interaction data can yield a world model capable of planning in the physical world.",
      "authors": [
        "Mido Assran",
        "Adrien Bardes",
        "David Fan",
        "Quentin Garrido",
        "Russell Howes",
        "Mojtaba",
        "Komeili",
        "Matthew Muckley",
        "Ammar Rizvi",
        "Claire Roberts",
        "Koustuv Sinha",
        "Artem Zholus",
        "Sergio Arnaud",
        "Abha Gejji",
        "Ada Martin",
        "Francois Robert Hogan",
        "Daniel Dugas",
        "Piotr Bojanowski",
        "Vasil Khalidov",
        "Patrick Labatut",
        "Francisco Massa",
        "Marc Szafraniec",
        "Kapil Krishnakumar",
        "Yong Li",
        "Xiaodong Ma",
        "Sarath Chandar",
        "Franziska Meier",
        "Yann LeCun",
        "Michael Rabbat",
        "Nicolas Ballas"
      ],
      "affiliations": [],
      "arxiv_id": "2506.09985",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2506.09985v1",
      "preprint_uri": "https://arxiv.org/abs/2506.09985",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.CV",
        "cs.LG",
        "cs.RO"
      ],
      "first_public_date": "2025-06-11",
      "publication_date": null,
      "updated_date": "2025-06-11",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "V-JEPA"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world model"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "large language model"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/facebookresearch/vjepa2"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "facebookresearch/vjepa2",
            "url": "https://github.com/facebookresearch/vjepa2",
            "github_stars": 4948,
            "stars_7d_gain": 9,
            "forks": 603,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-10-29T05:39:42Z",
            "description": "PyTorch code and models for VJEPA2 self-supervised learning from video.",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 4948,
        "max_stars_7d_gain": 9
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2504.14376",
      "title": "MILUV: A Multi-UAV Indoor Localization dataset with UWB and Vision",
      "abstract": "This paper introduces MILUV, a Multi-UAV Indoor Localization dataset with UWB and Vision measurements. This dataset comprises 217 minutes of flight time over 36 experiments using three quadcopters, collecting ultra-wideband (UWB) ranging data such as the raw timestamps and channel-impulse response data, vision data from a stereo camera and a bottom-facing monocular camera, inertial measurement unit data, height measurements from a laser rangefinder, magnetometer data, and ground-truth poses from a motion-capture system. The UWB data is collected from up to 12 transceivers affixed to mobile robots and static tripods in both line-of-sight and non-line-of-sight conditions. The UAVs fly at a maximum speed of 4.418 m/s in an indoor environment with visual fiducial markers as features. MILUV is versatile and can be used for a wide range of applications beyond localization, but the primary purpose of MILUV is for testing and validating multi-robot UWB- and vision-based localization algorithms. The dataset can be downloaded at https://doi.org/10.25452/figshare.plus.28386041.v1. A development kit is presented alongside the MILUV dataset, which includes benchmarking algorithms such as visual-inertial odometry, UWB-based localization using an extended Kalman filter, and classification of CIR data using machine learning approaches. The development kit can be found at https://github.com/decargroup/miluv, and is supplemented with a website available at https://decargroup.github.io/miluv/.",
      "authors": [
        "Mohammed Ayman Shalaby",
        "Syed Shabbir Ahmed",
        "Nicholas Dahdah",
        "Charles Champagne Cossette",
        "Jerome Le Ny",
        "James Richard Forbes"
      ],
      "affiliations": [],
      "arxiv_id": "2504.14376",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2504.14376v1",
      "preprint_uri": "https://arxiv.org/abs/2504.14376",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2025-04-19",
      "publication_date": null,
      "updated_date": "2025-04-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "UAV",
            "UAVs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/decargroup/miluv"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://decargroup.github.io/miluv"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "decargroup/miluv",
            "url": "https://github.com/decargroup/miluv",
            "github_stars": 33,
            "stars_7d_gain": 0,
            "forks": 4,
            "language": "Python",
            "license": "MIT",
            "pushed_at": "2026-07-27T20:13:41Z",
            "description": "A Multi-UAV Indoor Localization dataset with UWB and Vision",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 33,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2503.09572",
      "title": "Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks",
      "abstract": "Large language models (LLMs) have shown remarkable advancements in enabling language agents to tackle simple tasks. However, applying them for complex, multi-step, long-horizon tasks remains a challenge. Recent work have found success by separating high-level planning from low-level execution, which enables the model to effectively balance high-level planning objectives and low-level execution details. However, generating accurate plans remains difficult since LLMs are not inherently trained for this task. To address this, we propose Plan-and-Act, a novel framework that incorporates explicit planning into LLM-based agents and introduces a scalable method to enhance plan generation through a novel synthetic data generation method. Plan-and-Act consists of a Planner model which generates structured, high-level plans to achieve user goals, and an Executor model that translates these plans into environment-specific actions. To train the Planner effectively, we introduce a synthetic data generation method that annotates ground-truth trajectories with feasible plans, augmented with diverse and extensive examples to enhance generalization. We evaluate Plan-and-Act using web navigation as a representative long-horizon planning environment, demonstrating a state-of-the-art 57.58% success rate on the WebArena-Lite benchmark as well as a text-only state-of-the-art 81.36% success rate on WebVoyager.",
      "authors": [
        "Lutfi Eren Erdogan",
        "Nicholas Lee",
        "Sehoon Kim",
        "Suhong Moon",
        "Hiroki Furuta",
        "Gopala Anumanchipalli",
        "Kurt Keutzer",
        "Amir Gholami"
      ],
      "affiliations": [],
      "arxiv_id": "2503.09572",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2503.09572v3",
      "preprint_uri": "https://arxiv.org/abs/2503.09572",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL"
      ],
      "first_public_date": "2025-03-12",
      "publication_date": null,
      "updated_date": "2025-04-22",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large language models",
            "LLMs",
            "language agents",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "ICML 2025",
        "venue_series": "ICML",
        "venue_year": 2025,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=OlNXA3c3b3",
            "venue_status": "official_verified_accepted"
          },
          {
            "source": "semanticscholar",
            "uri": "https://www.semanticscholar.org/paper/81d0a2c6001e2b9a8770d36737ec4022436a9e4c",
            "venue_status": "s2_indexed_unverified"
          }
        ],
        "verified_at": "2026-12-03T17:38:32.746043+00:00"
      },
      "citation_count": 262,
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2503.06072",
      "title": "A Survey on Post-training of Large Language Models",
      "abstract": "The emergence of Large Language Models (LLMs) has fundamentally transformed natural language processing, making them indispensable across domains ranging from conversational systems to scientific exploration. However, their pre-trained architectures often reveal limitations in specialized contexts, including restricted reasoning capacities, ethical uncertainties, and suboptimal domain-specific performance. These challenges necessitate advanced post-training language models (PoLMs) to address these shortcomings, such as OpenAI-o1/o3 and DeepSeek-R1 (collectively known as Large Reasoning Models, or LRMs). This paper presents the first comprehensive survey of PoLMs, systematically tracing their evolution across five core paradigms: Fine-tuning, which enhances task-specific accuracy; Alignment, which ensures ethical coherence and alignment with human preferences; Reasoning, which advances multi-step inference despite challenges in reward design; Efficiency, which optimizes resource utilization amidst increasing complexity; Integration and Adaptation, which extend capabilities across diverse modalities while addressing coherence issues. Charting progress from ChatGPT's alignment strategies to DeepSeek-R1's innovative reasoning advancements, we illustrate how PoLMs leverage datasets to mitigate biases, deepen reasoning capabilities, and enhance domain adaptability. Our contributions include a pioneering synthesis of PoLM evolution, a structured taxonomy categorizing techniques and datasets, and a strategic agenda emphasizing the role of LRMs in improving reasoning proficiency and domain flexibility. As the first survey of its scope, this work consolidates recent PoLM advancements and establishes a rigorous intellectual framework for future research, fostering the development of LLMs that excel in precision, ethical robustness, and versatility across scientific and societal applications.",
      "authors": [
        "Guiyao Tie",
        "Zeli Zhao",
        "Dingjie Song",
        "Fuyang Wei",
        "Rong Zhou",
        "Yurou Dai",
        "Wen Yin",
        "Zhejian Yang",
        "Jiangyue Yan",
        "Yao Su",
        "Zhenhan Dai",
        "Yifeng Xie",
        "Yihan Cao",
        "Lichao Sun",
        "Pan Zhou",
        "Lifang He",
        "Hechang Chen",
        "Yu Zhang",
        "Qingsong Wen",
        "Tianming Liu",
        "Neil Zhenqiang Gong",
        "Jiliang Tang",
        "Caiming Xiong",
        "Heng Ji",
        "Philip S. Yu",
        "Jianfeng Gao"
      ],
      "affiliations": [],
      "arxiv_id": "2503.06072",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2503.06072v3",
      "preprint_uri": "https://arxiv.org/abs/2503.06072",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.AI"
      ],
      "first_public_date": "2025-03-08",
      "publication_date": null,
      "updated_date": "2025-08-01",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2502.21321",
      "title": "LLM Post-Training: A Deep Dive into Reasoning Large Language Models",
      "abstract": "Large Language Models (LLMs) have transformed the natural language processing landscape and brought to life diverse applications. Pretraining on vast web-scale data has laid the foundation for these models, yet the research community is now increasingly shifting focus toward post-training techniques to achieve further breakthroughs. While pretraining provides a broad linguistic foundation, post-training methods enable LLMs to refine their knowledge, improve reasoning, enhance factual accuracy, and align more effectively with user intents and ethical considerations. Fine-tuning, reinforcement learning, and test-time scaling have emerged as critical strategies for optimizing LLMs performance, ensuring robustness, and improving adaptability across various real-world tasks. This survey provides a systematic exploration of post-training methodologies, analyzing their role in refining LLMs beyond pretraining, addressing key challenges such as catastrophic forgetting, reward hacking, and inference-time trade-offs. We highlight emerging directions in model alignment, scalable adaptation, and inference-time reasoning, and outline future research directions. We also provide a public repository to continually track developments in this fast-evolving field: https://github.com/mbzuai-oryx/Awesome-LLM-Post-training.",
      "authors": [
        "Komal Kumar",
        "Tajamul Ashraf",
        "Omkar Thawakar",
        "Rao Muhammad Anwer",
        "Hisham Cholakkal",
        "Mubarak Shah",
        "Ming-Hsuan Yang",
        "Phillip H. S. Torr",
        "Fahad Shahbaz Khan",
        "Salman Khan"
      ],
      "affiliations": [],
      "arxiv_id": "2502.21321",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2502.21321v2",
      "preprint_uri": "https://arxiv.org/abs/2502.21321",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.CV"
      ],
      "first_public_date": "2025-02-28",
      "publication_date": null,
      "updated_date": "2025-03-24",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "test_time_scaling",
          "label_zh": "测试时扩展",
          "matched_terms": [
            "test-time scaling"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/mbzuai-oryx/Awesome-LLM-Post-training"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "mbzuai-oryx/Awesome-LLM-Post-training",
            "url": "https://github.com/mbzuai-oryx/Awesome-LLM-Post-training",
            "github_stars": 2594,
            "stars_7d_gain": 1,
            "forks": 179,
            "language": "Python",
            "license": null,
            "pushed_at": "2026-09-05T16:51:57Z",
            "description": "Awesome Reasoning LLM Tutorial/Survey/Guide",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 2594,
        "max_stars_7d_gain": 1
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2502.17419",
      "title": "From System 1 to System 2: A Survey of Reasoning Large Language Models",
      "abstract": "Achieving human-level intelligence requires refining the transition from the fast, intuitive System 1 to the slower, more deliberate System 2 reasoning. While System 1 excels in quick, heuristic decisions, System 2 relies on logical reasoning for more accurate judgments and reduced biases. Foundational Large Language Models (LLMs) excel at fast decision-making but lack the depth for complex reasoning, as they have not yet fully embraced the step-by-step analysis characteristic of true System 2 thinking. Recently, reasoning LLMs like OpenAI's o1/o3 and DeepSeek's R1 have demonstrated expert-level performance in fields such as mathematics and coding, closely mimicking the deliberate reasoning of System 2 and showcasing human-like cognitive abilities. This survey begins with a brief overview of the progress in foundational LLMs and the early development of System 2 technologies, exploring how their combination has paved the way for reasoning LLMs. Next, we discuss how to construct reasoning LLMs, analyzing their features, the core methods enabling advanced reasoning, and the evolution of various reasoning LLMs. Additionally, we provide an overview of reasoning benchmarks, offering an in-depth comparison of the performance of representative reasoning LLMs. Finally, we explore promising directions for advancing reasoning LLMs and maintain a real-time \\href{https://github.com/zzli2022/Awesome-Slow-Reason-System}{GitHub Repository} to track the latest developments. We hope this survey will serve as a valuable resource to inspire innovation and drive progress in this rapidly evolving field.",
      "authors": [
        "Zhong-Zhi Li",
        "Duzhen Zhang",
        "Ming-Liang Zhang",
        "Jiaxin Zhang",
        "Zengyan Liu",
        "Yuxuan Yao",
        "Haotian Xu",
        "Junhao Zheng",
        "Pei-Jie Wang",
        "Xiuyi Chen",
        "Yingying Zhang",
        "Fei Yin",
        "Jiahua Dong",
        "Zhiwei Li",
        "Bao-Long Bi",
        "Ling-Rui Mei",
        "Junfeng Fang",
        "Xiao Liang",
        "Zhijiang Guo",
        "Le Song",
        "Cheng-Lin Liu"
      ],
      "affiliations": [],
      "arxiv_id": "2502.17419",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2502.17419v6",
      "preprint_uri": "https://arxiv.org/abs/2502.17419",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI"
      ],
      "first_public_date": "2025-02-24",
      "publication_date": null,
      "updated_date": "2025-06-25",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/zzli2022/Awesome-Slow-Reason-System"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "zzli2022/Awesome-System2-Reasoning-LLM",
            "url": "https://github.com/zzli2022/Awesome-System2-Reasoning-LLM",
            "github_stars": 1357,
            "stars_7d_gain": null,
            "forks": 80,
            "language": "Python",
            "license": null,
            "pushed_at": "2025-06-08T15:02:47Z",
            "description": "Latest Advances on System-2 Reasoning",
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 1357,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2502.15652",
      "title": "Empowering LLMs with Logical Reasoning: A Comprehensive Survey",
      "abstract": "Large language models (LLMs) have achieved remarkable successes on various tasks. However, recent studies have found that there are still significant challenges to the logical reasoning abilities of LLMs, which can be categorized into the following two aspects: (1) Logical question answering: LLMs often fail to generate the correct answer within a complex logical problem which requires sophisticated deductive, inductive or abductive reasoning given a collection of premises. (2) Logical consistency: LLMs are prone to producing responses contradicting themselves across different questions. For example, a state-of-the-art question-answering LLM Macaw, answers Yes to both questions Is a magpie a bird? and Does a bird have wings? but answers No to Does a magpie have wings?. To facilitate this research direction, we comprehensively investigate the most cutting-edge methods and propose a detailed taxonomy. Specifically, to accurately answer complex logic questions, previous methods can be categorized based on reliance on external solvers, prompts, and fine-tuning. To avoid logical contradictions, we discuss concepts and solutions of various logical consistencies, including implication, negation, transitivity, factuality consistencies, and their composites. In addition, we review commonly used benchmark datasets and evaluation metrics, and discuss promising research directions, such as extending to modal logic to account for uncertainty and developing efficient algorithms that simultaneously satisfy multiple logical consistencies.",
      "authors": [
        "Fengxiang Cheng",
        "Haoxuan Li",
        "Fenrong Liu",
        "Robert van Rooij",
        "Kun Zhang",
        "Zhouchen Lin"
      ],
      "affiliations": [],
      "arxiv_id": "2502.15652",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2502.15652v4",
      "preprint_uri": "https://arxiv.org/abs/2502.15652",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2025-02-21",
      "publication_date": "2024-08-01",
      "updated_date": "2025-07-21",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLMs",
            "Large language models",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "Proceedings of the Thirty-ThirdInternational Joint Conference on Artificial Intelligence",
        "venue_series": null,
        "venue_year": 2024,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=uTa2tsKai0",
            "venue_status": "official_verified_accepted"
          },
          {
            "source": "crossref",
            "uri": "https://doi.org/10.24963/ijcai.2024/1155",
            "venue_status": "official_verified_published"
          },
          {
            "source": "semanticscholar",
            "uri": "https://www.semanticscholar.org/paper/74b0a04b2223b66bc54ac1e63e0f63192d8f5764",
            "venue_status": "s2_indexed_unverified"
          }
        ],
        "verified_at": "2026-12-03T17:38:50.861545+00:00"
      },
      "citation_count": 108,
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2502.13013",
      "title": "HOMIE: Humanoid Loco-Manipulation with Isomorphic Exoskeleton Cockpit",
      "abstract": "Generalizable humanoid loco-manipulation poses significant challenges, requiring coordinated whole-body control and precise, contact-rich object manipulation. To address this, this paper introduces HOMIE, a semi-autonomous teleoperation system that combines a reinforcement learning policy for body control mapped to a pedal, an isomorphic exoskeleton arm for arm control, and motion-sensing gloves for hand control, forming a unified cockpit to freely operate humanoids and establish a data flywheel. The policy incorporates novel designs, including an upper-body pose curriculum, a height-tracking reward, and symmetry utilization. These features enable the system to perform walking and squatting to specific heights while seamlessly adapting to arbitrary upper-body poses. The exoskeleton, by eliminating the reliance on inverse dynamics, delivers faster and more precise arm control. The gloves utilize Hall sensors instead of servos, allowing even compact devices to achieve 15 or more degrees of freedom and freely adapt to any model of dexterous hands. Compared to previous teleoperation systems, HOMIE stands out for its exceptional efficiency, completing tasks in half the time; its expanded working range, allowing users to freely reach high and low areas as well as interact with any objects; and its affordability, with a price of just $500. The system is fully open-source, demos and code can be found in our https://homietele.github.io/.",
      "authors": [
        "Qingwei Ben",
        "Feiyu Jia",
        "Jia Zeng",
        "Junting Dong",
        "Dahua Lin",
        "Jiangmiao Pang"
      ],
      "affiliations": [],
      "arxiv_id": "2502.13013",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2502.13013v2",
      "preprint_uri": "https://arxiv.org/abs/2502.13013",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.HC"
      ],
      "first_public_date": "2025-02-18",
      "publication_date": null,
      "updated_date": "2025-04-28",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "whole_body_control",
          "label_zh": "全身控制",
          "matched_terms": [
            "whole-body control"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid",
            "humanoids"
          ]
        },
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "dexterous hands"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/OpenRobotLab/OpenHomie"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://homietele.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "Sage-PhysicalAI/OpenHomie",
            "url": "https://github.com/Sage-PhysicalAI/OpenHomie",
            "github_stars": 631,
            "stars_7d_gain": 0,
            "forks": 50,
            "language": "C++",
            "license": "Other",
            "pushed_at": "2026-09-08T20:28:31Z",
            "description": "Open-sourced code for \"HOMIE: Humanoid Loco-Manipulation with Isomorphic Exoskeleton Cockpit\".",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 631,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2502.05038",
      "title": "FlightForge: Advancing UAV Research with Procedural Generation of High-Fidelity Simulation and Integrated Autonomy",
      "abstract": "Robotic simulators play a crucial role in the development and testing of autonomous systems, particularly in the realm of Uncrewed Aerial Vehicles (UAV). However, existing simulators often lack high-level autonomy, hindering their immediate applicability to complex tasks such as autonomous navigation in unknown environments. This limitation stems from the challenge of integrating realistic physics, photorealistic rendering, and diverse sensor modalities into a single simulation environment. At the same time, the existing photorealistic UAV simulators use mostly hand-crafted environments with limited environment sizes, which prevents the testing of long-range missions. This restricts the usage of existing simulators to only low-level tasks such as control and collision avoidance. To this end, we propose the novel FlightForge UAV open-source simulator. FlightForge offers advanced rendering capabilities, diverse control modalities, and, foremost, procedural generation of environments. Moreover, the simulator is already integrated with a fully autonomous UAV system capable of long-range flights in cluttered unknown environments. The key innovation lies in novel procedural environment generation and seamless integration of high-level autonomy into the simulation environment. Experimental results demonstrate superior sensor rendering capability compared to existing simulators, and also the ability of autonomous navigation in almost infinite environments.",
      "authors": [
        "David Čapek",
        "Jan Hrnčíř",
        "Tomáš Báča",
        "Jakub Jirkal",
        "Vojtěch Vonásek",
        "Robert Pěnička",
        "Martin Saska"
      ],
      "affiliations": [],
      "arxiv_id": "2502.05038",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2502.05038v1",
      "preprint_uri": "https://arxiv.org/abs/2502.05038",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CV"
      ],
      "first_public_date": "2025-02-07",
      "publication_date": "2025-05-19",
      "updated_date": "2025-02-07",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "UAV"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "2025 IEEE International Conference on Robotics and Automation (ICRA)",
        "venue_series": "ICRA",
        "venue_year": 2025,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "crossref",
            "uri": "https://doi.org/10.1109/icra55743.2025.11127704",
            "venue_status": "official_verified_published"
          }
        ],
        "verified_at": "2026-12-03T17:39:10.224016+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2501.09686",
      "title": "Towards Large Reasoning Models: A Survey of Reinforced Reasoning with Large Language Models",
      "abstract": "Language has long been conceived as an essential tool for human reasoning. The breakthrough of Large Language Models (LLMs) has sparked significant research interest in leveraging these models to tackle complex reasoning tasks. Researchers have moved beyond simple autoregressive token generation by introducing the concept of \"thought\" -- a sequence of tokens representing intermediate steps in the reasoning process. This innovative paradigm enables LLMs' to mimic complex human reasoning processes, such as tree search and reflective thinking. Recently, an emerging trend of learning to reason has applied reinforcement learning (RL) to train LLMs to master reasoning processes. This approach enables the automatic generation of high-quality reasoning trajectories through trial-and-error search algorithms, significantly expanding LLMs' reasoning capacity by providing substantially more training data. Furthermore, recent studies demonstrate that encouraging LLMs to \"think\" with more tokens during test-time inference can further significantly boost reasoning accuracy. Therefore, the train-time and test-time scaling combined to show a new research frontier -- a path toward Large Reasoning Model. The introduction of OpenAI's o1 series marks a significant milestone in this research direction. In this survey, we present a comprehensive review of recent progress in LLM reasoning. We begin by introducing the foundational background of LLMs and then explore the key technical components driving the development of large reasoning models, with a focus on automated data construction, learning-to-reason techniques, and test-time scaling. We also analyze popular open-source projects at building large reasoning models, and conclude with open challenges and future research directions.",
      "authors": [
        "Fengli Xu",
        "Qianyue Hao",
        "Zefang Zong",
        "Jingwei Wang",
        "Yunke Zhang",
        "Jingyi Wang",
        "Xiaochong Lan",
        "Jiahui Gong",
        "Tianjian Ouyang",
        "Fanjin Meng",
        "Chenyang Shao",
        "Yuwei Yan",
        "Qinglong Yang",
        "Yiwen Song",
        "Sijian Ren",
        "Xinyuan Hu",
        "Yu Li",
        "Jie Feng",
        "Chen Gao",
        "Yong Li"
      ],
      "affiliations": [],
      "arxiv_id": "2501.09686",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2501.09686v3",
      "preprint_uri": "https://arxiv.org/abs/2501.09686",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2025-01-16",
      "publication_date": null,
      "updated_date": "2025-01-23",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "test_time_scaling",
          "label_zh": "测试时扩展",
          "matched_terms": [
            "test-time scaling"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2412.20367",
      "title": "Enhancing Code LLMs with Reinforcement Learning in Code Generation: A Survey",
      "abstract": "With the rapid evolution of large language models (LLM), reinforcement learning (RL) has emerged as a pivotal technique for code generation and optimization in various domains. This paper presents a systematic survey of the application of RL in code optimization and generation, highlighting its role in enhancing compiler optimization, resource allocation, and the development of frameworks and tools. Subsequent sections first delve into the intricate processes of compiler optimization, where RL algorithms are leveraged to improve efficiency and resource utilization. The discussion then progresses to the function of RL in resource allocation, emphasizing register allocation and system optimization. We also explore the burgeoning role of frameworks and tools in code generation, examining how RL can be integrated to bolster their capabilities. This survey aims to serve as a comprehensive resource for researchers and practitioners interested in harnessing the power of RL to advance code generation and optimization techniques.",
      "authors": [
        "Junqiao Wang",
        "Zeng Zhang",
        "Yangfan He",
        "Zihao Zhang",
        "Xinyuan Song",
        "Yuyang Song",
        "Tianyu Shi",
        "Yuchen Li",
        "Hengyuan Xu",
        "Kunyu Wu",
        "Xin Yi",
        "Zhongwei Wan",
        "Xinhang Yuan",
        "Zijun Wang",
        "Kuan Lu",
        "Menghao Huo",
        "Tang Jingqun",
        "Guangwu Qian",
        "Keqin Li",
        "Qiuwu Chen",
        "Lewei He"
      ],
      "affiliations": [],
      "arxiv_id": "2412.20367",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2412.20367v5",
      "preprint_uri": "https://arxiv.org/abs/2412.20367",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.SE",
        "cs.CL"
      ],
      "first_public_date": "2024-12-29",
      "publication_date": null,
      "updated_date": "2025-08-07",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLMs",
            "large language models",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2412.10400",
      "title": "Reinforcement Learning Enhanced LLMs: A Survey",
      "abstract": "Reinforcement learning (RL) enhanced large language models (LLMs), particularly exemplified by DeepSeek-R1, have exhibited outstanding performance. Despite the effectiveness in improving LLM capabilities, its implementation remains highly complex, requiring complex algorithms, reward modeling strategies, and optimization techniques. This complexity poses challenges for researchers and practitioners in developing a systematic understanding of RL-enhanced LLMs. Moreover, the absence of a comprehensive survey summarizing existing research on RL-enhanced LLMs has limited progress in this domain, hindering further advancements. In this work, we are going to make a systematic review of the most up-to-date state of knowledge on RL-enhanced LLMs, attempting to consolidate and analyze the rapidly growing research in this field, helping researchers understand the current challenges and advancements. Specifically, we (1) detail the basics of RL; (2) introduce popular RL-enhanced LLMs; (3) review researches on two widely-used reward model-based RL techniques: Reinforcement Learning from Human Feedback (RLHF) and Reinforcement Learning from AI Feedback (RLAIF); and (4) explore Direct Preference Optimization (DPO), a set of methods that bypass the reward model to directly use human preference data for aligning LLM outputs with human expectations. We will also point out current challenges and deficiencies of existing methods and suggest some avenues for further improvements. Project page of this work can be found at https://github.com/ShuheWang1998/Reinforcement-Learning-Enhanced-LLMs-A-Survey.",
      "authors": [
        "Shuhe Wang",
        "Shengyu Zhang",
        "Jie Zhang",
        "Runyi Hu",
        "Xiaoya Li",
        "Tianwei Zhang",
        "Jiwei Li",
        "Fei Wu",
        "Guoyin Wang",
        "Eduard Hovy"
      ],
      "affiliations": [],
      "arxiv_id": "2412.10400",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2412.10400v3",
      "preprint_uri": "https://arxiv.org/abs/2412.10400",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2024-12-05",
      "publication_date": null,
      "updated_date": "2025-02-24",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "preference_opt",
          "label_zh": "偏好优化",
          "matched_terms": [
            "Reinforcement Learning from Human Feedback",
            "RLHF",
            "Direct Preference Optimization",
            "DPO"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLMs",
            "large language models",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/ShuheWang1998/Reinforcement-Learning-Enhanced-LLMs-A-Survey"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "ShuheWang1998/Reinforcement-Learning-Enhanced-LLMs-A-Survey",
            "url": "https://github.com/ShuheWang1998/Reinforcement-Learning-Enhanced-LLMs-A-Survey",
            "github_stars": 216,
            "stars_7d_gain": null,
            "forks": 63,
            "language": null,
            "license": null,
            "pushed_at": "2025-02-22T08:59:51Z",
            "description": null,
            "archived": false,
            "is_baseline": true
          }
        ],
        "max_github_stars": 216,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2411.04246",
      "title": "Learning Generalizable Policy for Obstacle-Aware Autonomous Drone Racing",
      "abstract": "Autonomous drone racing has gained attention for its potential to push the boundaries of drone navigation technologies. While much of the existing research focuses on racing in obstacle-free environments, few studies have addressed the complexities of obstacle-aware racing, and approaches presented in these studies often suffer from overfitting, with learned policies generalizing poorly to new environments. This work addresses the challenge of developing a generalizable obstacle-aware drone racing policy using deep reinforcement learning. We propose applying domain randomization on racing tracks and obstacle configurations before every rollout, combined with parallel experience collection in randomized environments to achieve the goal. The proposed randomization strategy is shown to be effective through simulated experiments where drones reach speeds of up to 70 km/h, racing in unseen cluttered environments. This study serves as a stepping stone toward learning robust policies for obstacle-aware drone racing and general-purpose drone navigation in cluttered environments. Code is available at https://github.com/ErcBunny/IsaacGymEnvs.",
      "authors": [
        "Yueqian Liu"
      ],
      "affiliations": [],
      "arxiv_id": "2411.04246",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2411.04246v1",
      "preprint_uri": "https://arxiv.org/abs/2411.04246",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI"
      ],
      "first_public_date": "2024-11-06",
      "publication_date": null,
      "updated_date": "2024-11-06",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Drone",
            "drones"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/ErcBunny/IsaacGymEnvs"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [
          {
            "repo": "ErcBunny/IsaacGymEnvs",
            "url": "https://github.com/ErcBunny/IsaacGymEnvs",
            "github_stars": 16,
            "stars_7d_gain": 0,
            "forks": 2,
            "language": "Python",
            "license": "Other",
            "pushed_at": "2025-02-23T10:41:19Z",
            "description": "[TUD Thesis] Isaac Gym Envs with Drone Racing Tasks",
            "archived": false,
            "is_baseline": false
          }
        ],
        "max_github_stars": 16,
        "max_stars_7d_gain": 0
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2409.18169",
      "title": "Harmful Fine-tuning Attacks and Defenses for Large Language Models: A Survey",
      "abstract": "Recent research demonstrates that the nascent fine-tuning-as-a-service business model exposes serious safety concerns: fine-tuning with a few harmful data uploaded from the users can compromise the safety alignment of the model. The attack, known as harmful fine-tuning attack, has generated broad research interests in both academia and industry. In this paper, we first systematically formulate the threat model and basic assumptions of harmful fine-tuning. Then, we provide a comprehensive review of harmful fine-tuning from three fundamental perspectives: attack setting, defense design, and evaluation methodology. First, we present the threat model of the problem and introduce the harmful fine-tuning attack and its variants. Next, we systematically survey representative attacks, defense methods, and mechanical analysis of adverse effects in the existing literature. Finally, we introduce the evaluation methodology and outline future research directions, which can serve as guidelines and crucial perspectives for the future development of the subject. We also maintain a curated list of relevant papers, which are made accessible at https://github.com/git-disl/awesome_LLM-harmful-fine-tuning-papers",
      "authors": [
        "Tiansheng Huang",
        "Sihao Hu",
        "Fatih Ilhan",
        "Selim Furkan Tekin",
        "Ling Liu"
      ],
      "affiliations": [],
      "arxiv_id": "2409.18169",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2409.18169v6",
      "preprint_uri": "https://arxiv.org/abs/2409.18169",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CR",
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2024-09-26",
      "publication_date": null,
      "updated_date": "2026-04-23",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/git-disl/awesome_LLM-harmful-fine-tuning-papers"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2407.11511",
      "title": "Multi-Step Reasoning with Large Language Models, a Survey",
      "abstract": "Large language models (LLMs) with billions of parameters exhibit in-context learning abilities, enabling few-shot learning on tasks that the model was not specifically trained for. Traditional models achieve breakthrough performance on language tasks, but do not perform well on basic reasoning benchmarks. However, a new in-context learning approach, Chain-of-thought, has demonstrated strong multi-step reasoning abilities on these benchmarks. The research on LLM reasoning abilities started with the question whether LLMs can solve grade school math word problems, and has expanded to other tasks in the past few years. This article reviews the field of multi-step reasoning with LLMs. We propose a taxonomy that identifies different ways to generate, evaluate, and control multi-step reasoning. We provide an in-depth coverage of core approaches and open problems, and we propose a research agenda for the near future. We find that multi-step reasoning approaches have progressed beyond math word problems, and can now successfully solve challenges in logic, combinatorial games, and robotics, sometimes by first generating code that is then executed by external tools. Many studies in multi-step methods use reinforcement learning for finetuning, external optimization loops, in-context reinforcement learning, and self-reflection.",
      "authors": [
        "Aske Plaat",
        "Annie Wong",
        "Suzan Verberne",
        "Joost Broekens",
        "Niki van Stein",
        "Thomas Back"
      ],
      "affiliations": [],
      "arxiv_id": "2407.11511",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2407.11511v3",
      "preprint_uri": "https://arxiv.org/abs/2407.11511",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.CL",
        "cs.LG"
      ],
      "first_public_date": "2024-07-16",
      "publication_date": null,
      "updated_date": "2025-11-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2406.10454",
      "title": "HumanPlus: Humanoid Shadowing and Imitation from Humans",
      "abstract": "One of the key arguments for building robots that have similar form factors to human beings is that we can leverage the massive human data for training. Yet, doing so has remained challenging in practice due to the complexities in humanoid perception and control, lingering physical gaps between humanoids and humans in morphologies and actuation, and lack of a data pipeline for humanoids to learn autonomous skills from egocentric vision. In this paper, we introduce a full-stack system for humanoids to learn motion and autonomous skills from human data. We first train a low-level policy in simulation via reinforcement learning using existing 40-hour human motion datasets. This policy transfers to the real world and allows humanoid robots to follow human body and hand motion in real time using only a RGB camera, i.e. shadowing. Through shadowing, human operators can teleoperate humanoids to collect whole-body data for learning different tasks in the real world. Using the data collected, we then perform supervised behavior cloning to train skill policies using egocentric vision, allowing humanoids to complete different tasks autonomously by imitating human skills. We demonstrate the system on our customized 33-DoF 180cm humanoid, autonomously completing tasks such as wearing a shoe to stand up and walk, unloading objects from warehouse racks, folding a sweatshirt, rearranging objects, typing, and greeting another robot with 60-100% success rates using up to 40 demonstrations. Project website: https://humanoid-ai.github.io/",
      "authors": [
        "Zipeng Fu",
        "Qingqing Zhao",
        "Qi Wu",
        "Gordon Wetzstein",
        "Chelsea Finn"
      ],
      "affiliations": [],
      "arxiv_id": "2406.10454",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2406.10454v1",
      "preprint_uri": "https://arxiv.org/abs/2406.10454",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.CV",
        "cs.LG",
        "eess.SY"
      ],
      "first_public_date": "2024-06-15",
      "publication_date": null,
      "updated_date": "2024-06-15",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid",
            "humanoids",
            "humanoid robots"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/MarkFzp/humanplus"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://humanoid-ai.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2406.08858",
      "title": "OmniH2O: Universal and Dexterous Human-to-Humanoid Whole-Body Teleoperation and Learning",
      "abstract": "We present OmniH2O (Omni Human-to-Humanoid), a learning-based system for whole-body humanoid teleoperation and autonomy. Using kinematic pose as a universal control interface, OmniH2O enables various ways for a human to control a full-sized humanoid with dexterous hands, including using real-time teleoperation through VR headset, verbal instruction, and RGB camera. OmniH2O also enables full autonomy by learning from teleoperated demonstrations or integrating with frontier models such as GPT-4. OmniH2O demonstrates versatility and dexterity in various real-world whole-body tasks through teleoperation or autonomy, such as playing multiple sports, moving and manipulating objects, and interacting with humans. We develop an RL-based sim-to-real pipeline, which involves large-scale retargeting and augmentation of human motion datasets, learning a real-world deployable policy with sparse sensor input by imitating a privileged teacher policy, and reward designs to enhance robustness and stability. We release the first humanoid whole-body control dataset, OmniH2O-6, containing six everyday tasks, and demonstrate humanoid whole-body skill learning from teleoperated datasets.",
      "authors": [
        "Tairan He",
        "Zhengyi Luo",
        "Xialin He",
        "Wenli Xiao",
        "Chong Zhang",
        "Weinan Zhang",
        "Kris Kitani",
        "Changliu Liu",
        "Guanya Shi"
      ],
      "affiliations": [],
      "arxiv_id": "2406.08858",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2406.08858v1",
      "preprint_uri": "https://arxiv.org/abs/2406.08858",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CV",
        "cs.LG",
        "eess.SY"
      ],
      "first_public_date": "2024-06-13",
      "publication_date": null,
      "updated_date": "2024-06-13",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "sim_to_real",
          "label_zh": "仿真到现实迁移",
          "matched_terms": [
            "sim-to-real"
          ]
        },
        {
          "id": "whole_body_control",
          "label_zh": "全身控制",
          "matched_terms": [
            "whole-body control"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid"
          ]
        },
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "dexterous hands"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/LeCAR-Lab/human2humanoid"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://omni.human2humanoid.com"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2404.05221",
      "title": "LLM Reasoners: New Evaluation, Library, and Analysis of Step-by-Step Reasoning with Large Language Models",
      "abstract": "Generating accurate step-by-step reasoning is essential for Large Language Models (LLMs) to address complex problems and enhance robustness and interpretability. Despite the flux of research on developing advanced reasoning approaches, systematically analyzing the diverse LLMs and reasoning strategies in generating reasoning chains remains a significant challenge. The difficulties stem from the lack of two key elements: (1) an automatic method for evaluating the generated reasoning chains on different tasks, and (2) a unified formalism and implementation of the diverse reasoning approaches for systematic comparison. This paper aims to close the gap: (1) We introduce AutoRace for fully automated reasoning chain evaluation. Existing metrics rely on expensive human annotations or pre-defined LLM prompts not adaptable to different tasks. In contrast, AutoRace automatically creates detailed evaluation criteria tailored for each task, and uses GPT-4 for accurate evaluation following the criteria. (2) We develop LLM Reasoners, a library for standardized modular implementation of existing and new reasoning algorithms, under a unified formulation of the search, reward, and world model components. With the new evaluation and library, (3) we conduct extensive study of different reasoning approaches (e.g., CoT, ToT, RAP). The analysis reveals interesting findings about different factors contributing to reasoning, including the reward-guidance, breadth-vs-depth in search, world model, and prompt formats, etc.",
      "authors": [
        "Shibo Hao",
        "Yi Gu",
        "Haotian Luo",
        "Tianyang Liu",
        "Xiyan Shao",
        "Xinyuan Wang",
        "Shuhua Xie",
        "Haodi Ma",
        "Adithya Samavedhi",
        "Qiyue Gao",
        "Zhen Wang",
        "Zhiting Hu"
      ],
      "affiliations": [],
      "arxiv_id": "2404.05221",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2404.05221v2",
      "preprint_uri": "https://arxiv.org/abs/2404.05221",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.AI"
      ],
      "first_public_date": "2024-04-08",
      "publication_date": null,
      "updated_date": "2024-08-11",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world model"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://www.llm-reasoners.net"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2404.00282",
      "title": "Survey on Large Language Model-Enhanced Reinforcement Learning: Concept, Taxonomy, and Methods",
      "abstract": "With extensive pre-trained knowledge and high-level general capabilities, large language models (LLMs) emerge as a promising avenue to augment reinforcement learning (RL) in aspects such as multi-task learning, sample efficiency, and high-level task planning. In this survey, we provide a comprehensive review of the existing literature in LLM-enhanced RL and summarize its characteristics compared to conventional RL methods, aiming to clarify the research scope and directions for future studies. Utilizing the classical agent-environment interaction paradigm, we propose a structured taxonomy to systematically categorize LLMs' functionalities in RL, including four roles: information processor, reward designer, decision-maker, and generator. For each role, we summarize the methodologies, analyze the specific RL challenges that are mitigated, and provide insights into future directions. Lastly, a comparative analysis of each role, potential applications, prospective opportunities, and challenges of the LLM-enhanced RL are discussed. By proposing this taxonomy, we aim to provide a framework for researchers to effectively leverage LLMs in the RL field, potentially accelerating RL applications in complex applications such as robotics, autonomous driving, and energy systems.",
      "authors": [
        "Yuji Cao",
        "Huan Zhao",
        "Yuheng Cheng",
        "Ting Shu",
        "Yue Chen",
        "Guolong Liu",
        "Gaoqi Liang",
        "Junhua Zhao",
        "Jinyue Yan",
        "Yun Li"
      ],
      "affiliations": [],
      "arxiv_id": "2404.00282",
      "doi": "10.1109/TNNLS.2024.3497992",
      "source_uri": "http://arxiv.org/abs/2404.00282v3",
      "preprint_uri": "https://arxiv.org/abs/2404.00282",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL",
        "cs.RO"
      ],
      "first_public_date": "2024-03-30",
      "publication_date": null,
      "updated_date": "2024-10-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Model",
            "large language models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2403.12037",
      "title": "MineDreamer: Learning to Follow Instructions via Chain-of-Imagination for Simulated-World Control",
      "abstract": "It is a long-lasting goal to design a generalist-embodied agent that can follow diverse instructions in human-like ways. However, existing approaches often fail to steadily follow instructions due to difficulties in understanding abstract and sequential natural language instructions. To this end, we introduce MineDreamer, an open-ended embodied agent built upon the challenging Minecraft simulator with an innovative paradigm that enhances instruction-following ability in low-level control signal generation. Specifically, MineDreamer is developed on top of recent advances in Multimodal Large Language Models (MLLMs) and diffusion models, and we employ a Chain-of-Imagination (CoI) mechanism to envision the step-by-step process of executing instructions and translating imaginations into more precise visual prompts tailored to the current state; subsequently, the agent generates keyboard-and-mouse actions to efficiently achieve these imaginations, steadily following the instructions at each step. Extensive experiments demonstrate that MineDreamer follows single and multi-step instructions steadily, significantly outperforming the best generalist agent baseline and nearly doubling its performance. Moreover, qualitative analysis of the agent's imaginative ability reveals its generalization and comprehension of the open world.",
      "authors": [
        "Enshen Zhou",
        "Yiran Qin",
        "Zhenfei Yin",
        "Yuzhou Huang",
        "Ruimao Zhang",
        "Lu Sheng",
        "Yu Qiao",
        "Jing Shao"
      ],
      "affiliations": [],
      "arxiv_id": "2403.12037",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2403.12037v2",
      "preprint_uri": "https://arxiv.org/abs/2403.12037",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2024-03-18",
      "publication_date": null,
      "updated_date": "2024-03-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Zhoues/MineDreamer"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://sites.google.com/view/minedreamer/main"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2403.04436",
      "title": "Learning Human-to-Humanoid Real-Time Whole-Body Teleoperation",
      "abstract": "We present Human to Humanoid (H2O), a reinforcement learning (RL) based framework that enables real-time whole-body teleoperation of a full-sized humanoid robot with only an RGB camera. To create a large-scale retargeted motion dataset of human movements for humanoid robots, we propose a scalable \"sim-to-data\" process to filter and pick feasible motions using a privileged motion imitator. Afterwards, we train a robust real-time humanoid motion imitator in simulation using these refined motions and transfer it to the real humanoid robot in a zero-shot manner. We successfully achieve teleoperation of dynamic whole-body motions in real-world scenarios, including walking, back jumping, kicking, turning, waving, pushing, boxing, etc. To the best of our knowledge, this is the first demonstration to achieve learning-based real-time whole-body humanoid teleoperation.",
      "authors": [
        "Tairan He",
        "Zhengyi Luo",
        "Wenli Xiao",
        "Chong Zhang",
        "Kris Kitani",
        "Changliu Liu",
        "Guanya Shi"
      ],
      "affiliations": [],
      "arxiv_id": "2403.04436",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2403.04436v1",
      "preprint_uri": "https://arxiv.org/abs/2403.04436",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.LG",
        "eess.SY"
      ],
      "first_public_date": "2024-03-07",
      "publication_date": null,
      "updated_date": "2024-03-07",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid",
            "humanoid robot",
            "humanoid robots"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/LeCAR-Lab/human2humanoid"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://human2humanoid.com"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2402.16796",
      "title": "Expressive Whole-Body Control for Humanoid Robots",
      "abstract": "Can we enable humanoid robots to generate rich, diverse, and expressive motions in the real world? We propose to learn a whole-body control policy on a human-sized robot to mimic human motions as realistic as possible. To train such a policy, we leverage the large-scale human motion capture data from the graphics community in a Reinforcement Learning framework. However, directly performing imitation learning with the motion capture dataset would not work on the real humanoid robot, given the large gap in degrees of freedom and physical capabilities. Our method Expressive Whole-Body Control (Exbody) tackles this problem by encouraging the upper humanoid body to imitate a reference motion, while relaxing the imitation constraint on its two legs and only requiring them to follow a given velocity robustly. With training in simulation and Sim2Real transfer, our policy can control a humanoid robot to walk in different styles, shake hands with humans, and even dance with a human in the real world. We conduct extensive studies and comparisons on diverse motions in both simulation and the real world to show the effectiveness of our approach.",
      "authors": [
        "Xuxin Cheng",
        "Yandong Ji",
        "Junming Chen",
        "Ruihan Yang",
        "Ge Yang",
        "Xiaolong Wang"
      ],
      "affiliations": [],
      "arxiv_id": "2402.16796",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2402.16796v2",
      "preprint_uri": "https://arxiv.org/abs/2402.16796",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.LG"
      ],
      "first_public_date": "2024-02-26",
      "publication_date": null,
      "updated_date": "2024-03-06",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "YanjieZe/awesome-humanoid-robot-learning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "whole_body_control",
          "label_zh": "全身控制",
          "matched_terms": [
            "Whole-Body Control"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid Robots",
            "humanoid robot",
            "humanoid"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/chengxuxin/expressive-humanoid"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://expressive-humanoid.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2404.08471",
      "title": "Revisiting Feature Prediction for Learning Visual Representations from Video",
      "abstract": "This paper explores feature prediction as a stand-alone objective for unsupervised learning from video and introduces V-JEPA, a collection of vision models trained solely using a feature prediction objective, without the use of pretrained image encoders, text, negative examples, reconstruction, or other sources of supervision. The models are trained on 2 million videos collected from public datasets and are evaluated on downstream image and video tasks. Our results show that learning by predicting video features leads to versatile visual representations that perform well on both motion and appearance-based tasks, without adaption of the model's parameters; e.g., using a frozen backbone. Our largest model, a ViT-H/16 trained only on videos, obtains 81.9% on Kinetics-400, 72.2% on Something-Something-v2, and 77.9% on ImageNet1K.",
      "authors": [
        "Adrien Bardes",
        "Quentin Garrido",
        "Jean Ponce",
        "Xinlei Chen",
        "Michael Rabbat",
        "Yann LeCun",
        "Mahmoud Assran",
        "Nicolas Ballas"
      ],
      "affiliations": [],
      "arxiv_id": "2404.08471",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2404.08471v1",
      "preprint_uri": "https://arxiv.org/abs/2404.08471",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2024-02-15",
      "publication_date": null,
      "updated_date": "2024-02-15",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "V-JEPA"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/facebookresearch/jepa"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2402.07069",
      "title": "Using Large Language Models to Automate and Expedite Reinforcement Learning with Reward Machine",
      "abstract": "We present LARL-RM (Large language model-generated Automaton for Reinforcement Learning with Reward Machine) algorithm in order to encode high-level knowledge into reinforcement learning using automaton to expedite the reinforcement learning. Our method uses Large Language Models (LLM) to obtain high-level domain-specific knowledge using prompt engineering instead of providing the reinforcement learning algorithm directly with the high-level knowledge which requires an expert to encode the automaton. We use chain-of-thought and few-shot methods for prompt engineering and demonstrate that our method works using these approaches. Additionally, LARL-RM allows for fully closed-loop reinforcement learning without the need for an expert to guide and supervise the learning since LARL-RM can use the LLM directly to generate the required high-level knowledge for the task at hand. We also show the theoretical guarantee of our algorithm to converge to an optimal policy. We demonstrate that LARL-RM speeds up the convergence by 30% by implementing our method in two case studies.",
      "authors": [
        "Shayan Meshkat Alsadat",
        "Jean-Raphael Gaglione",
        "Daniel Neider",
        "Ufuk Topcu",
        "Zhe Xu"
      ],
      "affiliations": [],
      "arxiv_id": "2402.07069",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2402.07069v1",
      "preprint_uri": "https://arxiv.org/abs/2402.07069",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2024-02-11",
      "publication_date": null,
      "updated_date": "2024-02-11",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "mbzuai-oryx/Awesome-LLM-Post-training"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "Large language model",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2311.05997",
      "title": "JARVIS-1: Open-World Multi-task Agents with Memory-Augmented Multimodal Language Models",
      "abstract": "Achieving human-like planning and control with multimodal observations in an open world is a key milestone for more functional generalist agents. Existing approaches can handle certain long-horizon tasks in an open world. However, they still struggle when the number of open-world tasks could potentially be infinite and lack the capability to progressively enhance task completion as game time progresses. We introduce JARVIS-1, an open-world agent that can perceive multimodal input (visual observations and human instructions), generate sophisticated plans, and perform embodied control, all within the popular yet challenging open-world Minecraft universe. Specifically, we develop JARVIS-1 on top of pre-trained multimodal language models, which map visual observations and textual instructions to plans. The plans will be ultimately dispatched to the goal-conditioned controllers. We outfit JARVIS-1 with a multimodal memory, which facilitates planning using both pre-trained knowledge and its actual game survival experiences. JARVIS-1 is the existing most general agent in Minecraft, capable of completing over 200 different tasks using control and observation space similar to humans. These tasks range from short-horizon tasks, e.g., \"chopping trees\" to long-horizon tasks, e.g., \"obtaining a diamond pickaxe\". JARVIS-1 performs exceptionally well in short-horizon tasks, achieving nearly perfect performance. In the classic long-term task of $\\texttt{ObtainDiamondPickaxe}$, JARVIS-1 surpasses the reliability of current state-of-the-art agents by 5 times and can successfully complete longer-horizon and more challenging tasks. The project page is available at https://craftjarvis.org/JARVIS-1",
      "authors": [
        "Zihao Wang",
        "Shaofei Cai",
        "Anji Liu",
        "Yonggang Jin",
        "Jinbing Hou",
        "Bowei Zhang",
        "Haowei Lin",
        "Zhaofeng He",
        "Zilong Zheng",
        "Yaodong Yang",
        "Xiaojian Ma",
        "Yitao Liang"
      ],
      "affiliations": [],
      "arxiv_id": "2311.05997",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2311.05997v3",
      "preprint_uri": "https://arxiv.org/abs/2311.05997",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI"
      ],
      "first_public_date": "2023-11-10",
      "publication_date": null,
      "updated_date": "2023-11-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/CraftJarvis/JARVIS-1"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://craftjarvis.org/JARVIS-1",
          "https://craftjarvis.github.io/JARVIS-1"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2310.00166",
      "title": "Motif: Intrinsic Motivation from Artificial Intelligence Feedback",
      "abstract": "Exploring rich environments and evaluating one's actions without prior knowledge is immensely challenging. In this paper, we propose Motif, a general method to interface such prior knowledge from a Large Language Model (LLM) with an agent. Motif is based on the idea of grounding LLMs for decision-making without requiring them to interact with the environment: it elicits preferences from an LLM over pairs of captions to construct an intrinsic reward, which is then used to train agents with reinforcement learning. We evaluate Motif's performance and behavior on the challenging, open-ended and procedurally-generated NetHack game. Surprisingly, by only learning to maximize its intrinsic reward, Motif achieves a higher game score than an algorithm directly trained to maximize the score itself. When combining Motif's intrinsic reward with the environment reward, our method significantly outperforms existing approaches and makes progress on tasks where no advancements have ever been made without demonstrations. Finally, we show that Motif mostly generates intuitive human-aligned behaviors which can be steered easily through prompt modifications, while scaling well with the LLM size and the amount of information given in the prompt.",
      "authors": [
        "Martin Klissarov",
        "Pierluca D'Oro",
        "Shagun Sodhani",
        "Roberta Raileanu",
        "Pierre-Luc Bacon",
        "Pascal Vincent",
        "Amy Zhang",
        "Mikael Henaff"
      ],
      "affiliations": [],
      "arxiv_id": "2310.00166",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2310.00166v1",
      "preprint_uri": "https://arxiv.org/abs/2310.00166",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2023-09-29",
      "publication_date": null,
      "updated_date": "2023-09-29",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Model",
            "LLM",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/facebookresearch/motif"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2308.10379",
      "title": "Algorithm of Thoughts: Enhancing Exploration of Ideas in Large Language Models",
      "abstract": "Current literature, aiming to surpass the \"Chain-of-Thought\" approach, often resorts to external modi operandi involving halting, modifying, and then resuming the generation process to boost Large Language Models' (LLMs) reasoning capacities. Due to their myopic perspective, they escalate the number of query requests, leading to increased costs, memory, and computational overheads. Addressing this, we propose the Algorithm of Thoughts -- a novel strategy that propels LLMs through algorithmic reasoning pathways. By employing algorithmic examples fully in-context, this overarching view of the whole process exploits the innate recurrence dynamics of LLMs, expanding their idea exploration with merely one or a few queries. Our technique outperforms earlier single-query methods and even more recent multi-query strategies that employ an extensive tree search algorithms while using significantly fewer tokens. Intriguingly, our results suggest that instructing an LLM using an algorithm can lead to performance surpassing that of the algorithm itself, hinting at LLM's inherent ability to weave its intuition into optimized searches. We probe into the underpinnings of our method's efficacy and its nuances in application. The code and related content can be found in: https://algorithm-of-thoughts.github.io.",
      "authors": [
        "Bilgehan Sel",
        "Ahmad Al-Tawaha",
        "Vanshaj Khattar",
        "Ruoxi Jia",
        "Ming Jin"
      ],
      "affiliations": [],
      "arxiv_id": "2308.10379",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2308.10379v3",
      "preprint_uri": "https://arxiv.org/abs/2308.10379",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.AI"
      ],
      "first_public_date": "2023-08-20",
      "publication_date": null,
      "updated_date": "2024-06-02",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://algorithm-of-thoughts.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "ICML 2024 Poster",
        "venue_series": "ICML",
        "venue_year": 2024,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=KJL2b6BthC",
            "venue_status": "official_verified_accepted"
          }
        ],
        "verified_at": "2026-12-03T17:39:29.316850+00:00"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2306.11816",
      "title": "Learning to Generate Better Than Your LLM",
      "abstract": "Reinforcement learning (RL) has emerged as a powerful paradigm for fine-tuning Large Language Models (LLMs) for text generation. In particular, recent LLMs such as ChatGPT and GPT-4 can engage in fluent conversations with users after finetuning with RL. Capitalizing on key properties of text generation, we seek to investigate RL algorithms beyond general purpose algorithms like Proximal Policy Optimization (PPO). In particular, we extend RL algorithms to allow them to interact with a dynamic black-box guide LLM and propose RL with guided feedback (RLGF), a suite of RL algorithms for LLM fine-tuning. We provide two ways for the guide LLM to interact with the LLM to be optimized for maximizing rewards. The guide LLM can generate text which serves as additional starting states for the RL optimization procedure. The guide LLM can also be used to complete the partial sentences generated by the LLM that is being optimized, treating the guide LLM as an expert to imitate and surpass eventually. We experiment on the IMDB positive sentiment, CommonGen, and TL;DR summarization tasks. We show that our RL algorithms achieve higher performance than supervised learning (SL) and the RL baseline PPO, demonstrating the benefit of interaction with the guide LLM. On both CommonGen and TL;DR, we not only outperform our SL baselines but also improve upon PPO across a variety of metrics beyond the one we optimized for. Our code can be found at https://github.com/Cornell-RL/tril.",
      "authors": [
        "Jonathan D. Chang",
        "Kiante Brantley",
        "Rajkumar Ramamurthy",
        "Dipendra Misra",
        "Wen Sun"
      ],
      "affiliations": [],
      "arxiv_id": "2306.11816",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2306.11816v2",
      "preprint_uri": "https://arxiv.org/abs/2306.11816",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2023-06-20",
      "publication_date": null,
      "updated_date": "2023-11-13",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Cornell-RL/tril"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2306.02572",
      "title": "Introduction to Latent Variable Energy-Based Models: A Path Towards Autonomous Machine Intelligence",
      "abstract": "Current automated systems have crucial limitations that need to be addressed before artificial intelligence can reach human-like levels and bring new technological revolutions. Among others, our societies still lack Level 5 self-driving cars, domestic robots, and virtual assistants that learn reliable world models, reason, and plan complex action sequences. In these notes, we summarize the main ideas behind the architecture of autonomous intelligence of the future proposed by Yann LeCun. In particular, we introduce energy-based and latent variable models and combine their advantages in the building block of LeCun's proposal, that is, in the hierarchical joint embedding predictive architecture (H-JEPA).",
      "authors": [
        "Anna Dawid",
        "Yann LeCun"
      ],
      "affiliations": [],
      "arxiv_id": "2306.02572",
      "doi": "10.1088/1742-5468/ad292b",
      "source_uri": "http://arxiv.org/abs/2306.02572v1",
      "preprint_uri": "https://arxiv.org/abs/2306.02572",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cond-mat.dis-nn",
        "stat.ML"
      ],
      "first_public_date": "2023-06-05",
      "publication_date": null,
      "updated_date": "2023-06-05",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "joint embedding predictive architecture",
            "JEPA"
          ]
        },
        {
          "id": "world_model",
          "label_zh": "世界模型",
          "matched_terms": [
            "world models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2305.18323",
      "title": "ReWOO: Decoupling Reasoning from Observations for Efficient Augmented Language Models",
      "abstract": "Augmented Language Models (ALMs) blend the reasoning capabilities of Large Language Models (LLMs) with tools that allow for knowledge retrieval and action execution. Existing ALM systems trigger LLM thought processes while pulling observations from these tools in an interleaved fashion. Specifically, an LLM reasons to call an external tool, gets halted to fetch the tool's response, and then decides the next action based on all preceding response tokens. Such a paradigm, though straightforward and easy to implement, often leads to huge computation complexity from redundant prompts and repeated execution. This study addresses such challenges for the first time, proposing a modular paradigm ReWOO (Reasoning WithOut Observation) that detaches the reasoning process from external observations, thus significantly reducing token consumption. Comprehensive evaluations across six public NLP benchmarks and a curated dataset reveal consistent performance enhancements with our proposed methodology. Notably, ReWOO achieves 5x token efficiency and 4% accuracy improvement on HotpotQA, a multi-step reasoning benchmark. Furthermore, ReWOO demonstrates robustness under tool-failure scenarios. Beyond prompt efficiency, decoupling parametric modules from non-parametric tool calls enables instruction fine-tuning to offload LLMs into smaller language models, thus substantially reducing model parameters. Our illustrative work offloads reasoning ability from 175B GPT3.5 into 7B LLaMA, demonstrating the significant potential for truly efficient and scalable ALM systems.",
      "authors": [
        "Binfeng Xu",
        "Zhiyuan Peng",
        "Bowen Lei",
        "Subhabrata Mukherjee",
        "Yuchen Liu",
        "Dongkuan Xu"
      ],
      "affiliations": [],
      "arxiv_id": "2305.18323",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2305.18323v1",
      "preprint_uri": "https://arxiv.org/abs/2305.18323",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.AI"
      ],
      "first_public_date": "2023-05-23",
      "publication_date": null,
      "updated_date": "2023-05-23",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2305.07766",
      "title": "NL2TL: Transforming Natural Languages to Temporal Logics using Large Language Models",
      "abstract": "Temporal Logic (TL) can be used to rigorously specify complex high-level specification for systems in many engineering applications. The translation between natural language (NL) and TL has been under-explored due to the lack of dataset and generalizable model across different application domains. In this paper, we propose an accurate and generalizable transformation framework of English instructions from NL to TL, exploring the use of Large Language Models (LLMs) at multiple stages. Our contributions are twofold. First, we develop a framework to create a dataset of NL-TL pairs combining LLMs and human annotation. We publish a dataset with 28K NL-TL pairs. Then, we finetune T5 models on the lifted versions (i.e., the specific Atomic Propositions (AP) are hidden) of the NL and TL. The enhanced generalizability originates from two aspects: 1) Usage of lifted NL-TL characterizes common logical structures, without constraints of specific domains. 2) Application of LLMs in dataset creation largely enhances corpus richness. We test the generalization of trained models on five varied domains. To achieve full NL-TL transformation, we either combine the lifted model with AP recognition task or do the further finetuning on each specific domain. During the further finetuning, our model achieves higher accuracy (>95%) using only <10% training data, compared with the baseline sequence to sequence (Seq2Seq) model.",
      "authors": [
        "Yongchao Chen",
        "Rujul Gandhi",
        "Yang Zhang",
        "Chuchu Fan"
      ],
      "affiliations": [],
      "arxiv_id": "2305.07766",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2305.07766v2",
      "preprint_uri": "https://arxiv.org/abs/2305.07766",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL"
      ],
      "first_public_date": "2023-05-12",
      "publication_date": null,
      "updated_date": "2024-03-22",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/yongchao98/NL2TL"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://yongchao98.github.io/MIT-realm-NL2TL"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "EMNLP 2023",
        "claim_source": "journal_ref_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2305.04091",
      "title": "Plan-and-Solve Prompting: Improving Zero-Shot Chain-of-Thought Reasoning by Large Language Models",
      "abstract": "Large language models (LLMs) have recently been shown to deliver impressive performance in various NLP tasks. To tackle multi-step reasoning tasks, few-shot chain-of-thought (CoT) prompting includes a few manually crafted step-by-step reasoning demonstrations which enable LLMs to explicitly generate reasoning steps and improve their reasoning task accuracy. To eliminate the manual effort, Zero-shot-CoT concatenates the target problem statement with \"Let's think step by step\" as an input prompt to LLMs. Despite the success of Zero-shot-CoT, it still suffers from three pitfalls: calculation errors, missing-step errors, and semantic misunderstanding errors. To address the missing-step errors, we propose Plan-and-Solve (PS) Prompting. It consists of two components: first, devising a plan to divide the entire task into smaller subtasks, and then carrying out the subtasks according to the plan. To address the calculation errors and improve the quality of generated reasoning steps, we extend PS prompting with more detailed instructions and derive PS+ prompting. We evaluate our proposed prompting strategy on ten datasets across three reasoning problems. The experimental results over GPT-3 show that our proposed zero-shot prompting consistently outperforms Zero-shot-CoT across all datasets by a large margin, is comparable to or exceeds Zero-shot-Program-of-Thought Prompting, and has comparable performance with 8-shot CoT prompting on the math reasoning problem. The code can be found at https://github.com/AGI-Edgerunners/Plan-and-Solve-Prompting.",
      "authors": [
        "Lei Wang",
        "Wanyu Xu",
        "Yihuai Lan",
        "Zhiqiang Hu",
        "Yunshi Lan",
        "Roy Ka-Wei Lee",
        "Ee-Peng Lim"
      ],
      "affiliations": [],
      "arxiv_id": "2305.04091",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2305.04091v3",
      "preprint_uri": "https://arxiv.org/abs/2305.04091",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL"
      ],
      "first_public_date": "2023-05-06",
      "publication_date": null,
      "updated_date": "2023-05-26",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/AGI-Edgerunners/Plan-and-Solve-Prompting"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "ACL 2023",
        "claim_source": "author_claimed_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2305.02705",
      "title": "Guidance & Control Networks for Time-Optimal Quadcopter Flight",
      "abstract": "Reaching fast and autonomous flight requires computationally efficient and robust algorithms. To this end, we train Guidance & Control Networks to approximate optimal control policies ranging from energy-optimal to time-optimal flight. We show that the policies become more difficult to learn the closer we get to the time-optimal 'bang-bang' control profile. We also assess the importance of knowing the maximum angular rotor velocity of the quadcopter and show that over- or underestimating this limit leads to less robust flight. We propose an algorithm to identify the current maximum angular rotor velocity onboard and a network that adapts its policy based on the identified limit. Finally, we extend previous work on Guidance & Control Networks by learning to take consecutive waypoints into account. We fly a 4x3m track in similar lap times as the differential-flatness-based minimum snap benchmark controller while benefiting from the flexibility that Guidance & Control Networks offer.",
      "authors": [
        "Sebastien Origer",
        "Christophe De Wagter",
        "Robin Ferede",
        "Guido C. H. E. de Croon",
        "Dario Izzo"
      ],
      "affiliations": [],
      "arxiv_id": "2305.02705",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2305.02705v1",
      "preprint_uri": "https://arxiv.org/abs/2305.02705",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2023-05-04",
      "publication_date": null,
      "updated_date": "2023-05-04",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2305.02412",
      "title": "Plan, Eliminate, and Track -- Language Models are Good Teachers for Embodied Agents",
      "abstract": "Pre-trained large language models (LLMs) capture procedural knowledge about the world. Recent work has leveraged LLM's ability to generate abstract plans to simplify challenging control tasks, either by action scoring, or action modeling (fine-tuning). However, the transformer architecture inherits several constraints that make it difficult for the LLM to directly serve as the agent: e.g. limited input lengths, fine-tuning inefficiency, bias from pre-training, and incompatibility with non-text environments. To maintain compatibility with a low-level trainable actor, we propose to instead use the knowledge in LLMs to simplify the control problem, rather than solving it. We propose the Plan, Eliminate, and Track (PET) framework. The Plan module translates a task description into a list of high-level sub-tasks. The Eliminate module masks out irrelevant objects and receptacles from the observation for the current sub-task. Finally, the Track module determines whether the agent has accomplished each sub-task. On the AlfWorld instruction following benchmark, the PET framework leads to a significant 15% improvement over SOTA for generalization to human goal specifications.",
      "authors": [
        "Yue Wu",
        "So Yeon Min",
        "Yonatan Bisk",
        "Ruslan Salakhutdinov",
        "Amos Azaria",
        "Yuanzhi Li",
        "Tom Mitchell",
        "Shrimai Prabhumoye"
      ],
      "affiliations": [],
      "arxiv_id": "2305.02412",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2305.02412v2",
      "preprint_uri": "https://arxiv.org/abs/2305.02412",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2023-05-03",
      "publication_date": null,
      "updated_date": "2023-05-07",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "large language models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2304.11477",
      "title": "LLM+P: Empowering Large Language Models with Optimal Planning Proficiency",
      "abstract": "Large language models (LLMs) have demonstrated remarkable zero-shot generalization abilities: state-of-the-art chatbots can provide plausible answers to many common questions that arise in daily life. However, so far, LLMs cannot reliably solve long-horizon planning problems. By contrast, classical planners, once a problem is given in a formatted way, can use efficient search algorithms to quickly identify correct, or even optimal, plans. In an effort to get the best of both worlds, this paper introduces LLM+P, the first framework that incorporates the strengths of classical planners into LLMs. LLM+P takes in a natural language description of a planning problem, then returns a correct (or optimal) plan for solving that problem in natural language. LLM+P does so by first converting the language description into a file written in the planning domain definition language (PDDL), then leveraging classical planners to quickly find a solution, and then translating the found solution back into natural language. Along with LLM+P, we define a diverse set of different benchmark problems taken from common planning scenarios. Via a comprehensive set of experiments on these benchmark problems, we find that LLM+P is able to provide optimal solutions for most problems, while LLMs fail to provide even feasible plans for most problems.\\footnote{The code and results are publicly available at https://github.com/Cranial-XIX/llm-pddl.git.",
      "authors": [
        "Bo Liu",
        "Yuqian Jiang",
        "Xiaohan Zhang",
        "Qiang Liu",
        "Shiqi Zhang",
        "Joydeep Biswas",
        "Peter Stone"
      ],
      "affiliations": [],
      "arxiv_id": "2304.11477",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2304.11477v3",
      "preprint_uri": "https://arxiv.org/abs/2304.11477",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.RO"
      ],
      "first_public_date": "2023-04-22",
      "publication_date": null,
      "updated_date": "2023-09-27",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/Cranial-XIX/llm-pddl"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2303.17580",
      "title": "HuggingGPT: Solving AI Tasks with ChatGPT and its Friends in Hugging Face",
      "abstract": "Solving complicated AI tasks with different domains and modalities is a key step toward artificial general intelligence. While there are numerous AI models available for various domains and modalities, they cannot handle complicated AI tasks autonomously. Considering large language models (LLMs) have exhibited exceptional abilities in language understanding, generation, interaction, and reasoning, we advocate that LLMs could act as a controller to manage existing AI models to solve complicated AI tasks, with language serving as a generic interface to empower this. Based on this philosophy, we present HuggingGPT, an LLM-powered agent that leverages LLMs (e.g., ChatGPT) to connect various AI models in machine learning communities (e.g., Hugging Face) to solve AI tasks. Specifically, we use ChatGPT to conduct task planning when receiving a user request, select models according to their function descriptions available in Hugging Face, execute each subtask with the selected AI model, and summarize the response according to the execution results. By leveraging the strong language capability of ChatGPT and abundant AI models in Hugging Face, HuggingGPT can tackle a wide range of sophisticated AI tasks spanning different modalities and domains and achieve impressive results in language, vision, speech, and other challenging tasks, which paves a new way towards the realization of artificial general intelligence.",
      "authors": [
        "Yongliang Shen",
        "Kaitao Song",
        "Xu Tan",
        "Dongsheng Li",
        "Weiming Lu",
        "Yueting Zhuang"
      ],
      "affiliations": [],
      "arxiv_id": "2303.17580",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2303.17580v4",
      "preprint_uri": "https://arxiv.org/abs/2303.17580",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.AI",
        "cs.CV",
        "cs.LG"
      ],
      "first_public_date": "2023-03-30",
      "publication_date": null,
      "updated_date": "2023-12-03",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "large language models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2302.06692",
      "title": "Guiding Pretraining in Reinforcement Learning with Large Language Models",
      "abstract": "Reinforcement learning algorithms typically struggle in the absence of a dense, well-shaped reward function. Intrinsically motivated exploration methods address this limitation by rewarding agents for visiting novel states or transitions, but these methods offer limited benefits in large environments where most discovered novelty is irrelevant for downstream tasks. We describe a method that uses background knowledge from text corpora to shape exploration. This method, called ELLM (Exploring with LLMs) rewards an agent for achieving goals suggested by a language model prompted with a description of the agent's current state. By leveraging large-scale language model pretraining, ELLM guides agents toward human-meaningful and plausibly useful behaviors without requiring a human in the loop. We evaluate ELLM in the Crafter game environment and the Housekeep robotic simulator, showing that ELLM-trained agents have better coverage of common-sense behaviors during pretraining and usually match or improve performance on a range of downstream tasks. Code available at https://github.com/yuqingd/ellm.",
      "authors": [
        "Yuqing Du",
        "Olivia Watkins",
        "Zihan Wang",
        "Cédric Colas",
        "Trevor Darrell",
        "Pieter Abbeel",
        "Abhishek Gupta",
        "Jacob Andreas"
      ],
      "affiliations": [],
      "arxiv_id": "2302.06692",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2302.06692v2",
      "preprint_uri": "https://arxiv.org/abs/2302.06692",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2023-02-13",
      "publication_date": null,
      "updated_date": "2023-09-15",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/yuqingd/ellm"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "ICML 2023",
        "claim_source": "author_claimed_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2302.01560",
      "title": "Describe, Explain, Plan and Select: Interactive Planning with Large Language Models Enables Open-World Multi-Task Agents",
      "abstract": "We investigate the challenge of task planning for multi-task embodied agents in open-world environments. Two main difficulties are identified: 1) executing plans in an open-world environment (e.g., Minecraft) necessitates accurate and multi-step reasoning due to the long-term nature of tasks, and 2) as vanilla planners do not consider how easy the current agent can achieve a given sub-task when ordering parallel sub-goals within a complicated plan, the resulting plan could be inefficient or even infeasible. To this end, we propose \"$\\underline{D}$escribe, $\\underline{E}$xplain, $\\underline{P}$lan and $\\underline{S}$elect\" ($\\textbf{DEPS}$), an interactive planning approach based on Large Language Models (LLMs). DEPS facilitates better error correction on initial LLM-generated $\\textit{plan}$ by integrating $\\textit{description}$ of the plan execution process and providing self-$\\textit{explanation}$ of feedback when encountering failures during the extended planning phases. Furthermore, it includes a goal $\\textit{selector}$, which is a trainable module that ranks parallel candidate sub-goals based on the estimated steps of completion, consequently refining the initial plan. Our experiments mark the milestone of the first zero-shot multi-task agent that can robustly accomplish 70+ Minecraft tasks and nearly double the overall performances. Further testing reveals our method's general effectiveness in popularly adopted non-open-ended domains as well (i.e., ALFWorld and tabletop manipulation). The ablation and exploratory studies detail how our design beats the counterparts and provide a promising update on the $\\texttt{ObtainDiamond}$ grand challenge with our approach. The code is released at https://github.com/CraftJarvis/MC-Planner.",
      "authors": [
        "Zihao Wang",
        "Shaofei Cai",
        "Guanzhou Chen",
        "Anji Liu",
        "Xiaojian Ma",
        "Yitao Liang"
      ],
      "affiliations": [],
      "arxiv_id": "2302.01560",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2302.01560v3",
      "preprint_uri": "https://arxiv.org/abs/2302.01560",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI"
      ],
      "first_public_date": "2023-02-03",
      "publication_date": null,
      "updated_date": "2024-07-08",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/CraftJarvis/MC-Planner"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "NeurIPS 2023",
        "claim_source": "author_claimed_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2301.08243",
      "title": "Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture",
      "abstract": "This paper demonstrates an approach for learning highly semantic image representations without relying on hand-crafted data-augmentations. We introduce the Image-based Joint-Embedding Predictive Architecture (I-JEPA), a non-generative approach for self-supervised learning from images. The idea behind I-JEPA is simple: from a single context block, predict the representations of various target blocks in the same image. A core design choice to guide I-JEPA towards producing semantic representations is the masking strategy; specifically, it is crucial to (a) sample target blocks with sufficiently large scale (semantic), and to (b) use a sufficiently informative (spatially distributed) context block. Empirically, when combined with Vision Transformers, we find I-JEPA to be highly scalable. For instance, we train a ViT-Huge/14 on ImageNet using 16 A100 GPUs in under 72 hours to achieve strong downstream performance across a wide range of tasks, from linear classification to object counting and depth prediction.",
      "authors": [
        "Mahmoud Assran",
        "Quentin Duval",
        "Ishan Misra",
        "Piotr Bojanowski",
        "Pascal Vincent",
        "Michael Rabbat",
        "Yann LeCun",
        "Nicolas Ballas"
      ],
      "affiliations": [],
      "arxiv_id": "2301.08243",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2301.08243v3",
      "preprint_uri": "https://arxiv.org/abs/2301.08243",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.AI",
        "cs.LG",
        "eess.IV"
      ],
      "first_public_date": "2023-01-19",
      "publication_date": null,
      "updated_date": "2023-04-13",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "Joint-Embedding Predictive Architecture",
            "I-JEPA"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/facebookresearch/ijepa"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "ICCV 2023",
        "claim_source": "author_claimed_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2301.01755",
      "title": "Autonomous Drone Racing: A Survey",
      "abstract": "Over the last decade, the use of autonomous drone systems for surveying, search and rescue, or last-mile delivery has increased exponentially. With the rise of these applications comes the need for highly robust, safety-critical algorithms which can operate drones in complex and uncertain environments. Additionally, flying fast enables drones to cover more ground which in turn increases productivity and further strengthens their use case. One proxy for developing algorithms used in high-speed navigation is the task of autonomous drone racing, where researchers program drones to fly through a sequence of gates and avoid obstacles as quickly as possible using onboard sensors and limited computational power. Speeds and accelerations exceed over 80 kph and 4 g respectively, raising significant challenges across perception, planning, control, and state estimation. To achieve maximum performance, systems require real-time algorithms that are robust to motion blur, high dynamic range, model uncertainties, aerodynamic disturbances, and often unpredictable opponents. This survey covers the progression of autonomous drone racing across model-based and learning-based approaches. We provide an overview of the field, its evolution over the years, and conclude with the biggest challenges and open questions to be faced in the future.",
      "authors": [
        "Drew Hanover",
        "Antonio Loquercio",
        "Leonard Bauersfeld",
        "Angel Romero",
        "Robert Penicka",
        "Yunlong Song",
        "Giovanni Cioffi",
        "Elia Kaufmann",
        "Davide Scaramuzza"
      ],
      "affiliations": [],
      "arxiv_id": "2301.01755",
      "doi": "10.1109/TRO.2024.3400838",
      "source_uri": "http://arxiv.org/abs/2301.01755v4",
      "preprint_uri": "https://arxiv.org/abs/2301.01755",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2023-01-04",
      "publication_date": null,
      "updated_date": "2024-07-08",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Drone",
            "drones"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "T-RO",
        "claim_source": "journal_ref_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2209.05451",
      "title": "Perceiver-Actor: A Multi-Task Transformer for Robotic Manipulation",
      "abstract": "Transformers have revolutionized vision and natural language processing with their ability to scale with large datasets. But in robotic manipulation, data is both limited and expensive. Can manipulation still benefit from Transformers with the right problem formulation? We investigate this question with PerAct, a language-conditioned behavior-cloning agent for multi-task 6-DoF manipulation. PerAct encodes language goals and RGB-D voxel observations with a Perceiver Transformer, and outputs discretized actions by ``detecting the next best voxel action''. Unlike frameworks that operate on 2D images, the voxelized 3D observation and action space provides a strong structural prior for efficiently learning 6-DoF actions. With this formulation, we train a single multi-task Transformer for 18 RLBench tasks (with 249 variations) and 7 real-world tasks (with 18 variations) from just a few demonstrations per task. Our results show that PerAct significantly outperforms unstructured image-to-action agents and 3D ConvNet baselines for a wide range of tabletop tasks.",
      "authors": [
        "Mohit Shridhar",
        "Lucas Manuelli",
        "Dieter Fox"
      ],
      "affiliations": [],
      "arxiv_id": "2209.05451",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2209.05451v2",
      "preprint_uri": "https://arxiv.org/abs/2209.05451",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.CL",
        "cs.CV",
        "cs.LG"
      ],
      "first_public_date": "2022-09-12",
      "publication_date": null,
      "updated_date": "2022-11-11",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "Robotic Manipulation"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/peract/peract"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://peract.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "CoRL 2022",
        "claim_source": "author_claimed_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2208.02918",
      "title": "LATTE: LAnguage Trajectory TransformEr",
      "abstract": "Natural language is one of the most intuitive ways to express human intent. However, translating instructions and commands towards robotic motion generation and deployment in the real world is far from being an easy task. The challenge of combining a robot's inherent low-level geometric and kinodynamic constraints with a human's high-level semantic instructions traditionally is solved using task-specific solutions with little generalizability between hardware platforms, often with the use of static sets of target actions and commands. This work instead proposes a flexible language-based framework that allows a user to modify generic robotic trajectories. Our method leverages pre-trained language models (BERT and CLIP) to encode the user's intent and target objects directly from a free-form text input and scene images, fuses geometrical features generated by a transformer encoder network, and finally outputs trajectories using a transformer decoder, without the need of priors related to the task or robot information. We significantly extend our own previous work presented in Bucker et al. by expanding the trajectory parametrization space to 3D and velocity as opposed to just XY movements. In addition, we now train the model to use actual images of the objects in the scene for context (as opposed to textual descriptions), and we evaluate the system in a diverse set of scenarios beyond manipulation, such as aerial and legged robots. Our simulated and real-life experiments demonstrate that our transformer model can successfully follow human intent, modifying the shape and speed of trajectories within multiple environments. Codebase available at: https://github.com/arthurfenderbucker/LaTTe-Language-Trajectory-TransformEr.git",
      "authors": [
        "Arthur Bucker",
        "Luis Figueredo",
        "Sami Haddadin",
        "Ashish Kapoor",
        "Shuang Ma",
        "Sai Vemprala",
        "Rogerio Bonatti"
      ],
      "affiliations": [],
      "arxiv_id": "2208.02918",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2208.02918v3",
      "preprint_uri": "https://arxiv.org/abs/2208.02918",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.AI",
        "cs.CL",
        "cs.CV",
        "cs.LG"
      ],
      "first_public_date": "2022-08-04",
      "publication_date": null,
      "updated_date": "2022-09-16",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/arthurfenderbucker/LaTTe-Language-Trajectory-TransformEr"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2206.10498",
      "title": "PlanBench: An Extensible Benchmark for Evaluating Large Language Models on Planning and Reasoning about Change",
      "abstract": "Generating plans of action, and reasoning about change have long been considered a core competence of intelligent agents. It is thus no surprise that evaluating the planning and reasoning capabilities of large language models (LLMs) has become a hot topic of research. Most claims about LLM planning capabilities are however based on common sense tasks-where it becomes hard to tell whether LLMs are planning or merely retrieving from their vast world knowledge. There is a strong need for systematic and extensible planning benchmarks with sufficient diversity to evaluate whether LLMs have innate planning capabilities. Motivated by this, we propose PlanBench, an extensible benchmark suite based on the kinds of domains used in the automated planning community, especially in the International Planning Competition, to test the capabilities of LLMs in planning or reasoning about actions and change. PlanBench provides sufficient diversity in both the task domains and the specific planning capabilities. Our studies also show that on many critical capabilities-including plan generation-LLM performance falls quite short, even with the SOTA models. PlanBench can thus function as a useful marker of progress of LLMs in planning and reasoning.",
      "authors": [
        "Karthik Valmeekam",
        "Matthew Marquez",
        "Alberto Olmo",
        "Sarath Sreedharan",
        "Subbarao Kambhampati"
      ],
      "affiliations": [],
      "arxiv_id": "2206.10498",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2206.10498v4",
      "preprint_uri": "https://arxiv.org/abs/2206.10498",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CL",
        "cs.AI"
      ],
      "first_public_date": "2022-06-21",
      "publication_date": null,
      "updated_date": "2023-11-26",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "NeurIPS 2023",
        "claim_source": "author_claimed_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2205.10625",
      "title": "Least-to-Most Prompting Enables Complex Reasoning in Large Language Models",
      "abstract": "Chain-of-thought prompting has demonstrated remarkable performance on various natural language reasoning tasks. However, it tends to perform poorly on tasks which requires solving problems harder than the exemplars shown in the prompts. To overcome this challenge of easy-to-hard generalization, we propose a novel prompting strategy, least-to-most prompting. The key idea in this strategy is to break down a complex problem into a series of simpler subproblems and then solve them in sequence. Solving each subproblem is facilitated by the answers to previously solved subproblems. Our experimental results on tasks related to symbolic manipulation, compositional generalization, and math reasoning reveal that least-to-most prompting is capable of generalizing to more difficult problems than those seen in the prompts. A notable finding is that when the GPT-3 code-davinci-002 model is used with least-to-most prompting, it can solve the compositional generalization benchmark SCAN in any split (including length split) with an accuracy of at least 99% using just 14 exemplars, compared to only 16% accuracy with chain-of-thought prompting. This is particularly noteworthy because neural-symbolic models in the literature that specialize in solving SCAN are trained on the entire training set containing over 15,000 examples. We have included prompts for all the tasks in the Appendix.",
      "authors": [
        "Denny Zhou",
        "Nathanael Schärli",
        "Le Hou",
        "Jason Wei",
        "Nathan Scales",
        "Xuezhi Wang",
        "Dale Schuurmans",
        "Claire Cui",
        "Olivier Bousquet",
        "Quoc Le",
        "Ed Chi"
      ],
      "affiliations": [],
      "arxiv_id": "2205.10625",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2205.10625v3",
      "preprint_uri": "https://arxiv.org/abs/2205.10625",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2022-05-21",
      "publication_date": null,
      "updated_date": "2023-04-16",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "weitianxin/Awesome-Agentic-Reasoning"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large Language Models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "ICLR 2023",
        "claim_source": "author_claimed_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2204.01691",
      "title": "Do As I Can, Not As I Say: Grounding Language in Robotic Affordances",
      "abstract": "Large language models can encode a wealth of semantic knowledge about the world. Such knowledge could be extremely useful to robots aiming to act upon high-level, temporally extended instructions expressed in natural language. However, a significant weakness of language models is that they lack real-world experience, which makes it difficult to leverage them for decision making within a given embodiment. For example, asking a language model to describe how to clean a spill might result in a reasonable narrative, but it may not be applicable to a particular agent, such as a robot, that needs to perform this task in a particular environment. We propose to provide real-world grounding by means of pretrained skills, which are used to constrain the model to propose natural language actions that are both feasible and contextually appropriate. The robot can act as the language model's \"hands and eyes,\" while the language model supplies high-level semantic knowledge about the task. We show how low-level skills can be combined with large language models so that the language model provides high-level knowledge about the procedures for performing complex and temporally-extended instructions, while value functions associated with these skills provide the grounding necessary to connect this knowledge to a particular physical environment. We evaluate our method on a number of real-world robotic tasks, where we show the need for real-world grounding and that this approach is capable of completing long-horizon, abstract, natural language instructions on a mobile manipulator. The project's website and the video can be found at https://say-can.github.io/.",
      "authors": [
        "Michael Ahn",
        "Anthony Brohan",
        "Noah Brown",
        "Yevgen Chebotar",
        "Omar Cortes",
        "Byron David",
        "Chelsea Finn",
        "Chuyuan Fu",
        "Keerthana Gopalakrishnan",
        "Karol Hausman",
        "Alex Herzog",
        "Daniel Ho",
        "Jasmine Hsu",
        "Julian Ibarz",
        "Brian Ichter",
        "Alex Irpan",
        "Eric Jang",
        "Rosario Jauregui Ruano",
        "Kyle Jeffrey",
        "Sally Jesmonth",
        "Nikhil J Joshi",
        "Ryan Julian",
        "Dmitry Kalashnikov",
        "Yuheng Kuang",
        "Kuang-Huei Lee",
        "Sergey Levine",
        "Yao Lu",
        "Linda Luu",
        "Carolina Parada",
        "Peter Pastor",
        "Jornell Quiambao",
        "Kanishka Rao",
        "Jarek Rettinghouse",
        "Diego Reyes",
        "Pierre Sermanet",
        "Nicolas Sievers",
        "Clayton Tan",
        "Alexander Toshev",
        "Vincent Vanhoucke",
        "Fei Xia",
        "Ted Xiao",
        "Peng Xu",
        "Sichun Xu",
        "Mengyuan Yan",
        "Andy Zeng"
      ],
      "affiliations": [],
      "arxiv_id": "2204.01691",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2204.01691v2",
      "preprint_uri": "https://arxiv.org/abs/2204.01691",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CL",
        "cs.LG"
      ],
      "first_public_date": "2022-04-04",
      "publication_date": null,
      "updated_date": "2022-08-16",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "manipulator"
          ]
        },
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "Large language models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/google-research/google-research"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://say-can.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2202.10796",
      "title": "A Benchmark Comparison of Learned Control Policies for Agile Quadrotor Flight",
      "abstract": "Quadrotors are highly nonlinear dynamical systems that require carefully tuned controllers to be pushed to their physical limits. Recently, learning-based control policies have been proposed for quadrotors, as they would potentially allow learning direct mappings from high-dimensional raw sensory observations to actions. Due to sample inefficiency, training such learned controllers on the real platform is impractical or even impossible. Training in simulation is attractive but requires to transfer policies between domains, which demands trained policies to be robust to such domain gap. In this work, we make two contributions: (i) we perform the first benchmark comparison of existing learned control policies for agile quadrotor flight and show that training a control policy that commands body-rates and thrust results in more robust sim-to-real transfer compared to a policy that directly specifies individual rotor thrusts, (ii) we demonstrate for the first time that such a control policy trained via deep reinforcement learning can control a quadrotor in real-world experiments at speeds over 45km/h.",
      "authors": [
        "Elia Kaufmann",
        "Leonard Bauersfeld",
        "Davide Scaramuzza"
      ],
      "affiliations": [],
      "arxiv_id": "2202.10796",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2202.10796v1",
      "preprint_uri": "https://arxiv.org/abs/2202.10796",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2022-02-22",
      "publication_date": null,
      "updated_date": "2022-02-22",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "sim_to_real",
          "label_zh": "仿真到现实迁移",
          "matched_terms": [
            "sim-to-real"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Quadrotor",
            "Quadrotors"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "ICRA",
        "claim_source": "journal_ref_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2201.07207",
      "title": "Language Models as Zero-Shot Planners: Extracting Actionable Knowledge for Embodied Agents",
      "abstract": "Can world knowledge learned by large language models (LLMs) be used to act in interactive environments? In this paper, we investigate the possibility of grounding high-level tasks, expressed in natural language (e.g. \"make breakfast\"), to a chosen set of actionable steps (e.g. \"open fridge\"). While prior work focused on learning from explicit step-by-step examples of how to act, we surprisingly find that if pre-trained LMs are large enough and prompted appropriately, they can effectively decompose high-level tasks into mid-level plans without any further training. However, the plans produced naively by LLMs often cannot map precisely to admissible actions. We propose a procedure that conditions on existing demonstrations and semantically translates the plans to admissible actions. Our evaluation in the recent VirtualHome environment shows that the resulting method substantially improves executability over the LLM baseline. The conducted human evaluation reveals a trade-off between executability and correctness but shows a promising sign towards extracting actionable knowledge from language models. Website at https://huangwl18.github.io/language-planner",
      "authors": [
        "Wenlong Huang",
        "Pieter Abbeel",
        "Deepak Pathak",
        "Igor Mordatch"
      ],
      "affiliations": [],
      "arxiv_id": "2201.07207",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2201.07207v2",
      "preprint_uri": "https://arxiv.org/abs/2201.07207",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL",
        "cs.CV",
        "cs.RO"
      ],
      "first_public_date": "2022-01-18",
      "publication_date": null,
      "updated_date": "2022-03-08",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "large language models",
            "LLMs",
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/huangwl18/language-planner"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://huangwl18.github.io/language-planner",
          "https://wenlong.page/language-planner"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2109.12098",
      "title": "CLIPort: What and Where Pathways for Robotic Manipulation",
      "abstract": "How can we imbue robots with the ability to manipulate objects precisely but also to reason about them in terms of abstract concepts? Recent works in manipulation have shown that end-to-end networks can learn dexterous skills that require precise spatial reasoning, but these methods often fail to generalize to new goals or quickly learn transferable concepts across tasks. In parallel, there has been great progress in learning generalizable semantic representations for vision and language by training on large-scale internet data, however these representations lack the spatial understanding necessary for fine-grained manipulation. To this end, we propose a framework that combines the best of both worlds: a two-stream architecture with semantic and spatial pathways for vision-based manipulation. Specifically, we present CLIPort, a language-conditioned imitation-learning agent that combines the broad semantic understanding (what) of CLIP [1] with the spatial precision (where) of Transporter [2]. Our end-to-end framework is capable of solving a variety of language-specified tabletop tasks from packing unseen objects to folding cloths, all without any explicit representations of object poses, instance segmentations, memory, symbolic states, or syntactic structures. Experiments in simulated and real-world settings show that our approach is data efficient in few-shot settings and generalizes effectively to seen and unseen semantic concepts. We even learn one multi-task policy for 10 simulated and 9 real-world tasks that is better or comparable to single-task policies.",
      "authors": [
        "Mohit Shridhar",
        "Lucas Manuelli",
        "Dieter Fox"
      ],
      "affiliations": [],
      "arxiv_id": "2109.12098",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2109.12098v1",
      "preprint_uri": "https://arxiv.org/abs/2109.12098",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CL",
        "cs.CV",
        "cs.LG"
      ],
      "first_public_date": "2021-09-24",
      "publication_date": null,
      "updated_date": "2021-09-24",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "robotics-survey/Awesome-Robotics-Foundation-Models"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "Robotic Manipulation"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/cliport/cliport"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://cliport.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "CoRL 2021",
        "claim_source": "author_claimed_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:2005.12813",
      "title": "AlphaPilot: Autonomous Drone Racing",
      "abstract": "This paper presents a novel system for autonomous, vision-based drone racing combining learned data abstraction, nonlinear filtering, and time-optimal trajectory planning. The system has successfully been deployed at the first autonomous drone racing world championship: the 2019 AlphaPilot Challenge. Contrary to traditional drone racing systems, which only detect the next gate, our approach makes use of any visible gate and takes advantage of multiple, simultaneous gate detections to compensate for drift in the state estimate and build a global map of the gates. The global map and drift-compensated state estimate allow the drone to navigate through the race course even when the gates are not immediately visible and further enable to plan a near time-optimal path through the race course in real time based on approximate drone dynamics. The proposed system has been demonstrated to successfully guide the drone through tight race courses reaching speeds up to 8m/s and ranked second at the 2019 AlphaPilot Challenge.",
      "authors": [
        "Philipp Foehn",
        "Dario Brescianini",
        "Elia Kaufmann",
        "Titus Cieslewski",
        "Mathias Gehrig",
        "Manasi Muglikar",
        "Davide Scaramuzza"
      ],
      "affiliations": [],
      "arxiv_id": "2005.12813",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2005.12813v2",
      "preprint_uri": "https://arxiv.org/abs/2005.12813",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.CV",
        "eess.SY"
      ],
      "first_public_date": "2020-05-26",
      "publication_date": null,
      "updated_date": "2021-08-20",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Drone"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:1905.09727",
      "title": "Deep Drone Racing: From Simulation to Reality with Domain Randomization",
      "abstract": "Dynamically changing environments, unreliable state estimation, and operation under severe resource constraints are fundamental challenges that limit the deployment of small autonomous drones. We address these challenges in the context of autonomous, vision-based drone racing in dynamic environments. A racing drone must traverse a track with possibly moving gates at high speed. We enable this functionality by combining the performance of a state-of-the-art planning and control system with the perceptual awareness of a convolutional neural network (CNN). The resulting modular system is both platform- and domain-independent: it is trained in simulation and deployed on a physical quadrotor without any fine-tuning. The abundance of simulated data, generated via domain randomization, makes our system robust to changes of illumination and gate appearance. To the best of our knowledge, our approach is the first to demonstrate zero-shot sim-to-real transfer on the task of agile drone flight. We extensively test the precision and robustness of our system, both in simulation and on a physical platform, and show significant improvements over the state of the art.",
      "authors": [
        "Antonio Loquercio",
        "Elia Kaufmann",
        "René Ranftl",
        "Alexey Dosovitskiy",
        "Vladlen Koltun",
        "Davide Scaramuzza"
      ],
      "affiliations": [],
      "arxiv_id": "1905.09727",
      "doi": "10.1109/TRO.2019.2942989",
      "source_uri": "http://arxiv.org/abs/1905.09727v2",
      "preprint_uri": "https://arxiv.org/abs/1905.09727",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2019-05-21",
      "publication_date": null,
      "updated_date": "2019-11-25",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "sim_to_real",
          "label_zh": "仿真到现实迁移",
          "matched_terms": [
            "Simulation to Reality",
            "sim-to-real"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Drone",
            "drones",
            "quadrotor"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "T-RO 2019",
        "claim_source": "journal_ref_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:1810.06224",
      "title": "Beauty and the Beast: Optimal Methods Meet Learning for Drone Racing",
      "abstract": "Autonomous micro aerial vehicles still struggle with fast and agile maneuvers, dynamic environments, imperfect sensing, and state estimation drift. Autonomous drone racing brings these challenges to the fore. Human pilots can fly a previously unseen track after a handful of practice runs. In contrast, state-of-the-art autonomous navigation algorithms require either a precise metric map of the environment or a large amount of training data collected in the track of interest. To bridge this gap, we propose an approach that can fly a new track in a previously unseen environment without a precise map or expensive data collection. Our approach represents the global track layout with coarse gate locations, which can be easily estimated from a single demonstration flight. At test time, a convolutional network predicts the poses of the closest gates along with their uncertainty. These predictions are incorporated by an extended Kalman filter to maintain optimal maximum-a-posteriori estimates of gate locations. This allows the framework to cope with misleading high-variance estimates that could stem from poor observability or lack of visible gates. Given the estimated gate poses, we use model predictive control to quickly and accurately navigate through the track. We conduct extensive experiments in the physical world, demonstrating agile and robust flight through complex and diverse previously-unseen race tracks. The presented approach was used to win the IROS 2018 Autonomous Drone Race Competition, outracing the second-placing team by a factor of two.",
      "authors": [
        "Elia Kaufmann",
        "Mathias Gehrig",
        "Philipp Foehn",
        "René Ranftl",
        "Alexey Dosovitskiy",
        "Vladlen Koltun",
        "Davide Scaramuzza"
      ],
      "affiliations": [],
      "arxiv_id": "1810.06224",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/1810.06224v4",
      "preprint_uri": "https://arxiv.org/abs/1810.06224",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2018-10-15",
      "publication_date": null,
      "updated_date": "2019-03-01",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "aimarket/awesome-autonomous-drone-racing"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Drone"
          ]
        }
      ],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "ICRA 2019",
        "claim_source": "journal_ref_note"
      },
      "hf_upvotes": null,
      "hf_url": null
    },
    {
      "work_id": "arxiv:1705.06950",
      "title": "The Kinetics Human Action Video Dataset",
      "abstract": "We describe the DeepMind Kinetics human action video dataset. The dataset contains 400 human action classes, with at least 400 video clips for each action. Each clip lasts around 10s and is taken from a different YouTube video. The actions are human focussed and cover a broad range of classes including human-object interactions such as playing instruments, as well as human-human interactions such as shaking hands. We describe the statistics of the dataset, how it was collected, and give some baseline performance figures for neural network architectures trained and tested for human action classification on this dataset. We also carry out a preliminary analysis of whether imbalance in the dataset leads to bias in the classifiers.",
      "authors": [
        "Will Kay",
        "Joao Carreira",
        "Karen Simonyan",
        "Brian Zhang",
        "Chloe Hillier",
        "Sudheendra Vijayanarasimhan",
        "Fabio Viola",
        "Tim Green",
        "Trevor Back",
        "Paul Natsev",
        "Mustafa Suleyman",
        "Andrew Zisserman"
      ],
      "affiliations": [],
      "arxiv_id": "1705.06950",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/1705.06950v1",
      "preprint_uri": "https://arxiv.org/abs/1705.06950",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2017-05-19",
      "publication_date": null,
      "updated_date": "2017-05-19",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "discovery_origin": "awesome_sync",
      "awesome_sources": [
        "AbdelStark/awesome-jepa"
      ],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "breakthrough",
        "label_zh": "开放发现通道",
        "matched_institutions": [],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/cvdfoundation/kinetics-dataset"
        ],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
        "repo_metrics": [],
        "max_github_stars": null,
        "max_stars_7d_gain": null
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      },
      "hf_upvotes": null,
      "hf_url": null
    }
  ],
  "date_unverified_papers": [
    {
      "work_id": "work_e195df0e6871d4c6ccc5",
      "title": "EvoCF: Multi-Agent Collaboration via Agentic Memory-Driven Evolutionary Counterfactual Planning",
      "abstract": "Planning collaboration strategies for multi-agent embodied systems remains a core challenge for LLM-based planners, which often fail to capture the physical and coordination constraints of realworld environments. To address this, we present EvoCF, an agentic memory-driven evolutionary counterfactual planning framework for discovering improved multi-agent collaboration strategies through counterfactual plan generation and evaluation. First, we propose a symbolic constraint inductor that induces reusable symbolic constraints from failures, forming an evolving rule library. Then, we propose an evolutionary counterfactual plan generator that systematically explores semantically consistent plan variants through rule-conditioned mutations, enabling robust collaboration strategies beyond short-sighted one-shot LLM plans. Finally, we design an agentic memory-grounded evaluator that ranks candidate plans using retrieval-augmented evidence, producing interpretable, constraint-aware selections. Across multi-agent embodied simulation benchmarks, EvoCF consistently discovers more robust and executable plans compared to baseline approaches. Our results demonstrate that grounding multi-agent planning in agentic memory and counterfactual reasoning significantly enhances both effectiveness and robustness.",
      "authors": [
        "Haotian Chi",
        "Zeyu Feng",
        "Xingrui Yu",
        "Linbo Luo",
        "Yew-Soon Ong",
        "Ivor Wai-Hung Tsang",
        "Hechang Chen",
        "Yi Chang",
        "Haiyan Yin"
      ],
      "affiliations": [
        "Jilin University",
        "Agency for Science, Technology and Research",
        "Institute of High Performance Computing",
        "A*STAR Research Entities",
        "Xidian University",
        "Nanyang Technological University",
        "Engineering Research Center of Knowledge-Driven Human-Machine Intel- ligence , Ministry of Education , Jilin University , China",
        "School of Artificial Intelligence , Jilin University , China",
        "CFAR and IHPC , Agency for Science, Technology and Re- search (A*STAR) , Singapore",
        "School of Cyber Engineering , Xidian University , China",
        "College of Computing and Data Science , Nanyang Technological University , Singapore"
      ],
      "arxiv_id": null,
      "doi": null,
      "source_uri": "https://openalex.org/W7238623221",
      "preprint_uri": null,
      "open_access_pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/chi26b/chi26b.pdf",
      "arxiv_categories": [],
      "first_public_date": null,
      "publication_date": "2026-09-29",
      "updated_date": null,
      "date_status": "publication_date_only",
      "date_verified_bucket": false,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "multi_agent_swarm",
          "label_zh": "多智能体 / 群体协作",
          "matched_terms": [
            "Multi-Agent"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "NTU Singapore"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 2,
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "ICML 2026 regular",
        "venue_series": "ICML",
        "venue_year": 2026,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "openreview",
            "uri": "https://openreview.net/forum?id=FsSirPJy9U",
            "venue_status": "official_verified_accepted"
          }
        ],
        "verified_at": "2026-12-02T08:49:49.501548+00:00"
      }
    },
    {
      "work_id": "work_1c2c2b6d0f81e9900349",
      "title": "Maintaining Control States for Initialization-Aware GRPO in Industrial LLM Workflows",
      "abstract": "Large language models (LLMs) are increasingly used as components in industrial software workflows, where they are expected to support reliable automation. However, newly introduced workflows often provide only limited data and sparse task-level feedback, making post-deployment adaptation difficult. GRPO-based post-training provides a practical adaptation way in this setting, but its effectiveness depends on the state from which adaptation begins. When the initial behavior of an LLM workflow is poorly aligned with the target workflow, early samples may provide weak reward signals, wasting adaptation budget and delaying workflow onboarding. We propose CoSTAR, an industrial post-deployment adaptation framework that maintains the starting state for downstream GRPO through a lightweight workflow-level control component. CoSTAR performs GRPO-style optimization on this control component while keeping the task model fixed, and alternates this maintenance with downstream GRPO, so that the control state can continue adapting across stages rather than remain a one-shot initialization. Experiments on a company-internal industrial workflow automation task show that CoSTAR substantially improves task-specific post-training, achieving 94.00% exact match and raising performance on complex cases to 80.56%. Overall, our results show that maintaining the starting state of downstream GRPO improves adaptation under limited workflow feedback and provides a more effective path for industrial LLM workflow maintenance.",
      "authors": [
        "Chen Liu",
        "Zhenzhao Yuan",
        "范奉媛",
        "Limei Che",
        "Qiao Qian",
        "Qingyuan Liang",
        "Zeyu Sun",
        "Lu Zhang"
      ],
      "affiliations": [
        "Peking University",
        "Tencent (China)",
        "Chinese Academy of Sciences",
        "Institute of Software",
        "Peking University, MOE Key Lab of HCST (PKU), School of Computer Science, Beijing, China",
        "Tencent, Beijing, China",
        "Institute of Software at Chinese Academy of Sciences, Beijing, China"
      ],
      "arxiv_id": null,
      "doi": "10.1145/3832783.3834459",
      "source_uri": "https://openalex.org/W7155634930",
      "preprint_uri": null,
      "open_access_pdf": "https://dl.acm.org/doi/pdf/10.1145/3832783.3834459?download=true",
      "arxiv_categories": [],
      "first_public_date": null,
      "publication_date": "2026-10-07",
      "updated_date": null,
      "date_status": "publication_date_only",
      "date_verified_bucket": false,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "GRPO"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLM",
            "Large language models",
            "LLMs"
          ]
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "Peking University",
          "Tencent"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "official_verified",
        "venue_tier_label_zh": "官方核验录用",
        "is_official_verified": true,
        "venue_name": "Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering",
        "venue_series": null,
        "venue_year": 2026,
        "venue_track": "main",
        "venue_sources": [
          {
            "source": "crossref",
            "uri": "https://doi.org/10.1145/3832783.3834459",
            "venue_status": "official_verified_published"
          },
          {
            "source": "semanticscholar",
            "uri": "https://www.semanticscholar.org/paper/3efd42049db7290c17ae4ad3125b30c5e6e1f0ac",
            "venue_status": "s2_indexed_unverified"
          }
        ],
        "verified_at": "2026-12-03T17:37:01.753588+00:00"
      }
    },
    {
      "work_id": "work_00510834c37479a0f9c9",
      "title": "A Tutorial on Reinforcement Learning for LLMs: RLHF and Beyond",
      "abstract": "Large language models require post-training , which takes a foundation model and trains it to follow instructions, behave safely, and perform well across downstream use cases. Reinforcement learning ( RL ) post-training has become one of the most common post-training approaches, most prominently, RL from human feedback , where the reward reflects human preference judgments. In this tutorial, we formulate RL post-training as a sequential decision problem (a Markov decision process), covering both single-turn settings, where the model produces one response to a prompt, and multi-turn settings, where it interacts with a user or environment over multiple rounds. We also distinguish reward signals by how directly they can be measured or inferred (verifiable, observable, or latent). We then discuss reward overoptimization, a phenomenon in which the policy exploits errors in a learned reward model, motivating a Kullback–Leibler–regularized objective that keeps the policy close to a reference model while still optimizing reward. From this objective, we give precise step-by-step derivations of four central policy optimization algorithms (DPO, REINFORCE, PPO, and GRPO), explicitly distinguishing exact derivations from practical approximations and heuristics. The tutorial also covers deployment paradigms, with a focus on batch-online deployment, in which a policy’s interaction data are periodically collected and used for offline retraining and subsequent redeployment. For multi-turn settings, we cover an extension of GRPO to full trajectories collected from a training environment and a batch-online method that performs approximate policy iteration from logged trajectories. Finally, we discuss open research directions in RL post-training that may benefit from a broad range of research perspectives.",
      "authors": [
        "Daniel R. Jiang"
      ],
      "affiliations": [
        "University of Pittsburgh",
        "Meta (United States)",
        "Meta Platforms & University of Pittsburgh, Pittsburgh, Pennsylvania 15217"
      ],
      "arxiv_id": null,
      "doi": "10.1287/educ.2026.0311",
      "source_uri": "https://openalex.org/W7225034394",
      "preprint_uri": null,
      "open_access_pdf": null,
      "arxiv_categories": [],
      "first_public_date": null,
      "publication_date": "2026-11-01",
      "updated_date": null,
      "date_status": "publication_date_only",
      "date_verified_bucket": false,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "discovery_origin": "radar_scan",
      "awesome_sources": [],
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "GRPO"
          ]
        },
        {
          "id": "preference_opt",
          "label_zh": "偏好优化",
          "matched_terms": [
            "RLHF",
            "DPO"
          ]
        }
      ],
      "carrier_tags": [
        {
          "id": "software_agent_llm",
          "label_zh": "软件智能体 / 大语言模型",
          "matched_terms": [
            "LLMs",
            "Large language models"
          ]
        }
      ],
      "institution_channel": {
        "channel": "expanded",
        "label_zh": "扩展机构通道",
        "matched_institutions": [
          "Meta"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "not_found",
        "status_label_zh": "暂未发现开源链接",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    }
  ],
  "stats": {
    "total_verified": 134,
    "date_unverified_count": 3,
    "cross_track_count": 2,
    "official_verified_count": 12,
    "has_code_count": 72,
    "recent_7d_count": 10,
    "recent_30d_count": 24,
    "recent_90d_count": 48,
    "by_track": {
      "world_models": 36,
      "multi_agent": 22,
      "post_training_rsi": 33,
      "robot_ai": 45
    },
    "by_method_tag": {
      "world_model": 29,
      "multi_agent_swarm": 18,
      "rlvr_grpo": 6,
      "sim_to_real": 7,
      "preference_opt": 2,
      "whole_body_control": 8,
      "vla": 6,
      "jepa": 20,
      "rsi_self_improve": 3,
      "diffusion_policy": 1,
      "test_time_scaling": 3
    },
    "by_carrier_tag": {
      "software_agent_llm": 49,
      "humanoid": 21,
      "manipulation": 9,
      "quadruped": 4,
      "aerial_uav": 11
    },
    "by_channel": {
      "breakthrough": 111,
      "primary": 21,
      "expanded": 2
    },
    "by_venue_tier": {
      "preprint": 102,
      "official_verified": 12,
      "under_review_or_withdrawn": 6,
      "unverified_claim": 14
    },
    "by_official_venue_series": {
      "CoRL": 3,
      "NeurIPS": 1,
      "RSS": 1,
      "ICML": 2,
      "ICRA": 1
    },
    "by_open_source_status": {
      "project_page_only": 13,
      "not_found": 49,
      "has_code": 72
    },
    "open_source_by_track": {
      "world_models": {
        "project_page_only": 5,
        "has_code": 27,
        "not_found": 4
      },
      "multi_agent": {
        "not_found": 17,
        "project_page_only": 1,
        "has_code": 4
      },
      "post_training_rsi": {
        "has_code": 12,
        "not_found": 18,
        "project_page_only": 3
      },
      "robot_ai": {
        "not_found": 10,
        "project_page_only": 4,
        "has_code": 31
      }
    },
    "timeline_by_date": [
      {
        "date": "2026-12-02",
        "total": 8,
        "official_verified": 1,
        "has_code": 3,
        "cross_track": 0
      },
      {
        "date": "2026-12-01",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-11-30",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-11-25",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-11-24",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-11-22",
        "total": 3,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-11-19",
        "total": 3,
        "official_verified": 0,
        "has_code": 3,
        "cross_track": 0
      },
      {
        "date": "2026-11-15",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-11-13",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-11-12",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-11-11",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-11-05",
        "total": 2,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-11-04",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-29",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-28",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-26",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-24",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-21",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-20",
        "total": 2,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-16",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-08",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-07",
        "total": 2,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-10-06",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-05",
        "total": 1,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-02",
        "total": 2,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-09-30",
        "total": 3,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-09-29",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-09-28",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-09-27",
        "total": 1,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-09-25",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-09-18",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-08-17",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-08-04",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-07-31",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-07-08",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-06-23",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-06-04",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-06-01",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-05-20",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-05-19",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-05-16",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-04-15",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-04-08",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-04-06",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 1
      },
      {
        "date": "2026-04-03",
        "total": 1,
        "official_verified": 1,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-04-02",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-03-15",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-03-13",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-03-04",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-02-27",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-02-19",
        "total": 1,
        "official_verified": 1,
        "has_code": 1,
        "cross_track": 1
      },
      {
        "date": "2026-02-10",
        "total": 1,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-02-03",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-01-29",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-01-28",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2026-01-26",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2025-12-12",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-12-03",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-11-11",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-10-30",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-10-28",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-09-30",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-07-29",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-06-23",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-06-22",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-06-11",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-04-19",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-03-12",
        "total": 1,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2025-03-08",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2025-02-28",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-02-24",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-02-21",
        "total": 1,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2025-02-18",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2025-02-07",
        "total": 1,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2025-01-16",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2024-12-29",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2024-12-05",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-11-06",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-09-26",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-07-16",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2024-06-15",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-06-13",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-04-08",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2024-03-30",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2024-03-18",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-03-07",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-02-26",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-02-15",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2024-02-11",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2023-11-10",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-09-29",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-08-20",
        "total": 1,
        "official_verified": 1,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2023-06-20",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-06-05",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2023-05-23",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2023-05-12",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-05-06",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-05-04",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2023-05-03",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2023-04-22",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-03-30",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2023-02-13",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-02-03",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-01-19",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2023-01-04",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2022-09-12",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2022-08-04",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2022-06-21",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2022-05-21",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2022-04-04",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2022-02-22",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2022-01-18",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2021-09-24",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      },
      {
        "date": "2020-05-26",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2019-05-21",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2018-10-15",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2017-05-19",
        "total": 1,
        "official_verified": 0,
        "has_code": 1,
        "cross_track": 0
      }
    ]
  },
  "awesome_repositories": [
    {
      "repo": "YanjieZe/awesome-humanoid-robot-learning",
      "url": "https://github.com/YanjieZe/awesome-humanoid-robot-learning",
      "track_id": "robot_ai",
      "label_zh": "人形机器人学习",
      "description_zh": "汇集人形机器人运动控制、操作和全身技能学习相关论文与项目。",
      "status": "ok",
      "parsed_count": 1289,
      "synced_count": 12,
      "error": null,
      "repo_metrics": {
        "repo": "YanjieZe/awesome-humanoid-robot-learning",
        "url": "https://github.com/YanjieZe/awesome-humanoid-robot-learning",
        "github_stars": 2923,
        "stars_7d_gain": 3,
        "forks": 170,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-12-03T13:03:11Z",
        "description": "A Paper List for Humanoid Robot Learning.",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 2923,
      "stars_7d_gain": 3
    },
    {
      "repo": "robotics-survey/Awesome-Robotics-Foundation-Models",
      "url": "https://github.com/robotics-survey/Awesome-Robotics-Foundation-Models",
      "track_id": "robot_ai",
      "label_zh": "机器人基础模型",
      "description_zh": "整理机器人基础模型及其在感知、规划和控制中的应用研究。",
      "status": "ok",
      "parsed_count": 109,
      "synced_count": 12,
      "error": null,
      "repo_metrics": {
        "repo": "robotics-survey/Awesome-Robotics-Foundation-Models",
        "url": "https://github.com/robotics-survey/Awesome-Robotics-Foundation-Models",
        "github_stars": 1426,
        "stars_7d_gain": 0,
        "forks": 122,
        "language": null,
        "license": "MIT",
        "pushed_at": "2024-10-07T19:03:58Z",
        "description": null,
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 1426,
      "stars_7d_gain": 0
    },
    {
      "repo": "apexrl/awesome-rl-for-legged-locomotion",
      "url": "https://github.com/apexrl/awesome-rl-for-legged-locomotion",
      "track_id": "robot_ai",
      "label_zh": "腿式机器人运动强化学习",
      "description_zh": "收录采用强化学习的腿式机器人运动控制与仿真到现实迁移论文。",
      "status": "ok",
      "parsed_count": 0,
      "synced_count": 0,
      "error": null,
      "repo_metrics": {
        "repo": "apexrl/awesome-rl-for-legged-locomotion",
        "url": "https://github.com/apexrl/awesome-rl-for-legged-locomotion",
        "github_stars": 225,
        "stars_7d_gain": 0,
        "forks": 16,
        "language": null,
        "license": "CC0-1.0",
        "pushed_at": "2025-03-28T11:47:26Z",
        "description": "A curated list of awesome material on legged robot locomotion using reinforcement learning (RL) and sim-to-real techniques.",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 225,
      "stars_7d_gain": 0
    },
    {
      "repo": "aimarket/awesome-autonomous-drone-racing",
      "url": "https://github.com/aimarket/awesome-autonomous-drone-racing",
      "track_id": "robot_ai",
      "label_zh": "自主无人机竞速",
      "description_zh": "整理自主无人机竞速中的视觉感知、轨迹规划与飞行控制研究。",
      "status": "ok",
      "parsed_count": 26,
      "synced_count": 12,
      "error": null,
      "repo_metrics": {
        "repo": "aimarket/awesome-autonomous-drone-racing",
        "url": "https://github.com/aimarket/awesome-autonomous-drone-racing",
        "github_stars": 122,
        "stars_7d_gain": 0,
        "forks": 13,
        "language": null,
        "license": "CC0-1.0",
        "pushed_at": "2026-06-19T16:00:01Z",
        "description": "Curated resources for autonomous drone racing: AI Grand Prix, A2RL, RL tutorials  Resources, tools, and starter code for autonomous drone racing competitions including the Anduril AI Grand Prix, AlphaPilot, A2RL, and NeurIPS Game of Drones. Covers simulation environments, reinforcement learning, computer vision, and trajectory planning.",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 122,
      "stars_7d_gain": 0
    },
    {
      "repo": "leofan90/Awesome-World-Models",
      "url": "https://github.com/leofan90/Awesome-World-Models",
      "track_id": "world_models",
      "label_zh": "世界模型论文目录",
      "description_zh": "汇集世界模型的环境建模、动态预测及规划应用论文。",
      "status": "ok",
      "parsed_count": 1336,
      "synced_count": 12,
      "error": null,
      "repo_metrics": {
        "repo": "leofan90/Awesome-World-Models",
        "url": "https://github.com/leofan90/Awesome-World-Models",
        "github_stars": 2071,
        "stars_7d_gain": 2,
        "forks": 89,
        "language": "Python",
        "license": "BSD-3-Clause",
        "pushed_at": "2026-11-25T02:12:24Z",
        "description": "A comprehensive list of papers for the definition of World Models and using World Models for General Video Generation, Embodied AI, and Autonomous Driving, including papers, codes, and related websites.",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 2071,
      "stars_7d_gain": 2
    },
    {
      "repo": "AbdelStark/awesome-jepa",
      "url": "https://github.com/AbdelStark/awesome-jepa",
      "track_id": "world_models",
      "label_zh": "JEPA 研究资源",
      "description_zh": "整理联合嵌入预测架构相关论文、实现与研究资源。",
      "status": "ok",
      "parsed_count": 70,
      "synced_count": 12,
      "error": null,
      "repo_metrics": {
        "repo": "AbdelStark/awesome-jepa",
        "url": "https://github.com/AbdelStark/awesome-jepa",
        "github_stars": 300,
        "stars_7d_gain": 1,
        "forks": 19,
        "language": "CSS",
        "license": null,
        "pushed_at": "2026-06-19T15:36:52Z",
        "description": "Curated resources for JEPA (Joint Embedding Predictive Architecture) world models and self-supervised learning",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 300,
      "stars_7d_gain": 1
    },
    {
      "repo": "mbzuai-oryx/Awesome-LLM-Post-training",
      "url": "https://github.com/mbzuai-oryx/Awesome-LLM-Post-training",
      "track_id": "post_training_rsi",
      "label_zh": "大语言模型后训练",
      "description_zh": "汇集大语言模型后训练、偏好优化、对齐与推理强化学习论文。",
      "status": "ok",
      "parsed_count": 136,
      "synced_count": 12,
      "error": null,
      "repo_metrics": {
        "repo": "mbzuai-oryx/Awesome-LLM-Post-training",
        "url": "https://github.com/mbzuai-oryx/Awesome-LLM-Post-training",
        "github_stars": 2594,
        "stars_7d_gain": 1,
        "forks": 179,
        "language": "Python",
        "license": null,
        "pushed_at": "2026-09-05T16:51:57Z",
        "description": "Awesome Reasoning LLM Tutorial/Survey/Guide",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 2594,
      "stars_7d_gain": 1
    },
    {
      "repo": "weitianxin/Awesome-Agentic-Reasoning",
      "url": "https://github.com/weitianxin/Awesome-Agentic-Reasoning",
      "track_id": "post_training_rsi",
      "label_zh": "智能体推理",
      "description_zh": "整理智能体推理、规划、反思及能力演进方向的研究。",
      "status": "ok",
      "parsed_count": 591,
      "synced_count": 12,
      "error": null,
      "repo_metrics": {
        "repo": "weitianxin/Awesome-Agentic-Reasoning",
        "url": "https://github.com/weitianxin/Awesome-Agentic-Reasoning",
        "github_stars": 1442,
        "stars_7d_gain": 2,
        "forks": 114,
        "language": null,
        "license": "MIT",
        "pushed_at": "2026-09-21T18:29:47Z",
        "description": "A curated list of papers and resources based on the survey \"Agentic Reasoning for Large Language Models\"",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 1442,
      "stars_7d_gain": 2
    },
    {
      "repo": "taichengguo/LLM_MultiAgents_Survey_Papers",
      "url": "https://github.com/taichengguo/LLM_MultiAgents_Survey_Papers",
      "track_id": "multi_agent",
      "label_zh": "大语言模型多智能体综述论文",
      "description_zh": "收录大语言模型多智能体系统的通信、协作、应用与评估研究。",
      "status": "ok",
      "parsed_count": 0,
      "synced_count": 0,
      "error": null,
      "repo_metrics": {
        "repo": "taichengguo/LLM_MultiAgents_Survey_Papers",
        "url": "https://github.com/taichengguo/LLM_MultiAgents_Survey_Papers",
        "github_stars": 1340,
        "stars_7d_gain": 1,
        "forks": 75,
        "language": null,
        "license": null,
        "pushed_at": "2026-11-21T19:57:51Z",
        "description": "Large Language Model based Multi-Agents: A Survey of Progress and Challenges (In IJCAI 2024)",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 1340,
      "stars_7d_gain": 1
    },
    {
      "repo": "VoltAgent/awesome-ai-agent-papers",
      "url": "https://github.com/VoltAgent/awesome-ai-agent-papers",
      "track_id": "multi_agent",
      "label_zh": "AI 智能体论文目录",
      "description_zh": "汇集智能体的工具使用、任务规划与多智能体协同论文。",
      "status": "ok",
      "parsed_count": 405,
      "synced_count": 12,
      "error": null,
      "repo_metrics": {
        "repo": "VoltAgent/awesome-ai-agent-papers",
        "url": "https://github.com/VoltAgent/awesome-ai-agent-papers",
        "github_stars": 1928,
        "stars_7d_gain": 1,
        "forks": 207,
        "language": null,
        "license": "MIT",
        "pushed_at": "2026-11-29T11:46:45Z",
        "description": "A curated collection of AI agent research papers released in 2026, covering agent engineering, memory, evaluation, workflows, and autonomous systems.",
        "archived": false,
        "is_baseline": false
      },
      "github_stars": 1928,
      "stars_7d_gain": 1
    }
  ],
  "signals": {
    "hf_trending": [
      {
        "work_id": "work_1858b0eedb5b358688d0",
        "title": "Synchro: Learning a Unified Video World Model with View-Time Autoregression",
        "first_public_date": "2026-12-02",
        "matched_tracks": [
          "world_models"
        ],
        "arxiv_id": "2612.04228",
        "hf_upvotes": 9,
        "hf_url": "https://huggingface.co/papers/2612.04228"
      }
    ],
    "rising_repos": [
      {
        "repo": "chenyizhi123/Zeta0",
        "url": "https://github.com/chenyizhi123/Zeta0",
        "github_stars": 126,
        "stars_7d_gain": 9,
        "forks": 11,
        "language": "Python",
        "license": "Apache-2.0",
        "pushed_at": "2026-12-01T05:49:34Z",
        "description": "ζ₀ (Zeta0): World Action Models with Joint Scene & Body Foresight — Unitree G1 + SONIC + BrainCo capture, Ψ₀ / GR00T N1.7 training, RTC deploy & 3D-printable wrist mounts",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2611.29277",
        "paper_title": "$ζ_0$: A Framework for World Action Models with Joint Scene and Body Foresight in Humanoid Control",
        "has_7d_delta": true
      },
      {
        "repo": "facebookresearch/vjepa2",
        "url": "https://github.com/facebookresearch/vjepa2",
        "github_stars": 4948,
        "stars_7d_gain": 9,
        "forks": 603,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-10-29T05:39:42Z",
        "description": "PyTorch code and models for VJEPA2 self-supervised learning from video.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2603.14482",
        "paper_title": "V-JEPA 2.1: Unlocking Dense Features in Video Self-Supervised Learning",
        "has_7d_delta": true
      },
      {
        "repo": "robfiras/loco-mujoco",
        "url": "https://github.com/robfiras/loco-mujoco",
        "github_stars": 1512,
        "stars_7d_gain": 6,
        "forks": 157,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-11-26T20:24:53Z",
        "description": "Imitation learning benchmark focusing on complex locomotion tasks using MuJoCo.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "work_845cb716a6b19c9b002f",
        "paper_title": "LocoMuJoCo: A Comprehensive Imitation Learning Benchmark for Whole-Body Control",
        "has_7d_delta": true
      },
      {
        "repo": "lucas-maes/le-wm",
        "url": "https://github.com/lucas-maes/le-wm",
        "github_stars": 4687,
        "stars_7d_gain": 5,
        "forks": 702,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-05-26T17:22:05Z",
        "description": "Official code base for LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2603.19312",
        "paper_title": "LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels",
        "has_7d_delta": true
      },
      {
        "repo": "Human-Agent-Society/CORAL",
        "url": "https://github.com/Human-Agent-Society/CORAL",
        "github_stars": 1165,
        "stars_7d_gain": 4,
        "forks": 148,
        "language": "Python",
        "license": "Apache-2.0",
        "pushed_at": "2026-10-19T05:19:16Z",
        "description": "Open-source autoresearch powered by autonomous coding agents. Run Claude Code, OpenCode, and Codex with grading, shared knowledge, and multi-agent evolution. Accepted at COLM 2026.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2604.01658",
        "paper_title": "CORAL: Towards Autonomous Multi-Agent Evolution for Open-Ended Discovery",
        "has_7d_delta": true
      },
      {
        "repo": "YanjieZe/awesome-humanoid-robot-learning",
        "url": "https://github.com/YanjieZe/awesome-humanoid-robot-learning",
        "github_stars": 2923,
        "stars_7d_gain": 3,
        "forks": 170,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-12-03T13:03:11Z",
        "description": "A Paper List for Humanoid Robot Learning.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": null,
        "paper_title": null,
        "has_7d_delta": true
      },
      {
        "repo": "galilai-group/stable-worldmodel",
        "url": "https://github.com/galilai-group/stable-worldmodel",
        "github_stars": 2330,
        "stars_7d_gain": 3,
        "forks": 296,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-10-02T16:15:55Z",
        "description": "A platform for reproducible world model research and evaluation",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2605.21800",
        "paper_title": "stable-worldmodel: A Platform for Reproducible World Modeling Research and Evaluation",
        "has_7d_delta": true
      },
      {
        "repo": "leofan90/Awesome-World-Models",
        "url": "https://github.com/leofan90/Awesome-World-Models",
        "github_stars": 2071,
        "stars_7d_gain": 2,
        "forks": 89,
        "language": "Python",
        "license": "BSD-3-Clause",
        "pushed_at": "2026-11-25T02:12:24Z",
        "description": "A comprehensive list of papers for the definition of World Models and using World Models for General Video Generation, Embodied AI, and Autonomous Driving, including papers, codes, and related websites.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": null,
        "paper_title": null,
        "has_7d_delta": true
      },
      {
        "repo": "mt-clemente/lajepa",
        "url": "https://github.com/mt-clemente/lajepa",
        "github_stars": 3,
        "stars_7d_gain": 2,
        "forks": 0,
        "language": null,
        "license": null,
        "pushed_at": "2026-12-02T15:06:07Z",
        "description": null,
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "work_11bad2baf296f7f2c153",
        "paper_title": "La-JEPA: Compact Robot Policies with Latent World Modeling",
        "has_7d_delta": true
      },
      {
        "repo": "weitianxin/Awesome-Agentic-Reasoning",
        "url": "https://github.com/weitianxin/Awesome-Agentic-Reasoning",
        "github_stars": 1442,
        "stars_7d_gain": 2,
        "forks": 114,
        "language": null,
        "license": "MIT",
        "pushed_at": "2026-09-21T18:29:47Z",
        "description": "A curated list of papers and resources based on the survey \"Agentic Reasoning for Large Language Models\"",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": null,
        "paper_title": null,
        "has_7d_delta": true
      },
      {
        "repo": "fuyichen0725/blinkmimic",
        "url": "https://github.com/fuyichen0725/blinkmimic",
        "github_stars": 348,
        "stars_7d_gain": 2,
        "forks": 28,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-11-03T01:58:28Z",
        "description": "Whole-body motion tracking for the Unitree G1 in about 3 minutes on one GPU.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2611.16422",
        "paper_title": "BlinkMimic: Training a Humanoid Motion Tracker in Minutes on a Single GPU",
        "has_7d_delta": true
      },
      {
        "repo": "VoltAgent/awesome-ai-agent-papers",
        "url": "https://github.com/VoltAgent/awesome-ai-agent-papers",
        "github_stars": 1928,
        "stars_7d_gain": 1,
        "forks": 207,
        "language": null,
        "license": "MIT",
        "pushed_at": "2026-11-29T11:46:45Z",
        "description": "A curated collection of AI agent research papers released in 2026, covering agent engineering, memory, evaluation, workflows, and autonomous systems.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": null,
        "paper_title": null,
        "has_7d_delta": true
      },
      {
        "repo": "taichengguo/LLM_MultiAgents_Survey_Papers",
        "url": "https://github.com/taichengguo/LLM_MultiAgents_Survey_Papers",
        "github_stars": 1340,
        "stars_7d_gain": 1,
        "forks": 75,
        "language": null,
        "license": null,
        "pushed_at": "2026-11-21T19:57:51Z",
        "description": "Large Language Model based Multi-Agents: A Survey of Progress and Challenges (In IJCAI 2024)",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": null,
        "paper_title": null,
        "has_7d_delta": true
      },
      {
        "repo": "zyjOrz/FineDex",
        "url": "https://github.com/zyjOrz/FineDex",
        "github_stars": 17,
        "stars_7d_gain": 1,
        "forks": 0,
        "language": null,
        "license": null,
        "pushed_at": "2026-11-25T00:17:19Z",
        "description": "FineDex: Bridging Fine-Grained Human–Object Interaction Generation to Dexterous Humanoid Manipulation",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2611.34884",
        "paper_title": "FineDex: Bridging Fine-Grained Human-Object Interaction Generation to Dexterous Humanoid Manipulation",
        "has_7d_delta": true
      },
      {
        "repo": "mbzuai-oryx/Awesome-LLM-Post-training",
        "url": "https://github.com/mbzuai-oryx/Awesome-LLM-Post-training",
        "github_stars": 2594,
        "stars_7d_gain": 1,
        "forks": 179,
        "language": "Python",
        "license": null,
        "pushed_at": "2026-09-05T16:51:57Z",
        "description": "Awesome Reasoning LLM Tutorial/Survey/Guide",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2502.21321",
        "paper_title": "LLM Post-Training: A Deep Dive into Reasoning Large Language Models",
        "has_7d_delta": true
      }
    ],
    "top_repos": [
      {
        "repo": "facebookresearch/vjepa2",
        "url": "https://github.com/facebookresearch/vjepa2",
        "github_stars": 4948,
        "stars_7d_gain": 9,
        "forks": 603,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-10-29T05:39:42Z",
        "description": "PyTorch code and models for VJEPA2 self-supervised learning from video.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2603.14482",
        "paper_title": "V-JEPA 2.1: Unlocking Dense Features in Video Self-Supervised Learning"
      },
      {
        "repo": "lucas-maes/le-wm",
        "url": "https://github.com/lucas-maes/le-wm",
        "github_stars": 4687,
        "stars_7d_gain": 5,
        "forks": 702,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-05-26T17:22:05Z",
        "description": "Official code base for LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2603.19312",
        "paper_title": "LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels"
      },
      {
        "repo": "Robbyant/lingbot-world",
        "url": "https://github.com/Robbyant/lingbot-world",
        "github_stars": 4598,
        "stars_7d_gain": null,
        "forks": 413,
        "language": "Python",
        "license": "Apache-2.0",
        "pushed_at": "2026-07-09T10:39:39Z",
        "description": "Advancing Open-source World Models",
        "archived": false,
        "is_baseline": true,
        "paper_work_id": "arxiv:2601.20540",
        "paper_title": "Advancing Open-source World Models"
      },
      {
        "repo": "SkyworkAI/Matrix-Game",
        "url": "https://github.com/SkyworkAI/Matrix-Game",
        "github_stars": 3023,
        "stars_7d_gain": null,
        "forks": 316,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-10-29T02:26:29Z",
        "description": "Matrix-Game 4.0: Streaming Neural Rendering for Playable Games",
        "archived": false,
        "is_baseline": true,
        "paper_work_id": "arxiv:2506.18701",
        "paper_title": "Matrix-Game: Interactive World Foundation Model"
      },
      {
        "repo": "Tencent-Hunyuan/HunyuanWorld-1.0",
        "url": "https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0",
        "github_stars": 3005,
        "stars_7d_gain": null,
        "forks": 279,
        "language": "Python",
        "license": "Other",
        "pushed_at": "2026-04-15T17:27:25Z",
        "description": "Generating Immersive, Explorable, and Interactive 3D Worlds from Words or Pixels with Hunyuan3D World Model",
        "archived": false,
        "is_baseline": true,
        "paper_work_id": "arxiv:2507.21809",
        "paper_title": "HunyuanWorld 1.0: Generating Immersive, Explorable, and Interactive 3D Worlds from Words or Pixels"
      },
      {
        "repo": "Tencent-Hunyuan/HY-World-2.0",
        "url": "https://github.com/Tencent-Hunyuan/HY-World-2.0",
        "github_stars": 2936,
        "stars_7d_gain": null,
        "forks": 256,
        "language": "Python",
        "license": "Other",
        "pushed_at": "2026-08-12T16:15:12Z",
        "description": "HY-World 2.0: A Multi-Modal World Model for Reconstructing, Generating, and Simulating 3D Worlds",
        "archived": false,
        "is_baseline": true,
        "paper_work_id": "arxiv:2604.14268",
        "paper_title": "HY-World 2.0: A Multi-Modal World Model for Reconstructing, Generating, and Simulating 3D Worlds"
      },
      {
        "repo": "YanjieZe/awesome-humanoid-robot-learning",
        "url": "https://github.com/YanjieZe/awesome-humanoid-robot-learning",
        "github_stars": 2923,
        "stars_7d_gain": 3,
        "forks": 170,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-12-03T13:03:11Z",
        "description": "A Paper List for Humanoid Robot Learning.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": null,
        "paper_title": null
      },
      {
        "repo": "mbzuai-oryx/Awesome-LLM-Post-training",
        "url": "https://github.com/mbzuai-oryx/Awesome-LLM-Post-training",
        "github_stars": 2594,
        "stars_7d_gain": 1,
        "forks": 179,
        "language": "Python",
        "license": null,
        "pushed_at": "2026-09-05T16:51:57Z",
        "description": "Awesome Reasoning LLM Tutorial/Survey/Guide",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2502.21321",
        "paper_title": "LLM Post-Training: A Deep Dive into Reasoning Large Language Models"
      },
      {
        "repo": "galilai-group/stable-worldmodel",
        "url": "https://github.com/galilai-group/stable-worldmodel",
        "github_stars": 2330,
        "stars_7d_gain": 3,
        "forks": 296,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-10-02T16:15:55Z",
        "description": "A platform for reproducible world model research and evaluation",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "arxiv:2605.21800",
        "paper_title": "stable-worldmodel: A Platform for Reproducible World Modeling Research and Evaluation"
      },
      {
        "repo": "PKU-YuanGroup/Helios",
        "url": "https://github.com/PKU-YuanGroup/Helios",
        "github_stars": 2290,
        "stars_7d_gain": null,
        "forks": 207,
        "language": "Python",
        "license": "Apache-2.0",
        "pushed_at": "2026-11-01T09:00:35Z",
        "description": "[TPAMI 2026🔥] Helios: Real Real-Time Long Video Generation Model",
        "archived": false,
        "is_baseline": true,
        "paper_work_id": "arxiv:2603.04379",
        "paper_title": "Helios: Real Real-Time Long Video Generation Model"
      },
      {
        "repo": "leofan90/Awesome-World-Models",
        "url": "https://github.com/leofan90/Awesome-World-Models",
        "github_stars": 2071,
        "stars_7d_gain": 2,
        "forks": 89,
        "language": "Python",
        "license": "BSD-3-Clause",
        "pushed_at": "2026-11-25T02:12:24Z",
        "description": "A comprehensive list of papers for the definition of World Models and using World Models for General Video Generation, Embodied AI, and Autonomous Driving, including papers, codes, and related websites.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": null,
        "paper_title": null
      },
      {
        "repo": "Robbyant/lingbot-va",
        "url": "https://github.com/Robbyant/lingbot-va",
        "github_stars": 2001,
        "stars_7d_gain": null,
        "forks": 195,
        "language": "Python",
        "license": "Apache-2.0",
        "pushed_at": "2026-07-09T16:02:38Z",
        "description": "[RSS 2026] Causal video-action world model for generalist robot control",
        "archived": false,
        "is_baseline": true,
        "paper_work_id": "arxiv:2601.21998",
        "paper_title": "Causal World Modeling for Robot Control"
      },
      {
        "repo": "VoltAgent/awesome-ai-agent-papers",
        "url": "https://github.com/VoltAgent/awesome-ai-agent-papers",
        "github_stars": 1928,
        "stars_7d_gain": 1,
        "forks": 207,
        "language": null,
        "license": "MIT",
        "pushed_at": "2026-11-29T11:46:45Z",
        "description": "A curated collection of AI agent research papers released in 2026, covering agent engineering, memory, evaluation, workflows, and autonomous systems.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": null,
        "paper_title": null
      },
      {
        "repo": "baaivision/Emu3.5",
        "url": "https://github.com/baaivision/Emu3.5",
        "github_stars": 1570,
        "stars_7d_gain": null,
        "forks": 68,
        "language": "Python",
        "license": "Apache-2.0",
        "pushed_at": "2025-12-30T15:36:41Z",
        "description": "Native Multimodal Models are World Learners",
        "archived": false,
        "is_baseline": true,
        "paper_work_id": "arxiv:2510.26583",
        "paper_title": "Emu3.5: Native Multimodal Models are World Learners"
      },
      {
        "repo": "robfiras/loco-mujoco",
        "url": "https://github.com/robfiras/loco-mujoco",
        "github_stars": 1512,
        "stars_7d_gain": 6,
        "forks": 157,
        "language": "Python",
        "license": "MIT",
        "pushed_at": "2026-11-26T20:24:53Z",
        "description": "Imitation learning benchmark focusing on complex locomotion tasks using MuJoCo.",
        "archived": false,
        "is_baseline": false,
        "paper_work_id": "work_845cb716a6b19c9b002f",
        "paper_title": "LocoMuJoCo: A Comprehensive Imitation Learning Benchmark for Whole-Body Control"
      }
    ]
  },
  "weekly_digests": [
    {
      "week_id": "2026-W49",
      "week_start": "2026-11-30",
      "week_end": "2026-12-06",
      "total": 10,
      "official_verified": 1,
      "has_code": 5,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 2,
        "post_training_rsi": 2,
        "robot_ai": 4,
        "world_models": 2
      },
      "summary_zh": "本周收录 10 篇论文，1 篇获官方录用核验，5 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_1858b0eedb5b358688d0",
        "work_e5e59ab78ad42018d743",
        "arxiv:2612.01696",
        "work_390157cd9e6c4120f262",
        "work_355f0f26e14602566202",
        "work_7380a34b383be3f2446e",
        "work_89b7978051afefaf5524",
        "work_bc8ad682ae55c4517b8f"
      ]
    },
    {
      "week_id": "2026-W48",
      "week_start": "2026-11-23",
      "week_end": "2026-11-29",
      "total": 2,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 2
      },
      "summary_zh": "本周收录 2 篇论文，0 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2611.34884",
        "arxiv:2611.32260"
      ]
    },
    {
      "week_id": "2026-W47",
      "week_start": "2026-11-16",
      "week_end": "2026-11-22",
      "total": 6,
      "official_verified": 0,
      "has_code": 4,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 4,
        "world_models": 2
      },
      "summary_zh": "本周收录 6 篇论文，0 篇获官方录用核验，4 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_845cb716a6b19c9b002f",
        "arxiv:2611.29277",
        "arxiv:2611.26420",
        "work_ab2afbc18944e030763e",
        "work_d7358c5c425ed05850d3",
        "work_9ef00a19dae3bfa94321"
      ]
    },
    {
      "week_id": "2026-W46",
      "week_start": "2026-11-09",
      "week_end": "2026-11-15",
      "total": 4,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 2,
        "robot_ai": 1,
        "world_models": 1
      },
      "summary_zh": "本周收录 4 篇论文，0 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2611.16422",
        "work_8fe51dc03a6f0ac43465",
        "work_b0bfe784ded32bf2abef",
        "work_5f3d258114fd823e4ab8"
      ]
    },
    {
      "week_id": "2026-W45",
      "week_start": "2026-11-02",
      "week_end": "2026-11-08",
      "total": 3,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1,
        "robot_ai": 1,
        "world_models": 1
      },
      "summary_zh": "本周收录 3 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_11bad2baf296f7f2c153",
        "work_2adb88bc02a3821cfeec",
        "work_09b26f0e2563b36492e8"
      ]
    },
    {
      "week_id": "2026-W44",
      "week_start": "2026-10-26",
      "week_end": "2026-11-01",
      "total": 3,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1,
        "post_training_rsi": 1,
        "robot_ai": 1
      },
      "summary_zh": "本周收录 3 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_6d63d4ef6a9f607829e8",
        "work_4f4d7a69dd74fa23025f",
        "work_05769a0b1de477eb4466"
      ]
    },
    {
      "week_id": "2026-W43",
      "week_start": "2026-10-19",
      "week_end": "2026-10-25",
      "total": 4,
      "official_verified": 1,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 2,
        "robot_ai": 1,
        "world_models": 1
      },
      "summary_zh": "本周收录 4 篇论文，1 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_f6c730eec61fb1f6a6e2",
        "work_52ce4b0e5e02fc1a4273",
        "work_7681a4af612908af4819",
        "work_e138ad5554c5cf62b3d5"
      ]
    },
    {
      "week_id": "2026-W42",
      "week_start": "2026-10-12",
      "week_end": "2026-10-18",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2610.23234"
      ]
    },
    {
      "week_id": "2026-W41",
      "week_start": "2026-10-05",
      "week_end": "2026-10-11",
      "total": 5,
      "official_verified": 1,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 2,
        "robot_ai": 1,
        "world_models": 2
      },
      "summary_zh": "本周收录 5 篇论文，1 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_6da8c155591594bdc5c0",
        "work_f07abeb17dbcec198cc3",
        "work_5c8ffa65317aa2466bfb",
        "work_f696e5621425e65086b6",
        "arxiv:2610.08927"
      ]
    },
    {
      "week_id": "2026-W40",
      "week_start": "2026-09-28",
      "week_end": "2026-10-04",
      "total": 7,
      "official_verified": 1,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 2,
        "post_training_rsi": 2,
        "world_models": 3
      },
      "summary_zh": "本周收录 7 篇论文，1 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_a803b4801f5cbf9e799c",
        "work_96c70c579df01b5d44d4",
        "work_da13fc1aef73c6604520",
        "work_6e25b4b6c3d554fdde9c",
        "work_f52ce9aff225685b5564",
        "work_987276949ba39305f097",
        "work_0687f612198147257396"
      ]
    },
    {
      "week_id": "2026-W39",
      "week_start": "2026-09-21",
      "week_end": "2026-09-27",
      "total": 2,
      "official_verified": 1,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1,
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 2 篇论文，1 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_2fb75aed8ec9483e0deb",
        "work_b31bf69a4376254c324c"
      ]
    },
    {
      "week_id": "2026-W38",
      "week_start": "2026-09-14",
      "week_end": "2026-09-20",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "work_459b248aea07033ce3f2"
      ]
    },
    {
      "week_id": "2026-W34",
      "week_start": "2026-08-17",
      "week_end": "2026-08-23",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2608.16876"
      ]
    },
    {
      "week_id": "2026-W32",
      "week_start": "2026-08-03",
      "week_end": "2026-08-09",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2608.11250"
      ]
    },
    {
      "week_id": "2026-W31",
      "week_start": "2026-07-27",
      "week_end": "2026-08-02",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2607.28993"
      ]
    },
    {
      "week_id": "2026-W28",
      "week_start": "2026-07-06",
      "week_end": "2026-07-12",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2608.16897"
      ]
    },
    {
      "week_id": "2026-W26",
      "week_start": "2026-06-22",
      "week_end": "2026-06-28",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2606.24177"
      ]
    },
    {
      "week_id": "2026-W23",
      "week_start": "2026-06-01",
      "week_end": "2026-06-07",
      "total": 2,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1,
        "world_models": 1
      },
      "summary_zh": "本周收录 2 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2606.01955",
        "arxiv:2606.05697"
      ]
    },
    {
      "week_id": "2026-W21",
      "week_start": "2026-05-18",
      "week_end": "2026-05-24",
      "total": 2,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1,
        "world_models": 1
      },
      "summary_zh": "本周收录 2 篇论文，0 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2605.21800",
        "arxiv:2605.20373"
      ]
    },
    {
      "week_id": "2026-W20",
      "week_start": "2026-05-11",
      "week_end": "2026-05-17",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2605.16757"
      ]
    },
    {
      "week_id": "2026-W16",
      "week_start": "2026-04-13",
      "week_end": "2026-04-19",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2604.14268"
      ]
    },
    {
      "week_id": "2026-W15",
      "week_start": "2026-04-06",
      "week_end": "2026-04-12",
      "total": 2,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 1,
      "by_track": {
        "multi_agent": 1,
        "post_training_rsi": 1,
        "world_models": 1
      },
      "summary_zh": "本周收录 2 篇论文，0 篇获官方录用核验，2 篇有代码，1 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2604.19792",
        "arxiv:2604.07430"
      ]
    },
    {
      "week_id": "2026-W14",
      "week_start": "2026-03-30",
      "week_end": "2026-04-05",
      "total": 2,
      "official_verified": 1,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1,
        "world_models": 1
      },
      "summary_zh": "本周收录 2 篇论文，1 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2604.01658",
        "arxiv:2604.03208"
      ]
    },
    {
      "week_id": "2026-W11",
      "week_start": "2026-03-09",
      "week_end": "2026-03-15",
      "total": 2,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "world_models": 2
      },
      "summary_zh": "本周收录 2 篇论文，0 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2603.14482",
        "arxiv:2603.19312"
      ]
    },
    {
      "week_id": "2026-W10",
      "week_start": "2026-03-02",
      "week_end": "2026-03-08",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2603.04379"
      ]
    },
    {
      "week_id": "2026-W09",
      "week_start": "2026-02-23",
      "week_end": "2026-03-01",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2602.24030"
      ]
    },
    {
      "week_id": "2026-W08",
      "week_start": "2026-02-16",
      "week_end": "2026-02-22",
      "total": 1,
      "official_verified": 1,
      "has_code": 1,
      "cross_track": 1,
      "by_track": {
        "multi_agent": 1,
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，1 篇获官方录用核验，1 篇有代码，1 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2602.17607"
      ]
    },
    {
      "week_id": "2026-W07",
      "week_start": "2026-02-09",
      "week_end": "2026-02-15",
      "total": 1,
      "official_verified": 1,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，1 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2602.10111"
      ]
    },
    {
      "week_id": "2026-W06",
      "week_start": "2026-02-02",
      "week_end": "2026-02-08",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2602.03604"
      ]
    },
    {
      "week_id": "2026-W05",
      "week_start": "2026-01-26",
      "week_end": "2026-02-01",
      "total": 3,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "multi_agent": 1,
        "world_models": 2
      },
      "summary_zh": "本周收录 3 篇论文，0 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2601.20540",
        "arxiv:2601.21998",
        "arxiv:2604.09549"
      ]
    },
    {
      "week_id": "2025-W50",
      "week_start": "2025-12-08",
      "week_end": "2025-12-14",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2512.11781"
      ]
    },
    {
      "week_id": "2025-W49",
      "week_start": "2025-12-01",
      "week_end": "2025-12-07",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2512.03667"
      ]
    },
    {
      "week_id": "2025-W46",
      "week_start": "2025-11-10",
      "week_end": "2025-11-16",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2511.08544"
      ]
    },
    {
      "week_id": "2025-W44",
      "week_start": "2025-10-27",
      "week_end": "2025-11-02",
      "total": 2,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "world_models": 2
      },
      "summary_zh": "本周收录 2 篇论文，0 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2510.26583",
        "arxiv:2511.00062"
      ]
    },
    {
      "week_id": "2025-W40",
      "week_start": "2025-09-29",
      "week_end": "2025-10-05",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2510.02387"
      ]
    },
    {
      "week_id": "2025-W31",
      "week_start": "2025-07-28",
      "week_end": "2025-08-03",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2507.21809"
      ]
    },
    {
      "week_id": "2025-W26",
      "week_start": "2025-06-23",
      "week_end": "2025-06-29",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2506.18701"
      ]
    },
    {
      "week_id": "2025-W25",
      "week_start": "2025-06-16",
      "week_end": "2025-06-22",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2506.18194"
      ]
    },
    {
      "week_id": "2025-W24",
      "week_start": "2025-06-09",
      "week_end": "2025-06-15",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2506.09985"
      ]
    },
    {
      "week_id": "2025-W16",
      "week_start": "2025-04-14",
      "week_end": "2025-04-20",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2504.14376"
      ]
    },
    {
      "week_id": "2025-W11",
      "week_start": "2025-03-10",
      "week_end": "2025-03-16",
      "total": 1,
      "official_verified": 1,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，1 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2503.09572"
      ]
    },
    {
      "week_id": "2025-W10",
      "week_start": "2025-03-03",
      "week_end": "2025-03-09",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2503.06072"
      ]
    },
    {
      "week_id": "2025-W09",
      "week_start": "2025-02-24",
      "week_end": "2025-03-02",
      "total": 2,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 2
      },
      "summary_zh": "本周收录 2 篇论文，0 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2502.21321",
        "arxiv:2502.17419"
      ]
    },
    {
      "week_id": "2025-W08",
      "week_start": "2025-02-17",
      "week_end": "2025-02-23",
      "total": 2,
      "official_verified": 1,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1,
        "robot_ai": 1
      },
      "summary_zh": "本周收录 2 篇论文，1 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2502.13013",
        "arxiv:2502.15652"
      ]
    },
    {
      "week_id": "2025-W06",
      "week_start": "2025-02-03",
      "week_end": "2025-02-09",
      "total": 1,
      "official_verified": 1,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，1 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2502.05038"
      ]
    },
    {
      "week_id": "2025-W03",
      "week_start": "2025-01-13",
      "week_end": "2025-01-19",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2501.09686"
      ]
    },
    {
      "week_id": "2024-W52",
      "week_start": "2024-12-23",
      "week_end": "2024-12-29",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2412.20367"
      ]
    },
    {
      "week_id": "2024-W49",
      "week_start": "2024-12-02",
      "week_end": "2024-12-08",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2412.10400"
      ]
    },
    {
      "week_id": "2024-W45",
      "week_start": "2024-11-04",
      "week_end": "2024-11-10",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2411.04246"
      ]
    },
    {
      "week_id": "2024-W39",
      "week_start": "2024-09-23",
      "week_end": "2024-09-29",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2409.18169"
      ]
    },
    {
      "week_id": "2024-W29",
      "week_start": "2024-07-15",
      "week_end": "2024-07-21",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2407.11511"
      ]
    },
    {
      "week_id": "2024-W24",
      "week_start": "2024-06-10",
      "week_end": "2024-06-16",
      "total": 2,
      "official_verified": 0,
      "has_code": 2,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 2
      },
      "summary_zh": "本周收录 2 篇论文，0 篇获官方录用核验，2 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2406.10454",
        "arxiv:2406.08858"
      ]
    },
    {
      "week_id": "2024-W15",
      "week_start": "2024-04-08",
      "week_end": "2024-04-14",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2404.05221"
      ]
    },
    {
      "week_id": "2024-W13",
      "week_start": "2024-03-25",
      "week_end": "2024-03-31",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2404.00282"
      ]
    },
    {
      "week_id": "2024-W12",
      "week_start": "2024-03-18",
      "week_end": "2024-03-24",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2403.12037"
      ]
    },
    {
      "week_id": "2024-W10",
      "week_start": "2024-03-04",
      "week_end": "2024-03-10",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2403.04436"
      ]
    },
    {
      "week_id": "2024-W09",
      "week_start": "2024-02-26",
      "week_end": "2024-03-03",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2402.16796"
      ]
    },
    {
      "week_id": "2024-W07",
      "week_start": "2024-02-12",
      "week_end": "2024-02-18",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2404.08471"
      ]
    },
    {
      "week_id": "2024-W06",
      "week_start": "2024-02-05",
      "week_end": "2024-02-11",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2402.07069"
      ]
    },
    {
      "week_id": "2023-W45",
      "week_start": "2023-11-06",
      "week_end": "2023-11-12",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2311.05997"
      ]
    },
    {
      "week_id": "2023-W39",
      "week_start": "2023-09-25",
      "week_end": "2023-10-01",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2310.00166"
      ]
    },
    {
      "week_id": "2023-W33",
      "week_start": "2023-08-14",
      "week_end": "2023-08-20",
      "total": 1,
      "official_verified": 1,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，1 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2308.10379"
      ]
    },
    {
      "week_id": "2023-W25",
      "week_start": "2023-06-19",
      "week_end": "2023-06-25",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2306.11816"
      ]
    },
    {
      "week_id": "2023-W23",
      "week_start": "2023-06-05",
      "week_end": "2023-06-11",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2306.02572"
      ]
    },
    {
      "week_id": "2023-W21",
      "week_start": "2023-05-22",
      "week_end": "2023-05-28",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2305.18323"
      ]
    },
    {
      "week_id": "2023-W19",
      "week_start": "2023-05-08",
      "week_end": "2023-05-14",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2305.07766"
      ]
    },
    {
      "week_id": "2023-W18",
      "week_start": "2023-05-01",
      "week_end": "2023-05-07",
      "total": 3,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 2,
        "robot_ai": 1
      },
      "summary_zh": "本周收录 3 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2305.04091",
        "arxiv:2305.02705",
        "arxiv:2305.02412"
      ]
    },
    {
      "week_id": "2023-W16",
      "week_start": "2023-04-17",
      "week_end": "2023-04-23",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2304.11477"
      ]
    },
    {
      "week_id": "2023-W13",
      "week_start": "2023-03-27",
      "week_end": "2023-04-02",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2303.17580"
      ]
    },
    {
      "week_id": "2023-W07",
      "week_start": "2023-02-13",
      "week_end": "2023-02-19",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2302.06692"
      ]
    },
    {
      "week_id": "2023-W05",
      "week_start": "2023-01-30",
      "week_end": "2023-02-05",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2302.01560"
      ]
    },
    {
      "week_id": "2023-W03",
      "week_start": "2023-01-16",
      "week_end": "2023-01-22",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2301.08243"
      ]
    },
    {
      "week_id": "2023-W01",
      "week_start": "2023-01-02",
      "week_end": "2023-01-08",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2301.01755"
      ]
    },
    {
      "week_id": "2022-W37",
      "week_start": "2022-09-12",
      "week_end": "2022-09-18",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2209.05451"
      ]
    },
    {
      "week_id": "2022-W31",
      "week_start": "2022-08-01",
      "week_end": "2022-08-07",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2208.02918"
      ]
    },
    {
      "week_id": "2022-W25",
      "week_start": "2022-06-20",
      "week_end": "2022-06-26",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2206.10498"
      ]
    },
    {
      "week_id": "2022-W20",
      "week_start": "2022-05-16",
      "week_end": "2022-05-22",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "post_training_rsi": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2205.10625"
      ]
    },
    {
      "week_id": "2022-W14",
      "week_start": "2022-04-04",
      "week_end": "2022-04-10",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2204.01691"
      ]
    },
    {
      "week_id": "2022-W08",
      "week_start": "2022-02-21",
      "week_end": "2022-02-27",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2202.10796"
      ]
    },
    {
      "week_id": "2022-W03",
      "week_start": "2022-01-17",
      "week_end": "2022-01-23",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2201.07207"
      ]
    },
    {
      "week_id": "2021-W38",
      "week_start": "2021-09-20",
      "week_end": "2021-09-26",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2109.12098"
      ]
    },
    {
      "week_id": "2020-W22",
      "week_start": "2020-05-25",
      "week_end": "2020-05-31",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:2005.12813"
      ]
    },
    {
      "week_id": "2019-W21",
      "week_start": "2019-05-20",
      "week_end": "2019-05-26",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:1905.09727"
      ]
    },
    {
      "week_id": "2018-W42",
      "week_start": "2018-10-15",
      "week_end": "2018-10-21",
      "total": 1,
      "official_verified": 0,
      "has_code": 0,
      "cross_track": 0,
      "by_track": {
        "robot_ai": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，0 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:1810.06224"
      ]
    },
    {
      "week_id": "2017-W20",
      "week_start": "2017-05-15",
      "week_end": "2017-05-21",
      "total": 1,
      "official_verified": 0,
      "has_code": 1,
      "cross_track": 0,
      "by_track": {
        "world_models": 1
      },
      "summary_zh": "本周收录 1 篇论文，0 篇获官方录用核验，1 篇有代码，0 篇跨赛道。",
      "highlight_work_ids": [
        "arxiv:1705.06950"
      ]
    }
  ],
  "github_fetch_status": {
    "limit": 60,
    "requests": 60,
    "cache_hits": 0,
    "errors": 1,
    "rate_limited": false
  }
};
