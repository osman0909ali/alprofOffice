import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
import {
  getFirestore,
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
current.innerHTML = new Date().getFullYear()
const firebaseConfig = {
  apiKey: "AIzaSyDWRyiXgiOUalE_leS00bKT_QWO5hrprFU",
  authDomain: "albrof-office.firebaseapp.com",
  projectId: "albrof-office",
  storageBucket: "albrof-office.firebasestorage.app",
  messagingSenderId: "541491956582",
  appId: "1:541491956582:web:caf92bb0f0f331f3fe96a7",
  measurementId: "G-7LK2J3ETJ4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

try {
  getAnalytics(app);
} catch {}

const scrollBtn = document.querySelector(".scroll");
if (scrollBtn) {
  window.addEventListener("scroll", () => {
    scrollBtn.classList.toggle("show", window.scrollY >= 150);
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const menuBtn = document.querySelector(".navbar-toggler");
const navMenu = document.querySelector(".navbar-nav");
if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

function createList(items) {
  const ul = document.createElement("ul");

  const listItems = Array.isArray(items)
    ? items
    : typeof items === "string" && items.trim() !== ""
      ? [items]
      : [];

  for (const item of listItems) {
    const li = document.createElement("li");
    li.textContent = String(item);
    ul.appendChild(li);
  }

  return ul;
}

function appendSectionWithList(container, headingText, items) {
  const isEmpty =
    !items ||
    (Array.isArray(items) && items.length === 0) ||
    (typeof items === "string" && items.trim() === "");

  if (isEmpty) return;

  const heading = document.createElement("p");
  heading.className = "card-text fw-b";
  heading.textContent = headingText;

  container.appendChild(heading);
  container.appendChild(createList(items));
}

function appendSectionText(container, headingText, value) {
  const text = Array.isArray(value)
    ? value.filter(Boolean).join(" - ")
    : String(value || "").trim();

  if (!text) return;

  const heading = document.createElement("p");
  heading.className = "card-text fw-b";
  heading.textContent = headingText;

  const content = document.createElement("p");
  content.className = "card-text";
  content.textContent = text;

  container.append(heading, content);
}

const STATUS_CONFIG = {
  open: { label: "فاتحة حاليا", className: "bg-success text-white" },
  soon: { label: "قريبا", className: "bg-warning text-dark" },
  closed: { label: "مغلقة", className: "bg-danger text-white" }
};

function getStatusInfo(rawStatus) {
  const key = String(rawStatus || "open").trim().toLowerCase();
  return STATUS_CONFIG[key] || STATUS_CONFIG.open;
}

// buildScholarshipCard
function buildScholarshipCard(id, data = {}) {
  const card = document.createElement("div");
  card.className = "card scholarship-card";
  card.dataset.id = id;

  const img = document.createElement("img");
  img.src = data.image || "imgs/isdb.jpeg";
  img.className = "card-img-top";
  img.alt = data.title || "منحة ممولة بالكامل";

  const info = document.createElement("div");
  info.className = "info";

  const title = document.createElement("h5");
  title.className = "card-title";
  title.textContent = data.title || "منحة دراسية";

  const statusInfo = getStatusInfo(data.status);
  const statusEl = document.createElement("p");
  statusEl.className = `available ${statusInfo.className}`;
  statusEl.textContent = statusInfo.label;

  const countryLabel = document.createElement("p");
  countryLabel.className = "card-text fw-b";
  countryLabel.textContent = "الدول المتاحة للتقديم:";

  const countryValue = document.createElement("p");
  countryValue.className = "card-text";
  countryValue.textContent = "جميع دول العالم";

  const beclarLabel = document.createElement("p");
  beclarLabel.className = "card-text fw-b";
  beclarLabel.textContent = "التخصصات المتاحة:";

  const beclarValue = document.createElement("p");
  beclarValue.className = "card-text";
  beclarValue.textContent = data.beclar || "معظم التخصصات متوفرة";

  const arrowBtn = document.createElement("p");
  arrowBtn.className = "arrow btn-outline-dark btn";
  arrowBtn.style.cursor = "pointer";
  arrowBtn.innerHTML = 'أقرا المزيد<i class="fa-solid fa-angles-down arr" style="cursor:pointer;padding:0 10px;"></i>';

  const disDiv = document.createElement("div");
  disDiv.className = "dis";

  appendSectionWithList(disDiv, "التمويل", data.benefits);
  appendSectionWithList(disDiv, "شروط التقديم :", data.requirements);
  appendSectionWithList(disDiv, "المستندات المطلوبة:", data.requiredDocuments);
  appendSectionText(disDiv, "نهاية التقديم:", data.deadline || "غير محدد");

  const waLink = document.createElement("a");
  waLink.href = "https://wa.me/249905743512";
  waLink.className = "btn btn-success apply";
  waLink.target = "_blank";
  waLink.rel = "noopener";
  waLink.innerHTML = 'قدم من خلال فريقنا المختص<i class="fa-brands fa-whatsapp me-2 fs-5"></i>';

  disDiv.appendChild(waLink);

  if (data.applyUrl) {
    const applyLink = document.createElement("a");
    applyLink.href = data.applyUrl;
    applyLink.className = "btn btn-dark text-left";
    applyLink.target = "_blank";
    applyLink.rel = "noopener";
    applyLink.textContent = "أو قدم بنفسك";
    disDiv.appendChild(applyLink);
  }

  info.append(
    title,
    statusEl,
    countryLabel,
    countryValue,
    beclarLabel,
    beclarValue,
    arrowBtn,
    disDiv
  );
  card.append(img, info);
  return card;
}

const scholarshipsContainer = document.querySelector(".cards-scholarships");

if (scholarshipsContainer) {
  const scholarshipsRef = collection(db, "scholarships");

  onSnapshot(
    scholarshipsRef,
    (snapshot) => {
      scholarshipsContainer.replaceChildren();

      if (snapshot.empty) {
        const empty = document.createElement("p");
        empty.className = "text-center my-4";
        empty.textContent = "لقد انقطع اتصالك بالانترنت";
        scholarshipsContainer.appendChild(empty);
        return;
      }

      const fragment = document.createDocumentFragment();
      snapshot.forEach((docSnap) => {
        fragment.appendChild(buildScholarshipCard(docSnap.id, docSnap.data()));
      });
      scholarshipsContainer.appendChild(fragment);
    },
    (error) => {
      console.error("Firestore error:", error);
      scholarshipsContainer.innerHTML =
        '<p class="text-center text-danger my-4">تعذر تحميل المنح حاليًا.</p>';
    }
  );

  scholarshipsContainer.addEventListener("click", (event) => {
    const btn = event.target.closest(".arrow");
    if (!btn) return;

    const card = btn.closest(".scholarship-card");
    const details = card?.querySelector(".dis");
    const icon = btn.querySelector(".arr");

    details?.classList.toggle("show");
    icon?.classList.toggle("rotated");
  });
}