const messages = [
  {
    id: "design-review",
    senderName: "Maya Prasetyo",
    from: "maya@studioaruna.id",
    recipientName: "Nara Putri",
    to: "nara@ruangkerja.id",
    initials: "MP",
    subject: "Revisi desain untuk halaman beranda",
    snippet: "Aku sudah merapikan versi terbaru berdasarkan masukan kemarin.",
    body: "Hai Nara,\n\nAku sudah merapikan versi terbaru berdasarkan masukan kemarin. Bagian hero sekarang lebih ringkas dan alur menuju halaman produk terasa lebih jelas.\n\nFile final dan catatan perubahan sudah aku kumpulkan di folder proyek. Kalau sempat, boleh cek sebelum sesi review sore ini?\nhttps://studioaruna.id/share/beranda-v4\n\nTerima kasih banyak.\n\nSalam hangat,\nMaya",
    time: "09.42",
    receivedAt: "2026-12-05T09:42:18+07:00",
    date: "Hari ini, 5 Des 2026 · 09.42",
    unread: false,
    checks: { spf: "pass", dkim: "pass", dmarc: "pass" },
    messageId: "<20261205094218.8f42a@studioaruna.id>",
    envelopeFrom: "bounce+maya=ruangkerja.id@studioaruna.id",
    envelopeTo: "nara@ruangkerja.id",
    received: "mail.studioaruna.id → mx.ruangkerja.id",
    size: "18,4 KB",
  },
  {
    id: "weekly-digest",
    senderName: "Ruang Kerja",
    from: "updates@ruangkerja.id",
    recipientName: "Nara Putri",
    to: "nara@ruangkerja.id",
    initials: "RK",
    subject: "Ringkasan aktivitas tim minggu ini",
    snippet: "Kabar terbaru dari ruang kerja Anda selama satu minggu terakhir.",
    body: "Selamat pagi, Nara!\n\nMinggu ini tim Anda menyelesaikan 12 tugas, membagikan 8 file, dan mengadakan 3 sesi kolaborasi. Proyek Aruna menjadi ruang kerja paling aktif.\n\nAda 4 tugas yang menunggu tinjauan Anda. Buka ringkasan tim untuk melihat detailnya.\n\nSampai jumpa,\nTim Ruang Kerja",
    time: "08.16",
    receivedAt: "2026-12-05T08:16:00+07:00",
    date: "Hari ini, 5 Des 2026 · 08.16",
    unread: true,
    checks: { spf: "pass", dkim: "pass", dmarc: "pass" },
    messageId: "<digest-20261205-0816@ruangkerja.id>",
    envelopeFrom: "bounces+digest@ruangkerja.id",
    envelopeTo: "nara@ruangkerja.id",
    received: "smtp-out.ruangkerja.id → mx.ruangkerja.id",
    size: "9,2 KB",
  },
  {
    id: "invoice",
    senderName: "Bima Santoso",
    from: "bima@sagara.co.id",
    recipientName: "Nara Putri",
    to: "nara@ruangkerja.id",
    initials: "BS",
    subject: "Invoice #INV-2084 untuk November",
    snippet: "Terlampir invoice layanan kreatif bulan November.",
    body: "Halo Nara,\n\nTerlampir invoice layanan kreatif bulan November. Mohon kabari jika ada pertanyaan atau informasi yang perlu kami perbaiki.\n\nTotal tagihan: Rp 4.850.000\nJatuh tempo: 12 Desember 2026\n\nLihat invoice: https://sagara.co.id/invoices/INV-2084\n\nTerima kasih,\nBima Santoso",
    time: "Kemarin",
    receivedAt: "2026-12-04T16:28:00+07:00",
    date: "Kamis, 4 Des 2026 · 16.28",
    unread: false,
    checks: { spf: "pass", dkim: "pass", dmarc: "warn" },
    messageId: "<invoice.2084.20261204@sagara.co.id>",
    envelopeFrom: "billing@sagara.co.id",
    envelopeTo: "nara@ruangkerja.id",
    received: "mx1.sagara.co.id → mx.ruangkerja.id",
    size: "42,7 KB",
  },
  {
    id: "signin-alert",
    senderName: "Akun Ruang Kerja",
    from: "security@ruangkerja.id",
    recipientName: "Nara Putri",
    to: "nara@ruangkerja.id",
    initials: "RK",
    subject: "Kode verifikasi untuk login baru",
    snippet: "Kode verifikasi login Anda adalah 482 916. Jangan bagikan kode ini.",
    body: "Hai Nara,\n\nKode verifikasi Anda: 482 916\n\nKode ini berlaku selama 10 menit. Jangan bagikan kode ini kepada siapa pun.\n\nJika Anda tidak mencoba masuk, amankan akun dari halaman aktivitas keamanan:\nhttps://ruangkerja.id/security/activity",
    time: "Kemarin",
    receivedAt: "2026-12-04T11:03:00+07:00",
    date: "Kamis, 4 Des 2026 · 11.03",
    unread: true,
    checks: { spf: "pass", dkim: "pass", dmarc: "pass" },
    messageId: "<security-4d38b7c@ruangkerja.id>",
    envelopeFrom: "notify@ruangkerja.id",
    envelopeTo: "nara@ruangkerja.id",
    received: "smtp.ruangkerja.id → mx.ruangkerja.id",
    size: "6,1 KB",
  },
  {
    id: "launch",
    senderName: "Dina Lestari",
    from: "dina@kataloka.id",
    recipientName: "Nara Putri",
    to: "nara@ruangkerja.id",
    initials: "DL",
    subject: "Jadwal peluncuran konten — 8 Desember",
    snippet: "Urutan publikasi dan checklist singkat untuk hari peluncuran.",
    body: "Hai Nara,\n\nAku lampirkan urutan publikasi dan checklist singkat untuk hari peluncuran konten tanggal 8 Desember. Semua aset visual sudah final.\n\n09.00 — Teaser\n12.00 — Pengumuman utama\n16.00 — Cerita di balik layar\n\nSalam,\nDina Lestari",
    time: "Rab",
    receivedAt: "2026-12-03T14:51:00+07:00",
    date: "Rabu, 3 Des 2026 · 14.51",
    unread: false,
    checks: { spf: "pass", dkim: "pass", dmarc: "pass" },
    messageId: "<launch-plan.1203@kataloka.id>",
    envelopeFrom: "dina@kataloka.id",
    envelopeTo: "nara@ruangkerja.id",
    received: "mail.kataloka.id → mx.ruangkerja.id",
    size: "24 KB",
  },
];

const state = {
  query: "",
  filter: "all",
  selectedId: "design-review",
  tab: "isi",
  listLimit: 20,
  expandedIds: new Set(),
};

const LIST_BATCH_SIZE = 20;
const statusNames = { pass: "Lulus", warn: "Periksa", fail: "Gagal" };
const listEl = document.querySelector("#email-list");
const contentEl = document.querySelector("#message-content");
const rawDialog = document.querySelector("#raw-dialog");
const toastEl = document.querySelector("#toast");
let toastTimer;
let listObserver;

function icon(name, className = "icon") {
  return `<i data-lucide="${name}" class="${className}" aria-hidden="true"></i>`;
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[character];
  });
}

function currentMessage() {
  return messages.find((message) => message.id === state.selectedId);
}

function detectCodes(message) {
  const contextPattern =
    /\b(?:otp|one[ -]?time(?:\s+(?:password|passcode|code))?|(?:verification|security|authentication|login|sign[ -]?in)\s+code|(?:your|the)\s+code|code|kode(?:\s+(?:verifikasi|keamanan|otp|masuk))?|passcode|pin|verify|verification|verifikasi|keamanan|security)\b/gi;
  const codes = new Map();
  const text = `${message.subject}\n${message.body}`;

  for (const part of text.split(/[\n.!?;]+/)) {
    for (const context of part.matchAll(contextPattern)) {
      const afterContext = part
        .slice(context.index + context[0].length)
        .replace(/^\s*(?:(?:is|are|adalah|anda|your|the|ini|yaitu|ialah|berikut|sent\s+to\s+you|below|di\s+bawah(?:\s+ini)?)\b\s*|[:=-]\s*)+/i, "");
      const afterCandidate = afterContext.match(
        /^(?:\d{3,4}(?:[\s-]\d{3,4}){1,2}|[A-Z0-9]{4,10}(?:-[A-Z0-9]{2,6})?)(?![A-Z0-9])/i,
      )?.[0];
      const beforeContext = part.slice(Math.max(0, context.index - 48), context.index);
      const beforeMatch = beforeContext.match(
        /(?:^|\s)([A-Z0-9]{4,10}(?:-[A-Z0-9]{2,6})?|\d{3,4}(?:[\s-]\d{3,4}){1,2})(?:\s+(?:to|is|your|the|adalah|ini|untuk))?[\s,.:=-]*$/i,
      );
      const beforeHasCue = /\b(?:code|kode|otp|pin|passcode|use|enter|masukkan|gunakan|verify|verifikasi|your|is|adalah)\b/i.test(beforeContext);
      const candidates = [afterCandidate, beforeHasCue ? beforeMatch?.[1] : undefined];
      const code = candidates
        .filter(Boolean)
        .map((candidate) =>
          /^\d[\d\s-]*$/.test(candidate) ? candidate.replace(/[^\d]/g, "") : candidate.replace(/\s+/g, ""),
        )
        .find((candidate) => /^\d{4,8}$/.test(candidate) || /^(?=.*\d)[a-z0-9-]{4,12}$/i.test(candidate));
      if (!code) continue;
      codes.set(code.toLowerCase(), code);
    }
  }

  return [...codes.values()];
}

function extractLinks(message) {
  const matches = `${message.subject}\n${message.body}`.match(/\b(?:https?:\/\/|www\.)[^\s<>"'`]+/gi) || [];
  const links = new Map();

  for (const match of matches) {
    const rawUrl = match.replace(/[.,!?;:)\]}]+$/g, "");
    try {
      const url = new URL(rawUrl.startsWith("www.") ? `https://${rawUrl}` : rawUrl);
      if (!["http:", "https:"].includes(url.protocol)) continue;
      links.set(url.href, {
        href: url.href,
        host: url.host,
        path: `${url.pathname}${url.search}${url.hash}`,
      });
    } catch {
      continue;
    }
  }

  return [...links.values()];
}

function deriveLabels(message, codes, links) {
  const text = `${message.subject} ${message.body}`;
  const labels = [];
  if (codes.length) labels.push("OTP");
  if (/\b(?:keamanan|security|login|sign[ -]?in|akun|account)\b/i.test(text)) labels.push("Keamanan");
  if (/\b(?:verifikasi|verification|authenticate|autentikasi)\b/i.test(text)) labels.push("Verifikasi");
  if (links.length) labels.push("Tautan");
  return labels;
}

const messageInsights = new Map(
  messages.map((message) => {
    const codes = detectCodes(message);
    const links = extractLinks(message);
    return [message.id, { codes, links, labels: deriveLabels(message, codes, links) }];
  }),
);

function getMessageInsights(message) {
  return messageInsights.get(message.id) || { codes: [], links: [], labels: [] };
}

function messageLabels(message) {
  return getMessageInsights(message).labels;
}

function visibleMessages() {
  const query = state.query.toLowerCase();
  return messages
    .filter((message) => {
      const unreadMatches = state.filter !== "unread" || message.unread;
      const searchable = [
        message.senderName,
        message.from,
        message.recipientName,
        message.to,
        message.subject,
        message.snippet,
      ]
        .join(" ")
        .toLowerCase();
      return unreadMatches && searchable.includes(query);
    })
    .sort((left, right) => Date.parse(right.receivedAt) - Date.parse(left.receivedAt));
}

function observeListEnd(hasMore) {
  if (listObserver) listObserver.disconnect();
  if (!hasMore) return;

  const sentinel = document.querySelector("#list-sentinel");
  if (!sentinel || typeof IntersectionObserver === "undefined") return;

  listObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        state.listLimit += LIST_BATCH_SIZE;
        renderList();
      }
    },
    { root: listEl, rootMargin: "0px 0px 180px 0px" },
  );
  listObserver.observe(sentinel);
}

function renderListCard(message) {
  const expanded = state.expandedIds.has(message.id);
  const recipient = message.recipientName
    ? `${message.recipientName} <${message.to}>`
    : message.to;
  const sender = message.senderName ? `${message.senderName} · ${message.from}` : message.from;
  const labels = messageLabels(message)
    .map((label) => `<span class="email-label">${escapeHtml(label)}</span>`)
    .join("");
  const detailsId = `email-details-${message.id}`;

  return `
    <article class="email-card${message.unread ? " unread" : ""}${message.id === state.selectedId ? " selected" : ""}">
      <button class="email-open" type="button" data-id="${escapeHtml(message.id)}" aria-current="${message.id === state.selectedId ? "true" : "false"}" aria-label="Buka ${escapeHtml(message.subject)}, diterima ${escapeHtml(message.time)}, kepada ${escapeHtml(recipient)}">
        <span class="email-row">
          <span class="email-subject">${escapeHtml(message.subject)}</span>
          <time class="email-time" datetime="${escapeHtml(message.receivedAt)}">${escapeHtml(message.time)}</time>
        </span>
        <span class="email-recipient">
          <span class="recipient-prefix">Kepada</span>
          <span class="email-recipient-value" title="${escapeHtml(recipient)}">${escapeHtml(recipient)}</span>
        </span>
      </button>
      <button class="email-details-toggle" type="button" data-id="${escapeHtml(message.id)}" aria-expanded="${expanded}" aria-controls="${escapeHtml(detailsId)}" aria-label="${expanded ? "Sembunyikan" : "Tampilkan"} detail email: ${escapeHtml(message.subject)}" title="${expanded ? "Sembunyikan detail" : "Tampilkan detail"}">
        ${icon("chevron-down")}
      </button>
      <div class="email-extra"${expanded ? "" : " hidden"} id="${escapeHtml(detailsId)}">
        <span class="email-sender"><span class="detail-label">Dari</span> ${escapeHtml(sender)}</span>
        <span class="email-snippet">${escapeHtml(message.snippet)}</span>
        ${labels ? `<span class="email-labels">${labels}</span>` : ""}
      </div>
    </article>`;
}

function renderList() {
  const visible = visibleMessages();
  const scrollTop = listEl.scrollTop;
  if (typeof IntersectionObserver === "undefined") state.listLimit = visible.length;
  if (state.selectedId && !visible.some((message) => message.id === state.selectedId)) {
    state.selectedId = null;
    renderMessage();
  }

  document.querySelector("#message-count").textContent = String(visible.length);
  document.querySelector("#list-footer").textContent =
    visible.length === 0 ? "" : `${visible.length} pesan`;

  if (visible.length === 0) {
    listEl.innerHTML = `
      <div class="empty-list">
        <span class="empty-icon">${icon("search-x")}</span>
        <strong>Tidak ada pesan ditemukan</strong>
        <p>Ubah kata kunci atau filter untuk melihat pesan lain.</p>
      </div>`;
    document.querySelector("#list-footer").textContent = "";
    observeListEnd(false);
    refreshIcons();
    return;
  }

  const rendered = visible.slice(0, state.listLimit);
  const hasMore = rendered.length < visible.length;
  listEl.innerHTML = rendered.map(renderListCard).join("") +
    (hasMore ? '<div class="list-sentinel" id="list-sentinel" aria-hidden="true"></div>' : "");

  listEl.scrollTop = scrollTop;
  document.querySelector("#list-footer").textContent = hasMore ? "Gulir untuk memuat pesan lebih lama" : `${visible.length} pesan`;

  listEl.querySelectorAll(".email-open").forEach((button) => {
    button.addEventListener("click", () => selectMessage(button.dataset.id));
  });
  listEl.querySelectorAll(".email-details-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const { id } = button.dataset;
      if (state.expandedIds.has(id)) state.expandedIds.delete(id);
      else state.expandedIds.add(id);
      renderList();
      [...listEl.querySelectorAll(".email-details-toggle")]
        .find((toggle) => toggle.dataset.id === id)
        ?.focus();
    });
  });
  observeListEnd(hasMore);
}

function renderAuth(checks) {
  return ["spf", "dkim", "dmarc"]
    .map((key) => {
      const status = checks[key] || "fail";
      const statusIcon = status === "pass" ? "check" : status === "warn" ? "triangle-alert" : "x";
      return `<span class="auth-chip ${status}">${key.toUpperCase()} ${icon(statusIcon)} ${statusNames[status]}</span>`;
    })
    .join("");
}

function renderTechnicalRows(message) {
  const rows = [
    ["Message-ID", message.messageId],
    ["Envelope From", message.envelopeFrom],
    ["Envelope To", message.envelopeTo],
    ["Diterima", message.received],
    ["Ukuran", message.size],
  ];
  return rows
    .map(
      ([label, value]) => `
        <div class="technical-row">
          <dt>${label}</dt>
          <dd>${escapeHtml(value || "—")}</dd>
        </div>`,
    )
    .join("");
}

function renderDetectedCodes(codes) {
  if (!codes.length) return "";
  return `
    <section class="insight-section" aria-label="Kode verifikasi terdeteksi">
      <div class="insight-heading">
        <h3>${icon("key-round")} Kode terdeteksi</h3>
        <span>Otomatis</span>
      </div>
      <div class="code-list">
        ${codes
          .map(
            (code) => `
              <button class="code-copy" type="button" data-copy="${escapeHtml(code)}" aria-label="Salin kode ${escapeHtml(code)}">
                <code>${escapeHtml(code)}</code>${icon("copy")}
              </button>`,
          )
          .join("")}
      </div>
    </section>`;
}

function renderDetectedLinks(links) {
  if (!links.length) {
    return `
      <div class="tab-empty">
        <span class="empty-icon">${icon("link-2")}</span>
        <strong>Tidak ada tautan</strong>
        <p>Email ini tidak berisi tautan HTTP atau HTTPS.</p>
      </div>`;
  }
  return `
    <div class="link-list" aria-label="${links.length} tautan di email">
      ${links
        .map(
          (link) => `
            <a class="mail-link" href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">
              <span class="link-host">${escapeHtml(link.host)}</span>
              <span class="link-path">${escapeHtml(link.path)}</span>
              ${icon("external-link")}
            </a>`,
        )
        .join("")}
    </div>`;
}

function renderMessage() {
  const message = currentMessage();
  if (!message) {
    contentEl.innerHTML = `
      <div class="empty-message">
        <span class="empty-icon">${icon("mail-open")}</span>
        <strong>Pilih pesan</strong>
        <p>Pilih email di daftar untuk membaca isi dan detail verifikasinya.</p>
      </div>`;
    document.querySelector("#open-raw").disabled = true;
    refreshIcons();
    return;
  }

  document.querySelector("#open-raw").disabled = false;
  const insights = getMessageInsights(message);
  contentEl.innerHTML = `
    <header class="message-header">
      <div class="subject-line">
        <h2 class="message-subject">${escapeHtml(message.subject)}</h2>
        <time class="message-date">${escapeHtml(message.date)}</time>
      </div>
      <div class="message-labels">
        ${messageLabels(message).map((label) => `<span class="email-label">${escapeHtml(label)}</span>`).join("")}
      </div>
      <div class="sender-block">
        <span class="sender-avatar" aria-hidden="true">${escapeHtml(message.initials)}</span>
        <div class="sender-lines">
          <div class="sender-line">
            ${message.senderName ? `<span class="sender-name">${escapeHtml(message.senderName)}</span>` : ""}
            <span class="email-address">${escapeHtml(message.from)}</span>
            <button class="copy-address" type="button" data-copy="${escapeHtml(message.from)}" aria-label="Salin alamat pengirim">${icon("copy")}</button>
          </div>
          <div class="recipient-line">
            <span>Kepada</span>
            ${message.recipientName ? `<span class="recipient-name">${escapeHtml(message.recipientName)}</span>` : ""}
            <span class="email-address">${escapeHtml(message.to)}</span>
            <button class="copy-address" type="button" data-copy="${escapeHtml(message.to)}" aria-label="Salin alamat penerima">${icon("copy")}</button>
          </div>
        </div>
      </div>
    </header>
    <section class="auth-summary" aria-label="Hasil verifikasi email">
      <span class="auth-title">${icon("shield-check")} Verifikasi</span>
      ${renderAuth(message.checks)}
    </section>
    <nav class="detail-tabs" role="tablist" aria-label="Detail email">
      <button class="detail-tab${state.tab === "isi" ? " active" : ""}" id="tab-isi" role="tab" type="button" data-tab="isi" aria-controls="message-tabpanel" aria-selected="${state.tab === "isi"}" tabindex="${state.tab === "isi" ? "0" : "-1"}">Isi</button>
      <button class="detail-tab${state.tab === "tautan" ? " active" : ""}" id="tab-tautan" role="tab" type="button" data-tab="tautan" aria-controls="message-tabpanel" aria-selected="${state.tab === "tautan"}" tabindex="${state.tab === "tautan" ? "0" : "-1"}">Tautan (${insights.links.length})</button>
      <button class="detail-tab${state.tab === "teknis" ? " active" : ""}" id="tab-teknis" role="tab" type="button" data-tab="teknis" aria-controls="message-tabpanel" aria-selected="${state.tab === "teknis"}" tabindex="${state.tab === "teknis" ? "0" : "-1"}">Teknis</button>
    </nav>
    ${
      state.tab === "teknis"
        ? `<dl class="technical-panel" id="message-tabpanel" role="tabpanel" tabindex="0" aria-labelledby="tab-teknis">${renderTechnicalRows(message)}</dl>`
        : state.tab === "tautan"
          ? `<div class="links-panel" id="message-tabpanel" role="tabpanel" tabindex="0" aria-labelledby="tab-tautan">${renderDetectedLinks(insights.links)}</div>`
          : `<div class="body-panel" id="message-tabpanel" role="tabpanel" tabindex="0" aria-labelledby="tab-isi">${renderDetectedCodes(insights.codes)}<div class="message-body">${escapeHtml(message.body).replace(/\n/g, "<br>")}</div></div>`
    }`;

  const tabs = [...contentEl.querySelectorAll("[data-tab]")];
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.tab = tab.dataset.tab;
      renderMessage();
      contentEl.querySelector(`#tab-${state.tab}`).focus();
    });
  });
  contentEl.querySelector(".detail-tabs").addEventListener("keydown", (event) => {
    const activeIndex = tabs.indexOf(document.activeElement);
    const targetIndex =
      event.key === "ArrowRight"
        ? (activeIndex + 1) % tabs.length
        : event.key === "ArrowLeft"
          ? (activeIndex - 1 + tabs.length) % tabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? tabs.length - 1
              : -1;
    if (targetIndex < 0) return;
    event.preventDefault();
    state.tab = tabs[targetIndex].dataset.tab;
    renderMessage();
    contentEl.querySelector(`#tab-${state.tab}`).focus();
  });
  contentEl.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", () => copyText(button.dataset.copy, "Disalin ke clipboard"));
  });
  refreshIcons();
}

function resetList() {
  state.listLimit = LIST_BATCH_SIZE;
  listEl.scrollTop = 0;
  renderList();
}

function selectMessage(id) {
  state.selectedId = id;
  state.tab = "isi";
  const message = currentMessage();
  if (message) message.unread = false;
  renderList();
  renderMessage();
  document.querySelector(".mail-list-panel").classList.add("mobile-hidden");
  document.querySelector("#message-panel").classList.add("mobile-active");
}

function createRawSource(message) {
  return [
    `From: ${message.senderName ? `${message.senderName} ` : ""}<${message.from}>`,
    `To: ${message.recipientName ? `${message.recipientName} ` : ""}<${message.to}>`,
    `Subject: ${message.subject}`,
    `Message-ID: ${message.messageId}`,
    `Return-Path: <${message.envelopeFrom}>`,
    `Received: ${message.received}`,
    `Authentication-Results: mx.example;`,
    `  spf=${message.checks.spf} smtp.mailfrom=${message.envelopeFrom};`,
    `  dkim=${message.checks.dkim}; dmarc=${message.checks.dmarc}`,
    `MIME-Version: 1.0`,
    `Content-Type: text/plain; charset=UTF-8`,
    "",
    message.body,
  ].join("\n");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("visible"), 2000);
}

async function copyText(value, successMessage) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(successMessage);
  } catch {
    showToast("Clipboard tidak tersedia di browser ini");
  }
}

document.querySelector("#search-input").addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  resetList();
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    resetList();
  });
});

document.querySelector("#open-raw").addEventListener("click", () => {
  const message = currentMessage();
  if (!message) return;
  document.querySelector("#raw-source").textContent = createRawSource(message);
  rawDialog.showModal();
});
document.querySelector("#close-raw").addEventListener("click", () => rawDialog.close());
rawDialog.addEventListener("click", (event) => {
  if (event.target === rawDialog) rawDialog.close();
});
document.querySelector("#copy-raw").addEventListener("click", async () => {
  await copyText(document.querySelector("#raw-source").textContent, "Sumber email disalin");
});
document.querySelector("#back-to-list").addEventListener("click", () => {
  document.querySelector("#message-panel").classList.remove("mobile-active");
  document.querySelector(".mail-list-panel").classList.remove("mobile-hidden");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector("#search-input").focus();
  }
});

messages[0].unread = false;
renderList();
renderMessage();
refreshIcons();
