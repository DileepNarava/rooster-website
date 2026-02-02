/* ======================================================
   LOGIN LOGIC (INDEX PAGE)
====================================================== */
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const btnText = document.getElementById("btnText");
  const spinner = document.getElementById("spinner");

  btnText.innerText = "Signing In...";
  spinner.style.display = "inline-block";

  setTimeout(() => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid login details");
      btnText.innerText = "Sign In";
      spinner.style.display = "none";
    }
  }, 1200);
});

/* ======================================================
   NAVBAR / MOBILE
====================================================== */
function toggleMenu() {
  document.getElementById("navMenu")?.classList.toggle("show");
}

/* ======================================================
   BASIC ACTIONS
====================================================== */
function logout() {
  window.location.href = "index.html";
}

function toggleProfile() {
  document.getElementById("profilePanel")?.classList.toggle("show");
}

function closeModal() {
  document.getElementById("viewModal").style.display = "none";
}

/* ======================================================
   PASSWORD TOGGLE
====================================================== */
function togglePassword() {
  const pass = document.getElementById("password");
  const icon = document.querySelector(".toggle-pass");

  if (pass.type === "password") {
    pass.type = "text";
    icon.innerText = "🙈";
  } else {
    pass.type = "password";
    icon.innerText = "👁";
  }
}

/* ======================================================
   THEME TOGGLE
====================================================== */
function toggleTheme() {
  document.body.classList.toggle("light");
  const theme = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("theme", theme);

  document.querySelector(".theme-btn").innerText =
    theme === "light" ? "☀️" : "🌙";
}

window.onload = () => {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    document.querySelector(".theme-btn").innerText = "☀️";
  }
};

/* ======================================================
   CATEGORY DROPDOWN (CLICK BASED)
====================================================== */
function toggleCategory(e) {
  e.stopPropagation();
  document.getElementById("catMenu").classList.toggle("show");
}

document.addEventListener("click", () => {
  document.getElementById("catMenu")?.classList.remove("show");
});


document.addEventListener("click", () => {
  document.getElementById("catMenu")?.classList.remove("show");
});

/* ======================================================
   ROOSTER DATA
====================================================== */
const allData = [];
let filteredData = [];
let visibleCount = 0;
const LOAD_LIMIT = 15;

for (let i = 1; i <= 45; i++) {
  allData.push({
    name: `Rooster ${i}`,
    age: `${2 + (i % 6)} months`,
    breed:
      i % 5 === 0 ? "Aseel" :
      i % 5 === 1 ? "Kadaknath" :
      i % 5 === 2 ? "Country" :
      i % 5 === 3 ? "Giriraja" :
      "Vanaraja",
    price: `₹${2000 + i * 120} (approx)`,
    desc: "Healthy rooster with strong body and good maintenance.",
    image: `images/rooster-${(i % 6) + 1}.jpg`
  });
}

filteredData = [...allData];

/* ======================================================
   RENDER CARDS
====================================================== */
function renderCards(reset = false) {
  const container = document.getElementById("roosterCards");

  if (reset) {
    container.innerHTML = "";
    visibleCount = 0;
  }

  filteredData
    .slice(visibleCount, visibleCount + LOAD_LIMIT)
    .forEach((item, index) => {
      container.innerHTML += `
        <div class="card fade">
          <div class="img-box">
            <img src="${item.image}" alt="Rooster">
          </div>
          <h3>${item.name}</h3>
          <p><b>Age:</b> ${item.age}</p>
          <p><b>Breed:</b> ${item.breed}</p>
          <p><b>Price:</b> ${item.price}</p>
          <button onclick="viewMore(${visibleCount + index})">View More</button>
        </div>
      `;
    });

  visibleCount += LOAD_LIMIT;
}

function loadMore() {
  renderCards();
}

/* ======================================================
   MODAL
====================================================== */
function viewMore(index) {
  const item = filteredData[index];

  document.getElementById("modalData").innerHTML = `
    <h3>${item.name}</h3>
    <p><b>Age:</b> ${item.age}</p>
    <p><b>Breed:</b> ${item.breed}</p>
    <p><b>Price:</b> ${item.price}</p>
    <p>${item.desc}</p>
  `;

  document.getElementById("viewModal").style.display = "block";
}

/* ======================================================
   SEARCH & FILTERS
====================================================== */
function searchRooster(text) {
  const query = text.toLowerCase();
  filteredData = allData.filter(item =>
    item.name.toLowerCase().includes(query) ||
    item.breed.toLowerCase().includes(query) ||
    item.age.toLowerCase().includes(query)
  );
  renderCards(true);
}

function filterBreed(breed) {
  filteredData = allData.filter(item => item.breed === breed);
  renderCards(true);
}

/* ======================================================
   INITIAL LOAD
====================================================== */
renderCards(true);
