const cellule = document.querySelectorAll('td')

function randomNumber(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

cellule.forEach(cellule => {
    cellule.textContent = randomNumber(1, 99);
});