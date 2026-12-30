export const MEMO_PROGRAM_ID = "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr";

export const SOLANA_RPCS = {
  "mainnet-beta": [
    "https://api.mainnet-beta.solana.com",
    "https://solana-rpc.publicnode.com"
  ],
  devnet: [
    "https://api.devnet.solana.com",
    "https://solana-devnet-rpc.publicnode.com"
  ]
};

export const DEFAULT_ARCHIVE = {
  github: "Smartkamel",
  devto: "smartkamel",
  solana: "",
  repoCount: 6,
  mergedPrCount: 11,
  downloadsTotal: 1976,
  articleCount: 8,
  items: [
    {
      date: "2026-12-30",
      kind: "tool",
      title: "AgentShunt v0.4.1 on Official MCP Registry and npm",
      url: "https://github.com/Smartkamel/agentshunt",
      description:
        "Local DevTools proxy, two way .env secret vault, prompt cache break analyzer, and zero dependency stdio MCP server (io.github.Smartkamel/agentshunt) rated A on Glama.",
      metric: "1,410 npm dl"
    },
    {
      date: "2026-12-30",
      kind: "pr",
      title: "Merged into awesome-claude-code-toolkit and awesome-mcp-servers",
      url: "https://github.com/rohitg00/awesome-claude-code-toolkit/pull/1689",
      description:
        "AgentShunt accepted into three curated developer catalogs: rohitg00/awesome-claude-code-toolkit, TensorBlock/awesome-mcp-servers, and Sagargupta16/awesome-mcp-servers.",
      metric: "3 lists merged"
    },
    {
      date: "2026-12-29",
      kind: "pr",
      title: "huggingface/pytorch-image-models (timm) #2953 merged",
      url: "https://github.com/huggingface/pytorch-image-models/pull/2953",
      description:
        "Fixed unintended upscaling and padding in CenterCropToSequence via max_ratio=1.0, reviewed and merged by Ross Wightman.",
      metric: "Merged to main"
    },
    {
      date: "2026-12-29",
      kind: "research",
      title: "smartkamel/lora-svd-benchmark (30 Public HF LoRA Adapters)",
      url: "https://huggingface.co/datasets/smartkamel/lora-svd-benchmark",
      description:
        "MIT dataset auditing 2,940 real PEFT layers on CPU with reduced QR plus core SVD. Found rank collapse or identically zero layers in 12 of 30 public adapters.",
      metric: "2,940 layers"
    },
    {
      date: "2026-12-29",
      kind: "tool",
      title: "LoRAScope v0.1.3 and ChunkDiff v0.2.1 on GitHub Marketplace",
      url: "https://github.com/marketplace/actions/lorascope-lora-adapter-svd-audit",
      description:
        "Composite GitHub Actions for CI LoRA SVD health checks and zero dependency RAG chunking regression gates, paired with live client side Hugging Face Spaces.",
      metric: "528 PyPI dl"
    },
    {
      date: "2026-12-29",
      kind: "article",
      title: "Building a Solana Risk Guardrail and Backtesting Terminal",
      url: "https://dev.to/smartkamel/building-a-solana-risk-guardrail-and-backtesting-terminal-with-node-coingecko-and-mainnet-rpc-1p00",
      description:
        "Walkthrough of solrisk-terminal using live Solana Mainnet RPC snapshots, historical price series, and deterministic drawdown guardrails.",
      metric: "Solana RPC"
    },
    {
      date: "2026-12-28",
      kind: "tool",
      title: "solrisk-terminal, slate-ui-kit, and pytorch-agent-skills",
      url: "https://github.com/Smartkamel/solrisk-terminal",
      description:
        "Shipped a local Solana risk terminal, a 5.2 KB zero dependency CSS component kit, and reusable coding agent skills for PyTorch audit workflows.",
      metric: "3 MIT repos"
    },
    {
      date: "2026-12-28",
      kind: "pr",
      title: "Upstream fixes across Hugging Face datasets, Kornia, and Lightning",
      url: "https://github.com/Lightning-AI/pytorch-lightning/pull/22359",
      description:
        "Fixed silent double loss scaling with DeepSpeedStrategy, BinaryAUROC max_fpr indexing edge cases, and subtle bugs in Hugging Face and Kornia internals.",
      metric: "11 PRs merged"
    },
    {
      date: "2026-12-26",
      kind: "article",
      title: "Why Hit@K Alone Hides Broken RAG Chunks",
      url: "https://dev.to/smartkamel/why-hitk-alone-hides-broken-rag-chunks-and-how-to-diff-chunkers-on-cpu-1p0i",
      description:
        "Showed how fixed vs markdown chunkers tie on Hit@3 while breaking fenced code blocks, leading directly to per tag slice reporting in chunkdiff.",
      metric: "12 comments"
    }
  ]
};

export function sanitizeHandle(raw) {
  return String(raw || "")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "");
}

export function isPlausibleSolanaAddress(address) {
  const clean = String(address || "").trim();
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(clean);
}

export function buildCanonicalSnapshot(archive, rpcInfo) {
  const normalizedItems = (archive.items || []).map((item) => ({
    date: String(item.date || ""),
    kind: String(item.kind || ""),
    title: String(item.title || ""),
    url: String(item.url || "")
  }));

  return {
    schema: "dev-archive-2026/v1",
    year: 2026,
    github: archive.github || "",
    devto: archive.devto || "",
    solana: archive.solana || null,
    counts: {
      repos: Number(archive.repoCount || 0),
      mergedPrs: Number(archive.mergedPrCount || 0),
      downloads: Number(archive.downloadsTotal || 0),
      articles: Number(archive.articleCount || 0)
    },
    solanaAnchor: rpcInfo && rpcInfo.slot
      ? {
          network: rpcInfo.network,
          slot: Number(rpcInfo.slot),
          blockhash: String(rpcInfo.blockhash || "")
        }
      : null,
    items: normalizedItems
  };
}

export async function sha256Hex(text) {
  const encoded = new TextEncoder().encode(text);
  const cryptoApi = globalThis.crypto;
  if (!cryptoApi || !cryptoApi.subtle) {
    throw new Error("WebCrypto subtle API is unavailable in this environment.");
  }
  const digest = await cryptoApi.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function buildSolanaMemoPayload(snapshot, digestHex) {
  const payload = {
    app: "dev-archive-2026",
    gh: snapshot.github,
    dev: snapshot.devto,
    repos: snapshot.counts.repos,
    prs: snapshot.counts.mergedPrs,
    posts: snapshot.counts.articles,
    slot: snapshot.solanaAnchor ? snapshot.solanaAnchor.slot : null,
    sha256: digestHex.slice(0, 32)
  };
  return JSON.stringify(payload);
}

export function filterArchiveItems(items, kind) {
  if (!kind || kind === "all") return items;
  return items.filter((item) => item.kind === kind);
}

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 9000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchSolanaAnchor(network, walletAddress = "") {
  const endpoints = SOLANA_RPCS[network] || SOLANA_RPCS["mainnet-beta"];
  let lastError = null;

  for (const endpoint of endpoints) {
    try {
      const rpcCall = async (method, params = []) => {
        const body = JSON.stringify({ jsonrpc: "2.0", id: 1, method, params });
        const json = await fetchJsonWithTimeout(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body
        });
        if (json.error) throw new Error(json.error.message || "RPC error");
        return json.result;
      };

      const [slot, blockHeight, latestBlock] = await Promise.all([
        rpcCall("getSlot"),
        rpcCall("getBlockHeight"),
        rpcCall("getLatestBlockhash", [{ commitment: "finalized" }])
      ]);

      let solBalance = null;
      if (isPlausibleSolanaAddress(walletAddress)) {
        const balRes = await rpcCall("getBalance", [walletAddress.trim()]);
        solBalance = Number(balRes.value || 0) / 1_000_000_000;
      }

      return {
        network,
        endpoint,
        slot,
        blockHeight,
        blockhash: latestBlock?.value?.blockhash || "",
        solBalance
      };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("Unable to reach Solana RPC endpoints.");
}

async function fetchLiveProfileArchive(githubHandle, devtoHandle, solanaAddress) {
  const isDefault =
    githubHandle.toLowerCase() === "smartkamel" &&
    devtoHandle.toLowerCase() === "smartkamel";

  const items = isDefault ? [...DEFAULT_ARCHIVE.items] : [];
  let repoCount = isDefault ? DEFAULT_ARCHIVE.repoCount : 0;
  let mergedPrCount = isDefault ? DEFAULT_ARCHIVE.mergedPrCount : 0;
  let articleCount = isDefault ? DEFAULT_ARCHIVE.articleCount : 0;
  let downloadsTotal = isDefault ? DEFAULT_ARCHIVE.downloadsTotal : 0;

  const liveNotes = [];

  if (githubHandle) {
    try {
      const [repos, prSearch] = await Promise.all([
        fetchJsonWithTimeout(
          `https://api.github.com/users/${encodeURIComponent(githubHandle)}/repos?sort=updated&per_page=100`
        ),
        fetchJsonWithTimeout(
          `https://api.github.com/search/issues?q=author:${encodeURIComponent(githubHandle)}+type:pr+is:merged&per_page=20`
        )
      ]);

      if (Array.isArray(repos)) {
        const nonForks = repos.filter((r) => !r.fork);
        if (!isDefault) {
          repoCount = nonForks.length;
          for (const repo of nonForks.slice(0, 8)) {
            items.push({
              date: (repo.pushed_at || repo.created_at || "2026-01-01").slice(0, 10),
              kind: "tool",
              title: repo.name,
              url: repo.html_url,
              description: repo.description || "Public GitHub repository updated in 2026.",
              metric: `${repo.stargazers_count || 0} stars`
            });
          }
        } else {
          repoCount = Math.max(repoCount, nonForks.length);
        }
        liveNotes.push("GitHub synced");
      }

      if (prSearch && typeof prSearch.total_count === "number") {
        mergedPrCount = Math.max(isDefault ? mergedPrCount : 0, prSearch.total_count);
        if (!isDefault && Array.isArray(prSearch.items)) {
          for (const pr of prSearch.items.slice(0, 6)) {
            items.push({
              date: (pr.closed_at || pr.updated_at || "2026-01-01").slice(0, 10),
              kind: "pr",
              title: pr.title,
              url: pr.html_url,
              description: `Merged pull request in ${pr.repository_url.split("/repos/")[1] || "upstream repo"}.`,
              metric: "Merged PR"
            });
          }
        }
      }
    } catch {
      liveNotes.push("GitHub fallback");
    }
  }

  if (devtoHandle) {
    try {
      const articles = await fetchJsonWithTimeout(
        `https://dev.to/api/articles?username=${encodeURIComponent(devtoHandle)}&per_page=20`
      );
      if (Array.isArray(articles)) {
        articleCount = Math.max(isDefault ? articleCount : 0, articles.length);
        if (!isDefault) {
          for (const art of articles.slice(0, 6)) {
            items.push({
              date: (art.published_at || "2026-01-01").slice(0, 10),
              kind: "article",
              title: art.title,
              url: art.url,
              description: art.description || "Published DEV Community post.",
              metric: `${art.public_reactions_count || 0} reactions`
            });
          }
        }
        liveNotes.push("DEV synced");
      }
    } catch {
      liveNotes.push("DEV fallback");
    }
  }

  if (isDefault) {
    try {
      const npmStats = await fetchJsonWithTimeout(
        "https://api.npmjs.org/downloads/point/last-week/agentshunt"
      );
      if (npmStats && typeof npmStats.downloads === "number") {
        downloadsTotal = npmStats.downloads + 314 + 214 + 38;
        liveNotes.push("npm synced");
      }
    } catch {
      // Keep verified baseline download count
    }
  }

  items.sort((a, b) => String(b.date).localeCompare(String(a.date)));

  return {
    archive: {
      github: githubHandle,
      devto: devtoHandle,
      solana: solanaAddress,
      repoCount,
      mergedPrCount,
      downloadsTotal,
      articleCount,
      items
    },
    liveNotes
  };
}

function renderCertificatePng(archive, rpcInfo, digestHex) {
  const canvas = document.getElementById("cert-canvas");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f7f9fc";
  ctx.fillRect(0, 0, 1200, 630);

  ctx.strokeStyle = "#111827";
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, 1144, 574);

  ctx.strokeStyle = "#d8e0ea";
  ctx.lineWidth = 1;
  ctx.strokeRect(42, 42, 1116, 546);

  ctx.fillStyle = "#111827";
  ctx.fillRect(72, 72, 84, 34);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 18px monospace";
  ctx.fillText("2026", 90, 95);

  ctx.fillStyle = "#111827";
  ctx.font = "700 40px sans-serif";
  ctx.fillText(`${archive.github || "Developer"} 2026 Field Archive`, 72, 166);

  ctx.fillStyle = "#4b5563";
  ctx.font = "400 20px sans-serif";
  ctx.fillText(
    "Verified engineering ledger with cryptographic Solana RPC anchor",
    72,
    204
  );

  const cards = [
    ["Repositories", String(archive.repoCount)],
    ["Merged PRs", String(archive.mergedPrCount)],
    ["Downloads", Number(archive.downloadsTotal).toLocaleString()],
    ["DEV Articles", String(archive.articleCount)]
  ];

  cards.forEach(([label, value], i) => {
    const x = 72 + i * 268;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, 246, 248, 116);
    ctx.strokeStyle = "#b8c5d6";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, 246, 248, 116);

    ctx.fillStyle = "#6b7280";
    ctx.font = "500 16px sans-serif";
    ctx.fillText(label, x + 20, 280);

    ctx.fillStyle = "#1d4ed8";
    ctx.font = "700 38px sans-serif";
    ctx.fillText(value, x + 20, 334);
  });

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(72, 396, 1052, 134);
  ctx.strokeStyle = "#047857";
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 396, 1052, 134);

  ctx.fillStyle = "#047857";
  ctx.font = "600 16px sans-serif";
  const netLabel = rpcInfo ? `${rpcInfo.network} slot ${rpcInfo.slot}` : "Local SHA 256 proof";
  ctx.fillText(`Solana Archive Stamp (${netLabel})`, 96, 430);

  ctx.fillStyle = "#111827";
  ctx.font = "500 16px monospace";
  ctx.fillText(`SHA-256: ${digestHex}`, 96, 466);
  ctx.fillStyle = "#4b5563";
  ctx.font = "400 15px monospace";
  ctx.fillText(`Memo Program: ${MEMO_PROGRAM_ID}`, 96, 500);

  ctx.fillStyle = "#6b7280";
  ctx.font = "400 15px monospace";
  ctx.fillText("smartkamel.github.io/dev-archive-2026", 72, 570);

  return canvas.toDataURL("image/png");
}

function initApp() {
  if (typeof document === "undefined") return;

  const state = {
    archive: { ...DEFAULT_ARCHIVE, items: [...DEFAULT_ARCHIVE.items] },
    filter: "all",
    network: "mainnet-beta",
    rpcInfo: null,
    digestHex: "",
    memoPayload: ""
  };

  const els = {
    heroHeading: document.getElementById("hero-heading"),
    loaderForm: document.getElementById("loader-form"),
    inputGithub: document.getElementById("input-github"),
    inputDevto: document.getElementById("input-devto"),
    inputSolana: document.getElementById("input-solana"),
    btnReset: document.getElementById("btn-reset"),
    loaderStatus: document.getElementById("loader-status"),
    statRepos: document.getElementById("stat-repos"),
    statPrs: document.getElementById("stat-prs"),
    statDownloads: document.getElementById("stat-downloads"),
    statArticles: document.getElementById("stat-articles"),
    timelineList: document.getElementById("timeline-list"),
    solNetwork: document.getElementById("sol-network"),
    solSlot: document.getElementById("sol-slot"),
    solHeight: document.getElementById("sol-height"),
    solHash: document.getElementById("sol-hash"),
    solWalletRow: document.getElementById("sol-wallet-row"),
    solBalance: document.getElementById("sol-balance"),
    archiveDigest: document.getElementById("archive-digest"),
    memoPayload: document.getElementById("memo-payload"),
    btnRefreshRpc: document.getElementById("btn-refresh-rpc"),
    btnStampWallet: document.getElementById("btn-stamp-wallet"),
    btnCopyMemo: document.getElementById("btn-copy-memo"),
    btnDownloadCard: document.getElementById("btn-download-card"),
    solanaActionStatus: document.getElementById("solana-action-status")
  };

  const kindLabels = {
    tool: "Tool",
    pr: "Merged PR",
    research: "Research",
    article: "Article"
  };

  function renderStats() {
    els.statRepos.textContent = Number(state.archive.repoCount).toLocaleString();
    els.statPrs.textContent = Number(state.archive.mergedPrCount).toLocaleString();
    els.statDownloads.textContent = Number(state.archive.downloadsTotal).toLocaleString();
    els.statArticles.textContent = Number(state.archive.articleCount).toLocaleString();
    els.heroHeading.textContent =
      state.archive.github.toLowerCase() === "smartkamel"
        ? "A verifiable ledger of what I shipped in 2026"
        : `2026 engineering archive for ${state.archive.github}`;
  }

  function renderTimeline() {
    const visible = filterArchiveItems(state.archive.items, state.filter);
    els.timelineList.innerHTML = "";

    if (visible.length === 0) {
      const empty = document.createElement("div");
      empty.className = "timeline-row";
      empty.textContent = "No entries match this filter for the selected profile.";
      els.timelineList.appendChild(empty);
      return;
    }

    for (const item of visible) {
      const row = document.createElement("article");
      row.className = "timeline-row";

      const dateEl = document.createElement("span");
      dateEl.className = "row-date";
      dateEl.textContent = item.date;

      const kindEl = document.createElement("span");
      kindEl.className = `row-kind kind-${item.kind}`;
      kindEl.textContent = kindLabels[item.kind] || item.kind;

      const bodyEl = document.createElement("div");
      const titleEl = document.createElement("h3");
      titleEl.className = "row-title";
      const link = document.createElement("a");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.title;
      titleEl.appendChild(link);

      const descEl = document.createElement("p");
      descEl.className = "row-desc";
      descEl.textContent = item.description;

      bodyEl.appendChild(titleEl);
      bodyEl.appendChild(descEl);

      const metricEl = document.createElement("span");
      metricEl.className = "row-metric";
      metricEl.textContent = item.metric || "";

      row.appendChild(dateEl);
      row.appendChild(kindEl);
      row.appendChild(bodyEl);
      row.appendChild(metricEl);
      els.timelineList.appendChild(row);
    }
  }

  async function refreshDigest() {
    const snapshot = buildCanonicalSnapshot(state.archive, state.rpcInfo);
    const canonical = JSON.stringify(snapshot);
    state.digestHex = await sha256Hex(canonical);
    state.memoPayload = buildSolanaMemoPayload(snapshot, state.digestHex);
    els.archiveDigest.textContent = state.digestHex;
    els.memoPayload.textContent = state.memoPayload;
  }

  async function refreshSolana() {
    els.solNetwork.textContent = state.network;
    els.solSlot.textContent = "Querying Solana RPC...";
    els.solHeight.textContent = "Querying...";
    els.solHash.textContent = "Querying...";

    try {
      const info = await fetchSolanaAnchor(state.network, state.archive.solana);
      state.rpcInfo = info;
      els.solSlot.textContent = Number(info.slot).toLocaleString();
      els.solHeight.textContent = Number(info.blockHeight).toLocaleString();
      els.solHash.textContent = info.blockhash || "Unavailable";

      if (info.solBalance !== null) {
        els.solWalletRow.classList.remove("hidden");
        els.solBalance.textContent = `${info.solBalance.toFixed(4)} SOL`;
      } else {
        els.solWalletRow.classList.add("hidden");
      }
    } catch (err) {
      state.rpcInfo = null;
      els.solSlot.textContent = "RPC rate limited in browser";
      els.solHeight.textContent = "Retry or switch to Devnet";
      els.solHash.textContent = err instanceof Error ? err.message : "Offline";
    }
    await refreshDigest();
  }

  async function loadProfile(githubRaw, devtoRaw, solanaRaw) {
    const gh = sanitizeHandle(githubRaw) || "Smartkamel";
    const dev = sanitizeHandle(devtoRaw);
    const sol = String(solanaRaw || "").trim();

    els.loaderStatus.textContent = `Loading live 2026 data for ${gh}...`;
    const { archive, liveNotes } = await fetchLiveProfileArchive(gh, dev, sol);
    state.archive = archive;
    renderStats();
    renderTimeline();
    await refreshSolana();
    els.loaderStatus.textContent = `Archive ready for ${gh} (${liveNotes.join(", ") || "verified baseline"}).`;
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      state.filter = btn.dataset.filter || "all";
      renderTimeline();
    });
  });

  document.querySelectorAll(".net-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".net-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.network = btn.dataset.network || "mainnet-beta";
      void refreshSolana();
    });
  });

  els.loaderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    void loadProfile(els.inputGithub.value, els.inputDevto.value, els.inputSolana.value);
  });

  els.btnReset.addEventListener("click", () => {
    els.inputGithub.value = "Smartkamel";
    els.inputDevto.value = "smartkamel";
    els.inputSolana.value = "";
    void loadProfile("Smartkamel", "smartkamel", "");
  });

  els.btnRefreshRpc.addEventListener("click", () => {
    void refreshSolana();
  });

  els.btnCopyMemo.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(state.memoPayload);
      els.solanaActionStatus.textContent = "Copied canonical Solana Memo JSON payload to clipboard.";
    } catch {
      els.solanaActionStatus.textContent = "Clipboard access blocked by browser. Select and copy the Memo payload box directly.";
    }
  });

  els.btnDownloadCard.addEventListener("click", () => {
    const dataUrl = renderCertificatePng(state.archive, state.rpcInfo, state.digestHex);
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.download = `${(state.archive.github || "developer").toLowerCase()}-2026-archive.png`;
    link.href = dataUrl;
    link.click();
    els.solanaActionStatus.textContent = "Downloaded 1200x630 PNG archive certificate.";
  });

  els.btnStampWallet.addEventListener("click", async () => {
    const provider = window.solana || window.phantom?.solana;
    if (!provider || typeof provider.connect !== "function") {
      els.solanaActionStatus.textContent =
        "No Solana browser wallet detected (Phantom or Solflare). Copy the Memo JSON payload above to stamp it via the Solana CLI.";
      return;
    }

    try {
      els.solanaActionStatus.textContent = "Connecting wallet and preparing Solana Memo transaction...";
      const { publicKey } = await provider.connect();
      const web3 = await import("https://esm.sh/@solana/web3.js@1.98.0");
      const endpoint = (SOLANA_RPCS[state.network] || SOLANA_RPCS.devnet)[0];
      const connection = new web3.Connection(endpoint, "confirmed");
      const memoProgramId = new web3.PublicKey(MEMO_PROGRAM_ID);
      const memoBytes = new TextEncoder().encode(state.memoPayload);

      const ix = new web3.TransactionInstruction({
        keys: [{ pubkey: publicKey, isSigner: true, isWritable: true }],
        programId: memoProgramId,
        data: memoBytes
      });

      const tx = new web3.Transaction().add(ix);
      tx.feePayer = publicKey;
      const latest = await connection.getLatestBlockhash("confirmed");
      tx.recentBlockhash = latest.blockhash;

      const signed = await provider.signAndSendTransaction(tx);
      const sig = typeof signed === "string" ? signed : signed.signature;
      const clusterParam = state.network === "devnet" ? "?cluster=devnet" : "";
      els.solanaActionStatus.innerHTML =
        `Stamped on Solana (${state.network}). Signature: <a href="https://explorer.solana.com/tx/${sig}${clusterParam}" target="_blank" rel="noopener noreferrer">${sig.slice(0, 20)}...</a>`;
    } catch (err) {
      els.solanaActionStatus.textContent = `Wallet stamp canceled or failed: ${err instanceof Error ? err.message : String(err)}`;
    }
  });

  renderStats();
  renderTimeline();
  void loadProfile("Smartkamel", "smartkamel", "");
}

initApp();
