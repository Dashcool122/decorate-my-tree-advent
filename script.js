// importing firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";
import { act } from "react";
// variables
const openBtn = document.getElementById("sendgift");
const popup = document.getElementById("giftpopup");
const wrapper = document.getElementById("tree-activebox");
const boxElement = document.getElementById("activebox");
const placeGiftBtn = document.getElementById("placegift");

const giftdialog = document.getElementById("gift-dialog");
const closeDialogBtn = document.getElementById("close-dialog");

let choosingSpot = false;
let chosenX = 0;
let chosenY = 0;

let activebox = false;

// functions
function updateBoxVisibility(isVisible){ 
    activebox = isVisible;
    boxElement.style.display = activebox ? "flex": "none"; // "?" is a shortcut for if else
}

function openPopup(){
    popup.showModal();
}

function closePopup(){
    popup.close();
}



placeGiftBtn.addEventListener("click", () => {
    chooingspot = true;
    boxElement.style.display = "block";
});

boxElement.addEventListener("click", (event) => {
    if (!choosingSpot) return;

    chosenX = event.offsetX;
    chosenY = event.offsetY;

    console.log("Chosen Spot:", chosenX, ChosenY);

    choosingSpot = false;
    boxElement.style.display = "none";
});

openBtn.addEventListener("click", ()=> {
    activebox = !activebox
    isChoosingSpot = !isChoosingSpot;
});
closeBtn.addEventListener("click", closePopup);