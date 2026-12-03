const intro = document.getElementById("introScreen");
const story = document.getElementById("storyScreen");
const details = document.getElementById("detailsScreen");
const petals = document.getElementById("petalLayer");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

function showScene(scene) {
  [intro, story, details].forEach(s => s.classList.add("hidden"));
  scene.classList.remove("hidden");
  window.scrollTo({top:0, behavior:"smooth"});
  if (scene !== intro) releasePetals(18);
}
function releasePetals(count=12) {
  const glyphs = ["✿","❀","✧","♥"];
  for (let i=0;i<count;i++) {
    const p=document.createElement("span");
    p.className="petal";
    p.textContent=glyphs[Math.floor(Math.random()*glyphs.length)];
    p.style.left=Math.random()*100+"%";
    p.style.fontSize=(10+Math.random()*15)+"px";
    p.style.animationDuration=(7+Math.random()*7)+"s";
    p.style.animationDelay=(Math.random()*2)+"s";
    p.style.setProperty("--drift",(Math.random()*180-90)+"px");
    petals.appendChild(p);
    setTimeout(()=>p.remove(),16000);
  }
}
document.getElementById("openInvitation").addEventListener("click",()=>{
  showScene(story);
  startMusic();
});
document.getElementById("showDetails").addEventListener("click",()=>showScene(details));
document.getElementById("replayButton").addEventListener("click",()=>showScene(intro));

// Countdown to the event in Bengaluru local time (IST).
function updateCountdown(){
  const target = new Date("2026-12-23T14:00:00+05:30").getTime();
  let diff = Math.max(0,target-Date.now());
  const days=Math.floor(diff/86400000); diff%=86400000;
  const hours=Math.floor(diff/3600000); diff%=3600000;
  const minutes=Math.floor(diff/60000); diff%=60000;
  const seconds=Math.floor(diff/1000);
  document.getElementById("days").textContent=String(days).padStart(2,"0");
  document.getElementById("hours").textContent=String(hours).padStart(2,"0");
  document.getElementById("minutes").textContent=String(minutes).padStart(2,"0");
  document.getElementById("seconds").textContent=String(seconds).padStart(2,"0");
  if(target<=Date.now()) document.getElementById("countdown").innerHTML="<strong>Today is the special day!</strong>";
}
updateCountdown(); setInterval(updateCountdown,1000);

// Supplied background audio. Playback starts after the visitor taps the invitation seal.
const inviteAudio = document.getElementById("inviteAudio");
let musicOn = false;
async function startMusic(){
  if(musicOn){stopMusic();return;}
  try{
    inviteAudio.volume = 0.72;
    await inviteAudio.play();
    musicOn = true;
    musicButton.setAttribute("aria-pressed","true");
    musicLabel.textContent = "Pause music";
  }catch(err){
    musicLabel.textContent = "Tap to play music";
  }
}
function stopMusic(){
  inviteAudio.pause();
  musicOn = false;
  musicButton.setAttribute("aria-pressed","false");
  musicLabel.textContent = "Play music";
}
inviteAudio.addEventListener("ended",()=>{musicOn=false;musicButton.setAttribute("aria-pressed","false");musicLabel.textContent="Play music";});
// Shareable RSVP message. No phone number was supplied, so WhatsApp opens a share-ready chat chooser.
const inviteText=encodeURIComponent("Hi! Thank you for being part of Preethi's baby shower celebration on Wednesday, 23rd December 2026 at 2:00 PM, GH Party Hall, Banaswadi, Bengaluru. Sending love and blessings!");
document.getElementById("rsvpButton").href="https://wa.me/?text="+inviteText;
