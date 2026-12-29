let speed = 20;
let scale = 0.13;
let canvas;
let ctx;
let logoColor;

let dvd = {
  x: 200,
  y: 300,
  xspeed: 4,
  yspeed: 4,
  img: new Image(),
};

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  // Keep logo on-screen after resize
  var w = dvd.img.width * scale || 80;
  var h = dvd.img.height * scale || 40;
  dvd.x = Math.min(dvd.x, Math.max(0, canvas.width - w));
  dvd.y = Math.min(dvd.y, Math.max(0, canvas.height - h));
}

(function main() {
  canvas = document.getElementById("tv-screen");
  if (!canvas || !canvas.getContext) return;
  ctx = canvas.getContext("2d");
  dvd.img.src = "images/dvd-logo.png";

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  pickColor();
  update();
})();

function update() {
  setTimeout(function () {
    if (!ctx || !canvas) return;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = logoColor;
    var w = dvd.img.width * scale;
    var h = dvd.img.height * scale;
    ctx.fillRect(dvd.x, dvd.y, w, h);
    ctx.drawImage(dvd.img, dvd.x, dvd.y, w, h);
    dvd.x += dvd.xspeed;
    dvd.y += dvd.yspeed;
    checkHitBox();
    update();
  }, speed);
}

function checkHitBox() {
  var w = dvd.img.width * scale;
  var h = dvd.img.height * scale;
  if (dvd.x + w >= canvas.width || dvd.x <= 0) {
    dvd.xspeed *= -1;
    pickColor();
  }
  if (dvd.y + h >= canvas.height || dvd.y <= 0) {
    dvd.yspeed *= -1;
    pickColor();
  }
}

function pickColor() {
  var r = Math.random() * 254;
  var g = Math.random() * 254;
  var b = Math.random() * 254;
  logoColor = "rgb(" + r + "," + g + ", " + b + ")";
}
