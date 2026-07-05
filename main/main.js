/* ============ PERIODIC TABLE: DATA ============ */
const CATEGORY_INFO = {
    alkali:        { label: "Kim loại kiềm",        color: "#d98c4a" },
    alkaline:      { label: "Kim loại kiềm thổ",    color: "#d4ad4a" },
    transition:    { label: "Kim loại chuyển tiếp", color: "#6fa39c" },
    lanthanide:    { label: "Họ Lantan",            color: "#a886c2" },
    actinide:      { label: "Họ Actini",            color: "#9c72b5" },
    post:          { label: "Kim loại khác",        color: "#8fae5e" },
    metalloid:     { label: "Á kim",                color: "#5fa890" },
    nonmetal:      { label: "Phi kim",              color: "#aab15a" },
    halogen:       { label: "Halogen",              color: "#c97a4d" },
    noble:         { label: "Khí hiếm",             color: "#7090bb" }
};

const ELEMENTS = [
    {z:1,sym:"H",name:"Hydrogen",mass:1.008,cat:"nonmetal",row:1,col:1},
    {z:2,sym:"He",name:"Helium",mass:4.0026,cat:"noble",row:1,col:18},
    {z:3,sym:"Li",name:"Lithium",mass:6.94,cat:"alkali",row:2,col:1},
    {z:4,sym:"Be",name:"Beryllium",mass:9.0122,cat:"alkaline",row:2,col:2},
    {z:5,sym:"B",name:"Boron",mass:10.81,cat:"metalloid",row:2,col:13},
    {z:6,sym:"C",name:"Carbon",mass:12.011,cat:"nonmetal",row:2,col:14},
    {z:7,sym:"N",name:"Nitrogen",mass:14.007,cat:"nonmetal",row:2,col:15},
    {z:8,sym:"O",name:"Oxygen",mass:15.999,cat:"nonmetal",row:2,col:16},
    {z:9,sym:"F",name:"Fluorine",mass:18.998,cat:"halogen",row:2,col:17},
    {z:10,sym:"Ne",name:"Neon",mass:20.180,cat:"noble",row:2,col:18},
    {z:11,sym:"Na",name:"Sodium",mass:22.990,cat:"alkali",row:3,col:1},
    {z:12,sym:"Mg",name:"Magnesium",mass:24.305,cat:"alkaline",row:3,col:2},
    {z:13,sym:"Al",name:"Aluminium",mass:26.982,cat:"post",row:3,col:13},
    {z:14,sym:"Si",name:"Silicon",mass:28.085,cat:"metalloid",row:3,col:14},
    {z:15,sym:"P",name:"Phosphorus",mass:30.974,cat:"nonmetal",row:3,col:15},
    {z:16,sym:"S",name:"Sulfur",mass:32.06,cat:"nonmetal",row:3,col:16},
    {z:17,sym:"Cl",name:"Chlorine",mass:35.45,cat:"halogen",row:3,col:17},
    {z:18,sym:"Ar",name:"Argon",mass:39.948,cat:"noble",row:3,col:18},
    {z:19,sym:"K",name:"Potassium",mass:39.098,cat:"alkali",row:4,col:1},
    {z:20,sym:"Ca",name:"Calcium",mass:40.078,cat:"alkaline",row:4,col:2},
    {z:21,sym:"Sc",name:"Scandium",mass:44.956,cat:"transition",row:4,col:3},
    {z:22,sym:"Ti",name:"Titanium",mass:47.867,cat:"transition",row:4,col:4},
    {z:23,sym:"V",name:"Vanadium",mass:50.942,cat:"transition",row:4,col:5},
    {z:24,sym:"Cr",name:"Chromium",mass:51.996,cat:"transition",row:4,col:6},
    {z:25,sym:"Mn",name:"Manganese",mass:54.938,cat:"transition",row:4,col:7},
    {z:26,sym:"Fe",name:"Iron",mass:55.845,cat:"transition",row:4,col:8},
    {z:27,sym:"Co",name:"Cobalt",mass:58.933,cat:"transition",row:4,col:9},
    {z:28,sym:"Ni",name:"Nickel",mass:58.693,cat:"transition",row:4,col:10},
    {z:29,sym:"Cu",name:"Copper",mass:63.546,cat:"transition",row:4,col:11},
    {z:30,sym:"Zn",name:"Zinc",mass:65.38,cat:"transition",row:4,col:12},
    {z:31,sym:"Ga",name:"Gallium",mass:69.723,cat:"post",row:4,col:13},
    {z:32,sym:"Ge",name:"Germanium",mass:72.630,cat:"metalloid",row:4,col:14},
    {z:33,sym:"As",name:"Arsenic",mass:74.922,cat:"metalloid",row:4,col:15},
    {z:34,sym:"Se",name:"Selenium",mass:78.971,cat:"nonmetal",row:4,col:16},
    {z:35,sym:"Br",name:"Bromine",mass:79.904,cat:"halogen",row:4,col:17},
    {z:36,sym:"Kr",name:"Krypton",mass:83.798,cat:"noble",row:4,col:18},
    {z:37,sym:"Rb",name:"Rubidium",mass:85.468,cat:"alkali",row:5,col:1},
    {z:38,sym:"Sr",name:"Strontium",mass:87.62,cat:"alkaline",row:5,col:2},
    {z:39,sym:"Y",name:"Yttrium",mass:88.906,cat:"transition",row:5,col:3},
    {z:40,sym:"Zr",name:"Zirconium",mass:91.224,cat:"transition",row:5,col:4},
    {z:41,sym:"Nb",name:"Niobium",mass:92.906,cat:"transition",row:5,col:5},
    {z:42,sym:"Mo",name:"Molybdenum",mass:95.95,cat:"transition",row:5,col:6},
    {z:43,sym:"Tc",name:"Technetium",mass:98,cat:"transition",row:5,col:7},
    {z:44,sym:"Ru",name:"Ruthenium",mass:101.07,cat:"transition",row:5,col:8},
    {z:45,sym:"Rh",name:"Rhodium",mass:102.91,cat:"transition",row:5,col:9},
    {z:46,sym:"Pd",name:"Palladium",mass:106.42,cat:"transition",row:5,col:10},
    {z:47,sym:"Ag",name:"Silver",mass:107.87,cat:"transition",row:5,col:11},
    {z:48,sym:"Cd",name:"Cadmium",mass:112.41,cat:"transition",row:5,col:12},
    {z:49,sym:"In",name:"Indium",mass:114.82,cat:"post",row:5,col:13},
    {z:50,sym:"Sn",name:"Tin",mass:118.71,cat:"post",row:5,col:14},
    {z:51,sym:"Sb",name:"Antimony",mass:121.76,cat:"metalloid",row:5,col:15},
    {z:52,sym:"Te",name:"Tellurium",mass:127.60,cat:"metalloid",row:5,col:16},
    {z:53,sym:"I",name:"Iodine",mass:126.90,cat:"halogen",row:5,col:17},
    {z:54,sym:"Xe",name:"Xenon",mass:131.29,cat:"noble",row:5,col:18},
    {z:55,sym:"Cs",name:"Caesium",mass:132.91,cat:"alkali",row:6,col:1},
    {z:56,sym:"Ba",name:"Barium",mass:137.33,cat:"alkaline",row:6,col:2},
    {z:57,sym:"La",name:"Lanthanum",mass:138.91,cat:"lanthanide",row:9,col:3},
    {z:58,sym:"Ce",name:"Cerium",mass:140.12,cat:"lanthanide",row:9,col:4},
    {z:59,sym:"Pr",name:"Praseodymium",mass:140.91,cat:"lanthanide",row:9,col:5},
    {z:60,sym:"Nd",name:"Neodymium",mass:144.24,cat:"lanthanide",row:9,col:6},
    {z:61,sym:"Pm",name:"Promethium",mass:145,cat:"lanthanide",row:9,col:7},
    {z:62,sym:"Sm",name:"Samarium",mass:150.36,cat:"lanthanide",row:9,col:8},
    {z:63,sym:"Eu",name:"Europium",mass:151.96,cat:"lanthanide",row:9,col:9},
    {z:64,sym:"Gd",name:"Gadolinium",mass:157.25,cat:"lanthanide",row:9,col:10},
    {z:65,sym:"Tb",name:"Terbium",mass:158.93,cat:"lanthanide",row:9,col:11},
    {z:66,sym:"Dy",name:"Dysprosium",mass:162.50,cat:"lanthanide",row:9,col:12},
    {z:67,sym:"Ho",name:"Holmium",mass:164.93,cat:"lanthanide",row:9,col:13},
    {z:68,sym:"Er",name:"Erbium",mass:167.26,cat:"lanthanide",row:9,col:14},
    {z:69,sym:"Tm",name:"Thulium",mass:168.93,cat:"lanthanide",row:9,col:15},
    {z:70,sym:"Yb",name:"Ytterbium",mass:173.05,cat:"lanthanide",row:9,col:16},
    {z:71,sym:"Lu",name:"Lutetium",mass:174.97,cat:"lanthanide",row:9,col:17},
    {z:72,sym:"Hf",name:"Hafnium",mass:178.49,cat:"transition",row:6,col:4},
    {z:73,sym:"Ta",name:"Tantalum",mass:180.95,cat:"transition",row:6,col:5},
    {z:74,sym:"W",name:"Tungsten",mass:183.84,cat:"transition",row:6,col:6},
    {z:75,sym:"Re",name:"Rhenium",mass:186.21,cat:"transition",row:6,col:7},
    {z:76,sym:"Os",name:"Osmium",mass:190.23,cat:"transition",row:6,col:8},
    {z:77,sym:"Ir",name:"Iridium",mass:192.22,cat:"transition",row:6,col:9},
    {z:78,sym:"Pt",name:"Platinum",mass:195.08,cat:"transition",row:6,col:10},
    {z:79,sym:"Au",name:"Gold",mass:196.97,cat:"transition",row:6,col:11},
    {z:80,sym:"Hg",name:"Mercury",mass:200.59,cat:"transition",row:6,col:12},
    {z:81,sym:"Tl",name:"Thallium",mass:204.38,cat:"post",row:6,col:13},
    {z:82,sym:"Pb",name:"Lead",mass:207.2,cat:"post",row:6,col:14},
    {z:83,sym:"Bi",name:"Bismuth",mass:208.98,cat:"post",row:6,col:15},
    {z:84,sym:"Po",name:"Polonium",mass:209,cat:"post",row:6,col:16},
    {z:85,sym:"At",name:"Astatine",mass:210,cat:"halogen",row:6,col:17},
    {z:86,sym:"Rn",name:"Radon",mass:222,cat:"noble",row:6,col:18},
    {z:87,sym:"Fr",name:"Francium",mass:223,cat:"alkali",row:7,col:1},
    {z:88,sym:"Ra",name:"Radium",mass:226,cat:"alkaline",row:7,col:2},
    {z:89,sym:"Ac",name:"Actinium",mass:227,cat:"actinide",row:10,col:3},
    {z:90,sym:"Th",name:"Thorium",mass:232.04,cat:"actinide",row:10,col:4},
    {z:91,sym:"Pa",name:"Protactinium",mass:231.04,cat:"actinide",row:10,col:5},
    {z:92,sym:"U",name:"Uranium",mass:238.03,cat:"actinide",row:10,col:6},
    {z:93,sym:"Np",name:"Neptunium",mass:237,cat:"actinide",row:10,col:7},
    {z:94,sym:"Pu",name:"Plutonium",mass:244,cat:"actinide",row:10,col:8},
    {z:95,sym:"Am",name:"Americium",mass:243,cat:"actinide",row:10,col:9},
    {z:96,sym:"Cm",name:"Curium",mass:247,cat:"actinide",row:10,col:10},
    {z:97,sym:"Bk",name:"Berkelium",mass:247,cat:"actinide",row:10,col:11},
    {z:98,sym:"Cf",name:"Californium",mass:251,cat:"actinide",row:10,col:12},
    {z:99,sym:"Es",name:"Einsteinium",mass:252,cat:"actinide",row:10,col:13},
    {z:100,sym:"Fm",name:"Fermium",mass:257,cat:"actinide",row:10,col:14},
    {z:101,sym:"Md",name:"Mendelevium",mass:258,cat:"actinide",row:10,col:15},
    {z:102,sym:"No",name:"Nobelium",mass:259,cat:"actinide",row:10,col:16},
    {z:103,sym:"Lr",name:"Lawrencium",mass:266,cat:"actinide",row:10,col:17},
    {z:104,sym:"Rf",name:"Rutherfordium",mass:267,cat:"transition",row:7,col:4},
    {z:105,sym:"Db",name:"Dubnium",mass:268,cat:"transition",row:7,col:5},
    {z:106,sym:"Sg",name:"Seaborgium",mass:269,cat:"transition",row:7,col:6},
    {z:107,sym:"Bh",name:"Bohrium",mass:270,cat:"transition",row:7,col:7},
    {z:108,sym:"Hs",name:"Hassium",mass:269,cat:"transition",row:7,col:8},
    {z:109,sym:"Mt",name:"Meitnerium",mass:278,cat:"transition",row:7,col:9},
    {z:110,sym:"Ds",name:"Darmstadtium",mass:281,cat:"transition",row:7,col:10},
    {z:111,sym:"Rg",name:"Roentgenium",mass:282,cat:"transition",row:7,col:11},
    {z:112,sym:"Cn",name:"Copernicium",mass:285,cat:"transition",row:7,col:12},
    {z:113,sym:"Nh",name:"Nihonium",mass:286,cat:"post",row:7,col:13},
    {z:114,sym:"Fl",name:"Flerovium",mass:289,cat:"post",row:7,col:14},
    {z:115,sym:"Mc",name:"Moscovium",mass:290,cat:"post",row:7,col:15},
    {z:116,sym:"Lv",name:"Livermorium",mass:293,cat:"post",row:7,col:16},
    {z:117,sym:"Ts",name:"Tennessine",mass:294,cat:"halogen",row:7,col:17},
    {z:118,sym:"Og",name:"Oganesson",mass:294,cat:"noble",row:7,col:18}
];

/* periodic render */
function renderPeriodicTable(){
    const grid = document.getElementById("periodicGrid");
    let html = "";

    ELEMENTS.forEach((el, idx) => {
        html += `
            <button class="element-cell cat-${el.cat}"
                style="grid-column:${el.col}; grid-row:${el.row}; --delay:${idx * 4}ms"
                data-z="${el.z}" data-sym="${el.sym.toLowerCase()}" data-name="${el.name.toLowerCase()}"
                onclick="openElementDetail(${el.z})">
                <span class="el-number">${el.z}</span>
                <span class="el-symbol">${el.sym}</span>
                <span class="el-mass">${el.mass}</span>
            </button>
        `;
    });

    grid.innerHTML = html;
}

function renderCategoryLegend(){
    const legend = document.getElementById("categoryLegend");
    let html = "";

    Object.entries(CATEGORY_INFO).forEach(([key, info]) => {
        html += `
            <button class="legend-item" data-cat="${key}" style="--cat-color:${info.color}" onclick="toggleCategoryFilter('${key}')">
                <span class="legend-dot"></span>${info.label}
            </button>
        `;
    });

    legend.innerHTML = html;
}

let activeCategory = null;

function toggleCategoryFilter(cat){
    const legendItems = document.querySelectorAll(".legend-item");
    const cells = document.querySelectorAll(".element-cell");

    if(activeCategory === cat){
        activeCategory = null;
        legendItems.forEach(li => li.classList.remove("active"));
        cells.forEach(c => c.classList.remove("dimmed", "lit"));
        return;
    }

    activeCategory = cat;
    legendItems.forEach(li => li.classList.toggle("active", li.dataset.cat === cat));
    cells.forEach(c => {
        const isMatch = c.classList.contains(`cat-${cat}`);
        c.classList.toggle("dimmed", !isMatch);
        c.classList.toggle("lit", isMatch);
    });
}

function setupElementSearch() {
    const input = document.getElementById("elementSearch");

    input.addEventListener("input", function () {
        const keyword = input.value.toLowerCase().trim();
        const cells = document.querySelectorAll(".element-cell");

        cells.forEach(function (cell) {
            const symbol = cell.dataset.sym;
            const name = cell.dataset.name;
            if (
                symbol.includes(keyword) ||
                name.includes(keyword)
            ) {
                cell.classList.add("matched");
                cell.classList.remove("dimmed");
            } else {
                cell.classList.remove("matched");
                cell.classList.add("dimmed");
            }
        });
    });
}

function openElementDetail(z){
    const el = ELEMENTS.find(e => e.z === z);
    if(!el) return;

    const info = CATEGORY_INFO[el.cat];

    document.getElementById("elementDetailContent").innerHTML = `
        <div class="element-detail-hero cat-${el.cat}">
            <span class="ed-number">${el.z}</span>
            <span class="ed-symbol">${el.sym}</span>
        </div>
        <div class="element-detail-info">
            <h2>${el.name}</h2>
            <span class="ed-category-badge" style="--cat-color:${info.color}">${info.label}</span>
            <div class="ed-stats">
                <div class="ed-stat">
                    <span class="ed-stat-label">Số hiệu nguyên tử</span>
                    <span class="ed-stat-value">${el.z}</span>
                </div>
                <div class="ed-stat">
                    <span class="ed-stat-label">Khối lượng nguyên tử</span>
                    <span class="ed-stat-value">${el.mass}</span>
                </div>
                <div class="ed-stat">
                    <span class="ed-stat-label">Ký hiệu hóa học</span>
                    <span class="ed-stat-value">${el.sym}</span>
                </div>
            </div>
        </div>
    `;

    document.getElementById("elementDetail").classList.add("show");
    openAtomViewer(el.z, info.color);
}

function closeElementDetail(){
    document.getElementById("elementDetail").classList.remove("show");
    closeAtomViewer();
}

renderPeriodicTable();
renderCategoryLegend();
setupElementSearch();

// homepage
const STUDY_TIPS = [
    "Học 20 phút mỗi ngày hiệu quả hơn nhồi nhét 5 giờ một lần.",
    "Thử tự giải thích lại kiến thức bằng lời của mình để nhớ lâu hơn.",
    "Flashcard hiệu quả nhất khi ôn lại đúng lúc gần quên.",
    "Liên hệ nguyên tố với vật quen thuộc giúp dễ nhớ hơn, ví dụ Sắt (Fe) có trong đinh, Đồng (Cu) có trong dây điện.",
    "Nghỉ 5 phút sau mỗi 25 phút học (kỹ thuật Pomodoro) giúp tăng tập trung.",
    "Vừa đọc vừa viết tay lại công thức sẽ nhớ lâu hơn là chỉ đọc.",
    "Tự đặt câu hỏi cho chính mình trước khi mở flashcard sẽ giúp nhớ sâu hơn."
];

function getDayOfYear(){
    const now = new Date();
    return Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
}

// ================================ username =============================

let currentUserDocRef = null;
let currentUsername = null;
const COLORS = ["#e07a5f","#81b29a","#3d8bfd","#cfa15c","#9d79bb","#d97a86"];

let authDone = false;

firebase.auth().onAuthStateChanged(async user => {
    if (authDone) return;
    authDone = true;

    if (!user) return;

    currentUserDocRef = firebase.firestore()
        .collection("users")
        .doc(user.uid);

    await loadUsername(user);

    setHomeGreeting();
    updateAIChatGreeting();
});

async function loadUsername(user){
    const overlay = document.getElementById("usernameModalOverlay");
    if (!overlay) return;

    try{
        const doc = await currentUserDocRef.get();
        if (doc.exists && doc.data().username){
            currentUsername = doc.data().username;
            return;
        }
        showUsernameModal();
    }catch(err){
        console.log(err);
        showUsernameModal();
    }
}

function showUsernameModal(){
    const overlay = document.getElementById("usernameModalOverlay");
    const input = document.getElementById("usernameInput");
    const btn = document.getElementById("usernameSubmitBtn");

    overlay.classList.add("show");
    input.focus();

    input.oninput = updatePreview;
    input.onkeydown = e => {
        if (e.key === "Enter"){
            submitUsername;
        } 
    };

    btn.onclick = submitUsername;
}

function updatePreview(){
    const value = document.getElementById("usernameInput").value.trim();
    const avatar = document.getElementById("usernameAvatarPreview");
    const btn = document.getElementById("usernameSubmitBtn");

    if (!value){
        avatar.textContent = "?";
        avatar.style.background = "";
        btn.disabled = true;
        return;
    }

    const colorIndex = value
        .split("")
        .reduce((a,b)=>a+b.charCodeAt(0),0)
        % COLORS.length;

    avatar.textContent = value[0].toUpperCase();
    avatar.style.background = COLORS[colorIndex];

    btn.disabled = value.length < 2;
}

// function submitUsername(){
//     console.log("submit ok");
//     console.log("docRef:", currentUserDocRef);
//     const value = document.getElementById("usernameInput").value.trim();

//     if (value.length < 2){
//         return;
//     }

//     saveUsername(value);
// }

function submitUsername(){
    const value = document.getElementById("usernameInput").value.trim();
    console.log('submitUsername: ', value)
    if(value.length < 2) return;
    saveUsername(value);
}

async function saveUsername(name){
    const btn = document.getElementById("usernameSubmitBtn");
    const label = btn.querySelector("span");
    const old = label.textContent;

    btn.disabled = true;
    label.textContent = "Đang lưu...";

    console.log('saveUserName')

    try{
        await currentUserDocRef.set(
            { username: name },
            { merge: true }
        );

        console.log('Name Test = ', name)
        currentUsername = name;
        document.getElementById("usernameModalOverlay").classList.remove("show");
        setHomeGreeting();
        updateAIChatGreeting();

    }catch(err){
        console.log(err);
        btn.disabled = false;
        label.textContent = old;
    }
}

function setHomeGreeting(){
    const el = document.getElementById("homeGreeting");
    if (!el) return;

    const h = new Date().getHours();

    let text = "Chào buổi tối";
    if (h < 11) text = "Chào buổi sáng";
    else if (h < 13) text = "Chào buổi trưa";
    else if (h < 18) text = "Chào buổi chiều";

    el.textContent = currentUsername
        ? `${text}, ${currentUsername} 👋`
        : `${text} 👋`;
}

/* ============ SETTINGS PAGE ============ */
let atomAutoRotateEnabled = true;

document.getElementById("settingAutoRotate")?.addEventListener("change", (e) => {
    atomAutoRotateEnabled = e.target.checked;
});

const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page-content');

navItems.forEach(item => {
    item.addEventListener('click', async () => {
        const target = item.dataset.page;
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        pages.forEach(p => p.classList.remove('active'));
        const targetPage = document.querySelector(`.page-content[data-page="${target}"]`);
        if(targetPage)
            targetPage.classList.add('active');
        if(target === "flashcard"){
            await loadFlashcards();
        }
        if(target === "home"){
            await loadHomeStats();
        }
        /* Update AI chat greeting & history list when navigating to chat */
        if(target === "ai-chat"){
            updateAIChatGreeting();
            renderHistoryList();
        }
    });
});

/* ============ GAME NAVIGATION ============ */
function startGameMode(mode){
    openGamePage(mode);
}

function openGamePage(mode){
    stopAllGameTimers();
    navItems.forEach(n => n.classList.remove('active'));
    document.querySelector('.nav-item[data-page="games"]').classList.add('active');
    pages.forEach(p => p.classList.remove('active'));
    document.querySelector(`.page-content[data-page="game-${mode}"]`).classList.add('active');

    if(mode === 'match') startMatchGame();
    if(mode === 'blast') startBlastGame();
    if(mode === 'block') startBlockGame();
}

function closeGamePage(){
    stopAllGameTimers();
    navItems.forEach(n => n.classList.remove('active'));
    document.querySelector('.nav-item[data-page="games"]').classList.add('active');
    pages.forEach(p => p.classList.remove('active'));
    document.querySelector('.page-content[data-page="games"]').classList.add('active');
}

function stopAllGameTimers(){
    if(matchTimerInterval) clearInterval(matchTimerInterval);
    if(blastTimerInterval) clearInterval(blastTimerInterval);
    if(blockFallTimeout) clearTimeout(blockFallTimeout);
}

/* ============ GAME: MATCH ============ */
let matchCards = [];
let matchFlippedIndices = [];
let matchMoves = 0;
let matchMatchedCount = 0;
let matchTimerInterval = null;
let matchStartTime = null;
let matchLocked = false;

function startMatchGame(){
    const pairCount = 8;
    const picked = [...ELEMENTS].sort(() => Math.random() - 0.5).slice(0, pairCount);
    let cards = [];
    picked.forEach(el => {
        cards.push({ id: `${el.z}-symbol`, elementZ: el.z, value: el.sym, cat: el.cat });
        cards.push({ id: `${el.z}-name`, elementZ: el.z, value: el.name, cat: el.cat });
    });
    cards = cards.sort(() => Math.random() - 0.5);
    matchCards = cards.map(c => ({ ...c, flipped: false, matched: false }));
    matchFlippedIndices = [];
    matchMoves = 0;
    matchMatchedCount = 0;
    matchLocked = false;
    matchStartTime = Date.now();

    document.getElementById("matchCompleteScreen").classList.remove("show");
    renderMatchGame();

    if(matchTimerInterval) clearInterval(matchTimerInterval);
    matchTimerInterval = setInterval(updateMatchTimer, 1000);
}

function renderMatchGame(){
    const grid = document.getElementById("matchGrid");
    grid.innerHTML = matchCards.map((c, i) => `
        <button class="match-card ${c.flipped || c.matched ? 'is-flipped' : ''} ${c.matched ? 'is-matched' : ''}" data-index="${i}" onclick="flipMatchCard(${i})">
            <div class="match-card-inner">
                <div class="match-card-back">?</div>
                <div class="match-card-front cat-${c.cat}">${c.value}</div>
            </div>
        </button>
    `).join("");
    document.getElementById("matchMoves").textContent = matchMoves;
    document.getElementById("matchPairs").textContent = `${matchMatchedCount} / ${matchCards.length / 2}`;
}

function flipMatchCard(index){
    if(matchLocked) return;
    const card = matchCards[index];
    if(card.flipped || card.matched) return;
    if(matchFlippedIndices.length === 2) return;

    card.flipped = true;
    matchFlippedIndices.push(index);
    renderMatchGame();

    if(matchFlippedIndices.length === 2){
        matchMoves++;
        const [i1, i2] = matchFlippedIndices;
        const c1 = matchCards[i1], c2 = matchCards[i2];

        if(c1.elementZ === c2.elementZ){
            c1.matched = true;
            c2.matched = true;
            matchMatchedCount++;
            matchFlippedIndices = [];
            renderMatchGame();
            if(matchMatchedCount === matchCards.length / 2){
                finishMatchGame();
            }
        } else {
            matchLocked = true;
            renderMatchGame();
            setTimeout(() => {
                c1.flipped = false;
                c2.flipped = false;
                matchFlippedIndices = [];
                matchLocked = false;
                renderMatchGame();
            }, 800);
        }
    } else {
        document.getElementById("matchMoves").textContent = matchMoves;
    }
}

function updateMatchTimer(){
    const elapsed = Math.floor((Date.now() - matchStartTime) / 1000);
    const m = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const s = (elapsed % 60).toString().padStart(2, '0');
    document.getElementById("matchTime").textContent = `${m}:${s}`;
}

function finishMatchGame(){
    clearInterval(matchTimerInterval);
    const elapsed = Math.floor((Date.now() - matchStartTime) / 1000);
    document.getElementById("matchCompleteStats").textContent = `Hoàn thành trong ${matchMoves} lượt, ${elapsed} giây!`;
    document.getElementById("matchCompleteScreen").classList.add("show");
}

/* ============ GAME: BLAST ============ */
let blastScore = 0;
let blastLives = 3;
let blastStreak = 0;
let blastCurrentElement = null;
let blastCurrentDirection = null;
let blastTimeLeft = 0;
let blastTimerInterval = null;
const BLAST_TIME_PER_Q = 8;

function startBlastGame(){
    blastScore = 0;
    blastLives = 3;
    blastStreak = 0;
    document.getElementById("blastGameOverScreen").classList.remove("show");
    updateBlastHUD();
    nextBlastQuestion();
}

function nextBlastQuestion(){
    if(blastTimerInterval) clearInterval(blastTimerInterval);

    blastCurrentElement = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    blastCurrentDirection = Math.random() < 0.5 ? 'symbolToName' : 'nameToSymbol';

    const prompt = blastCurrentDirection === 'symbolToName' ? blastCurrentElement.sym : blastCurrentElement.name;
    document.getElementById("blastPrompt").textContent = prompt;
    document.getElementById("blastPromptLabel").textContent =
        blastCurrentDirection === 'symbolToName' ? "Đây là nguyên tố nào?" : "Ký hiệu hóa học là gì?";

    const correct = blastCurrentDirection === 'symbolToName' ? blastCurrentElement.name : blastCurrentElement.sym;
    let pool = ELEMENTS.filter(e => e.z !== blastCurrentElement.z).sort(() => Math.random() - 0.5).slice(0, 3);
    let options = pool.map(e => blastCurrentDirection === 'symbolToName' ? e.name : e.sym);
    options.push(correct);
    options = options.sort(() => Math.random() - 0.5);

    document.getElementById("blastOptions").innerHTML = options.map(opt => `
        <button class="blast-option" data-value="${opt.replace(/"/g, '&quot;')}" onclick="answerBlast(this)">${opt}</button>
    `).join("");

    blastTimeLeft = BLAST_TIME_PER_Q;
    updateBlastTimerBar();
    blastTimerInterval = setInterval(() => {
        blastTimeLeft -= 0.1;
        updateBlastTimerBar();
        if(blastTimeLeft <= 0){
            clearInterval(blastTimerInterval);
            handleBlastWrong(null, correct);
        }
    }, 100);
}

function answerBlast(btn){
    clearInterval(blastTimerInterval);
    const value = btn.dataset.value;
    const correct = blastCurrentDirection === 'symbolToName' ? blastCurrentElement.name : blastCurrentElement.sym;
    if(value === correct){
        handleBlastCorrect(btn);
    } else {
        handleBlastWrong(btn, correct);
    }
}

function handleBlastCorrect(btn){
    blastStreak++;
    const bonus = Math.min(blastStreak, 5) * 2;
    blastScore += 10 + bonus;
    if(btn) btn.classList.add("is-correct");
    updateBlastHUD();
    setTimeout(() => nextBlastQuestion(), 500);
}

function handleBlastWrong(btn, correctValue){
    blastStreak = 0;
    blastLives--;
    if(btn) btn.classList.add("is-wrong");
    document.querySelectorAll(".blast-option").forEach(b => {
        if(b.dataset.value === correctValue) b.classList.add("is-correct");
    });
    updateBlastHUD();
    setTimeout(() => {
        if(blastLives <= 0) finishBlastGame();
        else nextBlastQuestion();
    }, 700);
}

function updateBlastHUD(){
    document.getElementById("blastScore").textContent = blastScore;
    document.getElementById("blastLives").textContent = "❤️".repeat(Math.max(blastLives, 0)) + "🖤".repeat(3 - Math.max(blastLives, 0));
    document.getElementById("blastStreak").textContent = blastStreak > 1 ? `🔥 x${blastStreak}` : "";
}

function updateBlastTimerBar(){
    const pct = Math.max(0, (blastTimeLeft / BLAST_TIME_PER_Q) * 100);
    document.getElementById("blastTimerBar").style.width = pct + "%";
}

function finishBlastGame(){
    document.getElementById("blastFinalScore").textContent = blastScore;
    document.getElementById("blastGameOverScreen").classList.add("show");
}

/* ============ GAME: BLOCK ============ */
let blockScore = 0;
let blockLives = 3;
let blockCurrentElement = null;
let blockFallTimeout = null;
const BLOCK_FALL_DURATION = 4500;
const BLOCK_GROUPS = {
    metal:      { cats: ["alkali", "alkaline", "transition", "post", "lanthanide", "actinide"] },
    nonmetal:   { cats: ["nonmetal", "halogen"] },
    noble:      { cats: ["noble"] },
    metalloid:  { cats: ["metalloid"] }
};

function getBlockGroup(cat){
    return Object.keys(BLOCK_GROUPS).find(g => BLOCK_GROUPS[g].cats.includes(cat));
}

function startBlockGame(){
    blockScore = 0;
    blockLives = 3;
    document.getElementById("blockGameOverScreen").classList.remove("show");
    updateBlockHUD();
    spawnBlockElement();
}

function spawnBlockElement(){
    blockCurrentElement = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    const card = document.getElementById("blockFallingCard");
    card.textContent = blockCurrentElement.sym;
    card.className = `block-falling-card cat-${blockCurrentElement.cat}`;
    card.style.transition = "none";
    card.style.top = "0%";

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            card.style.transition = `top ${BLOCK_FALL_DURATION}ms linear`;
            card.style.top = "100%";
        });
    });

    blockFallTimeout = setTimeout(handleBlockMiss, BLOCK_FALL_DURATION);
}

function answerBlock(group){
    if(!blockCurrentElement) return;
    clearTimeout(blockFallTimeout);

    const correctGroup = getBlockGroup(blockCurrentElement.cat);
    const binEl = document.querySelector(`.block-bin[data-group="${group}"]`);

    if(group === correctGroup){
        blockScore += 10;
        flashBlockBin(binEl, true);
    } else {
        blockLives--;
        flashBlockBin(binEl, false);
        flashBlockBin(document.querySelector(`.block-bin[data-group="${correctGroup}"]`), true);
    }

    updateBlockHUD();
    blockCurrentElement = null;

    setTimeout(() => {
        if(blockLives <= 0) finishBlockGame();
        else spawnBlockElement();
    }, 550);
}

function handleBlockMiss(){
    blockLives--;
    updateBlockHUD();
    const correctGroup = blockCurrentElement ? getBlockGroup(blockCurrentElement.cat) : null;
    if(correctGroup){
        flashBlockBin(document.querySelector(`.block-bin[data-group="${correctGroup}"]`), true);
    }
    blockCurrentElement = null;

    setTimeout(() => {
        if(blockLives <= 0) finishBlockGame();
        else spawnBlockElement();
    }, 450);
}

function flashBlockBin(binEl, correct){
    if(!binEl) return;
    binEl.classList.add(correct ? "is-correct" : "is-wrong");
    setTimeout(() => binEl.classList.remove("is-correct", "is-wrong"), 500);
}

function updateBlockHUD(){
    document.getElementById("blockScore").textContent = blockScore;
    document.getElementById("blockLives").textContent = "❤️".repeat(Math.max(blockLives, 0)) + "🖤".repeat(3 - Math.max(blockLives, 0));
}

function finishBlockGame(){
    document.getElementById("blockFinalScore").textContent = blockScore;
    document.getElementById("blockGameOverScreen").classList.add("show");
}

/* ============ GAMES SUBMENU ============ */
const gamesGroup = document.getElementById("gamesGroup");
const gamesNavItem = gamesGroup.querySelector(".nav-item");

gamesNavItem.addEventListener("click", (e) => {
    e.stopPropagation();
    gamesGroup.classList.toggle("pinned");
});

document.addEventListener("click", (e) => {
    if(gamesGroup.classList.contains("pinned") && !gamesGroup.contains(e.target)){
        gamesGroup.classList.remove("pinned");
    }
});

async function loadFlashcards(){
    const list = document.getElementById("flashcardList");
    const snapshot = await firebase.firestore()
        .collection("flashcards")
        .orderBy("createdAt","desc")
        .get();
    let html = "";

    if(snapshot.empty){
        list.innerHTML=`<h2>Chưa có bộ Flashcard nào.</h2>`;
        return;
    }

    const avatarColors = ["#e07a5f","#81b29a","#3d8bfd","#cfa15c","#9d79bb","#d97a86"];

    snapshot.forEach(doc=>{
        const data = doc.data();
        const trendBadge = data.recentStudiers
            ? `<div class="trend-badge">📈 ${data.recentStudiers} người học gần đây</div>`
            : "";
        const ratingHtml = data.rating
            ? `<span class="meta-rating">⭐ ${Number(data.rating).toFixed(1)}${data.ratingCount ? ` (${data.ratingCount})` : ""}</span>`
            : "";
        const authorName = data.authorName || "Quản trị viên";
        const initial = authorName.charAt(0).toUpperCase();
        const colorIndex = authorName.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % avatarColors.length;
        const avatarColor = avatarColors[colorIndex];
        const verifiedBadge = data.verified
            ? `<span class="verified-badge" title="Đã xác minh">✓</span>`
            : "";

        html += `
            <div class="set-card" onclick="openFlashcard('${doc.id}')">
                ${trendBadge}
                <h3>${data.title}</h3>
                <div class="set-card-meta">
                    <span class="meta-pill">${data.totalCards} thẻ</span>
                    ${ratingHtml}
                </div>
                ${data.description ? `<p>${data.description}</p>` : ""}
                <div class="set-card-footer">
                    <div class="set-author">
                        <span class="author-avatar" style="background:${avatarColor}">${initial}</span>
                        <span class="author-name">${authorName}</span>
                        ${verifiedBadge}
                    </div>
                    <button class="preview-btn" onclick="event.stopPropagation(); openFlashcard('${doc.id}')">Xem trước</button>
                </div>
            </div>
        `;
    });

    list.innerHTML = html;
}

/* ============ STUDY SESSION STATE ============ */
let studyCards = [];
let currentIndex = 0;
let isFlipped = false;
let knownCount = 0;
let learningCount = 0;
let cardStatus = [];

async function openFlashcard(id){
    const doc = await firebase.firestore().collection("flashcards").doc(id).get();
    const data = doc.data();

    document.getElementById("detailTitle").textContent = data.title;

    studyCards = (data.cards || []).slice();
    cardStatus = studyCards.map(() => null);
    currentIndex = 0;
    isFlipped = false;
    knownCount = 0;
    learningCount = 0;

    document.getElementById("studyStage").style.display = "flex";
    document.querySelector(".study-footer").style.display = "flex";
    document.getElementById("completionScreen").classList.remove("show");

    renderCard();
    updateStats();

    document.getElementById("flashcardDetail").classList.add("show");
    document.addEventListener("keydown", handleKeydown);
}

function renderCard(){
    if(studyCards.length === 0) return;
    const card = studyCards[currentIndex];

    document.getElementById("frontContent").innerHTML = `
        <div class="content-text">${card.front}</div>
        ${card.frontImage ? `<img src="${card.frontImage}">` : ""}
    `;
    document.getElementById("backContent").innerHTML = `
        <div class="content-text">${card.back}</div>
        ${card.backImage ? `<img src="${card.backImage}">` : ""}
    `;

    isFlipped = false;
    document.getElementById("flipCardInner").classList.remove("flipped");
    document.getElementById("cardCounter").textContent = `${currentIndex + 1} / ${studyCards.length}`;
    document.getElementById("progressFill").style.width = `${((currentIndex + 1) / studyCards.length) * 100}%`;
    document.getElementById("prevBtn").disabled = currentIndex === 0;
    document.getElementById("nextBtn").disabled = currentIndex === studyCards.length - 1;
}

function flipCard(){
    isFlipped = !isFlipped;
    document.getElementById("flipCardInner").classList.toggle("flipped", isFlipped);
}

function nextCard(){
    if(currentIndex < studyCards.length - 1){ currentIndex++; renderCard(); }
}

function prevCard(){
    if(currentIndex > 0){ currentIndex--; renderCard(); }
}

function markCard(event, status){
    event.stopPropagation();
    const prevStatus = cardStatus[currentIndex];
    if(prevStatus === "known") knownCount--;
    if(prevStatus === "learning") learningCount--;
    cardStatus[currentIndex] = status;
    if(status === "known") knownCount++;
    if(status === "learning") learningCount++;
    updateStats();
    setTimeout(() => {
        if(currentIndex < studyCards.length - 1) nextCard();
        else showCompletion();
    }, 280);
}

function updateStats(){
    document.getElementById("knownStat").textContent = `✓ ${knownCount}`;
    document.getElementById("learningStat").textContent = `↻ ${learningCount}`;
}

function showCompletion(){
    document.getElementById("studyStage").style.display = "none";
    document.querySelector(".study-footer").style.display = "none";
    document.getElementById("completionStats").textContent =
        `Bạn đã biết ${knownCount}/${studyCards.length} thẻ. Cần ôn lại ${learningCount} thẻ.`;
    document.getElementById("completionScreen").classList.add("show");
}

function restartStudy(){
    currentIndex = 0;
    knownCount = 0;
    learningCount = 0;
    cardStatus = studyCards.map(() => null);
    document.getElementById("studyStage").style.display = "flex";
    document.querySelector(".study-footer").style.display = "flex";
    document.getElementById("completionScreen").classList.remove("show");
    renderCard();
    updateStats();
}

function shuffleCards(){
    for(let i = studyCards.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [studyCards[i], studyCards[j]] = [studyCards[j], studyCards[i]];
        [cardStatus[i], cardStatus[j]] = [cardStatus[j], cardStatus[i]];
    }
    currentIndex = 0;
    renderCard();
}

function handleKeydown(e){
    if(!document.getElementById("flashcardDetail").classList.contains("show")) return;
    if(e.code === "Space" || e.code === "Enter"){ e.preventDefault(); flipCard(); }
    else if(e.code === "ArrowRight") nextCard();
    else if(e.code === "ArrowLeft") prevCard();
    else if(e.code === "Escape") closeFlashcard();
}

function closeFlashcard(){
    document.getElementById("flashcardDetail").classList.remove("show");
    document.removeEventListener("keydown", handleKeydown);
}

/* ====================== AI CHAT ====================== */

const OLLAMA_MODEL = "llama3.2";
const OLLAMA_API_URL = "http://127.0.0.1:11434/api/chat";
const CHAT_HISTORY_KEY = "studyos_chat_history";

/* DOM refs */
const aiChatBody      = document.getElementById("aiChatBody");
const aiChatEmpty     = document.getElementById("aiChatEmpty");
const aiChatMessages  = document.getElementById("aiChatMessages");
const aiChatInput     = document.getElementById("aiChatInput");
const aiSendBtn       = document.getElementById("aiSendBtn");
const aiNewChatBtn    = document.getElementById("aiNewChatBtn");
const aiSuggestions   = document.getElementById("aiSuggestions");

/* State */
let aiMessages    = [];
let chatHistory   = [];   /* [{ id, title, timestamp, messages }] */
let currentChatId = null;

/* ---- Helpers ---- */
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function formatText(text) {
    let s = escapeHtml(text);
    s = s.replace(/```([\s\S]*?)```/g, (_, code) => `<pre class="ai-code-block">${code.trim()}</pre>`);
    s = s.replace(/`([^`]+)`/g, '<span class="ai-inline-code">$1</span>');
    s = s.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\n/g, "<br>");
    return s;
}

function scrollToBottom() {
    aiChatBody.scrollTop = aiChatBody.scrollHeight;
}

function setEmptyState(show) {
    if (aiChatEmpty) aiChatEmpty.style.display = show ? "flex" : "none";
}

function updateSendBtn() {
    aiSendBtn.disabled = !aiChatInput.value.trim();
}

function autoResizeInput() {
    aiChatInput.style.height = "auto";
    const newHeight = Math.min(aiChatInput.scrollHeight, 160);
    aiChatInput.style.height = newHeight + "px";
    /* Chỉ cho scroll khi đã đạt max-height, còn lại ẩn hoàn toàn */
    aiChatInput.style.overflowY = newHeight >= 160 ? "auto" : "hidden";
}

/* ---- Greeting in empty state ---- */
function updateAIChatGreeting() {
    const greetingEl = document.getElementById("aiEmptyGreeting");
    const subtitleEl = document.getElementById("aiEmptySubtitle");
    if (!greetingEl) return;

    const hour = new Date().getHours();
    let timeGreet;
    if (hour < 11)      timeGreet = "Chào buổi sáng";
    else if (hour < 13) timeGreet = "Chào buổi trưa";
    else if (hour < 18) timeGreet = "Chào buổi chiều";
    else                timeGreet = "Chào buổi tối";

    if (currentUsername && currentUsername !== "Khách") {
        greetingEl.textContent = `${timeGreet}, ${currentUsername} 👋`;
        if (subtitleEl) subtitleEl.textContent = "Chúc ngày tốt lành! Hỏi về bất kỳ chủ đề hóa học nào.";
    } else {
        greetingEl.textContent = "Tôi có thể giúp gì cho bạn?";
        if (subtitleEl) subtitleEl.textContent = "Hỏi về bất kỳ chủ đề hóa học nào — từ cấu tạo nguyên tử đến phản ứng phức tạp.";
    }
}

/* ---- Suggestions ---- */
const presetSuggestions = [
    "Sự khác nhau giữa liên kết ion và cộng hóa trị?",
    "Giải thích cấu tạo nguyên tử ngắn gọn.",
    "Kim loại kiềm là gì?",
    "Vì sao khí hiếm ít phản ứng?"
];

function renderSuggestions() {
    if (!aiSuggestions) return;
    aiSuggestions.innerHTML = "";
    presetSuggestions.forEach(text => {
        const btn = document.createElement("button");
        btn.className = "ai-suggestion-card";
        btn.type = "button";
        btn.textContent = text;
        btn.addEventListener("click", () => {
            aiChatInput.value = text;
            updateSendBtn();
            aiChatInput.focus();
        });
        aiSuggestions.appendChild(btn);
    });
}

/* ---- Chat history: localStorage ---- */
function loadChatHistoryFromStorage() {
    try {
        const raw = localStorage.getItem(CHAT_HISTORY_KEY);
        chatHistory = raw ? JSON.parse(raw) : [];
    } catch(e) {
        chatHistory = [];
    }
}

function saveChatHistoryToStorage() {
    try {
        localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(chatHistory));
    } catch(e) {
        console.error("Không lưu được lịch sử chat:", e);
    }
}

function saveCurrentConversation() {
    if (aiMessages.length === 0) return;

    const firstMsg = aiMessages[0].content;
    const title = firstMsg.length > 50 ? firstMsg.slice(0, 50) + "…" : firstMsg;

    if (currentChatId) {
        const idx = chatHistory.findIndex(c => c.id === currentChatId);
        if (idx !== -1) {
            chatHistory[idx].messages = aiMessages.slice();
            chatHistory[idx].title    = title;
        }
    } else {
        currentChatId = "chat_" + Date.now();
        chatHistory.unshift({
            id:        currentChatId,
            title:     title,
            timestamp: Date.now(),
            messages:  aiMessages.slice()
        });
        /* Keep at most 40 conversations */
        if (chatHistory.length > 40) chatHistory = chatHistory.slice(0, 40);
    }

    saveChatHistoryToStorage();
    renderHistoryList();
}

function renderHistoryList() {
    const list = document.getElementById("aiHistoryList");
    if (!list) return;

    if (chatHistory.length === 0) {
        list.innerHTML = '<p class="ai-history-empty-hint">Chưa có cuộc trò chuyện nào.</p>';
        return;
    }

    const now           = new Date();
    const todayStart    = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yestStart     = new Date(todayStart); yestStart.setDate(yestStart.getDate() - 1);
    const weekStart     = new Date(todayStart); weekStart.setDate(weekStart.getDate() - 7);

    const groups = [
        { label: "Hôm nay",    items: [] },
        { label: "Hôm qua",    items: [] },
        { label: "7 ngày qua", items: [] },
        { label: "Cũ hơn",     items: [] }
    ];

    chatHistory.forEach(chat => {
        const d = new Date(chat.timestamp);
        d.setHours(0, 0, 0, 0);
        if      (d >= todayStart) groups[0].items.push(chat);
        else if (d >= yestStart)  groups[1].items.push(chat);
        else if (d >= weekStart)  groups[2].items.push(chat);
        else                      groups[3].items.push(chat);
    });

    let html = "";
    groups.forEach(group => {
        if (group.items.length === 0) return;
        html += `<div class="ai-history-section-label">${group.label}</div>`;
        group.items.forEach(chat => {
            const active = chat.id === currentChatId ? " active" : "";
            html += `
                <div class="ai-history-item${active}" onclick="loadChatConversation('${chat.id}')">
                    <div class="ai-history-item-text">
                        <div class="ai-history-item-title">${escapeHtml(chat.title)}</div>
                    </div>
                    <button class="ai-history-item-del"
                        onclick="event.stopPropagation(); deleteChatConversation('${chat.id}')"
                        title="Xóa">×</button>
                </div>`;
        });
    });

    list.innerHTML = html;
}

function loadChatConversation(id) {
    const chat = chatHistory.find(c => c.id === id);
    if (!chat) return;

    currentChatId = id;
    aiMessages    = chat.messages.slice();

    aiChatMessages.innerHTML = "";
    setEmptyState(false);

    chat.messages.forEach(msg => {
        if      (msg.role === "user")      addUserMessage(msg.content);
        else if (msg.role === "assistant") addBotStaticMessage(msg.content);
    });

    renderHistoryList();
    scrollToBottom();
}

function deleteChatConversation(id) {
    chatHistory = chatHistory.filter(c => c.id !== id);
    saveChatHistoryToStorage();
    if (currentChatId === id) resetAIChat();
    else renderHistoryList();
}

/* ---- Message rendering ---- */
const BOT_AVATAR_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="12" cy="12" r="2"/>
        <ellipse cx="12" cy="12" rx="10" ry="4"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>
    </svg>`;

function addUserMessage(text) {
    const el = document.createElement("div");
    el.className = "ai-msg ai-msg-user";
    el.innerHTML = `<div class="ai-msg-bubble">${formatText(text)}</div>`;
    aiChatMessages.appendChild(el);
    scrollToBottom();
}

/* Render a bot reply without the typing animation — used for loading history */
function addBotStaticMessage(text) {
    const el = document.createElement("div");
    el.className = "ai-msg ai-msg-bot";
    el.innerHTML = `
        <div class="ai-msg-avatar">${BOT_AVATAR_SVG}</div>
        <div class="ai-msg-content">
            <div class="ai-msg-bubble">
                <div class="ai-msg-text">${formatText(text)}</div>
            </div>
            <button class="ai-copy-btn" type="button">Sao chép</button>
        </div>`;
    aiChatMessages.appendChild(el);

    const copyBtn = el.querySelector(".ai-copy-btn");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(text);
                copyBtn.textContent = "Đã sao chép";
                setTimeout(() => { copyBtn.textContent = "Sao chép"; }, 1200);
            } catch(e) {
                copyBtn.textContent = "Không sao chép được";
            }
        });
    }
}

/* Three-dot typing indicator — no white bubble background */
function addBotTypingMessage() {
    const el = document.createElement("div");
    el.className = "ai-msg ai-msg-bot";
    el.innerHTML = `
        <div class="ai-msg-avatar">${BOT_AVATAR_SVG}</div>
        <div class="ai-msg-content">
            <div class="ai-msg-bubble ai-bubble-typing">
                <div class="ai-typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        </div>`;
    aiChatMessages.appendChild(el);
    scrollToBottom();
    return el;
}

function addCopyButton(host, codeText) {
    const btn = document.createElement("button");
    btn.className = "ai-copy-btn";
    btn.type = "button";
    btn.textContent = "Sao chép";
    btn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(codeText);
            btn.textContent = "Đã sao chép";
            setTimeout(() => { btn.textContent = "Sao chép"; }, 1200);
        } catch(e) {
            btn.textContent = "Không sao chép được";
        }
    });
    host.appendChild(btn);
}

/* ---- Ollama API ---- */
async function askOllama(userText) {
    const res = await fetch(OLLAMA_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            model: OLLAMA_MODEL,
            stream: false,
            messages: [
                { role: "system", content: "Bạn là một trợ lý hóa học thông minh, trả lời tự nhiên, rõ ràng, ngắn gọn bằng tiếng Việt." },
                ...aiMessages,
                { role: "user", content: userText }
            ]
        })
    });

    const raw = await res.text();
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${raw}`);
    const data = JSON.parse(raw);
    return data?.message?.content || data?.response || "Không có phản hồi.";
}

/* ---- Send message ---- */
async function sendAIMessage() {
    const text = aiChatInput.value.trim();
    if (!text) return;

    setEmptyState(false);
    addUserMessage(text);
    aiMessages.push({ role: "user", content: text });

    aiChatInput.value = "";
    updateSendBtn();
    autoResizeInput();
    aiChatInput.disabled = true;
    aiSendBtn.disabled   = true;

    const typingEl = addBotTypingMessage();
    const bubble   = typingEl.querySelector(".ai-msg-bubble");

    try {
        const reply = await askOllama(text);

        /* Replace typing dots with actual reply */
        bubble.className = "ai-msg-bubble";
        bubble.innerHTML = `<div class="ai-msg-text">${formatText(reply)}</div>`;

        const host       = typingEl.querySelector(".ai-msg-content");
        const codeBlocks = bubble.querySelectorAll(".ai-code-block");
        if (codeBlocks.length) {
            codeBlocks.forEach(block => addCopyButton(host, block.textContent));
        } else {
            addCopyButton(host, reply);
        }

        aiMessages.push({ role: "assistant", content: reply });
        saveCurrentConversation();
    } catch (err) {
        console.error(err);
        bubble.className = "ai-msg-bubble";
        bubble.innerHTML = `<div class="ai-msg-text">
            Không kết nối được với Ollama. Hãy kiểm tra Ollama đang chạy trên máy của bạn
            (<code class="ai-inline-code">localhost:11434</code>) và thử lại.
        </div>`;
    } finally {
        aiChatInput.disabled = false;
        updateSendBtn();
        aiChatInput.focus();
        scrollToBottom();
    }
}

/* ---- Reset / new chat ---- */
function resetAIChat() {
    aiMessages    = [];
    currentChatId = null;
    aiChatMessages.innerHTML = "";
    setEmptyState(true);
    updateAIChatGreeting();
    renderSuggestions();
    aiChatInput.value = "";
    autoResizeInput();
    updateSendBtn();
    renderHistoryList();
}

/* ---- Sidebar toggle ---- */
const AI_SIDEBAR_KEY = "studyos_sidebar_open";
let sidebarOpen = localStorage.getItem(AI_SIDEBAR_KEY) !== "false";

function initSidebarToggle() {
    const sidebar = document.getElementById("aiHistorySidebar");
    const toggleBtn = document.getElementById("aiSidebarToggle");
    if (!sidebar || !toggleBtn) return;

    /* Restore saved state */
    if (!sidebarOpen) {
        sidebar.classList.add("collapsed");
    }
    updateSidebarToggleBtn();

    toggleBtn.addEventListener("click", function() {
        sidebarOpen = !sidebarOpen;
        sidebar.classList.toggle("collapsed", !sidebarOpen);
        localStorage.setItem(AI_SIDEBAR_KEY, sidebarOpen);
        updateSidebarToggleBtn();
    });
}

function updateSidebarToggleBtn() {
    const toggleBtn = document.getElementById("aiSidebarToggle");
    if (!toggleBtn) return;
    toggleBtn.classList.toggle("sidebar-is-open", sidebarOpen);
    toggleBtn.title = sidebarOpen ? "Ẩn lịch sử" : "Hiện lịch sử";
}

/* ---- Event listeners ---- */
aiSendBtn.addEventListener("click", sendAIMessage);

aiChatInput.addEventListener("input", () => {
    autoResizeInput();
    updateSendBtn();
});

aiChatInput.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendAIMessage();
    }
});

if (aiNewChatBtn) aiNewChatBtn.addEventListener("click", resetAIChat);

const aiNewChatSidebarBtn = document.getElementById("aiNewChatSidebarBtn");
if (aiNewChatSidebarBtn) aiNewChatSidebarBtn.addEventListener("click", resetAIChat);

/* ---- Init ---- */
loadChatHistoryFromStorage();
renderHistoryList();
renderSuggestions();
setEmptyState(true);
autoResizeInput();
updateSendBtn();
updateAIChatGreeting();
initSidebarToggle();