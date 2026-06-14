const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");

// validasi languages
if (typeof languages === "undefined") {
  throw new Error("languages.js tidak ditemukan");
}

// init dropdown (anti double append)
function initLanguages() {
  sourceLang.innerHTML = "";
  targetLang.innerHTML = "";

  languages.forEach(lang => {
    const opt1 = document.createElement("option");
    opt1.value = lang.code;
    opt1.textContent = lang.name;

    const opt2 = document.createElement("option");
    opt2.value = lang.code;
    opt2.textContent = lang.name;

    sourceLang.appendChild(opt1);
    targetLang.appendChild(opt2);
  });

  sourceLang.value = "id";
  targetLang.value = "en";
}

initLanguages();

// swap language
swapBtn.addEventListener("click", () => {
  const temp = sourceLang.value;
  sourceLang.value = targetLang.value;
  targetLang.value = temp;

  triggerTranslate();
});

// debounce system
let debounceTimer = null;

// API translator (MyMemory - stabil untuk frontend)
async function translateText(text, from, to) {
  const url =
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;

  const res = await fetch(url);
  const data = await res.json();

  return data?.responseData?.translatedText || "";
}

// translate function utama
async function runTranslate() {
  const text = inputText.value.trim();

  if (!text) {
    outputText.value = "";
    return;
  }

  outputText.value = "Translating...";

  try {
    const result = await translateText(
      text,
      sourceLang.value,
      targetLang.value
    );

    outputText.value = result || "No result";
  } catch (err) {
    console.error(err);
    outputText.value = "Gagal translate";
  }
}

// auto translate (real-time)
function triggerTranslate() {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    runTranslate();
  }, 500);
}

// input listener (AUTO)
inputText.addEventListener("input", triggerTranslate);
sourceLang.addEventListener("change", triggerTranslate);
targetLang.addEventListener("change", triggerTranslate);

// copy
copyBtn.addEventListener("click", () => {
  const text = outputText.value;

  if (!text || text === "Translating...") return;

  navigator.clipboard.writeText(text);
});

// service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(err => console.error("SW gagal:", err));
  });
}