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
    world_models: "世界模型",
    post_training_rsi: "后训练与递归自我改进",
    multi_agent: "多智能体协同",
    robot_ai: "机器人与具身智能",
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
  const ORIGIN_LABELS = {
    radar_scan: "雷达扫描",
    awesome_sync: "Awesome 同步",
    radar_and_awesome: "雷达与 Awesome",
  };
  const AWESOME_STATUS = {
    ok: { label: "已同步", badge: "badge-official" },
    partial: { label: "部分同步", badge: "badge-claim" },
    unavailable: { label: "同步不可用", badge: "badge-claim" },
  };
  const DEFAULT_FILTERS = {
    q: "",
    track: "",
    method: "",
    carrier: "",
    channel: "",
    days: "",
    venueTier: "",
    venueSeries: "",
    openSource: "",
    origin: "all",
    awesome: "",
    sort: "first_public_date",
    showUnverified: false,
  };

  const state = {
    data: null,
    apiConnected: false,
    activeView: "overview",
    filteredExplore: [],
    currentDrawerPaper: null,
    drawerTrigger: null,
    toastTimer: null,
    filters: { ...DEFAULT_FILTERS },
    timeline: {
      track: "",
      officialOnly: false,
      codeOnly: false,
    },
    codeFilter: "",
    selectedWeek: "",
    resourcesTrack: "",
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
    if (!/^https?:\/\//i.test(trimmed)) return null;
    try {
      const url = new URL(trimmed);
      return ["http:", "https:"].includes(url.protocol) ? url.href : null;
    } catch (_err) {
      return null;
    }
  }

  function externalLink(raw, label, className = "") {
    const link = safeUrl(raw);
    if (!link) return "";
    return `<a class="${escapeHtml(className)}" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
  }

  function paperLink(workId, title, className = "") {
    if (!workId || !title) return "";
    return `<button type="button" class="js-open-drawer ${escapeHtml(className)}" data-work-id="${escapeHtml(workId)}">${escapeHtml(title)}</button>`;
  }

  function metricValue(value) {
    return Number.isFinite(value) ? value : null;
  }

  function formatStars(value) {
    if (value < 1000) return String(value);
    return `${Number((value / 1000).toFixed(1))}k`;
  }

  function formatDelta(value) {
    return `${value >= 0 ? "+" : "−"}${Math.abs(value)}`;
  }

  function paperOrigin(paper) {
    return paper.discovery_origin || ((paper.awesome_sources || []).length ? "awesome_sync" : "radar_scan");
  }

  function crossTrackCount(paper) {
    return Math.max(metricValue(paper.cross_track_count) ?? 0, (paper.matched_tracks || []).length);
  }

  function isDateVerified(paper) {
    return paper.date_verified_bucket ?? (paper.date_status !== "date_unverified" && parseIsoDate(paper.first_public_date) !== null);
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
    const clean = String(rawQuery || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (!clean) return [];
    const aliases = new Map();
    for (const [term, synonyms] of Object.entries(synonymsMap || {})) {
      if (!Array.isArray(synonyms)) continue;
      const group = [term, ...synonyms].filter((s) => typeof s === "string")
        .map((s) => s.trim().toLowerCase().replace(/\s+/g, " ")).filter(Boolean);
      for (const alias of group) {
        aliases.set(alias, [...new Set([...(aliases.get(alias) || []), ...group])]);
      }
    }
    const byLength = [...aliases.keys()].sort((a, b) => b.length - a.length);
    const phrases = byLength.map((term) => {
      const escaped = term.replace(/[.*+?^\${}()|[\]\\]/g, "\\$&");
      const before = /^[a-z\d]/.test(term) ? "(?<![a-z\\d])" : "";
      const after = /[a-z\d]$/.test(term) ? "(?![a-z\\d])" : "";
      return before + escaped + after;
    });
    const pieces = phrases.length ? clean.split(new RegExp(`(${phrases.join("|")})`)) : [clean];
    return pieces.flatMap((piece) => aliases.has(piece)
      ? [aliases.get(piece)]
      : piece.split(" ").filter(Boolean).map((word) => [word]));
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
      ...(paper.awesome_sources || []),
      ...(inst.matched_institutions || []),
      ...((paper.method_tags || []).flatMap((t) => [t.id, t.label_zh, ...(t.matched_terms || [])])),
      ...((paper.carrier_tags || []).flatMap((t) => [t.id, t.label_zh, ...(t.matched_terms || [])])),
      venue.venue_name,
      venue.venue_series,
      venue.claimed_venue_hint,
      venue.venue_tier_label_zh,
    ];
    paper._searchBlob = parts.filter(Boolean).join(" ").toLowerCase().replace(/\s+/g, " ");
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
      if (sortBy === "github_stars" || sortBy === "hf_upvotes") {
        const signal = sortBy === "github_stars"
          ? (paper) => metricValue(paper.open_source?.max_github_stars) ?? -1
          : (paper) => metricValue(paper.hf_upvotes) ?? -1;
        const diff = signal(b) - signal(a);
        if (diff) return diff;
      } else if (sortBy === "cross_track_count") {
        const diff = crossTrackCount(b) - crossTrackCount(a);
        if (diff) return diff;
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
      const ct = crossTrackCount(b) - crossTrackCount(a);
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
      if (f.origin !== "all" && paperOrigin(paper) !== f.origin) return false;
      if (f.awesome && !(paper.awesome_sources || []).includes(f.awesome)) return false;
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
    const raw = String(val ?? "");
    const str = typeof val === "string" && /^\s*[=+\-@]/.test(raw) ? "'" + raw : raw;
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
      "discovery_origin", "awesome_sources", "hf_upvotes", "hf_url",
      "max_github_stars", "max_stars_7d_gain", "repo_metrics",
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
        paperOrigin(p),
        (p.awesome_sources || []).join("; "),
        p.hf_upvotes,
        p.hf_url,
        os.max_github_stars,
        os.max_stars_7d_gain,
        os.repo_metrics?.length ? JSON.stringify(os.repo_metrics) : "",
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
    return `<span class="badge ${meta.cls}">${escapeHtml(meta.label + suffix)}</span>`;
  }

  function renderSignalBadge(className, label, title = label) {
    return `<span class="badge ${escapeHtml(className)}" title="${escapeHtml(title)}">${escapeHtml(label)}</span>`;
  }

  function renderPaperCard(paper) {
    const inst = paper.institution_channel || {};
    const os = paper.open_source || {};
    const authors = paper.authors || [];
    const authorText = authors.length > 3
      ? `${authors.slice(0, 3).join(", ")} 等 ${authors.length} 人`
      : authors.join(", ");
    const affiliations = paper.affiliations?.length ? paper.affiliations : (inst.matched_institutions || []);
    const credit = [authorText, affiliations.slice(0, 2).join(" / ")].filter(Boolean).join(" · ");
    const date = isDateVerified(paper) && paper.first_public_date;
    const stars = metricValue(os.max_github_stars);
    const upvotes = metricValue(paper.hf_upvotes);
    const trackCount = crossTrackCount(paper);
    const tags = [
      ...(paper.matched_tracks || []).map(getTrackLabel),
      ...(paper.method_tags || []).slice(0, 1).map((tag) => tag.label_zh),
    ].map((label) => `<span class="tag">${escapeHtml(label)}</span>`).join("");
    const summary = paper.takeaway_zh || paper.abstract || "";

    return `
      <article class="paper-card" data-work-id="${escapeHtml(paper.work_id)}">
        <div class="paper-heading-meta">
          <div class="paper-badges">
            ${renderVenueBadge(paper.venue)}
            ${os.status && os.status !== "not_found" ? renderOpenSourceBadge(os) : ""}
            ${stars !== null ? renderSignalBadge("badge-star", `★ ${formatStars(stars)}`, `GitHub Stars ${stars}`) : ""}
            ${upvotes !== null ? renderSignalBadge("badge-upvote", `▲ ${upvotes}`, `Hugging Face ${upvotes} 票`) : ""}
          </div>
          ${date ? `<time datetime="${escapeHtml(date)}">${escapeHtml(date)}</time>` : `<span class="badge badge-claim">日期未核验</span>`}
        </div>
        <h3 class="paper-title">
          ${paperLink(paper.work_id, paper.title || "未命名论文") || escapeHtml(paper.title || "未命名论文")}
        </h3>
        <div class="paper-content">
          ${credit ? `<p class="paper-meta" title="${escapeHtml(credit)}">${escapeHtml(credit)}</p>` : ""}
          ${summary ? `<p class="paper-summary">${escapeHtml(summary)}</p>` : ""}
        </div>
        <div class="paper-footer">
          <div class="paper-badges">
            ${trackCount >= 2 ? renderSignalBadge("badge-cross", `跨 ${trackCount} 赛道`) : ""}
            ${tags}
          </div>
          <div class="paper-actions">
            ${externalLink(paper.source_uri, "原文") || externalLink(paper.preprint_uri, "原文")}
            ${paperLink(paper.work_id, "详情")}
          </div>
        </div>
      </article>
    `;
  }

  function percentage(value, total) {
    return total > 0 ? Math.max(0, Math.min(100, Math.round(value * 100 / total))) : 0;
  }

  function renderBar(label, pct, color = "var(--accent)") {
    return `<div class="bar-track" role="progressbar" aria-label="${escapeHtml(label)}" aria-valuenow="${escapeHtml(pct)}" aria-valuemin="0" aria-valuemax="100">
      <span class="bar-fill" style="width:${escapeHtml(pct)}%;--bar-color:${escapeHtml(color)}"></span>
    </div>`;
  }

  function renderBarRows(items, total) {
    if (!items.length) return `<p class="empty-state">暂无统计数据。</p>`;
    return items
      .map((item) => {
        const pct = percentage(item.value, total);
        return `
          <div class="bar-row">
            <span class="bar-label">${escapeHtml(item.label)}</span>
            ${renderBar(item.label, pct, item.color)}
            <span class="bar-value">${escapeHtml(item.value)} (${escapeHtml(pct)}%)</span>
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
    const valid = ["overview", "explore", "timeline", "venues", "code", "weekly", "resources", "console"];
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
      window.scrollTo({ top: 0 });
    }
  }

  function jumpToExplore(overrides) {
    state.filters = { ...DEFAULT_FILTERS, ...overrides };
    syncFilterControls();
    $("more-filters").open = Boolean(overrides.method || overrides.carrier || overrides.channel ||
      overrides.venueSeries || overrides.awesome || overrides.showUnverified);
    renderExplore();
    switchView("explore");
    $("f-q").focus();
  }

  function knownTracks() {
    return state.data.tracks?.length ? state.data.tracks : Object.entries(TRACK_LABELS_DEFAULT).map(([track_id, label_zh]) => ({ track_id, label_zh }));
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
    $("f-origin").value = f.origin;
    $("f-awesome").value = f.awesome;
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
      sel.value = options.some((o) => o.value === prev) ? prev : "";
    };

    const tracks = knownTracks();
    const trackOpts = tracks.map((t) => ({
      value: t.track_id,
      label: t.label_zh,
    }));
    if (trackOpts.length) {
      fillSelect("f-track", "全部赛道", trackOpts);
      fillSelect("timeline-track", "全部赛道", trackOpts);
      fillSelect("resources-track", "全部赛道", trackOpts);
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
    const repositories = new Set((state.data.awesome_repositories || []).map((r) => r.repo).filter(Boolean));
    for (const paper of [...(state.data.verified_papers || []), ...(state.data.date_unverified_papers || [])]) {
      for (const repo of paper.awesome_sources || []) repositories.add(repo);
    }
    fillSelect("f-awesome", "全部精选仓库", [...repositories].sort().map((repo) => ({ value: repo, label: repo })));
    state.filters.awesome = $("f-awesome").value;
    state.filters.venueSeries = $("f-venue-series").value;
    state.filters.method = $("f-method").value;
    state.filters.carrier = $("f-carrier").value;
    state.filters.track = $("f-track").value;
    state.timeline.track = $("timeline-track").value;
    state.resourcesTrack = $("resources-track").value;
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
    const verified = sortPapers(state.data.verified_papers || [], "first_public_date");
    const byTier = stats.by_venue_tier || {};
    const byOs = stats.by_open_source_status || {};
    const crossPapers = verified.filter((p) => crossTrackCount(p) >= 2);
    const kpis = [
      { label: "收录论文", value: stats.total_verified ?? verified.length, filters: {} },
      { label: "近 7 天", value: stats.recent_7d_count ?? 0, filters: { days: "7" } },
      { label: "官方录用", value: byTier.official_verified ?? 0, filters: { venueTier: "official_verified" } },
      { label: "开源项目", value: byOs.has_code ?? 0, filters: { openSource: "has_code" } },
      { label: "跨赛道", value: stats.cross_track_count ?? crossPapers.length, filters: { sort: "cross_track_count" } },
    ];

    const kpiGrid = $("kpi-grid");
    kpiGrid.innerHTML = kpis
      .map((k, idx) => `
        <button type="button" class="hero-metric" data-kpi-idx="${escapeHtml(idx)}">
          <strong class="metric-value">${escapeHtml(k.value)}</strong>
          <span class="metric-label">${escapeHtml(k.label)}</span>
        </button>
      `)
      .join("");
    kpiGrid.querySelectorAll("[data-kpi-idx]").forEach((el) => {
      el.addEventListener("click", () => jumpToExplore(kpis[Number(el.dataset.kpiIdx)].filters));
    });
    const isolation = $("isolation-link");
    const isolationCount = stats.date_unverified_count ?? (state.data.date_unverified_papers || []).length;
    isolation.textContent = `隔离区（${isolationCount}）`;
    isolation.hidden = false;

    $("cross-track-panel").hidden = !crossPapers.length;
    $("cross-track-section").innerHTML = crossPapers.slice(0, 4).map(renderPaperCard).join("");

    const osByTrack = stats.open_source_by_track || {};
    $("tracks-grid").innerHTML = knownTracks()
      .map((t) => {
        const cnt = stats.by_track?.[t.track_id] ?? 0;
        const codeCnt = osByTrack[t.track_id]?.has_code ?? 0;
        const pct = percentage(codeCnt, cnt);
        return `
          <button type="button" class="track-card js-jump-track" data-track="${escapeHtml(t.track_id)}">
            <span class="track-title">${escapeHtml(t.label_zh)}</span>
            <span class="track-count">${escapeHtml(cnt)} 篇论文</span>
            <span class="track-coverage">代码覆盖 ${escapeHtml(pct)}%</span>
            <span class="bar-track" aria-hidden="true"><span class="bar-fill" style="width:${escapeHtml(pct)}%"></span></span>
          </button>
        `;
      })
      .join("");

    const latest = verified.slice(0, 12);
    $("latest-papers").innerHTML = latest.length
      ? latest.map(renderPaperCard).join("")
      : `<p class="empty-state">暂无已核验论文。</p>`;
    renderSignals();
  }

  function repoUrl(repo) {
    if (repo.url) return repo.url;
    if (/^[a-z\d_.-]+\/[a-z\d_.-]+$/i.test(repo.repo || "")) return `https://github.com/${repo.repo}`;
    return "";
  }

  function renderRepoMeta(repo, { details = false, baseline = false } = {}) {
    const stars = metricValue(repo.github_stars);
    const gain = metricValue(repo.stars_7d_gain);
    const active = baseline && gain === null && (repo.is_baseline === true || repo.has_7d_delta === false);
    return [
      stars !== null ? renderSignalBadge("badge-star", `★ ${formatStars(stars)}${active ? " · 活跃" : ""}`, `GitHub Stars ${stars}`) : "",
      gain !== null ? renderSignalBadge("badge-rising", formatDelta(gain), `7 日 Stars 变化 ${formatDelta(gain)}`) : "",
      (!baseline || details) && repo.license ? renderSignalBadge("badge-license", repo.license) : "",
      details && repo.language ? renderSignalBadge("badge-license", repo.language, `主要语言 ${repo.language}`) : "",
      details && repo.pushed_at ? `<span class="repo-updated">最近更新 ${escapeHtml(formatDateTime(repo.pushed_at).slice(0, 10))}</span>` : "",
    ].join("");
  }

  function renderSignalList(entries, renderRow, empty) {
    const rows = entries.slice(0, 10).map(renderRow).join("");
    return rows
      ? `<ul class="signal-list">${rows}</ul>`
      : `<p class="empty-state">${escapeHtml(empty)}</p>`;
  }

  function renderRepoSignal(repo, rising) {
    const label = repo.repo || "开源仓库";
    return `<li class="signal-row">
      <div class="signal-copy">
        ${externalLink(repoUrl(repo), label, "signal-name") || `<span class="signal-name">${escapeHtml(label)}</span>`}
        ${paperLink(repo.paper_work_id, repo.paper_title, "signal-paper") ||
          (repo.paper_title ? `<span class="signal-paper">${escapeHtml(repo.paper_title)}</span>` : "")}
      </div>
      <div class="signal-meta">${renderRepoMeta(repo, { baseline: rising })}</div>
    </li>`;
  }

  function renderSignals() {
    const signals = state.data.signals || {};
    $("hf-trending-list").innerHTML = renderSignalList(signals.hf_trending || [], (paper) => {
      const title = paper.title || "未命名论文";
      const votes = metricValue(paper.hf_upvotes);
      return `<li class="signal-row">
        <div class="signal-copy">
          ${paperLink(paper.work_id, title, "signal-name") || `<span class="signal-name">${escapeHtml(title)}</span>`}
        </div>
        <div class="signal-meta">
          ${votes !== null ? renderSignalBadge("badge-upvote", `▲ ${votes}`, `Hugging Face ${votes} 票`) : ""}
          ${externalLink(paper.hf_url, "HF 原文 ↗", "signal-link")}
        </div>
      </li>`;
    }, "暂无 Hugging Face 热议数据。");
    $("rising-repos-list").innerHTML = renderSignalList(
      signals.rising_repos || [], (repo) => renderRepoSignal(repo, true), "暂无仓库增长数据。"
    );
    $("top-repos-list").innerHTML = renderSignalList(
      signals.top_repos || [], (repo) => renderRepoSignal(repo, false), "暂无仓库 Stars 数据。"
    );
  }

  function renderWeekly() {
    const nav = $("weekly-nav");
    const content = $("weekly-content");
    const digests = (state.data.weekly_digests || []).slice().sort((a, b) => String(b.week_id).localeCompare(String(a.week_id)));
    const week = digests.find((entry) => entry.week_id === state.selectedWeek) || digests[0];
    if (!week) {
      state.selectedWeek = "";
      nav.innerHTML = "";
      content.innerHTML = '<p class="empty-state">当前快照暂无周报。</p>';
      return;
    }
    state.selectedWeek = week.week_id;
    nav.innerHTML = digests.map((entry) => `
      <button type="button" class="week-button" data-week-id="${escapeHtml(entry.week_id)}"
        aria-controls="weekly-content" aria-current="${entry === week ? "true" : "false"}">${escapeHtml(entry.week_id)}</button>
    `).join("");

    const start = parseIsoDate(week.week_start);
    const end = parseIsoDate(week.week_end);
    const papers = sortPapers((state.data.verified_papers || []).filter((paper) => {
      const day = parseIsoDate(paper.first_public_date);
      return day !== null && start !== null && end !== null && day >= start && day <= end;
    }), "first_public_date");
    const papersById = new Map(papers.map((paper) => [paper.work_id, paper]));
    const highlights = (week.highlight_work_ids || []).map((id) => papersById.get(id)).filter(Boolean);
    const metrics = [
      ["新增", week.total ?? papers.length],
      ["官方录用", week.official_verified ?? papers.filter((p) => p.venue?.is_official_verified).length],
      ["有代码", week.has_code ?? papers.filter((p) => p.open_source?.status === "has_code").length],
      ["跨赛道", week.cross_track ?? papers.filter((p) => crossTrackCount(p) >= 2).length],
    ];
    const tracks = knownTracks().map((track) => ({
      label: track.label_zh,
      value: week.by_track?.[track.track_id] ?? papers.filter((p) => (p.matched_tracks || []).includes(track.track_id)).length,
    }));
    const dateRange = start !== null && end !== null
      ? `<span class="weekly-date"> · ${escapeHtml(week.week_start)} 至 ${escapeHtml(week.week_end)}</span>`
      : "";
    content.innerHTML = `
      <section class="weekly-summary" aria-labelledby="weekly-period-title">
        <h2 id="weekly-period-title">${escapeHtml(week.week_id)}${dateRange}</h2>
        ${week.summary_zh ? `<p>${escapeHtml(week.summary_zh)}</p>` : ""}
        <dl class="weekly-metrics">
          ${metrics.map(([label, value]) => `<div class="weekly-metric"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
        </dl>
        <div class="weekly-tracks" aria-label="赛道分布">${renderBarRows(tracks, metrics[0][1])}</div>
      </section>
      ${highlights.length ? `<section class="weekly-section" aria-labelledby="weekly-highlights-title">
        <h3 id="weekly-highlights-title">本周精选</h3>
        <div class="paper-list">${highlights.map(renderPaperCard).join("")}</div>
      </section>` : ""}
      <section class="weekly-section" aria-labelledby="weekly-papers-title">
        <h3 id="weekly-papers-title">当周论文</h3>
        <div class="paper-list">${papers.length ? papers.map(renderPaperCard).join("") : '<p class="empty-state">暂无当周论文。</p>'}</div>
      </section>
    `;
  }

  function renderResources() {
    const resources = (state.data.awesome_repositories || []).filter((repo) => !state.resourcesTrack || repo.track_id === state.resourcesTrack);
    $("resources-list").innerHTML = resources.map((repo) => {
      const name = repo.repo || repo.label_zh || "精选仓库";
      const status = AWESOME_STATUS[repo.status] || { label: "同步状态未知", badge: "badge-none" };
      const stars = metricValue(repo.github_stars) ?? metricValue(repo.repo_metrics?.github_stars);
      return `<article class="resource-card">
        <div class="resource-heading">
          <h2>${externalLink(repoUrl(repo), name, "repo-item-title") || escapeHtml(name)}</h2>
          ${repo.track_id ? renderSignalBadge("badge-track", getTrackLabel(repo.track_id)) : ""}
        </div>
        ${repo.description_zh ? `<p class="resource-description">${escapeHtml(repo.description_zh)}</p>` : ""}
        <div class="resource-meta">
          ${stars !== null ? renderSignalBadge("badge-star", `★ ${formatStars(stars)}`, `GitHub Stars ${stars}`) : ""}
          <span>已同步 ${escapeHtml(repo.synced_count ?? 0)} 篇</span>
          ${renderSignalBadge(status.badge, status.label, repo.error || status.label)}
        </div>
        ${repo.repo ? `<div class="resource-actions"><button type="button" class="button js-jump-awesome" data-repo="${escapeHtml(repo.repo)}">查看该仓库论文</button></div>` : ""}
      </article>`;
    }).join("") || '<p class="empty-state">暂无精选仓库同步记录。</p>';
  }

  function renderExplore() {
    const results = filterExplorePapers();
    state.filteredExplore = results;
    const isIso = Boolean(state.filters.showUnverified);
    $("explore-isolation").hidden = !isIso;

    const totalPool = state.data
      ? (isIso ? (state.data.date_unverified_papers || []).length : (state.data.verified_papers || []).length)
      : 0;
    $("explore-count").textContent = `${results.length} / ${totalPool} 篇${isIso ? " · 日期隔离区" : ""}`;

    const listEl = $("explore-list");
    if (!results.length) {
      listEl.innerHTML = `<p class="empty-state">当前筛选条件下没有匹配论文，请尝试放宽关键词或筛选维度。</p>`;
      return;
    }
    const capped = results.slice(0, 200);
    listEl.innerHTML = capped.map(renderPaperCard).join("") +
      (results.length > 200 ? '<p class="empty-state">显示前 200 篇，可导出完整结果。</p>' : "");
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
        const crossCnt = items.filter((p) => crossTrackCount(p) >= 2).length;
        return `
          <details class="timeline-day" ${idx < 5 ? "open" : ""}>
            <summary class="timeline-date">
              ${escapeHtml(day)} · ${escapeHtml(items.length)} 篇
              ${officialCnt ? ` · 官方录用 ${escapeHtml(officialCnt)}` : ""}
              ${codeCnt ? ` · 有代码 ${escapeHtml(codeCnt)}` : ""}
              ${crossCnt ? ` · 跨赛道 ${escapeHtml(crossCnt)}` : ""}
            </summary>
            <div class="paper-list">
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
      const key = JSON.stringify([series, track]);
      if (!seriesTrackCounts.has(key)) {
        seriesTrackCounts.set(key, { series, filterSeries: v.venue_series, track, count: 0 });
      }
      seriesTrackCounts.get(key).count += 1;
    }

    const rows = [...seriesTrackCounts.values()]
      .sort((a, b) => b.count - a.count || a.series.localeCompare(b.series));

    const tbody = $("official-venues-grid");
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="3" class="empty-state">暂无官方录用记录。</td></tr>';
    } else {
      tbody.innerHTML = rows
        .map((r) => `
          <tr>
            <td>${r.filterSeries ? `<button type="button" class="js-jump-venue-series" data-series="${escapeHtml(r.filterSeries)}">${escapeHtml(r.series)}</button>` : escapeHtml(r.series)}</td>
            <td><span class="badge badge-official">${escapeHtml(VENUE_TRACK_LABELS[r.track] || r.track)}</span></td>
            <td>${escapeHtml(r.count)}</td>
          </tr>
        `)
        .join("");
    }

    const claims = verified.filter((p) => p.venue && p.venue.venue_tier === "unverified_claim");
    $("unverified-claims-list").innerHTML = claims.length
      ? claims.map(renderPaperCard).join("")
      : `<p class="empty-state">当前无待官方核验的作者自述或 S2 线索。</p>`;
  }

  function repoKey(url) {
    const parsed = new URL(url);
    const path = parsed.pathname.replace(/\/+$/, "");
    return parsed.hostname === "github.com"
      ? `github.com${path.replace(/\.git$/i, "").toLowerCase()}`
      : url;
  }

  function codeRepositories(paper) {
    const os = paper.open_source || {};
    const repos = new Map();
    for (const repo of os.repo_metrics || []) {
      const url = safeUrl(repoUrl(repo));
      if (url) repos.set(repoKey(url), { ...repo, url });
    }
    for (const raw of os.code_repos || []) {
      const url = safeUrl(raw);
      if (!url || repos.has(repoKey(url))) continue;
      const parsed = new URL(url);
      const name = parsed.hostname === "github.com" ? parsed.pathname.slice(1).replace(/\/+$/, "") : url;
      repos.set(repoKey(url), { repo: name, url });
    }
    return [...repos.values()];
  }

  function renderRepoList(repositories) {
    if (!repositories.length) return "";
    return `<ul class="repo-list">${repositories.map((repo) => {
      const name = repo.repo || repo.url || "开源仓库";
      return `<li class="repo-row">
        <div class="repo-info">
          ${externalLink(repoUrl(repo), name, "repo-item-title") || `<strong class="repo-item-title">${escapeHtml(name)}</strong>`}
          ${paperLink(repo.paper_work_id, repo.paper_title, "signal-paper")}
        </div>
        <div class="repo-meta">${renderRepoMeta(repo, { details: true })}</div>
      </li>`;
    }).join("")}</ul>`;
  }

  function rankedRepositories(papers) {
    const repositories = new Map();
    for (const repo of state.data.signals?.top_repos || []) {
      const url = safeUrl(repoUrl(repo));
      if (url) repositories.set(repoKey(url), { ...repo, url });
    }
    for (const paper of papers) {
      for (const repo of codeRepositories(paper)) {
        const key = repoKey(repo.url);
        const existing = repositories.get(key);
        repositories.set(key, {
          ...repo,
          ...existing,
          paper_work_id: existing?.paper_work_id || paper.work_id,
          paper_title: existing?.paper_title || paper.title,
        });
      }
    }
    return [...repositories.values()].sort((a, b) => (metricValue(b.github_stars) ?? -1) - (metricValue(a.github_stars) ?? -1));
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

    const osByTrack = stats.open_source_by_track || {};
    const trackBars = knownTracks().map((t) => {
      const totalInTrack = stats.by_track?.[t.track_id] ?? 0;
      const openCnt = osByTrack[t.track_id]?.has_code ?? 0;
      const pct = percentage(openCnt, totalInTrack);
      return `
        <div class="bar-row">
          <span class="bar-label">${escapeHtml(t.label_zh)}</span>
          ${renderBar(t.label_zh, pct, "var(--teal)")}
          <span class="bar-value">${escapeHtml(openCnt)}/${escapeHtml(totalInTrack)} (${escapeHtml(pct)}%)</span>
        </div>
      `;
    });
    $("code-by-track").innerHTML = trackBars.length ? trackBars.join("") : `<p class="empty-state">暂无赛道开源统计。</p>`;
    $("code-repos-list").innerHTML = renderRepoList(rankedRepositories(verified).slice(0, 15)) ||
      '<p class="empty-state">暂无代码仓库记录。</p>';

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
      `<p class="section-note" style="margin-bottom:0.65rem">缓存命中 ${escapeHtml(vs.cache_hits ?? 0)} · 实时核验 ${escapeHtml(vs.live_checked ?? 0)} · 异常 ${escapeHtml(vs.live_errors ?? 0)} · 预算跳过 ${escapeHtml(vs.skipped_by_budget ?? 0)}</p>`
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

  function openDrawer(paper, trigger) {
    if (!paper) return;
    if (trigger) state.drawerTrigger = trigger;
    state.currentDrawerPaper = paper;
    const venue = paper.venue || {};
    const os = paper.open_source || {};
    const inst = paper.institution_channel || {};
    const drawer = $("paper-drawer");
    const backdrop = $("drawer-backdrop");
    const venueSourcesHtml = (venue.venue_sources || [])
      .map((s) => {
        const label = `${s.source || "source"}${s.venue_status ? ` (${s.venue_status})` : ""}`;
        return `<li>${externalLink(s.uri, label) || escapeHtml(label)}</li>`;
      })
      .join("");

    const tagEvidence = [
      ...(paper.method_tags || []).map((t) => `<li><strong>${escapeHtml(t.label_zh)}</strong>（方法）：命中 <code>${escapeHtml((t.matched_terms || []).join(", "))}</code></li>`),
      ...(paper.carrier_tags || []).map((t) => `<li><strong>${escapeHtml(t.label_zh)}</strong>（载体）：命中 <code>${escapeHtml((t.matched_terms || []).join(", "))}</code></li>`),
    ].join("");

    const linkGroup = (label, urls) => {
      const links = (urls || []).map((item) => {
        const url = typeof item === "string" ? item : item?.url;
        return externalLink(url, item?.type || url);
      }).filter(Boolean);
      return links.length ? `<p class="drawer-link-group"><strong>${escapeHtml(label)}</strong> ${links.join(" · ")}</p>` : "";
    };

    const primary = externalLink(paper.source_uri, "打开原文", "button button-primary") ||
      externalLink(paper.preprint_uri, "打开原文", "button button-primary");
    const origin = paperOrigin(paper);
    const sourceRepos = (paper.awesome_sources || []).map((repo) =>
      externalLink(repoUrl({ repo }), repo, "tag") || `<span class="tag">${escapeHtml(repo)}</span>`
    ).join("");

    $("drawer-body").innerHTML = `
      <div class="drawer-paper">
        <h3 class="drawer-paper-title">${escapeHtml(paper.title || "未命名论文")}</h3>
        <div class="paper-badges">
          ${renderVenueBadge(venue)}
          ${renderOpenSourceBadge(os)}
          ${!isDateVerified(paper) ? '<span class="badge badge-claim">日期未核验</span>' : ""}
        </div>
        <div class="paper-meta">
          ${isDateVerified(paper) && paper.first_public_date ? `<span>首次公开日：${escapeHtml(paper.first_public_date)}</span>` : ""}
          ${paper.publication_date ? `<span>出版日：${escapeHtml(paper.publication_date)}</span>` : ""}
          ${paper.arxiv_id ? `<span>arXiv: ${escapeHtml(paper.arxiv_id)}</span>` : ""}
          ${paper.doi ? `<span>DOI: ${escapeHtml(paper.doi)}</span>` : ""}
        </div>

        ${paper.takeaway_zh ? `<section class="drawer-section drawer-takeaway"><h4>中文提炼</h4><p>${escapeHtml(paper.takeaway_zh)}</p></section>` : ""}

        <section class="drawer-section">
          <h4>作者与机构</h4>
          <p>${escapeHtml((paper.authors || []).join(", ") || "作者未提供")}</p>
          ${paper.affiliations?.length ? `<p class="section-note">${escapeHtml(paper.affiliations.join("、"))}</p>` : ""}
          ${inst.channel ? `<p class="section-note">${escapeHtml(inst.label_zh || CHANNEL_LABELS[inst.channel] || inst.channel)}
            ${inst.matched_institutions?.length ? ` · ${escapeHtml(inst.matched_institutions.join("、"))}` : ""}</p>` : ""}
        </section>

        <section class="drawer-section">
          <h4>会议核验</h4>
          <p><strong>${escapeHtml(venue.venue_tier_label_zh || VENUE_TIER_META[venue.venue_tier]?.label || "仅预印本")}</strong>
            ${venue.venue_name ? ` · ${escapeHtml(venue.venue_name)}` : ""}
            ${venue.venue_track ? ` · ${escapeHtml(VENUE_TRACK_LABELS[venue.venue_track] || venue.venue_track)}` : ""}
          </p>
          ${venue.claimed_venue_hint ? `<p class="section-note">待核验线索：${escapeHtml(venue.claimed_venue_hint)}${venue.claim_source ? ` · ${escapeHtml(venue.claim_source)}` : ""}</p>` : ""}
          ${venue.verified_at ? `<p class="section-note">核验于 ${escapeHtml(formatDateTime(venue.verified_at))}</p>` : ""}
          ${venueSourcesHtml ? `<ul class="drawer-evidence">${venueSourcesHtml}</ul>` : ""}
          ${state.apiConnected ? '<button type="button" class="button" id="btn-drawer-verify">四源核验</button>' : ""}
        </section>

        <section class="drawer-section">
          <h4>开源代码与资源</h4>
          ${renderRepoList(codeRepositories(paper))}
          ${linkGroup("Hugging Face", os.hf_resources)}
          ${linkGroup("项目主页", os.project_pages)}
          ${externalLink(paper.hf_url, "Hugging Face 论文讨论", "drawer-link-group")}
          ${os.status === "announced_soon" || !os.status || os.status === "not_found" ? `<p class="section-note">${escapeHtml(OS_STATUS_META[os.status]?.label || "暂无开源记录")}</p>` : ""}
        </section>

        <section class="drawer-section">
          <h4>收录来源与标签</h4>
          <div class="paper-badges">${renderSignalBadge("badge-track", ORIGIN_LABELS[origin] || origin)}${sourceRepos}</div>
          <p>${(paper.matched_tracks || []).map((tid) => escapeHtml(getTrackLabel(tid))).join(" · ")}</p>
          ${tagEvidence ? `<ul class="drawer-evidence">${tagEvidence}</ul>` : ""}
        </section>

        <section class="drawer-section">
          <h4>原始摘要</h4>
          <p>${escapeHtml(paper.abstract || "暂无摘要。")}</p>
        </section>

        <div class="button-group drawer-actions">
          ${primary}
          ${externalLink(paper.open_access_pdf, "查看 PDF", "button")}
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
    drawer.inert = false;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    if (trigger) $("drawer-body").scrollTop = 0;
    $("drawer-close").focus();
  }

  function closeDrawer() {
    const drawer = $("paper-drawer");
    const backdrop = $("drawer-backdrop");
    drawer.classList.remove("open");
    backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
    const trigger = state.drawerTrigger;
    if (trigger?.isConnected) trigger.focus();
    else $(`tab-${state.activeView}`).focus();
    drawer.setAttribute("aria-hidden", "true");
    drawer.inert = true;
    state.currentDrawerPaper = null;
    state.drawerTrigger = null;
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
    renderWeekly();
    renderResources();
    renderSourceStatusPanel();
  }

  function setApiConnected(connected) {
    state.apiConnected = connected;
    const badge = $("api-status-badge");
    const hint = $("console-static-hint");
    const fieldset = document.querySelector("#console-form fieldset");
    const out = $("console-output");

    if (connected) {
      badge.textContent = "本地服务";
      badge.dataset.status = "connected";
      if (hint) hint.hidden = true;
      if (fieldset) fieldset.disabled = false;
      if (out && out.textContent.includes("等待本地服务连接")) {
        out.textContent = "本地服务已连接。";
      }
    } else {
      badge.textContent = "离线";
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
        if (state.currentDrawerPaper?.work_id === paper.work_id) {
          const refreshed = findPaperById(paper.work_id);
          if (refreshed) openDrawer(refreshed);
        }
      }
      showToast(`核验完成：${(resp.venue && resp.venue.venue_tier_label_zh) || "已更新"}`);
    } catch (err) {
      showToast(`核验失败：${err.message}`);
    } finally {
      buttonEl.disabled = false;
      buttonEl.textContent = "四源核验";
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
      sync_awesome: $("console-sync-awesome").checked,
      fetch_signals: $("console-fetch-signals").checked,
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
    const input = $("console-verify-limit");
    if (!input.reportValidity()) return;
    const limit = input.valueAsNumber;
    if (limit < 1) {
      showToast("批量核验至少需要 1 篇");
      input.focus();
      return;
    }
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
    try {
      const saved = localStorage.getItem("konghai-radar-theme");
      if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
    } catch (_err) {
      // Storage can be unavailable for static files.
    }
    $("theme-toggle").addEventListener("click", () => {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const current = document.documentElement.dataset.theme || (prefersDark ? "dark" : "light");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("konghai-radar-theme", next);
      } catch (_err) {
        // Apply the theme for this page even if it cannot persist.
      }
    });
  }

  function bindEvents() {
    const tabs = [...document.querySelectorAll(".nav-tab[data-view]")];
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
      tab.addEventListener("keydown", (ev) => {
        const i = tabs.indexOf(tab);
        const target = {
          ArrowLeft: (i - 1 + tabs.length) % tabs.length,
          ArrowRight: (i + 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        }[ev.key];
        if (target === undefined) return;
        ev.preventDefault();
        switchView(tabs[target].dataset.view);
        tabs[target].focus();
      });
    });

    $("global-search-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      jumpToExplore({ q: $("global-search").value.trim() });
    });
    $("isolation-link").addEventListener("click", () => jumpToExplore({ showUnverified: true }));
    $("explore-filters").addEventListener("submit", (ev) => {
      ev.preventDefault();
      renderExplore();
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
      ["f-origin", "origin", "change"],
      ["f-awesome", "awesome", "change"],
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
    $("explore-filters").addEventListener("reset", (ev) => {
      ev.preventDefault();
      state.filters = { ...DEFAULT_FILTERS };
      syncFilterControls();
      renderExplore();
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
    $("weekly-nav").addEventListener("click", (ev) => {
      const button = ev.target.closest(".week-button");
      if (!button || state.selectedWeek === button.dataset.weekId) return;
      state.selectedWeek = button.dataset.weekId;
      renderWeekly();
      $("weekly-nav").querySelector('[aria-current="true"]').focus();
    });
    $("resources-track").addEventListener("change", (ev) => {
      state.resourcesTrack = ev.target.value;
      if (state.data) renderResources();
    });

    $("console-form").addEventListener("submit", handleConsoleScan);
    $("btn-run-verify-batch").addEventListener("click", handleConsoleVerifyBatch);

    $("drawer-close").addEventListener("click", closeDrawer);
    $("drawer-backdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (ev) => {
      if (state.currentDrawerPaper) {
        if (ev.key === "Escape") {
          ev.preventDefault();
          closeDrawer();
        } else if (ev.key === "Tab") {
          const focusables = $("paper-drawer").querySelectorAll("a[href], button:not([disabled])");
          const edge = ev.shiftKey ? focusables[0] : focusables[focusables.length - 1];
          if (edge === document.activeElement) {
            ev.preventDefault();
            const opposite = ev.shiftKey ? focusables[focusables.length - 1] : focusables[0];
            opposite.focus();
          }
        }
        return;
      }
      if (ev.key === "/" && !ev.ctrlKey && !ev.metaKey && !ev.altKey &&
          !ev.target.closest?.("input, textarea, select, [contenteditable]")) {
        ev.preventDefault();
        $("global-search").focus();
      }
    });

    document.addEventListener("click", (ev) => {
      const openBtn = ev.target.closest(".js-open-drawer");
      if (openBtn) {
        ev.preventDefault();
        openDrawer(findPaperById(openBtn.dataset.workId), openBtn);
        return;
      }
      const trackCard = ev.target.closest(".js-jump-track");
      if (trackCard) {
        jumpToExplore({ track: trackCard.dataset.track });
        return;
      }
      const repoLink = ev.target.closest(".js-jump-awesome");
      if (repoLink) {
        jumpToExplore({ awesome: repoLink.dataset.repo });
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
    $("paper-drawer").inert = true;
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
