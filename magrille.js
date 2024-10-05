const cellules = document.querySelectorAll('td')
const button = document.getElementById('bingo')

const firebaseConfig = {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
    measurementId: "YOUR_MEASUREMENT_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {
    button.addEventListener('click', () => {
        db.collection('popupEvents').doc('popupState').set({
            showPopup: true
        }).then(() => {
            console.log("Victoire envoyée");
        }).catch((error) => {
            console.error("Error triggering popup: ", error);
        });
    });
});


function randomNumber(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

cellules.forEach(cellule => {
    cellule.textContent = randomNumber(1, 35);

    cellule.addEventListener("click", (event) => {
        cellule.classList.toggle("clicked");
        checkAllClicked();
    });
});

function checkAllClicked(){
    let allClicked = true;
    cellules.forEach(cellule => {
        if (!cellule.classList.contains("clicked")) {
            allClicked = false;
            button.style.display = "none"
        }
    });

    if (allClicked) {
        button.style.display = "block"
    }
}
