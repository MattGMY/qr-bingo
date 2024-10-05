const url = "https://jsbingo.netlify.app/magrille";
const animElements = document.querySelectorAll(".main, .bottom")
const bingoMain = document.getElementById("main-bingo")

const qrcode = new QRCode(document.getElementById("qrcode"), {
  text: url,
  width: 250,
  height: 250,
  colorDark : "#14003C",
  colorLight : "#ffffff",
  correctLevel : QRCode.CorrectLevel.H
});

function start(){
  for (let i = 0; i < animElements.length; i++) {
    animElements[i].classList.add("transi");
    console.log(animElements[i]);
  }
  bingoMain.style.display = "flex"
  showNumbers()
}

function randomNumber(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function showNumbers(){
  let counter = 0;
  let usedNumbers = [];

  const interval = setInterval(() => {
    if (counter >= 35) {
      clearInterval(interval);
      return;
    }

    let newNumber;
    do {
      newNumber = randomNumber(1, 35)
    } while (usedNumbers.includes(newNumber));

    usedNumbers.push(newNumber)

    const newNum = document.createElement("div");
    newNum.classList.add("number");

    const numContent = document.createElement("h1");
    numContent.textContent = newNumber;
    newNum.appendChild(numContent);

    bingoMain.appendChild(newNum);

    counter++;
  }, 3000);
}

