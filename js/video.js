//		<button  id = "play">Play Video</button>
//<button  id = "pause">Pause Video</button>
//<button  id = "slower">Slow Down</button>
//<button  id = "faster">Speed Up</button>
//<button  id = "skip">Skip Ahead</button>



let video;

window.addEventListener("load", function() {
	
	console.log("Good job opening the window");
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;

});

document.querySelector("#play").addEventListener("click", function() {
console.log("Play Video");
video.play();
document.querySelector("#volume").textContent = video.volume * 100 +"%";

});

document.querySelector("#pause").addEventListener("click", function(){
	console.log("Pause Video");
	video.pause();
});

document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate *= 0.9;
	console.log("Speed is " + video.playbackRate);
});
  
  document.querySelector("#faster").addEventListener("click", function() {
	video.playbackRate /= 0.9;
	console.log("Speed is " + video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function(){
	console.log("Skip ahead");
	video.currentTime += 10;
	if (video.currentTime >= video.duration) {
		video.currentTime = 0;}
	console.log("Video current time is " + video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function(){
	if(video.muted){
		video.muted = false;
		this.textContent= "Mute";
	console.log("Unmute")
	} else {
		video.muted = true;
		this.textContent="Unmute";
		console.log("Mute");
		
	}

});

document.querySelector("#slider").addEventListener("input", function(){
	video.volume = this.value/100;
	document.querySelector("#volume").textContent = video.volume *100 + "%";
	console.log("The current value is " + video.volume);
});

document.querySelector("#vintage").addEventListener("click", function(){
	video.classList.add("oldSchool");
})
document.querySelector("#orig").addEventListener("click", function(){
	video.classList.remove("oldSchool");
});
