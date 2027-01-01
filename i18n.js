// English copy keyed by the Chinese text in index.html and its interactive views.
const englishCopy = {
  "星思CastMind 是情境认知驱动的时序推演模型。模型结合历史时序与气象数据、日历、事件描述等多模态情境，判断哪些因素会影响未来走势、影响有多大、会持续多久。": "CastMind is a time-series model driven by contextual reasoning. It combines historical observations with multimodal context such as weather data, calendars, and event descriptions to estimate what may change, by how much, and for how long.",
  "主导航": "Main navigation",
  "情境认知": "Forecasting Approach",
  "性能评测": "Performance",
  "行业案例": "Case Studies",
  "行业应用": "Case Studies",
  "关键技术": "Key Technologies",
  "关键技术 — 星思CastMind": "Key Technologies — CastMind",
  "了解星思如何通过推理后训练提升大模型推理能力，并借助 CastMind Harness 拓展情境获取、工具调用和自主交互能力。": "Explore how CastMind-M1 is trained, including its forecasting harness, supervised fine-tuning, and reinforcement learning with verifiable rewards. Find the related papers.",
  "导航菜单": "Navigation menu",
  "情境认知驱动的": "A Time-Series Model ",
  "在 GitHub 查看 CastMind 项目和 Harness": "View the CastMind project and harness on GitHub",
  "仓库": "Repository",
  "在 Hugging Face 查看 CastMind-M1 模型": "View CastMind-M1 on Hugging Face",
  "模型": "Model",
  "在魔搭社区查看 CastMind-M1 模型": "View CastMind-M1 on ModelScope",
  "魔搭社区": "ModelScope",
  "查看行业案例": "View Case Studies",
  "误差降幅": "Error Reduction",
  "运行负荷示例 →": "Run the load forecast →",
  "评测结果": "Evaluation Results",
  "四项基准": "Four Benchmarks",
  "CastMind-M1、LLM Reasoning 方法和时序模型在四项基准上的 nMAE，可横向滚动": "nMAE for CastMind-M1, LLM reasoning methods, and time-series models across four benchmarks. Scroll horizontally to see all columns.",
  "CastMind-M1 与同底座模型、LLM Reasoning 方法和时序模型的 nMAE": "nMAE for CastMind-M1, its base model, LLM reasoning methods, and time-series models",
  "方法": "Method",
  "按相对 Qwen3.5-4B 的降幅排序": "Ranked by error reduction relative to Qwen3.5-4B",
  "各行业 nMAE，可横向滚动": "nMAE by industry. Scroll horizontally to see all columns.",
  "CastMind-M1 与 Qwen3.5-4B 在所选行业上的 nMAE": "nMAE for CastMind-M1 and Qwen3.5-4B across selected industries",
  "行业": "Industry",
  "医疗与公共卫生": "Healthcare and Public Health",
  "零售与销售": "Retail and Sales",
  "能源与电力": "Energy and Power",
  "根据气温和工作日历推演用电负荷，利用云量和日照变化估计光伏出力。": "Use temperature and work calendars to forecast electricity demand, and cloud cover and sunlight to estimate solar output.",
  "气象与气候": "Weather and Climate",
  "农业与农产品": "Agriculture and Agricultural Products",
  "公共安全与应急": "Public Safety and Emergency Response",
  "环境与空气质量": "Environment and Air Quality",
  "云计算与资源运维": "Cloud Computing and Resource Operations",
  "宏观经济与就业": "Macroeconomics and Employment",
  "交通与出行": "Transportation and Mobility",
  "初始预测": "Baseline Forecast",
  "同是周一，有促销的那天销售额更高吗？": "Were sales higher on the Monday with a promotion?",
  "11 月 10 日有促销，17 日没有。初始预测认为 17 日销售额更高。结合促销排期，CastMind 预计 10 日的销售额比 17 日高": "The initial forecast put sales higher on November 17. Only November 10 had a promotion. Using the promotion schedule, CastMind forecast that sales on the 10th would exceed those on the 17th by ",
  "，实际高出": ", compared with an observed difference of ",
  "。": ".",
  "Rossmann · 28 天销售额": "Rossmann · 28-Day Sales",
  "营业日历还标出了 11 月 19 日周三闭店。当天的销售额预测从 6,189 调整为 0，与实测一致。": "The store calendar also showed that the store was closed on Wednesday, November 19. CastMind revised the sales forecast from 6,189 to 0, matching observed sales.",
  "停车楼的昼夜负荷差异如何影响预测？": "How do day and night demand patterns affect the load forecast?",
  "11 月 23 日至 25 日，停车楼白天的最低负荷都不到 6 千瓦，入夜后又回到 9 千瓦以上。预测 26 日用电时，CastMind 只把": "From November 23 to 25, the garage’s daytime power load fell below 6 kW and rose above 9 kW at night. For November 26, CastMind lowered each forecast value by 0.5 kW only from ",
  "早 8 点到下午 4 点": "8 a.m. through 4 p.m.",
  "的预测各调低 0.5 千瓦。": ".",
  "World2TS · 24 小时用电负荷": "World2TS · 24-Hour Power Load",
  "千瓦": " kW",
  "这 9 个小时的 MAE 从 0.705 降到 0.250 千瓦。如果全天都调低 0.5 千瓦，全天 MAE 反而会升到 0.350 千瓦。": "MAE over those nine hours fell from 0.705 to 0.250 kW. Applying the same 0.5 kW reduction across the full day would have raised full-day MAE to 0.350 kW.",
  "预订量上升，未来两周的云实例用量会怎样变化？": "How might rising reservations affect cloud usage over the next two weeks?",
  "预订量将于 8 月 1 日从 19 增至 129，初始预测的用量仍在 2,700 个实例附近波动。结合预订记录，CastMind 逐日加大上调幅度，将 8 月 10 日的用量预测从 2,683 个调至": "Reservations were set to rise from 19 to 129 on August 1, while the initial forecast stayed near 2,700 instances. Given the reservations, CastMind made progressively larger adjustments, raising the August 10 forecast from 2,683 to ",
  "2,823 个": "2,823 instances",
  "Cloud Dataset · 14 天云实例用量": "Cloud Dataset · 14-Day Cloud Instance Usage",
  "个": " instances",
  "8 月 10 日实际用到 2,845 个实例。当天低估的数量从 162 个减到 22 个。运维团队可以将逐日预测与可用容量对照，判断哪天需要扩容。": "Actual usage on August 10 was 2,845 instances. The shortfall in the forecast fell from 162 to 22 instances. Operations teams can compare daily forecasts with available capacity to decide when to scale up.",
  "用 CastMind-M1 推演未来 24 小时的用电负荷": "Forecast 24 Hours of Electricity Demand with CastMind-M1",
  "在 CiK 的模拟情境中，12 月 19 日零时，邻市举办节庆，本市遭遇热浪。节庆不影响本市用电，热浪则使本市这一小时的负荷升至平时的 3 倍。模型需要判断哪条信息与本市有关，以及该调整哪个时段。": "In this simulated CiK scenario, a festival in nearby cities and a local heat wave both start at midnight on December 19. The festival has no effect on local demand, while the heat wave triples it for one hour. The model must identify which event matters locally and which hour it affects.",
  "使用 Python 3.11 或更高版本，在 GPU 上用 vLLM 启动 CastMind-M1，再运行 CastMind Harness 示例。脚本已包含过去 120 小时的负荷、情境描述和 Chronos-3 Base 的初始预测，无需另行下载数据。脚本仅在推演结束后使用参考值计算误差。": "Use Python 3.11 or later and a GPU with enough memory to serve CastMind-M1 with vLLM. Then run the CastMind Harness example. The script includes 120 hours of demand history, the scenario, and the initial Chronos-3 Base forecast. It uses the reference values only after inference to score the forecasts.",
  "1. 安装 Harness": "1. Install Harness",
  "3. 运行预测": "3. Run Forecast",
  "4. 完整 Python 代码": "4. Full Python Example",
  "评测参考": "Evaluation reference",
  "正在加载完整示例…": "Loading the complete example…",
  "在该案例的公开 step51 评测中，CastMind-M1 的 24 小时 MAE 为 2.6830 kW，Chronos-3 Base 为 10.5565 kW。脚本会输出逐小时预测和 MAE，本地结果可能随模型服务版本和推理设置变化。": "In the public step51 evaluation of this example, the 24-hour MAE was 2.6830 kW for CastMind-M1 and 10.5565 kW for Chronos-3 Base. The script prints hourly forecasts and MAE. Local results may vary with the model server version and inference settings.",
  "Harness 示例源码 ↗": "Harness examples ↗",
  "Hugging Face 权重 ↗": "Weights on Hugging Face ↗",
  "魔搭社区权重 ↗": "Weights on ModelScope ↗",
  "下载完整 Python 示例": "Download the full Python example",
  "完整示例无法加载，请使用上方下载链接。": "The full example could not be loaded. Use the download link above.",
  "2. 启动模型": "2. Start the Model",
  "复制代码": "Copy Code",
  "CastMind Harness 将历史时序、多模态情境和推演过程整理成训练样本。通过监督微调，CastMind-M1 学习识别哪些事件会影响预测、影响哪些时段。在强化学习阶段，预测误差越小，模型获得的奖励越高。模型由此学习何时保留初始预测，何时调整以及调整多少。": "CastMind Harness builds training examples from historical observations, multimodal context, and reasoning steps. Supervised fine-tuning teaches CastMind-M1 to identify relevant events and the periods they affect. During reinforcement learning, forecasts with smaller errors earn higher rewards. The model learns when to keep the initial forecast and how much to adjust it when a change is warranted.",
  "CastMind-M1 训练流程。Harness 构建情境推演样本，模型依次进行监督微调和可验证奖励强化学习，学习理解情境、推理关联并推演未来。": "CastMind-M1 training. The harness generates context-rich forecasting examples for supervised fine-tuning and reinforcement learning with verifiable rewards. The model learns to interpret context, reason about relationships, and forecast future values.",
  "相关论文": "Related Papers",
  "情境主动获取": "Active Context Acquisition",
  "论文": "Paper",
  "时序多步推理": "Multi-step time-series reasoning",
  "研究分步推理能否帮助大模型利用时间戳、历史观测和事件描述，提高时序预测精度。": "TimeReasoner examines whether step-by-step reasoning about timestamps, past observations, and event descriptions improves forecast accuracy.",
  "强化学习驱动的时序推理": "Time-Series Reasoning with Reinforcement Learning",
  "通过监督微调和面向预测任务的强化学习，训练大模型先逐步分析时序变化，再生成预测。": "Time-R1 uses supervised fine-tuning and forecasting-specific reinforcement learning to train language models to reason through temporal changes before generating a forecast.",
  "基于情境证据的时序推理": "Evidence-Grounded Time-Series Reasoning",
  "从已提供的情境中提取预测证据，推演其对未来走势的影响，再与初始预测对照，判断是否调整。": "CastReasoner extracts evidence from supplied context, reasons about its implications for future trends, and compares them with the initial forecast to decide whether to revise it.",
  "历史经验增强的时序预测": "Forecasting with Historical Experience",
  "将历史模式、推理经验和时序规律组织为分层记忆，在预测时复用这些经验，选择和修正推理方案。": "MemCast organizes historical patterns, lessons from previous reasoning, and temporal regularities in a hierarchical memory. It uses that memory to select and refine its reasoning during forecasting.",
  "多轮交互强化学习框架": "Multi-Turn Interactive Reinforcement Learning",
  "记录模型每一轮调用的工具和返回结果，训练模型根据已有结果选择下一步操作。": "Agent-R1 records tool calls and results at each turn and trains the model to choose its next action based on those results.",
  "情境感知岩性预测": "Context-Aware Lithology Prediction",
  "模型结合测井曲线与邻近地层信息，选择合适的分析工具，判断目标地层的岩石类型。": "GeoMind combines well logs with information about nearby strata and selects analysis tools to identify the rock type of the target formation.",
  "智能体时序预测": "Agentic Time-Series Forecasting",
  "通过轨迹蒸馏和带结构化记忆的多轮强化学习，训练模型调用工具并逐步修正预测。": "Cast-R1 uses trajectory distillation and multi-turn reinforcement learning with structured memory to train models to use tools and refine forecasts.",
  "交互式时序预测": "Interactive Time-Series Forecasting",
  "主动获取领域知识、补充情境与相似历史案例，结合时序特征生成并逐步修正预测。": "AlphaCast actively gathers domain knowledge, supplementary context, and similar historical cases. It combines this evidence with time-series features to generate and refine forecasts.",
  "情境感知评测基准": "Context-Aware Evaluation Benchmark",
  "提供包含外部情境的时序数据和统一的工具环境，评估预测精度、交互过程和资源消耗。": "CastWorld provides time series with external context and a shared set of tools to evaluate forecast accuracy, agent interactions, and resource use.",
  "人机协同时序预测": "Human-in-the-Loop Time-Series Forecasting",
  "结合用户反馈、情境检索和工具调用，验证并修正预测，同时记录关键依据。": "CastClaw uses user feedback, context retrieval, and tools to verify and revise forecasts while recording the evidence behind them.",
  "返回顶部 ↑": "Back to Top ↑",
  "请手动复制": "Copy manually",
  "已复制 ✓": "Copied ✓",
  "日销售额": "Daily sales",
  "用电负荷 (千瓦)": "Electric load (kW)",
  "云实例数 (个)": "Cloud instances",
  "实测": "Actual",
  "放大预测期": "Zoom to forecast",
  "历史": "History",
  "预测期": "Forecast window",
  "滑动查看数值": "Swipe to inspect",
  "移动指针或点按曲线查看数值": "Hover or tap to see values",
  "查看完整走势": "Show full timeline",
  "星思CastMind — 情境认知驱动的时序推演": "星思CastMind — A Time-Series Model Driven by Contextual Reasoning",
  "首页": "Home",
  "星思CastMind-时序推演模型": "CastMind — Time-Series Model",
  "模型家族": "Model Family",
  "时序推演": "Driven by Contextual Reasoning",
  "情境认知驱动的时序推演": "Time-Series Forecasting Driven by Contextual Reasoning",
  "星思（CastMind）是面向情境认知的时序推演模型与智能体系列。其核心理念是：未来演化不仅取决于历史时序规律，还受到建模对象所处的外部环境、内部状态及其遵循的作用机理共同影响。": "CastMind is a family of context-aware time-series forecasting models and agents. The future behavior of a system depends on its historical patterns, its external environment, its internal state, and the mechanisms that govern it.",
  "为此，星思以大模型为认知中枢，融合时序理解、情境认知与关联推理，推动时序建模从历史模式外推走向情境认知驱动的未来推演。": "CastMind uses a large language model to interpret time series, understand context, and reason about their relationships. This extends forecasting from extrapolating past patterns to reasoning about how a system may evolve in context.",
  "围绕情境手工预设与情境主动发现两种认知范式，星思构建了 CastMind-Reasoner、CastMind-MemCast、CastMind-M1 和 CastMind-Claw 四个版本，覆盖专用模型推理、历史经验增强、自主交互推理及开放式智能体等技术路径，为多样化的科学与工业场景提供时序智能支持。": "The family supports both supplied context and active context discovery. Its four versions, CastMind-Reasoner, CastMind-MemCast, CastMind-M1, and CastMind-Claw, cover reasoning with a specialized model, reasoning informed by historical experience, autonomous reasoning through interaction, and open-ended agent workflows. They support a range of scientific and industrial applications.",
  "CastMind-M1 将历史时序与外部环境、内部状态、作用机理三类情境融合，通过关联推理与未来推演输出数值预测及其依据。": "CastMind-M1 combines historical time series with three types of context: the external environment, internal state, and underlying mechanisms. It reasons about their relationships to produce a numerical forecast and the evidence supporting it.",
  "情境手工预设": "Context Provision",
  "情境主动发现": "Context Discovery",
  "如何选择适合您的星思版本？": "Which CastMind Version Is Right for You?",
  "星思（CastMind）提供四个版本，满足从已知情境推理到自主发现关键情境的不同需求。": "CastMind offers four versions for needs ranging from reasoning with known context to discovering relevant context independently.",
  "如果您能够提前提供相关情境信息": "If you can provide the relevant context in advance",
  "适合情境明确、追求高效稳定预测与本地部署的场景。": "For well-defined contexts that call for efficient, reliable forecasting and local deployment.",
  "适合积累了丰富历史案例，希望借助过往经验辅助预测的场景。": "For teams that have collected many historical cases and want to use past experience to inform forecasts.",
  "如果您希望模型主动发现关键情境": "If you want the model to discover relevant context",
  "适合需要自主获取情境、开展专业时序推理，同时注重本地部署的场景。": "For tasks that require autonomous context gathering and specialized time-series reasoning, with an emphasis on local deployment.",
  "适合希望借助通用大模型，灵活调用外部工具、获取多源信息，解决开放复杂时序任务的场景。": "For complex, open-ended time-series tasks that benefit from a general-purpose LLM that can call external tools and gather information from multiple sources.",
  "四个项目的差异化定位": "How the Four Projects Differ",
  "滑动查看 →": "Swipe to compare →",
  "四个项目的定位对照，可横向滚动": "Comparison of the four projects. Scroll horizontally to see all columns.",
  "对比维度": "Dimension",
  "情境获取": "Context acquisition",
  "认知中枢": "Cognitive core",
  "专用时序推理模型": "Specialized time-series reasoning model",
  "专用时序智能体模型": "Specialized time-series agent model",
  "通用大模型 API": "General-purpose LLM API",
  "能力构建": "Approach",
  "ReasoningRL后训练": "Post-training with ReasoningRL",
  "检索增强生成（RAG）": "Retrieval-augmented generation (RAG)",
  "Agentic RL 后训练": "Post-training with agentic RL",
  "Harness 工程增强": "Harness engineering",
  "主要优势": "Strengths",
  "高效、稳定": "Efficiency and stability",
  "复用历史经验": "Drawing on past cases",
  "专业、自主": "Specialization and autonomy",
  "通用、灵活": "Versatility and flexibility",
  "核心创新": "Key innovation",
  "情境认知推理": "Contextual reasoning",
  "结合相似案例推演": "Forecasting by analogy with similar cases",
  "自主交互学习": "Learning through autonomous interaction",
  "外部认知机制构建": "External mechanisms for reasoning",
  "部署方式": "Deployment",
  "本地模型": "Local model",
  "推理模型与历史案例库": "Reasoning model and a historical case library",
  "本地模型与交互环境": "Local model and interactive environment",
  "API 与交互环境": "API and interactive environment",
  "统一的技术体系": "A Unified Architecture",
  "情境认知驱动的时序智能": "Context-aware Temporal Intelligence",
  "利用已知情境": "Using provided context",
  "自主交互推理": "Autonomous interactive reasoning",
  "Harness 增强": "Harness integration",
  "调用工具自主推理": "Autonomous reasoning with tools",
  "查看推演思路 →": "Forecasting approach →",
  "综合评测和分行业评测采用归一化平均绝对误差（nMAE），能源与电力专项评测采用平均绝对误差（MAE）。两项指标均越低越好。": "We report normalized mean absolute error (nMAE) across benchmarks and industries, and mean absolute error (MAE) for the energy and power evaluation. Lower is better for both metrics.",
  "CastMind-M1 · 能源与电力": "CastMind-M1 · Energy and Power",
  "在能源与电力任务的全部样本上，CastMind-M1 的 MAE 为 0.3932，在表列方法中最低。分项来看，CastMind-M1 在 Time-MMD、CiK 和 fev-text 上的 MAE 最低。": "Across all energy and power samples, CastMind-M1 has the lowest MAE among the listed methods (0.3932). It also leads on Time-MMD, CiK, and fev-text, three of the six benchmarks.",
  "全部样本及六项基准": "All samples and six benchmarks",
  "全部样本": "All Samples",
  "展开查看完整基线对照": "Expand to view the full baseline comparison",
  "CastMind-M1 与各基线在能源与电力全部样本及六项基准上的 MAE，可横向滚动": "Energy and power MAE for CastMind-M1 and baselines across all samples and six benchmarks. Scroll horizontally to see all columns.",
  "能源与电力任务各预测方案的 MAE": "MAE of forecasting methods on energy and power tasks",
  "预测方案": "Forecasting Method",
  "综合预测性能评估": "Overall Forecasting Performance",
  "行业预测性能评估": "Forecasting Performance by Industry",
  "CastMind-M1 与各基线的 nMAE 对照": "nMAE for CastMind-M1 and Baselines",
  "CastMind-M1 在四项基准上的 nMAE 均低于其底座模型 Qwen3.5-4B。表中同时列出大模型推理方法和时序预测模型的结果。": "CastMind-M1 has lower nMAE than its base model, Qwen3.5-4B, on all four benchmarks. The table also reports results for LLM reasoning methods and time-series forecasting models.",
  "评测角色": "Evaluation Role",
  "本项目模型": "Proposed Model",
  "同底座基线": "Base Model",
  "大模型推理基线": "LLM Reasoning Baseline",
  "时序预测基线": "Time-Series Forecasting Baseline",
  "不同领域的情境线索": "Context Across Domains",
  "判断一次波动是否会持续，需要结合当时的运行条件、外部事件或实验设置。": "To assess whether a fluctuation will persist, consider the operating conditions, external events, or experimental setup at the time.",
  "能源电力": "Energy & Power",
  "设备运维": "Equipment Operations & Maintenance",
  "对照传感器读数、启停记录和检修日志，判断振动增强是否与工况变化有关。": "Compare sensor readings with operating and maintenance logs to assess whether a change in operating conditions could explain stronger vibrations.",
  "科学时序": "Scientific Time Series",
  "预测结果对照": "Forecasts and Observations",
  "以下三个案例分别考察促销排期、昼夜用电规律和云资源预订量。图中对比": "These cases examine promotion schedules, day and night demand patterns, and cloud reservations. Each chart compares the initial forecast from ",
  "通过科学观测、实验测量或数值模拟获得的，反映科学对象状态及其动态演化过程的时间序列数据。": "Time series obtained from scientific observations, experimental measurements, or numerical simulations describe the state of an object or system and how it evolves over time.",
  "的初始预测、CastMind 的预测与实测值。": " with the CastMind forecast and the observed values.",
  "商贸零售": "Retail",
  "云计算服务": "Cloud Services",
  "中国科学技术大学": "University of Science and Technology of China",
  "认知智能全国重点实验室": "State Key Laboratory of Cognitive Intelligence",
  "AGI 研究组": "AGI Research Group",
  "如果您对 CastMind 有任何问题或建议，或想探讨时序推演的应用，欢迎随时来信。": "If you have questions or suggestions about CastMind, or would like to discuss a forecasting application, we’d be glad to hear from you.",
  "致谢：": "Acknowledgments: ",
  "感谢华为2012实验室、华为昇腾提供算力支撑。": "We thank Huawei 2012 Laboratories and Huawei Ascend for providing computing resources."
};

const isEnglish = !document.documentElement.hasAttribute("data-chinese-only")
  && new URL(window.location.href).searchParams.get("lang") === "en";

function translate(source) {
  if (!isEnglish) return source;
  const key = source.trim().replace(/\s+/g, " ");
  return Object.hasOwn(englishCopy, key) ? englishCopy[key] : source;
}

function localizePage() {
  document.documentElement.lang = "en";

  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const element = node.parentElement;
    if (!element || element.closest("script, style")) continue;
    const translated = element.dataset.enText ?? translate(node.data);
    if (translated === node.data) continue;
    node.data = node.data.startsWith("\u3000") ? " " + translated : translated;
  }

  for (const [selector, attribute] of [
    ["[aria-label]", "aria-label"],
    ["[alt]", "alt"],
    ["[title]", "title"],
    ["meta[name='description'], meta[property='og:site_name'], meta[property='og:title'], meta[property='og:description']", "content"]
  ]) {
    for (const element of document.querySelectorAll(selector)) {
      const source = element.getAttribute(attribute);
      const translated = translate(source);
      if (translated !== source) element.setAttribute(attribute, translated);
    }
  }
}

const languageSwitch = document.getElementById("languageSwitch");
if (isEnglish) {
  document.querySelectorAll("body [data-chinese-only]").forEach(element => element.remove());
  document.querySelectorAll("template[data-english-only]").forEach(template => {
    template.replaceWith(template.content);
  });
  document.querySelectorAll("a[href][data-en-href]").forEach(link => {
    link.setAttribute("href", link.dataset.enHref);
  });
  localizePage();
  languageSwitch.textContent = "中文";
  languageSwitch.lang = "zh-CN";
  languageSwitch.hreflang = "zh-CN";
  languageSwitch.setAttribute("aria-label", "切换到中文");
}

function updateLanguageLink() {
  const englishPage = languageSwitch.dataset.englishPage;
  const target = new URL(englishPage || window.location.href, window.location.href);
  if (englishPage && ["#benchmarks", "#quickstart"].includes(window.location.hash)) {
    target.hash = window.location.hash;
  }
  if (isEnglish) {
    target.searchParams.delete("lang");
  } else {
    target.searchParams.set("lang", "en");
  }
  languageSwitch.href = target.href;
}

updateLanguageLink();
languageSwitch.addEventListener("click", updateLanguageLink);
window.addEventListener("hashchange", updateLanguageLink);
