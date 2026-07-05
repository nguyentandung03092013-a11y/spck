  firebase.auth().onAuthStateChanged(async (user) => {
    console.log("User đăng nhập:", user);

    if (!user) {
      window.location.href = "../index/index.html";
      return;
    }

    const doc = await firebase.firestore()
      .collection("users")
      .doc(user.uid)
      .get();

    console.log("UID:", user.uid);
    console.log("Doc exists:", doc.exists);

    if (doc.exists) {
      console.log("Data:", doc.data());
    }

    if (!doc.exists || doc.data().role !== "admin") {
      alert("Bạn không có quyền truy cập!");
      return;
    }

    loadUsers();
    initFlashcardSets();
  });

  function gotoPage(name, el) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('on'));
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('on'));
    document.getElementById('page-' + name).classList.add('on');
    el.classList.add('on');
  }

  const modal = document.getElementById("logoutModal");

  document.getElementById("exitLink").addEventListener("click", () => {
    modal.classList.add("active");
  });

  function closeLogoutModal() {
    modal.classList.remove("active");
  }

  function logout() {
    firebase.auth().signOut().then(() => {
        window.location.href = "../index/index.html";
    });
  }

  async function loadUsers() {
    const snapshot = await firebase.firestore()
      .collection("users")
      .get();

    let totalUsers = 0;
    let html = "";

    snapshot.forEach((doc) => {

      const user = doc.data();

      if (user.role === "admin") return;

      totalUsers++;

      const username = user.username || "Chưa đặt";
      const email = user.email || "-";
      const birthday = user.birthday || "Chưa đặt";
      const role = user.role || "User";

      html += `
      <div class="list-row" style="gap:0;">
          <div style="flex:1;display:flex;align-items:center;gap:10px;">
              <div class="avatar"
                style="width:32px;height:32px;font-size:12px;">
                ${user.email[0].toUpperCase()}
              </div>

              <div>
                <div class="t-name">
                    ${user.email}
                </div>
                <div class="t-dim">
                    UID: ${doc.id}
                </div>
              </div>
          </div>

          <div style="width:180px;flex-shrink:0;">
              ${username}
          </div>

          <div style="width:120px;flex-shrink:0;font-family:var(--font-mono);">
              ••••••••
          </div>

          <div style="width:120px;flex-shrink:0;">
              ${birthday}
          </div>

          <div style="width:100px;flex-shrink:0;font-weight:600;">
              ${role}
          </div>

      </div>
      `;
    });

    document.getElementById("totalUsers").textContent = totalUsers;
    document.getElementById("paginationInfo").textContent = `${totalUsers} học viên`;
    document.getElementById("usersList").innerHTML = html;
  }

  /* =========================================================
    FLASHCARD SET BUILDER
    - Lưu bộ flashcard vào collection "flashcards"
    - cards được lưu thẳng dưới dạng mảng [{front, back}] trong
      cùng 1 document (đơn giản hơn subcollection, đủ dùng vì
      mỗi bộ thường chỉ vài chục -> vài trăm thẻ).
    ========================================================= */

  const FC_DRAFT_KEY = "studyos_flashcard_draft_v1";

  let fcCards = [];          // [{id, term, definition}] - đang sửa trên form
  let fcEditingId = null;    // id document đang edit, null = tạo mới
  let fcAllSets = [];        // cache toàn bộ bộ flashcard từ Firestore
  let fcDraggedIndex = null;
  let fcDeleteTargetId = null;
  let fcCardSeq = 0;

  function fcNewCardId() {
    fcCardSeq += 1;
    return "c" + Date.now() + "_" + fcCardSeq;
  }

  function fcEsc(str) {
    return (str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }

  function initFlashcardSets() {
    loadFcDraft();
    if (fcCards.length === 0) { addCard(); addCard(); }
    else renderFcCards();

    document.getElementById("openBuilderBtn").addEventListener("click", openFlashcardBuilderModal);
    document.getElementById("closeBuilderBtn").addEventListener("click", cancelFlashcardBuilder);
    document.getElementById("addCardBtn").addEventListener("click", addCard);
    document.getElementById("saveSetBtn").addEventListener("click", saveFlashcardSet);
    document.getElementById("cancelEditBtn").addEventListener("click", cancelFlashcardBuilder);
    document.getElementById("confirmDeleteSetBtn").addEventListener("click", confirmDeleteSet);

    document.getElementById("setTitle").addEventListener("input", saveFcDraft);
    document.getElementById("setDescription").addEventListener("input", saveFcDraft);
    document.getElementById("setCategory").addEventListener("change", saveFcDraft);
    document.getElementById("setsSearch").addEventListener("input", renderFlashcardSetsList);

    listenFlashcardSets();
  }

  /* ---- mở / đóng modal "Tạo bộ Flashcard" ---- */

  function openFlashcardBuilderModal() {
    document.getElementById("flashcardBuilderModal").classList.add("active");
    document.getElementById("setTitle").focus();
  }

  function closeFlashcardBuilderModal() {
    document.getElementById("flashcardBuilderModal").classList.remove("active");
  }

  function cancelFlashcardBuilder() {
    resetFlashcardForm();
    closeFlashcardBuilderModal();
  }

  /* ---- quản lý card trong form (nhập trực tiếp trên thẻ) ---- */

  function addCard() {
    fcCards.push({ id: fcNewCardId(), term: "", definition: "" });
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

  const FC_IMAGE_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`;

  function renderFcCards() {
    const wrap = document.getElementById("fcCardsList");

    if (fcCards.length === 0) {
      wrap.innerHTML = `<div class="fc-empty-cards">Chưa có thẻ nào — bấm "+ Add Card" để thêm thẻ đầu tiên.</div>`;
      return;
    }

    wrap.innerHTML = fcCards.map((c, i) => `
      <div class="fc-card" draggable="true" data-id="${c.id}">
        <div class="fc-card-head">
          <span class="fc-card-num">${i + 1}</span>
          <span class="fc-drag-handle" title="Kéo để đổi vị trí">⠿</span>
          <button class="fc-delete-card" type="button" title="Xóa thẻ" data-id="${c.id}">🗑</button>
        </div>
        <div class="fc-card-row">
          <div class="fc-card-input-group">
            <input type="text" class="fc-term" data-id="${c.id}" value="${fcEsc(c.term)}" placeholder="Nhập câu hỏi" />
            <span class="fc-input-caption">Câu hỏi</span>
          </div>
          <div class="fc-card-input-group">
            <input type="text" class="fc-definition" data-id="${c.id}" value="${fcEsc(c.definition)}" placeholder="Nhập đáp án" />
            <span class="fc-input-caption">Đáp án</span>
          </div>
          <div class="fc-image-placeholder" title="Tính năng thêm ảnh sẽ có sau">
            ${FC_IMAGE_ICON}
            <span>Ảnh</span>
          </div>
        </div>
      </div>
    `).join("");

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

    // drag & drop để đổi vị trí thẻ
    wrap.querySelectorAll(".fc-card").forEach((el, idx) => {
      el.addEventListener("dragstart", () => {
        fcDraggedIndex = idx;
        el.classList.add("dragging");
      });
      el.addEventListener("dragend", () => {
        el.classList.remove("dragging");
        wrap.querySelectorAll(".fc-card").forEach(c => c.classList.remove("drag-over"));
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
        const moved = fcCards.splice(fcDraggedIndex, 1)[0];
        fcCards.splice(idx, 0, moved);
        fcDraggedIndex = null;
        renderFcCards();
        saveFcDraft();
      });
    });
  }

  /* ---- validate & save ---- */

  // function validateFlashcardSet() {
  //   const title = document.getElementById("setTitle").value.trim();
  //   if (!title) return "Vui lòng nhập Title";
  //   if (fcCards.length === 0) return "Cần ít nhất 1 thẻ";
  //   const hasEmpty = fcCards.some(c => !c.term.trim() || !c.definition.trim());
  //   if (hasEmpty) return "Còn thẻ chưa nhập đủ Câu hỏi/Đáp án";
  //   return null;
  // }

  function validateFlashcardSet() {
    if (fcCards.length === 0) return "Cần ít nhất 1 thẻ";

    const hasEmpty = fcCards.some(c => !c.term.trim() || !c.definition.trim());
    if (hasEmpty) return "Còn thẻ chưa nhập đủ Câu hỏi/Đáp án";

    return null;
  }

  async function saveFlashcardSet() {
    const errEl = document.getElementById("fcError");
    const err = validateFlashcardSet();
    if (err) {
      errEl.textContent = err;
      return;
    }
    errEl.textContent = "";

    // const title = document.getElementById("setTitle").value.trim();
    const title = document.getElementById("setTitle").value.trim() || "Test Flashcard";
    const description = document.getElementById("setDescription").value.trim();
    const category = document.getElementById("setCategory").value;
    const cardsData = fcCards.map(c => ({ front: c.term.trim(), back: c.definition.trim() }));
    const user = firebase.auth().currentUser;

    const payload = {
      title,
      description,
      category,
      totalCards: cardsData.length,
      cards: cardsData,
      createdBy: user ? user.uid : null,
    };

    const btn = document.getElementById("saveSetBtn");
    const originalLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Đang lưu...";

    try {
      if (fcEditingId) {
        await firebase.firestore().collection("flashcards").doc(fcEditingId).update(payload);
      } else {
        payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
        await firebase.firestore().collection("flashcards").add(payload);
      }
      resetFlashcardForm();
      closeFlashcardBuilderModal();
    } catch (e) {
      errEl.textContent = "Lỗi khi lưu: " + e.message;
      btn.disabled = false;
      btn.textContent = originalLabel;
    }
  }

  function resetFlashcardForm() {
    fcEditingId = null;
    document.getElementById("setTitle").value = "";
    document.getElementById("setDescription").value = "";
    document.getElementById("setCategory").value = "Chemistry";
    document.getElementById("fcError").textContent = "";
    document.getElementById("fcModalHeading").textContent = "Tạo bộ Flashcard mới";

    const btn = document.getElementById("saveSetBtn");
    btn.disabled = false;
    btn.textContent = "Save Flashcard Set";

    fcCards = [];
    addCard();
    addCard();
    clearFcDraft();
  }

  function editFlashcardSet(id) {
    const set = fcAllSets.find(s => s.id === id);
    if (!set) return;

    fcEditingId = id;
    document.getElementById("setTitle").value = set.title || "";
    document.getElementById("setDescription").value = set.description || "";
    document.getElementById("setCategory").value = set.category || "Chemistry";
    document.getElementById("fcError").textContent = "";
    document.getElementById("fcModalHeading").textContent = "Sửa bộ Flashcard";
    document.getElementById("saveSetBtn").textContent = "Update Flashcard Set";

    fcCards = (set.cards || []).map(c => ({ id: fcNewCardId(), term: c.front || "", definition: c.back || "" }));
    renderFcCards();

    openFlashcardBuilderModal();
  }

  /* ---- danh sách bộ flashcard (real-time, không cần reload) ---- */

  function listenFlashcardSets() {
    firebase.firestore().collection("flashcards")
      .orderBy("createdAt", "desc")
      .onSnapshot((snapshot) => {
        fcAllSets = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        renderFlashcardSetsList();
      }, (err) => {
        console.error("Lỗi tải flashcard sets:", err);
      });
  }

  function renderFlashcardSetsList() {
    const query = (document.getElementById("setsSearch").value || "").toLowerCase().trim();
    const filtered = fcAllSets.filter(s => (s.title || "").toLowerCase().includes(query));

    document.getElementById("setsCount").textContent = `${fcAllSets.length} bộ`;

    const listEl = document.getElementById("flashcardSetsList");

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="list-row" style="cursor:default;justify-content:center;color:var(--text-gray);">Chưa có bộ flashcard nào</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(s => `
      <div class="list-row" style="gap:0;cursor:default;">
        <div style="flex:1;display:flex;align-items:center;gap:10px;min-width:0;">
          <div class="fc-set-icon">📚</div>
          <div style="overflow:hidden;">
            <div class="t-name">${fcEsc(s.title)}</div>
            <div class="t-dim">${fcEsc(s.category || "")}</div>
          </div>
        </div>
        <span style="width:80px;flex-shrink:0;" class="t-mono">${s.totalCards ?? (s.cards ? s.cards.length : 0)} thẻ</span>
        <div style="width:130px;flex-shrink:0;display:flex;gap:6px;justify-content:flex-end;">
          <button class="fc-edit-btn" type="button" data-id="${s.id}">Edit</button>
          <button class="fc-delete-btn" type="button" data-id="${s.id}" data-name="${fcEsc(s.title)}">Delete</button>
        </div>
      </div>
    `).join("");

    listEl.querySelectorAll(".fc-edit-btn").forEach(btn => {
      btn.addEventListener("click", (e) => editFlashcardSet(e.currentTarget.dataset.id));
    });
    listEl.querySelectorAll(".fc-delete-btn").forEach(btn => {
      btn.addEventListener("click", (e) => openDeleteSetModal(e.currentTarget.dataset.id, e.currentTarget.dataset.name));
    });
  }

  /* ---- modal xác nhận xóa ---- */

  function openDeleteSetModal(id, name) {
    fcDeleteTargetId = id;
    document.getElementById("deleteSetName").textContent = name;
    document.getElementById("deleteSetModal").classList.add("active");
  }

  function closeDeleteSetModal() {
    fcDeleteTargetId = null;
    document.getElementById("deleteSetModal").classList.remove("active");
  }

  async function confirmDeleteSet() {
    if (!fcDeleteTargetId) return;
    const id = fcDeleteTargetId;
    try {
      await firebase.firestore().collection("flashcards").doc(id).delete();
    } catch (e) {
      console.error("Lỗi khi xóa:", e);
    }
    if (fcEditingId === id) resetFlashcardForm();
    closeDeleteSetModal();
  }

  /* ---- auto save draft (localStorage) ---- */

  function saveFcDraft() {
    if (fcEditingId) return; // không lưu draft khi đang sửa bộ có sẵn
    const draft = {
      title: document.getElementById("setTitle").value,
      description: document.getElementById("setDescription").value,
      category: document.getElementById("setCategory").value,
      cards: fcCards,
    };
    localStorage.setItem(FC_DRAFT_KEY, JSON.stringify(draft));
  }

  function loadFcDraft() {
    try {
      const raw = localStorage.getItem(FC_DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      document.getElementById("setTitle").value = draft.title || "";
      document.getElementById("setDescription").value = draft.description || "";
      document.getElementById("setCategory").value = draft.category || "Chemistry";
      fcCards = Array.isArray(draft.cards) ? draft.cards : [];
    } catch (e) {
      fcCards = [];
    }
  }

  function clearFcDraft() {
    localStorage.removeItem(FC_DRAFT_KEY);
  }