const cellules = document.querySelectorAll("td");
const button = document.getElementById("bingo");

let db = null;
if (typeof firebaseConfig !== "undefined") {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
} else {
  console.warn(
    "Missing firebase-config.js. Copy firebase-config.example.js to enable real-time Bingo notifications."
  );
}

document.addEventListener("DOMContentLoaded", () => {
  button.addEventListener("click", () => {
    if (!db) {
      alert("Firebase n'est pas configuré (ajoutez firebase-config.js).");
      return;
    }

    db.collection("popupEvents")
      .doc("popupState")
      .set({
        showPopup: true,
      })
      .then(() => {
        console.log("Victoire envoyée");
      })
      .catch((error) => {
        console.error("Error triggering popup: ", error);
      });
  });
});

function generateUniqueNumbers(count, min, max) {
  const pool = [];
  for (let n = min; n <= max; n++) {
    pool.push(n);
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

const gridNumbers = generateUniqueNumbers(cellules.length, 1, 35);

cellules.forEach((cellule, index) => {
  cellule.textContent = gridNumbers[index];

  cellule.addEventListener("click", () => {
    cellule.classList.toggle("clicked");
    checkAllClicked();
  });
});

function checkAllClicked() {
  const allClicked = Array.from(cellules).every((cellule) =>
    cellule.classList.contains("clicked")
  );
  button.style.display = allClicked ? "block" : "none";
}
