const url = "https://example.github.io/qr-bingo/magrille.html";

const qrcode = new QRCode(document.getElementById("qrcode"), {
  text: url,
  width: 250,
  height: 250,
  colorDark : "#14003C",
  colorLight : "#ffffff",
  correctLevel : QRCode.CorrectLevel.H
});