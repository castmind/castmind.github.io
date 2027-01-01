(() => {
  if (!document.getElementById("quickstart")) return;

  function selectButton(buttons, active) {
    buttons.forEach(button => {
      button.classList.toggle("active", button === active);
      button.setAttribute("aria-pressed", button === active);
    });
  }

  // Quickstart Interactive Code Tabs (Electricity Load Forecast)
  const qsSnippets = [
    `# Python 3.11 or newer
git clone https://github.com/castmind/castmind.git
cd castmind/harness
python -m pip install vllm jinja2 tokenizers`,
    `# Run from a machine with sufficient GPU memory for CastMind-M1
vllm serve USTC-AGI/CastMind-M1 \\
  --served-model-name CastMind-M1 \\
  --enable-auto-tool-choice \\
  --reasoning-parser qwen3 \\
  --tool-call-parser qwen3_xml \\
  --port 8000`,
    `# In a second terminal, start in the directory containing castmind/
cd castmind/harness
python examples/electricity_load_forecast.py`,
    translate("正在加载完整示例…")
  ];
  fetch("./examples/electricity_load_forecast.py")
    .then(response => { if (!response.ok) throw new Error("Could not load the Python example"); return response.text(); })
    .then(source => { qsSnippets[3] = source; if (currentQs === 3) setQs(3); })
    .catch(() => { qsSnippets[3] = translate("完整示例无法加载，请使用上方下载链接。"); if (currentQs === 3) setQs(3); });

  const qsCode = document.getElementById("qsCode");
  const qsTabs = document.querySelectorAll(".qs-tab");
  const qsCopyBtn = document.getElementById("qsCopyBtn");
  const qsDownloadBtn = document.createElement("a");
  qsDownloadBtn.className = "qs-copy-btn";
  qsDownloadBtn.href = "./examples/electricity_load_forecast.py";
  qsDownloadBtn.download = "electricity_load_forecast.py";
  qsDownloadBtn.textContent = translate("下载完整 Python 示例");
  qsDownloadBtn.style.textDecoration = "none";
  document.querySelector(".qs-header").append(qsDownloadBtn);
  const copyLabel = translate("复制代码");
  let currentQs = 0;

  function setQs(idx) {
    currentQs = idx;
    selectButton(qsTabs, qsTabs[idx]);
    qsCopyBtn.textContent = copyLabel;
    qsCode.scrollLeft = 0;
    qsCode.textContent = qsSnippets[idx];
  }
  qsTabs.forEach((t) => t.addEventListener("click", () => setQs(Number(t.dataset.qs))));
  setQs(0);

  let copyTimer;
  qsCopyBtn.addEventListener("click", async () => {
    const index = currentQs;
    try {
      await navigator.clipboard.writeText(qsSnippets[index]);
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(qsCode);
      if (!document.execCommand("copy")) {
        qsCopyBtn.textContent = translate("请手动复制");
        return;
      }
      selection.removeAllRanges();
    }
    if (index === currentQs) {
      clearTimeout(copyTimer);
      qsCopyBtn.textContent = translate("已复制 ✓");
      copyTimer = setTimeout(() => { qsCopyBtn.textContent = copyLabel; }, 1600);
    }
  });
})();
