// ===== LOGIN =====
const correctPassword = "26122004";

const loginBtn = document.getElementById("btn-login");
const errorMsg = document.getElementById("error-msg");

loginBtn.addEventListener("click", () => {
    const input = document.getElementById("pass").value;

    if (input === correctPassword) {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("slide-container").classList.remove("hidden");
        updateSlide();
    } else {
        errorMsg.textContent = "coba lagi yaa, jangan lah sampe salah lagiii";
    }
});

// ===== SLIDE LOGIC =====
let currentSlide = 1;
const totalSlides = 4;

const video = document.querySelector("#slide2 video");
const audio = document.getElementById("lagu");

// UPDATE SLIDE
function updateSlide() {

    // tampilkan slide aktif
    document.querySelectorAll(".slide").forEach((slide, index) => {
        slide.style.display = (index + 1 === currentSlide) ? "block" : "none";
    });

    // ===== VIDEO HANYA DI SLIDE 2 =====
    if (currentSlide === 2) {
        video.currentTime = 0;
        video.muted = false;
        video.play().catch(()=>{});
    } else {
        video.pause();
        video.muted = true;
    }

    // ===== MUSIK HANYA DI SLIDE 3 & 4 =====
    if (currentSlide === 3 || currentSlide === 4) {
        audio.play().catch(()=>{});
    } else {
        audio.pause();
        audio.currentTime = 0;
    }
}

// NEXT SLIDE
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

// ===== KLIK & TAP UNTUK LANJUT (LAPTOP + HP) =====

function handleNext() {
    if (document.getElementById("login-container").classList.contains("hidden")) {
        nextSlide();
    }
}

document.addEventListener("click", handleNext);
document.addEventListener("touchstart", handleNext);