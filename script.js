// Target date: 22 August 2026 raat 12 baje
const birthdayDate = new Date("August 22, 2026 00:00:00").getTime();
const isTestingMode = false; // Live testing ke liye true karein

function isTimeReached() {
    if (isTestingMode) return true;
    return new Date().getTime() >= birthdayDate;
}

const countdownTimer = setInterval(function() {
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60 * 60)) / 1000);

    const dEl = document.getElementById("days");
    const hEl = document.getElementById("hours");
    const mEl = document.getElementById("minutes");
    const sEl = document.getElementById("seconds");

    if(dEl && hEl && mEl && sEl) {
        dEl.innerText = days < 10 ? "0" + days : days;
        hEl.innerText = hours < 10 ? "0" + hours : hours;
        mEl.innerText = minutes < 10 ? "0" + minutes : minutes;
        sEl.innerText = seconds < 10 ? "0" + seconds : seconds;
    }

    if (distance < 0) {
        clearInterval(countdownTimer);
    }
}, 1000);

function showNotification(message) {
    const toast = document.getElementById("custom-toast");
    toast.innerText = message;
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 4000);
}

document.getElementById("surprise-btn").addEventListener("click", () => {
    document.getElementById("password-screen").classList.remove("hidden");
});

document.getElementById("secret-pass").addEventListener("focus", function() {
    if (!isTimeReached()) {
        document.getElementById("password-screen").classList.add("hidden");
        showNotification("22 AUG tak ka to wait karlo na mery shortyy girl");
    }
});

document.getElementById("submit-pass-btn").addEventListener("click", checkPassword);
document.getElementById("secret-pass").addEventListener("keypress", (e) => {
    if (e.key === 'Enter') checkPassword();
});

function checkPassword() {
    if (!isTimeReached()) {
        document.getElementById("password-screen").classList.add("hidden");
        showNotification("22 AUG tak ka to wait karlo na mery shortyy girl");
        return;
    }
    const inputPass = document.getElementById("secret-pass").value;
    if (inputPass === "220811") {
        document.getElementById("password-screen").classList.add("hidden");
        triggerHeartAnimation();
    } else {
        showNotification("kyy yaarr mery shortyy girl");
    }
}

function triggerHeartAnimation() {
    const zone = document.getElementById("heart-animation-zone");
    zone.classList.remove("hidden");
    setTimeout(() => {
        document.querySelectorAll(".broken-heart").forEach(el => el.classList.add("hidden"));
        zone.querySelector(".joined-heart").classList.remove("hidden");
    }, 1500);
    setTimeout(() => {
        zone.classList.add("hidden");
        startMainSurprise();
    }, 3200);
}

const totalPhotos = 29;
let currentPhotoIndex = 1;
let galleryInterval;

function setSmartImageSource(imgElement, index) {
    imgElement.src = `photo${index}.jpeg`;
    imgElement.onerror = function() {
        imgElement.src = `photo${index}.jpg`;
        imgElement.onerror = null;
    };
}

function startMainSurprise() {
    document.getElementById("landing-page").classList.add("hidden");
    document.getElementById("surprise-screen").classList.remove("hidden");
    document.getElementById("pop-sound").play().catch(e => console.log(e));
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } });
    setTimeout(() => {
        document.getElementById("birthday-song").play().catch(e => console.log(e));
        startFullscreenAestheticShow();
    }, 500);
}

function startFullscreenAestheticShow() {
    const galleryContainer = document.getElementById("fullscreen-gallery");
    const videoWrapper = document.getElementById("video-wrapper");
    galleryContainer.innerHTML = '';
    currentPhotoIndex = 1;
    clearInterval(galleryInterval);

    galleryInterval = setInterval(() => {
        if (currentPhotoIndex <= totalPhotos) {
            const img = document.createElement("img");
            img.className = "fullscreen-photo";
            setSmartImageSource(img, currentPhotoIndex);
            const randomX = Math.random() * (window.innerWidth - 180);
            const randomY = Math.random() * (window.innerHeight - 220);
            img.style.left = `${randomX}px`; img.style.top = `${randomY}px`;
            const randomRotation = Math.floor(Math.random() * 40) - 20;
            const randomScale = (Math.random() * 0.4) + 0.8;
            img.style.transform = `scale(0.1) rotate(${randomRotation}deg)`;
            galleryContainer.appendChild(img);
            setTimeout(() => {
                img.style.opacity = "1";
                img.style.transform = `scale(${randomScale}) rotate(${randomRotation}deg)`;
            }, 50);
            currentPhotoIndex++;
        } else {
            clearInterval(galleryInterval);
            videoWrapper.classList.remove("hidden");
            const mainVideo = document.getElementById("gallery-video");
            mainVideo.muted = true;
            mainVideo.play().catch(e => console.log(e));
            startInfiniteBackgroundLoop();
            mainVideo.onended = function() {
                setTimeout(triggerSwagGrandFinale, 3000);
            };
        }
    }, 1200); 
}

function startInfiniteBackgroundLoop() {
    const galleryContainer = document.getElementById("fullscreen-gallery");
    galleryInterval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * totalPhotos) + 1;
        const img = document.createElement("img");
        img.className = "fullscreen-photo";
        setSmartImageSource(img, randomIndex);
        const randomX = Math.random() * (window.innerWidth - 180);
        const randomY = Math.random() * (window.innerHeight - 220);
        img.style.left = `${randomX}px`; img.style.top = `${randomY}px`;
        const randomRotation = Math.floor(Math.random() * 60) - 30;
        const randomScale = (Math.random() * 0.4) + 0.8;
        img.style.transform = `scale(0.1) rotate(${randomRotation}deg)`;
        img.style.zIndex = "1";
        galleryContainer.appendChild(img);
        setTimeout(() => {
            img.style.opacity = "0.9";
            img.style.transform = `scale(${randomScale}) rotate(${randomRotation}deg)`;
        }, 50);
        if (galleryContainer.children.length > 35) galleryContainer.removeChild(galleryContainer.firstChild);
    }, 2000);
}

// --- NEW SWAG FINALE CINEMATIC SYSTEM ---
function triggerSwagGrandFinale() {
    clearInterval(galleryInterval);
    document.getElementById("surprise-screen").classList.add("hidden");
    
    const swagScreen = document.getElementById("swag-finale-screen");
    swagScreen.classList.remove("hidden");
    
    const flashLayer = document.getElementById("lightning-flash");
    
    // Step 1: Pehli Bijli Chamkegi + Right Hand me Chaku Girega + Screen Shake
    setTimeout(() => {
        flashLayer.classList.add("flash-hit");
        swagScreen.classList.add("shake-screen");
        document.getElementById("knife-hand").classList.remove("hidden");
        
        setTimeout(() => {
            flashLayer.classList.remove("flash-hit");
            swagScreen.classList.remove("shake-screen");
        }, 400);
    }, 800);

    // Step 2: Dusri Bijli Chamkegi + Cake Table Lift Up Hoga + Screen Shake
    setTimeout(() => {
        flashLayer.classList.add("flash-hit");
        swagScreen.classList.add("shake-screen");
        document.getElementById("cake-table").classList.remove("hidden");
        
        setTimeout(() => {
            flashLayer.classList.remove("flash-hit");
            swagScreen.classList.remove("shake-screen");
        }, 400);
    }, 2000);

    // Step 3: Swag Emoji Cake Kaatna Shuru karega aur Text Type Hoga
    setTimeout(() => {
        document.getElementById("knife-hand").classList.add("cake-cut");
        
        // Confetti explosion during cake cutting
        let cutEffort = setInterval(() => {
            confetti({ particleCount: 30, angle: 60, spread: 55, origin: { x: 0.4, y: 0.8 } });
            confetti({ particleCount: 30, angle: 120, spread: 55, origin: { x: 0.6, y: 0.8 } });
        }, 400);

        setTimeout(() => clearInterval(cutEffort), 2000);
        
        // Start automatic typing effect
        startSwagTypingEffect();
    }, 3200);
}

function startSwagTypingEffect() {
    const textTarget = document.getElementById("typing-box");
    const fullMessage = "Happy Birthday to my shortyy girl 😘❤️";
    let index = 0;
    textTarget.innerHTML = "";

    function typeChar() {
        if (index < fullMessage.length) {
            textTarget.innerHTML += fullMessage.charAt(index);
            index++;
            setTimeout(typeChar, 100); // Typing speed controller
        } else {
            // Cake kaatna rok kar standard positions wrap up
            document.getElementById("knife-hand").classList.remove("cake-cut");
        }
    }
    typeChar();
}