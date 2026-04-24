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