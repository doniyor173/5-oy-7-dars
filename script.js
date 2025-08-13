const styleSelect = document.getElementById("styleSelect");
const postsLinkP = document.getElementById("postsLink");
const commentsLinkP = document.getElementById("commentsLink");
const albumsLinkP = document.getElementById("albumsLink");
const copyButtons = document.querySelectorAll(".copy-btn");
const toast = document.getElementById("toast");


const BASE = "https://jsonbek.uz/api";


const endpoints = {
  posts: "/posts",
  comments: "/comments",
  albums: "/albums",
};


function buildLink(endpoint, style) {
  
  return `${BASE}${endpoint}?style=${encodeURIComponent(style)}`;
}


function setAllLinks(style) {
  postsLinkP.textContent = buildLink(endpoints.posts, style);
  commentsLinkP.textContent = buildLink(endpoints.comments, style);
  albumsLinkP.textContent = buildLink(endpoints.albums, style);
}


async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
    
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast("Nusxalandi!");
  } catch (err) {
    showToast("Xatolik: nusxalab bo'lmadi");
    console.error("copy failed", err);
  }
}

let toastTimeout = null;
function showToast(msg = "Nusxalandi!") {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 1600);
}

styleSelect.addEventListener("change", (e) => {
  const value = e.target.value || "adventure";
  setAllLinks(value);
});


copyButtons.forEach((btn) => {
  btn.addEventListener("click", (ev) => {
    const targetId = btn.getAttribute("data-target");
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    const text = targetEl.textContent.trim();
    copyText(text);

    const old = btn.textContent;
    btn.textContent = " Nusxalandi";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = old;
      btn.disabled = false;
    }, 1200);
  });
});


document.addEventListener("DOMContentLoaded", () => {
  setAllLinks(styleSelect.value || "adventure");
});
