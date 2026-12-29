/**
 * Homepage music toggle — user gesture only, no preload waste.
 */
(function () {
  var audio = document.getElementById("music_audio");
  var button = document.getElementById("music_toggle");
  if (!audio || !button) return;

  audio.volume = 0.2;

  function setPlaying(playing) {
    button.setAttribute("aria-pressed", playing ? "true" : "false");
    button.setAttribute(
      "aria-label",
      playing ? "Pause background music" : "Play background music"
    );
    button.textContent = playing ? "🔇" : "🔈";
  }

  setPlaying(false);

  button.addEventListener("click", function () {
    if (audio.paused) {
      // Ensure src is set (preload=none — browser fetches on play)
      var playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(function () {
            setPlaying(true);
          })
          .catch(function () {
            setPlaying(false);
          });
      } else {
        setPlaying(true);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  });

  audio.addEventListener("ended", function () {
    setPlaying(false);
  });
})();
