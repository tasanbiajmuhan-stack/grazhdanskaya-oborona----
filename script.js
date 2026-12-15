const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    if (name === "") {
        formMessage.textContent = "Пожалуйста, введите имя.";
        return;
    }

    formMessage.textContent = "Спасибо, " + name + "! Заявка успешно отправлена (демо).";
    contactForm.reset();
});
