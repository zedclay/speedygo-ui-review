#!/usr/bin/env node
/**
 * Scans customer/, merchant/, driver/ for HTML app screens,
 * applies product-journey ordering from screen-order.config.js,
 * and generates:
 *   - review/screens.generated.js
 *   - review/screen-order.generated.js
 *   - SCREEN_AUDIT.md
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  FLOW_GROUPS,
  SCREEN_ORDER,
  OBSOLETE_DUPLICATES,
} from "./screen-order.config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const APPS = ["customer", "merchant", "driver"];

const EXCLUDE_DIR_NAMES = new Set([
  "node_modules",
  ".git",
  "dist",
  "review",
  "scripts",
]);

const EXCLUDE_PATH_FRAGMENTS = [
  "/algerian_velocity/",
  "/speedygo_merchant_system/",
  "/vitesse_system/",
];

const APP_LABELS = {
  customer: "Customer App",
  merchant: "Merchant App",
  driver: "Driver App",
};

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    if (EXCLUDE_DIR_NAMES.has(entry.name)) continue;
    if (entry.name.endsWith(".zip")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

function toWebPath(absPath) {
  return "/" + path.relative(ROOT, absPath).split(path.sep).join("/");
}

function sanitizeId(app, folderName, fileName, used) {
  let base = folderName
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!base || base === "code") {
    base = fileName
      .replace(/\.html$/i, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
  }

  let id = `${app}-${base}`;
  let n = 2;
  while (used.has(id)) {
    id = `${app}-${base}-${n++}`;
  }
  used.add(id);
  return id;
}

function folderToFallbackName(folderName) {
  let name = folderName
    .replace(/_speedygo(_c_\d+)?$/i, "")
    .replace(/_french$/i, "")
    .replace(/_standardis[_e]?$/i, "")
    .replace(/_unified$/i, "")
    .replace(/_reference$/i, "")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  name = name
    .split(" ")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");

  return name || folderName;
}

function cleanTitle(raw) {
  if (!raw) return null;
  let t = raw
    .replace(/\s+/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .trim();

  t = t
    .replace(/^SpeedyGo\s*[-–|:]\s*/i, "")
    .replace(/\s*[-–|]\s*SpeedyGo\s*$/i, "")
    .replace(/^SpeedyGo\s+Merchant\s*[-–|:]\s*/i, "")
    .replace(/^SpeedyGo\s+Driver\s*[-–|:]\s*/i, "")
    .replace(/\s*\(Add Product\)\s*$/i, "")
    .trim();

  if (!t || /^speedygo$/i.test(t)) return null;
  if (/stitch|design system|generated/i.test(t)) return null;
  return t;
}

function extractName(html, folderName) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const fromTitle = titleMatch ? cleanTitle(titleMatch[1]) : null;
  if (fromTitle && !/^speedygo\b/i.test(fromTitle)) {
    return { name: fromTitle, source: "title" };
  }

  const headingMatch = html.match(
    /<h[1-3][^>]*>\s*([^<]{2,60}?)\s*<\/h[1-3]>/i
  );
  if (headingMatch) {
    let h = headingMatch[1]
      .replace(/\s+/g, " ")
      .replace(/[👋🎉✨]/gu, "")
      .trim();
    if (
      h &&
      !/^bonsoir|^bonjour|^hello|^commande\s*#|^dar el|^burger|^speedygo$/i.test(
        h
      ) &&
      !/\d{3,}/.test(h)
    ) {
      return { name: h, source: "heading" };
    }
  }

  return { name: folderToFallbackName(folderName), source: "filename" };
}

function shouldExclude(webPath, absPath) {
  const lower = webPath.toLowerCase();
  for (const frag of EXCLUDE_PATH_FRAGMENTS) {
    if (lower.includes(frag)) return "design-system documentation folder";
  }
  const base = path.basename(absPath).toLowerCase();
  if (base === "readme.html" || base === "design.html") {
    return "documentation helper page";
  }
  return null;
}

function checkRenderability(absPath, html) {
  const errors = [];
  if (!html || !html.trim()) {
    errors.push("Empty file");
    return errors;
  }
  if (!/<html[\s>]/i.test(html) && !/<!doctype/i.test(html)) {
    errors.push("Missing HTML doctype/root");
  }

  const relRefs = [
    ...html.matchAll(
      /(?:src|href)=["'](?!https?:|data:|mailto:|#|\/\/)([^"']+)["']/gi
    ),
  ];
  const dir = path.dirname(absPath);
  for (const m of relRefs) {
    const ref = m[1].split("?")[0].split("#")[0];
    if (!ref || ref.startsWith("{{")) continue;
    if (ref.includes("cdn.tailwindcss.com")) continue;
    const target = path.resolve(dir, ref);
    if (!fs.existsSync(target)) {
      errors.push(`Missing relative asset: ${ref}`);
    }
  }
  return errors;
}

function scanApp(app) {
  const appRoot = path.join(ROOT, app);
  const usedIds = new Set();
  const screens = [];
  const excluded = [];
  const failed = [];

  const htmlFiles = walk(appRoot);
  for (const abs of htmlFiles) {
    const webPath = toWebPath(abs);
    const excludeReason = shouldExclude(webPath, abs);
    if (excludeReason) {
      excluded.push({ path: webPath, reason: excludeReason });
      continue;
    }

    let html = "";
    try {
      html = fs.readFileSync(abs, "utf8");
    } catch (err) {
      failed.push({ path: webPath, error: String(err.message || err) });
      continue;
    }

    const folderName = path.basename(path.dirname(abs));
    const fileName = path.basename(abs);
    const { name, source } = extractName(html, folderName);
    const id = sanitizeId(app, folderName, fileName, usedIds);
    const renderErrors = checkRenderability(abs, html);

    const screen = {
      id,
      name,
      path: webPath,
      folder: folderName,
      nameSource: source,
      app,
    };

    if (renderErrors.length) {
      failed.push({ path: webPath, id, error: renderErrors.join("; ") });
      screen.renderWarnings = renderErrors;
    }

    screens.push(screen);
  }

  return { screens, excluded, failed };
}

function applyJourneyOrder(app, screens) {
  const orderDefs = SCREEN_ORDER[app] || [];
  const obsoleteDefs = OBSOLETE_DUPLICATES[app] || [];
  const byFolder = new Map(screens.map((s) => [s.folder, s]));

  const obsolete = [];
  const clientScreens = [];
  const unmapped = [];
  const missingOrderEntries = [];

  for (const def of obsoleteDefs) {
    const screen = byFolder.get(def.match);
    if (screen) {
      obsolete.push({
        ...screen,
        obsoleteReason: def.reason,
        prefer: def.prefer || null,
      });
    }
  }

  const obsoleteFolders = new Set(obsoleteDefs.map((d) => d.match));

  for (const def of orderDefs) {
    const screen = byFolder.get(def.match);
    if (!screen) {
      missingOrderEntries.push(def);
      continue;
    }
    if (obsoleteFolders.has(def.match)) continue;

    clientScreens.push({
      ...screen,
      displayName: def.displayName,
      name: def.displayName,
      flowGroup: def.flowGroup,
      flowGroupOrder: def.flowGroupOrder,
      screenOrder: def.screenOrder,
      locale: def.locale || null,
      flowGroupLabel: (FLOW_GROUPS[app] && FLOW_GROUPS[app][def.flowGroup]) || def.flowGroup,
    });
  }

  // Sort by journey: flowGroupOrder → screenOrder
  clientScreens.sort(
    (a, b) =>
      a.flowGroupOrder - b.flowGroupOrder ||
      a.screenOrder - b.screenOrder ||
      a.path.localeCompare(b.path)
  );

  // Assign global sequential order (1-based) used by the portal
  clientScreens.forEach((s, i) => {
    s.order = i + 1;
  });

  const orderedFolders = new Set(orderDefs.map((d) => d.match));
  for (const screen of screens) {
    if (obsoleteFolders.has(screen.folder)) continue;
    if (orderedFolders.has(screen.folder)) continue;
    unmapped.push(screen);
  }

  // Append unmapped at the end so nothing is silently dropped from discovery,
  // but flag them heavily in the audit. They still get an order after mapped screens.
  for (const screen of unmapped) {
    clientScreens.push({
      ...screen,
      displayName: screen.name,
      flowGroup: "99-unmapped",
      flowGroupOrder: 99,
      screenOrder: clientScreens.length + 1,
      locale: null,
      flowGroupLabel: "Unmapped (needs order config)",
      unmapped: true,
    });
  }
  clientScreens.forEach((s, i) => {
    s.order = i + 1;
  });

  return { clientScreens, obsolete, unmapped, missingOrderEntries };
}

function publicScreen(s) {
  return {
    id: s.id,
    name: s.displayName || s.name,
    path: s.path,
    order: s.order,
    flowGroup: s.flowGroup,
    flowGroupOrder: s.flowGroupOrder,
    screenOrder: s.screenOrder,
    flowGroupLabel: s.flowGroupLabel,
    locale: s.locale || null,
  };
}

function writeManifest(orderedByApp) {
  const outDir = path.join(ROOT, "review");
  fs.mkdirSync(outDir, { recursive: true });

  const apps = {};
  const meta = {};
  let total = 0;
  for (const app of APPS) {
    apps[app] = orderedByApp[app].clientScreens.map(publicScreen);
    meta[app] = apps[app].length;
    total += apps[app].length;
  }
  meta.total = total;

  const payload = {
    generatedAt: new Date().toISOString(),
    apps,
    meta,
    firstScreen: {
      customer: apps.customer[0]?.id || null,
      merchant: apps.merchant[0]?.id || null,
      driver: apps.driver[0]?.id || null,
    },
  };

  const screensJs = `/* Auto-generated by scripts/generate-screens.js — do not edit by hand */
window.SPEEDYGO_SCREENS = ${JSON.stringify(payload, null, 2)};

export {};
`;

  const orderPayload = {
    generatedAt: payload.generatedAt,
    note: "Derived from scripts/screen-order.config.js — edit that file, then run npm run scan",
    apps: Object.fromEntries(
      APPS.map((app) => [
        app,
        orderedByApp[app].clientScreens.map((s) => ({
          order: s.order,
          id: s.id,
          name: s.displayName || s.name,
          flowGroup: s.flowGroup,
          flowGroupOrder: s.flowGroupOrder,
          screenOrder: s.screenOrder,
          path: s.path,
          locale: s.locale || null,
        })),
      ])
    ),
  };

  const orderJs = `/* Auto-generated journey order — edit scripts/screen-order.config.js */
window.SPEEDYGO_SCREEN_ORDER = ${JSON.stringify(orderPayload, null, 2)};

export {};
`;

  fs.writeFileSync(path.join(outDir, "screens.generated.js"), screensJs, "utf8");
  fs.writeFileSync(
    path.join(outDir, "screen-order.generated.js"),
    orderJs,
    "utf8"
  );
  return payload;
}

function writeAudit(byApp, orderedByApp) {
  const lines = [];
  lines.push("# SpeedyGo Screen Audit");
  lines.push("");
  lines.push(`Generated: ${new Date().toISOString()}`);
  lines.push("");
  lines.push(
    "Internal developer report. Not linked from the client review portal."
  );
  lines.push("");
  lines.push("## Screen counts (client navigation)");
  lines.push("");
  for (const app of APPS) {
    lines.push(
      `- ${APP_LABELS[app]}: **${orderedByApp[app].clientScreens.length}**`
    );
  }
  const total = APPS.reduce(
    (n, app) => n + orderedByApp[app].clientScreens.length,
    0
  );
  lines.push(`- Total in portal: **${total}**`);
  lines.push("");

  lines.push("## Journey order (first → last)");
  lines.push("");
  for (const app of APPS) {
    lines.push(`### ${APP_LABELS[app]}`);
    lines.push("");
    let lastGroup = "";
    for (const s of orderedByApp[app].clientScreens) {
      if (s.flowGroup !== lastGroup) {
        lines.push("");
        lines.push(`#### ${s.flowGroupLabel}`);
        lastGroup = s.flowGroup;
      }
      const num = String(s.order).padStart(2, "0");
      lines.push(
        `- **${num}** ${s.displayName || s.name} — \`${s.folder}\`${s.unmapped ? " ⚠️ UNMAPPED" : ""}`
      );
    }
    lines.push("");
  }

  lines.push("## Potential obsolete duplicate");
  lines.push("");
  lines.push(
    "These screens were discovered but excluded from normal client navigation. Source files were not deleted."
  );
  lines.push("");
  let obsoleteCount = 0;
  for (const app of APPS) {
    for (const s of orderedByApp[app].obsolete) {
      obsoleteCount += 1;
      lines.push(`### [${app}] ${s.folder}`);
      lines.push(`- Path: \`${s.path}\``);
      lines.push(`- Auto name: ${s.name}`);
      lines.push(`- Reason: ${s.obsoleteReason}`);
      if (s.prefer) lines.push(`- Prefer: \`${s.prefer}\``);
      lines.push("");
    }
  }
  if (!obsoleteCount) {
    lines.push("None configured.");
    lines.push("");
  }

  lines.push("## Unmapped screens (need order config)");
  lines.push("");
  let unmappedCount = 0;
  for (const app of APPS) {
    for (const s of orderedByApp[app].unmapped) {
      unmappedCount += 1;
      lines.push(
        `- **${app}** \`${s.folder}\` — ${s.name} — \`${s.path}\``
      );
    }
  }
  if (!unmappedCount) {
    lines.push("None — every discovered screen is mapped or marked obsolete.");
  }
  lines.push("");

  lines.push("## Order config entries with no matching file");
  lines.push("");
  let missing = 0;
  for (const app of APPS) {
    for (const def of orderedByApp[app].missingOrderEntries) {
      missing += 1;
      lines.push(
        `- **${app}** match \`${def.match}\` (${def.displayName}) — no HTML folder found`
      );
    }
  }
  if (!missing) lines.push("None.");
  lines.push("");

  lines.push("## Files that failed render checks");
  lines.push("");
  const allFailed = APPS.flatMap((app) =>
    byApp[app].failed.map((f) => ({ app, ...f }))
  );
  if (!allFailed.length) {
    lines.push("None detected by static checks.");
  } else {
    for (const f of allFailed) {
      lines.push(`- **${f.app}** \`${f.path}\`: ${f.error}`);
    }
  }
  lines.push("");

  lines.push("## Files excluded and why");
  lines.push("");
  const knownExcluded = [
    {
      app: "customer",
      path: "/customer/stitch_speedygo_customer_app_design_system/algerian_velocity/DESIGN.md",
      reason: "design-system documentation (not a mobile screen)",
    },
    {
      app: "customer",
      path: "/customer/stitch_speedygo_customer_app_design_system/a_high_quality_detailed_street_map_of_sidi_bel_abb_s_algeria_focusing_on_the/",
      reason: "asset folder (screen.png only, no HTML screen)",
    },
    {
      app: "merchant",
      path: "/merchant/stitch_speedygo_merchant_mobile_app/speedygo_merchant_system/DESIGN.md",
      reason: "design-system documentation (not a mobile screen)",
    },
    {
      app: "driver",
      path: "/driver/stitch_speedygo_driver_mobile_app/vitesse_system/DESIGN.md",
      reason: "design-system documentation (not a mobile screen)",
    },
    {
      app: "all",
      path: "/*.zip",
      reason: "source ZIP archives excluded from portal inventory",
    },
  ];
  for (const f of knownExcluded) {
    lines.push(`- **${f.app}** \`${f.path}\`: ${f.reason}`);
  }
  for (const app of APPS) {
    for (const f of byApp[app].excluded) {
      lines.push(`- **${app}** \`${f.path}\`: ${f.reason}`);
    }
  }
  lines.push("");

  lines.push("## Discovered inventory (pre-order, including obsolete)");
  lines.push("");
  for (const app of APPS) {
    lines.push(`### ${APP_LABELS[app]}`);
    lines.push("");
    for (const s of byApp[app].screens) {
      lines.push(
        `- \`${s.id}\` — **${s.name}** _(via ${s.nameSource})_ — \`${s.path}\``
      );
    }
    lines.push("");
  }

  fs.writeFileSync(path.join(ROOT, "SCREEN_AUDIT.md"), lines.join("\n"), "utf8");
}

function main() {
  const byApp = {};
  const orderedByApp = {};

  for (const app of APPS) {
    byApp[app] = scanApp(app);
    orderedByApp[app] = applyJourneyOrder(app, byApp[app].screens);
  }

  const payload = writeManifest(orderedByApp);
  writeAudit(byApp, orderedByApp);

  console.log("SpeedyGo screen scan complete");
  for (const app of APPS) {
    const first = orderedByApp[app].clientScreens[0];
    const obsolete = orderedByApp[app].obsolete.length;
    const unmapped = orderedByApp[app].unmapped.length;
    console.log(
      `  ${app.padEnd(9)} ${String(payload.meta[app]).padStart(3)} screens | first: ${first ? first.displayName : "—"} | obsolete excluded: ${obsolete} | unmapped: ${unmapped}`
    );
  }
  console.log(`  Total:    ${payload.meta.total}`);
  console.log("Wrote review/screens.generated.js");
  console.log("Wrote review/screen-order.generated.js");
  console.log("Wrote SCREEN_AUDIT.md");
  console.log("Edit journey order in: scripts/screen-order.config.js");
}

main();
