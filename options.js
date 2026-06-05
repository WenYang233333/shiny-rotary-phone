const defaults = {
  name: "",
  school: "吉林大学 网络空间安全专业 2027届",
  candidateProfile: "985 本科",
  securityHighlights: "曾在顺丰科技做信息安全运营，参与大模型智能体生态 API 安全准入，覆盖 2900+ 核心接口和 132 个业务方；熟悉漏洞治理、权限矩阵、IDOR/未授权访问防御基线、日志与流量分析。",
  aiHighlights: "做过 AI 算法测试/产品运营实习，参与数字人多模态驱动模型、情感化 TTS 评测和 SaaS 全链路测试；独立开发过 RAG 智能文档问答系统，熟悉大模型产品体验、检索增强、Prompt 工程和数据评测。",
  cities: "",
  dailyLimit: 30
};

const fields = Object.keys(defaults);

async function load() {
  const data = await chrome.storage.sync.get(defaults);
  fields.forEach((field) => {
    document.getElementById(field).value = data[field] ?? defaults[field];
  });
}

async function save() {
  const payload = {};
  fields.forEach((field) => {
    const node = document.getElementById(field);
    payload[field] = node.type === "number" ? Number(node.value) : node.value.trim();
  });
  await chrome.storage.sync.set(payload);
  const status = document.getElementById("status");
  status.textContent = "已保存";
  setTimeout(() => {
    status.textContent = "";
  }, 1400);
}

document.getElementById("save").addEventListener("click", save);
load();
