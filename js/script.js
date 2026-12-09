 
const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #contact"
);

const navLinks = document.querySelectorAll(
    ".navbar .nav-link"
);

function updateActiveNavbar() {

    let currentSection = "home";

    const navbarHeight = document.querySelector(".navbar").offsetHeight;

    const scrollPosition = window.scrollY + navbarHeight + 120;

    sections.forEach(function (section) {

        if (scrollPosition >= section.offsetTop) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}


window.addEventListener("scroll", updateActiveNavbar);


window.addEventListener("load", updateActiveNavbar);


window.addEventListener("resize", updateActiveNavbar);







const backToTop = document.getElementById("backToTop");


window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});


backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



let contactForm = document.getElementById("contactForm");

let fullName = document.getElementById("fullName");
let email = document.getElementById("email");
let message = document.getElementById("message");


contactForm.addEventListener("submit", function (event) {

    
    event.preventDefault();

    let nameValue = fullName.value.trim();
    let emailValue = email.value.trim();
    let messageValue = message.value.trim();


    
    if (nameValue === "" || emailValue === "" || messageValue === "") {

        alert("Please fill in all fields.");

    }

    
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {

        alert("Please enter a valid email address.");

    }

    
    else {

        alert("Your message has been sent successfully!");

        contactForm.reset();

    }

});

