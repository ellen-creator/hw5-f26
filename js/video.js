let video;

window.addEventListener("load", function() {
  console.log("Good job opening the window");
  video = document.querySelector("#player1");
  video.autoplay = false;
  video.loop = false;
 
  const volumeDisplay = document.querySelector("#volume");
  const slider = document.querySelector("#slider");
  volumeDisplay.textContent = video.volume * 100 + "%";
  slider.setAttribute("aria-valuetext", video.volume * 100 + "%");

  document.querySelector("#play").setAttribute("aria-pressed", "false");
  document.querySelector("#pause").setAttribute("aria-pressed", "false");
  document.querySelector("#mute").setAttribute("aria-pressed", "false");
});

document.querySelector("#play").addEventListener("click", function() {
  console.log("Play Video");
  video.play();
  document.querySelector("#volume").textContent = video.volume * 100 + "%";
  this.setAttribute("aria-pressed", "true");
  document.querySelector("#pause").setAttribute("aria-pressed", "false");
});

document.querySelector("#pause").addEventListener("click", function() {
  console.log("Pause Video");
  video.pause();
  this.setAttribute("aria-pressed", "true");
  document.querySelector("#play").setAttribute("aria-pressed", "false");
});

document.querySelector("#slower").addEventListener("click", function() {
  console.log("Slow down video");
  video.playbackRate *= 0.9;
  console.log("Speed is " + video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
  console.log("Speed up Video");
  video.playbackRate /= 0.9;
  console.log("Speed is " + video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
  console.log("Skip ahead");
  video.currentTime += 10;
  if (video.currentTime >= video.duration) {
    video.currentTime = 0;
  }
  console.log("Video current time is " + video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
  if (video.muted) {
    video.muted = false;
    this.textContent = "Mute";
    this.setAttribute("aria-pressed", "false");
    console.log("Unmute");
  } else {
    video.muted = true;
    this.textContent = "Unmute";
    this.setAttribute("aria-pressed", "true");
    console.log("Mute");
  }
});

document.querySelector("#slider").addEventListener("input", function() {
  video.volume = this.value / 100;
  document.querySelector("#volume").textContent = video.volume * 100 + "%";
  this.setAttribute("aria-valuetext", this.value + "%");
  console.log("The current value is " + video.volume);
});

document.querySelector("#vintage").addEventListener("click", function() {
  video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
  video.classList.remove("oldSchool");
});
