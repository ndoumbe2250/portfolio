// 1. Menu mobile (Utilisation de .classList.toggle)
const menuBtn = document.querySelector("#menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// 2. Filtrage dynamique des projets (Utilisation de .forEach)
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        // Retirer la classe active de tous les boutons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        // Ajouter la classe active sur le bouton cliqué
        button.classList.add("active");

        const category = button.getAttribute("data-filter");

        projectCards.forEach(function(card) {
            if (category === "all" || card.getAttribute("data-category") === category) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// 3. Bouton pour copier l'adresse e-mail en un clic
const copyBtn = document.querySelector("#copy-email-btn");
const feedback = document.querySelector("#copy-feedback");

copyBtn.addEventListener("click", function() {
    const email = "[votre.email@exemple.com]"; // Remplacez par votre vrai e-mail
    navigator.clipboard.writeText(email);
    feedback.textContent = "Adresse e-mail copiée dans le presse-papiers ! ✨";
});
