(() => {
  "use strict";

  const VENUE_TIER_META = {
    official_verified: { label: "官方核验录用", cls: "badge-official", bar: "var(--teal)", rank: 0 },
    under_review_or_withdrawn: { label: "OpenReview 在审/撤稿", cls: "badge-review", bar: "#b56d08", rank: 1 },
    unverified_claim: { label: "待官方核验线索", cls: "badge-claim", bar: "#a16b3e", rank: 2 },
    preprint: { label: "仅预印本", cls: "badge-preprint", bar: "#64748b", rank: 3 },
  };

  const OS_STATUS_META = {
    has_code: { label: "有代码仓库", cls: "badge-code", bar: "var(--teal)" },
    weights_or_dataset_only: { label: "模型 / 数据集 / Space", cls: "badge-hf", bar: "#5549be" },
    project_page_only: { label: "仅项目主页", cls: "badge-project", bar: "#45668d" },
    announced_soon: { label: "已预告开源", cls: "badge-soon", bar: "#d39223" },
    not_found: { label: "暂未发现开源链接", cls: "badge-none", bar: "#64748b" },
  };

  const CHANNEL_ORDER = { primary: 0, expanded: 1, breakthrough: 2 };
  const CHANNEL_LABELS = {
    primary: "重点机构通道",
    expanded: "扩展机构通道",
    breakthrough: "开放发现通道",
  };
  const TRACK_LABELS_DEFAULT = {
    world_models: "世界模型与 JEPA",
    post_training_rsi: "大模型后训练 / RLVR / RSI",
    multi_agent: "多 Agent 协同",
    robot_ai: "无人机 / 人形 / 机器狗 + AI/RL",
  };
  const VENUE_TRACK_LABELS = {
    main: "主会 Main",
    journal: "期刊 Journal",
    findings: "Findings",
    workshop: "Workshop",
    demo: "Demo",
    preprint: "预印本",
    unknown: "未分轨",
  };

  const state = {
    data: null,
    apiConnected: false,
    activeView: "overview",
    filteredExplore: [],
    currentDrawerPaper: null,
    toastTimer: null,
    filters: {
      q: "",
      track: "",
      method: "",
      carrier: "",
      channel: "",
      days: "",
      venueTier: "",
      venueSeries: "",
      openSource: "",
      sort: "first_public_date",
      showUnverified: false,
    },
    timeline: {
      track: "",
      officialOnly: false,
      codeOnly: false,
    },
    codeFilter: "",
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(raw) {
    if (typeof raw !== "string") return null;
    const trimmed = raw.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return null;
  }

  function formatDateTime(iso) {
    if (!iso) return "—";
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return String(iso);
    const pad = (n) => String(n).padStart(2, "0");
    return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())} ${pad(parsed.getHours())}:${pad(parsed.getMinutes())}`;
  }

  function parseIsoDate(str) {
    if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(str)) return null;
    const [y, m, d] = str.slice(0, 10).split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  }

  function showToast(message) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.textContent = "";
    }, 3200);
  }

  function getTrackLabel(trackId) {
    const tracks = (state.data && state.data.tracks) || [];
    const found = tracks.find((t) => t.track_id === trackId);
    return (found && found.label_zh) || TRACK_LABELS_DEFAULT[trackId] || trackId;
  }

  function expandQueryGroups(rawQuery, synonymsMap) {
    const clean = String(rawQuery || "").trim();
    if (!clean) return [];
    const synonyms = synonymsMap || {};
    const dictKeys = Object.keys(synonyms).sort((a, b) => b.length - a.length);
    const rawTokens = clean.split(/\s+/).filter(Boolean);
    const groups = [];

    for (const token of rawTokens) {
      const lower = token.toLowerCase();
      if (synonyms[token]) {
        groups.push([lower, ...synonyms[token].map((s) => s.toLowerCase())]);
        continue;
      }
      if (/[\u4e00-\u9fff]/.test(token)) {
        let rest = token;
        let matchedAny = false;
        while (rest.length > 0) {
          let hit = null;
          for (const key of dictKeys) {
            if (rest.startsWith(key)) {
              hit = key;
              break;
            }
          }
          if (hit) {
            matchedAny = true;
            groups.push([hit.toLowerCase(), ...synonyms[hit].map((s) => s.toLowerCase())]);
            rest = rest.slice(hit.length);
          } else {
            const nextIdx = dictKeys.reduce((best, key) => {
              const idx = rest.indexOf(key);
              return idx > 0 && idx < best ? idx : best;
            }, rest.length);
            const piece = rest.slice(0, nextIdx).trim();
            if (piece) groups.push([piece.toLowerCase()]);
            rest = rest.slice(nextIdx);
          }
        }
        if (!matchedAny && groups.length === 0) {
          groups.push([lower]);
        }
      } else {
        groups.push([lower]);
      }
    }
    return groups;
  }

  function paperSearchBlob(paper) {
    if (paper._searchBlob !== undefined) return paper._searchBlob;
    const venue = paper.venue || {};
    const inst = paper.institution_channel || {};
    const parts = [
      paper.title,
      paper.abstract,
      paper.takeaway_zh,
      paper.arxiv_id,
      paper.doi,
      paper.work_id,
      ...(paper.authors || []),
      ...(paper.affiliations || []),
      ...(paper.matched_tracks || []),
      ...(paper.matched_track_labels || []),
      ...(inst.matched_institutions || []),
      ...((paper.method_tags || []).flatMap((t) => [t.id, t.label_zh, ...(t.matched_terms || [])])),
      ...((paper.carrier_tags || []).flatMap((t) => [t.id, t.label_zh, ...(t.matched_terms || [])])),
      venue.venue_name,
      venue.venue_series,
      venue.claimed_venue_hint,
      venue.venue_tier_label_zh,
    ];
    paper._searchBlob = parts.filter(Boolean).join(" \n ").toLowerCase();
    return paper._searchBlob;
  }

  function matchesQueryGroups(paper, groups) {
    if (!groups.length) return true;
    const blob = paperSearchBlob(paper);
    return groups.every((alts) => alts.some((term) => blob.includes(term)));
  }

  function referenceDateMs() {
    const endStr = state.data && state.data.window && state.data.window.end;
    const ms = parseIsoDate(endStr);
    if (ms !== null) return ms;
    const now = new Date();
    return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  }

  function sortPapers(list, sortBy) {
    const arr = list.slice();
    arr.sort((a, b) => {
      if (sortBy === "cross_track_count") {
        const diff = (b.cross_track_count || 0) - (a.cross_track_count || 0);
        if (diff !== 0) return diff;
      } else if (sortBy === "venue_tier") {
        const ra = (VENUE_TIER_META[(a.venue || {}).venue_tier] || VENUE_TIER_META.preprint).rank;
        const rb = (VENUE_TIER_META[(b.venue || {}).venue_tier] || VENUE_TIER_META.preprint).rank;
        if (ra !== rb) return ra - rb;
      } else if (sortBy === "institution_channel") {
        const ca = CHANNEL_ORDER[(a.institution_channel || {}).channel] ?? 9;
        const cb = CHANNEL_ORDER[(b.institution_channel || {}).channel] ?? 9;
        if (ca !== cb) return ca - cb;
      }
      const da = parseIsoDate(a.first_public_date) ?? -Infinity;
      const db = parseIsoDate(b.first_public_date) ?? -Infinity;
      if (db !== da) return db - da;
      const ct = (b.cross_track_count || 0) - (a.cross_track_count || 0);
      if (ct !== 0) return ct;
      return String(a.work_id || "").localeCompare(String(b.work_id || ""));
    });
    return arr;
  }

  function filterExplorePapers() {
    if (!state.data) return [];
    const f = state.filters;
    const pool = f.showUnverified
      ? state.data.date_unverified_papers || []
      : state.data.verified_papers || [];
    const synonyms = (state.data.taxonomy && state.data.taxonomy.zh_en_synonyms) || {};
    const queryGroups = expandQueryGroups(f.q, synonyms);
    const refMs = referenceDateMs();
    const dayLimit = f.days ? Number(f.days) : 0;

    const filtered = pool.filter((paper) => {
      if (f.track && !(paper.matched_tracks || []).includes(f.track)) return false;
      if (f.method && !(paper.method_tags || []).some((t) => t.id === f.method)) return false;
      if (f.carrier && !(paper.carrier_tags || []).some((t) => t.id === f.carrier)) return false;
      if (f.channel && (paper.institution_channel || {}).channel !== f.channel) return false;
      const venue = paper.venue || {};
      if (f.venueTier && venue.venue_tier !== f.venueTier) return false;
      if (f.venueSeries) {
        if (!venue.is_official_verified || venue.venue_series !== f.venueSeries) return false;
      }
      const os = paper.open_source || {};
      if (f.openSource && os.status !== f.openSource) return false;
      if (dayLimit > 0 && !f.showUnverified) {
        const pubMs = parseIsoDate(paper.first_public_date);
        if (pubMs === null) return false;
        const ageDays = Math.floor((refMs - pubMs) / 86400000);
        if (ageDays < 0 || ageDays >= dayLimit) return false;
      }
      if (!matchesQueryGroups(paper, queryGroups)) return false;
      return true;
    });

    return sortPapers(filtered, f.sort);
  }

  function escapeBibtex(value) {
    return String(value || "")
      .replace(/\\/g, "{\\textbackslash}")
      .replace(/([#$%&_])/g, "\\$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildBibtexKey(paper, usedKeys) {
    const firstAuthor = ((paper.authors || [])[0] || "paper").trim();
    const surname = (firstAuthor.includes(",") ? firstAuthor.split(",")[0] : firstAuthor.split(/\s+/).pop() || "paper")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    const yearMatch = String(paper.first_public_date || paper.publication_date || "").match(/\d{4}/);
    const year = yearMatch ? yearMatch[0] : "";
    const titleWord = (String(paper.title || "")
      .toLowerCase()
      .match(/[a-z0-9]+/g) || [])
      .find((w) => !["a", "an", "the"].includes(w)) || "";
    const prefix = String(paper.work_id || "paper").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8);
    let key = surname && year && titleWord ? `${surname}${year}${titleWord}` : (prefix || "paper");
    if (usedKeys) {
      let candidate = key;
      let idx = 2;
      while (usedKeys.has(candidate)) {
        candidate = `${key}${idx++}`;
      }
      usedKeys.add(candidate);
      key = candidate;
    }
    return key;
  }

  function paperToBibtex(paper, usedKeys) {
    const venue = paper.venue || {};
    const isOfficial = venue.is_official_verified === true;
    const isConf = isOfficial && ["main", "findings", "demo", "workshop"].includes(venue.venue_track);
    const isJournal = isOfficial && venue.venue_track === "journal";
    const entryType = isConf ? "inproceedings" : (isJournal ? "article" : "misc");
    const key = buildBibtexKey(paper, usedKeys);
    const yearMatch = String(
      (isOfficial ? paper.publication_date || venue.venue_year : paper.first_public_date) ||
      paper.first_public_date ||
      ""
    ).match(/\d{4}/);
    const fields = [
      ["title", escapeBibtex(paper.title || "")],
      ["author", escapeBibtex((paper.authors || []).join(" and "))],
      ["year", yearMatch ? yearMatch[0] : ""],
    ];
    if (isConf && venue.venue_name) fields.push(["booktitle", escapeBibtex(venue.venue_name)]);
    if (isJournal && venue.venue_name) fields.push(["journal", escapeBibtex(venue.venue_name)]);
    if (paper.arxiv_id) {
      fields.push(["eprint", paper.arxiv_id]);
      fields.push(["archivePrefix", "arXiv"]);
      if (paper.arxiv_categories && paper.arxiv_categories[0]) {
        fields.push(["primaryClass", paper.arxiv_categories[0]]);
      }
    }
    if (paper.doi) fields.push(["doi", paper.doi]);
    const url = paper.source_uri || paper.preprint_uri || (paper.arxiv_id ? `https://arxiv.org/abs/${paper.arxiv_id}` : "");
    if (url) fields.push(["url", url]);

    return `@${entryType}{${key},\n${fields.map(([k, v]) => `  ${k} = {${v}},`).join("\n")}\n}`;
  }

  function exportBibtexList(papers) {
    const used = new Set();
    return papers.map((p) => paperToBibtex(p, used)).join("\n\n") + (papers.length ? "\n" : "");
  }

  function csvCell(val) {
    const str = String(val ?? "");
    if (/[",\r\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
    return str;
  }

  function exportCsvList(papers) {
    const cols = [
      "work_id", "title", "authors", "first_public_date", "date_status", "tracks",
      "cross_track_count", "method_tags", "carrier_tags", "institution_channel",
      "matched_institutions", "venue_tier", "venue_name", "venue_track",
      "claimed_venue_hint", "open_source_status", "code_repos", "hf_resources",
      "project_pages", "arxiv_id", "doi", "source_uri", "takeaway_zh",
    ];
    const rows = [cols.join(",")];
    for (const p of papers) {
      const inst = p.institution_channel || {};
      const v = p.venue || {};
      const os = p.open_source || {};
      const values = [
        p.work_id,
        p.title,
        (p.authors || []).join("; "),
        p.first_public_date || "",
        p.date_status || "",
        (p.matched_tracks || []).join("; "),
        p.cross_track_count ?? 0,
        (p.method_tags || []).map((t) => t.id).join("; "),
        (p.carrier_tags || []).map((t) => t.id).join("; "),
        inst.channel || "",
        (inst.matched_institutions || []).join("; "),
        v.venue_tier || "",
        v.venue_name || "",
        v.venue_track || "",
        v.claimed_venue_hint || "",
        os.status || "",
        (os.code_repos || []).join("; "),
        (os.hf_resources || []).map((r) => r.url).join("; "),
        (os.project_pages || []).join("; "),
        p.arxiv_id || "",
        p.doi || "",
        p.source_uri || "",
        p.takeaway_zh || "",
      ];
      rows.push(values.map(csvCell).join(","));
    }
    return "\ufeff" + rows.join("\r\n") + "\r\n";
  }

  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderVenueBadge(venue) {
    const v = venue || { venue_tier: "preprint" };
    const meta = VENUE_TIER_META[v.venue_tier] || VENUE_TIER_META.preprint;
    if (v.venue_tier === "official_verified") {
      const name = v.venue_name || "官方核验录用";
      const trackLabel = VENUE_TRACK_LABELS[v.venue_track] || v.venue_track || "";
      return `<span class="badge ${meta.cls}" title="官方来源已核验录用">${escapeHtml(name)}${trackLabel ? " · " + escapeHtml(trackLabel) : ""}</span>`;
    }
    if (v.venue_tier === "under_review_or_withdrawn") {
      return `<span class="badge ${meta.cls}">${escapeHtml(v.venue_name || meta.label)}</span>`;
    }
    if (v.venue_tier === "unverified_claim") {
      const hint = v.claimed_venue_hint ? `待核验: ${v.claimed_venue_hint}` : meta.label;
      return `<span class="badge ${meta.cls}" title="作者自述或 S2 索引线索，未经官方核验，不计入官方录用">${escapeHtml(hint)}</span>`;
    }
    return `<span class="badge ${meta.cls}">${escapeHtml(meta.label)}</span>`;
  }

  function renderOpenSourceBadge(os) {
    const info = os || { status: "not_found" };
    const meta = OS_STATUS_META[info.status] || OS_STATUS_META.not_found;
    const count =
      info.status === "has_code"
        ? (info.code_repos || []).length
        : info.status === "weights_or_dataset_only"
          ? (info.hf_resources || []).length
          : info.status === "project_page_only"
            ? (info.project_pages || []).length
            : 0;
    const suffix = count > 1 ? ` (${count})` : "";
    return `<span class="badge ${meta.cls}" title="${escapeHtml(info.reproducibility_disclaimer || "")}">${escapeHtml(meta.label + suffix)}</span>`;
  }

  function renderPaperCard(paper) {
    const inst = paper.institution_channel || {};
    const os = paper.open_source || {};
    const authors = paper.authors || [];
    const authorText = authors.length > 4
      ? `${authors.slice(0, 4).join(", ")} 等 ${authors.length} 人`
      : (authors.join(", ") || "作者未详");
    const dateLabel = paper.date_verified_bucket
      ? (paper.first_public_date || "未知日期")
      : `日期未核验 (出版日: ${paper.publication_date || "—"})`;
    const primaryUrl = safeUrl(paper.source_uri || paper.preprint_uri);
    const pdfUrl = safeUrl(paper.open_access_pdf);
    const codeUrl = safeUrl((os.code_repos || [])[0]);
    const hfUrl = safeUrl(((os.hf_resources || [])[0] || {}).url);
    const projectUrl = safeUrl((os.project_pages || [])[0]);

    const summaryText = paper.takeaway_zh
      ? paper.takeaway_zh
      : (paper.abstract ? (paper.abstract.length > 210 ? paper.abstract.slice(0, 210) + "…" : paper.abstract) : "暂无摘要。");

    const trackBadges = (paper.matched_tracks || [])
      .map((tid) => `<span class="badge">${escapeHtml(getTrackLabel(tid))}</span>`)
      .join("");
    const secondaryBadges = [
      ...(paper.method_tags || []).slice(0, 3).map((t) => `<span class="tag">${escapeHtml(t.label_zh)}</span>`),
      ...(paper.carrier_tags || []).slice(0, 2).map((t) => `<span class="tag">${escapeHtml(t.label_zh)}</span>`),
    ].join("");
    const instText = (inst.matched_institutions || []).length
      ? `${inst.label_zh || CHANNEL_LABELS[inst.channel] || ""} · ${inst.matched_institutions.slice(0, 2).join(" / ")}`
      : (inst.label_zh || CHANNEL_LABELS[inst.channel] || "");

    return `
      <article class="paper-card" data-work-id="${escapeHtml(paper.work_id)}">
        <div class="paper-badges">
          ${paper.cross_track_count >= 2 ? `<span class="badge badge-cross">跨 ${paper.cross_track_count} 赛道亮点</span>` : ""}
          ${renderVenueBadge(paper.venue)}
          ${renderOpenSourceBadge(os)}
          ${!paper.date_verified_bucket ? `<span class="badge badge-soon">日期未核验隔离区</span>` : ""}
        </div>
        <h3 class="paper-title">
          <a href="#paper-${encodeURIComponent(paper.work_id || "")}" class="js-open-drawer" data-work-id="${escapeHtml(paper.work_id)}">${escapeHtml(paper.title || "Untitled")}</a>
        </h3>
        <div class="paper-meta">
          <span>📅 ${escapeHtml(dateLabel)}</span>
          ${paper.arxiv_id ? `<span>arXiv:${escapeHtml(paper.arxiv_id)}</span>` : ""}
          ${instText ? `<span title="${escapeHtml(inst.non_scoring_note || "")}">🏛 ${escapeHtml(instText)}</span>` : ""}
        </div>
        <p class="paper-meta">${escapeHtml(authorText)}</p>
        <p class="paper-summary">${paper.takeaway_zh ? "<strong>核心提炼：</strong>" : ""}${escapeHtml(summaryText)}</p>
        <div class="paper-badges">
          ${trackBadges}
          ${secondaryBadges}
        </div>
        <div class="paper-actions">
          <button type="button" class="button js-open-drawer" data-work-id="${escapeHtml(paper.work_id)}">详情与证据</button>
          ${primaryUrl ? `<a class="button button-quiet" href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer">原文</a>` : ""}
          ${pdfUrl ? `<a class="button button-quiet" href="${escapeHtml(pdfUrl)}" target="_blank" rel="noopener noreferrer">PDF</a>` : ""}
          ${codeUrl ? `<a class="button button-quiet" href="${escapeHtml(codeUrl)}" target="_blank" rel="noopener noreferrer">代码仓</a>` : ""}
          ${hfUrl ? `<a class="button button-quiet" href="${escapeHtml(hfUrl)}" target="_blank" rel="noopener noreferrer">HuggingFace</a>` : ""}
          ${projectUrl ? `<a class="button button-quiet" href="${escapeHtml(projectUrl)}" target="_blank" rel="noopener noreferrer">项目页</a>` : ""}
          <button type="button" class="button button-quiet js-copy-bib" data-work-id="${escapeHtml(paper.work_id)}">复制 BibTeX</button>
        </div>
      </article>
    `;
  }

  function renderBarRows(items, total) {
    if (!items.length) return `<p class="empty-state">暂无统计数据。</p>`;
    const denom = Math.max(total || 1, 1);
    return items
      .map((item) => {
        const pct = Math.round((item.value / denom) * 100);
        return `
          <div class="bar-row">
            <span class="bar-label">${escapeHtml(item.label)}</span>
            <div class="bar-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
              <span class="bar-fill" style="width:${pct}%;--bar-color:${item.color || "var(--accent)"}"></span>
            </div>
            <span class="bar-value">${item.value} (${pct}%)</span>
          </div>
        `;
      })
      .join("");
  }

  function findPaperById(workId) {
    if (!state.data || !workId) return null;
    return (
      (state.data.verified_papers || []).find((p) => p.work_id === workId) ||
      (state.data.date_unverified_papers || []).find((p) => p.work_id === workId) ||
      null
    );
  }

  function switchView(viewName, pushHash = true) {
    const valid = ["overview", "explore", "timeline", "venues", "code", "console"];
    const target = valid.includes(viewName) ? viewName : "overview";
    state.activeView = target;

    document.querySelectorAll(".nav-tab[data-view]").forEach((tab) => {
      const active = tab.dataset.view === target;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll("section.view").forEach((sec) => {
      sec.hidden = sec.id !== `view-${target}`;
    });
    if (pushHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
  }

  function jumpToExplore(overrides) {
    Object.assign(state.filters, {
      q: "",
      track: "",
      method: "",
      carrier: "",
      channel: "",
      days: "",
      venueTier: "",
      venueSeries: "",
      openSource: "",
      sort: "first_public_date",
      showUnverified: false,
    }, overrides);
    syncFilterControls();
    renderExplore();
    switchView("explore");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncFilterControls() {
    const f = state.filters;
    $("f-q").value = f.q;
    $("f-track").value = f.track;
    $("f-method").value = f.method;
    $("f-carrier").value = f.carrier;
    $("f-channel").value = f.channel;
    $("f-days").value = f.days;
    $("f-venue-tier").value = f.venueTier;
    $("f-venue-series").value = f.venueSeries;
    $("f-os").value = f.openSource;
    $("f-sort").value = f.sort;
    $("f-show-unverified").checked = Boolean(f.showUnverified);
  }

  function populateDynamicSelects() {
    if (!state.data) return;
    const taxonomy = state.data.taxonomy || {};
    const stats = state.data.stats || {};

    const fillSelect = (id, defaultLabel, options) => {
      const sel = $(id);
      if (!sel) return;
      const prev = sel.value;
      sel.innerHTML = `<option value="">${escapeHtml(defaultLabel)}</option>` +
        options.map((o) => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join("");
      sel.value = prev;
    };

    const tracks = state.data.tracks || [];
    const trackOpts = tracks.map((t) => ({
      value: t.track_id,
      label: `${t.label_zh} (${(stats.by_track || {})[t.track_id] || 0})`,
    }));
    if (trackOpts.length) {
      fillSelect("f-track", "全部赛道", trackOpts);
      fillSelect("timeline-track", "全部赛道", trackOpts);
    }

    const methodCounts = stats.by_method_tag || {};
    fillSelect(
      "f-method",
      "全部方法",
      (taxonomy.method_tags || []).map((t) => ({
        value: t.id,
        label: `${t.label_zh} (${methodCounts[t.id] || 0})`,
      }))
    );

    const carrierCounts = stats.by_carrier_tag || {};
    fillSelect(
      "f-carrier",
      "全部载体",
      (taxonomy.carrier_tags || []).map((t) => ({
        value: t.id,
        label: `${t.label_zh} (${carrierCounts[t.id] || 0})`,
      }))
    );

    const seriesCounts = stats.by_official_venue_series || {};
    const seriesOpts = Object.entries(seriesCounts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([series, cnt]) => ({ value: series, label: `${series} (${cnt})` }));
    fillSelect("f-venue-series", "全部官方核验系列", seriesOpts);
  }

  function renderMetaBar() {
    if (!state.data) return;
    const w = state.data.window || {};
    $("meta-window").textContent = w.start && w.end ? `${w.start} 至 ${w.end}` : "未指定";
    $("meta-generated").textContent = formatDateTime(state.data.generated_at);
  }

  function renderOverview() {
    if (!state.data) return;
    const stats = state.data.stats || {};
    const verified = state.data.verified_papers || [];
    const byTier = stats.by_venue_tier || {};
    const byOs = stats.by_open_source_status || {};
    const officialCount = byTier.official_verified || 0;
    const codeOrHfCount = (byOs.has_code || 0) + (byOs.weights_or_dataset_only || 0);

    const kpis = [
      { label: "已核验首公开日", value: stats.total_verified || 0, action: () => jumpToExplore({}) },
      { label: "近 7 天新增", value: stats.recent_7d_count || 0, action: () => jumpToExplore({ days: "7" }) },
      { label: "近 30 天新增", value: stats.recent_30d_count || 0, action: () => jumpToExplore({ days: "30" }) },
      { label: "近 90 天新增", value: stats.recent_90d_count || 0, action: () => jumpToExplore({ days: "90" }) },
      { label: "跨赛道论文 (≥2)", value: stats.cross_track_count || 0, action: () => jumpToExplore({ sort: "cross_track_count" }) },
      { label: "官方核验录用", value: officialCount, action: () => jumpToExplore({ venueTier: "official_verified" }) },
      { label: "含代码或模型链接", value: codeOrHfCount, action: () => jumpToExplore({ openSource: "has_code" }) },
      { label: "日期未核验 (隔离区)", value: stats.date_unverified_count || 0, action: () => jumpToExplore({ showUnverified: true }) },
    ];

    const kpiGrid = $("kpi-grid");
    kpiGrid.innerHTML = kpis
      .map((k, idx) => `
        <article class="kpi-card" role="button" tabindex="0" data-kpi-idx="${idx}" style="cursor:pointer">
          <p class="kpi-label">${escapeHtml(k.label)}</p>
          <p class="kpi-value">${k.value}</p>
        </article>
      `)
      .join("");
    kpiGrid.querySelectorAll("[data-kpi-idx]").forEach((el) => {
      const fn = kpis[Number(el.dataset.kpiIdx)].action;
      el.addEventListener("click", fn);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          fn();
        }
      });
    });

    const crossPapers = verified.filter((p) => (p.cross_track_count || 0) >= 2).slice(0, 6);
    $("cross-track-section").innerHTML = crossPapers.length
      ? crossPapers.map(renderPaperCard).join("")
      : `<p class="empty-state">当前时间窗内暂未命中跨双赛道论文。</p>`;

    const tracks = state.data.tracks || [];
    const osByTrack = stats.open_source_by_track || {};
    $("tracks-grid").innerHTML = tracks
      .map((t) => {
        const cnt = (stats.by_track || {})[t.track_id] || 0;
        const tOs = osByTrack[t.track_id] || {};
        const codeCnt = (tOs.has_code || 0) + (tOs.weights_or_dataset_only || 0);
        return `
          <article class="track-card js-jump-track" data-track="${escapeHtml(t.track_id)}" role="button" tabindex="0" style="cursor:pointer">
            <h3>${escapeHtml(t.label_zh)}</h3>
            <p>已核验 <strong>${cnt}</strong> 篇 · 代码/模型 <strong>${codeCnt}</strong> 篇</p>
          </article>
        `;
      })
      .join("") || `<p class="empty-state">暂无赛道配置。</p>`;

    const taxonomy = state.data.taxonomy || {};
    const mCounts = stats.by_method_tag || {};
    const cCounts = stats.by_carrier_tag || {};
    const tagButtons = [
      ...(taxonomy.method_tags || [])
        .filter((t) => (mCounts[t.id] || 0) > 0)
        .sort((a, b) => (mCounts[b.id] || 0) - (mCounts[a.id] || 0))
        .map((t) => `<button type="button" class="tag js-jump-method" data-id="${escapeHtml(t.id)}">${escapeHtml(t.label_zh)} (${mCounts[t.id]})</button>`),
      ...(taxonomy.carrier_tags || [])
        .filter((t) => (cCounts[t.id] || 0) > 0)
        .sort((a, b) => (cCounts[b.id] || 0) - (cCounts[a.id] || 0))
        .map((t) => `<button type="button" class="tag js-jump-carrier" data-id="${escapeHtml(t.id)}">${escapeHtml(t.label_zh)} (${cCounts[t.id]})</button>`),
    ];
    $("quick-tags").innerHTML = tagButtons.length
      ? tagButtons.join("")
      : `<p class="empty-state">暂无命中二级标签。</p>`;

    const total = stats.total_verified || 0;
    $("overview-venue-bars").innerHTML = renderBarRows(
      Object.entries(VENUE_TIER_META).map(([key, meta]) => ({
        label: meta.label,
        value: byTier[key] || 0,
        color: meta.bar,
      })),
      total
    );
    $("overview-code-bars").innerHTML = renderBarRows(
      Object.entries(OS_STATUS_META).map(([key, meta]) => ({
        label: meta.label,
        value: byOs[key] || 0,
        color: meta.bar,
      })),
      total
    );

    const latest = verified.slice(0, 12);
    $("latest-papers").innerHTML = latest.length
      ? latest.map(renderPaperCard).join("")
      : `<p class="empty-state">暂无已核验论文。</p>`;
  }

  function renderExplore() {
    const results = filterExplorePapers();
    state.filteredExplore = results;
    const isIso = Boolean(state.filters.showUnverified);
    $("explore-isolation").hidden = !isIso;

    const totalPool = state.data
      ? (isIso ? (state.data.date_unverified_papers || []).length : (state.data.verified_papers || []).length)
      : 0;
    $("explore-count").textContent = isIso
      ? `日期未核验隔离区：命中 ${results.length} / ${totalPool} 篇（不计入主时间线与统计）`
      : `已核验首公开日论文：命中 ${results.length} / ${totalPool} 篇（零学术评分排序）`;

    const listEl = $("explore-list");
    if (!results.length) {
      listEl.innerHTML = `<p class="empty-state">当前筛选条件下没有匹配论文，请尝试放宽关键词或筛选维度。</p>`;
      return;
    }
    const capped = results.slice(0, 200);
    listEl.innerHTML = capped.map(renderPaperCard).join("") +
      (results.length > 200 ? `<p class="empty-state">已展示前 200 篇，共命中 ${results.length} 篇，可通过上方导出按钮导出完整结果。</p>` : "");
  }

  function renderTimeline() {
    if (!state.data) return;
    const t = state.timeline;
    const papers = (state.data.verified_papers || []).filter((p) => {
      if (t.track && !(p.matched_tracks || []).includes(t.track)) return false;
      if (t.officialOnly && !(p.venue && p.venue.is_official_verified)) return false;
      if (t.codeOnly && !(p.open_source && p.open_source.status === "has_code")) return false;
      return Boolean(p.first_public_date);
    });

    const groups = new Map();
    for (const p of papers) {
      const day = p.first_public_date;
      if (!groups.has(day)) groups.set(day, []);
      groups.get(day).push(p);
    }

    const days = Array.from(groups.keys()).sort((a, b) => b.localeCompare(a));
    const el = $("timeline-list");
    if (!days.length) {
      el.innerHTML = `<p class="empty-state">当前筛选条件下暂无已核验首次公开日的论文。</p>`;
      return;
    }

    el.innerHTML = days
      .map((day, idx) => {
        const items = groups.get(day);
        const officialCnt = items.filter((p) => p.venue && p.venue.is_official_verified).length;
        const codeCnt = items.filter((p) => p.open_source && p.open_source.status === "has_code").length;
        const crossCnt = items.filter((p) => (p.cross_track_count || 0) >= 2).length;
        return `
          <details class="timeline-day" ${idx < 5 ? "open" : ""}>
            <summary class="timeline-date" style="cursor:pointer">
              ${escapeHtml(day)} · 共 ${items.length} 篇
              ${officialCnt ? ` · 官方录用 ${officialCnt}` : ""}
              ${codeCnt ? ` · 有代码 ${codeCnt}` : ""}
              ${crossCnt ? ` · 跨赛道 ${crossCnt}` : ""}
            </summary>
            <div class="paper-list" style="margin-top:0.65rem">
              ${items.map(renderPaperCard).join("")}
            </div>
          </details>
        `;
      })
      .join("");
  }

  function renderVenues() {
    if (!state.data) return;
    const stats = state.data.stats || {};
    const verified = state.data.verified_papers || [];
    const byTier = stats.by_venue_tier || {};

    $("venue-tier-bars").innerHTML = renderBarRows(
      Object.entries(VENUE_TIER_META).map(([key, meta]) => ({
        label: meta.label,
        value: byTier[key] || 0,
        color: meta.bar,
      })),
      stats.total_verified || 0
    );

    const seriesTrackCounts = new Map();
    for (const p of verified) {
      const v = p.venue || {};
      if (!v.is_official_verified) continue;
      const series = v.venue_series || v.venue_name || "其他官方出版物";
      const track = v.venue_track || "unknown";
      const key = `${series}|||${track}`;
      seriesTrackCounts.set(key, (seriesTrackCounts.get(key) || 0) + 1);
    }

    const rows = Array.from(seriesTrackCounts.entries())
      .map(([k, count]) => {
        const [series, track] = k.split("|||");
        return { series, track, count };
      })
      .sort((a, b) => b.count - a.count || a.series.localeCompare(b.series));

    const tbody = $("official-venues-grid");
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="3" class="empty-state">当前近窗暂未命中官方四源核验录用论文（预印本与作者自述线索不会混入此表）。</td></tr>`;
    } else {
      tbody.innerHTML = rows
        .map((r) => `
          <tr class="js-jump-venue-series" data-series="${escapeHtml(r.series)}" style="cursor:pointer" title="点击跳转到该官方会议筛选结果">
            <td><strong>${escapeHtml(r.series)}</strong></td>
            <td><span class="badge badge-official">${escapeHtml(VENUE_TRACK_LABELS[r.track] || r.track)}</span></td>
            <td>${r.count}</td>
          </tr>
        `)
        .join("");
    }

    const claims = verified.filter((p) => p.venue && p.venue.venue_tier === "unverified_claim");
    $("unverified-claims-list").innerHTML = claims.length
      ? claims.map(renderPaperCard).join("")
      : `<p class="empty-state">当前无待官方核验的作者自述或 S2 线索。</p>`;
  }

  function renderCodeView() {
    if (!state.data) return;
    const stats = state.data.stats || {};
    const verified = state.data.verified_papers || [];
    const byOs = stats.by_open_source_status || {};

    $("code-status-bars").innerHTML = renderBarRows(
      Object.entries(OS_STATUS_META).map(([key, meta]) => ({
        label: meta.label,
        value: byOs[key] || 0,
        color: meta.bar,
      })),
      stats.total_verified || 0
    );

    const tracks = state.data.tracks || [];
    const osByTrack = stats.open_source_by_track || {};
    const trackBars = tracks.map((t) => {
      const totalInTrack = (stats.by_track || {})[t.track_id] || 0;
      const dist = osByTrack[t.track_id] || {};
      const openCnt = (dist.has_code || 0) + (dist.weights_or_dataset_only || 0);
      const pct = totalInTrack ? Math.round((openCnt / totalInTrack) * 100) : 0;
      return `
        <div class="bar-row">
          <span class="bar-label">${escapeHtml(t.label_zh)}</span>
          <div class="bar-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
            <span class="bar-fill" style="width:${pct}%;--bar-color:var(--teal)"></span>
          </div>
          <span class="bar-value">${openCnt}/${totalInTrack} (${pct}%)</span>
        </div>
      `;
    });
    $("code-by-track").innerHTML = trackBars.length ? trackBars.join("") : `<p class="empty-state">暂无赛道开源统计。</p>`;

    const list = verified.filter((p) => {
      const status = (p.open_source || {}).status || "not_found";
      if (state.codeFilter) return status === state.codeFilter;
      return status !== "not_found";
    });
    $("code-papers-list").innerHTML = list.length
      ? list.map(renderPaperCard).join("")
      : `<p class="empty-state">当前筛选条件下暂无公开代码、模型或项目页记录。</p>`;
  }

  function renderSourceStatusPanel() {
    const panel = $("source-status-panel");
    if (!panel || !state.data) return;
    const statusMap = state.data.source_status_by_track || {};
    const quota = state.data.quota_warnings || [];
    const vs = state.data.verification_summary || {};
    const blocks = [];

    if (quota.length) {
      blocks.push(`<div class="isolation-banner" style="margin-bottom:0.75rem">${quota.map(escapeHtml).join("<br>")}</div>`);
    }
    blocks.push(
      `<p class="section-note" style="margin-bottom:0.65rem">四源会议核验统计：缓存命中 ${vs.cache_hits || 0} · 实时核验 ${vs.live_checked || 0} · 异常降级 ${vs.live_errors || 0} · 预算跳过 ${vs.skipped_by_budget || 0}</p>`
    );

    const entries = Object.entries(statusMap);
    if (entries.length) {
      blocks.push(
        entries
          .map(([tid, sources]) => {
            const pills = (sources || [])
              .map((s) => {
                const ok = s.status === "ok" || s.status === "simulated";
                const cls = ok ? "badge-code" : "badge-claim";
                const extra = s.error && s.error.code ? ` (${s.error.code})` : "";
                return `<span class="badge ${cls}">${escapeHtml(s.source || "source")}: ${escapeHtml(s.status || "unknown")}${escapeHtml(extra)}</span>`;
              })
              .join(" ");
            return `<div style="margin-bottom:0.5rem"><strong>${escapeHtml(getTrackLabel(tid))}</strong><div class="paper-badges" style="margin-top:0.25rem">${pills || '<span class="badge">无记录</span>'}</div></div>`;
          })
          .join("")
      );
    } else {
      blocks.push(`<p class="empty-state">暂无来源运行状态记录。</p>`);
    }
    panel.innerHTML = blocks.join("");
  }

  function openDrawer(paper) {
    if (!paper) return;
    state.currentDrawerPaper = paper;
    const venue = paper.venue || {};
    const os = paper.open_source || {};
    const inst = paper.institution_channel || {};
    const drawer = $("paper-drawer");
    const backdrop = $("drawer-backdrop");
    $("drawer-title").textContent = "论文详情与核验依据";

    const venueSourcesHtml = (venue.venue_sources || [])
      .map((s) => {
        const u = safeUrl(s.uri);
        const label = `${s.source || "source"}${s.venue_status ? ` (${s.venue_status})` : ""}`;
        return u
          ? `<li><a href="${escapeHtml(u)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a></li>`
          : `<li>${escapeHtml(label)}</li>`;
      })
      .join("");

    const tagEvidence = [
      ...(paper.method_tags || []).map((t) => `<li><strong>${escapeHtml(t.label_zh)}</strong>（方法）：命中 <code>${escapeHtml((t.matched_terms || []).join(", "))}</code></li>`),
      ...(paper.carrier_tags || []).map((t) => `<li><strong>${escapeHtml(t.label_zh)}</strong>（载体）：命中 <code>${escapeHtml((t.matched_terms || []).join(", "))}</code></li>`),
    ].join("");

    const linkGroup = (label, urls) => {
      const valid = (urls || []).map((item) => (typeof item === "string" ? { url: item, type: "" } : item)).filter((x) => safeUrl(x.url));
      if (!valid.length) return "";
      return `<p><strong>${escapeHtml(label)}：</strong>${valid
        .map((x) => `<a href="${escapeHtml(safeUrl(x.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(x.url)}</a>${x.type ? ` (${escapeHtml(x.type)})` : ""}`)
        .join(" · ")}</p>`;
    };

    const primaryUrl = safeUrl(paper.source_uri || paper.preprint_uri);
    const pdfUrl = safeUrl(paper.open_access_pdf);

    $("drawer-body").innerHTML = `
      <div style="display:grid;gap:1rem">
        <div class="paper-badges">
          ${paper.cross_track_count >= 2 ? `<span class="badge badge-cross">跨 ${paper.cross_track_count} 赛道亮点</span>` : ""}
          ${renderVenueBadge(venue)}
          ${renderOpenSourceBadge(os)}
          ${!paper.date_verified_bucket ? `<span class="badge badge-soon">日期未核验隔离区</span>` : ""}
        </div>

        <h3 style="font-size:1.15rem">${escapeHtml(paper.title || "")}</h3>

        <div class="paper-meta">
          <span>首次公开日：${escapeHtml(paper.first_public_date || "未核验")}</span>
          ${paper.publication_date ? `<span>出版日：${escapeHtml(paper.publication_date)}</span>` : ""}
          ${paper.arxiv_id ? `<span>arXiv: ${escapeHtml(paper.arxiv_id)}</span>` : ""}
          ${paper.doi ? `<span>DOI: ${escapeHtml(paper.doi)}</span>` : ""}
        </div>

        ${paper.takeaway_zh ? `<div class="notice"><strong>中文核心提炼：</strong>${escapeHtml(paper.takeaway_zh)}</div>` : ""}

        <div>
          <p><strong>作者：</strong>${escapeHtml((paper.authors || []).join(", ") || "未提供")}</p>
          <p style="margin-top:0.35rem"><strong>机构通道：</strong>${escapeHtml(inst.label_zh || CHANNEL_LABELS[inst.channel] || "开放发现通道")}
            ${(inst.matched_institutions || []).length ? `（${escapeHtml(inst.matched_institutions.join("、"))}）` : ""}
          </p>
          <p class="section-note">${escapeHtml(inst.non_scoring_note || "机构仅代表发现通道优先级，绝不代表学术质量加分")}</p>
        </div>

        <section class="panel">
          <h4 style="margin:0 0 0.45rem;font-size:0.9rem">发表会议核验详情</h4>
          <p>状态：<strong>${escapeHtml(venue.venue_tier_label_zh || (VENUE_TIER_META[venue.venue_tier] || {}).label || "仅预印本")}</strong>
            ${venue.venue_name ? ` · ${escapeHtml(venue.venue_name)}` : ""}
            ${venue.venue_track ? ` (${escapeHtml(VENUE_TRACK_LABELS[venue.venue_track] || venue.venue_track)})` : ""}
          </p>
          ${venue.claimed_venue_hint ? `<p class="section-note" style="margin-top:0.3rem">待核验线索：${escapeHtml(venue.claimed_venue_hint)}（来源：${escapeHtml(venue.claim_source || "unknown")}，未经四源官方证实，不计入官方录用）</p>` : ""}
          ${venue.verified_at ? `<p class="section-note" style="margin-top:0.25rem">核验时间：${escapeHtml(formatDateTime(venue.verified_at))}</p>` : ""}
          ${venueSourcesHtml ? `<ul style="margin:0.45rem 0 0;padding-left:1.2rem">${venueSourcesHtml}</ul>` : ""}
          ${state.apiConnected ? `<div style="margin-top:0.65rem"><button type="button" class="button button-primary" id="btn-drawer-verify">实时四源核验此论文</button></div>` : ""}
        </section>

        <section class="panel">
          <h4 style="margin:0 0 0.45rem;font-size:0.9rem">代码与开源资源（零 GitHub API 静态提取）</h4>
          <p>状态：<strong>${escapeHtml(os.status_label_zh || (OS_STATUS_META[os.status] || {}).label || "暂未发现")}</strong></p>
          ${linkGroup("代码仓库", os.code_repos)}
          ${linkGroup("Hugging Face 资源", os.hf_resources)}
          ${linkGroup("项目主页", os.project_pages)}
          <p class="section-note" style="margin-top:0.35rem">${escapeHtml(os.reproducibility_disclaimer || "公开代码/链接不等于可独立复现")}</p>
        </section>

        <section class="panel">
          <h4 style="margin:0 0 0.45rem;font-size:0.9rem">分类与规则标签命中依据</h4>
          <p>一级赛道：${(paper.matched_tracks || []).map((tid) => escapeHtml(getTrackLabel(tid))).join(" / ") || "—"}</p>
          ${tagEvidence ? `<ul style="margin:0.45rem 0 0;padding-left:1.2rem">${tagEvidence}</ul>` : `<p class="section-note" style="margin-top:0.3rem">未命中二级方法/载体规则词。</p>`}
        </section>

        <section class="panel">
          <h4 style="margin:0 0 0.45rem;font-size:0.9rem">原始摘要</h4>
          <p style="font-size:0.875rem;color:var(--text-secondary)">${escapeHtml(paper.abstract || "暂无摘要。")}</p>
        </section>

        <div class="button-group">
          ${primaryUrl ? `<a class="button button-primary" href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer">打开原文页面</a>` : ""}
          ${pdfUrl ? `<a class="button" href="${escapeHtml(pdfUrl)}" target="_blank" rel="noopener noreferrer">查看 PDF</a>` : ""}
          <button type="button" class="button" id="btn-drawer-bib">复制 BibTeX</button>
        </div>
      </div>
    `;

    const bibBtn = $("btn-drawer-bib");
    if (bibBtn) {
      bibBtn.addEventListener("click", () => copyBibtex(paper));
    }
    const verifyBtn = $("btn-drawer-verify");
    if (verifyBtn) {
      verifyBtn.addEventListener("click", () => verifySinglePaperLive(paper, verifyBtn));
    }

    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    const drawer = $("paper-drawer");
    const backdrop = $("drawer-backdrop");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
    state.currentDrawerPaper = null;
  }

  async function copyBibtex(paper) {
    const text = paperToBibtex(paper);
    try {
      await navigator.clipboard.writeText(text);
      showToast("BibTeX 已复制到剪贴板");
    } catch (_err) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("BibTeX 已复制到剪贴板");
    }
  }

  function renderAll() {
    if (!state.data) return;
    populateDynamicSelects();
    renderMetaBar();
    renderOverview();
    renderExplore();
    renderTimeline();
    renderVenues();
    renderCodeView();
    renderSourceStatusPanel();
  }

  function setApiConnected(connected) {
    state.apiConnected = connected;
    const badge = $("api-status-badge");
    const hint = $("console-static-hint");
    const fieldset = document.querySelector("#console-form fieldset");
    const out = $("console-output");

    if (connected) {
      badge.textContent = "本地服务已连接";
      badge.dataset.status = "connected";
      if (hint) hint.hidden = true;
      if (fieldset) fieldset.disabled = false;
      if (out && out.textContent.includes("等待本地服务连接")) {
        out.textContent = "已连接本地 FastAPI 服务。可配置参数后触发多赛道扫描或批量四源会议核验。";
      }
    } else {
      badge.textContent = "静态离线模式";
      badge.dataset.status = "offline";
      if (hint) hint.hidden = false;
      if (fieldset) fieldset.disabled = true;
    }
  }

  async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 4000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const resp = await fetch(url, { ...options, signal: ctrl.signal });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return await resp.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadInitialData() {
    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    if (isHttp) {
      try {
        const health = await fetchJsonWithTimeout("/api/health", {}, 2500);
        if (health && health.status === "ok") {
          setApiConnected(true);
          try {
            const liveIndex = await fetchJsonWithTimeout("/api/index", {}, 8000);
            if (liveIndex && liveIndex.verified_papers) {
              state.data = liveIndex;
              renderAll();
              return;
            }
          } catch (_e) {
            // Fall through to static index.json if backend has no snapshot yet.
          }
        }
      } catch (_e) {
        setApiConnected(false);
      }

      try {
        state.data = await fetchJsonWithTimeout("./data/index.json", {}, 8000);
        renderAll();
        return;
      } catch (_e) {
        // Fall through to embedded data/index.js
      }
    } else {
      setApiConnected(false);
    }

    if (window.__KONGHAI_RADAR_DATA__) {
      state.data = window.__KONGHAI_RADAR_DATA__;
      renderAll();
    } else {
      showToast("未找到雷达索引数据，请先运行构建命令生成 dist/data/index.json");
    }
  }

  async function verifySinglePaperLive(paper, buttonEl) {
    if (!state.apiConnected) return;
    buttonEl.disabled = true;
    buttonEl.textContent = "四源核验中…";
    try {
      const resp = await fetchJsonWithTimeout(
        "/api/verify-venue",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            work_id: paper.work_id,
            title: paper.title,
            arxiv_id: paper.arxiv_id,
            doi: paper.doi,
          }),
        },
        45000
      );
      if (resp && resp.index_payload) {
        state.data = resp.index_payload;
        renderAll();
        const refreshed = findPaperById(paper.work_id);
        if (refreshed) openDrawer(refreshed);
      }
      showToast(`核验完成：${(resp.venue && resp.venue.venue_tier_label_zh) || "已更新"}`);
    } catch (err) {
      showToast(`核验失败：${err.message}`);
    } finally {
      buttonEl.disabled = false;
      buttonEl.textContent = "实时四源核验此论文";
    }
  }

  async function handleConsoleScan(ev) {
    ev.preventDefault();
    if (!state.apiConnected) return;
    const form = $("console-form");
    const tracks = Array.from(form.querySelectorAll('input[name="tracks"]:checked')).map((el) => el.value);
    if (!tracks.length) {
      showToast("请至少选择一个赛道");
      return;
    }
    const payload = {
      tracks,
      window_months: Number($("console-window-months").value || 3),
      channel: $("console-channel").value || "all",
      verify_limit: Number($("console-verify-limit").value || 12),
    };
    const out = $("console-output");
    const btnScan = $("btn-run-scan");
    const btnBatch = $("btn-run-verify-batch");
    btnScan.disabled = true;
    btnBatch.disabled = true;
    out.textContent = `正在执行多赛道扫描...\n参数: ${JSON.stringify(payload, null, 2)}`;

    try {
      const resp = await fetchJsonWithTimeout(
        "/api/scan",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
        180000
      );
      if (resp && resp.index_payload) {
        state.data = resp.index_payload;
        renderAll();
      }
      out.textContent = `扫描与静态重建完成 (${formatDateTime(new Date().toISOString())})\n` +
        JSON.stringify(resp.summary || resp.stats || {}, null, 2);
      showToast("扫描完成并已刷新全部视图");
    } catch (err) {
      out.textContent = `扫描失败: ${err.message}`;
      showToast(`扫描失败：${err.message}`);
    } finally {
      btnScan.disabled = false;
      btnBatch.disabled = false;
    }
  }

  async function handleConsoleVerifyBatch() {
    if (!state.apiConnected) return;
    const limit = Number($("console-verify-limit").value || 12);
    const out = $("console-output");
    const btnScan = $("btn-run-scan");
    const btnBatch = $("btn-run-verify-batch");
    btnScan.disabled = true;
    btnBatch.disabled = true;
    out.textContent = `正在对最多 ${limit} 篇候选执行增量四源会议核验...`;

    try {
      const resp = await fetchJsonWithTimeout(
        "/api/verify-batch",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ verify_limit: limit }),
        },
        180000
      );
      if (resp && resp.index_payload) {
        state.data = resp.index_payload;
        renderAll();
      }
      out.textContent = `批量四源核验完成 (${formatDateTime(new Date().toISOString())})\n` +
        JSON.stringify(resp.verification_summary || {}, null, 2);
      showToast("批量四源核验完成");
    } catch (err) {
      out.textContent = `批量核验失败: ${err.message}`;
      showToast(`批量核验失败：${err.message}`);
    } finally {
      btnScan.disabled = false;
      btnBatch.disabled = false;
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("konghai-radar-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    }
    $("theme-toggle").addEventListener("click", () => {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const current = document.documentElement.dataset.theme || (prefersDark ? "dark" : "light");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("konghai-radar-theme", next);
      showToast(next === "dark" ? "已切换深色主题" : "已切换浅色主题");
    });
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab[data-view]").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    $("global-search-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      jumpToExplore({ q: $("global-search").value.trim() });
    });

    const filterInputs = [
      ["f-q", "q", "input"],
      ["f-track", "track", "change"],
      ["f-method", "method", "change"],
      ["f-carrier", "carrier", "change"],
      ["f-channel", "channel", "change"],
      ["f-days", "days", "change"],
      ["f-venue-tier", "venueTier", "change"],
      ["f-venue-series", "venueSeries", "change"],
      ["f-os", "openSource", "change"],
      ["f-sort", "sort", "change"],
    ];
    for (const [id, key, eventName] of filterInputs) {
      $(id).addEventListener(eventName, (ev) => {
        state.filters[key] = ev.target.value;
        renderExplore();
      });
    }
    $("f-show-unverified").addEventListener("change", (ev) => {
      state.filters.showUnverified = ev.target.checked;
      renderExplore();
    });
    $("explore-filters").addEventListener("reset", () => {
      setTimeout(() => {
        state.filters = {
          q: "",
          track: "",
          method: "",
          carrier: "",
          channel: "",
          days: "",
          venueTier: "",
          venueSeries: "",
          openSource: "",
          sort: "first_public_date",
          showUnverified: false,
        };
        syncFilterControls();
        renderExplore();
      }, 0);
    });

    $("export-json").addEventListener("click", () => {
      const clean = state.filteredExplore.map(({ _searchBlob, ...rest }) => rest);
      triggerDownload(
        "konghai-radar-filtered.json",
        JSON.stringify({ brand: "空海Lab · 论文检索雷达", count: clean.length, papers: clean }, null, 2),
        "application/json;charset=utf-8"
      );
      showToast(`已导出 ${clean.length} 篇论文 (JSON)`);
    });
    $("export-csv").addEventListener("click", () => {
      triggerDownload("konghai-radar-filtered.csv", exportCsvList(state.filteredExplore), "text/csv;charset=utf-8");
      showToast(`已导出 ${state.filteredExplore.length} 篇论文 (CSV)`);
    });
    $("export-bib").addEventListener("click", () => {
      triggerDownload("konghai-radar-filtered.bib", exportBibtexList(state.filteredExplore), "application/x-bibtex;charset=utf-8");
      showToast(`已导出 ${state.filteredExplore.length} 篇论文 (BibTeX)`);
    });

    $("timeline-track").addEventListener("change", (ev) => {
      state.timeline.track = ev.target.value;
      renderTimeline();
    });
    $("timeline-official").addEventListener("change", (ev) => {
      state.timeline.officialOnly = ev.target.checked;
      renderTimeline();
    });
    $("timeline-code").addEventListener("change", (ev) => {
      state.timeline.codeOnly = ev.target.checked;
      renderTimeline();
    });
    $("code-filter").addEventListener("change", (ev) => {
      state.codeFilter = ev.target.value;
      renderCodeView();
    });

    $("console-form").addEventListener("submit", handleConsoleScan);
    $("btn-run-verify-batch").addEventListener("click", handleConsoleVerifyBatch);

    $("drawer-close").addEventListener("click", closeDrawer);
    $("drawer-backdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && state.currentDrawerPaper) closeDrawer();
    });

    document.addEventListener("click", (ev) => {
      const openBtn = ev.target.closest(".js-open-drawer");
      if (openBtn) {
        ev.preventDefault();
        openDrawer(findPaperById(openBtn.dataset.workId));
        return;
      }
      const bibBtn = ev.target.closest(".js-copy-bib");
      if (bibBtn) {
        ev.preventDefault();
        const paper = findPaperById(bibBtn.dataset.workId);
        if (paper) copyBibtex(paper);
        return;
      }
      const trackCard = ev.target.closest(".js-jump-track");
      if (trackCard) {
        jumpToExplore({ track: trackCard.dataset.track });
        return;
      }
      const mBtn = ev.target.closest(".js-jump-method");
      if (mBtn) {
        jumpToExplore({ method: mBtn.dataset.id });
        return;
      }
      const cBtn = ev.target.closest(".js-jump-carrier");
      if (cBtn) {
        jumpToExplore({ carrier: cBtn.dataset.id });
        return;
      }
      const vRow = ev.target.closest(".js-jump-venue-series");
      if (vRow) {
        jumpToExplore({ venueTier: "official_verified", venueSeries: vRow.dataset.series });
      }
    });

    window.addEventListener("hashchange", () => {
      const hashView = window.location.hash.replace(/^#/, "");
      if (hashView) switchView(hashView, false);
    });
  }

  function boot() {
    initTheme();
    bindEvents();
    const initialHash = window.location.hash.replace(/^#/, "");
    if (initialHash) switchView(initialHash, false);
    loadInitialData();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
