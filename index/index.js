// modal
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const forgotModal = document.getElementById("forgotModal");

const closeModal = () => {
  loginModal.classList.remove("show");
  registerModal.classList.remove("show");
  forgotModal.classList.remove("show");
};

function openForgot() {
  closeModal();
  forgotModal.classList.add("show");
}

function openLogin () {
  closeModal();
  loginModal.classList.add("show");
};

function openRegister () {
  closeModal();
  registerModal.classList.add("show");
};

[loginModal, registerModal, forgotModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});


// birthday

const monthSelect = document.getElementById("month");
const daySelect = document.getElementById("day");
const yearSelect = document.getElementById("year");

const teacherQuestion = document.getElementById("teacherQuestion");
const teacherCheckbox = document.getElementById("isTeacher");
const teacherToggle = document.getElementById("teacherCheckBox");

const currentYear = new Date().getFullYear();

// Month
for (let month = 1; month <= 12; month++) {
  monthSelect.insertAdjacentHTML(
    "beforeend",
    `<option value="${month}">Tháng ${month}</option>`
  );
}

// Day
for (let day = 1; day <= 31; day++) {
  daySelect.insertAdjacentHTML(
    "beforeend",
    `<option value="${day}">${day}</option>`
  );
}

// Year
for (let year = currentYear; year >= 1953; year--) {
  yearSelect.insertAdjacentHTML(
    "beforeend",
    `<option value="${year}">${year}</option>`
  );
}

yearSelect.addEventListener("change", () => {
  const age = currentYear - Number(yearSelect.value);
  const showTeacher = age > 20;
  teacherQuestion.style.display = showTeacher ? "block" : "none";
  if (!showTeacher) {
    teacherCheckbox.checked = false;
    teacherToggle.classList.remove("on");
  }
});

teacherToggle.addEventListener("click", () => {
  teacherCheckbox.checked = !teacherCheckbox.checked;
  teacherToggle.classList.toggle("on", teacherCheckbox.checked);
});


// ==================== carousel ====================

const featureWrap = document.querySelector(".feature-wrap");

document.getElementById("nextBtn").onclick = function () {
  featureWrap.scrollBy({
    left: 430,
    behavior: "smooth"
})};

document.getElementById("prevBtn").onclick = function () {
  featureWrap.scrollBy({
    left: -430,
    behavior: "smooth"
})};

function login() {
  const email = document.getElementById("emailLogin").value;
  const password = document.getElementById("passwordLogin").value;

  if (!email || !password) {
    alert("Vui lòng điền đầy đủ thông tin.");
    return;
  }

  firebase.auth()
    .signInWithEmailAndPassword(email, password)
    .then(async (res) => {
      const uid = res.user.uid;
      const doc = await firebase.firestore()
        .collection("users")
        .doc(uid)
        .get();
      if (!doc.exists) {
        alert("Không tìm thấy dữ liệu người dùng!");
        return;
      }
      const role = doc.data().role;
      if (role === "admin") {
        window.location.href = "../admin/admin.html";
      } else {
        window.location.href = "../main/main.html";
      }
    })
    .catch((error) => {
      alert(error.message);
    });
}

function resetPassword() {
  const email = document.getElementById("forgotEmail").value.trim();

  if (!email) {
    alert("Vui lòng nhập email.");
    return;
  }
  
  firebase.auth()
    .sendPasswordResetEmail(email)
    .then(() => {
      alert(
        "Đã gửi email đặt lại mật khẩu. Vui lòng kiểm tra hộp thư."
      );
      closeModal();
      loginModal.classList.add("show");
    })
    .catch((err) => {
      alert(err.message);
    });
}

function register() {
  const email = document.getElementById("emailRegister").value;
  const password = document.getElementById("passwordRegister").value;

  const day = document.getElementById("day").value;
  const month = document.getElementById("month").value;
  const year = document.getElementById("year").value;

  if (!day || !month || !year) {
    alert("Vui lòng chọn đầy đủ ngày sinh!");
    return;
  }

  const isTeacher = document.getElementById("isTeacher").checked;

  firebase.auth()
    .createUserWithEmailAndPassword(email, password)

    .then(async (res) => {
      await firebase.firestore()
        .collection("users")
        .doc(res.user.uid)
        .set({
          uid: res.user.uid,
          email: email,
          role: "user",
          birthday: `${day}/${month}/${year}`,
          isTeacher: isTeacher,
          createdAt:
            firebase.firestore.FieldValue.serverTimestamp()
        });
      closeModal();
      loginModal.classList.add("show");
    })

    .catch((err) => {
      alert(err.message);
    });
}

function loginGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  firebase.auth()
    .signInWithPopup(provider)

    .then(async (res) => {
      const user = res.user;
      const ref = firebase.firestore()
        .collection("users")
        .doc(user.uid);
      const doc = await ref.get();
      if (!doc.exists) {
        await ref.set({
          uid: user.uid,
          email: user.email,
          name: user.displayName || "",
          photo: user.photoURL || "",
          role: "user",
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
      window.location.href = "../main/main.html"
    })

    .catch((err) => {
      alert(err.message);
    });
}

function loginFacebook() {
  const provider = new firebase.auth.FacebookAuthProvider();

  firebase.auth()
      .signInWithPopup(provider)

      .then((res) => {
        console.log(res.user);
        window.location.href = '../main/main.html'
      })

      .catch((err) => {
        alert(err.code);
      });
}

function loginGithub() {
  const provider = new firebase.auth.GithubAuthProvider();

  firebase.auth()
    .signInWithPopup(provider)

    .then((res) => {
      console.log(res.user);
      const credential = res.credential;
      const token = credential.accessToken;
      console.log("GitHub Token:", token);
      window.location.href = '../main/main.html'
    })

    .catch((err) => {
      alert(err.message);
      console.log(err);
    });
}