// Smooth scrolling for navigation links
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// Hero button action
document.getElementById('learnMoreBtn').addEventListener('click', () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
});

// Responsive menu toggle (optional for mobile)
const nav = document.querySelector('nav ul');
const toggleBtn = document.createElement('button');
toggleBtn.textContent = "☰ Menu";
toggleBtn.style.background = "#FFD54F";
toggleBtn.style.color = "#004080";
toggleBtn.style.border = "none";
toggleBtn.style.padding = "8px 15px";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.fontWeight = "bold";
toggleBtn.style.marginBottom = "10px";

document.querySelector('nav').insertBefore(toggleBtn, nav);

toggleBtn.addEventListener('click', () => {
    nav.classList.toggle('show');
});

// CSS class for responsive menu
// Add this to style.css:
// nav ul.show { display: block; flex-direction: column; }