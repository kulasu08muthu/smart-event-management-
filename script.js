// Loader

window.addEventListener("load", () => {

setTimeout(() => {

document.getElementById("loader").style.display = "none";

}, 1500);

});

// Typing Animation

const text = "Innovation Fest 2026";
let index = 0;

function typeText() {

if (index < text.length) {

document.getElementById("typing").innerHTML += text.charAt(index);

index++;

setTimeout(typeText, 100);

}

}

typeText();

// Animated Counters

function animateCounter(id, start, end, duration) {

let obj = document.getElementById(id);

let range = end - start;

let current = start;

let increment = end > start ? 1 : -1;

let stepTime = Math.abs(Math.floor(duration / range));

let timer = setInterval(() => {

current += increment;

obj.textContent = current + "+";

if (current === end) {

clearInterval(timer);

}

}, stepTime);

}

animateCounter("count1", 0, 5000, 2000);
animateCounter("count2", 0, 120, 2000);
animateCounter("count3", 0, 25, 2000);

// Countdown Timer

const eventDate =
new Date("December 31, 2026 10:00:00").getTime();

setInterval(() => {

const now = new Date().getTime();

const distance = eventDate - now;

const days = Math.floor(
distance / (1000 * 60 * 60 * 24)
);

const hours = Math.floor(
(distance % (1000 * 60 * 60 * 24))
/
(1000 * 60 * 60)
);

const minutes = Math.floor(
(distance % (1000 * 60 * 60))
/
(1000 * 60)
);

const seconds = Math.floor(
(distance % (1000 * 60))
/
1000
);

document.getElementById("days").innerHTML = days;
document.getElementById("hours").innerHTML = hours;
document.getElementById("minutes").innerHTML = minutes;
document.getElementById("seconds").innerHTML = seconds;

}, 1000);

// Event Search

document
.getElementById("searchEvent")
.addEventListener("keyup", function () {

let value = this.value.toLowerCase();

let cards =
document.querySelectorAll(".event-card");

cards.forEach(card => {

let title =
card.querySelector("h3")
.innerText.toLowerCase();

card.style.display =
title.includes(value)
? "block"
: "none";

});

});

// Local Storage

let participants =
JSON.parse(
localStorage.getItem("participants")
) || [];

function updateCount() {

document.getElementById("regCount")
.innerText = participants.length;

}

function renderParticipants() {

let list =
document.getElementById("participantList");

list.innerHTML = "";

participants.forEach((p, index) => {

let li =
document.createElement("li");

li.innerHTML = `
${p.name} - ${p.event}
<button onclick="removeParticipant(${index})">
Remove
</button>
`;

list.appendChild(li);

});

updateCount();

}

function removeParticipant(index) {

participants.splice(index, 1);

localStorage.setItem(
"participants",
JSON.stringify(participants)
);

renderParticipants();

}

// Registration Form

document
.getElementById("registrationForm")
.addEventListener("submit", function (e) {

e.preventDefault();

let name =
document.getElementById("name").value.trim();

let email =
document.getElementById("email").value.trim();

let college =
document.getElementById("college").value.trim();

let department =
document.getElementById("department").value.trim();

let phone =
document.getElementById("phone").value.trim();

let year =
document.getElementById("year").value;

let event =
document.getElementById("event").value;

let emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (
name === "" ||
email === "" ||
college === "" ||
department === "" ||
phone === "" ||
year === "" ||
event === ""
) {

alert("Please fill all fields");
return;

}

if (!emailPattern.test(email)) {

alert("Enter a valid email");
return;

}

if (phone.length < 10) {

alert("Enter a valid phone number");
return;

}

participants.push({
name,
event
});

localStorage.setItem(
"participants",
JSON.stringify(participants)
);

renderParticipants();

document
.getElementById("popup")
.style.display = "flex";

document
.getElementById("popupMessage")
.innerHTML = `
<h3>Welcome ${name}</h3>
<p>
Your registration for
<b>${event}</b>
has been confirmed.
</p>
<p>
See you at Innovation Fest 2026 🚀
</p>
`;

this.reset();

});

// Close Popup

function closePopup() {

document
.getElementById("popup")
.style.display = "none";

}

// Dark / Light Mode

document
.getElementById("themeBtn")
.addEventListener("click", () => {

document.body.classList.toggle("light-mode");

});

// Initial Load

renderParticipants();
document.getElementById("searchEvent").addEventListener("keyup", function(e){

    if(e.key === "Enter"){

        let value = this.value.toLowerCase();

        if(value.includes("hack")){
            alert("🚀 Hackathon\n\n24-Hour Coding Competition\nPrize Pool: ₹50,000");
        }
        else if(value.includes("ai")){
            alert("🤖 AI Challenge\n\nBuild AI Solutions\nPrize Pool: ₹30,000");
        }
        else if(value.includes("project")){
            alert("📚 Project Expo\n\nShowcase Your Projects");
        }
        else if(value.includes("web")){
            alert("🎨 Web Design Contest\n\nDesign Creative Websites");
        }
        else{
            alert("❌ Event Not Found");
        }

    }

});
