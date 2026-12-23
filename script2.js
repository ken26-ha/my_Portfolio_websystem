
// PAGE TRANSITION
const pageLinks = document.querySelectorAll(
    'a[href$=".html"]'
);

pageLinks.forEach(link => {
    link.addEventListener("click", function (event) {

        const destination = this.getAttribute("href");

        // Ignore special clicks and current page
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            this.target === "_blank" ||
            destination === window.location.pathname.split("/").pop()
        ) {
            return;
        }

        event.preventDefault();

        document.body.classList.add("page-exit");

        setTimeout(function () {
            window.location.href = destination;
        }, 300);

    });
});

// MATRIX DIGITAL RAIN

const canvas = document.createElement("canvas");
canvas.id = "matrix-background";
document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

let width;
let height;
let columns;
let drops = [];

function resizeMatrix() {
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    columns = Math.floor(width / 18);
    drops = Array(columns).fill(1);
}

function drawMatrix() {
    ctx.fillStyle = "rgba(2, 10, 4, 0.08)";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#00ff41";
    ctx.font = "16px monospace";

    for (let i = 0; i < drops.length; i++) {
        const number = Math.random() > 0.5 ? "1" : "0";

        ctx.fillText(number, i * 18, drops[i] * 18);

        if (drops[i] * 18 > height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

resizeMatrix();
window.addEventListener("resize", resizeMatrix);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(drawMatrix, 45);
}

// CONTACT FORM EMAIL

const contactForm = document.getElementById("contact-accounts");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("Email").value.trim();
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("form-messaging");

        if (!name || !email || !message) {
            feedback.textContent = "Please complete all fields.";
            return;
        }

        const subject = encodeURIComponent("Portfolio Contact Message");
        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const recipient = "YOUR_EMAIL@gmail.com";

        window.location.href =
            `mailto:${recipient}?subject=${subject}&body=${body}`;

        feedback.textContent = "Opening your email application...";
    });
}
