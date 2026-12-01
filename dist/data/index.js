window.__KONGHAI_RADAR_DATA__ = {
  "schema_version": "1.0",
  "brand": "空海Lab · 论文检索雷达",
  "generated_at": "2026-12-01T05:56:42.475509+00:00",
  "window": {
    "start": "2026-09-01",
    "end": "2026-12-01",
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
          "code": "source_unavailable",
          "message": "官方API连接超时或不可用",
          "details": {
            "host": "api.semanticscholar.org",
            "exception": "URLError"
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
        "count": 3
      },
      {
        "source": "openalex:expanded",
        "status": "ok",
        "count": 4
      },
      {
        "source": "semanticscholar",
        "status": "ok",
        "count": 7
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
    "cache_hits": 0,
    "live_checked": 10,
    "live_errors": 0,
    "skipped_by_budget": 33
  },
  "verified_papers": [
    {
      "work_id": "work_0a316e435f30e69b47ce",
      "title": "Myodyssey: A Muscle-Driven Motion Generalist Trained through a Differentiable Musculoskeletal World Model",
      "abstract": "Generalist motion-tracking policies trained on hundreds of hours of motion capture reproduce diverse human movements with humanoid robots and torque-driven characters. However, extending this capability to musculoskeletal models remains costly because of their more complex joint structures and muscle geometry, together with the need to control hundreds of redundant muscles. We present Myodyssey, a muscle-driven motion generalist for a 354-muscle full-body model, trained through a differentiable musculoskeletal world model. The world model computes muscle forces and joint torques analytically using a fitted surrogate of the muscle geometry and learns only the skeletal and contact dynamics from these torques, accelerating policy learning relative to an activation-input world model. The policy likewise observes its muscles through the joint torques, making its observation invariant to activation differences in the torque-null space that produce no net torque. Under the same effort penalty, this observation reduces excess muscle effort from 232 to 38%. Trained on 175 h of flat-ground motion, Myodyssey tracks 97.8% of the motions of 8 held-out subjects and all 108 test motions from KIT, an unseen dataset, under a 0.5 m tracking threshold. Further training on the full 182 h library with a local heightmap extends the policy to terrain, with 92 to 100% success on stairs, ramps, seats and box steps and 81% on KIT terrain, while retaining 98.2% flat-ground success. The flat-ground policy reaches about 90% validation success under the 0.5 m threshold after about 25 min, and both training stages run to early stopping in about 11 h on a single RTX PRO 6000 GPU. These results show that exploiting known muscle mechanics in both dynamics learning and policy observation enables efficient training of muscle-driven generalists with broad motion coverage and lower excess muscle effort.",
      "authors": [
        "Yifei Yuan",
        "Xianlian Zhou"
      ],
      "affiliations": [],
      "arxiv_id": "2611.40448",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.40448v1",
      "preprint_uri": "http://arxiv.org/abs/2611.40448v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO",
        "cs.LG"
      ],
      "first_public_date": "2026-11-30",
      "publication_date": null,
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
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://fitz-yuan.github.io/Myodyssey"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_1af5af97240cdcff9980",
      "title": "MATCHA: Bridging the Gap between Sample and Wall-Clock Efficiency in Model-Based Multi-Agent Reinforcement Learning",
      "abstract": "Model-based Multi-Agent Reinforcement Learning (MBMARL) has demonstrated superior sample efficiency compared to model-free baselines. However, its practical impact is often limited by high wall-clock training time. To bridge this gap, we introduce MATCHA, a system-algorithm co-design that makes search-based MBMARL efficient on modern accelerators. At system level, MATCHA implements an end-to-end, device-centric framework that keeps data collection, planning, and learning on the accelerator, massively reducing costly CPU-GPU communication. At the algorithmic level, we propose Path-Guided Frontier Search (PGFS), which selects nodes directly from the frontier of the tree using a global score based on cumulative path statistics. This reduces selection and expansion to a single vectorized tensor operation, avoiding depth-dependent sequential tree traversal on the GPU. Across SMAX, Overcooked, and MPE, MATCHA matches or exceeds the sample efficiency of strong MBMARL baselines while substantially reducing training time, achieving up to $\\mathbf{16.3\\times}$ end-to-end wall-clock speedup with minimal GPU resources.",
      "authors": [
        "Jianing Ye",
        "Yang Zhang",
        "Xiu Yuan",
        "Buzhao Liu",
        "David Park",
        "Qihan Liu",
        "Chongjie Zhang"
      ],
      "affiliations": [],
      "arxiv_id": "2611.40255",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.40255v1",
      "preprint_uri": "http://arxiv.org/abs/2611.40255v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.MA",
        "cs.AI",
        "cs.LG"
      ],
      "first_public_date": "2026-11-30",
      "publication_date": null,
      "updated_date": "2026-11-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "multi_agent"
      ],
      "matched_track_labels": [
        "多 Agent 协同"
      ],
      "cross_track_count": 1,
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
        "matched_institutions": [],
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
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_3cfcbbcaadeea5092806",
      "title": "Pushing the Error Frontier: Recursive Self-Improvement of Long-Horizon Agents via Frontier-Aligned Self-Distillation",
      "abstract": "LLM-based agents can now handle longer tasks, such as web shopping and browser navigation. They often do well in the early steps but get stuck later. Outcome-based training such as group relative policy optimization (GRPO) offers little feedback about where these bottlenecks lie or how to overcome them. Another recent approach, on-policy distillation (OPD), provides dense feedback, but dense feedback alone does not specify where teaching should begin or when a rule should stop supervising. We argue that teaching should focus on the current bottleneck and advance as the agent learns. We introduce the error frontier: the position separating a mastered prefix, which the agent executes reliably, from an unmastered suffix, where progress becomes less reliable and success less likely. Our insight is to turn hindsight at this position into supervision for overcoming the bottleneck. We propose FRONTIERSD to combine frontier localization with local self-distillation. Entropy recall and action-support comparison select the teaching position, where the agent extracts a hindsight rule and distills rule-guided predictions in the original decision context. Rule influence controls teaching strength and scope, alongside full-trajectory GRPO. After initialization with externally labeled examples, the same agent generates fresh trajectories and rules for successive updates, forming a recursive self-improvement loop. We evaluate Qwen3-1.7B and Qwen3-4B in four environments without guidance at test time. FrontierSD improves success on WebShop, ALFWorld seen, and MiniHack at both scales. The 4B gains over the strongest reported baselines are 4.3 and 10.8 percentage points on WebShop and ALFWorld seen, respectively; success on ALFWorld unseen reaches 91.8%. During training, teaching generally moves to later positions and guidance is triggered less often, consistent with an expanding mastered prefix.",
      "authors": [
        "Yuyang Hu",
        "Yashu Liu",
        "Tong Zhao",
        "Xuanyu Zhou",
        "Hongjin Qian",
        "Jiajie Jin",
        "Ling Huang",
        "Zhicheng Dou"
      ],
      "affiliations": [],
      "arxiv_id": "2611.40408",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.40408v1",
      "preprint_uri": "http://arxiv.org/abs/2611.40408v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.AI",
        "cs.CL"
      ],
      "first_public_date": "2026-11-30",
      "publication_date": null,
      "updated_date": "2026-11-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "group relative policy optimization",
            "GRPO"
          ]
        },
        {
          "id": "rsi_self_improve",
          "label_zh": "递归自我改进 / 自我演化",
          "matched_terms": [
            "Recursive Self-Improvement"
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_3ecb16fa29b6b2344c67",
      "title": "TRAIL: Expert-Aligned and Terrain-Robust Imitation Learning for Humanoid Robots",
      "abstract": "Imitation learning efficiently reproduces expert behavior. However, embodiment-mismatched demonstrations create a gap between human data and a half-body robot. Human full-body trajectories do not transfer to the robot directly. Many recent methods hard-learn from such mismatched data. They force-fit policies and accept brittle performance. This work takes a different route. This paper proposes an end-to-end framework that bridges embodiment mismatch in imitation learning. The projection stage aligns cross-embodiment kinematics and structure and generates pseudo-expert trajectories. The training stage performs adversarial imitation learning and policy optimization on these trajectories. The procedure integrates resampling to refine data quality. It also applies terrain-parameter randomization to improve robustness and generalization. The method is evaluated in MuJoCo under multi-terrain settings. Results show stable walking, consistent foot placement, and a low fall rate.",
      "authors": [
        "Lurui Wang",
        "Yilin Chen",
        "Pengjie Xu",
        "Zhaojun Deng"
      ],
      "affiliations": [],
      "arxiv_id": "2611.40277",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.40277v1",
      "preprint_uri": "http://arxiv.org/abs/2611.40277v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-11-30",
      "publication_date": null,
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
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
      "carrier_tags": [
        {
          "id": "humanoid",
          "label_zh": "人形机器人",
          "matched_terms": [
            "Humanoid Robots"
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_56b0bf3a2249029f808f",
      "title": "StateStream: Agentic World-State Reasoning and Control for Interactive Long Video Generation",
      "abstract": "Generating interactive long videos requires tracking an evolving world and reasoning about the consequences of user interactions, two essential capabilities for world modeling. Recent work emphasizes visual consistency over extended durations, yet state-aware interactivity also requires interpreting interactive prompts in context and retaining their effects through the subsequent generation process. To address this challenge, we present an agentic framework for world-state reasoning and planning on a frozen video generator without task-specific training. The framework links prompt interpretation and visual evidence through a shared world-state representation. Specifically, World-State Planning uses a persistent state program to resolve memory-dependent prompts and construct execution plans with action dependencies. State-Guided Memory Control coordinates persistent text conditioning with state-guided access to and local revision of entity-indexed visual references. Feedback-Guided Execution checks generated frames to govern step progression and memory updates, distinguishing requested changes from accepted visual evidence. We also introduce an evaluation protocol using timed interactive prompts and visual outcome checks to assess execution and long-horizon state retention, with causal and conditional tasks alongside paired interaction evaluation. Experiments show improved interaction success and long-horizon state retention, with gains on causal and conditional tasks and comparable visual quality, marking a step toward state-aware world modeling.",
      "authors": [
        "Junwei Zhou",
        "Yuyao Zhang",
        "Yu-Wing Tai"
      ],
      "affiliations": [],
      "arxiv_id": "2611.40451",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.40451v1",
      "preprint_uri": "http://arxiv.org/abs/2611.40451v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2026-11-30",
      "publication_date": null,
      "updated_date": "2026-11-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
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
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://colezwhy.github.io/statestream-page"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_9d5944509bcea215b16b",
      "title": "RECAST: Training-Based Recursive Self-Improvement in VideoLLM",
      "abstract": "Reliable video reasoning requires fine-grained feedback beyond sparse task rewards and local teacher preferences. We propose RECAST (Recursive Evolution through Chunk-Aware Student Training), a training-based recursive self-improvement framework alternating reward learning and teacher-guided optimization to renew an evidence-conditioned self-teacher from reward-induced policy changes. Future-Aware Semantic Credit (FASC) reweights sampled-token advantages using feedback from current and later semantic chunks, while Outcome-Grounded Decision Refinement (ODR) refines alternatives through reward-scored student continuations. We construct RECAST-100k, a 100,000-example dataset enriched with spatiotemporal evidence to support this training. Across nine benchmarks in video reasoning, temporal grounding, and general video understanding, RECAST-7B leads all compared open-source models, averaging 50.8 in reasoning-and-grounding and 65.0 in general-video understanding; ablations confirm complementary benefits and sustained teacher-renewal gains, while improvements across tasks and model scales highlight RECAST as a broadly applicable training path for recursive self-improvement in VideoLLMs.",
      "authors": [
        "Weijie Zhu",
        "Yuzhe Zhang",
        "Siyi Guo",
        "Anzhi Lv",
        "Hanyu Fu",
        "Tianyi Ding",
        "Feiran Liu",
        "Rongpeng Zhu",
        "Xin Wei",
        "Zhiyu Lin",
        "Hongbo Sun",
        "Ye Yuan",
        "Han Fang",
        "Hao Sun"
      ],
      "affiliations": [],
      "arxiv_id": "2611.40290",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.40290v1",
      "preprint_uri": "http://arxiv.org/abs/2611.40290v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.CV",
        "cs.AI"
      ],
      "first_public_date": "2026-11-30",
      "publication_date": null,
      "updated_date": "2026-11-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rsi_self_improve",
          "label_zh": "递归自我改进 / 自我演化",
          "matched_terms": [
            "Recursive Self-Improvement"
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_e19a924a0ed13474116c",
      "title": "Slow-Feature Goal Scoring for Planning and Steering Manipulation Policies with World Models",
      "abstract": "End-to-end trained World models (WMs) with isotropic Gaussian regularisation yield latents effective for decoding scene-centric features but not for goal-planning, limiting the effectiveness of latent predictive control (MPC) for robotic manipulation. We show that latent distance is more useful for planning once projected into the slow latent space using a deterministic, label-free function. This post-training projection of latents improves MPC and allows test-time world model steering (WMS) of manipulation policies, which raises success by 7.2 percentage points across 15 policy-task pairs across two end-to-end WMs, improving 14 and degrading none. The same WMS method on raw latents gains 1.3 points and regresses 3 of 15 cells. On an equivalent frozen DINO-WM, WMS loses 6.8 and 8.5 percentage points on raw and slow latents, respectively.",
      "authors": [
        "Linh-Co Bui",
        "George Pippos",
        "Feras Dayoub"
      ],
      "affiliations": [],
      "arxiv_id": "2611.40497",
      "doi": null,
      "source_uri": "http://arxiv.org/abs/2611.40497v1",
      "preprint_uri": "http://arxiv.org/abs/2611.40497v1",
      "open_access_pdf": null,
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-11-30",
      "publication_date": null,
      "updated_date": "2026-11-30",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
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
      "carrier_tags": [
        {
          "id": "manipulation",
          "label_zh": "机械臂 / 灵巧操作",
          "matched_terms": [
            "robotic manipulation"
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "University of Cambridge , UK"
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "matched_institutions": [],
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_f24988b862f2c053fdc3",
      "title": "WEVO: World Model-Enabled VLA Optimization for Whole-Body Loco-Manipulation",
      "abstract": "Reinforcement learning (RL) can improve vision-language-action (VLA) policies beyond imitation, but humanoid exploration is unsafe and simulator RL can exploit residual sim-to-real gaps. We present WEVO, a teleoperation-free framework for post-training a whole-body humanoid VLA in an action-conditioned video world model (WM). Simulated manipulation and locomotion play data improve contact-dynamics and viewpoint-change prediction. A VLA trained on synthetic demonstrations collects 20 autonomous real robot rollouts per task to align the WM with deployment observations. The VLA, whole-body controller (WBC), and video WM then form a closed-loop RL environment with dense progress rewards. Across three real robot tasks, play data improves every evaluated WM metric and downstream policy success; video WM RL raises mean success from 23.3% to 75.0%, compared with 48.3% for real robot RL. We therefore leverage the complementary strengths of both environments: simulation provides policy initialization and broad coverage, while the video WM offers a deployment-aligned environment for policy improvement. Project website: https://qianzhong-chen.github.io/wevo.github.io/.",
      "authors": [
        "Qianzhong Chen",
        "Muyuan Lin",
        "Yuyin Sun",
        "Mac Schwager",
        "Cheng-Hao Kuo",
        "Roberto Martín-Martín"
      ],
      "affiliations": [
        "Stanford University",
        "The University of Texas at Austin"
      ],
      "arxiv_id": "2611.25251",
      "doi": "10.48550/arxiv.2611.25251",
      "source_uri": "http://arxiv.org/abs/2611.25251v1",
      "preprint_uri": "http://arxiv.org/abs/2611.25251v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.25251",
      "arxiv_categories": [
        "cs.RO"
      ],
      "first_public_date": "2026-11-18",
      "publication_date": "2026-11-18",
      "updated_date": "2026-11-18",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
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
          "id": "vla",
          "label_zh": "视觉语言动作模型",
          "matched_terms": [
            "VLA",
            "vision-language-action"
          ]
        },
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
            "whole-body controller"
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
        }
      ],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "Stanford University",
          "UT Austin"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "project_page_only",
        "status_label_zh": "仅有项目主页",
        "code_repos": [],
        "hf_resources": [],
        "project_pages": [
          "https://qianzhong-chen.github.io/wevo.github.io"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_3a36dc8b1d8068153eea",
      "title": "From Temperature-Limited to Battery-Limited Legged Locomotion",
      "abstract": "On legged robots, sustained locomotion often ends in thermal shutdown rather than battery depletion: the heat of walking concentrates in a few joint motors, which overheat long before the battery is empty. We train thermally aware locomotion policies by reinforcement learning without ever observing temperature, and demonstrate this on a Unitree Go2 quadruped. We first identify a coupled 13-node lumped RC thermal network, fitted on two runs of a single robot and calibrated against the measured electrical power, that predicts all twelve motor temperatures with a mean RMSE below 1 $^\\circ$C across different robot instances, gaits, payloads, and speeds. Under a sustained gait, the temperatures the motors will settle at follow directly from the gait-averaged squared torques and joint speeds. Our core contribution is a reward that drives down the hottest predicted asymptotes: thermal time constants exceed the credit-assignment horizon of reinforcement learning by orders of magnitude, but predicted asymptotes respond to torque and joint speed within a single gait cycle, so the policy learns to lower and spread heat with no temperature input. On the robot, the policy turns sustained locomotion from temperature-limited to battery-limited: with a 5 kg payload at 1 m/s, a learned baseline reaches thermal shutdown after 19 minutes (1.1 km), whereas our policy runs the battery down after 174 minutes (10.0 km) with its hottest motor 14 $^\\circ$C below the shutdown threshold in a 26 $^\\circ$C room; on an unloaded factory circuit with stairs and ramps, the baseline overheats after 25 laps (6.2 km), while our policy completes 47 (11.2 km) on one battery with 22 $^\\circ$C of margin.",
      "authors": [
        "Raphaël Ségas",
        "Balázs Opra",
        "Léo Ghafari",
        "Tom Stewart"
      ],
      "affiliations": [],
      "arxiv_id": "2611.22231",
      "doi": "10.48550/arxiv.2611.22231",
      "source_uri": "http://arxiv.org/abs/2611.22231v1",
      "preprint_uri": "http://arxiv.org/abs/2611.22231v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.22231",
      "arxiv_categories": [
        "cs.RO",
        "cs.LG",
        "eess.SY"
      ],
      "first_public_date": "2026-11-17",
      "publication_date": "2026-11-17",
      "updated_date": "2026-11-17",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [],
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
        "matched_institutions": [],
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_eb0196b428fed74777f2",
      "title": "ActWorld-JEPA: Action-Conditioned JEPA World Models Meet Latent Planning for End-to-End Autonomous Driving",
      "abstract": "Joint-Embedding Predictive Architectures (JEPAs) enable future prediction in latent space without pixel reconstruction. However, latent predictive consistency alone does not establish the relative driving quality of candidate plans. We present ActWorld-JEPA, a joint-embedding formulation for candidate-based driving. Where Plan-Conditioned JEPA (PC-JEPA) uses global and step-wise trajectory intentions to guide recurrent latent prediction, then combines the predicted future with the current scene through gated cross-attention; Relational Residual Reranking ($R^3$) models agreement and discrepancy between plan and future representations under planning supervision, yielding bounded, gated residual corrections to the base planning scores. This formulation connects latent prediction to candidate selection using only observed context and proposed trajectories at inference. Benchmark-specific implementations report 94.1 PDMS on NAVSIM v1 navtest, with the final selector calibrated using aggregate NAVTEST feedback, and 91.6 and 42.7 EPDMS on NAVSIM v2 navtest and navhard, respectively. The nuScenes evaluation reports a mean $L_2$ error of 1.20 m and a predicted collision rate of 0.76% over 1--6 s. This work provides an effective path from JEPA's predictive representations to driving decisions informed by anticipated consequences.",
      "authors": [
        "Ziying Song",
        "Shengkai Zhang",
        "Caiyan Jia",
        "Lei Yang",
        "Lin Liu",
        "Yuchen Liu",
        "Ziyang Liu",
        "Zirui Li",
        "Gang Wang",
        "Peiliang Wu",
        "Li Wang",
        "Yadan Luo",
        "Chen Lv"
      ],
      "affiliations": [
        "Nanyang Technological University",
        "Beijing Jiaotong University",
        "Dalian University of Technology",
        "North University of China",
        "Tsinghua University",
        "NingboTech University",
        "Yanshan University",
        "Beijing Institute of Technology",
        "The University of Queensland",
        "Yan Shan University"
      ],
      "arxiv_id": "2611.16579",
      "doi": "10.48550/arxiv.2611.16579",
      "source_uri": "http://arxiv.org/abs/2611.16579v1",
      "preprint_uri": "http://arxiv.org/abs/2611.16579v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.16579",
      "arxiv_categories": [
        "cs.CV"
      ],
      "first_public_date": "2026-11-12",
      "publication_date": "2026-11-12",
      "updated_date": "2026-11-12",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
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
            "World Models"
          ]
        }
      ],
      "carrier_tags": [],
      "institution_channel": {
        "channel": "primary",
        "label_zh": "重点机构通道",
        "matched_institutions": [
          "NTU Singapore",
          "Tsinghua University"
        ],
        "non_scoring_note": "机构仅代表发现通道优先级，绝不代表学术质量加分"
      },
      "open_source": {
        "status": "has_code",
        "status_label_zh": "有代码仓库",
        "code_repos": [
          "https://github.com/adept-thu/ActWorld-JEPA"
        ],
        "hf_resources": [],
        "project_pages": [
          "https://adept-thu.github.io/ActWorld-JEPA"
        ],
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 1,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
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
      }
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
      "source_uri": "http://arxiv.org/abs/2611.08615v1",
      "preprint_uri": "http://arxiv.org/abs/2611.08615v1",
      "open_access_pdf": "https://arxiv.org/pdf/2611.08615",
      "arxiv_categories": [
        "cs.MA",
        "cs.AI"
      ],
      "first_public_date": "2026-11-05",
      "publication_date": "2026-11-05",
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 3,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 17,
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
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 2,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "University of Würzburg",
        "École Polytechnique Fédérale de Lausanne",
        "Politecnico di Milano",
        "IDSIA USI-SUPSI , Università della Svizzera italiana , Lugano , Switzerland",
        "Hessian.AI",
        "Technical University of Darmstadt , Darmstadt , Germany",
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 21,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 5,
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
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 2,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 4,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_2fb75aed8ec9483e0deb",
      "title": "MA-JEPA: Joint-Embedding World Models for Multi-Agent Reinforcement Learning",
      "abstract": "World models improve sample efficiency by training policies on imagined trajectories, but their usefulness depends on learning representations that capture the information needed for future control. We study whether self-supervised joint-embedding prediction (JEPA) can provide this learning signal for multi-agent reinforcement learning. We introduce MA-JEPA, a stochastic world model that replaces observation reconstruction with prediction of target representations, enabling model-based multi-agent reinforcement learning with centralized training and decentralized execution. A categorical latent state and a causal Transformer are trained with posterior and action-conditioned dynamics prediction objectives and are then used for actor-critic learning from latent imagination. A training-only joint predictor conditions on all agents' local states and actions to predict each agent's next local observation embedding. These predictions are passed through the same local posterior used during real interaction with a centralized critic that is used only for value learning, with execution remaining decentralized. Our experiments show that this architecture performs strongly on SMAC, matching or exceeding the strongest reported comparator mean win rate on four of eight evaluated maps.",
      "authors": [
        "Brandon Kaplowitz",
        "Osaze James Obahor",
        "Christian Schroeder de Witt"
      ],
      "affiliations": [
        "University of Oxford",
        "Equal contribution",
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
        "world_models",
        "multi_agent"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA",
        "多 Agent 协同"
      ],
      "cross_track_count": 2,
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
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
        "verified_at": "2026-12-01T05:49:27.344847+00:00"
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 1,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    },
    {
      "work_id": "work_6701a47d407241838d32",
      "title": "Extremely Sparse Supervision Incentivizes Reasoning Ability",
      "abstract": "Large language models demonstrate increasingly strong reasoning capabilities through effective post-training. Yet, prevailing post-training methods optimize over massive numbers of tokens, implicitly assuming that effective learning must be token-intensive. We revisit this assumption in the on-policy distillation (OPD) setting, which naturally admits dense teacher supervision at every generated token. Using the Qwen3 family, we discover a counter-intuitive phenomenon: reasoning can be effectively incentivized by an extremely small fraction of generated tokens--as few as one or two tokens per reasoning trajectory, corresponding to only 0.05% of all tokens. Surprisingly, this sparse supervision in most cases matches or surpasses full-token training in improving reasoning ability, despite excluding the vast majority of generated tokens from the training objective. This phenomenon is consistently observed across nine teacher--student configurations spanning different model scales on mathematical reasoning tasks, and is further validated on coding reasoning, Llama models and Proximal Policy Optimization (PPO)-based reinforcement learning with verifiable reward (RLVR). Interestingly, such extremely sparse supervision may be closer to the natural learning process: rather than correcting every step word by word, one reflects on a few critical reasoning steps, updates prior understanding, and continues the trial-and-error, avoiding micro-level corrections while remaining remarkably effective. Overall, our results challenge the assumption that effective post-training must be token-intensive and point to a new direction for understanding and designing more efficient post-training algorithms.",
      "authors": [
        "Zhishuai Liu",
        "Xingzi Xu",
        "Mehmet Saygın Seyfioğlu",
        "Pan Xu",
        "Karim Bouyarmane"
      ],
      "affiliations": [
        "Amazon (United States)",
        "Duke University",
        "Amazon , Seattle , WA 98109 , USA",
        "Duke University , Durham , NC 27708 , USA"
      ],
      "arxiv_id": "2609.04565",
      "doi": "10.48550/arxiv.2609.04565",
      "source_uri": "http://arxiv.org/abs/2609.04565v1",
      "preprint_uri": "http://arxiv.org/abs/2609.04565v1",
      "open_access_pdf": "https://arxiv.org/pdf/2609.04565",
      "arxiv_categories": [
        "cs.AI",
        "cs.CL",
        "cs.LG"
      ],
      "first_public_date": "2026-09-03",
      "publication_date": "2026-09-03",
      "updated_date": "2026-09-03",
      "date_status": "verified",
      "date_verified_bucket": true,
      "matched_tracks": [
        "post_training_rsi"
      ],
      "matched_track_labels": [
        "大模型后训练 / RLVR / RSI"
      ],
      "cross_track_count": 1,
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "rlvr_grpo",
          "label_zh": "可验证奖励强化学习 / GRPO",
          "matched_terms": [
            "reinforcement learning with verifiable reward",
            "RLVR"
          ]
        }
      ],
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 6,
      "venue": {
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
      }
    }
  ],
  "date_unverified_papers": [
    {
      "work_id": "work_9eb4c0a6faff5a1dd718",
      "title": "Fly-JEPA: Learning Dynamics Via Joint Embedding Predictive Architectures for Aerial Robots",
      "abstract": "Accurate dynamics models, often referred to as predictive or world models, are critical for understanding real-world behavior and supporting informed decision-making of robotics systems. However, existing models struggle with long-horizon forecasting and do not scale well to high-dimensional sensory inputs such as images. We present Fly-JEPA, a self-supervised Joint Embedding Predictive Architecture for real-time, long-horizon dynamics modeling for aerial robots. The framework learns compact latent representations and predicts their evolution given a sequence of control actions. Central to our approach is a novel multi-step training objective designed to capture rich, dynamics-aware embeddings from temporally dense data. The approach is input-modality agnostic, generalizing from low-dimensional proprioceptive inputs to high-dimensional egocentric visual observations. We evaluate Fly-JEPA across diverse real-world aerial platforms and show that it outperforms existing state-of-the-art methods. Additionally, we demonstrate that incorporating depth-pretrained visual encoders significantly improves performance on vision-based tasks by enhancing the model’s ability to capture motiondependent scene structure and dynamics.",
      "authors": [
        "Pratyaksh Rao",
        "Giuseppe Loianno"
      ],
      "affiliations": [
        "University of California, Berkeley",
        "University of California Berkeley, Berkeley, CA, USA"
      ],
      "arxiv_id": null,
      "doi": "10.1109/iros61738.2026.11776302",
      "source_uri": "https://openalex.org/W7238784922",
      "preprint_uri": null,
      "open_access_pdf": null,
      "arxiv_categories": [],
      "first_public_date": null,
      "publication_date": "2026-09-01",
      "updated_date": null,
      "date_status": "publication_date_only",
      "date_verified_bucket": false,
      "matched_tracks": [
        "world_models"
      ],
      "matched_track_labels": [
        "世界模型与 JEPA"
      ],
      "cross_track_count": 1,
      "risk_flags": [],
      "takeaway_zh": null,
      "method_tags": [
        {
          "id": "jepa",
          "label_zh": "联合嵌入预测架构",
          "matched_terms": [
            "JEPA",
            "Joint Embedding Predictive Architectures",
            "Joint Embedding Predictive Architecture"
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
      "carrier_tags": [
        {
          "id": "aerial_uav",
          "label_zh": "无人机 / 空中机器人",
          "matched_terms": [
            "Aerial Robots"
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
    },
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
        "venue_tier": "preprint",
        "venue_tier_label_zh": "仅预印本",
        "is_official_verified": false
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
    },
    {
      "work_id": "work_a8bbc9f86f8c65e220c0",
      "title": "Bipedal Navigation and Locomotion Control Algorithms for Humanoid Robots",
      "abstract": "With their anthropomorphic design, humanoid robots are naturally adapted to human environments; however, high degrees of freedom, severe nonlinear dynamics, and small stability margins make autonomous locomotion a major bottleneck for practical applications. This paper surveys the key algorithms for humanoid robot locomotion, navigation, and motion control. In legged navigation, this survey traces the development from simplified-model gait generation to search-based footstep planning, and finally to online dynamic replanning and, ultimately, a hierarchical \"Footstep Planning to Model Predictive Control to Whole-Body Control\" framework. In motion control, this paper reviews two primary approaches: model-based optimization and reinforcement learning. The former has gone from simple models to real-time model predictive control and whole-body multi-contact optimization, and the latter has developed from proprioceptive blind walking to terrain adaptation through vision and synthesis of anthropomorphic motion. Next, a comparative analysis of these two paradigms on three aspects: stability, real-time performance and environmental adaptability, reveals that the \"model-based reference with learning-based residual\" hybrid scheme has emerged as a prominent trend. Finally, open challenges are mentioned in a systematic fashion, such as the interpretability and safety of learned policies, long-horizon robust locomotion in unstructured environments and whole-body integration of locomotion and manipulation.",
      "authors": [
        "Xue-Yang Fu"
      ],
      "affiliations": [],
      "arxiv_id": null,
      "doi": "10.54254/2755-2721/2026.37515",
      "source_uri": "https://www.semanticscholar.org/paper/b4a37ee96eba5c9ff3f7e7c5f4509e348b8b0e52",
      "preprint_uri": null,
      "open_access_pdf": "https://ace.ewapub.com/article/view/37515.pdf",
      "arxiv_categories": [],
      "first_public_date": null,
      "publication_date": "2026-10-08",
      "updated_date": null,
      "date_status": "publication_date_only",
      "date_verified_bucket": false,
      "matched_tracks": [
        "robot_ai"
      ],
      "matched_track_labels": [
        "无人机 / 人形 / 机器狗 + AI/RL 融合"
      ],
      "cross_track_count": 1,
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
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"
      },
      "citation_count": 0,
      "venue": {
        "venue_tier": "unverified_claim",
        "venue_tier_label_zh": "待官方核验线索",
        "is_official_verified": false,
        "claimed_venue_hint": "Applied and Computational Engineering",
        "claim_source": "semanticscholar"
      }
    }
  ],
  "stats": {
    "total_verified": 39,
    "date_unverified_count": 4,
    "cross_track_count": 1,
    "official_verified_count": 3,
    "has_code_count": 5,
    "recent_7d_count": 7,
    "recent_30d_count": 19,
    "recent_90d_count": 39,
    "by_track": {
      "robot_ai": 9,
      "multi_agent": 9,
      "post_training_rsi": 10,
      "world_models": 12
    },
    "by_method_tag": {
      "world_model": 14,
      "multi_agent_swarm": 10,
      "rlvr_grpo": 7,
      "rsi_self_improve": 4,
      "jepa": 10,
      "sim_to_real": 2,
      "whole_body_control": 5,
      "vla": 2,
      "diffusion_policy": 1
    },
    "by_carrier_tag": {
      "humanoid": 8,
      "software_agent_llm": 9,
      "manipulation": 2,
      "quadruped": 3
    },
    "by_channel": {
      "breakthrough": 17,
      "primary": 19,
      "expanded": 3
    },
    "by_venue_tier": {
      "preprint": 35,
      "under_review_or_withdrawn": 1,
      "official_verified": 3
    },
    "by_official_venue_series": {
      "CoRL": 1,
      "NeurIPS": 1
    },
    "by_open_source_status": {
      "project_page_only": 11,
      "not_found": 23,
      "has_code": 5
    },
    "open_source_by_track": {
      "robot_ai": {
        "project_page_only": 5,
        "not_found": 3,
        "has_code": 1
      },
      "multi_agent": {
        "not_found": 8,
        "project_page_only": 1
      },
      "post_training_rsi": {
        "not_found": 8,
        "project_page_only": 1,
        "has_code": 1
      },
      "world_models": {
        "project_page_only": 4,
        "not_found": 5,
        "has_code": 3
      }
    },
    "timeline_by_date": [
      {
        "date": "2026-11-30",
        "total": 7,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-11-22",
        "total": 2,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-11-19",
        "total": 2,
        "official_verified": 0,
        "has_code": 2,
        "cross_track": 0
      },
      {
        "date": "2026-11-18",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-11-17",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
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
        "date": "2026-10-07",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      },
      {
        "date": "2026-10-05",
        "total": 1,
        "official_verified": 0,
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
        "cross_track": 1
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
        "date": "2026-09-03",
        "total": 1,
        "official_verified": 0,
        "has_code": 0,
        "cross_track": 0
      }
    ]
  }
};
