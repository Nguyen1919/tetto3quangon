// =======================
// LOADING SCREEN
// =======================
window.addEventListener("load", () => {
    const loading = document.getElementById("loading");
    if (loading) {
        loading.style.display = "none";
    }
});

// =======================
// AOS INIT (Animation)
// =======================
document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }
});

// =======================
// MODAL IMAGE GALLERY
// =======================
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");

function openModal(img) {
    if (!modal || !modalImg) return;
    modal.classList.add("show");
    modalImg.src = img.src;
    modalImg.alt = img.alt || "Ảnh Tết";
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove("show");
    modalImg.src = "";
}

// Đóng modal khi click ra ngoài ảnh
if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// =======================
// WISH FORM (LỜI CHÚC TẾT)
// =======================
const wishForm = document.getElementById("wish-form");
const wishesList = document.getElementById("wishes-list");

if (wishForm && wishesList) {
    wishForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !message) return;

        const wishItem = document.createElement("div");
        wishItem.className = "wish-item";
        wishItem.innerHTML = `<strong>${name}:</strong> ${message}`;

        wishesList.prepend(wishItem);

        // Clear form
        wishForm.reset();

        // Confetti effect
        if (typeof confetti === "function") {
            confetti({
                particleCount: 120,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    });
}

// =======================
// SMOOTH SCROLL NAVIGATION
// =======================
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// =======================
// PARALLAX BACKGROUND (TETOK IMAGE)
// =======================
const heroSection = document.getElementById("hero");
if (heroSection) {
    document.addEventListener("mousemove", (e) => {
        // Tính toán tỷ lệ vị trí chuột (0-1)
        const xRatio = e.clientX / window.innerWidth;
        const yRatio = e.clientY / window.innerHeight;
        
        // Chuyển thành giá trị background-position (0%-100%)
        const xPos = xRatio * 20; // 20% movement range
        const yPos = yRatio * 20; // 20% movement range
        
        heroSection.style.backgroundPosition = `calc(center + ${xPos - 10}%) calc(center + ${yPos - 10}%)`;
    });
}