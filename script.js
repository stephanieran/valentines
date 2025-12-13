let noClicks = 1;
const maxNoClicks = 4;
const minNoScale = 0.65;
let noScale = 1;
let yesScale = 1; // This now tracks the scaling factor directly
let noTranslateX = 0;
let noTranslateY = 0;
const gifElement = document.getElementById("togepi-gif");
const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const buttonContainer = document.querySelector(".btn-container");
const yesButtonStyle = window.getComputedStyle(yesButton);
const maxYesWidth = parseFloat(yesButtonStyle.maxWidth);
const messageEl = document.getElementById("message");

function applyNoTransform() {
    noButton.style.transform = `translate(${noTranslateX}px, ${noTranslateY}px) scale(${noScale})`;
}

let lastHeartTime = 0;
function spawnHeart(x, y, size = Math.floor(14 + Math.random() * 12)) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = Math.random() < 0.3 ? "💖" : "❤";
    heart.style.left = `${x - size / 2}px`;
    heart.style.top = `${y - size / 2}px`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${0.9 + Math.random() * 0.8}s`;
    heart.style.rotate = `${Math.random() * 40 - 20}deg`;
    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
}

document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastHeartTime > 60) {
        spawnHeart(e.clientX, e.clientY);
        lastHeartTime = now;
    }
});

function heartBurst(count = 80) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        spawnHeart(x, y, Math.floor(16 + Math.random() * 20));
    }
}

const fullMessage = messageEl.textContent.trim();
messageEl.textContent = "";
let typeIdx = 0;
function typeNext() {
    if (typeIdx < fullMessage.length) {
        messageEl.textContent += fullMessage.charAt(typeIdx);
        typeIdx++;
        setTimeout(typeNext, 45);
    }
}
typeNext();

// array of gifs - in order
const gifs = ["assets/images/togepi-happy.gif", "assets/images/togepi-sad-1.gif", "assets/images/togepi-sad-2.gif", "assets/images/togepi-crying.gif"];
// array of messages
const buttonMessages = ["Are you sure??", "Pookie please", "Pookie PLEASE", "You can't do this to me!"];

// no button clicked
noButton.addEventListener("click", () => {
    if (noClicks < maxNoClicks) {
        // change image
        gifElement.src = gifs[noClicks];
    }

    // change no button text
    noButton.textContent = buttonMessages[noClicks % maxNoClicks];

    // Adjust button width to fit text
    noButton.style.width = 'auto';
    noButton.style.width = `${noButton.scrollWidth}px`;

    // decrease the size of the no button
    if (noScale > minNoScale) {
        noScale -= 0.1;
        applyNoTransform();
    }

    // Calculate the scaled width of the yesButton
    const baseWidth = parseFloat(yesButtonStyle.width);
    const scaledWidth = baseWidth * yesScale; // Reflects the actual visual size of the button

    console.log(`Scaled Width: ${scaledWidth}, Max Width: ${maxYesWidth}`);

    // Check if the scaled width is less than the max width
    if (scaledWidth < maxYesWidth) {
        yesScale += 0.5; // Increment scale by a smaller step
        yesButton.style.transform = `scale(${yesScale})`;

        // Get the current gap scale factor from CSS
        const rootStyles = getComputedStyle(document.documentElement);
        const gapScaleFactor = parseFloat(rootStyles.getPropertyValue("--gap-scale-factor")) || 250;

        // Adjust the gap dynamically
        const currentGap = parseFloat(buttonContainer.style.gap) || 20;
        const newGap = Math.sqrt(currentGap * gapScaleFactor); // Scale based on the factor
        buttonContainer.style.gap = `${newGap}px`;
    }

    // increment the number of clicks
    noClicks++;
});

noButton.addEventListener("mouseenter", () => {
    const x = (Math.random() - 0.5) * 280;
    const y = (Math.random() - 0.5) * 120;
    noTranslateX = x;
    noTranslateY = y;
    applyNoTransform();
});

yesButton.addEventListener("click", (e) => {
    e.preventDefault();
    gifElement.src = gifs[0];
    heartBurst(120);
    setTimeout(() => {
        window.location.href = 'yay.html';
    }, 900);
});
