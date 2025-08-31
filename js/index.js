document.addEventListener("DOMContentLoaded", function () {
  var video = document.getElementById("video-background");
  var playButton = document.getElementById("playButton");
  var pauseButton = document.getElementById("pauseButton");
  var content = document.getElementById("content");

  pauseButton.style.opacity = "0";

  playButton.addEventListener("click", function () {
    video.muted = false;
    video
      .play()
      .then(() => {
        playButton.style.opacity = "0";
        pauseButton.style.opacity = "1";
      })
      .catch((error) => {
        console.error("Error playing video:", error);
      });
  });

  pauseButton.addEventListener("click", function () {
    video.muted = true;
    video
      .play()
      .then(() => {
        pauseButton.style.opacity = "0";
        playButton.style.opacity = "1";
      })
      .catch((error) => {
        console.error("Error playing video:", error);
      });
  });

  var lastScrollPosition = 0;

  window.addEventListener("scroll", function () {
    var scrollPosition = window.scrollY;
    var triggerPosition = content.offsetTop - window.innerHeight / 2;

    if (scrollPosition > lastScrollPosition) {
      // Scrolling down
      if (scrollPosition >= triggerPosition) {
        video.pause();
        playButton.style.opacity = "1";
        pauseButton.style.opacity = "0";
      } else {
        video.play();
      }
    } else {
      if (!video.muted) {
        playButton.style.opacity = "0";
        pauseButton.style.opacity = "1";
      }
      video.play();
    }

    lastScrollPosition = scrollPosition;
  });
});
