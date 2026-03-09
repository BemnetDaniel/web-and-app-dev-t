// 1. Theme Switcher (Light/Dark Mode)
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    
    // Update button text based on current state
    if (document.body.classList.contains('dark-theme')) {
        themeBtn.textContent = "Switch to Light Mode";
    } else {
        themeBtn.textContent = "Switch to Dark Mode";
    }
});

// 2. Changing Text Content
const welcomeMsg = document.getElementById('welcome-msg');
const textBtn = document.getElementById('change-text-btn');

textBtn.addEventListener('click', () => {
    welcomeMsg.textContent = "Glad you're here! Let's build something together.";
    welcomeMsg.style.color = "#007bff"; // Adding a little flair
});

// 3. Show/Hide Section
const detailsBtn = document.getElementById('details-btn');
const extraInfo = document.getElementById('extra-info');

detailsBtn.addEventListener('click', () => {
    if (extraInfo.style.display === "none") {
        extraInfo.style.display = "block";
        detailsBtn.textContent = "Show Less";
    } else {
        extraInfo.style.display = "none";
        detailsBtn.textContent = "Show More Details";
    }
});