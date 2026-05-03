// vyberie vsetky odkazy v menu
const links = document.querySelectorAll(".nav-links a");

// prejde kazdy link
links.forEach(link => {

    // ak link je aktualna stranka
    if (link.href === window.location.href) {

        // prida class active (zvyrazni ho)
        link.classList.add("active");
    }
});


// sleduje scroll
window.addEventListener("scroll", function () {

    // vyberie navbar
    const navbar = document.querySelector(".navbar");

    // ak scroll viac ako 50px
    if (window.scrollY > 50) {

        // zmeni farbu navbaru
        navbar.style.background = "#000c1a";
    } else {

        // vrati povodnu farbu
        navbar.style.background = "#001f3f";
    }
});


// vyberie vsetky buttony
const buttons = document.querySelectorAll(".btn");

// pre kazdy button
buttons.forEach(btn => {

    // pri kliknuti
    btn.addEventListener("click", () => {

        // vypise do konzoly
        console.log("Button clicked");
    });
});