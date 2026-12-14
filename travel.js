let totalSeconds = (1*3600) + (14*60) + 52;

const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function UpdateTimer(){
    const hrs = Math.floor(totalSeconds/3600);
    const mins = Math.floor((totalSeconds%3600)/60);
    const seconds = totalSeconds%60;

    hoursEl.textContent = String(hrs).padStart(2,"0");
    minutesEl.textContent = String(mins).padStart(2,"0");
    secondsEl.textContent = String(seconds).padStart(2,"0");

    if(totalSeconds<=0){
        clearInterval(timerInterval);
        return;
    }

    totalSeconds--;

}

UpdateTimer();
const timerInterval = setInterval(UpdateTimer,1000);


let booking = document.querySelector(".bookingPopup");
let destinations = document.querySelectorAll('[class^="destination"]');
let closeButton = document.getElementById("closePopup");
let bookJourney = document.getElementById("btn");
let explore = document.getElementById("btn1");
let images = document.getElementById("next");
let contact = document.getElementById("contactus");

contact.addEventListener("click",(e) => {
    e.preventDefault();
    openPopup();
})

function openPopup() {
    booking.style.display = "flex"; // "block" ki jagah "flex"
    document.body.style.overflow = "hidden"; // Piche ka page scroll hona band
}

function closePopup() {
    booking.style.display = "none";
    document.body.style.overflow = "auto"; // Scroll wapas chalu
}

destinations.forEach((card) => {
    card.addEventListener("click", openPopup);
});

bookJourney.addEventListener("click", openPopup);
closeButton.addEventListener("click", closePopup);

explore.addEventListener("click", () => {
    images.scrollIntoView({ behavior: "smooth" });
});

let submit = document.querySelector(".form")
let where = document.getElementById("whereto")

submit.addEventListener("submit",(e) => {
    e.preventDefault();
    let query = where.value.trim().toLowerCase();
    let allCards = document.querySelectorAll('[class^=destination]');
    allCards.forEach((card) => {
        let cardText = card.textContent.toLowerCase();
        if(query==="" || cardText.includes(query)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }
    });
    images.scrollIntoView({behavior: "smooth"})
});

