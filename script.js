import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDqGfSWl0vAyppQDt1Q2Cx0i1qDZgbFN8U",
    authDomain: "decorate-my-tree-83b56.firebaseapp.com",
    projectId: "decorate-my-tree-83b56",
    storageBucket: "decorate-my-tree-83b56.firebasestorage.app",
    messagingSenderId: "430496085392",
    appId: "1:430496085392:web:9d27410ee037431b5e2f15",
    measurementId: "G-NW64JZRZXG"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const giftsCol = collection(db, "gifts");

const openBtn = document.getElementById("sendgift");
const popup = document.getElementById("giftpopup");
const wrapper = document.getElementById("tree-activebox");
const boxElement = document.getElementById("activebox");
const hintElement = document.getElementById("place-hint");
const closeDialogBtn = document.getElementById("close-dialog");
const messageInput = document.getElementById("gift-message");
const saveGiftBtn = document.getElementById("save-gift");
const undoBtn = document.getElementById("undo-gift");
const LAST_GIFT_KEY = "decorate_tree_last_gift_id";
const textureOptions = [...document.querySelectorAll(".gift-option")];
const giftCountEl = document.getElementById("gift-count");

const viewPopup = document.getElementById("view-gift-popup");
const viewMessage = document.getElementById("view-gift-message");
const viewName = document.getElementById("view-gift-name");
const nameInput = document.getElementById("gift-name");
const closeViewBtn = document.getElementById("close-view-gift");

let choosingSpot = false;
let chosenX = 0;
let chosenY = 0;
let selectedTexture = textureOptions[0]?.getAttribute("src") || "gift1.png";

function syncUndoButton(){
    if (!undoBtn) return;
    undoBtn.hidden = !localStorage.getItem(LAST_GIFT_KEY);
}
syncUndoButton();

function updateBoxVisibility(isVisible) {
    boxElement.style.display = isVisible ? "block" : "none";
    if (hintElement) hintElement.hidden = !isVisible;
}

function selectTexture(img) {
    textureOptions.forEach((el) => el.classList.remove("selected"));
    img.classList.add("selected");
    selectedTexture = img.getAttribute("src");
}

function renderGift({ texture, x, y, message, name }) {
    const gift = document.createElement("img");
    gift.src = texture;
    gift.className = "placed-gift";
    gift.style.left = `${x}px`;
    gift.style.top = `${y}px`;
    gift.dataset.message = message || "Christmas Wish";
    gift.dataset.name = name || "Anonymous";
    gift.title = `From ${gift.dataset.name}`;

    gift.addEventListener("click", () => {
        viewMessage.textContent = gift.dataset.message;
        viewName.textContent = `- ${gift.dataset.name}`;
        viewPopup.showModal();
    });

    wrapper.appendChild(gift);
}

if (textureOptions[0]) selectTexture(textureOptions[0]);
textureOptions.forEach((img) => img.addEventListener("click", () => selectTexture(img)));

openBtn.addEventListener("click", () => {
    choosingSpot = true;
    updateBoxVisibility(true);
});

boxElement.addEventListener("click", (event) => {
    if (!choosingSpot) return;
    chosenX = event.offsetX;
    chosenY = event.offsetY;
    choosingSpot = false;
    updateBoxVisibility(false);
    nameInput.value = "";
    messageInput.value = "";
    popup.showModal();
});

saveGiftBtn.addEventListener("click", async () => {
    const name = nameInput.value.trim() || "Anonymous";
    const message = messageInput.value.trim() || "Christmas Wish";
    const payload = {
        texture: selectedTexture,
        x: chosenX,
        y: chosenY,
        name,
        message
    };

    saveGiftBtn.disabled = true;
    saveGiftBtn.textContent = "Saving...";

    try {
        await addDoc(giftsCol, payload);
    } catch (err) {
        console.error("Failed to save gift:", err);
        alert(`Could not save gift to Firestore: ${err.message}`);
        renderGift(payload);
        popup.close();
    } finally {
        saveGiftBtn.disabled = false;
        saveGiftBtn.textContent = "Place gift";
    }
});

onSnapshot(
    giftsCol,
    (snapshot) => {
        wrapper.querySelectorAll(".placed-gift").forEach((el) => el.remove());
        snapshot.forEach((docSnap) => renderGift(docSnap.data()));

        if (giftCountEl) {
            const count = snapshot.size;
            giftCountEl.textContent = count === 1
                ? "1 wish on the tree"
                : `${count} wishes on the tree`;
        }
    },
    (err) => {
        console.error("Firestore listener error:", err);
    }
);

closeDialogBtn.addEventListener("click", () => popup.close());
closeViewBtn.addEventListener("click", () => viewPopup.close());

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && choosingSpot) {
        choosingSpot = false;
        updateBoxVisibility(false);
    }
});