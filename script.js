// importing firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";
// variables
const openBtn = document.getElementById("sendgift");
const closeBtn = document.getElementById("closegift");
const popup = document.getElementById("giftpopup");

let isChoosingSpot = false;

// functions
function openPopup(){
    popup.showModal();
}

function closePopup(){
    popup.close();
}

openBtn.addEventListener("click", ()=> {
    isChoosingSpot = !isChoosingSpot;
    
});
closeBtn.addEventListener("click", closePopup);