// Așteaptă să se încarce pagina
document.addEventListener("DOMContentLoaded", function () {

    const brandBtn = document.getElementById("brandBtn");
    const dropdown = document.getElementById("brandDropdown");

    // Toggle dropdown
    brandBtn.addEventListener("click", function (e) {
        e.preventDefault();
        dropdown.classList.toggle("open");
    });

    // Închide dacă dai click în afară
    document.addEventListener("click", function (e) {
        if (!e.target.closest(".brand-menu")) {
            dropdown.classList.remove("open");
        }
    });

});


// COȘ
let cartCount = 0;

function adauga(btn) {
    cartCount++;

    const cart = document.getElementById("cartCount");
    cart.textContent = cartCount;

    alert("Produs adăugat în coș!");
}


// HERO BUTTON
function handleCTA() {
    alert("Explorează colecția noastră de parfumuri!");
}


// CONTACT
function comandaAcum() {
    alert("Comandă plasată!");
}

function consultantaGratuita() {
    alert("Te vom contacta pentru consultanță!");
}
// ── DATE UTILIZATOR ──
let userData = {
    nume: "",
    email: "",
    telefon: ""
};

// ── SELECT INPUTS ──
const numeInput = document.getElementById("nume");
const emailInput = document.getElementById("email");
const telefonInput = document.getElementById("telefon");

// ── VALIDARE EMAIL ──
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── VALIDARE TELEFON (0 + 9 cifre) ──
function isValidPhone(phone) {
    return /^0\d{8}$/.test(phone);
}

// ── SALVARE AUTOMATĂ ──
function updateData() {

    let email = emailInput.value.trim();
    let telefon = telefonInput.value.trim();

    // validare email
    if (!isValidEmail(email) && email !== "") {
        console.log("Email invalid!");
        return;
    }

    // validare telefon
    if (!isValidPhone(telefon) && telefon !== "") {
        console.log("Telefon invalid! Trebuie să înceapă cu 0 și să aibă 9 cifre.");
        return;
    }

    // actualizare obiect
    userData = {
        nume: numeInput.value.trim(),
        email: email,
        telefon: telefon
    };

    // salvare în localStorage (update continuu)
    localStorage.setItem("userData", JSON.stringify(userData));

    console.log("Date salvate:", userData);
}

// ── EVENIMENTE INPUT (UPDATE LA FIECARE SCRIERE) ──
numeInput.addEventListener("input", updateData);
emailInput.addEventListener("input", updateData);
telefonInput.addEventListener("input", updateData);

// ── DESCĂRCARE JSON FIȘIER ──
function descarcaJSON() {
    const dataStr = JSON.stringify(userData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "userData.json";
    a.click();

    URL.revokeObjectURL(url);
}