const TRACKS = {
  security: {
    label: "信息安全运营",
    strong: ["安全运营", "安全工程师", "应急响应", "告警", "日志", "态势感知", "漏洞", "SOC", "SIEM", "蓝队", "威胁", "护网"],
    weak: ["信息安全", "网络安全", "安全", "运维", "监控", "渗透", "等保", "风险"]
  },
  aiProduct: {
    label: "AI产品经理/产品运营",
    strong: ["AI产品经理", "AI 产品经理", "AIGC产品", "AIGC 产品", "大模型产品", "大模型 产品", "产品经理", "产品运营", "AI运营", "AI 运营", "智能体", "Agent", "LLM", "提示词"],
    weak: ["AI", "AIGC", "大模型", "运营", "产品", "数据分析", "用户研究", "需求", "竞品", "内容", "增长", "SaaS"]
  },
  productSecurity: {
    label: "产品安全交叉岗",
    strong: ["安全产品经理", "安全 产品经理", "数据安全产品", "数据安全 产品", "大模型安全", "AI安全", "AI 安全", "安全运营产品", "风控产品", "权限产品", "合规产品", "隐私计算", "内容安全产品", "业务安全产品"],
    weak: ["产品", "安全", "风控", "合规", "权限", "隐私", "治理", "策略", "平台", "规则", "风险", "接口", "API"]
  }
};

const BIG_COMPANY_KEYWORDS = [
  "腾讯", "阿里", "字节", "抖音", "火山引擎", "百度", "美团", "京东", "华为", "小米", "网易", "快手", "小红书", "蚂蚁", "滴滴", "拼多多", "携程", "B站", "哔哩哔哩",
  "Microsoft", "微软", "Amazon", "亚马逊", "Google", "谷歌", "Apple", "Meta", "Shopee", "TikTok",
  "奇安信", "深信服", "绿盟", "安恒", "启明星辰", "天融信", "360", "新华三", "H3C",
  "商汤", "旷视", "科大讯飞", "MiniMax", "智谱", "月之暗面", "Kimi", "百川", "零一万物", "阶跃星辰", "面壁智能"
];

const AI_PROSPECT_SIGNALS = [
  { keyword: "大模型", score: 5, reason: "大模型核心方向" },
  { keyword: "AIGC", score: 4, reason: "AIGC产品方向" },
  { keyword: "智能体", score: 4, reason: "Agent方向" },
  { keyword: "Agent", score: 4, reason: "Agent方向" },
  { keyword: "AI产品经理", score: 5, reason: "AI PM核心岗" },
  { keyword: "AI 产品经理", score: 5, reason: "AI PM核心岗" },
  { keyword: "产品经理", score: 3, reason: "产品经理路径" },
  { keyword: "商业化", score: 3, reason: "商业化空间" },
  { keyword: "增长", score: 2, reason: "增长能力可迁移" },
  { keyword: "数据分析", score: 2, reason: "数据驱动" },
  { keyword: "用户研究", score: 2, reason: "用户洞察" },
  { keyword: "B端", score: 2, reason: "B端壁垒" },
  { keyword: "SaaS", score: 2, reason: "SaaS产品经验" },
  { keyword: "出海", score: 3, reason: "出海机会" }
];

const JD_FOCUS_RULES = [
  { id: "growth", label: "增长/数据", keywords: ["增长", "转化", "留存", "拉新", "数据分析", "指标", "A/B", "漏斗"], line: "我比较重视用数据验证产品效果，过往也做过用户反馈、体验评测和指标复盘，能围绕增长目标持续优化产品表现。" },
  { id: "evaluation", label: "AI评测", keywords: ["评测", "测试", "效果", "质量", "标注", "多模态", "TTS", "MOS", "模型"], line: "我有 AI 效果评测和质量验证经历，做过数字人多模态模型、情感化 TTS 评测和 SaaS 全链路测试，能把模型效果和产品体验连接起来。" },
  { id: "rag", label: "RAG/知识库", keywords: ["RAG", "知识库", "智能问答", "文档问答", "检索", "向量", "Prompt", "LangChain", "LlamaIndex"], line: "我独立做过 RAG 智能文档问答系统，对知识库、检索增强、重排序和问答效果评测比较熟悉，能理解大模型应用从工程到体验的落地细节。" },
  { id: "requirement", label: "需求/产品设计", keywords: ["需求", "原型", "PRD", "竞品", "用户研究", "产品设计", "产品规划"], line: "我希望在产品岗位中发挥技术理解和需求拆解能力，能把复杂技术问题转化为清晰的产品方案、评测指标和推进路径。" },
  { id: "permission", label: "权限/API治理", keywords: ["权限", "接口", "API", "准入", "治理", "矩阵", "IDOR", "未授权"], line: "我在顺丰科技参与过大模型智能体 API 安全准入和权限治理，对接口风险、权限矩阵和跨业务方推进有真实项目经验。" },
  { id: "risk", label: "风控/合规", keywords: ["风控", "合规", "隐私", "风险", "策略", "审核", "内容安全", "业务安全"], line: "我对风控、合规和内容安全这类岗位很感兴趣，优势在于能同时理解产品策略、用户体验和安全风险边界。" },
  { id: "soc", label: "安全运营", keywords: ["告警", "日志", "SOC", "SIEM", "态势感知", "应急响应", "漏洞运营", "威胁"], line: "我有安全运营相关实习经历，熟悉告警研判、漏洞治理、防御基线和跨部门协同，能较快适应真实业务环境下的安全运营工作。" },
  { id: "attackDefense", label: "攻防实践", keywords: ["渗透", "攻防", "红队", "蓝队", "护网", "加固", "流量分析", "Wireshark", "Burp", "Nmap"], line: "我也做过网络攻防实战，覆盖漏洞验证、攻击链复现、流量分析和防御加固，能从攻防两侧理解安全问题。" }
];

const COMPANY_CONTEXT_RULES = [
  { type: "平台型大厂", keywords: ["京东", "美团", "阿里", "腾讯", "字节", "抖音", "百度", "快手", "小红书", "拼多多", "网易", "携程"], line: "也很期待在平台型业务中学习成熟的产品方法和协作机制，参与更复杂、更高并发的真实业务场景。" },
  { type: "安全厂商", keywords: ["奇安信", "深信服", "绿盟", "安恒", "启明星辰", "天融信", "360", "新华三", "H3C"], line: "也很希望在安全能力更体系化的团队里继续打磨基本功，把安全理解沉淀为可落地的产品或运营能力。" },
  { type: "AI公司", keywords: ["商汤", "旷视", "科大讯飞", "MiniMax", "智谱", "月之暗面", "Kimi", "百川", "零一万物", "阶跃星辰", "面壁智能"], line: "也很期待在 AI 或大模型业务一线继续深入产品评测、RAG 应用、Prompt 和模型安全边界等方向。" },
  { type: "物流/供应链科技", keywords: ["京东", "顺丰", "菜鸟", "物流", "供应链", "零售"], line: "我对零售、物流和供应链这类真实业务场景也很感兴趣，过往接口治理和 AI 产品测试经历能帮助我更快理解复杂业务链路。" },
  { type: "SaaS/企业服务", keywords: ["SaaS", "企业服务", "B端", "B 端", "协同", "CRM", "ERP"], line: "我做过 SaaS 全链路测试和企业知识问答系统，对 B 端产品的稳定性、权限体系和交付体验有一定理解。" }
];

const DEFAULTS = {
  name: "",
  school: "吉林大学 网络空间安全专业 2027届",
  candidateProfile: "985 本科",
  securityHighlights: "曾在顺丰科技做信息安全运营，参与大模型智能体生态 API 安全准入，覆盖 2900+ 核心接口和 132 个业务方；熟悉漏洞治理、权限矩阵、IDOR/未授权访问防御基线、日志与流量分析。",
  aiHighlights: "做过 AI 算法测试/产品运营实习，参与数字人多模态驱动模型、情感化 TTS 评测和 SaaS 全链路测试；独立开发过 RAG 智能文档问答系统，熟悉大模型产品体验、检索增强、Prompt 工程和数据评测。",
  cities: "",
  dailyLimit: 30
};

const RESUME_PROFILES = {
  productSecurity: {
    label: "产品安全交叉",
    triggers: ["安全产品经理", "安全 产品经理", "数据安全产品", "大模型安全", "AI安全", "AI 安全", "风控产品", "权限产品", "合规产品", "内容安全产品", "业务安全产品", "API安全", "接口安全"],
    pitch: "这个方向我会把它理解成产品能力和安全能力的交叉岗位。我是吉林大学网络空间安全本科，既做过顺丰科技大模型智能体生态 API 安全准入，覆盖 2900+ 核心接口和 132 个业务方，也做过 AI 算法测试/产品运营实习和 RAG 智能文档问答系统。",
    hook: "针对这类岗位，我能一边理解产品需求、用户体验和数据指标，一边从权限、接口、风控、合规和大模型安全边界去判断方案是否可靠。"
  },
  aiPm: {
    label: "AI 产品经理",
    triggers: ["AI产品经理", "AI 产品经理", "大模型产品", "AIGC产品", "智能体产品", "产品经理", "需求分析", "产品规划", "原型", "PRD", "用户研究", "商业化"],
    pitch: "我更希望把自己定位成懂 AI 技术落地的产品候选人：做过数字人多模态模型测试与产品运营，参与 SaaS 从原型到交付的全链路验证；也独立开发过 RAG 智能文档问答系统，理解大模型产品从需求拆解、检索准确率、评测指标到用户体验的落地链路。",
    hook: "针对这个岗位，我会重点发挥产品分析、需求理解、AI 应用评测和跨团队沟通能力；同时我的网络安全背景能帮助我在数据权限、接口风险和合规边界上多一层判断。"
  },
  aiOps: {
    label: "AI 产品运营",
    triggers: ["产品运营", "AI运营", "AI 运营", "AIGC运营", "内容运营", "用户运营", "增长", "数据运营", "活动运营", "社群"],
    pitch: "我更适合偏 AI 产品运营和体验优化的岗位：做过 AI 算法测试/产品运营实习，负责数字人多模态驱动模型效果验证、情感化 TTS 多语言评测和 SaaS 全链路测试；通过系统化评测推动数字人交互真实感 MOS 提升 15%。",
    hook: "针对这个岗位，我会重点发挥用户反馈分析、产品体验评测、内容/场景测试和数据复盘能力；同时我的安全与工程背景能让我更好理解 AI 产品背后的系统稳定性和风险边界。"
  },
  rag: {
    label: "RAG / 大模型应用",
    triggers: ["RAG", "知识库", "智能问答", "文档问答", "检索增强", "LangChain", "LlamaIndex", "向量", "Prompt", "知识管理"],
    pitch: "我对大模型应用落地比较熟悉：独立开发过 RAG 智能文档问答系统，针对安全文档和运营报告做混合检索、重排序和异步入库优化，支撑千级文档管理，Top-5 相关文档检索准确率提升 25%。",
    hook: "针对这个岗位，我会重点发挥 RAG、知识库、Prompt、评测和工程实现理解；同时安全运营经历让我更关注企业知识权限、数据安全和结果可靠性。"
  },
  securityOps: {
    label: "安全运营",
    triggers: ["安全运营", "SOC", "SIEM", "告警", "日志", "威胁", "应急响应", "漏洞运营", "安全分析", "态势感知", "蓝队"],
    pitch: "我更匹配安全运营方向：曾在顺丰科技做信息安全运营，参与大模型智能体生态 API 安全准入，结合自动化扫描与人工复核梳理 2900+ 核心接口风险，并协同 132 个业务方推进治理。",
    hook: "针对这个岗位，我会重点发挥告警研判、漏洞治理、权限矩阵、跨部门协同和防御基线建设能力；同时我的 AI 产品和 RAG 项目经历能帮助我理解业务系统与大模型场景，不只停留在单点安全问题上。"
  },
  securityAttackDefense: {
    label: "攻防 / 安全工程",
    triggers: ["渗透", "攻防", "红队", "蓝队", "护网", "漏洞", "Web安全", "内网", "加固", "Burp", "Nmap", "Wireshark", "Metasploit"],
    pitch: "我对攻防和安全工程也有系统实践：做过多轮网络攻防实战，覆盖信息收集、SUID 提权、ARP 欺骗、弱口令治理、FTP 到 FTPS 升级和 Wireshark 流量分析；也熟悉 Burpsuite、Nmap、Metasploit、Snort、OSSEC。",
    hook: "针对这个岗位，我会重点发挥漏洞验证、攻击链复现、流量分析和防御加固能力；同时我的 AI 产品经历能帮助我在新型 AI 应用和智能体场景下看见更多业务风险。"
  }
};

const COMPLEMENT_LINES = {
  aiProduct: "我的优势不是只做纯运营或纯产品，而是能把 AI 技术理解、产品体验、数据评测和安全意识结合起来，适合做需要跨技术、产品和业务协同的 AI 产品岗位。",
  security: "我的优势不是只做单点漏洞或单纯执行，而是能把安全运营、攻防理解、业务协同和 AI 场景认知结合起来，适合做贴近业务系统的新型安全运营岗位。",
  productSecurity: "我的优势是复合背景比较贴合这个交叉方向：能用产品视角拆需求和指标，也能用安全视角看权限、接口、数据和 AI 场景风险。"
};

let state = {
  settings: DEFAULTS,
  jobs: []
};

init();

async function init() {
  state.settings = await chrome.storage.sync.get(DEFAULTS);
  mountPanel();
}

function mountPanel() {
  if (document.getElementById("boss-autopitch-panel")) return;

  const panel = document.createElement("aside");
  panel.id = "boss-autopitch-panel";
  panel.innerHTML = `
    <div class="bap-header">
      <div class="bap-title">Boss AutoPitch</div>
      <div class="bap-actions">
        <button class="bap-btn bap-btn-primary" data-action="scan">扫描岗位</button>
        <button class="bap-btn" data-action="hide">隐藏</button>
      </div>
    </div>
    <div class="bap-summary">等待扫描当前页面岗位。</div>
    <div class="bap-list"></div>
  `;
  document.documentElement.appendChild(panel);

  panel.addEventListener("click", handlePanelClick);
}

function handlePanelClick(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "scan") scanAndRender();
  if (action === "hide") document.getElementById("boss-autopitch-panel")?.remove();
  if (action === "copy") copyMessage(Number(button.dataset.index));
  if (action === "fill") fillMessage(Number(button.dataset.index));
  if (action === "open") state.jobs[Number(button.dataset.index)]?.node?.scrollIntoView({ block: "center" });
}

function scanAndRender() {
  state.jobs = scanJobs()
    .map(enrichJob)
    .filter((job) => job.bestScore >= 2 || job.companyScore >= 5)
    .sort(compareJobs)
    .slice(0, state.settings.dailyLimit || 30);
  render();
}

function compareJobs(a, b) {
  if (a.bestTrack === "aiProduct" && b.bestTrack === "aiProduct") {
    return b.prospectScore - a.prospectScore || b.companyScore - a.companyScore || b.salaryScore - a.salaryScore || b.bestScore - a.bestScore;
  }
  if (a.bestTrack === "productSecurity" && b.bestTrack === "productSecurity") {
    return b.companyScore - a.companyScore || b.prospectScore - a.prospectScore || b.salaryScore - a.salaryScore || b.bestScore - a.bestScore;
  }
  return b.rankScore - a.rankScore;
}

function scanJobs() {
  const conversationJobs = scanConversationJobs();
  const visibleJobs = scanVisiblePageJobs();
  const selectors = [
    ".job-card-wrapper",
    ".job-card-body",
    ".job-primary",
    ".job-list-box li",
    ".job-list li",
    "[ka*='job_list']"
  ];
  const nodes = uniqueNodes(selectors.flatMap((selector) => Array.from(document.querySelectorAll(selector))));
  const listJobs = nodes
    .map((node) => parseJobNode(node))
    .filter((job) => job.title && job.text.length > 24);
  return dedupeJobs([...conversationJobs, ...visibleJobs, ...listJobs]);
}

function uniqueNodes(nodes) {
  const seen = new Set();
  return nodes.filter((node) => {
    if (seen.has(node)) return false;
    seen.add(node);
    return true;
  });
}

function parseJobNode(node) {
  const text = normalize(node.innerText || node.textContent || "");
  const titleNode = node.querySelector(".job-name, .job-title, [class*='job-name'], [class*='job-title'], a");
  const companyNode = node.querySelector(".company-name, [class*='company-name'], [class*='brand-name']");
  const salaryNode = node.querySelector(".salary, .red, [class*='salary']");
  const link = node.querySelector("a[href*='/job_detail/'], a[href*='/gongsi/'], a[href]");

  const title = normalize(titleNode?.innerText || guessTitle(text));
  const salary = normalize(salaryNode?.innerText || extractSalary(text));
  return {
    node,
    title,
    company: normalize(companyNode?.innerText || guessCompany(text)),
    salary,
    salaryMid: parseSalaryMid(salary),
    url: link ? new URL(link.getAttribute("href"), location.href).href : "",
    text
  };
}

function scanConversationJobs() {
  const triggers = Array.from(document.querySelectorAll("a, button, span, div"))
    .filter((node) => normalize(node.innerText || node.textContent || "").includes("查看职位"));
  const containers = uniqueNodes(triggers.map(findJobSummaryContainer).filter(Boolean));
  return containers.map(parseConversationJob).filter((job) => job.title);
}

function findJobSummaryContainer(node) {
  let current = node;
  while (current && current !== document.body) {
    const text = normalize(current.innerText || current.textContent || "");
    if (text.includes("查看职位") && /(\d+\s*[-~至]\s*\d+\s*(?:元\/天|[Kk]|千|万))/.test(text) && text.length < 500) {
      return current;
    }
    current = current.parentElement;
  }
  return null;
}

function parseConversationJob(node) {
  const text = normalize(node.innerText || node.textContent || "");
  const lines = (node.innerText || node.textContent || "")
    .split(/\n+/)
    .map(normalize)
    .filter(Boolean);
  const salary = extractSalary(text);
  const titleLine = lines.find((line) => /ai\s*产品|AI\s*产品|AIGC|大模型|产品经理|产品运营|安全运营|信息安全|网络安全|SOC/i.test(line)) || guessTitle(text);
  const title = cleanJobTitle(titleLine, salary);
  const company = guessCompany(lines.join("\n"));
  return {
    node,
    title,
    company,
    salary,
    salaryMid: parseSalaryMid(salary),
    url: "",
    text: [title, company, salary, text].filter(Boolean).join(" ")
  };
}

function scanVisiblePageJobs() {
  const bodyText = document.body?.innerText || "";
  const lines = bodyText
    .split(/\n+/)
    .map(normalize)
    .filter(Boolean)
    .slice(0, 120);
  const salaryIndex = lines.findIndex((line) => extractSalary(line));
  if (salaryIndex === -1) return [];

  const salary = extractSalary(lines[salaryIndex]);
  const titleLine = findNearbyTitleLine(lines, salaryIndex, salary);
  const title = cleanJobTitle(titleLine, salary);
  if (!title || title.length > 40) return [];

  const company = findNearbyCompany(lines, salaryIndex);
  const visibleText = lines.slice(Math.max(0, salaryIndex - 8), Math.min(lines.length, salaryIndex + 12)).join(" ");
  return [{
    node: document.body,
    title,
    company,
    salary,
    salaryMid: parseSalaryMid(salary),
    url: location.href,
    text: [title, company, salary, visibleText].filter(Boolean).join(" ")
  }];
}

function findNearbyTitleLine(lines, salaryIndex, salary) {
  const candidates = lines.slice(Math.max(0, salaryIndex - 5), Math.min(lines.length, salaryIndex + 3));
  return candidates.find((line) => isLikelyJobTitle(line, salary)) || lines[salaryIndex];
}

function isLikelyJobTitle(line, salary) {
  const cleaned = cleanJobTitle(line, salary);
  if (!cleaned || cleaned.length > 40) return false;
  if (/招聘者|查看职位|发简历|换电话|换微信|竞争者|更多|送达|已读|沟通|消息/.test(cleaned)) return false;
  return /ai\s*产品|AI\s*产品|AIGC|大模型|产品经理|产品运营|安全运营|信息安全|网络安全|SOC|应急响应|漏洞|运营|产品/i.test(cleaned);
}

function findNearbyCompany(lines, salaryIndex) {
  const candidates = lines.slice(Math.max(0, salaryIndex - 8), Math.min(lines.length, salaryIndex + 2));
  const companyLine = candidates.find((line) => /集团|公司|科技|京东|腾讯|阿里|字节|百度|美团|华为|小米|网易|快手|小红书|蚂蚁|顺丰|奇安信|深信服/.test(line));
  if (!companyLine) return "";
  return normalize(companyLine.replace(/招聘者|更多|查看职位/g, " ").split(/\s+/).find((part) => /集团|公司|科技|京东|腾讯|阿里|字节|百度|美团|华为|小米|网易|快手|小红书|蚂蚁|顺丰|奇安信|深信服/.test(part)) || companyLine);
}

function cleanJobTitle(value, salary) {
  return normalize(value)
    .replace(salary, "")
    .replace(/\b(北京|上海|深圳|广州|杭州|南京|成都|武汉|西安|苏州|天津|重庆|远程)\b/g, "")
    .replace(/查看职位/g, "")
    .trim();
}

function dedupeJobs(jobs) {
  const seen = new Set();
  return jobs.filter((job) => {
    const key = `${job.title}|${job.company}|${job.salary}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function enrichJob(job) {
  const security = scoreTrack(job.text, TRACKS.security);
  const aiProduct = scoreTrack(job.text, TRACKS.aiProduct);
  const productSecurity = scoreTrack(job.text, TRACKS.productSecurity);
  const bestTrack = chooseBestTrack(job, security, aiProduct, productSecurity);
  const best = bestTrack === "security" ? security : bestTrack === "productSecurity" ? productSecurity : aiProduct;
  const company = scoreCompany(job);
  const prospect = scoreProspect(job, bestTrack);
  const salaryScore = scoreSalary(job.salaryMid);
  const rankScore = best.score + company.score * 2 + prospect.score + salaryScore;
  const resumeProfile = selectResumeProfile(job, bestTrack);
  const jdFocus = analyzeJdFocus(job);
  const companyContext = analyzeCompanyContext(job);

  return {
    ...job,
    scores: { security, aiProduct, productSecurity },
    bestTrack,
    bestScore: best.score,
    companyScore: company.score,
    companyTier: company.tier,
    companyReasons: company.matches,
    prospectScore: prospect.score,
    prospectReasons: prospect.reasons,
    salaryScore,
    rankScore,
    resumeProfileLabel: resumeProfile.label,
    jdFocus,
    companyContext,
    reasons: [...best.matches, ...company.matches, ...prospect.reasons, jdFocus.label, companyContext.type, resumeProfile.label].filter(Boolean).slice(0, 10),
    message: buildMessage(job, bestTrack, company, resumeProfile, jdFocus, companyContext)
  };
}

function chooseBestTrack(job, security, aiProduct, productSecurity) {
  if (hasProductSecurityIntent(job)) return "productSecurity";
  if (hasAiJobIntent(job)) return "aiProduct";
  if (hasSecurityJobIntent(job) && !hasAiSignals(job.title)) return "security";
  if (productSecurity.score >= Math.max(security.score, aiProduct.score) && productSecurity.score >= 4) return "productSecurity";
  return security.score > aiProduct.score ? "security" : "aiProduct";
}

function hasProductSecurityIntent(job) {
  const title = job.title || "";
  const text = `${job.title} ${job.text}`;
  const productSignal = /产品经理|产品运营|产品|PM|运营|平台|策略/i.test(title);
  const securitySignal = /安全|风控|合规|权限|隐私|治理|风险|接口|API|数据安全|内容安全|业务安全|大模型安全|AI\s*安全/i.test(title);
  const explicitSignal = /安全产品|数据安全产品|大模型安全|AI\s*安全|风控产品|权限产品|合规产品|内容安全产品|业务安全产品|安全运营产品/i.test(text);
  return explicitSignal || (productSignal && securitySignal);
}

function hasAiJobIntent(job) {
  const title = job.title || "";
  const text = `${job.title} ${job.text}`;
  return /ai\s*产品|aigc|大模型|产品经理|产品运营|AI\s*运营|智能体|Agent/i.test(title) || /ai\s*产品|aigc|大模型|AI\s*运营|智能体|Agent/i.test(text);
}

function hasSecurityJobIntent(job) {
  const title = job.title || "";
  return /安全运营|信息安全|网络安全|SOC|SIEM|应急响应|漏洞运营/i.test(title);
}

function hasAiSignals(text) {
  return /ai\s*产品|aigc|大模型|智能体|Agent|AI\s*运营/i.test(text || "");
}

function includesKeyword(text, keyword) {
  return String(text || "").toLowerCase().includes(String(keyword || "").toLowerCase());
}

function scoreTrack(text, track) {
  const matches = [];
  let score = 0;
  track.strong.forEach((keyword) => {
    if (includesKeyword(text, keyword)) {
      score += 3;
      matches.push(keyword);
    }
  });
  track.weak.forEach((keyword) => {
    if (includesKeyword(text, keyword)) {
      score += 1;
      matches.push(keyword);
    }
  });
  if (/校招|秋招|应届|实习|毕业生/.test(text)) {
    score += 2;
    matches.push("校招/应届友好");
  }
  return { score, matches: [...new Set(matches)].slice(0, 8) };
}

function scoreCompany(job) {
  const text = `${job.company} ${job.text}`;
  const matches = BIG_COMPANY_KEYWORDS.filter((keyword) => text.includes(keyword));
  let score = matches.length ? 8 : 0;
  if (/上市|万人|10000人|5000-10000人|1000-9999人|D轮|C轮|独角兽|互联网|集团|世界500强|中国500强/.test(text)) score += 3;
  if (/0-20人|20-99人|未融资|初创/.test(text)) score -= 3;
  const tier = score >= 8 ? "大厂/头部公司" : score >= 3 ? "中大型/成长公司" : "普通公司";
  return { score: Math.max(score, 0), tier, matches: matches.slice(0, 3).concat(score >= 8 ? ["大公司优先"] : []) };
}

function scoreProspect(job, trackKey) {
  if (trackKey !== "aiProduct" && trackKey !== "productSecurity") return { score: 0, reasons: [] };
  const reasons = [];
  let score = 0;
  AI_PROSPECT_SIGNALS.forEach((signal) => {
    if (job.text.includes(signal.keyword)) {
      score += signal.score;
      reasons.push(signal.reason);
    }
  });
  if (trackKey === "productSecurity") {
    [
      { keyword: "权限", score: 3, reason: "权限/身份治理" },
      { keyword: "接口", score: 3, reason: "接口安全治理" },
      { keyword: "API", score: 3, reason: "API安全治理" },
      { keyword: "风控", score: 3, reason: "风控策略" },
      { keyword: "合规", score: 2, reason: "合规需求" },
      { keyword: "数据安全", score: 4, reason: "数据安全方向" },
      { keyword: "内容安全", score: 3, reason: "内容安全方向" },
      { keyword: "大模型安全", score: 5, reason: "大模型安全方向" },
      { keyword: "AI安全", score: 5, reason: "AI安全方向" }
    ].forEach((signal) => {
      if (job.text.includes(signal.keyword)) {
        score += signal.score;
        reasons.push(signal.reason);
      }
    });
  }
  if (/客服|审核|标注|纯内容|社群|销售|主播|剪辑/.test(job.text)) {
    score -= 5;
    reasons.push("偏执行岗位，谨慎");
  }
  return { score: Math.max(score, 0), reasons: [...new Set(reasons)].slice(0, 5) };
}

function scoreSalary(mid) {
  if (!mid) return 0;
  if (mid >= 30) return 5;
  if (mid >= 22) return 4;
  if (mid >= 16) return 3;
  if (mid >= 10) return 2;
  return 1;
}

function analyzeJdFocus(job) {
  const text = `${job.title} ${job.text}`;
  const matches = JD_FOCUS_RULES
    .map((rule) => ({
      ...rule,
      score: rule.keywords.reduce((sum, keyword) => sum + (includesKeyword(text, keyword) ? 1 : 0), 0)
    }))
    .filter((rule) => rule.score > 0)
    .sort((a, b) => b.score - a.score);
  return matches[0] || { id: "general", label: "岗位匹配", line: "我的经历同时覆盖 AI 产品实践、安全运营和工程开发，希望能在岗位中把技术理解转化为实际业务价值。" };
}

function analyzeCompanyContext(job) {
  const text = `${job.company} ${job.text}`;
  const matches = COMPANY_CONTEXT_RULES
    .map((rule) => ({
      ...rule,
      score: rule.keywords.reduce((sum, keyword) => sum + (includesKeyword(text, keyword) ? 1 : 0), 0)
    }))
    .filter((rule) => rule.score > 0)
    .sort((a, b) => b.score - a.score);
  if (matches[0]) return matches[0];
  if (/集团|上市|万人|10000人|5000-10000人|1000-9999人/.test(text)) {
    return { type: "中大型公司", line: "也很期待在更成熟的业务体系里锻炼跨团队协同、规范化推进和复杂问题落地能力。" };
  }
  return { type: "公司背景待补充", line: "也希望进一步了解团队当前的业务方向和岗位培养重点，看自己能在哪些具体工作中尽快贡献价值。" };
}

function buildMessage(job, trackKey, company, resumeProfile = null, jdFocus = null, companyContext = null) {
  const track = TRACKS[trackKey];
  const settings = state.settings;
  resumeProfile = resumeProfile || selectResumeProfile(job, trackKey);
  jdFocus = jdFocus || analyzeJdFocus(job);
  companyContext = companyContext || analyzeCompanyContext(job);
  const nameLine = settings.name ? `我是${settings.name}，` : "";
  const schoolLine = [settings.candidateProfile, settings.school].filter(Boolean).join("，");
  const profileLine = schoolLine ? `${schoolLine}，` : "";
  const fallbackHighlights = trackKey === "security" ? settings.securityHighlights : settings.aiHighlights;
  const highlights = resumeProfile?.pitch || fallbackHighlights;
  const hook = resumeProfile?.hook || "我希望结合自己的技术背景和项目经历，尽快在真实业务里产出价值。";
  const complement = trackKey === "security" ? COMPLEMENT_LINES.security : trackKey === "productSecurity" ? COMPLEMENT_LINES.productSecurity : COMPLEMENT_LINES.aiProduct;
  const companyPart = job.company ? `贵司${job.company}的` : "";
  const companyReason = company.score >= 8 ? "我也很看重贵司的平台规模和业务成熟度。" : "";
  const contextLine = `${jdFocus.line}${companyContext.line}`;

  if (trackKey === "productSecurity") {
    return `您好，打扰啦。我关注到${companyPart}${job.title}岗位，感觉它不是单纯的产品岗或安全岗，而是产品、安全和业务治理交叉的方向，和我的复合背景比较匹配。\n\n${nameLine}${profileLine}${highlights}\n\n${contextLine}\n\n${hook}\n\n${complement}${companyReason} 希望投递这个岗位，期待您查看我的简历，也想进一步和您沟通，谢谢！`;
  }

  if (trackKey === "security") {
    return `您好，打扰啦。我关注到${companyPart}${job.title}岗位，和我秋招重点投递的安全运营方向非常匹配。\n\n${nameLine}${profileLine}${highlights}\n\n${contextLine}\n\n${hook}\n\n${complement}${companyReason} 希望投递这个岗位，期待您查看我的简历，也想进一步和您沟通，谢谢！`;
  }

  return `您好，打扰啦。我关注到${companyPart}${job.title}岗位，和我秋招重点投递的 AI 产品/产品运营方向非常匹配。\n\n${nameLine}${profileLine}${highlights}\n\n${contextLine}\n\n${hook}\n\n${complement}${companyReason} 希望投递这个岗位，期待您查看我的简历，也想进一步和您沟通，谢谢！`;
}

function selectResumeProfile(job, trackKey) {
  const text = `${job.title} ${job.company} ${job.text}`;
  if (trackKey === "productSecurity") return RESUME_PROFILES.productSecurity;
  const candidates = Object.values(RESUME_PROFILES)
    .map((profile) => ({
      ...profile,
      score: profile.triggers.reduce((sum, keyword) => sum + (text.includes(keyword) ? 1 : 0), 0)
    }))
    .filter((profile) => profile.score > 0)
    .sort((a, b) => b.score - a.score);

  if (candidates.length) return candidates[0];
  return trackKey === "security" ? RESUME_PROFILES.securityOps : RESUME_PROFILES.aiPm;
}

function render() {
  const panel = document.getElementById("boss-autopitch-panel");
  const summary = panel.querySelector(".bap-summary");
  const list = panel.querySelector(".bap-list");
  const highCount = state.jobs.filter((job) => job.rankScore >= 20).length;
  const bigCount = state.jobs.filter((job) => job.companyScore >= 8).length;
  const aiCount = state.jobs.filter((job) => job.bestTrack === "aiProduct").length;
  const hybridCount = state.jobs.filter((job) => job.bestTrack === "productSecurity").length;
  summary.textContent = `已找到 ${state.jobs.length} 个候选岗位：AI产品 ${aiCount} 个，产品安全交叉 ${hybridCount} 个，大厂/头部 ${bigCount} 个，高优先级 ${highCount} 个。AI和交叉岗已按发展前景优先排序。`;

  list.innerHTML = state.jobs.map((job, index) => {
    const fit = job.rankScore >= 20 ? "high" : "medium";
    const track = TRACKS[job.bestTrack].label;
    const salary = job.salary || "薪资未显示";
    return `
      <article class="bap-card" data-fit="${fit}">
        <div class="bap-job-title">${escapeHtml(job.title)}</div>
        <div class="bap-meta">${escapeHtml([job.company, salary, track].filter(Boolean).join(" · "))}</div>
        <div class="bap-scoreline">${escapeHtml(`优先级 ${job.rankScore} · 岗位匹配 ${job.bestScore} · 公司 ${job.companyTier} · JD ${job.jdFocus.label} · 公司画像 ${job.companyContext.type} · 话术 ${job.resumeProfileLabel}`)}</div>
        <div class="bap-reasons">${job.reasons.map((item) => `<span class="bap-pill">${escapeHtml(item)}</span>`).join("")}</div>
        <div class="bap-message">${escapeHtml(job.message)}</div>
        <div class="bap-card-actions">
          <button class="bap-btn" data-action="open" data-index="${index}">定位岗位</button>
          <button class="bap-btn" data-action="copy" data-index="${index}">复制问候</button>
          <button class="bap-btn bap-btn-primary" data-action="fill" data-index="${index}">尝试填入</button>
        </div>
      </article>
    `;
  }).join("");
}

async function copyMessage(index) {
  const message = state.jobs[index]?.message;
  if (!message) return;
  await navigator.clipboard.writeText(message);
}

function fillMessage(index) {
  const message = state.jobs[index]?.message;
  if (!message) return;

  const target = findChatInput();
  if (!target) {
    navigator.clipboard.writeText(message);
    alert("没有找到聊天输入框，已复制问候语。请打开岗位沟通窗口后粘贴。");
    return;
  }

  target.focus();
  if (target.isContentEditable) {
    target.textContent = message;
    target.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: message }));
  } else {
    target.value = message;
    target.dispatchEvent(new Event("input", { bubbles: true }));
    target.dispatchEvent(new Event("change", { bubbles: true }));
  }
}

function findChatInput() {
  const candidates = [
    "textarea",
    "input[type='text']",
    "[contenteditable='true']",
    ".chat-input",
    "[class*='input'] [contenteditable='true']"
  ];
  return candidates
    .flatMap((selector) => Array.from(document.querySelectorAll(selector)))
    .find((node) => {
      const rect = node.getBoundingClientRect();
      return rect.width > 120 && rect.height > 20 && rect.bottom > 0 && rect.top < window.innerHeight;
    });
}

function extractSalary(text) {
  const match = text.match(/(\d+(?:\.\d+)?\s*[-~至]\s*\d+(?:\.\d+)?\s*元\/天)|(\d+(?:\.\d+)?\s*[-~至]\s*\d+(?:\.\d+)?\s*[Kk千万]?)(?:\s*[·xX*]\s*\d+\s*薪)?|(\d+(?:\.\d+)?\s*[Kk千万]\s*[-~至]\s*\d+(?:\.\d+)?\s*[Kk千万]?)/);
  return normalize(match?.[0] || "");
}

function parseSalaryMid(salary) {
  if (!salary) return 0;
  const clean = salary.replace(/\s/g, "");
  const range = clean.match(/(\d+(?:\.\d+)?)[Kk千]?[-~至](\d+(?:\.\d+)?)[Kk千]?/);
  if (!range) return 0;
  return (Number(range[1]) + Number(range[2])) / 2;
}

function guessTitle(text) {
  return text.split(/\n|·|\s{2,}/).find((part) => part.length >= 2 && part.length <= 32) || "";
}

function guessCompany(text) {
  const lines = text.split("\n").map(normalize).filter(Boolean);
  return lines.find((line) => /公司|科技|网络|信息|智能|数据|安全|集团|有限|腾讯|阿里|字节|百度|美团|华为/.test(line) && line.length <= 32) || "";
}

function normalize(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
