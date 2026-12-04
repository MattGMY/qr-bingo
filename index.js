const url = new URL("magrille.html", window.location.href).href;
const animElements = document.querySelectorAll(".main, .bottom");
const bingoMain = document.getElementById("main-bingo");

const qrcode = new QRCode(document.getElementById("qrcode"), {
  text: url,
  width: 250,
  height: 250,
  colorDark: "#14003C",
  colorLight: "#ffffff",
  correctLevel: QRCode.CorrectLevel.H,
});

let stop = false;
let started = false;

// ---- Firework ---- //
function fire() {
  const duration = 15 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      clearInterval(interval);
      return;
    }

    const particleCount = 50 * (timeLeft / duration);

    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
    });
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
    });
  }, 250);
}

if (typeof firebaseConfig !== "undefined") {
  firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();

  db.collection("popupEvents")
    .doc("popupState")
    .onSnapshot((doc) => {
      if (doc.exists) {
        const data = doc.data();
        if (data.showPopup) {
          fire();
          stop = true;
          db.collection("popupEvents").doc("popupState").update({
            showPopup: false,
          });
        }
      }
    });
} else {
  console.warn(
    "Missing firebase-config.js. Copy firebase-config.example.js to enable real-time Bingo notifications."
  );
}

function start() {
  if (started) return;
  started = true;

  for (let i = 0; i < animElements.length; i++) {
    animElements[i].classList.add("transi");
  }
  bingoMain.style.display = "flex";
  showNumbers();
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function showNumbers() {
  let counter = 0;
  const usedNumbers = [];

  const interval = setInterval(() => {
    if (counter >= 35 || stop) {
      clearInterval(interval);
      return;
    }

    let newNumber;
    do {
      newNumber = randomNumber(1, 35);
    } while (usedNumbers.includes(newNumber));

    usedNumbers.push(newNumber);

    const newNum = document.createElement("div");
    newNum.classList.add("number");

    const numContent = document.createElement("h1");
    numContent.textContent = newNumber;
    newNum.appendChild(numContent);

    bingoMain.appendChild(newNum);

    counter++;
  }, 3000);
}
