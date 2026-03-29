// 🎶 PLAY MUSIC
function playMusic() {
    document.getElementById("music").play();
}

// ❤️ EFEK HATI SAAT KLIK
document.addEventListener("click", function(e) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
});