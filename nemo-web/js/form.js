document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let agree = document.getElementById("agree").checked;

    let error = document.getElementById("error");
    let success = document.getElementById("success");

    error.textContent = "";
    success.textContent = "";

    if (name === "" || email === "" || message === "") {
        error.textContent = "Vypln vsetky polia!";
        return;
    }

    if (!email.includes("@")) {
        error.textContent = "Neplatny email!";
        return;
    }

    if (!agree) {
        error.textContent = "Musis suhlasit!";
        return;
    }

    success.textContent = "Formular bol odoslany!";
});