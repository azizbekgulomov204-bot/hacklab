/*=========================================
        LOADER
=========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1800);

});


/*=========================================
        MATRIX RAIN
=========================================*/

const canvas = document.getElementById("matrix");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

const letters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>[]{}#@$%^&*";

const chars = letters.split("");

const fontSize = 16;

const columns = canvas.width / fontSize;

const drops = [];

for(let i=0;i<columns;i++){

    drops[i]=1;

}

function drawMatrix(){

    ctx.fillStyle="rgba(0,0,0,0.05)";

    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="#00ff66";

    ctx.font=fontSize+"px monospace";

    for(let i=0;i<drops.length;i++){

        const text=chars[Math.floor(Math.random()*chars.length)];

        ctx.fillText(text,i*fontSize,drops[i]*fontSize);

        if(
            drops[i]*fontSize>canvas.height &&
            Math.random()>0.975
        ){

            drops[i]=0;

        }

        drops[i]++;

    }

}

setInterval(drawMatrix,35);

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

});


/*=========================================
        TERMINAL TYPING
=========================================*/

const terminalOutput=document.getElementById("terminal-output");

const terminalLines=[

"Initializing HackLab...",

"Loading Matrix Engine...",

"Firewall Active...",

"AI Assistant Ready...",

"Learning Mode Enabled...",

"Welcome to HackLab."

];

let terminalIndex=0;

function typeTerminal(){

    if(terminalIndex<terminalLines.length){

        const line=document.createElement("p");

        line.textContent=terminalLines[terminalIndex];

        terminalOutput.appendChild(line);

        terminalIndex++;

        setTimeout(typeTerminal,900);

    }

}

setTimeout(typeTerminal,2000);


/*=========================================
        SCROLL TOP
=========================================*/

const scrollBtn=document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

scrollBtn.style.display="block";

}else{

scrollBtn.style.display="none";

}

});

scrollBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});
/*=========================================
        CUSTOM CURSOR
=========================================*/

const cursor = document.querySelector(".cursor");
const blur = document.querySelector(".cursor-blur");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    blur.style.left = e.clientX + "px";
    blur.style.top = e.clientY + "px";

});

/*=========================================
        CURSOR HOVER
=========================================*/

const hoverItems = document.querySelectorAll(
"a, button, .learn-card, .tool-card, .article-card, .gallery img"
);

hoverItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        cursor.style.transform = "translate(-50%,-50%) scale(1.8)";
        blur.style.transform = "translate(-50%,-50%) scale(1.5)";

    });

    item.addEventListener("mouseleave", () => {

        cursor.style.transform = "translate(-50%,-50%) scale(1)";
        blur.style.transform = "translate(-50%,-50%) scale(1)";

    });

});


/*=========================================
        SCROLL REVEAL
=========================================*/

const reveals = document.querySelectorAll(

".hero, .learn, .lab, .status, .missions, .player, .tools, .articles, .gallery, .setup, .timeline, .system-log, .contact"

);

function revealSections(){

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if(top < trigger){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


/*=========================================
        XP BAR ANIMATION
=========================================*/

const xpBar = document.querySelector(".xp-bar span");

window.addEventListener("load", () => {

    setTimeout(() => {

        xpBar.style.width = "78%";

    }, 2500);

});


/*=========================================
        HERO IMAGE EFFECT
=========================================*/

const heroImage = document.querySelector(".hero-right img");

heroImage.addEventListener("mousemove", (e)=>{

    heroImage.style.transform = `
        perspective(1000px)
        rotateY(8deg)
        rotateX(-5deg)
        scale(1.05)
    `;

});

heroImage.addEventListener("mouseleave", ()=>{

    heroImage.style.transform = `
        perspective(1000px)
        rotateY(0deg)
        rotateX(0deg)
        scale(1)
    `;

});

/*=========================================
        AI TERMINAL
=========================================*/

const typing = document.querySelector(".typing");

const terminal = document.getElementById("terminal-output");

const commands = {

help:`

Available Commands

help

linux

network

password

about

clear

`,

linux:`

Linux Basics

pwd

ls

cd

mkdir

touch

cat

`,

network:`

Networking

IP Address

DNS

Router

Switch

Firewall

`,

password:`

Example Strong Password

Q9!vL2#xP8@k

Remember:

Use uppercase

Use numbers

Use symbols

`,

about:`

HackLab

Educational Cyber Security Platform

Built with

HTML

CSS

JavaScript

`,

clear:"CLEAR"

};

let current="help";

typing.textContent=current;

typing.addEventListener("click",()=>{

const input=prompt(

"Command:\nhelp\nlinux\nnetwork\npassword\nabout\nclear"

);

if(!input)return;

const cmd=input.toLowerCase();

if(commands[cmd]){

if(commands[cmd]==="CLEAR"){

terminal.innerHTML="";

return;

}

terminal.innerHTML=`

<p>

<span class="green-text">

root@hacklab

</span>

:~$

${cmd}

</p>

<pre>${commands[cmd]}</pre>

`;

}else{

terminal.innerHTML=`

<p style="color:red;">

Command not found.

</p>

`;

}

});


/*=========================================
        ENTER LAB
=========================================*/

const enterBtn=document.querySelector(".enter-btn");

enterBtn.addEventListener("click",()=>{

const popup=document.createElement("div");

popup.className="access-popup";

popup.innerHTML=`

<h2>

ACCESS GRANTED

</h2>

<p>

WELCOME TO HACKLAB

</p>

`;

document.body.appendChild(popup);

setTimeout(()=>{

popup.remove();

},2500);

});


/*=========================================
        RANDOM SYSTEM STATUS
=========================================*/

const statusItems=document.querySelectorAll(".status-card span");

const values=[

"ONLINE",

"ACTIVE",

"READY",

"SECURE",

"RUNNING"

];

setInterval(()=>{

statusItems.forEach(item=>{

item.textContent=

values[Math.floor(Math.random()*values.length)];

});

},4000);


/*=========================================
        MISSION COMPLETE
=========================================*/

const missions=document.querySelectorAll(".mission");

missions.forEach(mission=>{

mission.addEventListener("click",()=>{

mission.style.background="#00ff66";

mission.style.color="#000";

mission.innerHTML="✔ Mission Completed";

});

});

/*=========================================
        GLITCH INTRO
=========================================*/

function glitchScreen(){

    document.body.classList.add("glitch");

    setTimeout(()=>{

        document.body.classList.remove("glitch");

    },500);

}

window.addEventListener("load",()=>{

    setTimeout(glitchScreen,2500);

});


/*=========================================
        RANDOM MATRIX SPEED
=========================================*/

let matrixSpeed=35;

setInterval(()=>{

    matrixSpeed=Math.random()*20+25;

},3000);


/*=========================================
        FAKE HACK ALERT
=========================================*/

const messages=[

"Firewall Updated",

"Connection Encrypted",

"Database Protected",

"System Verified",

"Secure Tunnel Active",

"Educational Mode Enabled"

];

setInterval(()=>{

const msg=

messages[Math.floor(Math.random()*messages.length)];

console.log("%c"+msg,

"color:#00ff66;font-size:15px;");

},3500);


/*=========================================
        GALLERY GLOW
=========================================*/

const gallery=document.querySelectorAll(".gallery img");

gallery.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.filter=

"brightness(1.2) drop-shadow(0 0 25px #00ff66)";

});

img.addEventListener("mouseleave",()=>{

img.style.filter="";

});

});


/*=========================================
        PARALLAX HERO
=========================================*/

window.addEventListener("mousemove",(e)=>{

const hero=document.querySelector(".hero-right img");

const x=(window.innerWidth/2-e.clientX)/40;

const y=(window.innerHeight/2-e.clientY)/40;

hero.style.transform=`

translate(${x}px,${y}px)

`;

});


/*=========================================
        COUNTER
=========================================*/

const counters=document.querySelectorAll(".setup-stats h4");

counters.forEach(counter=>{

const target=parseInt(counter.innerText);

let value=0;

const update=()=>{

if(value<target){

value++;

counter.innerText=value+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

};

update();

});

/*=========================================
        SCROLL PROGRESS
=========================================*/

const progressBar = document.createElement("div");

progressBar.id = "scroll-progress";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});


/*=========================================
        DIGITAL CLOCK
=========================================*/

const clock = document.createElement("div");

clock.id = "cyber-clock";

document.body.appendChild(clock);

function updateClock(){

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();


/*=========================================
        RANDOM GLITCH
=========================================*/

setInterval(()=>{

    if(Math.random()>0.80){

        document.body.classList.add("glitch");

        setTimeout(()=>{

            document.body.classList.remove("glitch");

        },200);

    }

},8000);


/*=========================================
        BUTTON RIPPLE
=========================================*/

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=e.clientX-rect.left-size/2+"px";

ripple.style.top=e.clientY-rect.top-size/2+"px";

ripple.className="ripple";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});


/*=========================================
        SYSTEM MESSAGE
=========================================*/

setTimeout(()=>{

const notify=document.createElement("div");

notify.className="system-message";

notify.innerHTML=`

🟢 HackLab Ready

Welcome, Future Developer!

`;

document.body.appendChild(notify);

setTimeout(()=>{

notify.style.opacity="0";

setTimeout(()=>{

notify.remove();

},600);

},4000);

},3500);


/*=========================================
        CONSOLE MESSAGE
=========================================*/

console.clear();

console.log("%c🚀 Welcome to HackLab!",
"color:#00ff66;font-size:28px;font-weight:bold;");

console.log("%cEducational Cyber Security Platform",
"color:#00ffaa;font-size:16px;");

console.log("%cBuilt with HTML + CSS + JavaScript",
"color:white;font-size:15px;");