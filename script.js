const output = document.getElementById("output");
const btn = document.getElementById("surpriseBtn");
const finalMsg = document.getElementById("finalMessage");

const lines = [
  "$ booting system...",
  "$ loading personality module...",
  "✔ humor.dll loaded",
  "✔ emotions.dll loaded",
  "",
  "$ authenticating user...",
  "✔ Access granted",
  "",
  "Salam Qasim 👋",
  "Today is not an ordinary day.",
  "",
  "$ checking calendar...",
  "✔ Birthday detected 🎉",
  "",
  "Running birthday_protocol_v2.0...",
  "",
  "$ analyzing personality...",
  "✔ Funny ✔ Sharp ✔ Legendary",
  "",
  "$ loading memories...",
  "• Logo ko apni natkhat harkato say cherna",
  "• Achae achao ko unki nani yad dilana",
  "• Har time fun or apni funkari ko non-stop rakhna",
  "",
  "$ compiling wishes...",
  "✔ Compilation successful",
  "",
  "======================================",
  "🎂 HAPPY BIRTHDAY, QASIM 🎂",
  "",
  "You’re not just getting older,",
  "you’re getting more valuable.",
  "",
  "Thanks for being the kind with your mom Zara",
  "who makes life lighter.",
  "",
  "System message:",
  "You matter more than you know ❤️",
  "======================================",
  "",
  "$ run surprise"
];

let lineIndex = 0;
let charIndex = 0;

function typeLine() {
  if (lineIndex >= lines.length) {
    setTimeout(() => {
      btn.classList.remove("hidden");
    }, 800);
    return;
  }

  let currentLine = lines[lineIndex];
  let lineEl = document.createElement("div");
  lineEl.className = "line";
  output.appendChild(lineEl);

  function typeChar() {
    if (charIndex < currentLine.length) {
      lineEl.textContent += currentLine.charAt(charIndex);
      charIndex++;
      setTimeout(typeChar, 40);
    } else {
      charIndex = 0;
      lineIndex++;
      setTimeout(typeLine, 300);
    }
    output.parentElement.scrollTop = output.parentElement.scrollHeight;
  }

  typeChar();
}

btn.addEventListener("click", () => {
  document.querySelector(".terminal").style.display = "none";
  btn.style.display = "none";
  finalMsg.classList.remove("hidden");
});

typeLine();
