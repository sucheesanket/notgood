let clock=document.querySelector(".clock");
function updateClock(){
    let now= new Date();
    let hours=now.getHours();
    let minutes=now.getMinutes();
    let seconds=now.getSeconds();
    let period="AM";
    if(hours>=12){
        period=("PM");
    }
    
    if(hours===0){
        hours=12;
    } else if(hours>12){
        hours=hours-12;
    }

        hours=hours<10 ?'0'+ hours:hours;
        minutes=minutes<10 ? '0'+ minutes :minutes;
        seconds=seconds<10?'0'+seconds:seconds;

        
        clock.textContent= `Digital Clock : ${hours}:${minutes}:${seconds} ${period}`;

    
}
setInterval(updateClock,1000);
updateClock();

let quotes = [
  "Believe in yourself and all that you are.",
  "Dream big, work hard, stay humble.",
  "Success doesn’t come from what you do occasionally, it comes from what you do consistently.",
  "Push yourself, because no one else is going to do it for you.",
  "Don’t watch the clock; do what it does — keep going.",
  "Your only limit is your mind.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Great things never come from comfort zones.",
  "Start where you are. Use what you have. Do what you can.",
  "Don’t stop when you’re tired, stop when you’re done."
];
let quote=document.querySelector(".quote");
let btn=document.querySelector(".newbtn");
btn.addEventListener("click",function(){
    let randomindex=Math.floor(Math.random()*quotes.length);
    quote.innerHTML=`<i>${quotes[randomindex]}</i>`;
    quote.style.color="white";
});

