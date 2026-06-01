// SECTION: Data Definitions
const aiTools = [
  { id: "chatgpt", name: "ChatGPT", domain: "Problem Solving", url: "https://chat.openai.com", tagline: "General reasoning & conversation" },
  { id: "claude", name: "Claude", domain: "Problem Solving", url: "https://claude.ai", tagline: "Long-form reasoning & analysis" },
  { id: "gemini", name: "Gemini", domain: "Problem Solving", url: "https://gemini.google.com", tagline: "Search-grounded assistant" },
  { id: "copilot", name: "GitHub Copilot", domain: "Coding", url: "https://github.com/features/copilot", tagline: "AI pair programmer" },
  { id: "replit", name: "Replit Ghostwriter", domain: "Coding", url: "https://replit.com/site/ghostwriter", tagline: "In-editor code completion" },
  { id: "cursor", name: "Cursor", domain: "Coding", url: "https://cursor.sh", tagline: "AI-native code editor" },
  { id: "midjourney", name: "Midjourney", domain: "Image Generation", url: "https://www.midjourney.com", tagline: "Artistic image generations" },
  { id: "dalle", name: "DALL·E", domain: "Image Generation", url: "https://openai.com/dall-e", tagline: "Text-to-image from OpenAI" },
  { id: "stablediffusion", name: "Stable Diffusion", domain: "Image Generation", url: "https://stability.ai", tagline: "Open text-to-image model" },
  { id: "canva", name: "Canva AI", domain: "Design", url: "https://www.canva.com/ai-image-generator/", tagline: "Design + AI imagery" },
  { id: "firefly", name: "Adobe Firefly", domain: "Image Generation", url: "https://www.adobe.com/products/firefly.html", tagline: "Creative image tooling" },
  { id: "notion", name: "Notion AI", domain: "Productivity", url: "https://www.notion.so/product/ai", tagline: "Workspace writing & summaries" },
  { id: "mem", name: "Mem", domain: "Productivity", url: "https://get.mem.ai", tagline: "AI knowledge assistant" },
  { id: "perplexity", name: "Perplexity", domain: "Research", url: "https://www.perplexity.ai", tagline: "Answer engine with citations" },
  { id: "phind", name: "Phind", domain: "Research", url: "https://www.phind.com", tagline: "Search for engineers" },
  { id: "you", name: "You.com", domain: "Research", url: "https://you.com", tagline: "AI search assistant" },
  { id: "copilot365", name: "Microsoft 365 Copilot", domain: "Productivity", url: "https://www.microsoft.com/microsoft-365/copilot", tagline: "Office suite assistance" },
  { id: "bardworkspace", name: "Gemini for Workspace", domain: "Productivity", url: "https://workspace.google.com/products/gemini/", tagline: "Docs, Sheets & Slides help" },
  { id: "descript", name: "Descript", domain: "Audio & Video", url: "https://www.descript.com", tagline: "Edit video like a doc" },
  { id: "runway", name: "Runway", domain: "Audio & Video", url: "https://runwayml.com", tagline: "Generative video tools" },
  { id: "suno", name: "Suno", domain: "Audio & Music", url: "https://suno.ai", tagline: "AI music generation" },
  { id: "elevenlabs", name: "ElevenLabs", domain: "Audio & Voice", url: "https://elevenlabs.io", tagline: "Realistic voice synthesis" },
  { id: "poe", name: "Poe", domain: "Aggregators", url: "https://poe.com", tagline: "Multi-model chat explorer" },
  { id: "huggingface", name: "Hugging Face", domain: "Platforms", url: "https://huggingface.co", tagline: "Model hub & inference" },
  { id: "replitagent", name: "Replit Agent", domain: "Coding", url: "https://replit.com/ai", tagline: "Code agent in the browser" },
  { id: "copilotchat", name: "GitHub Copilot Chat", domain: "Coding", url: "https://github.com/features/copilot#copilot-chat", tagline: "Chat about your repo" },
  { id: "mistral", name: "Mistral", domain: "Problem Solving", url: "https://chat.mistral.ai", tagline: "Fast open models" },
  { id: "pi", name: "Pi", domain: "Companions", url: "https://pi.ai", tagline: "Friendly personal AI" },
  { id: "character", name: "Character AI", domain: "Companions", url: "https://character.ai", tagline: "Chat with personas" },
  { id: "replika", name: "Replika", domain: "Companions", url: "https://replika.com", tagline: "Personal AI companion" },
  { id: "ideogram", name: "Ideogram", domain: "Image Generation", url: "https://ideogram.ai", tagline: "Logos & typography art" },
  { id: "codecademy", name: "Codecademy Codey", domain: "Learning", url: "https://www.codecademy.com", tagline: "Learn to code with AI" },
  { id: "gradescope", name: "Gradescope AI", domain: "Learning", url: "https://www.gradescope.com", tagline: "Assessment assistance" },
  { id: "khanmigo", name: "Khanmigo", domain: "Learning", url: "https://www.khanacademy.org/khan-labs", tagline: "Tutor-style help" },
  { id: "scribe", name: "Scribe", domain: "Productivity", url: "https://scribehow.com", tagline: "Auto-generate process docs" },
  { id: "zapier", name: "Zapier AI", domain: "Automation", url: "https://zapier.com/ai", tagline: "Automate workflows with AI" },
  { id: "make", name: "Make.com AI", domain: "Automation", url: "https://www.make.com/en/ai", tagline: "Visual AI automations" },
  { id: "chatpdf", name: "ChatPDF", domain: "Documents", url: "https://www.chatpdf.com", tagline: "Chat with PDFs" },
  { id: "pdfai", name: "AskYourPDF", domain: "Documents", url: "https://askyourpdf.com", tagline: "Search & ask documents" },
  { id: "loom", name: "Loom AI", domain: "Audio & Video", url: "https://www.loom.com/ai", tagline: "Summarize & polish videos" }
];

console.log("AI tools count:", aiTools.length);

// SECTION: DOM References
const toolsGrid = document.getElementById("toolsGrid");
const categoryFilter = document.getElementById("categoryFilter");
const themeToggle = document.getElementById("themeToggle");
const newsList = document.getElementById("newsList");
const refreshNewsButton = document.getElementById("refreshNews");
const aiOneSelect = document.getElementById("aiOneSelect");
const aiTwoSelect = document.getElementById("aiTwoSelect");
const compareForm = document.getElementById("compareForm");
const promptInput = document.getElementById("promptInput");
const historyContainer = document.getElementById("compareHistory");
const historyList = document.getElementById("historyList");

// SECTION: Theme Toggle Logic
(function initTheme() {
  const stored = window.localStorage.getItem("aiPantheonTheme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = stored || (prefersDark ? "dark" : "light");
  setTheme(theme);
})();

function setTheme(mode) {
  const body = document.body;
  const isDark = mode === "dark";
  body.classList.toggle("theme-dark", isDark);
  body.classList.toggle("theme-light", !isDark);

  if (themeToggle) {
    const iconSpan = themeToggle.querySelector(".theme-toggle__icon");
    const labelSpan = themeToggle.querySelector(".theme-toggle__label");

    if (isDark) {
      iconSpan.textContent = "🌙";
      labelSpan.textContent = "Night Court";
    } else {
      iconSpan.textContent = "🌞";
      labelSpan.textContent = "Light Court";
    }
  }

  window.localStorage.setItem("aiPantheonTheme", isDark ? "dark" : "light");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nowDark = !document.body.classList.contains("theme-dark");
    setTheme(nowDark ? "dark" : "light");
  });
}

// SECTION: Tools Rendering & Filtering
function buildCategoryOptions() {
  if (!categoryFilter) return;
  const categories = Array.from(new Set(aiTools.map((t) => t.domain))).sort();
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });
}

function renderTools(filterDomain = "all") {
  if (!toolsGrid) return;
  toolsGrid.innerHTML = "";
  const filtered = filterDomain === "all" ? aiTools : aiTools.filter((t) => t.domain === filterDomain);

  filtered.forEach((tool) => {
    const a = document.createElement("a");
    a.href = tool.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "tool-card";

    a.innerHTML = `
      <div class="tool-card__name">${tool.name}</div>
      <div class="tool-card__meta">
        <span class="tool-card__badge">${tool.domain}</span>
        <span>Visit ↗</span>
      </div>
      <div class="tool-card__tagline">${tool.tagline}</div>
    `;

    toolsGrid.appendChild(a);
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", (e) => {
    renderTools(e.target.value);
  });
}

// SECTION: News (Daily Updated)
async function fetchRealNews() {
  try {
    const rssUrl = `https://www.artificialintelligence-news.com/feed/?_cache=${Date.now()}`;
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    return data.items || [];
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
}

async function renderNews() {
  if (!newsList) return;
  newsList.innerHTML = '<div class="news-item"><p class="news-item__meta">Fetching the latest oracles...</p></div>';
  const items = await fetchRealNews();
  
  if (items.length === 0) {
    newsList.innerHTML = '<div class="news-item"><p class="news-item__meta">The oracles remain silent today. Please check back later.</p></div>';
    return;
  }

  newsList.innerHTML = "";
  items.slice(0, 12).forEach((item) => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = item.description;
    const descText = tempDiv.textContent || tempDiv.innerText || "";
    const shortDesc = descText.substring(0, 100).trim() + "...";

    const pubDate = new Date(item.pubDate);
    const now = new Date();
    const diffHours = Math.round((now - pubDate) / (1000 * 60 * 60));
    const ageStr = diffHours > 24 ? `${Math.floor(diffHours/24)}d ago` : `${diffHours}h ago`;

    const el = document.createElement("a");
    el.className = "news-item news-item--clickable";
    el.href = item.link;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.innerHTML = `
      <h3 class="news-item__title">${item.title}</h3>
      <p class="news-item__desc">${shortDesc}</p>
      <p class="news-item__meta">AI News · ${ageStr}</p>
    `;
    newsList.appendChild(el);
  });
}

if (refreshNewsButton) {
  refreshNewsButton.addEventListener("click", async () => {
    refreshNewsButton.disabled = true;
    refreshNewsButton.textContent = "↻ Refreshing...";
    await renderNews();
    refreshNewsButton.textContent = "↻ Refresh scroll";
    refreshNewsButton.disabled = false;
  });
}

// SECTION: Comparison Selects & Logic
function populateComparisonSelects() {
  if (!aiOneSelect || !aiTwoSelect) return;
  [aiOneSelect, aiTwoSelect].forEach((select) => {
    select.innerHTML = "";
    aiTools.forEach((tool) => {
      const opt = document.createElement("option");
      opt.value = tool.id;
      opt.textContent = `${tool.name} — ${tool.domain}`;
      select.appendChild(opt);
    });
  });

  aiOneSelect.value = "chatgpt";
  aiTwoSelect.value = "claude";
}

function getToolById(id) {
  return aiTools.find((t) => t.id === id);
}

function buildPromptUrl(baseUrl, prompt) {
  if (!prompt) return baseUrl;

  const encoded = encodeURIComponent(prompt);

  if (baseUrl.includes("poe.com")) {
    return baseUrl + "?prompt=" + encoded;
  }
  if (baseUrl.includes("perplexity.ai")) {
    return baseUrl + "?q=" + encoded;
  }
  if (baseUrl.includes("you.com")) {
    return baseUrl + "/search?q=" + encoded;
  }

  return baseUrl;
}

// SECTION: History Logic
const HISTORY_KEY = "aiPantheonHistory";

function loadHistory() {
  if (!historyContainer || !historyList) return;
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  if (history.length > 0) {
    historyContainer.style.display = "block";
    historyList.innerHTML = "";
    history.forEach((text) => {
      const btn = document.createElement("button");
      btn.className = "history-pill";
      btn.type = "button";
      btn.textContent = text;
      btn.title = text; // hover to see full text
      btn.addEventListener("click", () => {
        promptInput.value = text;
      });
      historyList.appendChild(btn);
    });
  } else {
    historyContainer.style.display = "none";
  }
}

function saveToHistory(text) {
  if (!text) return;
  let history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  // Remove if it exists to bubble it up
  history = history.filter(t => t !== text);
  // Add to front
  history.unshift(text);
  // Keep only last 5
  if (history.length > 5) history.pop();
  
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  loadHistory();
}

// SECTION: Comparison Form Handling
if (compareForm) {
  compareForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const aiOneId = aiOneSelect.value;
    const aiTwoId = aiTwoSelect.value;
    const prompt = promptInput.value.trim();

    if (!aiOneId || !aiTwoId || !prompt) return;
    if (aiOneId === aiTwoId) {
      alert("Choose two different AIs to compare.");
      return;
    }

    const aiOne = getToolById(aiOneId);
    const aiTwo = getToolById(aiTwoId);

    if (!aiOne || !aiTwo) return;

    saveToHistory(prompt);

    const url1 = buildPromptUrl(aiOne.url, prompt);
    const url2 = buildPromptUrl(aiTwo.url, prompt);

    // Open two separate windows and try to place them side by side
    const screenWidth = window.screen && window.screen.availWidth ? window.screen.availWidth : 1200;
    const screenHeight = window.screen && window.screen.availHeight ? window.screen.availHeight : 800;

    const halfWidth = Math.floor(screenWidth / 2);
    const featuresLeft = `noopener,noreferrer,width=${halfWidth},height=${screenHeight},left=0,top=0`;
    const featuresRight = `noopener,noreferrer,width=${halfWidth},height=${screenHeight},left=${halfWidth},top=0`;

    const win1 = window.open(url1, "aiPantheonCompareLeft", featuresLeft);
    const win2 = window.open(url2, "aiPantheonCompareRight", featuresRight);

    if (!win1 || !win2) {
      // Fallback: at least open both, even if the browser ignores sizing/positioning
      window.open(url1, "_blank");
      window.open(url2, "_blank");
    }
  });
}

// SECTION: Auth Logic
function initAuth() {
  const activeUser = localStorage.getItem("aiPantheonActiveUser");
  if (!activeUser) {
    window.location.href = "login.html";
    return false;
  }
  
  const userGreeting = document.getElementById("userGreeting");
  const logoutBtn = document.getElementById("logoutBtn");
  
  if (userGreeting && logoutBtn) {
    userGreeting.textContent = `${activeUser}`;
    userGreeting.style.display = "block";
    logoutBtn.style.display = "inline-flex";
    
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("aiPantheonActiveUser");
      window.location.href = "login.html";
    });
  }
  return true;
}

// SECTION: Init
function init() {
  if (!initAuth()) return;

  if (categoryFilter) buildCategoryOptions();
  if (toolsGrid) renderTools();
  if (newsList) renderNews();
  if (aiOneSelect) populateComparisonSelects();
  if (historyContainer) loadHistory();
}

document.addEventListener("DOMContentLoaded", init);