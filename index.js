const url = window.location.href;

const qrcode = new QRCode(document.getElementById("qrcode"), {
  text: url,
  width: 300,
  height: 300,
  colorDark : "#000000",
  colorLight : "#ffffff",
  correctLevel : QRCode.CorrectLevel.H
});