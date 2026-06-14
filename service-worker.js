const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");

// populate dropdown
languages.forEach(lang => {
  sourceLang.innerHTML += `<option value="${lang.code}">${lang.name}</option>`;
  targetLang.innerHTML += `<option value="${lang.code}">${lang.name}</option>`;
});

// default
sourceLang.value = "id";
targetLang.value = "en";

// swap language
swapBtn.addEventListener("click", () => {
  const temp = sourceLang.value;
  sourceLang.value = targetLang.value;
  targetLang.value = temp;
});

// translate
translateBtn.addEventListener("click", async () => {
  const text = inputText.value.trim();
  if (!text) return;

  outputText.value = "Translating...";

  try {
    const response = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        q: text,
        source: sourceLang.value,
        target: targetLang.value,
        format: "text"
      })
    });

    if (!response.ok) throw new Error("API error");

    const data = await response.json();

    outputText.value = data.translatedText || "No result";
  } catch (err) {
    console.error(err);
    outputText.value = "Gagal translate (API error)";
  }
});

// copy
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(outputText.value || "");
  alert("Copied");
});

// service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js");
  });
}