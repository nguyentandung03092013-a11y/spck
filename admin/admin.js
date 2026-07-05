/* =========================================================
   STUDYOS - ADMINISTRATIVE CORE CONTROL SCRIPT
   ========================================================= */

// --- KHỞI TẠO STATE & KIỂM TRA QUYỀN TRUY CẬP ---
firebase.auth().onAuthStateChanged(async (user) => {
  console.log("[Auth] Kiểm tra trạng thái đăng nhập...", user ? "Đã kết nối" : "Trống");

  if (!user) {
    window.location.href = "../index/index.html";
    return;
  }

  try {
    const doc = await firebase.firestore()
      .collection("users")
      .doc(user.uid)
      .get();

    if (!doc.exists || doc.data().role !== "admin") {
      alert("Tài khoản của bạn không có quyền quản trị viên hệ thống!");
      window.location.href = "../index/index.html";
      return;
    }

    // Kích hoạt tất cả các module hệ thống
    initDashboardOverview();
    loadUsers();
    initFlashcardSets();
    initGameSets();
    listenLiveActivityLogs();

  } catch (error) {
    console.error("[Auth Error] Phân quyền hệ thống thất bại:", error);
  }
});

// Chuyển đổi tab chính trên Sidebar Layout
function gotoPage(name, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('on'));
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('on'));
  
  const targetPage = document.getElementById('page-' + name);
  if (targetPage) targetPage.classList.add('on');
  if (el) el.classList.add('on');
}

// Xử lý Modal Đăng xuất
const logoutModal = document.getElementById("logoutModal");

document.getElementById("exitLink").addEventListener("click", (e) => {
  e.preventDefault();
  if (logoutModal) logoutModal.classList.add("active");
});

function closeLogoutModal() {
  if (logoutModal) logoutModal.classList.remove("active");
}

function logout() {
  firebase.auth().signOut().then(() => {
    window.location.href = "../index/index.html";
  }).catch(err => {
    console.error("Lỗi khi đăng xuất tài khoản:", err);
  });
}

// Submenu Games trên sidebar: hover là xổ ra, bấm vào "Games" thì ghim mở
const gamesGroup = document.getElementById("gamesGroup");
const gamesNavLink = document.getElementById("gamesNavLink");

if (gamesGroup && gamesNavLink) {
  gamesNavLink.addEventListener("click", () => {
    gamesGroup.classList.toggle("pinned");
  });

  document.addEventListener("click", (e) => {
    if (gamesGroup.classList.contains("pinned") && !gamesGroup.contains(e.target)) {
      gamesGroup.classList.remove("pinned");
    }
  });
}

// Bấm 1 loại game trong submenu -> vào thẳng trang Games + mở đúng subtab đó
function gotoGameSubtab(type) {
  gotoPage("games", gamesNavLink);
  switchGameTab(type, document.querySelector(`.game-subtab[data-gtype="${type}"]`));
  if (gamesGroup) gamesGroup.classList.remove("pinned");
}


/* =========================================================
   MODULE THÔNG KÊ & TỔNG QUAN (DASHBOARD METRICS)
   ========================================================= */

async function initDashboardOverview() {
  const db = firebase.firestore();
  try {
    // Truy vấn song song tối ưu hóa thời gian phản hồi của DB
    const [fcSnap, blastSnap, blockSnap, matchSnap, cardSnap] = await Promise.all([
      db.collection("flashcards").get(),
      db.collection("gameBlast").get(),
      db.collection("gameBlock").get(),
      db.collection("gameMatch").get(),
      db.collection("gameCard").get()
    ]);

    const fcCount = fcSnap.size;
    const blastCount = blastSnap.size;
    const blockCount = blockSnap.size;
    const matchCount = matchSnap.size;
    const cardCount = cardSnap.size;
    const totalGames = blastCount + blockCount + matchCount + cardCount;

    // Cập nhật lên các Widget hiển thị ngoài màn hình chính
    const cardsMetric = document.getElementById("metricTotalFlashcards");
    const gamesMetric = document.getElementById("metricTotalGames");
    
    if (cardsMetric) cardsMetric.textContent = fcCount;
    if (gamesMetric) gamesMetric.textContent = totalGames;

    // Vẽ hoặc hiển thị bảng tỷ lệ phân bố mini-game
    const distributionWrap = document.getElementById("gameDistributionList");
    if (distributionWrap) {
      distributionWrap.innerHTML = `
        <div class="dist-item"><span>Trắc nghiệm (Blast)</span><strong>${blastCount} bộ</strong></div>
        <div class="dist-item"><span>Phân loại (Block)</span><strong>${blockCount} bộ</strong></div>
        <div class="dist-item"><span>Ghép cặp từ (Match)</span><strong>${matchCount} bộ</strong></div>
        <div class="dist-item"><span>Lật thẻ bài (Card)</span><strong>${cardCount} bộ</strong></div>
      `;
    }
  } catch (error) {
    console.error("[Dashboard] Không thể tải dữ liệu thống kê metrics:", error);
  }
}

// Tải danh sách Học viên & Phân trang cơ bản
async function loadUsers() {
  try {
    const snapshot = await firebase.firestore().collection("users").get();
    let totalUsers = 0;
    let html = "";

    snapshot.forEach((doc) => {
      const user = doc.data();
      if (user.role === "admin") return; // Lọc bỏ admin khỏi danh sách học viên

      totalUsers++;
      const username = user.username || "Chưa đặt";
      const email = user.email || "-";
      const birthday = user.birthday || "Chưa cấu hình";
      const role = user.role || "User";
      const firstLetter = email ? email[0].toUpperCase() : "?";

      html += `
        <div class="list-row" style="gap:0;">
          <div style="flex:1;display:flex;align-items:center;gap:10px;">
            <div class="avatar" style="width:32px;height:32px;font-size:12px;">${firstLetter}</div>
            <div>
              <div class="t-name">${email}</div>
              <div class="t-dim">UID: ${doc.id}</div>
            </div>
          </div>
          <div style="width:180px;flex-shrink:0;">${username}</div>
          <div style="width:120px;flex-shrink:0;font-family:var(--font-mono);">••••••••</div>
          <div style="width:120px;flex-shrink:0;">${birthday}</div>
          <div style="width:100px;flex-shrink:0;font-weight:600;">${role}</div>
        </div>
      `;
    });

    const totalUsersEl = document.getElementById("totalUsers");
    const paginationInfoEl = document.getElementById("paginationInfo");
    const usersListEl = document.getElementById("usersList");

    if (totalUsersEl) totalUsersEl.textContent = totalUsers;
    if (paginationInfoEl) paginationInfoEl.textContent = `${totalUsers} học viên`;
    if (usersListEl) usersListEl.innerHTML = html;

  } catch (error) {
    console.error("Không thể lấy danh sách học viên từ Firestore:", error);
  }
}

// Lắng nghe lịch sử / nhật ký hoạt động của học viên theo thời gian thực (Live Progress Logs)
function listenLiveActivityLogs() {
  const logContainer = document.getElementById("liveActivityLogs");
  if (!logContainer) return;

  firebase.firestore().collection("user_progress")
    .orderBy("timestamp", "desc")
    .limit(8)
    .onSnapshot((snapshot) => {
      if (snapshot.empty) {
        logContainer.innerHTML = `<div style="padding:15px; color:var(--text-gray); font-size:13px; text-align:center;">Chưa có hoạt động nào được ghi nhận</div>`;
        return;
      }

      logContainer.innerHTML = snapshot.docs.map(doc => {
        const data = doc.data();
        const time = data.timestamp ? new Date(data.timestamp.seconds * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "Vừa xong";
        return `
          <div class="log-item" style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #f1f1f1; font-size:13px;">
            <div>
              <span style="font-weight:600; color:var(--text-main);">${fcEsc(data.userEmail || "Học viên")}</span>
              <span style="color:var(--text-gray);">đã hoàn thành</span>
              <span style="font-weight:500; color:#4a90e2;">${fcEsc(data.setTitle || "bài học")}</span>
            </div>
            <div style="color:var(--text-gray); font-size:11px; font-family:var(--font-mono);">${time}</div>
          </div>
        `;
      }).join("");
    }, err => console.error("Lỗi đồng bộ Live Logs:", err));
}


/* =========================================================
   UTILS & UTILITIES FUNCTIONS
   ========================================================= */

let globalSeq = 0;
function generateUniqueId(prefix = "g") {
  globalSeq += 1;
  return `${prefix}${Date.now()}_${globalSeq}`;
}

function fcEsc(str) {
  return (str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Hệ thống Icon SVG đồng bộ phong cách tối giản (Clean & Sharp UI)
const ICONS = {
  image: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`,
  edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  drag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>`,
  folder: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  copy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
};

// Client-side Image Compression logic
function compressImage(file, maxDim = 480, quality = 0.7) {
  return new Promise((resolve, reject) => {
    if (!file.type || !file.type.startsWith("image/")) {
      return reject(new Error("File gửi lên không phải định dạng hình ảnh"));
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round(height * (maxDim / width));
            width = maxDim;
          } else {
            width = Math.round(width * (maxDim / height));
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => reject(new Error("Lỗi nạp cấu trúc thẻ ảnh raw"));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error("Trình đọc FileReader gặp lỗi"));
    reader.readAsDataURL(file);
  });
}


/* =========================================================
   FLASHCARD MODULE CONTROL
   ========================================================= */

const FC_DRAFT_KEY = "studyos_flashcard_draft_v1";
let fcCards = [];
let fcEditingId = null;
let fcAllSets = [];
let fcDraggedIndex = null;

function initFlashcardSets() {
  loadFcDraft();
  if (fcCards.length === 0) {
    addCard(); addCard();
  } else {
    renderFcCards();
  }

  document.getElementById("openBuilderBtn").addEventListener("click", () => openModal("flashcardBuilderModal", "setTitle"));
  document.getElementById("closeBuilderBtn").addEventListener("click", cancelFlashcardBuilder);
  document.getElementById("addCardBtn").addEventListener("click", addCard);
  document.getElementById("saveSetBtn").addEventListener("click", saveFlashcardSet);
  document.getElementById("cancelEditBtn").addEventListener("click", cancelFlashcardBuilder);
  document.getElementById("confirmDeleteSetBtn").addEventListener("click", confirmDeleteSet);

  document.getElementById("setTitle").addEventListener("input", saveFcDraft);
  document.getElementById("setDescription").addEventListener("input", saveFcDraft);
  document.getElementById("setsSearch").addEventListener("input", renderFlashcardSetsList);

  listenFlashcardSets();
}

function openModal(modalId, focusInputId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.add("active");
  const inp = document.getElementById(focusInputId);
  if (inp) inp.focus();
}

function closeModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.remove("active");
}

function cancelFlashcardBuilder() {
  resetFlashcardForm();
  closeModal("flashcardBuilderModal");
}

function addCard() {
  fcCards.push({ id: generateUniqueId("c"), term: "", definition: "", frontImage: null, backImage: null });
  renderFcCards();
  saveFcDraft();
  const inputs = document.querySelectorAll(".fc-term");
  if (inputs.length) inputs[inputs.length - 1].focus();
}

function deleteCard(id) {
  fcCards = fcCards.filter(c => c.id !== id);
  renderFcCards();
  saveFcDraft();
}

function renderFcCards() {
  const wrap = document.getElementById("fcCardsList");
  if (!wrap) return;

  if (fcCards.length === 0) {
    wrap.innerHTML = `<div class="fc-empty-cards">Chưa có thẻ dữ liệu nào — bấm thêm thẻ mới.</div>`;
    return;
  }

  wrap.innerHTML = fcCards.map((c, i) => `
    <div class="fc-card" draggable="true" data-id="${c.id}">
      <div class="fc-card-head">
        <span class="fc-card-num">${i + 1}</span>
        <span class="fc-drag-handle" title="Kéo thả đổi vị trí">${ICONS.drag}</span>
        <button class="fc-delete-card" type="button" title="Xóa thẻ" data-id="${c.id}">${ICONS.trash}</button>
      </div>
      <div class="fc-card-row">
        <div class="fc-card-input-group">
          <input type="text" class="fc-term" data-id="${c.id}" value="${fcEsc(c.term)}" placeholder="Nhập thuật ngữ / câu hỏi" />
          <span class="fc-input-caption">Mặt trước câu hỏi</span>
        </div>
        <div class="fc-card-input-group">
          <input type="text" class="fc-definition" data-id="${c.id}" value="${fcEsc(c.definition)}" placeholder="Nhập định nghĩa / đáp án" />
          <span class="fc-input-caption">Mặt sau định nghĩa</span>
        </div>
      </div>
      <div class="fc-image-row">
        ${renderImageTileHtml(c, "front", "Ảnh mặt trước")}
        ${renderImageTileHtml(c, "back", "Ảnh mặt sau")}
      </div>
    </div>
  `).join("");

  // Ép sự kiện tại chỗ chặn triệt để mất focus con trỏ chuột
  wrap.querySelectorAll(".fc-term").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const card = fcCards.find(c => c.id === e.target.dataset.id);
      if (card) card.term = e.target.value;
      saveFcDraft();
    });
  });

  wrap.querySelectorAll(".fc-definition").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const card = fcCards.find(c => c.id === e.target.dataset.id);
      if (card) card.definition = e.target.value;
      saveFcDraft();
    });
  });

  wrap.querySelectorAll(".fc-delete-card").forEach(btn => {
    btn.addEventListener("click", (e) => deleteCard(e.currentTarget.dataset.id));
  });

  wireImageUploadEvents(wrap, fcCards, () => { renderFcCards(); saveFcDraft(); });
  setupDragAndDrop(wrap, fcCards, () => { renderFcCards(); saveFcDraft(); });
}

function renderImageTileHtml(item, side, label) {
  const imageValue = side === "front" ? item.frontImage : item.backImage;
  if (imageValue) {
    return `
      <div class="fc-image-upload has-image" data-id="${item.id}" data-side="${side}">
        <img class="fc-image-thumb" src="${imageValue}" alt="${label}">
        <button class="fc-image-remove" type="button" data-id="${item.id}" data-side="${side}" title="Xóa ảnh">✕</button>
        <input type="file" accept="image/*" class="fc-image-input" data-id="${item.id}" data-side="${side}" hidden>
      </div>
    `;
  }
  return `
    <div class="fc-image-upload" data-id="${item.id}" data-side="${side}" title="Chọn ảnh minh họa">
      ${ICONS.image}
      <span>${label}</span>
      <input type="file" accept="image/*" class="fc-image-input" data-id="${item.id}" data-side="${side}" hidden>
    </div>
  `;
}

function wireImageUploadEvents(container, dataArr, onUpdate) {
  container.querySelectorAll(".fc-image-upload").forEach(tile => {
    tile.addEventListener("click", (e) => {
      if (e.target.closest(".fc-image-remove")) return;
      const input = tile.querySelector(".fc-image-input");
      if (input) input.click();
    });
  });

  container.querySelectorAll(".fc-image-input").forEach(input => {
    input.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const { id, side } = input.dataset;
      const targetObj = dataArr.find(c => c.id === id);
      if (!targetObj) return;

      const tile = input.closest(".fc-image-upload");
      if (tile) tile.classList.add("fc-image-loading");

      try {
        const dataUrl = await compressImage(file);
        if (side === "front") targetObj.frontImage = dataUrl;
        else targetObj.backImage = dataUrl;
        onUpdate();
      } catch (err) {
        console.error("Lỗi xử lý nén hình ảnh:", err);
        if (tile) tile.classList.remove("fc-image-loading");
      }
    });
  });

  container.querySelectorAll(".fc-image-remove").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const { id, side } = btn.dataset;
      const targetObj = dataArr.find(c => c.id === id);
      if (!targetObj) return;

      if (side === "front") targetObj.frontImage = null;
      else targetObj.backImage = null;
      onUpdate();
    });
  });
}

function setupDragAndDrop(container, dataArr, onUpdate) {
  container.querySelectorAll(".fc-card").forEach((el, idx) => {
    el.addEventListener("dragstart", () => {
      fcDraggedIndex = idx;
      el.classList.add("dragging");
    });
    el.addEventListener("dragend", () => {
      el.classList.remove("dragging");
      container.querySelectorAll(".fc-card").forEach(c => c.classList.remove("drag-over"));
    });
    el.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.classList.add("drag-over");
    });
    el.addEventListener("dragleave", () => {
      el.classList.remove("drag-over");
    });
    el.addEventListener("drop", (e) => {
      e.preventDefault();
      el.classList.remove("drag-over");
      if (fcDraggedIndex === null || fcDraggedIndex === idx) return;

      const moved = dataArr.splice(fcDraggedIndex, 1)[0];
      dataArr.splice(idx, 0, moved);
      fcDraggedIndex = null;
      onUpdate();
    });
  });
}

function validateFlashcardSet() {
  if (fcCards.length === 0) return "Bộ dữ liệu yêu cầu ít nhất 1 thẻ bài";
  const hasEmpty = fcCards.some(c => !c.term.trim() || !c.definition.trim());
  if (hasEmpty) return "Vui lòng nhập đầy đủ thông tin chữ cho các thẻ bài";
  return null;
}

async function saveFlashcardSet() {
  const errEl = document.getElementById("fcError");
  const err = validateFlashcardSet();
  if (err) { if (errEl) errEl.textContent = err; return; }
  if (errEl) errEl.textContent = "";

  const title = document.getElementById("setTitle").value.trim() || "Chưa đặt tên bộ thẻ";
  const description = document.getElementById("setDescription").value.trim();
  const cardsData = fcCards.map(c => ({
    front: c.term.trim(),
    back: c.definition.trim(),
    frontImage: c.frontImage || null,
    backImage: c.backImage || null
  }));
  const user = firebase.auth().currentUser;

  const payload = {
    title, description,
    totalCards: cardsData.length,
    cards: cardsData,
    createdBy: user ? user.uid : null,
  };

  const btn = document.getElementById("saveSetBtn");
  const originalLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Đang xử lý...";

  try {
    if (fcEditingId) {
      await firebase.firestore().collection("flashcards").doc(fcEditingId).update(payload);
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await firebase.firestore().collection("flashcards").add(payload);
    }
    resetFlashcardForm();
    closeModal("flashcardBuilderModal");
    initDashboardOverview(); // Làm mới trang tổng quan
  } catch (e) {
    if (errEl) errEl.textContent = "Lỗi đồng bộ Firebase: " + e.message;
    btn.disabled = false;
    btn.textContent = originalLabel;
  }
}

function resetFlashcardForm() {
  fcEditingId = null;
  document.getElementById("setTitle").value = "";
  document.getElementById("setDescription").value = "";
  if (document.getElementById("fcError")) document.getElementById("fcError").textContent = "";
  document.getElementById("fcModalHeading").textContent = "Tạo bộ Flashcard mới";

  const btn = document.getElementById("saveSetBtn");
  btn.disabled = false;
  btn.textContent = "Lưu bộ thẻ";

  fcCards = [];
  addCard(); addCard();
  localStorage.removeItem(FC_DRAFT_KEY);
}

function editFlashcardSet(id) {
  const set = fcAllSets.find(s => s.id === id);
  if (!set) return;

  fcEditingId = id;
  document.getElementById("setTitle").value = set.title || "";
  document.getElementById("setDescription").value = set.description || "";
  if (document.getElementById("fcError")) document.getElementById("fcError").textContent = "";
  document.getElementById("fcModalHeading").textContent = "Chỉnh sửa cấu trúc bộ Flashcard";
  document.getElementById("saveSetBtn").textContent = "Cập nhật bộ thẻ";

  fcCards = (set.cards || []).map(c => ({
    id: generateUniqueId("c"),
    term: c.front || "",
    definition: c.back || "",
    frontImage: c.frontImage || null,
    backImage: c.backImage || null
  }));
  renderFcCards();
  openModal("flashcardBuilderModal", "setTitle");
}

// TÍNH NĂNG MỚI: Nhân bản nhanh (Clone Set) dữ liệu chống nhập lại
async function cloneCollectionSet(id, collectionName) {
  if (!confirm("Bạn có chắc chắn muốn nhân bản bộ dữ liệu này không?")) return;
  try {
    const db = firebase.firestore();
    const sourceDoc = await db.collection(collectionName).doc(id).get();
    if (!sourceDoc.exists) return;

    const data = sourceDoc.data();
    data.title = `${data.title} (Bản sao)`;
    data.createdAt = firebase.firestore.FieldValue.serverTimestamp();
    
    await db.collection(collectionName).add(data);
    initDashboardOverview();
  } catch (err) {
    console.error("Lỗi nhân bản dữ liệu bộ thẻ/game:", err);
    alert("Không thể thực hiện nhân bản bộ dữ liệu này!");
  }
}

function listenFlashcardSets() {
  firebase.firestore().collection("flashcards")
    .orderBy("createdAt", "desc")
    .onSnapshot((snapshot) => {
      fcAllSets = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      renderFlashcardSetsList();
    }, (err) => {
      console.error("Lỗi đồng bộ Realtime Flashcards:", err);
    });
}

function renderFlashcardSetsList() {
  const query = (document.getElementById("setsSearch").value || "").toLowerCase().trim();
  const filtered = fcAllSets.filter(s => (s.title || "").toLowerCase().includes(query));

  document.getElementById("setsCount").textContent = `${fcAllSets.length} bộ`;
  const listEl = document.getElementById("flashcardSetsList");
  if (!listEl) return;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="list-row" style="cursor:default;justify-content:center;color:var(--text-gray);">Chưa có bộ thẻ nào tương ứng</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(s => `
    <div class="list-row" style="gap:0;cursor:default;">
      <div style="flex:1;display:flex;align-items:center;gap:10px;min-width:0;">
        <div class="fc-set-icon" style="color: var(--text-gray);">${ICONS.folder}</div>
        <div style="overflow:hidden;"><div class="t-name">${fcEsc(s.title)}</div></div>
      </div>
      <span style="width:80px;flex-shrink:0;" class="t-mono">${s.totalCards ?? (s.cards ? s.cards.length : 0)} thẻ</span>
      <div style="width:180px;flex-shrink:0;display:flex;gap:6px;justify-content:flex-end;">
        <button class="fc-clone-btn" type="button" data-id="${s.id}" title="Nhân bản bộ thẻ">${ICONS.copy}</button>
        <button class="fc-edit-btn" type="button" data-id="${s.id}">${ICONS.edit} Sửa</button>
        <button class="fc-delete-btn" type="button" data-id="${s.id}" data-name="${fcEsc(s.title)}">${ICONS.trash}</button>
      </div>
    </div>
  `).join("");

  listEl.querySelectorAll(".fc-clone-btn").forEach(btn => btn.addEventListener("click", (e) => cloneCollectionSet(e.currentTarget.dataset.id, "flashcards")));
  listEl.querySelectorAll(".fc-edit-btn").forEach(btn => btn.addEventListener("click", (e) => editFlashcardSet(e.currentTarget.dataset.id)));
  listEl.querySelectorAll(".fc-delete-btn").forEach(btn => btn.addEventListener("click", (e) => openDeleteSetModal(e.currentTarget.dataset.id, e.currentTarget.dataset.name, "flashcards")));
}

function saveFcDraft() {
  if (fcEditingId) return;
  const draft = {
    title: document.getElementById("setTitle").value,
    description: document.getElementById("setDescription").value,
    cards: fcCards,
  };
  try {
    localStorage.setItem(FC_DRAFT_KEY, JSON.stringify(draft));
  } catch (e) {
    console.warn("Bộ nhớ trình duyệt đầy, bỏ qua bản nháp:", e);
  }
}

function loadFcDraft() {
  try {
    const raw = localStorage.getItem(FC_DRAFT_KEY);
    if (!raw) return;
    const draft = JSON.parse(raw);
    document.getElementById("setTitle").value = draft.title || "";
    document.getElementById("setDescription").value = draft.description || "";
    fcCards = Array.isArray(draft.cards) ? draft.cards.map(c => ({
      id: c.id || generateUniqueId("c"),
      term: c.term || "",
      definition: c.definition || "",
      frontImage: c.frontImage || null,
      backImage: c.backImage || null
    })) : [];
  } catch (e) {
    fcCards = [];
  }
}


/* =========================================================
   MODAL DÙNG CHUNG: XÁC NHẬN XÓA DỮ LIỆU
   ========================================================= */

let fcDeleteTargetId = null;
let deleteTargetCollection = "flashcards";

function openDeleteSetModal(id, name, collection) {
  fcDeleteTargetId = id;
  deleteTargetCollection = collection || "flashcards";
  document.getElementById("deleteSetName").textContent = name;
  openModal("deleteSetModal");
}

function closeDeleteSetModal() {
  fcDeleteTargetId = null;
  closeModal("deleteSetModal");
}

async function confirmDeleteSet() {
  if (!fcDeleteTargetId) return;
  const id = fcDeleteTargetId;
  const collection = deleteTargetCollection;
  try {
    await firebase.firestore().collection(collection).doc(id).delete();
  } catch (e) {
    console.error("Lỗi khi xóa tài liệu thực tế trên DB:", e);
  }

  if (collection === "flashcards" && fcEditingId === id) resetFlashcardForm();
  if (collection === "gameBlast" && blastEditingId === id) resetBlastForm();
  if (collection === "gameBlock" && blockEditingId === id) resetBlockForm();
  if (collection === "gameMatch" && matchEditingId === id) resetMatchForm();
  if (collection === "gameCard" && cardGameEditingId === id) resetCardGameForm();

  closeDeleteSetModal();
  initDashboardOverview(); // Tính toán lại số liệu ngoài màn hình chính
}


/* =========================================================
   CORE MODULES GAME ROUTING & CONTROL
   ========================================================= */

function initGameSets() {
  // --- CHẮN LỖI PHẦN TỬ CHO BLAST SETUP ---
  const openBlastBtn = document.getElementById("openBlastBuilderBtn");
  const closeBlastBtn = document.getElementById("closeBlastBuilderBtn");
  const cancelBlastBtn = document.getElementById("cancelBlastEditBtn");
  const addBlastQBtn = document.getElementById("addBlastQuestionBtn");
  const saveBlastBtn = document.getElementById("saveBlastSetBtn");
  const searchBlastInp = document.getElementById("blastSetsSearch");

  if (openBlastBtn) openBlastBtn.addEventListener("click", () => openModal("blastBuilderModal", "blastSetTitle"));
  if (closeBlastBtn) closeBlastBtn.addEventListener("click", cancelBlastBuilder);
  if (cancelBlastBtn) cancelBlastBtn.addEventListener("click", cancelBlastBuilder);
  if (addBlastQBtn) addBlastQBtn.addEventListener("click", addBlastQuestion);
  if (saveBlastBtn) saveBlastBtn.addEventListener("click", saveBlastSet);
  if (searchBlastInp) searchBlastInp.addEventListener("input", renderBlastSetsList);

  // --- CHẮN LỖI PHẦN TỬ CHO BLOCK SETUP ---
  const openBlockBtn = document.getElementById("openBlockBuilderBtn");
  const closeBlockBtn = document.getElementById("closeBlockBuilderBtn");
  const cancelBlockBtn = document.getElementById("cancelBlockEditBtn");
  const addBinBtn = document.getElementById("addBlockBinBtn");
  const addItemBtn = document.getElementById("addBlockItemBtn");
  const saveBlockBtn = document.getElementById("saveBlockSetBtn");
  const searchBlockInp = document.getElementById("blockSetsSearch");

  if (openBlockBtn) openBlockBtn.addEventListener("click", () => openModal("blockBuilderModal", "blockSetTitle"));
  if (closeBlockBtn) closeBlockBtn.addEventListener("click", cancelBlockBuilder);
  if (cancelBlockBtn) cancelBlockBtn.addEventListener("click", cancelBlockBuilder);
  if (addBinBtn) addBinBtn.addEventListener("click", () => addBlockBin());
  if (addItemBtn) addItemBtn.addEventListener("click", addBlockItem);
  if (saveBlockBtn) saveBlockBtn.addEventListener("click", saveBlockSet);
  if (searchBlockInp) searchBlockInp.addEventListener("input", renderBlockSetsList);

  // --- CHẮN LỖI PHẦN TỬ CHO MATCH SETUP ---
  const openMatchBtn = document.getElementById("openMatchBuilderBtn");
  const closeMatchBtn = document.getElementById("closeMatchBuilderBtn");
  const cancelMatchBtn = document.getElementById("cancelMatchEditBtn");
  const addPairBtn = document.getElementById("addMatchPairBtn");
  const saveMatchBtn = document.getElementById("saveMatchSetBtn");
  const searchMatchInp = document.getElementById("matchSetsSearch");

  if (openMatchBtn) openMatchBtn.addEventListener("click", () => openModal("matchBuilderModal", "matchSetTitle"));
  if (closeMatchBtn) closeMatchBtn.addEventListener("click", cancelMatchBuilder);
  if (cancelMatchBtn) cancelMatchBtn.addEventListener("click", cancelMatchBuilder);
  if (addPairBtn) addPairBtn.addEventListener("click", addMatchPair);
  if (saveMatchBtn) saveMatchBtn.addEventListener("click", saveMatchSet);
  if (searchMatchInp) searchMatchInp.addEventListener("input", renderMatchSetsList);

  // --- CHẮN LỖI PHẦN TỬ CHO CARD GAME SETUP ---
  const openCardGameBtn = document.getElementById("openCardGameBuilderBtn");
  const closeCardGameBtn = document.getElementById("closeCardGameBuilderBtn");
  const cancelCardGameBtn = document.getElementById("cancelCardGameEditBtn");
  const addCardPairBtn = document.getElementById("addCardGamePairBtn");
  const saveCardGameBtn = document.getElementById("saveCardGameSetBtn");
  const searchCardInp = document.getElementById("cardGameSetsSearch");

  if (openCardGameBtn) openCardGameBtn.addEventListener("click", () => openModal("cardGameBuilderModal", "cardGameSetTitle"));
  if (closeCardGameBtn) closeCardGameBtn.addEventListener("click", cancelCardGameBuilder);
  if (cancelCardGameBtn) cancelCardGameBtn.addEventListener("click", cancelCardGameBuilder);
  if (addCardPairBtn) addCardPairBtn.addEventListener("click", addCardGamePair);
  if (saveCardGameBtn) saveCardGameBtn.addEventListener("click", saveCardGameSet);
  if (searchCardInp) searchCardInp.addEventListener("input", renderCardGameSetsList);

  // Khởi tạo trạng thái form trống ban đầu
  resetBlastForm();
  resetBlockForm();
  resetMatchForm();
  resetCardGameForm();

  // Kích hoạt lắng nghe dữ liệu thời gian thực từ Firestore
  listenBlastSets();
  listenBlockSets();
  listenMatchSets();
  listenCardGameSets();
}

function switchGameTab(type, el) {
  document.querySelectorAll(".game-subtab").forEach(t => t.classList.remove("on"));
  document.querySelectorAll(".game-subpage").forEach(p => p.classList.remove("on"));
  document.querySelectorAll(".sidebar-sublink").forEach(s => s.classList.remove("on"));
  if (el) el.classList.add("on");
  
  const targetSubpage = document.querySelector(`.game-subpage[data-gtype="${type}"]`);
  if (targetSubpage) targetSubpage.classList.add("on");

  const sidebarSub = document.querySelector(`.sidebar-sublink[data-gtype="${type}"]`);
  if (sidebarSub) sidebarSub.classList.add("on");
}


/* =========================================================
   GAME CONTROL: BLAST (Trắc nghiệm tốc độ)
   ========================================================= */

let blastQuestions = [];
let blastEditingId = null;
let blastAllSets = [];

function cancelBlastBuilder() {
  resetBlastForm();
  closeModal("blastBuilderModal");
}

function addBlastQuestion() {
  blastQuestions.push({ id: generateUniqueId("g"), prompt: "", options: ["", "", "", ""], correctIndex: 0 });
  renderBlastQuestions();
}

function deleteBlastQuestion(id) {
  blastQuestions = blastQuestions.filter(q => q.id !== id);
  renderBlastQuestions();
}

function renderBlastQuestions() {
  const wrap = document.getElementById("blastQuestionsList");
  if (!wrap) return;

  if (blastQuestions.length === 0) {
    wrap.innerHTML = `<div class="fc-empty-cards">Chưa có câu hỏi nào trắc nghiệm nào.</div>`;
    return;
  }

  const optionLabels = ["A", "B", "C", "D"];

  wrap.innerHTML = blastQuestions.map((q, i) => `
    <div class="fc-card" data-id="${q.id}">
      <div class="fc-card-head">
        <span class="fc-card-num">${i + 1}</span>
        <button class="fc-delete-card" type="button" title="Xóa câu" data-id="${q.id}">${ICONS.trash}</button>
      </div>
      <div class="gm-question-prompt">
        <input type="text" class="gm-blast-prompt" data-id="${q.id}" value="${fcEsc(q.prompt)}" placeholder="Nhập nội dung câu hỏi trắc nghiệm" />
      </div>
      <div class="gm-options-grid">
        ${q.options.map((opt, oi) => `
          <div class="gm-option-row ${q.correctIndex === oi ? 'is-correct-option' : ''}">
            <input type="radio" name="correct_${q.id}" ${q.correctIndex === oi ? "checked" : ""} data-id="${q.id}" data-oi="${oi}" class="gm-correct-radio" />
            <span class="gm-option-label">${optionLabels[oi]}</span>
            <input type="text" class="gm-option-input" data-id="${q.id}" data-oi="${oi}" value="${fcEsc(opt)}" placeholder="Đáp án đối ứng ${optionLabels[oi]}" />
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll(".gm-blast-prompt").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const q = blastQuestions.find(x => x.id === e.target.dataset.id);
      if (q) q.prompt = e.target.value;
    });
  });

  wrap.querySelectorAll(".gm-option-input").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const q = blastQuestions.find(x => x.id === e.target.dataset.id);
      if (q) q.options[Number(e.target.dataset.oi)] = e.target.value;
    });
  });

  // VÁ LỖI MẤT FOCUS: Đổi giao diện class trực tiếp thông qua DOM API không render đè innerHTML
  wrap.querySelectorAll(".gm-correct-radio").forEach(radio => {
    radio.addEventListener("change", (e) => {
      const q = blastQuestions.find(x => x.id === e.target.dataset.id);
      if (q) {
        q.correctIndex = Number(e.target.dataset.oi);
        const currentCard = radio.closest(".fc-card");
        currentCard.querySelectorAll(".gm-option-row").forEach((row, idx) => {
          if (idx === q.correctIndex) row.classList.add("is-correct-option");
          else row.classList.remove("is-correct-option");
        });
      }
    });
  });

  wrap.querySelectorAll(".fc-delete-card").forEach(btn => {
    btn.addEventListener("click", (e) => deleteBlastQuestion(e.currentTarget.dataset.id));
  });
}

function validateBlastSet() {
  if (blastQuestions.length === 0) return "Cần tạo tối thiểu 1 câu hỏi";
  const bad = blastQuestions.some(q => !q.prompt.trim() || q.options.some(o => !o.trim()));
  if (bad) return "Hãy nhập đầy đủ câu hỏi và cấu trúc cả 4 đáp án lựa chọn";
  return null;
}

async function saveBlastSet() {
  const errEl = document.getElementById("blastError");
  const err = validateBlastSet();
  if (err) { if (errEl) errEl.textContent = err; return; }
  if (errEl) errEl.textContent = "";

  const title = document.getElementById("blastSetTitle").value.trim() || "Bộ câu hỏi Blast";
  const description = document.getElementById("blastSetDescription").value.trim();
  const questions = blastQuestions.map(q => ({
    prompt: q.prompt.trim(),
    options: q.options.map(o => o.trim()),
    correctIndex: q.correctIndex
  }));
  const user = firebase.auth().currentUser;

  const payload = {
    title, description,
    totalQuestions: questions.length,
    questions,
    createdBy: user ? user.uid : null
  };

  const btn = document.getElementById("saveBlastSetBtn");
  const originalLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Đang lưu...";

  try {
    if (blastEditingId) {
      await firebase.firestore().collection("gameBlast").doc(blastEditingId).update(payload);
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await firebase.firestore().collection("gameBlast").add(payload);
    }
    resetBlastForm();
    closeModal("blastBuilderModal");
    initDashboardOverview();
  } catch (e) {
    if (errEl) errEl.textContent = "Lỗi hệ thống db: " + e.message;
    btn.disabled = false;
    btn.textContent = originalLabel;
  }
}

function resetBlastForm() {
  blastEditingId = null;
  const titleInp = document.getElementById("blastSetTitle");
  const descInp = document.getElementById("blastSetDescription");
  const errEl = document.getElementById("blastError");
  const headingEl = document.getElementById("blastModalHeading");
  const btn = document.getElementById("saveBlastSetBtn");

  if (titleInp) titleInp.value = "";
  if (descInp) descInp.value = "";
  if (errEl) errEl.textContent = "";
  if (headingEl) headingEl.textContent = "Tạo bộ Blast mới";
  if (btn) {
    btn.disabled = false;
    btn.textContent = "Lưu cấu hình game";
  }
  
  blastQuestions = [];
  addBlastQuestion();
}

function editBlastSet(id) {
  const set = blastAllSets.find(s => s.id === id);
  if (!set) return;
  blastEditingId = id;
  document.getElementById("blastSetTitle").value = set.title || "";
  document.getElementById("blastSetDescription").value = set.description || "";
  if (document.getElementById("blastError")) document.getElementById("blastError").textContent = "";
  document.getElementById("blastModalHeading").textContent = "Cập nhật dữ liệu bộ Blast";
  document.getElementById("saveBlastSetBtn").textContent = "Cập nhật thông tin";

  blastQuestions = (set.questions || []).map(q => ({
    id: generateUniqueId("g"),
    prompt: q.prompt || "",
    options: Array.isArray(q.options) && q.options.length === 4 ? [...q.options] : ["", "", "", ""],
    correctIndex: q.correctIndex || 0
  }));
  renderBlastQuestions();
  openModal("blastBuilderModal", "blastSetTitle");
}

function listenBlastSets() {
  firebase.firestore().collection("gameBlast").orderBy("createdAt", "desc")
    .onSnapshot((snapshot) => {
      blastAllSets = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      renderBlastSetsList();
    }, (err) => console.error("Lỗi tải thông tin gameBlast:", err));
}

function renderBlastSetsList() {
  const query = (document.getElementById("blastSetsSearch").value || "").toLowerCase().trim();
  const filtered = blastAllSets.filter(s => (s.title || "").toLowerCase().includes(query));
  document.getElementById("blastSetsCount").textContent = `${blastAllSets.length} bộ`;
  const listEl = document.getElementById("blastSetsList");
  if (!listEl) return;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="list-row" style="cursor:default;justify-content:center;color:var(--text-gray);">Chưa có bộ game nào phù hợp</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(s => `
    <div class="list-row" style="gap:0;cursor:default;">
      <div style="flex:1;display:flex;align-items:center;gap:10px;min-width:0;">
        <div class="fc-set-icon gm-icon-blast" style="color: var(--text-gray);">${ICONS.folder}</div>
        <div style="overflow:hidden;"><div class="t-name">${fcEsc(s.title)}</div></div>
      </div>
      <span style="width:90px;flex-shrink:0;" class="t-mono">${s.totalQuestions ?? (s.questions ? s.questions.length : 0)} câu</span>
      <div style="width:180px;flex-shrink:0;display:flex;gap:6px;justify-content:flex-end;">
        <button class="fc-clone-btn" type="button" data-id="${s.id}" title="Nhân bản bộ Blast">${ICONS.copy}</button>
        <button class="fc-edit-btn" type="button" data-id="${s.id}">${ICONS.edit} Sửa</button>
        <button class="fc-delete-btn" type="button" data-id="${s.id}" data-name="${fcEsc(s.title)}">${ICONS.trash}</button>
      </div>
    </div>
  `).join("");

  listEl.querySelectorAll(".fc-clone-btn").forEach(btn => btn.addEventListener("click", (e) => cloneCollectionSet(e.currentTarget.dataset.id, "gameBlast")));
  listEl.querySelectorAll(".fc-edit-btn").forEach(btn => btn.addEventListener("click", (e) => editBlastSet(e.currentTarget.dataset.id)));
  listEl.querySelectorAll(".fc-delete-btn").forEach(btn => btn.addEventListener("click", (e) => openDeleteSetModal(e.currentTarget.dataset.id, e.currentTarget.dataset.name, "gameBlast")));
}


/* =========================================================
   GAME CONTROL: BLOCK (Phân loại nhóm)
   ========================================================= */

let blockBins = [];
let blockItems = [];
let blockEditingId = null;
let blockAllSets = [];

function cancelBlockBuilder() {
  resetBlockForm();
  closeModal("blockBuilderModal");
}

function addBlockBin(label) {
  blockBins.push({ id: generateUniqueId("g"), label: label || "" });
  renderBlockBins();
  renderBlockItems();
}

function deleteBlockBin(id) {
  if (blockBins.length <= 2) return; // Luôn giữ tối thiểu 2 nhóm phân loại chính
  blockBins = blockBins.filter(b => b.id !== id);
  blockItems.forEach(it => { if (it.binId === id) it.binId = blockBins[0] ? blockBins[0].id : null; });
  renderBlockBins();
  renderBlockItems();
}

function renderBlockBins() {
  const wrap = document.getElementById("blockBinsList");
  if (!wrap) return;

  wrap.innerHTML = blockBins.map(b => `
    <div class="gm-bin-chip" data-id="${b.id}">
      <input type="text" class="gm-bin-input" data-id="${b.id}" value="${fcEsc(b.label)}" placeholder="Tên phân nhóm" />
      <button class="gm-bin-remove" type="button" data-id="${b.id}" title="Xóa nhóm">✕</button>
    </div>
  `).join("");

  // VÁ LỖI TRÀN DATA: Chỉ chỉnh sửa thẻ select option tương ứng trực tiếp qua DOM, không dẫm đạp làm mất chữ đang gõ của Item
  wrap.querySelectorAll(".gm-bin-input").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const bin = blockBins.find(b => b.id === e.target.dataset.id);
      if (bin) bin.label = e.target.value;
      
      const allBinSelects = document.querySelectorAll(".gm-item-bin");
      allBinSelects.forEach(select => {
        const targetOption = select.querySelector(`option[value="${e.target.dataset.id}"]`);
        if (targetOption) targetOption.textContent = e.target.value || "(Chưa đặt tên)";
      });
    });
  });

  wrap.querySelectorAll(".gm-bin-remove").forEach(btn => {
    btn.addEventListener("click", (e) => deleteBlockBin(e.currentTarget.dataset.id));
  });
}

function addBlockItem() {
  blockItems.push({ id: generateUniqueId("g"), text: "", binId: blockBins[0] ? blockBins[0].id : null });
  renderBlockItems();
}

function deleteBlockItem(id) {
  blockItems = blockItems.filter(it => it.id !== id);
  renderBlockItems();
}

function renderBlockItems() {
  const wrap = document.getElementById("blockItemsList");
  if (!wrap) return;

  if (blockItems.length === 0) {
    wrap.innerHTML = `<div class="fc-empty-cards">Chưa có mục từ khóa phân loại nào.</div>`;
    return;
  }

  wrap.innerHTML = blockItems.map((it, i) => `
    <div class="fc-card" data-id="${it.id}">
      <div class="fc-card-head">
        <span class="fc-card-num">${i + 1}</span>
        <button class="fc-delete-card" type="button" title="Xóa item" data-id="${it.id}">${ICONS.trash}</button>
      </div>
      <div class="gm-item-row">
        <input type="text" class="gm-item-text" data-id="${it.id}" value="${fcEsc(it.text)}" placeholder="Nội dung/Từ khóa cần phân loại" />
        <select class="gm-item-bin" data-id="${it.id}">
          ${blockBins.map(b => `<option value="${b.id}" ${it.binId === b.id ? "selected" : ""}>${fcEsc(b.label) || "(Chưa định danh)"}</option>`).join("")}
        </select>
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll(".gm-item-text").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const it = blockItems.find(x => x.id === e.target.dataset.id);
      if (it) it.text = e.target.value;
    });
  });

  wrap.querySelectorAll(".gm-item-bin").forEach(sel => {
    sel.addEventListener("change", (e) => {
      const it = blockItems.find(x => x.id === e.target.dataset.id);
      if (it) it.binId = e.target.value;
    });
  });

  wrap.querySelectorAll(".fc-delete-card").forEach(btn => {
    btn.addEventListener("click", (e) => deleteBlockItem(e.currentTarget.dataset.id));
  });
}

function validateBlockSet() {
  if (blockBins.length < 2) return "Yêu cầu hệ thống cần tối thiểu 2 phân nhóm dữ liệu";
  if (blockBins.some(b => !b.label.trim())) return "Tên gọi phân nhóm không được để trống ký tự khoảng trắng";
  if (blockItems.length === 0) return "Cần cung cấp ít nhất 1 từ khóa Item";
  if (blockItems.some(it => !it.text.trim())) return "Vui lòng hoàn thiện trường text cho toàn bộ các Item";
  return null;
}

async function saveBlockSet() {
  const errEl = document.getElementById("blockError");
  const err = validateBlockSet();
  if (err) { if (errEl) errEl.textContent = err; return; }
  if (errEl) errEl.textContent = "";

  const title = document.getElementById("blockSetTitle").value.trim() || "Bộ phân loại Block";
  const description = document.getElementById("blockSetDescription").value.trim();
  const bins = blockBins.map(b => ({ id: b.id, label: b.label.trim() }));
  const items = blockItems.map(it => ({ text: it.text.trim(), binId: it.binId }));
  const user = firebase.auth().currentUser;

  const payload = {
    title, description, bins, items,
    totalItems: items.length,
    createdBy: user ? user.uid : null
  };

  const btn = document.getElementById("saveBlockSetBtn");
  const originalLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Đang lưu...";

  try {
    if (blockEditingId) {
      await firebase.firestore().collection("gameBlock").doc(blockEditingId).update(payload);
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await firebase.firestore().collection("gameBlock").add(payload);
    }
    resetBlockForm();
    closeModal("blockBuilderModal");
    initDashboardOverview();
  } catch (e) {
    if (errEl) errEl.textContent = "Lỗi ghi dữ liệu Firestore: " + e.message;
    btn.disabled = false;
    btn.textContent = originalLabel;
  }
}

function resetBlockForm() {
  blockEditingId = null;
  const titleInp = document.getElementById("blockSetTitle");
  const descInp = document.getElementById("blockSetDescription");
  const errEl = document.getElementById("blockError");
  const headingEl = document.getElementById("blockModalHeading");
  const btn = document.getElementById("saveBlockSetBtn");

  if (titleInp) titleInp.value = "";
  if (descInp) descInp.value = "";
  if (errEl) errEl.textContent = "";
  if (headingEl) headingEl.textContent = "Tạo bộ Block mới";
  if (btn) {
    btn.disabled = false;
    btn.textContent = "Lưu cấu hình game";
  }

  blockBins = [];
  blockItems = [];
  addBlockBin("Nhóm phân loại A");
  addBlockBin("Nhóm phân loại B");
  addBlockItem();
}

function editBlockSet(id) {
  const set = blockAllSets.find(s => s.id === id);
  if (!set) return;
  blockEditingId = id;
  document.getElementById("blockSetTitle").value = set.title || "";
  document.getElementById("blockSetDescription").value = set.description || "";
  if (document.getElementById("blockError")) document.getElementById("blockError").textContent = "";
  document.getElementById("blockModalHeading").textContent = "Chỉnh sửa cấu trúc game Block";
  document.getElementById("saveBlockSetBtn").textContent = "Cập nhật dữ liệu";

  blockBins = (set.bins || []).map(b => ({ id: b.id || generateUniqueId("g"), label: b.label || "" }));
  if (blockBins.length === 0) blockBins = [{ id: generateUniqueId("g"), label: "Nhóm 1" }, { id: generateUniqueId("g"), label: "Nhóm 2" }];
  blockItems = (set.items || []).map(it => ({ id: generateUniqueId("g"), text: it.text || "", binId: it.binId || blockBins[0].id }));

  renderBlockBins();
  renderBlockItems();
  openModal("blockBuilderModal", "blockSetTitle");
}

function listenBlockSets() {
  firebase.firestore().collection("gameBlock").orderBy("createdAt", "desc")
    .onSnapshot((snapshot) => {
      blockAllSets = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      renderBlockSetsList();
    }, (err) => console.error("Lỗi đồng bộ dữ liệu gameBlock:", err));
}

function renderBlockSetsList() {
  const query = (document.getElementById("blockSetsSearch").value || "").toLowerCase().trim();
  const filtered = blockAllSets.filter(s => (s.title || "").toLowerCase().includes(query));
  document.getElementById("blockSetsCount").textContent = `${blockAllSets.length} bộ`;
  const listEl = document.getElementById("blockSetsList");
  if (!listEl) return;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="list-row" style="cursor:default;justify-content:center;color:var(--text-gray);">Không tồn tại bộ dữ liệu tìm kiếm</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(s => `
    <div class="list-row" style="gap:0;cursor:default;">
      <div style="flex:1;display:flex;align-items:center;gap:10px;min-width:0;">
        <div class="fc-set-icon gm-icon-block" style="color: var(--text-gray);">${ICONS.folder}</div>
        <div style="overflow:hidden;"><div class="t-name">${fcEsc(s.title)}</div></div>
      </div>
      <span style="width:90px;flex-shrink:0;" class="t-mono">${s.totalItems ?? (s.items ? s.items.length : 0)} mục</span>
      <div style="width:180px;flex-shrink:0;display:flex;gap:6px;justify-content:flex-end;">
        <button class="fc-clone-btn" type="button" data-id="${s.id}" title="Nhân bản bộ Block">${ICONS.copy}</button>
        <button class="fc-edit-btn" type="button" data-id="${s.id}">${ICONS.edit} Sửa</button>
        <button class="fc-delete-btn" type="button" data-id="${s.id}" data-name="${fcEsc(s.title)}">${ICONS.trash}</button>
      </div>
    </div>
  `).join("");

  listEl.querySelectorAll(".fc-clone-btn").forEach(btn => btn.addEventListener("click", (e) => cloneCollectionSet(e.currentTarget.dataset.id, "gameBlock")));
  listEl.querySelectorAll(".fc-edit-btn").forEach(btn => btn.addEventListener("click", (e) => editBlockSet(e.currentTarget.dataset.id)));
  listEl.querySelectorAll(".fc-delete-btn").forEach(btn => btn.addEventListener("click", (e) => openDeleteSetModal(e.currentTarget.dataset.id, e.currentTarget.dataset.name, "gameBlock")));
}


/* =========================================================
   GAME CONTROL: MATCH (Ghép cặp từ đối ứng)
   ========================================================= */

let matchPairsData = [];
let matchEditingId = null;
let matchAllSets = [];

function cancelMatchBuilder() {
  resetMatchForm();
  closeModal("matchBuilderModal");
}

function addMatchPair() {
  matchPairsData.push({ id: generateUniqueId("g"), term: "", definition: "" });
  renderMatchPairs();
}

function deleteMatchPair(id) {
  matchPairsData = matchPairsData.filter(p => p.id !== id);
  renderMatchPairs();
}

function renderMatchPairs() {
  const wrap = document.getElementById("matchPairsList");
  if (!wrap) return;

  if (matchPairsData.length === 0) {
    wrap.innerHTML = `<div class="fc-empty-cards">Chưa khởi tạo cặp từ phối hợp nào.</div>`;
    return;
  }

  wrap.innerHTML = matchPairsData.map((p, i) => `
    <div class="fc-card" data-id="${p.id}">
      <div class="fc-card-head">
        <span class="fc-card-num">${i + 1}</span>
        <button class="fc-delete-card" type="button" title="Xóa cặp vế" data-id="${p.id}">${ICONS.trash}</button>
      </div>
      <div class="fc-card-row">
        <div class="fc-card-input-group">
          <input type="text" class="gm-match-term" data-id="${p.id}" value="${fcEsc(p.term)}" placeholder="Nội dung vế thứ nhất" />
          <span class="fc-input-caption">Dữ liệu vế A</span>
        </div>
        <div class="fc-card-input-group">
          <input type="text" class="gm-match-def" data-id="${p.id}" value="${fcEsc(p.definition)}" placeholder="Nội dung vế đối ứng" />
          <span class="fc-input-caption">Dữ liệu vế B đối ứng</span>
        </div>
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll(".gm-match-term").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const p = matchPairsData.find(x => x.id === e.target.dataset.id);
      if (p) p.term = e.target.value;
    });
  });

  wrap.querySelectorAll(".gm-match-def").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const p = matchPairsData.find(x => x.id === e.target.dataset.id);
      if (p) p.definition = e.target.value;
    });
  });

  wrap.querySelectorAll(".fc-delete-card").forEach(btn => {
    btn.addEventListener("click", (e) => deleteMatchPair(e.currentTarget.dataset.id));
  });
}

function validateMatchSet() {
  if (matchPairsData.length === 0) return "Cần thiết lập tối thiểu 1 cặp dữ liệu tương ứng";
  if (matchPairsData.some(p => !p.term.trim() || !p.definition.trim())) return "Vui lòng nhập đầy đủ cả 2 vế của cặp ghép đôi";
  return null;
}

async function saveMatchSet() {
  const errEl = document.getElementById("matchError");
  const err = validateMatchSet();
  if (err) { if (errEl) errEl.textContent = err; return; }
  if (errEl) errEl.textContent = "";

  const title = document.getElementById("matchSetTitle").value.trim() || "Bộ game Match ghép đôi";
  const description = document.getElementById("matchSetDescription").value.trim();
  const pairs = matchPairsData.map(p => ({ term: p.term.trim(), definition: p.definition.trim() }));
  const user = firebase.auth().currentUser;

  const payload = {
    title, description, pairs,
    totalPairs: pairs.length,
    createdBy: user ? user.uid : null
  };

  const btn = document.getElementById("saveMatchSetBtn");
  const originalLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Đang lưu...";

  try {
    if (matchEditingId) {
      await firebase.firestore().collection("gameMatch").doc(matchEditingId).update(payload);
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await firebase.firestore().collection("gameMatch").add(payload);
    }
    resetMatchForm();
    closeModal("matchBuilderModal");
    initDashboardOverview();
  } catch (e) {
    if (errEl) errEl.textContent = "Không thể ghi nhận dữ liệu: " + e.message;
    btn.disabled = false;
    btn.textContent = originalLabel;
  }
}

function resetMatchForm() {
  matchEditingId = null;
  const titleInp = document.getElementById("matchSetTitle");
  const descInp = document.getElementById("matchSetDescription");
  const errEl = document.getElementById("matchError");
  const headingEl = document.getElementById("matchModalHeading");
  const btn = document.getElementById("saveMatchSetBtn");

  if (titleInp) titleInp.value = "";
  if (descInp) descInp.value = "";
  if (errEl) errEl.textContent = "";
  if (headingEl) headingEl.textContent = "Tạo bộ Match mới";
  if (btn) {
    btn.disabled = false;
    btn.textContent = "Lưu cấu hình game";
  }
  
  matchPairsData = [];
  addMatchPair(); addMatchPair();
}

function editMatchSet(id) {
  const set = matchAllSets.find(s => s.id === id);
  if (!set) return;
  matchEditingId = id;
  document.getElementById("matchSetTitle").value = set.title || "";
  document.getElementById("matchSetDescription").value = set.description || "";
  if (document.getElementById("matchError")) document.getElementById("matchError").textContent = "";
  document.getElementById("matchModalHeading").textContent = "Chỉnh sửa cấu trúc game Match";
  document.getElementById("saveMatchSetBtn").textContent = "Cập nhật thông tin";

  matchPairsData = (set.pairs || []).map(p => ({ id: generateUniqueId("g"), term: p.term || "", definition: p.definition || "" }));
  renderMatchPairs();
  openModal("matchBuilderModal", "matchSetTitle");
}

function listenMatchSets() {
  firebase.firestore().collection("gameMatch").orderBy("createdAt", "desc")
    .onSnapshot((snapshot) => {
      matchAllSets = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      renderMatchSetsList();
    }, (err) => console.error("Lỗi đồng bộ danh sách gameMatch:", err));
}

function renderMatchSetsList() {
  const query = (document.getElementById("matchSetsSearch").value || "").toLowerCase().trim();
  const filtered = matchAllSets.filter(s => (s.title || "").toLowerCase().includes(query));
  document.getElementById("matchSetsCount").textContent = `${matchAllSets.length} bộ`;
  const listEl = document.getElementById("matchSetsList");
  if (!listEl) return;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="list-row" style="cursor:default;justify-content:center;color:var(--text-gray);">Chưa có bộ dữ liệu Match phù hợp</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(s => `
    <div class="list-row" style="gap:0;cursor:default;">
      <div style="flex:1;display:flex;align-items:center;gap:10px;min-width:0;">
        <div class="fc-set-icon gm-icon-match" style="color: var(--text-gray);">${ICONS.folder}</div>
        <div style="overflow:hidden;"><div class="t-name">${fcEsc(s.title)}</div></div>
      </div>
      <span style="width:90px;flex-shrink:0;" class="t-mono">${s.totalPairs ?? (s.pairs ? s.pairs.length : 0)} cặp</span>
      <div style="width:180px;flex-shrink:0;display:flex;gap:6px;justify-content:flex-end;">
        <button class="fc-clone-btn" type="button" data-id="${s.id}" title="Nhân bản bộ Match">${ICONS.copy}</button>
        <button class="fc-edit-btn" type="button" data-id="${s.id}">${ICONS.edit} Sửa</button>
        <button class="fc-delete-btn" type="button" data-id="${s.id}" data-name="${fcEsc(s.title)}">${ICONS.trash}</button>
      </div>
    </div>
  `).join("");

  listEl.querySelectorAll(".fc-clone-btn").forEach(btn => btn.addEventListener("click", (e) => cloneCollectionSet(e.currentTarget.dataset.id, "gameMatch")));
  listEl.querySelectorAll(".fc-edit-btn").forEach(btn => btn.addEventListener("click", (e) => editMatchSet(e.currentTarget.dataset.id)));
  listEl.querySelectorAll(".fc-delete-btn").forEach(btn => btn.addEventListener("click", (e) => openDeleteSetModal(e.currentTarget.dataset.id, e.currentTarget.dataset.name, "gameMatch")));
}


/* =========================================================
   GAME CONTROL: CARD GAME (Lật thẻ tìm hình đối xứng)
   ========================================================= */

let cardGamePairs = [];
let cardGameEditingId = null;
let cardGameAllSets = [];

function cancelCardGameBuilder() {
  resetCardGameForm();
  closeModal("cardGameBuilderModal");
}

function addCardGamePair() {
  cardGamePairs.push({ id: generateUniqueId("cg"), term: "", definition: "", frontImage: null, backImage: null });
  renderCardGamePairs();
}

function deleteCardGamePair(id) {
  cardGamePairs = cardGamePairs.filter(p => p.id !== id);
  renderCardGamePairs();
}

function renderCardGamePairs() {
  const wrap = document.getElementById("cardGamePairsList");
  if (!wrap) return;

  if (cardGamePairs.length === 0) {
    wrap.innerHTML = `<div class="fc-empty-cards">Chưa cấu hình các cặp thẻ bài ẩn nào.</div>`;
    return;
  }

  wrap.innerHTML = cardGamePairs.map((p, i) => `
    <div class="fc-card" draggable="true" data-id="${p.id}">
      <div class="fc-card-head">
        <span class="fc-card-num">${i + 1}</span>
        <span class="fc-drag-handle" title="Kéo thả đổi vị trí">${ICONS.drag}</span>
        <button class="fc-delete-card" type="button" title="Xóa cặp bài" data-id="${p.id}">${ICONS.trash}</button>
      </div>
      <div class="fc-card-row">
        <div class="fc-card-input-group">
          <input type="text" class="cg-match-term" data-id="${p.id}" value="${fcEsc(p.term)}" placeholder="Nội dung mặt chữ thẻ bài A" />
          <span class="fc-input-caption">Giá trị text thẻ A</span>
        </div>
        <div class="fc-card-input-group">
          <input type="text" class="cg-match-def" data-id="${p.id}" value="${fcEsc(p.definition)}" placeholder="Nội dung mặt chữ thẻ bài B đối ứng" />
          <span class="fc-input-caption">Giá trị text thẻ B</span>
        </div>
      </div>
      <div class="fc-image-row">
        ${renderImageTileHtml(p, "front", "Minh họa thẻ bài A")}
        ${renderImageTileHtml(p, "back", "Minh họa thẻ bài B")}
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll(".cg-match-term").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const p = cardGamePairs.find(x => x.id === e.target.dataset.id);
      if (p) p.term = e.target.value;
    });
  });

  wrap.querySelectorAll(".cg-match-def").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const p = cardGamePairs.find(x => x.id === e.target.dataset.id);
      if (p) p.definition = e.target.value;
    });
  });

  wrap.querySelectorAll(".fc-delete-card").forEach(btn => {
    btn.addEventListener("click", (e) => deleteCardGamePair(e.currentTarget.dataset.id));
  });

  wireImageUploadEvents(wrap, cardGamePairs, () => { renderCardGamePairs(); });
  setupDragAndDrop(wrap, cardGamePairs, () => renderCardGamePairs());
}

function validateCardGameSet() {
  if (cardGamePairs.length === 0) return "Cần tạo tối thiểu 1 cặp thẻ bài để kích hoạt cấu hình trò chơi";
  const incomplete = cardGamePairs.some(p => !p.term.trim() || !p.definition.trim());
  if (incomplete) return "Hãy điền đầy đủ cả 2 vế ghép đôi cho các thẻ bài ẩn";
  return null;
}

async function saveCardGameSet() {
  const errEl = document.getElementById("cardGameError");
  const err = validateCardGameSet();
  if (err) { if (errEl) errEl.textContent = err; return; }
  if (errEl) errEl.textContent = "";

  const title = document.getElementById("cardGameSetTitle").value.trim() || "Bộ game Card lật hình";
  const description = document.getElementById("cardGameSetDescription").value.trim();
  const pairsData = cardGamePairs.map(p => ({
    term: p.term.trim(),
    definition: p.definition.trim(),
    frontImage: p.frontImage || null,
    backImage: p.backImage || null
  }));
  const user = firebase.auth().currentUser;

  const payload = {
    title, description,
    pairs: pairsData,
    totalPairs: pairsData.length,
    createdBy: user ? user.uid : null
  };

  const btn = document.getElementById("saveCardGameSetBtn");
  const originalLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Đang xử lý...";

  try {
    if (cardGameEditingId) {
      await firebase.firestore().collection("gameCard").doc(cardGameEditingId).update(payload);
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await firebase.firestore().collection("gameCard").add(payload);
    }
    resetCardGameForm();
    closeModal("cardGameBuilderModal");
    initDashboardOverview();
  } catch (e) {
    if (errEl) errEl.textContent = "Lỗi hệ thống ghi nhận Firestore: " + e.message;
    btn.disabled = false;
    btn.textContent = originalLabel;
  }
}

function resetCardGameForm() {
  cardGameEditingId = null;
  const titleInp = document.getElementById("cardGameSetTitle");
  const descInp = document.getElementById("cardGameSetDescription");
  const errEl = document.getElementById("cardGameError");
  const headingEl = document.getElementById("cardGameModalHeading");
  const btn = document.getElementById("saveCardGameSetBtn");

  // Kiểm tra phần tử tồn tại trước khi set giá trị (Chống sập script)
  if (titleInp) titleInp.value = "";
  if (descInp) descInp.value = "";
  if (errEl) errEl.textContent = "";
  if (headingEl) headingEl.textContent = "Tạo bộ Game Card mới";
  if (btn) {
    btn.disabled = false;
    btn.textContent = "Lưu cấu hình game";
  }

  cardGamePairs = [];
  addCardGamePair(); addCardGamePair();
}

function editCardGameSet(id) {
  const set = cardGameAllSets.find(s => s.id === id);
  if (!set) return;

  cardGameEditingId = id;
  document.getElementById("cardGameSetTitle").value = set.title || "";
  document.getElementById("cardGameSetDescription").value = set.description || "";
  if (document.getElementById("cardGameError")) document.getElementById("cardGameError").textContent = "";
  document.getElementById("cardGameModalHeading").textContent = "Chỉnh sửa cấu hình Game Card";
  document.getElementById("saveCardGameSetBtn").textContent = "Cập nhật dữ liệu";

  cardGamePairs = (set.pairs || []).map(p => ({
    id: generateUniqueId("cg"),
    term: p.term || "",
    definition: p.definition || "",
    frontImage: p.frontImage || null,
    backImage: p.backImage || null
  }));

  renderCardGamePairs();
  openModal("cardGameBuilderModal", "cardGameSetTitle");
}

function listenCardGameSets() {
  firebase.firestore().collection("gameCard").orderBy("createdAt", "desc")
    .onSnapshot((snapshot) => {
      cardGameAllSets = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      renderCardGameSetsList();
    }, (err) => console.error("Không thể tải cấu trúc gameCard:", err));
}

function renderCardGameSetsList() {
  const query = (document.getElementById("cardGameSetsSearch").value || "").toLowerCase().trim();
  const filtered = cardGameAllSets.filter(s => (s.title || "").toLowerCase().includes(query));
  document.getElementById("cardGameSetsCount").textContent = `${cardGameAllSets.length} bộ`;
  const listEl = document.getElementById("cardGameSetsList");
  if (!listEl) return;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="list-row" style="cursor:default;justify-content:center;color:var(--text-gray);">Chưa tìm thấy bộ game lật hình nào</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(s => `
    <div class="list-row" style="gap:0;cursor:default;">
      <div style="flex:1;display:flex;align-items:center;gap:10px;min-width:0;">
        <div class="fc-set-icon gm-icon-card" style="color: var(--text-gray);">${ICONS.folder}</div>
        <div style="overflow:hidden;"><div class="t-name">${fcEsc(s.title)}</div></div>
      </div>
      <span style="width:90px;flex-shrink:0;" class="t-mono">${s.totalPairs ?? (s.pairs ? s.pairs.length : 0)} cặp thẻ</span>
      <div style="width:180px;flex-shrink:0;display:flex;gap:6px;justify-content:flex-end;">
        <button class="fc-clone-btn" type="button" data-id="${s.id}" title="Nhân bản bộ Card Game">${ICONS.copy}</button>
        <button class="fc-edit-btn" type="button" data-id="${s.id}">${ICONS.edit} Sửa</button>
        <button class="fc-delete-btn" type="button" data-id="${s.id}" data-name="${fcEsc(s.title)}">${ICONS.trash}</button>
      </div>
    </div>
  `).join("");

  listEl.querySelectorAll(".fc-clone-btn").forEach(btn => btn.addEventListener("click", (e) => cloneCollectionSet(e.currentTarget.dataset.id, "gameCard")));
  listEl.querySelectorAll(".fc-edit-btn").forEach(btn => btn.addEventListener("click", (e) => editCardGameSet(e.currentTarget.dataset.id)));
  listEl.querySelectorAll(".fc-delete-btn").forEach(btn => btn.addEventListener("click", (e) => openDeleteSetModal(e.currentTarget.dataset.id, e.currentTarget.dataset.name, "gameCard")));
}