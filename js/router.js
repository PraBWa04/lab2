const button = document.getElementById("theme-toggle");
const main = document.querySelector("main");

button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

function homePage() {

    main.innerHTML = `
        <h1 class="title">AutoTool SPA</h1>

        <p>
            Projekt wykonany w ramach laboratorium 2.
        </p>
    `;
}

function aboutPage() {

    main.innerHTML = `
        <h1 class="title">About</h1>

        <p>
            AutoTool to aplikacja typu Single Page Application.
            Projekt został wykonany przy użyciu HTML, CSS i JavaScript.
        </p>
    `;
}

function galleryPage() {

    main.innerHTML = `
        <h1 class="title">Gallery</h1>

        <div class="gallery">

            <img loading="lazy" src="images/1.jpg" alt="Photo 1">
            <img loading="lazy" src="images/2.jpg" alt="Photo 2">

            <img loading="lazy" src="images/3.jpg" alt="Photo 3">
            <img loading="lazy" src="images/4.jpg" alt="Photo 4">

        </div>
    `;

    const modal = document.getElementById("modal");
    const modalImage = document.getElementById("modal-image");

    document.querySelectorAll(".gallery img").forEach(image => {

        image.addEventListener("click", () => {

            modal.style.display = "flex";
            modalImage.src = image.src;

        });

    });

    document.getElementById("close-modal").onclick = () => {
        modal.style.display = "none";
    };

    modal.onclick = (event) => {

        if (event.target === modal) {
            modal.style.display = "none";
        }

    };
}

function contactPage() {

    main.innerHTML = `
        <h1 class="title">Contact</h1>

        <form id="contact-form">

            <input
                type="text"
                id="name"
                placeholder="Imię"
            >

            <input
                type="email"
                id="email"
                placeholder="Email"
            >

            <textarea
                id="message"
                placeholder="Wiadomość"
            ></textarea>

            <button type="submit">
                Wyślij
            </button>

        </form>

        <p id="form-message"></p>
    `;

    const form = document.getElementById("contact-form");

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const info = document.getElementById("form-message");

        if (!name || !email || !message) {

            info.innerText =
                "Uzupełnij wszystkie pola";

            return;
        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            info.innerText =
                "Niepoprawny adres e-mail";

            return;
        }

        info.innerText =
            "Wiadomość została wysłana";
    });
}

document
.getElementById("home-link")
.addEventListener("click", homePage);

document
.getElementById("about-link")
.addEventListener("click", aboutPage);

document
.getElementById("gallery-link")
.addEventListener("click", galleryPage);

document
.getElementById("contact-link")
.addEventListener("click", contactPage);

homePage();