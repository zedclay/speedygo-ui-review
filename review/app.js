import "./screens.generated.js";

const APP_META = {
  customer: { label: "Customer App", key: "customer" },
  merchant: { label: "Merchant App", key: "merchant" },
  driver: { label: "Driver App", key: "driver" },
};

const PHONE_W = 390;
const PHONE_H = 844;

const els = {
  page: document.getElementById("review-page"),
  appTitle: document.getElementById("app-title"),
  sidebarApp: document.getElementById("sidebar-app"),
  search: document.getElementById("search-input"),
  screenCount: document.getElementById("screen-count"),
  screenList: document.getElementById("screen-list"),
  frame: document.getElementById("screen-frame"),
  phoneError: document.getElementById("phone-error"),
  phoneErrorMessage: document.getElementById("phone-error-message"),
  phoneErrorPath: document.getElementById("phone-error-path"),
  loadingBar: document.getElementById("loading-bar"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  controlsStatus: document.getElementById("controls-status"),
  restartBtn: document.getElementById("restart-btn"),
  fullscreenBtn: document.getElementById("fullscreen-btn"),
  exitPreviewBtn: document.getElementById("exit-preview-btn"),
  viewportWrap: document.getElementById("viewport-wrap"),
  phoneScale: document.getElementById("phone-scale"),
};

const state = {
  app: "customer",
  screens: [],
  filtered: [],
  index: 0,
  preview: false,
  loadToken: 0,
};

function getData() {
  const data = window.SPEEDYGO_SCREENS;
  if (!data || !data.apps) {
    throw new Error("Screen manifest missing. Run npm run scan.");
  }
  return data;
}

function readParams() {
  const params = new URLSearchParams(window.location.search);
  const app = params.get("app");
  const screen = params.get("screen");
  const preview = params.get("preview") === "1";
  return {
    app: APP_META[app] ? app : null,
    screen,
    preview,
  };
}

function writeParams({ replace = false } = {}) {
  const params = new URLSearchParams();
  params.set("app", state.app);
  const current = state.filtered[state.index] || state.screens[state.index];
  if (current) params.set("screen", current.id);
  if (state.preview) params.set("preview", "1");
  const url = `${window.location.pathname}?${params.toString()}`;
  if (replace) {
    history.replaceState(null, "", url);
  } else {
    history.pushState(null, "", url);
  }
}

function findScreenIndex(screens, screenParam) {
  if (!screenParam) return 0;
  const byId = screens.findIndex((s) => s.id === screenParam);
  if (byId >= 0) return byId;
  const byShort = screens.findIndex(
    (s) =>
      s.id === `${state.app}-${screenParam}` ||
      s.id.endsWith(`-${screenParam}`) ||
      s.path.includes(`/${screenParam}/`)
  );
  if (byShort >= 0) return byShort;
  return 0;
}

function sortedByOrder(screens) {
  return screens.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
}

function formatOrder(n) {
  return String(n || 0).padStart(2, "0");
}

function setApp(appKey) {
  const data = getData();
  state.app = appKey;
  // Always use explicit product-journey order from the manifest
  state.screens = sortedByOrder(data.apps[appKey] || []);
  state.filtered = state.screens.slice();
  const label = APP_META[appKey].label;
  els.appTitle.textContent = label;
  els.sidebarApp.textContent = label;
  document.title = `SpeedyGo — ${label}`;
}

function applySearch(query) {
  const q = query.trim().toLowerCase();
  const currentId = state.filtered[state.index]?.id;
  if (!q) {
    state.filtered = state.screens.slice();
  } else {
    state.filtered = sortedByOrder(
      state.screens.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          (s.flowGroupLabel || "").toLowerCase().includes(q) ||
          s.path.toLowerCase().includes(q)
      )
    );
  }
  let nextIndex = state.filtered.findIndex((s) => s.id === currentId);
  if (nextIndex < 0) nextIndex = 0;
  state.index = state.filtered.length ? nextIndex : 0;
  renderList();
  updateNav();
  if (state.filtered.length) {
    loadScreen(state.filtered[state.index], { updateUrl: true, replace: true });
  } else {
    showEmptyFrame();
  }
}

function renderList() {
  els.screenList.innerHTML = "";
  const total = state.screens.length;
  const shown = state.filtered.length;
  els.screenCount.textContent =
    shown === total
      ? `${total} screen${total === 1 ? "" : "s"}`
      : `${shown} of ${total} screens`;

  if (!state.filtered.length) {
    const empty = document.createElement("li");
    empty.className = "screen-empty";
    empty.textContent = "No screens match your search.";
    els.screenList.appendChild(empty);
    return;
  }

  let lastGroup = null;
  state.filtered.forEach((screen, i) => {
    if (screen.flowGroupLabel && screen.flowGroupLabel !== lastGroup) {
      lastGroup = screen.flowGroupLabel;
      const groupLi = document.createElement("li");
      groupLi.className = "screen-group";
      groupLi.textContent = screen.flowGroupLabel;
      els.screenList.appendChild(groupLi);
    }

    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "screen-item" + (i === state.index ? " active" : "");
    btn.dataset.index = String(i);
    btn.innerHTML = `
      <span class="screen-item-name"></span>
      <span class="screen-item-index"></span>
    `;
    const orderLabel = formatOrder(screen.order);
    btn.querySelector(".screen-item-name").textContent =
      `${orderLabel}  ${screen.name}`;
    btn.querySelector(".screen-item-index").textContent = `Step ${orderLabel}`;
    btn.addEventListener("click", () => {
      state.index = i;
      loadScreen(screen, { updateUrl: true });
      renderList();
      updateNav();
    });
    li.appendChild(btn);
    els.screenList.appendChild(li);
  });

  const active = els.screenList.querySelector(".screen-item.active");
  if (active) {
    active.scrollIntoView({ block: "nearest" });
  }
}

function updateNav() {
  const total = state.filtered.length;
  const currentScreen = state.filtered[state.index];
  const current = currentScreen
    ? formatOrder(currentScreen.order)
    : "00";
  const totalLabel = formatOrder(state.screens.length);
  const searching = state.filtered.length !== state.screens.length;
  els.controlsStatus.innerHTML = searching
    ? `Screen <strong>${current}</strong> · <strong>${total}</strong> matches`
    : `Screen <strong>${current}</strong> of <strong>${totalLabel}</strong>`;
  els.prevBtn.disabled = !total || state.index <= 0;
  els.nextBtn.disabled = !total || state.index >= total - 1;
}

function showEmptyFrame() {
  els.frame.removeAttribute("src");
  els.phoneError.classList.add("show");
  els.phoneErrorMessage.textContent = "No screen selected.";
  els.phoneErrorPath.textContent = "";
  els.loadingBar.classList.remove("active", "done");
}

function showError(path, message) {
  els.phoneError.classList.add("show");
  els.phoneErrorMessage.textContent = message;
  els.phoneErrorPath.textContent = path;
  els.loadingBar.classList.remove("active");
  els.loadingBar.classList.add("done");
}

function clearError() {
  els.phoneError.classList.remove("show");
  els.phoneErrorMessage.textContent = "";
  els.phoneErrorPath.textContent = "";
}

function loadScreen(screen, { updateUrl = false, replace = false } = {}) {
  if (!screen) {
    showEmptyFrame();
    return;
  }

  const token = ++state.loadToken;
  clearError();
  els.loadingBar.classList.remove("done");
  els.loadingBar.classList.add("active");

  // Bust cache lightly so Restart reloads assets when needed
  const src = screen.path + (screen.path.includes("?") ? "&" : "?") + "v=" + Date.now();

  const onLoad = () => {
    if (token !== state.loadToken) return;
    els.loadingBar.classList.remove("active");
    els.loadingBar.classList.add("done");
    clearError();
    cleanup();
  };

  const onError = () => {
    if (token !== state.loadToken) return;
    showError(screen.path, "The browser failed to load this HTML file.");
    cleanup();
  };

  const cleanup = () => {
    els.frame.removeEventListener("load", onLoad);
    els.frame.removeEventListener("error", onError);
  };

  els.frame.addEventListener("load", onLoad);
  els.frame.addEventListener("error", onError);

  // Detect HTTP errors via fetch probe (iframe error events are unreliable)
  fetch(screen.path, { method: "GET", cache: "no-store" })
    .then((res) => {
      if (token !== state.loadToken) return;
      if (!res.ok) {
        showError(screen.path, `HTTP ${res.status} — file could not be served.`);
        cleanup();
        return;
      }
      els.frame.src = src;
    })
    .catch((err) => {
      if (token !== state.loadToken) return;
      showError(
        screen.path,
        `Network error while loading screen: ${err.message || "unknown"}`
      );
      cleanup();
    });

  if (updateUrl) writeParams({ replace });
}

function go(delta) {
  if (!state.filtered.length) return;
  const next = state.index + delta;
  if (next < 0 || next >= state.filtered.length) return;
  state.index = next;
  loadScreen(state.filtered[state.index], { updateUrl: true });
  renderList();
  updateNav();
}

function setPreview(on) {
  state.preview = on;
  els.page.classList.toggle("preview-mode", on);
  writeParams({ replace: true });
  updatePhoneScale();
}

function updatePhoneScale() {
  const wrap = els.viewportWrap;
  if (!wrap) return;
  const padX = 40;
  const padY = 40;
  const availW = Math.max(200, wrap.clientWidth - padX);
  const availH = Math.max(200, wrap.clientHeight - padY);
  const scale = Math.min(1, availW / PHONE_W, availH / PHONE_H);
  document.documentElement.style.setProperty(
    "--phone-scale",
    String(Number(scale.toFixed(4)))
  );
}

function init() {
  const params = readParams();
  if (!params.app) {
    window.location.replace("./index.html");
    return;
  }

  try {
    getData();
  } catch (err) {
    document.body.innerHTML = `<div style="padding:40px;font-family:sans-serif;color:#fff;background:#0f1115;min-height:100vh">
      <h1>Manifest missing</h1>
      <p>${err.message}</p>
      <p>Run <code>npm run scan</code> then reload.</p>
      <p><a href="./index.html" style="color:#b7d15f">Back</a></p>
    </div>`;
    return;
  }

  setApp(params.app);
  state.preview = params.preview;
  els.page.classList.toggle("preview-mode", state.preview);

  state.index = findScreenIndex(state.screens, params.screen);
  state.filtered = state.screens.slice();

  renderList();
  updateNav();
  if (state.screens.length) {
    loadScreen(state.screens[state.index], { updateUrl: true, replace: true });
  } else {
    showEmptyFrame();
  }

  els.search.addEventListener("input", () => applySearch(els.search.value));
  els.prevBtn.addEventListener("click", () => go(-1));
  els.nextBtn.addEventListener("click", () => go(1));
  els.restartBtn.addEventListener("click", () => {
    // Restart Flow → first real journey screen (Splash / Session Routing)
    els.search.value = "";
    state.filtered = state.screens.slice();
    state.index = 0;
    renderList();
    updateNav();
    const first = state.screens[0];
    if (first) loadScreen(first, { updateUrl: true, replace: true });
  });
  els.fullscreenBtn.addEventListener("click", () => setPreview(true));
  els.exitPreviewBtn.addEventListener("click", () => setPreview(false));

  window.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea")) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "Escape" && state.preview) {
      setPreview(false);
    }
  });

  window.addEventListener("popstate", () => {
    const p = readParams();
    if (!p.app) {
      window.location.href = "./index.html";
      return;
    }
    if (p.app !== state.app) {
      setApp(p.app);
      els.search.value = "";
    }
    state.filtered = state.screens.slice();
    state.index = findScreenIndex(state.screens, p.screen);
    state.preview = p.preview;
    els.page.classList.toggle("preview-mode", state.preview);
    renderList();
    updateNav();
    if (state.screens[state.index]) {
      loadScreen(state.screens[state.index], { updateUrl: false });
    }
    updatePhoneScale();
  });

  window.addEventListener("resize", updatePhoneScale);
  updatePhoneScale();
}

init();
