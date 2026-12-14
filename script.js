"use strict";

let attempts = 0;
let captchaAnswer = 0;
let locked = false;
document.body.classList.remove("granted", "denied");
let passwordInput = document.getElementById("password-input");
let checkButton = document.getElementById("check-btn");
let messageElement = document.getElementById("message");
let secretElement = document.getElementById("secret");
let togglePasswordButton = document.getElementById("toggle-password");
let captchaInput = document.getElementById("captcha-input");
let captchaQuestion = document.getElementById("captcha-question");
let captchaRefreshButton = document.getElementById("captcha-refresh");
let funButton = document.getElementById("fun-btn");

function generateCaptcha() {
    let firstNumber = Math.floor(Math.random() * 9) + 1;
    let secondNumber = Math.floor(Math.random() * 9) + 1;
    captchaAnswer = firstNumber + secondNumber;
    captchaQuestion.textContent = "CAPTCHA: ile to " + firstNumber + " + " + secondNumber + "?";
    captchaInput.value = "";
}

function setAmbientBackground() {
    if (!locked) {
        let hue = Math.floor(Math.random() * 360);
        document.body.style.backgroundColor = "hsl(" + hue + ", 35%, 16%)";
    }
}

function setTemporaryBackground(color) {
    document.body.style.backgroundColor = color;
    window.setTimeout(setAmbientBackground, 1300);
}

function registerFailure(reason) {
    attempts++;
    secretElement.classList.add("hidden");
    document.body.classList.add("denied");
    document.body.classList.remove("granted");
    setTemporaryBackground("#fa3959");

    if (attempts >= 3) {
        lockSystem();
        return;
    }

    messageElement.textContent = reason + " Próba " + attempts + "/3.";
    generateCaptcha();
}

function lockSystem() {
    locked = true;
    let secondsLeft = 30;
    passwordInput.disabled = true;
    captchaInput.disabled = true;
    checkButton.disabled = true;
    togglePasswordButton.disabled = true;
    captchaRefreshButton.disabled = true;
    document.body.style.backgroundColor = "#4a171f";
    messageElement.textContent = "Zablokowane! Odczekaj " + secondsLeft + " sekund.";

    let countdown = window.setInterval(function () {
        secondsLeft--;
        if (secondsLeft > 0) {
            messageElement.textContent = "Zablokowane! Odczekaj " + secondsLeft + " sekund.";
            return;
        }

        window.clearInterval(countdown);
        locked = false;
        attempts = 0;
        passwordInput.disabled = false;
        captchaInput.disabled = false;
        checkButton.disabled = false;
        togglePasswordButton.disabled = false;
        captchaRefreshButton.disabled = false;
        document.body.classList.remove("denied");
        passwordInput.value = "";
        generateCaptcha();
        messageElement.textContent = "Możesz spróbować ponownie.";
        setAmbientBackground();
    }, 1000);
}

checkButton.addEventListener("click", function () {
    if (locked) {
        return;
    }

    if (captchaInput.value.trim() === "" || Number(captchaInput.value) !== captchaAnswer) {
        registerFailure("Niepoprawne CAPTCHA.");
        return;
    }

    let password = passwordInput.value;
    if (password === "KotProt123") {
        attempts = 0;
        secretElement.classList.remove("hidden");
        document.body.classList.add("granted");
        document.body.classList.remove("denied");
        setTemporaryBackground("#25c180");
        messageElement.textContent = "Brawo! Znasz hasło!";
    } else {
        registerFailure("Niestety, to nie jest poprawne hasło.");
    }
});

togglePasswordButton.addEventListener("click", function () {
    let isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordButton.textContent = isHidden ? "Ukryj" : "Pokaż";
    togglePasswordButton.setAttribute("aria-label", isHidden ? "Ukryj hasło" : "Pokaż hasło");
});

captchaRefreshButton.addEventListener("click", generateCaptcha);

passwordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkButton.click();
    }
});

captchaInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkButton.click();
    }
});

funButton.addEventListener("click", function () {
    let emoji = ["😺", "🐾", "✨", "🧀", "😂"];
    for (let i = 0; i < 24; i++) {
        let piece = document.createElement("span");
        piece.className = "confetti";
        piece.textContent = emoji[Math.floor(Math.random() * emoji.length)];
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.animationDelay = Math.random() * 0.7 + "s";
        piece.style.animationDuration = (2.2 + Math.random() * 1.2) + "s";
        document.body.appendChild(piece);
        window.setTimeout(function () {
            piece.remove();
        }, 4000);
    }
});

generateCaptcha();
setAmbientBackground();
window.setInterval(setAmbientBackground, 3000);