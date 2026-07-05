/* ============ 3D ATOM MODEL VIEWER (Three.js) ============ */

/* Standard Madelung (Aufbau) subshell fill order: [n, capacity] */
const SUBSHELL_FILL_ORDER = [
    [1,2],[2,2],[2,6],[3,2],[3,6],[4,2],[3,10],[4,6],[5,2],
    [4,10],[5,6],[6,2],[4,14],[5,10],[6,6],[7,2],[5,14],[6,10],[7,6]
];

function getElectronShells(z){
    const totals = {};
    let remaining = z;
    for(const [n, cap] of SUBSHELL_FILL_ORDER){
        if(remaining <= 0) break;
        const fill = Math.min(cap, remaining);
        totals[n] = (totals[n] || 0) + fill;
        remaining -= fill;
    }
    const keys = Object.keys(totals).map(Number);
    const maxN = keys.length ? Math.max(...keys) : 1;
    const shells = [];
    for(let n = 1; n <= maxN; n++) shells.push(totals[n] || 0);
    return shells;
}

let atomScene, atomCamera, atomRenderer, atomGroup;
let shellGroups = [];
let atomAnimId = null;
let atomPaused = false;
let atomDragging = false;
let atomLastX = 0, atomLastY = 0;
let atomMinDist = 3.2;
let atomMaxDist = 22;
const ATOM_IDLE_SPIN = 0.0026;

function initAtomViewer(container){
    if(atomRenderer) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 360;

    atomScene = new THREE.Scene();
    atomCamera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    atomCamera.position.set(0, 0.35, 7.2);

    atomRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    atomRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    atomRenderer.setSize(width, height);
    container.appendChild(atomRenderer.domElement);

    atomScene.add(new THREE.AmbientLight(0xffffff, 0.7));

    const key = new THREE.PointLight(0xffffff, 1.1);
    key.position.set(4, 5, 6);
    atomScene.add(key);

    const fill = new THREE.PointLight(0xffffff, 0.35);
    fill.position.set(-5, -3, 4);
    atomScene.add(fill);

    atomGroup = new THREE.Group();
    atomScene.add(atomGroup);

    setupAtomDragControls(container);
}

function setupAtomDragControls(container){
    const onDown = (e) => {
        atomDragging = true;
        const p = e.touches ? e.touches[0] : e;
        atomLastX = p.clientX;
        atomLastY = p.clientY;
        container.style.cursor = "grabbing";
    };
    const onMove = (e) => {
        if(!atomDragging) return;
        const p = e.touches ? e.touches[0] : e;
        const dx = p.clientX - atomLastX;
        const dy = p.clientY - atomLastY;
        atomLastX = p.clientX;
        atomLastY = p.clientY;
        atomGroup.rotation.y += dx * 0.0065;
        atomGroup.rotation.x += dy * 0.0065;
        atomGroup.rotation.x = Math.max(-1.2, Math.min(1.2, atomGroup.rotation.x));
    };
    const onUp = () => {
        atomDragging = false;
        container.style.cursor = "grab";
    };

    container.style.cursor = "grab";
    container.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    container.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);

    container.addEventListener("wheel", (e) => {
        e.preventDefault();
        zoomAtom(e.deltaY > 0 ? 1 : -1, 0.08);
    }, { passive: false });
}

function zoomAtom(direction, intensity){
    if(!atomCamera) return;
    const step = atomCamera.position.z * (intensity || 0.18);
    const next = atomCamera.position.z + direction * step;
    atomCamera.position.z = Math.max(atomMinDist, Math.min(atomMaxDist, next));
}

function buildAtomModel(z, color){
    shellGroups.forEach(g => atomGroup.remove(g));
    shellGroups = [];

    if(atomGroup.userData.nucleus){
        atomGroup.remove(atomGroup.userData.nucleus);
    }

    const nucleus = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 32, 32),
        new THREE.MeshStandardMaterial({
            color: color, roughness: 0.45, metalness: 0.05,
            emissive: color, emissiveIntensity: 0.28
        })
    );
    atomGroup.add(nucleus);
    atomGroup.userData.nucleus = nucleus;

    const shells = getElectronShells(z);

    shells.forEach((count, i) => {
        if(count <= 0) return;
        const radius = 1.25 + i * 0.66;

        const shellGroup = new THREE.Group();
        shellGroup.rotation.x = Math.PI / 2.3;
        shellGroup.rotation.z = i * 0.22;

        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(radius, 0.007, 8, 96),
            new THREE.MeshBasicMaterial({ color: 0xb9b3a4, transparent: true, opacity: 0.45 })
        );
        shellGroup.add(ring);

        const electronMat = new THREE.MeshStandardMaterial({
            color: 0x1c2f6e, roughness: 0.3, metalness: 0.3,
            emissive: 0x33459c, emissiveIntensity: 0.5
        });

        const electrons = [];
        for(let k = 0; k < count; k++){
            const e = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 20), electronMat);
            const angle = (k / count) * Math.PI * 2;
            e.userData.angle = angle;
            e.position.set(radius * Math.cos(angle), radius * Math.sin(angle), 0);
            shellGroup.add(e);
            electrons.push(e);
        }

        shellGroup.userData.electrons = electrons;
        shellGroup.userData.radius = radius;
        shellGroup.userData.speed = 0.013 / (i * 0.6 + 1);

        atomGroup.add(shellGroup);
        shellGroups.push(shellGroup);
    });

    const maxRadius = shells.length ? 1.25 + (shells.length - 1) * 0.66 : 0.42;
    fitCameraToRadius(maxRadius);
}

function fitCameraToRadius(maxRadius){
    const vFov = (atomCamera.fov * Math.PI) / 180;
    const distance = (maxRadius * 1.35) / Math.tan(vFov / 2);
    const clamped = Math.max(atomMinDist, Math.min(atomMaxDist, Math.max(distance, 4.2)));
    atomCamera.position.z = clamped;
}

function animateAtom(){
    atomAnimId = requestAnimationFrame(animateAtom);

    if(!atomPaused){
        shellGroups.forEach(g => {
            const speed = g.userData.speed;
            const r = g.userData.radius;
            g.userData.electrons.forEach(e => {
                e.userData.angle += speed;
                e.position.set(r * Math.cos(e.userData.angle), r * Math.sin(e.userData.angle), 0);
            });
        });

        if(!atomDragging && (typeof atomAutoRotateEnabled === "undefined" || atomAutoRotateEnabled)){
            atomGroup.rotation.y += ATOM_IDLE_SPIN;
        }
    }

    atomRenderer.render(atomScene, atomCamera);
}

function openAtomViewer(z, color){
    const container = document.getElementById("atomCanvas3D");
    if(!container || typeof THREE === "undefined") return;

    initAtomViewer(container);

    const width = container.clientWidth;
    const height = container.clientHeight;
    atomCamera.aspect = width / height;
    atomCamera.updateProjectionMatrix();
    atomRenderer.setSize(width, height);

    buildAtomModel(z, color);

    atomGroup.rotation.set(0, 0, 0);
    atomPaused = false;
    updateAtomPlayPauseIcon();

    if(atomAnimId === null){
        animateAtom();
    }
}

function closeAtomViewer(){
    if(atomAnimId !== null){
        cancelAnimationFrame(atomAnimId);
        atomAnimId = null;
    }
}

function toggleAtomAnimation(){
    atomPaused = !atomPaused;
    updateAtomPlayPauseIcon();
}

function updateAtomPlayPauseIcon(){
    const btn = document.getElementById("atomPlayPauseBtn");
    if(btn) btn.textContent = atomPaused ? "▶" : "⏸";
}