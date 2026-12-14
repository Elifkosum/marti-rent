
const boats = [
    {
        id: "premium",
        name: "Martı Premium",
        category: "motor",
        type: "Motor Yat",
        capacity: 12,
        length: 18,
        price: 5000,
        image: "images/yat.jpg"
    },
    {
        id: "blue",
        name: "Martı Blue",
        category: "gezi",
        type: "Gezi Teknesi",
        capacity: 8,
        length: 12,
        price: 2500,
        image: "images/tekne.jpg"
    },
    {
        id: "wind",
        name: "Martı Wind",
        category: "yelkenli",
        type: "Yelkenli",
        capacity: 6,
        length: 10,
        price: 3000,
        image: "images/yelkenli.jpg"
    },
    {
        id: "royal",
        name: "Martı Royal",
        category: "motor",
        type: "Motor Yat",
        capacity: 20,
        length: 25,
        price: 8500,
        image: "images/royal.jpg"
    },
    {
        id: "sunset",
        name: "Martı Sunset",
        category: "gezi",
        type: "Gezi Teknesi",
        capacity: 10,
        length: 15,
        price: 3500,
        image: "images/sunset.jpg"
    },
    {
        id: "ocean",
        name: "Martı Ocean",
        category: "yelkenli",
        type: "Yelkenli",
        capacity: 8,
        length: 14,
        price: 4000,
        image: "images/ocean.jpg"
    }
];

function formatPrice(price) {
    return price.toLocaleString("tr-TR") + " TL";
}

function getElement(id) {
    return document.getElementById(id);
}

let favorites = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem("martiFavorites") || "[]"
    );

    if (Array.isArray(savedFavorites)) {
        favorites = savedFavorites;
    }
} catch (error) {
    favorites = [];
}

let selectedCategory = "all";

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    try {
        localStorage.setItem(
            "martiFavorites",
            JSON.stringify(favorites)
        );
    } catch (error) {
        console.warn("Favoriler kalıcı olarak kaydedilemedi.");
    }

    displayBoats();
}

function displayBoats() {
    const boatList = getElement("boatList");

    if (!boatList) {
        return;
    }

    const search = getElement("searchInput")
        .value.toLocaleLowerCase("tr-TR").trim();

    const sort = getElement("sortSelect").value;

    let filteredBoats = boats.filter(boat => {
        const matchesSearch = boat.name
            .toLocaleLowerCase("tr-TR")
            .includes(search);

        let matchesCategory = true;

        if (selectedCategory === "favorites") {
            matchesCategory = favorites.includes(boat.id);
        } else if (selectedCategory !== "all") {
            matchesCategory = boat.category === selectedCategory;
        }

        return matchesSearch && matchesCategory;
    });

    if (sort === "price-asc") {
        filteredBoats.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
        filteredBoats.sort((a, b) => b.price - a.price);
    }

    if (sort === "capacity") {
        filteredBoats.sort((a, b) => b.capacity - a.capacity);
    }

    boatList.innerHTML = "";

    getElement("boatMessage").textContent =
        filteredBoats.length + " tekne bulundu.";

    if (filteredBoats.length === 0) {
        boatList.innerHTML = "<p>Aramanıza uygun tekne bulunamadı.</p>";
        return;
    }

    filteredBoats.forEach(boat => {
        const isFavorite = favorites.includes(boat.id);

        const card = document.createElement("article");

        card.className = "boat-card";

        card.innerHTML = `
            <img src="${boat.image}" alt="${boat.name}">

            <button
                type="button"
                class="favorite-button ${isFavorite ? "active" : ""}"
                data-id="${boat.id}"
                aria-label="Favori durumunu değiştir"
                aria-pressed="${isFavorite}">
                ${isFavorite ? "♥" : "♡"}
            </button>

            <div class="boat-info">
                <span class="category">${boat.type}</span>

                <h3>${boat.name}</h3>

                <p>
                    ${boat.capacity} kişilik kapasite ·
                    ${boat.length} metre
                </p>

                <div class="boat-bottom">
                    <strong>
                        ${formatPrice(boat.price)} / saat
                    </strong>

                    <a
                        href="reservation.html?boat=${boat.id}"
                        class="button">
                        Kirala
                    </a>
                </div>
            </div>
        `;

        boatList.appendChild(card);
    });

    document.querySelectorAll(".favorite-button")
        .forEach(button => {
            button.addEventListener("click", function () {
                toggleFavorite(this.dataset.id);
            });
        });
}

if (getElement("boatList")) {
    displayBoats();

    getElement("searchInput")
        .addEventListener("input", displayBoats);

    getElement("sortSelect")
        .addEventListener("change", displayBoats);

    document.querySelectorAll(".filter-button")
        .forEach(button => {
            button.addEventListener("click", function () {
                document.querySelectorAll(".filter-button")
                    .forEach(item => {
                        item.classList.remove("active");
                    });

                this.classList.add("active");

                selectedCategory = this.dataset.category;

                displayBoats();
            });
        });
}

function showError(inputId, errorId, message) {
    getElement(inputId).classList.add("input-error");
    getElement(inputId).setAttribute("aria-invalid", "true");
    getElement(errorId).textContent = message;
}

function clearErrors(form) {
    form.querySelectorAll(".error-message")
        .forEach(error => {
            error.textContent = "";
        });

    form.querySelectorAll(".input-error")
        .forEach(input => {
            input.classList.remove("input-error");
            input.removeAttribute("aria-invalid");
        });
}

function validName(name) {
    return /^[\p{L}]+(?:[ '\-][\p{L}]+)+$/u.test(name);
}

function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validPhone(phone) {
    const cleanPhone = phone.replace(/[\s()-]/g, "");

    return /^(?:\+90|0)?5[0-9]{9}$/.test(cleanPhone);
}

function preventNumbers(input) {
    input.addEventListener("input", function () {
        this.value = this.value.replace(/[^\p{L} '\-]/gu, "");
    });
}

function preventLetters(input) {
    input.addEventListener("input", function () {
        this.value = this.value.replace(/[^0-9+()\s-]/g, "");
    });
}

function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function updateReservation() {
    const boatId = getElement("boatSelect").value;
    const duration = Number(getElement("duration").value);

    const selectedBoat = boats.find(boat => boat.id === boatId);

    getElement("summaryDuration").textContent =
        duration + " Saat";

    if (!selectedBoat) {
        getElement("summaryBoat").textContent = "Henüz seçilmedi";
        getElement("summaryCapacity").textContent = "-";
        getElement("summaryPrice").textContent = "0 TL";
        getElement("totalPrice").textContent = "0 TL";
        getElement("guestCount").max = 20;
        return;
    }

    getElement("summaryBoat").textContent = selectedBoat.name;

    getElement("summaryCapacity").textContent =
        selectedBoat.capacity + " Kişi";

    getElement("summaryPrice").textContent =
        formatPrice(selectedBoat.price);

    getElement("totalPrice").textContent =
        formatPrice(selectedBoat.price * duration);

    getElement("guestCount").max = selectedBoat.capacity;
}

const reservationForm = getElement("reservationForm");

if (reservationForm) {
    getElement("rentalDate").min = getToday();

    preventNumbers(getElement("fullName"));
    preventLetters(getElement("phone"));

    const parameters = new URLSearchParams(window.location.search);

    const selectedBoatId = parameters.get("boat");

    if (boats.some(boat => boat.id === selectedBoatId)) {
        getElement("boatSelect").value = selectedBoatId;
    }

    getElement("boatSelect")
        .addEventListener("change", updateReservation);

    getElement("duration")
        .addEventListener("change", updateReservation);

    updateReservation();

    reservationForm.addEventListener("input", function () {
        getElement("reservationSuccess").textContent = "";
    });

    reservationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        clearErrors(reservationForm);

        getElement("reservationSuccess").textContent = "";

        const boatId = getElement("boatSelect").value;
        const date = getElement("rentalDate").value;
        const time = getElement("rentalTime").value;
        const guests = Number(getElement("guestCount").value);
        const duration = Number(getElement("duration").value);
        const name = getElement("fullName").value.trim();
        const email = getElement("email").value.trim();
        const phone = getElement("phone").value.trim();
        const terms = getElement("terms").checked;

        const selectedBoat = boats.find(boat => boat.id === boatId);

        let isValid = true;

        if (!selectedBoat) {
            showError(
                "boatSelect",
                "boatError",
                "Lütfen bir tekne seçiniz."
            );

            isValid = false;
        }

        if (!date || date < getToday()) {
            showError(
                "rentalDate",
                "dateError",
                "Geçerli bir tarih seçiniz."
            );

            isValid = false;
        }

        if (!time) {
            showError(
                "rentalTime",
                "timeError",
                "Lütfen başlangıç saatini seçiniz."
            );

            isValid = false;
        } else if (date && new Date(date + "T" + time) <= new Date()) {
            showError(
                "rentalTime",
                "timeError",
                "Geçmiş bir saat seçemezsiniz."
            );

            isValid = false;
        }

        if (!Number.isInteger(guests) || guests < 1) {
            showError(
                "guestCount",
                "guestError",
                "Geçerli bir kişi sayısı giriniz."
            );

            isValid = false;
        } else if (selectedBoat && guests > selectedBoat.capacity) {
            showError(
                "guestCount",
                "guestError",
                "Bu tekne en fazla " +
                selectedBoat.capacity + " kişi alabilir."
            );

            isValid = false;
        }

        if (!validName(name)) {
            showError(
                "fullName",
                "nameError",
                "Geçerli bir ad ve soyad giriniz."
            );

            isValid = false;
        }

        if (!validEmail(email)) {
            showError(
                "email",
                "emailError",
                "Geçerli bir e-posta adresi giriniz."
            );

            isValid = false;
        }

        if (!validPhone(phone)) {
            showError(
                "phone",
                "phoneError",
                "Geçerli bir telefon numarası giriniz."
            );

            isValid = false;
        }

        if (!terms) {
            showError(
                "terms",
                "termsError",
                "Devam etmek için kutucuğu işaretleyiniz."
            );

            isValid = false;
        }

        if (!isValid) {
            return;
        }

        const total = selectedBoat.price * duration;

        const reservationCode =
            "MRT-" + Date.now().toString().slice(-8);

        getElement("reservationSuccess").textContent =
            "Örnek rezervasyon oluşturuldu! " +
            "Rezervasyon kodunuz: " + reservationCode +
            " | Tekne: " + selectedBoat.name +
            " | Toplam tutar: " + formatPrice(total) +
            " | Gerçek rezervasyon yapılmamıştır.";

        reservationForm.reset();

        updateReservation();
    });
}

const contactForm = getElement("contactForm");

if (contactForm) {
    preventNumbers(getElement("contactName"));
    preventLetters(getElement("contactPhone"));

    contactForm.addEventListener("input", function () {
        getElement("contactSuccess").textContent = "";
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        clearErrors(contactForm);

        getElement("contactSuccess").textContent = "";

        const name = getElement("contactName").value.trim();
        const email = getElement("contactEmail").value.trim();
        const phone = getElement("contactPhone").value.trim();
        const subject = getElement("contactSubject").value;
        const message = getElement("contactMessage").value.trim();

        let isValid = true;

        if (!validName(name)) {
            showError(
                "contactName",
                "contactNameError",
                "Geçerli bir ad ve soyad giriniz."
            );

            isValid = false;
        }

        if (!validEmail(email)) {
            showError(
                "contactEmail",
                "contactEmailError",
                "Geçerli bir e-posta adresi giriniz."
            );

            isValid = false;
        }

        if (!validPhone(phone)) {
            showError(
                "contactPhone",
                "contactPhoneError",
                "Geçerli bir telefon numarası giriniz."
            );

            isValid = false;
        }

        if (!subject) {
            showError(
                "contactSubject",
                "contactSubjectError",
                "Lütfen bir konu seçiniz."
            );

            isValid = false;
        }

        if (message.length < 10) {
            showError(
                "contactMessage",
                "contactMessageError",
                "Mesajınız en az 10 karakter olmalıdır."
            );

            isValid = false;
        }

        if (!isValid) {
            return;
        }

        getElement("contactSuccess").textContent =
            "Mesajınız başarıyla doğrulandı. " +
            "Bu bir demo formudur, gerçek mesaj gönderilmemiştir.";

        contactForm.reset();
    });
}

const photoModal = getElement("photoModal");
const openPhoto = getElement("openPhoto");
const closePhoto = getElement("closePhoto");

if (photoModal && openPhoto && closePhoto) {
    openPhoto.addEventListener("click", function () {
        photoModal.showModal();
    });

    closePhoto.addEventListener("click", function () {
        photoModal.close();
    });

    photoModal.addEventListener("click", function (event) {
        if (event.target === photoModal) {
            photoModal.close();
        }
    });
}
