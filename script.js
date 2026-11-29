
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});

// Karty producentów - obsługa dotyku na telefonach
const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {
    card.addEventListener("click", () => {
        const wasActive = card.classList.contains("active");

        serviceCards.forEach(item => {
            item.classList.remove("active");
        });

        if (!wasActive) {
            card.classList.add("active");
        }
    });
});
