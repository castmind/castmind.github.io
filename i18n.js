// English copy keyed by the Chinese text in index.html and its interactive views.
const englishCopy = {
  "中国科学技术大学认知智能全国重点实验室 AGI 研究组推出的开源项目，结合历史序列和外部情境，推演未来变化。": "An open-source project from the AGI Research Group at USTC’s State Key Laboratory of Cognitive Intelligence. It combines historical time series with context about external events to forecast future changes.",
  "主导航": "Main navigation",
  "预测思路": "Forecasting Approach",
  "性能评测": "Performance",
  "行业案例": "Case Studies",
  "关键技术": "Key Technologies",
  "导航菜单": "Navigation menu",
  "情境认知的": "A Context‑Aware ",
  "在 GitHub 查看 CastMind 项目和 Harness": "View the CastMind project and harness on GitHub",
  "仓库": "Repository",
  "在 Hugging Face 查看 CastMind-M1 模型": "View CastMind-M1 on Hugging Face",
  "模型": "Model",
  "在魔搭社区查看 CastMind-M1 模型": "View CastMind-M1 on ModelScope",
  "魔搭社区": "ModelScope",
  "查看行业案例": "View Case Studies",
  "统一评测摘要": "Evaluation summary",
  "CastMind-M1 评测摘要": "CastMind-M1 evaluation summary",
  "四项基准子集": "Across four benchmark subsets",
  "四项基准整体 nMAE": "nMAE across 4 benchmarks",
  "四项基准 nMAE 降幅": "nMAE reduction on 4 benchmarks",
  "能源与电力 MAE 降幅": "MAE reduction in energy and power",
  "整体 nMAE": " · Overall nMAE",
  "对比 Qwen3.5-4B": "vs. Qwen3.5-4B",
  "对比 Chronos-3": "vs. Chronos-3",
  "误差降幅": "Error Reduction",
  "本地运行 →": "Run Locally →",
  "CastMind Harness 交互协议": "CastMind Harness Interaction Protocol",
  "每个候选版本都保留查询依据和调整参数，便于比较不同方案、追溯修改原因或恢复初始预测。": "Each candidate preserves the evidence and parameters behind its adjustments so users can compare options, trace edits, or restore the initial forecast.",
  "协议内容": "Protocol details",
  "工具与参数": "Tools and Parameters",
  "JSON 交互示例": "JSON Examples",
  "接口与操作": "Interfaces and Operations",
  "阶段": "Stage",
  "核心参数": "Key Parameters",
  "作用": "Purpose",
  "查询": "Retrieve",
  "查找相似事件，按事件发生时间对齐历史数据。": "Find similar events and align historical data to their occurrence times.",
  "调整": "Adjust",
  "按比例调整指定时段的预测值。": "Scale forecast values proportionally over a specified interval.",
  "将指定时段的预测值统一增加或减少同一个数。": "Add or subtract a fixed amount from forecast values over a specified interval.",
  "修改单个预测值或组合多项操作，保存调整后的曲线。": "Change a single forecast value or combine several operations, then save the revised forecast.",
  "检查": "Validate",
  "标出超出范围的数值、过大的波动和调整前后的突变。": "Flag out-of-range values, excessive volatility, and abrupt changes around the adjusted interval.",
  "提交与回退": "Commit or Roll Back",
  "选用调整后的曲线或恢复原预测，记录选择的原因。": "Select the adjusted forecast or restore the initial forecast and record the reason.",
  "检索同类活动": "Retrieve Similar Events",
  "生成候选曲线": "Generate a Candidate Forecast",
  "校验约束": "Validate Constraints",
  "提交预测版本": "Commit a Forecast Version",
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
  "围绕电力负荷与光伏功率预测，结合气象和日历情境理解供需波动与出力变化。": "Explore power-load and solar-generation forecasting by relating demand and output changes to weather and calendar context.",
  "气象与气候": "Weather and Climate",
  "农业与农产品": "Agriculture and Agricultural Products",
  "公共安全与应急": "Public Safety and Emergency Response",
  "环境与空气质量": "Environment and Air Quality",
  "云计算与资源运维": "Cloud Computing and Resource Operations",
  "宏观经济与就业": "Macroeconomics and Employment",
  "交通与出行": "Transportation and Mobility",
  "初始预测": "Baseline Forecast",
  "下图对比": "Each chart compares the initial forecast from ",
  "同是周一，促销日能多卖多少？": "How much higher are sales on a Monday with a promotion?",
  "11 月 10 日有促销，17 日没有。初始预测把 17 日的销售额估得更高。结合促销排期后，CastMind 预计 10 日的销售额比 17 日高": "There was a promotion on November 10 and none on November 17. The baseline forecast put sales higher on the 17th. Given the promotion schedule, CastMind forecast sales on the 10th to be higher by ",
  "，实际高出": ", compared with an observed difference of ",
  "。": ".",
  "Rossmann · 28 天销售额": "Rossmann · 28-Day Sales",
  "营业日历还标出了 11 月 19 日周三闭店。当天的销售额预测从 6,189 调整为 0，与实测一致。": "The store calendar also showed that the store was closed on Wednesday, November 19. CastMind revised the sales forecast from 6,189 to 0, matching observed sales.",
  "停车楼白天用电少，夜间预测也要调低吗？": "The parking garage uses less power during the day. Should the overnight forecast drop too?",
  "11 月 23 日至 25 日，停车楼白天的最低负荷都不到 6 千瓦，入夜后又回到 9 千瓦以上。预测 26 日用电时，CastMind 只把": "From November 23 to 25, the garage’s daytime power load fell below 6 kW and rose above 9 kW at night. For November 26, CastMind lowered each forecast value by 0.5 kW only from ",
  "早 8 点到下午 4 点": "8 a.m. through 4 p.m.",
  "的预测各调低 0.5 千瓦。": ".",
  "World2TS · 24 小时用电负荷": "World2TS · 24-Hour Power Load",
  "千瓦": " kW",
  "这 9 个小时的 MAE 从 0.705 降到 0.250 千瓦。如果全天都调低 0.5 千瓦，全天 MAE 反而会升到 0.350 千瓦。": "MAE over those nine hours fell from 0.705 to 0.250 kW. Applying the same 0.5 kW reduction across the full day would have raised full-day MAE to 0.350 kW.",
  "两周后需要多少个云实例？": "How many cloud instances will be needed in two weeks?",
  "预订记录显示，8 月 1 日起预订量将从 19 增至 129。初始预测仍在 2,700 个实例附近波动。CastMind 逐日加大上调幅度，把 8 月 10 日的用量预测从 2,683 个调至": "The booking records showed that reservations would rise from 19 to 129 starting August 1. The baseline forecast stayed around 2,700 instances. CastMind increased its adjustment each day, raising the August 10 forecast from 2,683 to ",
  "2,823 个": "2,823 instances",
  "Cloud Dataset · 14 天云实例用量": "Cloud Dataset · 14-Day Cloud Instance Usage",
  "个": " instances",
  "8 月 10 日实际用到 2,845 个实例。当天低估的数量从 162 个减到 22 个。运维团队可以将逐日预测与可用容量对照，判断哪天需要扩容。": "Actual usage on August 10 was 2,845 instances. The shortfall in the forecast fell from 162 to 22 instances. Operations teams can compare daily forecasts with available capacity to decide when to scale up.",
  "在本地接入门店销量预测流程": "Run Store Sales Forecasting Locally",
  "用 CastMind-M1 推演电力负荷": "Forecast Electricity Load with CastMind-M1",
  "通过 vLLM 启动模型，再用 CastMind Harness 处理负荷历史和天气、节庆情境，比较模型调整前后的 24 小时预测。": "Serve CastMind-M1 with vLLM, then use the CastMind Harness to forecast 24 hours of electricity load from its history and weather and festival context.",
  "示例采用公开 CiK 电力负荷任务。邻近城市的节庆不影响目标城市，目标城市热浪只影响预测期中的一个小时。完整历史、Chronos-3 Base 初始预测与测试实测值均随脚本提供，运行时无需下载数据。测试实测值仅在预测完成后用于对照和计算误差。需 Python 3.11 及可运行 CastMind-M1 的 GPU 环境。": "This example uses a public CiK electricity-load task. A festival in nearby cities does not affect the target city, while a heat wave affects one hour of its forecast. The script includes the full history, Chronos-3 Base initial forecast, and test observations, so no data download is needed. Test observations are used only after inference to compare forecasts and compute errors. Python 3.11 and a GPU that can serve CastMind-M1 are required.",
  "1. 安装 Harness": "1. Install Harness",
  "3. 运行预测": "3. Run Forecast",
  "4. 完整 Python 代码": "4. Full Python Example",
  "评测参考": "Evaluation reference",
  "该案例的公开 step51 评测中，CastMind-M1 的 24 小时 MAE 为 2.6830 kW，Chronos-3 Base 为 10.5565 kW。示例会打印当前本地运行得到的逐小时预测与 MAE，结果可能随模型服务版本和推理设置变化。": "In the public step51 evaluation for this case, CastMind-M1 achieved a 24-hour MAE of 2.6830 kW, compared with 10.5565 kW for Chronos-3 Base. The example prints hourly forecasts and the MAE from the current local run. Results can vary with the model-serving version and inference settings.",
  "Harness 示例源码 ↗": "Harness examples ↗",
  "Hugging Face 权重 ↗": "Weights on Hugging Face ↗",
  "魔搭社区权重 ↗": "Weights on ModelScope ↗",
  "下载完整 Python 示例": "Download the full Python example",
  "完整示例无法加载，请使用上方下载链接。": "The full example could not be loaded. Use the download link above.",
  "用 vLLM 在本地启动 CastMind-M1，再通过 Harness 传入近 30 天的日销量、促销排期和往期活动记录。补货系统可以读取逐日销量预测，店长也可以查看每次调整的日期、幅度和原因。": "Start CastMind-M1 locally with vLLM, then pass the past 30 days of daily sales, the promotion schedule, and records of past events through the Harness. Replenishment systems can read the daily forecasts, and store managers can see when, by how much, and why each forecast was adjusted.",
  "1. 安装": "1. Install",
  "2. 启动模型": "2. Start the Model",
  "3. 接口示例": "3. API Example",
  "复制代码": "Copy Code",
  "如果初始预测已经包含促销带来的销量增长，再上调一次就会高估需求。训练时，CastMind 会比较不同方案与实测值的差距，学习什么时候该调整，什么时候该保留原预测。": "If the baseline forecast already reflects the lift from a promotion, raising it again overestimates demand. During training, CastMind compares how far candidate forecasts are from observed values to learn when to adjust the baseline and when to keep it.",
  "CastMind-M1 训练流程。认知推演 Harness 构建训练数据，用于监督微调和可验证奖励强化学习。": "CastMind-M1 training workflow. The cognitive forecasting harness builds training data for supervised fine-tuning and reinforcement learning with verifiable rewards.",
  "相关论文": "Related Papers",
  "大模型时序预测": "LLMs for Time-Series Forecasting",
  "将时间、历史数值和事件描述放在一起，研究分步分析这些信息能否让大模型预测得更准。": "TimeReasoner studies whether reasoning step by step over historical values, timestamps, and event descriptions improves forecasts.",
  "多轮交互强化学习框架": "Multi-Turn Interactive Reinforcement Learning",
  "记录模型每一轮调用的工具和返回结果，训练模型根据已有结果选择下一步操作。": "Agent-R1 records tool calls and results at each turn and trains the model to choose its next action based on those results.",
  "情境感知岩性预测": "Context-Aware Lithology Prediction",
  "模型结合测井曲线与邻近地层信息，选择合适的分析工具，判断目标地层的岩石类型。": "GeoMind combines well logs with information about nearby strata and selects analysis tools to identify the rock type of the target formation.",
  "动作级策略优化": "Action-Level Policy Optimization",
  "用价值模型估计每一步操作对最终结果的贡献，再以完整操作为单位训练模型。": "CAPO uses a value model to estimate how much each action contributes to the outcome, then trains on complete actions.",
  "智能体时序预测": "Agentic Time-Series Forecasting",
  "通过轨迹蒸馏和带结构化记忆的多轮强化学习，训练模型调用工具并逐步修正预测。": "Cast-R1 uses trajectory distillation and multi-turn reinforcement learning with structured memory to train models to use tools and refine forecasts.",
  "交互式时序预测": "Interactive Time-Series Forecasting",
  "结合时序特征、领域知识、情境与相似案例，通过分析、预测和反思逐步修正结果。": "AlphaCast combines time-series features, domain knowledge, context, and similar cases to refine forecasts through analysis and reflection.",
  "情境感知评测基准": "Context-Aware Evaluation Benchmark",
  "提供带外部情境的数据和统一工具环境，评估预测结果、交互过程及资源效率。": "CastWorld provides context-rich data and a shared tool environment to evaluate forecast quality, interaction steps, and resource efficiency.",
  "人机协同时序预测": "Human-in-the-Loop Time-Series Forecasting",
  "结合用户反馈、情境检索和工具调用，验证并修正预测，同时记录关键依据。": "CastClaw uses user feedback, context retrieval, and tools to verify and revise forecasts while recording the evidence behind them.",
  "返回顶部 ↑": "Back to Top ↑",
  "参考往期同类促销的销量涨幅，将活动期间的预测上调 26%": "Raise the forecast by 26% during the promotion, based on sales lifts from comparable past promotions",
  "往期活动结束后销量会回落两天，将这两天的预测下调 9%": "Lower the forecast by 9% for the two days after the promotion, when sales typically fall back",
  "交互示例 JSON": "JSON interaction example",
  "在 CastMind Harness 源码根目录安装": "Install from the root of the CastMind Harness repository",
  "将模型路径替换为本地权重目录": "Replace the model path with your local weights directory",
  "Python 接口示意": "Example Python API call",
  "近 30 天日销量、促销排期、往期活动记录": "Daily sales for the past 30 days, promotion schedule, and past promotions",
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
  "星思CastMind — 情境认知的时序推演基础模型": "星思CastMind — A Context-Aware Foundation Model for Time-Series Reasoning",
  "首页": "Home",
  "模型家族": "Model Family",
  "时序推演基础模型": "Foundation Model for Time‑Series Reasoning",
  "情境认知驱动的时间序列预测": "Context-Aware Time Series Forecasting",
  "情境认知": "Context awareness",
  "帮助模型判断历史规律是否仍然适用。同样是用电负荷回落，设备检修和天气转凉可能对应不同的恢复走势。": " helps the model judge whether historical patterns still apply. Power demand may recover differently after a drop caused by maintenance or cooler weather.",
  "模型以": "The model uses ",
  "表征趋势、周期、状态变化与外部情境，调用工具获取证据、检验假设，并根据反馈修正预测。": " to represent trends, cycles, regime shifts, and external context. It gathers evidence with tools, tests hypotheses, and revises forecasts based on feedback.",
  "CastMind-M1 架构图。模型融合历史时序、外部情境与领域知识，输出推理依据和数值预测。": "CastMind-M1 architecture. The model combines historical time series, external context, and domain knowledge to produce reasoning evidence and numerical forecasts.",
  "规划": "Plan",
  "验证": "Verify",
  "查看 Harness 交互协议": "View the Harness Interaction Protocol",
  "从多模态语义理解，到慢思考认知推理，再到智能体自主交互": "From multimodal understanding to deliberate reasoning and autonomous interaction",
  "通用时序基础模型": "General-purpose time-series foundation model",
  "· 感知模式，学习规律": " · Recognize patterns and learn dynamics",
  "时序曲线示意": "Illustrative time-series curve",
  "从历史观测与多模态上下文中学习通用表征，理解趋势、周期、突变与状态切换，建立时序世界模型的基础能力。": "Learn general representations from historical observations and multimodal context. Capture trends, cycles, abrupt changes, and regime shifts as building blocks for a time-series world model.",
  "单变量、多变量与多尺度建模": "Univariate, multivariate, and multiscale modeling",
  "预测、插补、分类与异常检测": "Forecasting, imputation, classification, and anomaly detection",
  "跨领域 / 跨频率泛化与上下文对齐": "Generalization across domains and sampling frequencies, with context alignment",
  "分布预测与不确定性刻画": "Probabilistic forecasting and uncertainty characterization",
  "能力目标": "Objective",
  "学规律，形成通用时序认知": "Learn generalizable time-series patterns",
  "时序推理基础模型": "Time-series reasoning foundation model",
  "· 依据证据，推演变化": " · Reason about change from evidence",
  "推理流程依次为证据、假设、推演和验证": "Reasoning workflow: evidence, hypothesis, projection, and verification",
  "证据": "Evidence",
  "假设": "Hypothesis",
  "推演": "Project",
  "面向极端天气、节假日与结构变化等复杂情境，结合状态、规律与证据推演未来，并在验证中修正判断。": "Reason about future trajectories in complex settings such as extreme weather, holidays, and structural changes. Combine system state, learned patterns, and evidence, and revise judgments through verification.",
  "时序、上下文与演化规律推理": "Reasoning over time series, context, and system dynamics",
  "证据获取、假设形成与多步推演": "Evidence gathering, hypothesis formation, and multi-step reasoning",
  "快慢思考与测试时推理": "Fast and deliberate reasoning, with test-time reasoning",
  "不确定性推理与反思修正": "Reasoning under uncertainty and reflective revision",
  "用规律与证据解决复杂实例": "Solve complex cases using patterns and evidence",
  "自主时序智能模型": "Agentic time-series model",
  "· 自主行动，完成任务": " · Act autonomously to complete tasks",
  "自主交互由规划、工具、记忆和验证构成": "Autonomous interaction combines planning, tools, memory, and verification",
  "工具": "Tools",
  "记忆 · 验证": "Memory · Verify",
  "围绕复杂预测任务自主选择下一步行动，主动获取证据、调用工具并协同模型，通过迭代验证支持预测与决策。": "Choose the next action for complex forecasting tasks. Gather evidence, call tools, and coordinate models, using iterative verification to support forecasts and decisions.",
  "规划、工具调用与上下文获取": "Planning, tool calls, and context retrieval",
  "历史检索、记忆与多智能体 / 模型协作": "Historical retrieval, memory, and collaboration across agents or models",
  "迭代预测、验证与反思": "Iterative forecasting, verification, and reflection",
  "自主停止与决策支持": "Autonomous stopping and decision support",
  "自主行动，完成预测决策任务": "Act autonomously on forecasting and decision tasks",
  "共享运行与进化底座": "Shared runtime for model evolution",
  "贯穿 Base、Reasoner 与 Agentic，连接模型、数据、知识、工具与环境。": "Supports Base, Reasoner, and Agentic by connecting models, data, knowledge, tools, and environments.",
  "了解运行架构 →": "Explore the Runtime →",
  "在四项基准上比较 CastMind-M1 与三类基线的 nMAE。": "Compare the nMAE of CastMind-M1 and three types of baselines across four benchmarks.",
  "CastMind-M1 的通用评测和分行业评测采用 nMAE，能源与电力专项评测采用 MAE。": "We report nMAE for CastMind-M1 across general benchmarks and selected industries, and MAE for the energy and power evaluation.",
  "CastMind-M1 · 能源与电力": "CastMind-M1 · Energy and Power",
  "在全部样本上，CastMind-M1 的 MAE 为 0.3932，是表列方案中最低的结果。分基准结果与各方法对照如下。": "Across all samples, CastMind-M1 achieves the lowest MAE among the listed methods at 0.3932. Results by benchmark are compared below.",
  "全部样本与六项 Benchmark": "All samples and six benchmarks",
  "全部样本": "All Samples",
  "展开查看完整基线对照": "Expand to view the full baseline comparison",
  "CastMind-M1 与各基线在能源与电力全部样本及六项 Benchmark 上的 MAE，可横向滚动": "Energy and power MAE for CastMind-M1 and baselines across all samples and six benchmarks. Scroll horizontally to see all columns.",
  "能源与电力任务各预测方案的 MAE": "MAE of forecasting methods on energy and power tasks",
  "预测方案": "Forecasting Method",
  "综合预测性能评估": "Overall Forecasting Performance",
  "行业预测性能评估": "Forecasting Performance by Industry",
  "CastMind-M1 与各基线的 nMAE 对照": "nMAE for CastMind-M1 and Baselines",
  "CastMind-M1 基于 Qwen3.5-4B 微调，评测以 Qwen3.5-4B 作为同底座基线，并纳入大模型推理和时序预测两类基线。": "CastMind-M1 was fine-tuned from Qwen3.5-4B. The evaluation uses Qwen3.5-4B as the base-model baseline and also includes LLM reasoning and time-series forecasting baselines.",
  "评测角色": "Evaluation Role",
  "本项目模型": "Proposed Model",
  "同底座基线": "Base Model",
  "大模型推理基线": "LLM Reasoning Baseline",
  "时序预测基线": "Time-Series Forecasting Baseline",
  "面向复杂世界的时序智能": "Temporal Intelligence for a Complex World",
  "以跨领域泛化为目标，探索多样场景中的状态认知、预测与决策支持。": "We aim to generalize across domains by exploring state understanding, forecasting, and decision support in diverse settings.",
  "能源电力": "Energy & Power",
  "连接负荷、气象与日历信息，理解供需波动与周期变化。": "Combine power load, weather, and calendar information to understand fluctuations and recurring patterns in supply and demand.",
  "设备运维": "Equipment Operations & Maintenance",
  "从传感器与运行记录中发现异常，追踪设备状态演化。": "Detect anomalies in sensor readings and operating logs, and track changes in equipment condition.",
  "科学发现": "Scientific Discovery",
  "面向观测与实验序列，探索复杂系统中的动态规律。": "Use observation and experimental time series to investigate how complex systems evolve.",
  "的初始预测、CastMind 调整后的预测和实测值。": " with the forecast adjusted by CastMind and the observed values.",
  "商贸零售": "Retail",
  "云计算服务": "Cloud Services",
  "中国科学技术大学": "University of Science and Technology of China",
  "认知智能全国重点实验室": "State Key Laboratory of Cognitive Intelligence",
  "AGI 研究组": "AGI Research Group",
  "如果您对 CastMind 有任何问题或建议，欢迎随时联系我们。": "If you have any questions or feedback about CastMind, please feel free to reach out.",
  "致谢：": "Acknowledgments: ",
  "感谢华为2012实验室、华为昇腾提供算力支撑。": "We thank Huawei 2012 Laboratories and Huawei Ascend for providing computing resources."
};

const isEnglish = new URL(window.location.href).searchParams.get("lang") === "en";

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
    ["meta[name='description'], meta[property='og:title'], meta[property='og:description']", "content"]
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
  localizePage();
  languageSwitch.textContent = "中文";
  languageSwitch.lang = "zh-CN";
  languageSwitch.hreflang = "zh-CN";
  languageSwitch.setAttribute("aria-label", "切换到中文");
}

function updateLanguageLink() {
  const target = new URL(window.location.href);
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
