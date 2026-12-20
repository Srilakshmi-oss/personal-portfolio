
// 1. Welcome Message

function showMessage() {

    alert(
        "Hello! Thank you for visiting my portfolio. Have a great day!"
    );

}


// 2. Website Loading Message

window.addEventListener("load", function () {

    console.log(
        "Welcome to Sri Lakshmi Potla's Portfolio Website!"
    );

});


// 3. Navigation Link Click Interaction

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        console.log(
            "You opened: " + link.textContent
        );

    });

});


// 4. Automatically Update Footer Year

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 5. JavaScript Connection Confirmation

console.log(
    "JavaScript successfully connected!"
);
