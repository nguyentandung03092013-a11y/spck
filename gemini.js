// CẤU HÌNH LIÊN KẾT FIREBASE CỦA BẠN
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "12345678",
  appId: "1:1234..."
};
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// --- KHỞI TẠO BIẾN TRẠNG THÁI (STATE) ---
let blastQuestions = [];
let blastEditingId = null;
let blastAllSets = [];

let blockBins = [];
let blockItems = [];
let blockEditingId = null;
let blockAllSets = [];

let matchPairsData = [];
let matchEditingId = null;
let matchAllSets = [];

let cardGamePairs = [];
let cardGameEditingId = null;
let cardGameAllSets = [];

// --- CHUYỂN ĐỔI TAB GIAO DIỆN ---
function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.menu-btn').forEach(b => b.classList.remove('active'));
  
  document.getElementById('tab-' + tabName)?.classList.add('active');
  event.currentTarget.classList.add('active');
}

function openModal(id) {
  document.getElementById(id)?.classList.add('active');
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
}

// KHỞI ĐỘNG HỆ THỐNG KHI TẢI TRANG SẴN SÀNG
window.onload = function() {
  initGameEvents();
  listenToAllGames();
};

function initGameEvents() {
  // Lắng nghe nút mở các Modal Builder
  document.getElementById("openBlastBuilderBtn")?.addEventListener("click", () => { resetBlastForm(); openModal("blastBuilderModal"); });
  document.getElementById("openBlockBuilderBtn")?.addEventListener("click", () => { resetBlockForm(); openModal("blockBuilderModal"); });
  document.getElementById("openMatchBuilderBtn")?.addEventListener("click", () => { resetMatchForm(); openModal("matchBuilderModal"); });
  document.getElementById("openCardGameBuilderBtn")?.addEventListener("click", () => { resetCardGameForm(); openModal("cardGameBuilderModal"); });

  // Lắng nghe đóng Modal Builder
  document.getElementById("closeBlastBuilderBtn")?.addEventListener("click", () => closeModal("blastBuilderModal"));
  document.getElementById("closeBlockBuilderBtn")?.addEventListener("click", () => closeModal("blockBuilderModal"));
  document.getElementById("closeMatchBuilderBtn")?.addEventListener("click", () => closeModal("matchBuilderModal"));
  document.getElementById("closeCardGameBuilderBtn")?.addEventListener("click", () => closeModal("cardGameBuilderModal"));

  // Nút thêm phần tử con bên trong Form
  document.getElementById("addBlastQuestionBtn")?.addEventListener("click", addBlastQuestion);
  document.getElementById("addBlockBinBtn")?.addEventListener("click", () => addBlockBin("Nhóm mới"));
  document.getElementById("addBlockItemBtn")?.addEventListener("click", addBlockItem);
  document.getElementById("addMatchPairBtn")?.addEventListener("click", addMatchPair);
  document.getElementById("addCardGamePairBtn")?.addEventListener("click", addCardGamePair);

  // Nút Lưu lên dữ liệu DB
  document.getElementById("saveBlastSetBtn")?.addEventListener("click", saveBlastSet);
  document.getElementById("saveBlockSetBtn")?.addEventListener("click", saveBlockSet);
  document.getElementById("saveMatchSetBtn")?.addEventListener("click", saveMatchSet);
  document.getElementById("saveCardGameSetBtn")?.addEventListener("click", saveCardGameSet);

  // Ô tìm kiếm lọc dữ liệu thời gian thực
  document.getElementById("blastSetsSearch")?.addEventListener("input", renderBlastSetsList);
  document.getElementById("blockSetsSearch")?.addEventListener("input", renderBlockSetsList);
  document.getElementById("matchSetsSearch")?.addEventListener("input", renderMatchSetsList);
  document.getElementById("cardGameSetsSearch")?.addEventListener("input", renderCardGameSetsList);
}

// --- LOGIC XỬ LÝ GAME 1: BLAST ---
function resetBlastForm() {
  blastEditingId = null;
  if (document.getElementById("blastSetTitle")) document.getElementById("blastSetTitle").value = "";
  if (document.getElementById("blastSetDescription")) document.getElementById("blastSetDescription").value = "";
  blastQuestions = [];
  addBlastQuestion();
}

function addBlastQuestion() {
  blastQuestions.push({ prompt: "", options: ["", "", "", ""], correctIndex: 0 });
  renderBlastQuestions();
}

function renderBlastQuestions() {
  const wrap = document.getElementById("blastQuestionsList");
  if (!wrap) return;
  wrap.innerHTML = blastQuestions.map((q, i) => `
    <div class="card-item">
      <h6>Câu hỏi số ${i + 1}</h6>
      <input type="text" value="${q.prompt}" placeholder="Nội dung câu hỏi..." oninput="blastQuestions[${i}].prompt = this.value">
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
        ${q.options.map((opt, oi) => `
          <div>
            <input type="radio" name="correct_${i}" ${q.correctIndex === oi ? 'checked' : ''} onchange="blastQuestions[${i}].correctIndex = ${oi}">
            <input type="text" value="${opt}" placeholder="Đáp án ${oi+1}" oninput="blastQuestions[${i}].options[${oi}] = this.value">
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

async function saveBlastSet() {
  const title = document.getElementById("blastSetTitle")?.value || "Chưa đặt tên";
  const desc = document.getElementById("blastSetDescription")?.value || "";
  const payload = { title, description: desc, questions: blastQuestions, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
  
  if (blastEditingId) {
    await db.collection("gameBlast").doc(blastEditingId).update(payload);
  } else {
    await db.collection("gameBlast").add(payload);
  }
  closeModal("blastBuilderModal");
}

function listenToAllGames() {
  // Lắng nghe Blast
  db.collection("gameBlast").orderBy("createdAt", "desc").onSnapshot(snap => {
    blastAllSets = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderBlastSetsList();
  });
  // Lắng nghe Block
  db.collection("gameBlock").orderBy("createdAt", "desc").onSnapshot(snap => {
    blockAllSets = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderBlockSetsList();
  });
  // Lắng nghe Match
  db.collection("gameMatch").orderBy("createdAt", "desc").onSnapshot(snap => {
    matchAllSets = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderMatchSetsList();
  });
  // Lắng nghe Card
  db.collection("gameCard").orderBy("createdAt", "desc").onSnapshot(snap => {
    cardGameAllSets = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderCardGameSetsList();
  });
}

function renderBlastSetsList() {
  const keyword = document.getElementById("blastSetsSearch")?.value.toLowerCase() || "";
  const list = blastAllSets.filter(s => s.title.toLowerCase().includes(keyword));
  const wrap = document.getElementById("blastSetsList");
  if (!wrap) return;

  wrap.innerHTML = list.map(s => `
    <div class="game-item-row">
      <span>🚀 <strong>${s.title}</strong> (${s.questions?.length || 0} câu)</span>
      <div>
        <button class="btn-sec" onclick="editBlastSet('${s.id}')">Sửa</button>
        <button class="btn-sec" style="color:red;" onclick="deleteGame('gameBlast', '${s.id}')">Xóa</button>
      </div>
    </div>
  `).join("");
}

function editBlastSet(id) {
  const set = blastAllSets.find(s => s.id === id);
  if (!set) return;
  blastEditingId = id;
  document.getElementById("blastSetTitle").value = set.title || "";
  document.getElementById("blastSetDescription").value = set.description || "";
  blastQuestions = JSON.parse(JSON.stringify(set.questions || []));
  renderBlastQuestions();
  openModal("blastBuilderModal");
}

// --- LOGIC XỬ LÝ GAME 2: BLOCK ---
function resetBlockForm() {
  blockEditingId = null;
  document.getElementById("blockSetTitle").value = "";
  document.getElementById("blockSetDescription").value = "";
  blockBins = []; blockItems = [];
  addBlockBin("Nhóm A"); addBlockBin("Nhóm B");
  addBlockItem();
}

function addBlockBin(name) {
  const binId = "b_" + Date.now() + Math.random().toString(36).substr(2, 5);
  blockBins.push({ id: binId, label: name });
  renderBlockBins();
  renderBlockItems();
}

function renderBlockBins() {
  const wrap = document.getElementById("blockBinsList");
  if (!wrap) return;
  wrap.innerHTML = blockBins.map((b, i) => `
    <div style="display:inline-block; margin-right:10px;">
      <input type="text" style="width:120px;" value="${b.label}" oninput="blockBins[${i}].label = this.value; updateAllSelectOptions();">
    </div>
  `).join("");
}

function updateAllSelectOptions() {
  document.querySelectorAll(".bin-select").forEach(select => {
    const idx = select.dataset.idx;
    const currentVal = blockItems[idx].binId;
    select.innerHTML = blockBins.map(b => `<option value="${b.id}" ${b.id === currentVal ? 'selected' : ''}>${b.label}</option>`).join("");
  });
}

function addBlockItem() {
  blockItems.push({ text: "", binId: blockBins[0]?.id || "" });
  renderBlockItems();
}

function renderBlockItems() {
  const wrap = document.getElementById("blockItemsList");
  if (!wrap) return;
  wrap.innerHTML = blockItems.map((it, i) => `
    <div class="card-item" style="display:flex; gap:10px;">
      <input type="text" value="${it.text}" placeholder="Từ khóa phân loại..." oninput="blockItems[${i}].text = this.value" style="flex:1;">
      <select class="bin-select" data-idx="${i}" onchange="blockItems[${i}].binId = this.value" style="padding:10px; border-radius:6px;">
        ${blockBins.map(b => `<option value="${b.id}" ${b.id === it.binId ? 'selected' : ''}>${b.label}</option>`).join("")}
      </select>
    </div>
  `).join("");
}

async function saveBlockSet() {
  const title = document.getElementById("blockSetTitle")?.value || "Chưa đặt tên";
  const payload = { title, description: document.getElementById("blockSetDescription")?.value || "", bins: blockBins, items: blockItems, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
  if (blockEditingId) await db.collection("gameBlock").doc(blockEditingId).update(payload);
  else await db.collection("gameBlock").add(payload);
  closeModal("blockBuilderModal");
}

function renderBlockSetsList() {
  const keyword = document.getElementById("blockSetsSearch")?.value.toLowerCase() || "";
  const list = blockAllSets.filter(s => s.title.toLowerCase().includes(keyword));
  const wrap = document.getElementById("blockSetsList");
  if (!wrap) return;
  wrap.innerHTML = list.map(s => `
    <div class="game-item-row">
      <span>📦 <strong>${s.title}</strong> (${s.items?.length || 0} mục)</span>
      <div>
        <button class="btn-sec" onclick="editBlockSet('${s.id}')">Sửa</button>
        <button class="btn-sec" style="color:red;" onclick="deleteGame('gameBlock', '${s.id}')">Xóa</button>
      </div>
    </div>
  `).join("");
}

function editBlockSet(id) {
  const set = blockAllSets.find(s => s.id === id);
  if (!set) return;
  blockEditingId = id;
  document.getElementById("blockSetTitle").value = set.title;
  document.getElementById("blockSetDescription").value = set.description;
  blockBins = JSON.parse(JSON.stringify(set.bins || []));
  blockItems = JSON.parse(JSON.stringify(set.items || []));
  renderBlockBins();
  renderBlockItems();
  openModal("blockBuilderModal");
}

// --- LOGIC XỬ LÝ GAME 3: MATCH ---
function resetMatchForm() {
  matchEditingId = null;
  document.getElementById("matchSetTitle").value = "";
  document.getElementById("matchSetDescription").value = "";
  matchPairsData = [];
  addMatchPair();
}

function addMatchPair() {
  matchPairsData.push({ term: "", definition: "" });
  renderMatchPairs();
}

function renderMatchPairs() {
  const wrap = document.getElementById("matchPairsList");
  if (!wrap) return;
  wrap.innerHTML = matchPairsData.map((p, i) => `
    <div class="card-item" style="display:flex; gap:10px;">
      <input type="text" value="${p.term}" placeholder="Vế A..." oninput="matchPairsData[${i}].term = this.value">
      <input type="text" value="${p.definition}" placeholder="Vế B (đối ứng)..." oninput="matchPairsData[${i}].definition = this.value">
    </div>
  `).join("");
}

async function saveMatchSet() {
  const title = document.getElementById("matchSetTitle")?.value || "Chưa đặt tên";
  const payload = { title, description: document.getElementById("matchSetDescription")?.value || "", pairs: matchPairsData, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
  if (matchEditingId) await db.collection("gameMatch").doc(matchEditingId).update(payload);
  else await db.collection("gameMatch").add(payload);
  closeModal("matchBuilderModal");
}

function renderMatchSetsList() {
  const keyword = document.getElementById("matchSetsSearch")?.value.toLowerCase() || "";
  const list = matchAllSets.filter(s => s.title.toLowerCase().includes(keyword));
  const wrap = document.getElementById("matchSetsList");
  if (!wrap) return;
  wrap.innerHTML = list.map(s => `
    <div class="game-item-row">
      <span>🧩 <strong>${s.title}</strong> (${s.pairs?.length || 0} cặp)</span>
      <div>
        <button class="btn-sec" onclick="editMatchSet('${s.id}')">Sửa</button>
        <button class="btn-sec" style="color:red;" onclick="deleteGame('gameMatch', '${s.id}')">Xóa</button>
      </div>
    </div>
  `).join("");
}

function editMatchSet(id) {
  const set = matchAllSets.find(s => s.id === id);
  if (!set) return;
  matchEditingId = id;
  document.getElementById("matchSetTitle").value = set.title;
  document.getElementById("matchSetDescription").value = set.description;
  matchPairsData = JSON.parse(JSON.stringify(set.pairs || []));
  renderMatchPairs();
  openModal("matchBuilderModal");
}

// --- LOGIC XỬ LÝ GAME 4: CARD GAME ---
function resetCardGameForm() {
  cardGameEditingId = null;
  document.getElementById("cardGameSetTitle").value = "";
  document.getElementById("cardGameSetDescription").value = "";
  cardGamePairs = [];
  addCardGamePair();
}

function addCardGamePair() {
  cardGamePairs.push({ term: "", definition: "" });
  renderCardGamePairs();
}

function renderCardGamePairs() {
  const wrap = document.getElementById("cardGamePairsList");
  if (!wrap) return;
  wrap.innerHTML = cardGamePairs.map((p, i) => `
    <div class="card-item" style="display:flex; gap:10px;">
      <input type="text" value="${p.term}" placeholder="Thẻ mặt chữ A..." oninput="cardGamePairs[${i}].term = this.value">
      <input type="text" value="${p.definition}" placeholder="Thẻ vế khớp B..." oninput="cardGamePairs[${i}].definition = this.value">
    </div>
  `).join("");
}

async function saveCardGameSet() {
  const title = document.getElementById("cardGameSetTitle")?.value || "Chưa đặt tên";
  const payload = { title, description: document.getElementById("cardGameSetDescription")?.value || "", pairs: cardGamePairs, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
  if (cardGameEditingId) await db.collection("gameCard").doc(cardGameEditingId).update(payload);
  else await db.collection("gameCard").add(payload);
  closeModal("cardGameBuilderModal");
}

function renderCardGameSetsList() {
  const keyword = document.getElementById("cardGameSetsSearch")?.value.toLowerCase() || "";
  const list = cardGameAllSets.filter(s => s.title.toLowerCase().includes(keyword));
  const wrap = document.getElementById("cardGameSetsList");
  if (!wrap) return;
  wrap.innerHTML = list.map(s => `
    <div class="game-item-row">
      <span>🃏 <strong>${s.title}</strong> (${s.pairs?.length || 0} cặp bài)</span>
      <div>
        <button class="btn-sec" onclick="editCardGameSet('${s.id}')">Sửa</button>
        <button class="btn-sec" style="color:red;" onclick="deleteGame('gameCard', '${s.id}')">Xóa</button>
      </div>
    </div>
  `).join("");
}

function editCardGameSet(id) {
  const set = cardGameAllSets.find(s => s.id === id);
  if (!set) return;
  cardGameEditingId = id;
  document.getElementById("cardGameSetTitle").value = set.title;
  document.getElementById("cardGameSetDescription").value = set.description;
  cardGamePairs = JSON.parse(JSON.stringify(set.pairs || []));
  renderCardGamePairs();
  openModal("cardGameBuilderModal");
}

// --- HÀM XÓA CHUNG CHO TẤT CẢ CÁC GAME ---
async function deleteGame(collectionName, id) {
  if (confirm("Bạn có chắc chắn muốn xóa bộ game này không?")) {
    await db.collection(collectionName).doc(id).delete();
  }
}