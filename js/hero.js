/**
 * 1-in-42 secret hero image (homepage easter egg).
 */
(function () {
  var heroImage = document.getElementById("hero-image");
  if (!heroImage) return;

  var chance = Math.floor(Math.random() * 42) + 1;
  if (chance === 1) {
    heroImage.src = "images/secret.png";
    heroImage.alt = "Secret image of the month";
  }
})();
