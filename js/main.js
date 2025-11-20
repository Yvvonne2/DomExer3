// 1. LOGIN VALIDATION

function validateLogin(e) {
    // Prevent the form from submitting
    if (e) e.preventDefault();

    const username = document.getElementById("uname").value.trim();
    const password = document.getElementById("pwd").value.trim();

    // Hard-coded credentials (you can change these)
    const validUser = "admin";
    const validPass = "1234";

    // Check login
    if (username === validUser && password === validPass) {
        // Redirect on success
        window.location.href = "index.html";
    } else {
        showModal();
    }
}

// Make sure form stops default submission
const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", validateLogin);
}


// 2. MODAL MANAGEMENT

const modal = document.querySelector(".modal");

// Hide modal on page load
if (modal) {
    modal.style.display = "none";
}

function showModal() {
    modal.style.display = "block";
}

function dismissModal() {
    modal.style.display = "none";
}


// 3. SIDEBAR TOGGLE FUNCTION

let navOpen = false;

function toggleNav() {
    const sidebar = document.querySelector(".nav-sidebar");
    const toggleBtn = document.querySelector(".btn-toggle-nav");
    const links = document.querySelector(".nav-sidebar ul");

    if (!sidebar) return;

    if (!navOpen) {
        // OPEN SIDEBAR
        sidebar.style.width = "272px";
        toggleBtn.style.transform = "rotate(90deg)";
        links.style.visibility = "visible";

        // Fade-in effect
        setTimeout(() => {
            const listItems = sidebar.querySelectorAll("li");
            listItems.forEach(item => {
                item.style.opacity = "1";
            });
        }, 100);

        navOpen = true;

    } else {
        // CLOSE SIDEBAR
        sidebar.style.width = "50px";
        toggleBtn.style.transform = "rotate(0deg)";
        links.style.visibility = "hidden";

        const listItems = sidebar.querySelectorAll("li");
        listItems.forEach(item => {
            item.style.opacity = "0";
        });

        navOpen = false;
    }
}
