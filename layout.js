/**
 * KONE SOFT TECH ERP — SHARED LAYOUT, API, CACHE & UI HELPERS
 */
(function setFavicon() {
  if (document.querySelector("link[rel*='icon']")) return;
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/svg+xml";
  link.href = "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <rect width="32" height="32" rx="7" fill="#007185"/>
      <text x="14" y="23" font-family="Inter,Arial,sans-serif" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">K</text>
      <circle cx="24" cy="21" r="2.6" fill="#f59e0b"/>
    </svg>`
  );
  document.head.appendChild(link);
})();

(function () {
  const CFG = window.KST_CONFIG;
  if (!CFG) {
    console.error("config.js must be loaded before layout.js");
    return;
  }

  // Minimal clean SVG icons for sidebar
  const ICONS = {
    orders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    rto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
    customers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    catalog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    bulk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17.5h7M17.5 14v7"/></svg>',
    fabrics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    shelves: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/></svg>',
    sources: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    accounts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    log: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
  };

  function esc(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatIST(iso, dateOnly = false) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    const opts = dateOnly
      ? { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric" }
      : { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true };
    return d.toLocaleString("en-IN", opts);
  }

  // Exact IST date key ("YYYY-MM-DD") for accurate date filters
  function toISTDateKey(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(d);
  }

  // Combined Order Date + Shopify Webhook Update + Boxd Webhook Update (IST)
  function renderOrderDates(o) {
    if (!o) return "—";
    const ord = formatIST(o.order_created_at, false);
    const upd = formatIST(o.shopify_updated_at, false);
    const boxd = o.boxd_updated_at ? formatIST(o.boxd_updated_at, false) : "";
    return `
      <div style="line-height:1.3;font-size:10px;white-space:nowrap;">
        <div><strong>Ord:</strong> ${ord}</div>
        <div class="text-muted"><strong>Upd:</strong> ${upd}</div>
        ${boxd ? `<div style="color:#0369a1;"><strong>Boxd:</strong> ${boxd}</div>` : ""}
      </div>
    `;
  }

  function formatCurrency(val) {
    const n = parseFloat(val || 0);
    return "₹" + (isNaN(n) ? "0.00" : n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  }

  function formatNum(val, dec = 0) {
    const n = parseFloat(val || 0);
    return isNaN(n) ? "0" : n.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function getLocalSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(CFG.SETTINGS_KEY) || "{}");
      return Object.assign({}, CFG.DEFAULTS, saved);
    } catch (e) {
      return Object.assign({}, CFG.DEFAULTS);
    }
  }

  function saveLocalSettings(obj) {
    const merged = Object.assign({}, getLocalSettings(), obj || {});
    localStorage.setItem(CFG.SETTINGS_KEY, JSON.stringify(merged));
    return merged;
  }

  function getPreferredPageSize() {
    const n = parseInt(localStorage.getItem(CFG.PAGE_SIZE_KEY) || "", 10);
    return CFG.PAGE_SIZE_OPTIONS.includes(n) ? n : CFG.DEFAULTS.page_size;
  }

  function setPreferredPageSize(size) {
    const n = parseInt(size, 10);
    if (CFG.PAGE_SIZE_OPTIONS.includes(n)) localStorage.setItem(CFG.PAGE_SIZE_KEY, String(n));
  }

  function getSession() {
    try {
      const s = JSON.parse(localStorage.getItem(CFG.SESSION_KEY) || "null");
      return (s && s.client_id && s.session_token) ? s : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(client) {
    localStorage.setItem(CFG.SESSION_KEY, JSON.stringify(client));
  }

  function clearSession() {
    localStorage.removeItem(CFG.SESSION_KEY);
    sessionStorage.removeItem(CFG.CACHE_KEY);
  }

  function requireAuth() {
    const s = getSession();
    if (!s) {
      window.location.href = "index.html";
      return null;
    }
    return s;
  }

  function ensureOverlays() {
    if (!document.getElementById("kstLoader")) {
      const l = document.createElement("div");
      l.id = "kstLoader";
      l.className = "kst-loader hidden";
      l.innerHTML = '<div class="kst-spinner"></div><div id="kstLoaderText" class="fw-600" style="font-size:12px;">Loading...</div>';
      document.body.appendChild(l);
    }
    if (!document.getElementById("kstToast")) {
      const t = document.createElement("div");
      t.id = "kstToast";
      t.className = "kst-toast";
      document.body.appendChild(t);
    }
  }

  function showLoader(msg) {
    ensureOverlays();
    document.getElementById("kstLoaderText").textContent = msg || "Processing...";
    document.getElementById("kstLoader").classList.remove("hidden");
  }

  function hideLoader() {
    const el = document.getElementById("kstLoader");
    if (el) el.classList.add("hidden");
  }

  let toastTimer = null;
  function showToast(msg, type = "info") {
    ensureOverlays();
    const el = document.getElementById("kstToast");
    el.className = "kst-toast " + (type === "error" ? "error" : type === "success" ? "success" : "");
    el.textContent = String(msg || "");
    el.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.display = "none"; }, 3800);
  }

  function showConfirm({ title = "Confirm Action", message = "Are you sure?", confirmText = "Confirm", danger = false, onConfirm }) {
    const prev = document.getElementById("kstConfirmWrap");
    if (prev) prev.remove();

    const wrap = document.createElement("div");
    wrap.id = "kstConfirmWrap";
    wrap.className = "kst-modal-backdrop";
    wrap.innerHTML = `
      <div class="kst-modal">
        <div class="kst-modal-head">
          <span>${esc(title)}</span>
          <button type="button" class="btn btn-xs" id="kstConfClose">✕</button>
        </div>
        <div class="kst-modal-body">${message}</div>
        <div class="kst-modal-foot">
          <button type="button" class="btn" id="kstConfCancel">Cancel</button>
          <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="kstConfOk">${esc(confirmText)}</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    const close = () => wrap.remove();
    wrap.querySelector("#kstConfClose").onclick = close;
    wrap.querySelector("#kstConfCancel").onclick = close;
    wrap.querySelector("#kstConfOk").onclick = async () => {
      close();
      if (typeof onConfirm === "function") await onConfirm();
    };
  }

  function openDrawer(title, bodyHtml) {
    closeDrawer();
    const wrap = document.createElement("div");
    wrap.id = "kstDrawerWrap";
    wrap.className = "kst-backdrop";
    wrap.innerHTML = `
      <div class="kst-drawer" onclick="event.stopPropagation()">
        <div class="kst-drawer-head">
          <strong style="font-size:13px;">${esc(title)}</strong>
          <button type="button" class="btn btn-xs" id="kstDrawerClose">✕ Close</button>
        </div>
        <div class="kst-drawer-body">${bodyHtml}</div>
      </div>
    `;
    wrap.onclick = closeDrawer;
    document.body.appendChild(wrap);
    wrap.querySelector("#kstDrawerClose").onclick = closeDrawer;
  }

  function closeDrawer() {
    const el = document.getElementById("kstDrawerWrap");
    if (el) el.remove();
  }

  async function apiCall(payload, skipAuth = false) {
    const url = String(CFG.GAS_API_URL || "").trim();
    if (!url || url.includes("PASTE_YOUR_LIVE_DEPLOYMENT_ID")) {
      throw new Error("Please set your live GAS_API_URL inside config.js");
    }

    const session = getSession();
    const bodyObj = skipAuth ? payload : Object.assign({
      client_id: session ? session.client_id : "",
      session_token: session ? session.session_token : ""
    }, payload);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CFG.API_TIMEOUT_MS);

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(bodyObj),
        signal: controller.signal
      });
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch (e) {
        throw new Error("Server returned non-JSON response. Please retry.");
      }
      if (!skipAuth && json && json.message && /session expired|invalid session/i.test(json.message)) {
        clearSession();
        window.location.href = "index.html";
      }
      return json;
    } catch (err) {
      if (err.name === "AbortError") throw new Error("Request timed out. Please try again.");
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  function getCachedWorkspace() {
    const s = getSession();
    if (!s) return null;
    try {
      const raw = sessionStorage.getItem(CFG.CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed.client_id !== s.client_id) return null;
      if (Date.now() - (parsed.ts || 0) > CFG.CACHE_TTL_MS) return null;
      return parsed.data;
    } catch (e) {
      return null;
    }
  }

  function invalidateWorkspaceCache() {
    sessionStorage.removeItem(CFG.CACHE_KEY);
  }

  async function loadWorkspace(forceSync = false) {
    const s = requireAuth();
    if (!s) return null;

    if (!forceSync) {
      const cached = getCachedWorkspace();
      if (cached) {
        updateSidebarMeta(cached);
        return cached;
      }
    }

    showLoader(forceSync ? "Syncing latest data..." : "Loading workspace...");
    try {
      const res = await apiCall({ action: "get_workspace_data" });
      if (!res || !res.success) {
        throw new Error((res && res.message) || "Failed to load workspace.");
      }
      if (res.status && res.status !== s.status) {
        s.status = res.status;
        if (res.brand_name) s.brand_name = res.brand_name;
        if (res.webhook_url) s.webhook_url = res.webhook_url;
        saveSession(s);
      }
      try {
        sessionStorage.setItem(CFG.CACHE_KEY, JSON.stringify({
          client_id: s.client_id,
          ts: Date.now(),
          data: res
        }));
      } catch (e) {
        console.warn("Workspace cache skipped (storage full):", e.message);
      }
      updateSidebarMeta(res);
      return res;
    } finally {
      hideLoader();
    }
  }

  function updateSidebarMeta(ws) {
    const dot = document.getElementById("sbStatusDot");
    const store = document.getElementById("sbStoreText");
    const syncEl = document.getElementById("sbSyncTime");
    if (dot && ws) {
      const isAct = String(ws.status || "").toLowerCase() === "active";
      dot.className = "status-dot " + (isAct ? "active" : "pending");
    }
    if (store && ws && ws.store_domain) store.textContent = ws.store_domain;
    if (syncEl) {
      try {
        const raw = JSON.parse(sessionStorage.getItem(CFG.CACHE_KEY) || "null");
        if (raw && raw.ts) {
          syncEl.textContent = "Synced " + new Date(raw.ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
        }
      } catch (e) {}
    }

    // Urgent Desk open count badge
    const badgeEl = document.getElementById("sbUrgentBadge");
    if (badgeEl && ws && Array.isArray(ws.orders)) {
      const openFlags = ws.orders.filter(o => String(o.flag_status || "").toLowerCase() === "open").length;
      if (openFlags > 0) {
        badgeEl.textContent = openFlags;
        badgeEl.classList.remove("hidden");
      } else {
        badgeEl.classList.add("hidden");
      }
    }

    // RTO Pending count badge (Boxd + Shopify RTO, excluding received/cancelled)
    const rtoBadgeEl = document.getElementById("sbRtoBadge");
    if (rtoBadgeEl && ws && Array.isArray(ws.orders)) {
      const rtoPending = ws.orders.filter(o => {
        if (o.rto_received || o.erp_stage === "rto_received" || o.erp_stage === "cancelled") return false;
        const rtoFlag = String(o.boxd_rto_status || "").trim().toLowerCase();
        const boxdTxt = String(o.boxd_status || "").trim().toLowerCase();
        return rtoFlag === "y" || rtoFlag === "yes" || rtoFlag === "true" || rtoFlag === "1" || boxdTxt.includes("rto") || o.erp_stage === "return";
      }).length;
      if (rtoPending > 0) {
        rtoBadgeEl.textContent = rtoPending;
        rtoBadgeEl.classList.remove("hidden");
      } else {
        rtoBadgeEl.classList.add("hidden");
      }
    }
  }

  function getCustomerInfo(o) {
    if (!o) return { name: "—", phone: "", email: "", address: "", city: "", state: "", zip: "", tags: "", tracking_company: "", tracking_url: "" };
    let r = null;
    if (o.rawjs) {
      try { r = typeof o.rawjs === "string" ? JSON.parse(o.rawjs) : o.rawjs; } catch (e) {}
    }
    const sa = (r && r.shipping_address) || {};
    const ba = (r && r.billing_address) || {};
    const cu = (r && r.customer) || {};
    const name = String(o.customer_name || sa.name || ba.name || [cu.first_name, cu.last_name].filter(Boolean).join(" ") || "—").trim();
    const phone = String(o.customer_phone || sa.phone || (r && r.phone) || cu.phone || "").trim();
    const email = String(o.customer_email || (r && (r.contact_email || r.email)) || cu.email || "").trim();
    const address = String(o.shipping_address_full || [sa.address1, sa.address2].filter(Boolean).join(", ") || "").trim();
    const city = String(o.shipping_city || sa.city || "").trim();
    const state = String(o.shipping_state || sa.province || "").trim();
    const zip = String(o.shipping_zip || sa.zip || "").trim();
    const tags = String(o.order_tags || (r && r.tags) || "").trim();
    const tracking_company = String(o.tracking_company || "").trim();
    const tracking_url = String(o.tracking_url || "").trim();
    return { name: name || "—", phone, email, address, city, state, zip, tags, tracking_company, tracking_url };
  }

  function getEnhancedNavGroups() {
    const groups = (CFG.NAV_GROUPS || []).map(g => ({
      label: g.label,
      items: (g.items || []).slice()
    }));

    const hasId = (id) => groups.some(g => g.items.some(it => it.id === id));

    // 1) Urgent Desk right after Orders / Dashboard
    if (!hasId("flags")) {
      const targetG = groups.find(g => g.items.some(it => it.id === "dashboard")) || groups[0];
      if (targetG) {
        const dashIdx = targetG.items.findIndex(it => it.id === "dashboard");
        const flagItem = { id: "flags", label: "Urgent Desk", href: "flags.html", icon: "flag", badgeId: "sbUrgentBadge" };
        if (dashIdx !== -1) targetG.items.splice(dashIdx + 1, 0, flagItem);
        else targetG.items.unshift(flagItem);
      }
    }

    // 2) Boxd Reconciliation right after Urgent Desk (or Dashboard)
    if (!hasId("rto")) {
      const targetG = groups.find(g => g.items.some(it => it.id === "flags" || it.id === "dashboard")) || groups[0];
      if (targetG) {
        const afterIdx = targetG.items.findIndex(it => it.id === "flags");
        const dashIdx = targetG.items.findIndex(it => it.id === "dashboard");
        const insertAt = afterIdx !== -1 ? afterIdx + 1 : (dashIdx !== -1 ? dashIdx + 1 : targetG.items.length);
        targetG.items.splice(insertAt, 0, { id: "rto", label: "Boxd Reconciliation", href: "rto.html", icon: "rto", badgeId: "sbRtoBadge" });
      }
    }

    // 3) Bulk Actions right after Catalog & BOM
    if (!hasId("bulk_action")) {
      const catG = groups.find(g => g.items.some(it => it.id === "catalog")) || groups[0];
      if (catG) {
        const catIdx = catG.items.findIndex(it => it.id === "catalog");
        const bulkItem = { id: "bulk_action", label: "Bulk Actions", href: "bulk_action.html", icon: "bulk" };
        if (catIdx !== -1) catG.items.splice(catIdx + 1, 0, bulkItem);
        else catG.items.push(bulkItem);
      }
    }

    return groups;
  }

  function renderShell(activePageId, { onSync } = {}) {
    const s = requireAuth();
    if (!s) return null;

    const isAct = String(s.status || "").toLowerCase() === "active";
    const navGroups = getEnhancedNavGroups();

    const navHtml = navGroups.map(g => {
      const items = g.items.map(it => {
        const cls = it.id === activePageId ? "sb-link active" : "sb-link";
        const badgeHtml = it.badgeId
          ? `<span id="${it.badgeId}" class="hidden" style="margin-left:auto;background:#ef4444;color:#fff;font-size:9.5px;font-weight:700;padding:1px 5px;border-radius:999px;">0</span>`
          : "";
        return `<a class="${cls}" href="${it.href}">${ICONS[it.icon] || ""}<span>${esc(it.label)}</span>${badgeHtml}</a>`;
      }).join("");
      return `<div class="sb-group-label">${esc(g.label)}</div>${items}`;
    }).join("");

    const sidebarHtml = `
      <div class="mob-overlay" id="mobOverlay"></div>
      <aside class="sidebar" id="appSidebar">
        <div class="sb-brand">
          <div class="sb-logo">K<span class="sb-logo-dot"></span></div>
          <div class="sb-brand-meta">
            <div class="sb-brand-name" id="sbBrandName">${esc(s.brand_name || "My Store")}</div>
            <div class="sb-store-row">
              <span class="status-dot ${isAct ? 'active' : 'pending'}" id="sbStatusDot"></span>
              <span id="sbStoreText">${esc(s.store_domain || "")}</span>
            </div>
          </div>
          <button type="button" class="mob-close-btn" id="mobCloseMenu" aria-label="Close menu">✕</button>
        </div>
        <nav class="sb-nav">${navHtml}</nav>
        <div class="sb-footer">
          <div class="sb-sync-meta">
            <span>Status: ${isAct ? "Active" : "Pending"}</span>
            <span id="sbSyncTime">Cached</span>
          </div>
          <div class="sb-foot-btns">
            <button type="button" class="sb-foot-btn" id="sbBtnSync">↻ Sync</button>
            <button type="button" class="sb-foot-btn danger" id="sbBtnSignout">Sign Out</button>
          </div>
        </div>
      </aside>
    `;

    const existingShell = document.getElementById("appShell");
    if (existingShell) {
      existingShell.insertAdjacentHTML("afterbegin", sidebarHtml);

      const topLeft = existingShell.querySelector(".topbar-left");
      if (topLeft && !topLeft.querySelector("#mobOpenMenu")) {
        topLeft.insertAdjacentHTML(
          "afterbegin",
          '<button type="button" class="mob-menu-btn" id="mobOpenMenu" aria-label="Open menu">☰</button>'
        );
      }

      const sbEl = document.getElementById("appSidebar");
      const ovEl = document.getElementById("mobOverlay");
      const openBtn = document.getElementById("mobOpenMenu");
      const closeBtn = document.getElementById("mobCloseMenu");

      const closeMenu = () => {
        if (sbEl) sbEl.classList.remove("mob-open");
        if (ovEl) ovEl.classList.remove("show");
      };
      if (openBtn) {
        openBtn.onclick = () => {
          if (sbEl) sbEl.classList.add("mob-open");
          if (ovEl) ovEl.classList.add("show");
        };
      }
      if (closeBtn) closeBtn.onclick = closeMenu;
      if (ovEl) ovEl.onclick = closeMenu;
    }

    document.getElementById("sbBtnSync").onclick = async () => {
      if (typeof onSync === "function") await onSync();
      else {
        invalidateWorkspaceCache();
        window.location.reload();
      }
    };

    document.getElementById("sbBtnSignout").onclick = () => {
      showConfirm({
        title: "Sign Out",
        message: "Sign out of <strong>" + esc(s.store_domain || "this account") + "</strong>?",
        confirmText: "Sign Out",
        danger: true,
        onConfirm: async () => {
          showLoader("Signing out...");
          try { await apiCall({ action: "signout" }); } catch (e) {}
          clearSession();
          window.location.href = "index.html";
        }
      });
    };

    ensureOverlays();
    return s;
  }

  function renderPendingLock(containerEl, storeDomain) {
    if (!containerEl) return;
    containerEl.innerHTML = `
      <div class="locked-panel">
        <div class="badge badge-warn" style="margin-bottom:10px;">ACCOUNT PENDING ACTIVATION</div>
        <h2 style="font-size:16px;margin-bottom:6px;">Webhook Setup Required</h2>
        <p class="text-muted" style="margin-bottom:16px;">
          Your store <strong>${esc(storeDomain || "")}</strong> is currently pending activation.
          Complete your Shopify <code>orders/updated</code> webhook setup and contact support to unlock all modules.
        </p>
        <a href="settings.html" class="btn btn-primary" style="height:34px;padding:0 16px;">Go to Settings &amp; Webhook</a>
      </div>
    `;
  }

  function renderPaginationBar(containerId, totalItems, currentPage, pageSize, onPageChange, onSizeChange) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.max(1, Math.min(currentPage, totalPages));
    const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
    const end = Math.min(totalItems, safePage * pageSize);

    const opts = CFG.PAGE_SIZE_OPTIONS.map(n =>
      `<option value="${n}" ${n === pageSize ? "selected" : ""}>${n} / page</option>`
    ).join("");

    el.innerHTML = `
      <div>Showing <strong>${start}–${end}</strong> of <strong>${totalItems.toLocaleString("en-IN")}</strong></div>
      <div class="pg-controls">
        <select class="sel" style="height:24px;font-size:11px;" id="${containerId}_sz">${opts}</select>
        <button type="button" class="btn btn-xs" id="${containerId}_prev" ${safePage <= 1 ? "disabled" : ""}>‹ Prev</button>
        <span style="min-width:68px;text-align:center;">Page <strong>${safePage}</strong> / ${totalPages}</span>
        <button type="button" class="btn btn-xs" id="${containerId}_next" ${safePage >= totalPages ? "disabled" : ""}>Next ›</button>
      </div>
    `;

    el.querySelector(`#${containerId}_sz`).onchange = (e) => {
      const sz = parseInt(e.target.value, 10);
      setPreferredPageSize(sz);
      if (typeof onSizeChange === "function") onSizeChange(sz);
    };
    el.querySelector(`#${containerId}_prev`).onclick = () => onPageChange(safePage - 1);
    el.querySelector(`#${containerId}_next`).onclick = () => onPageChange(safePage + 1);
  }

  function downloadCsv(filename, headers, rows) {
    const lines = [headers, ...rows].map(row =>
      row.map(v => '"' + String(v ?? "").replace(/"/g, '""') + '"').join(",")
    );
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function parseCsv(text) {
    const lines = String(text || "").split(/\r?\n/).filter(l => l.trim() !== "");
    if (!lines.length) return { headers: [], rows: [] };
    const splitLine = (line) => {
      const out = [];
      let cur = "", inQ = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
          else inQ = !inQ;
        } else if (ch === "," && !inQ) {
          out.push(cur.trim()); cur = "";
        } else cur += ch;
      }
      out.push(cur.trim());
      return out;
    };
    const headers = splitLine(lines[0]).map(h => h.toLowerCase().trim());
    const rows = lines.slice(1).map(l => {
      const cols = splitLine(l);
      const obj = {};
      headers.forEach((h, i) => { obj[h] = cols[i] !== undefined ? cols[i] : ""; });
      return obj;
    });
    return { headers, rows };
  }

  window.KST = {
    esc,
    formatIST,
    toISTDateKey,
    renderOrderDates,
    formatCurrency,
    formatNum,
    getLocalSettings,
    saveLocalSettings,
    getPreferredPageSize,
    setPreferredPageSize,
    getSession,
    saveSession,
    clearSession,
    requireAuth,
    showLoader,
    hideLoader,
    showToast,
    showConfirm,
    openDrawer,
    closeDrawer,
    apiCall,
    getCachedWorkspace,
    invalidateWorkspaceCache,
    loadWorkspace,
    getCustomerInfo,
    renderShell,
    renderPendingLock,
    renderPaginationBar,
    downloadCsv,
    parseCsv
  };
})();
